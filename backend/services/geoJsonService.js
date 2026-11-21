const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool({
    connectionString: process.env.DATABASE_URL
});

function quoteIdent(name) {
    return `"${String(name).replace(/"/g, '""')}"`;
}

function inferPgType(values) {
    const nonNullValues = values.filter(
        value => value !== null && value !== undefined
    );

    if (nonNullValues.length === 0) return "TEXT";

    const types = new Set(
        nonNullValues.map(value => {
            if (typeof value === "boolean") return "boolean";
            if (typeof value === "number") {
                return Number.isInteger(value) ? "integer" : "float";
            }
            if (typeof value === "object") return "json";
            return "text";
        })
    );

    if (types.size === 1) {
        const type = [...types][0];

        if (type === "boolean") return "BOOLEAN";
        if (type === "integer") return "BIGINT";
        if (type === "float") return "DOUBLE PRECISION";
        if (type === "json") return "JSONB";
        return "TEXT";
    }

    if (types.has("integer") && types.has("float") &&
        types.size === 2) {
        return "DOUBLE PRECISION";
    }

    return "TEXT";
}

function createTableName(name) {
    const tableName = String(name || "")
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9_]/g, "_")
        .replace(/_+/g, "_")
        .replace(/^_+|_+$/g, "");

    if (!tableName) {
        throw new Error("Please provide a valid table name.");
    }

    if (!/^[a-z_]/.test(tableName)) {
        throw new Error("Table name must start with a letter or underscore.");
    }

    if (tableName.length > 50) {
        throw new Error("Table name cannot exceed 50 characters.");
    }

    return tableName;
}

async function importGeoJsonDynamic(tableName, geojson) {
    const client = await pool.connect();

    try {
        if (
            !geojson ||
            geojson.type !== "FeatureCollection" ||
            !Array.isArray(geojson.features) ||
            geojson.features.length === 0
        ) {
            throw new Error(
                "The uploaded file must contain a non-empty GeoJSON FeatureCollection."
            );
        }

        const features = geojson.features;

        const columnSamples = new Map();

        for (const feature of features) {
            if (feature.type !== "Feature") {
                throw new Error("Invalid GeoJSON feature.");
            }

            const properties = feature.properties || {};

            if (
                typeof properties !== "object" ||
                Array.isArray(properties)
            ) {
                throw new Error("Feature properties must be an object.");
            }

            for (const [key, value] of Object.entries(properties)) {
                let columnName = key;

                if (["id", "geom"].includes(key.toLowerCase())) {
                    columnName = `property_${key}`;
                }

                if (!columnSamples.has(columnName)) {
                    columnSamples.set(columnName, []);
                }
                columnSamples.get(columnName).push(value);
            }

            if (feature.geometry !== null &&
                feature.geometry !== undefined) {
                if (!feature.geometry.type ||
                    !Array.isArray(feature.geometry.coordinates) &&
                    !Array.isArray(feature.geometry.geometries)) {
                    throw new Error("Invalid GeoJSON geometry.");
                }
            }
        }

        const columns = [];

        for (const [key, values] of columnSamples.entries()) {
            if (Buffer.byteLength(key, "utf8") > 63) {
                throw new Error(
                    `Property name "${key}" exceeds PostgreSQL's 63-byte column-name limit.`
                );
            }

            columns.push({
                name: key,
                quoted: quoteIdent(key),
                pgType: inferPgType(values)
            });
        }

        const safeTableName = createTableName(tableName);

        await client.query("BEGIN");

        const columnDefinitions = columns.map(
            column => `${column.quoted} ${column.pgType}`
        );

        const createTableSQL = `
            CREATE TABLE ${quoteIdent(safeTableName)} (
                id BIGSERIAL PRIMARY KEY,
                ${columnDefinitions.length
                    ? columnDefinitions.join(",") + ","
                    : ""}
                geom GEOMETRY(Geometry, 4326)
            )
        `;

        await client.query(createTableSQL);

        const records = features.map(feature => {
            const properties = {};

            for (const [key, value] of Object.entries(
                feature.properties || {}
            )) {
                const columnName = ["id", "geom"].includes(
                    key.toLowerCase()
                )
                    ? `property_${key}`
                    : key;

                properties[columnName] = value;
            }

            return {
                ...properties,
                __geom: feature.geometry
                    ? JSON.stringify(feature.geometry)
                    : null
            };
        });

        const insertColumns = [
            ...columns.map(column => column.quoted),
            "geom"
        ].join(", ");

        const selectColumns = [
            ...columns.map(column => `r.${column.quoted}`),
            `CASE
                WHEN r.__geom IS NULL THEN NULL
                ELSE ST_SetSRID(
                    ST_GeomFromGeoJSON(r.__geom),
                    4326
                )
             END`
        ].join(", ");

        const recordDefinitions = [
            ...columns.map(
                column => `${column.quoted} ${column.pgType}`
            ),
            "__geom TEXT"
        ].join(", ");

        const insertSQL = `
            INSERT INTO ${quoteIdent(safeTableName)}
                (${insertColumns})
            SELECT ${selectColumns}
            FROM jsonb_to_recordset($1::jsonb)
                AS r(${recordDefinitions})
        `;

        await client.query(insertSQL, [
            JSON.stringify(records)
        ]);

        await client.query(`
            CREATE INDEX ${quoteIdent(`${safeTableName}_geom_idx`)}
            ON ${quoteIdent(safeTableName)}
            USING GIST (geom)
        `);

        await client.query("COMMIT");

        return {
            tableName: safeTableName,
            featureCount: features.length
        };

    } catch (error) {
        await client.query("ROLLBACK");
        throw error;

    } finally {
        client.release();
    }
}

async function deleteGeoJsonTable(tableName) {
    if (!/^[a-z_][a-z0-9_]{0,49}$/.test(tableName)) {
        throw new Error("Invalid GeoJSON table name");
    }

    const client = await pool.connect();

    try {
        await client.query(
            `DROP TABLE IF EXISTS public."${tableName}"`
        );
    } finally {
        client.release();
    }
}

module.exports = {
    importGeoJsonDynamic,
    createTableName,
    deleteGeoJsonTable
};