const { Pool } = require("pg");
require("dotenv").config();

const { quoteIdent, inferPgType, createTableName, normalizePropertyName, getPostgresType } = require("./geoJsonHelper");

const pool = new Pool({
    connectionString: process.env.DATABASE_URL
});


async function updateGeoJsonDynamic(tableName, geojson) {
    const client = await pool.connect();
    let transactionStarted = false;

    try {
        if (!geojson ||
            geojson.type !== "FeatureCollection" ||
            !Array.isArray(geojson.features) ||
            geojson.features.length === 0
        ) {
            throw new Error(
                "The uploaded file must contain a non-empty GeoJSON FeatureCollection."
            );
        }

        const safeTableName = createTableName(tableName);

        const schemaResult = await client.query(
            `SELECT column_name, udt_name
             FROM information_schema.columns
             WHERE table_schema = 'public'
             AND table_name = $1
             ORDER BY ordinal_position`,
            [safeTableName]
        );

        if (schemaResult.rows.length === 0) {
            throw new Error(
                `Table "${safeTableName}" does not exist.`
            );
        }

        const existingColumns = schemaResult.rows
            .filter(column =>
                !["id", "geom"].includes(
                    column.column_name.toLowerCase()
                )
            )
            .map(column => ({
                name: column.column_name,
                pgType: getPostgresType(column.udt_name)
            }));

        const hasGeometry = schemaResult.rows.some(
            column => column.column_name === "geom"
        );

        if (!hasGeometry) {
            throw new Error(
                "The selected table does not contain a geom column."
            );
        }

        const features = geojson.features;
        const columnSamples = new Map();

        for (const feature of features) {
            if (!feature || feature.type !== "Feature") {
                throw new Error("Invalid GeoJSON feature.");
            }

            const properties = feature.properties || {};

            if (typeof properties !== "object" || Array.isArray(properties)) {
                throw new Error(
                    "Feature properties must be an object."
                );
            }

            for (const [key, value] of Object.entries(properties)) {
                const columnName = normalizePropertyName(key);

                if (!columnSamples.has(columnName)) {
                    columnSamples.set(columnName, []);
                }

                columnSamples.get(columnName).push(value);
            }

            if (feature.geometry !== null && feature.geometry !== undefined) {
                if (
                    !feature.geometry.type ||
                    (
                        !Array.isArray(feature.geometry.coordinates) &&
                        !Array.isArray(feature.geometry.geometries)
                    )
                ) {
                    throw new Error("Invalid GeoJSON geometry.");
                }
            }
        }

        const incomingColumnCount = columnSamples.size;
        const existingColumnCount = existingColumns.length;

        if (incomingColumnCount !== existingColumnCount) {
            throw new Error(
                `Incompatible column count. Existing table has ${existingColumnCount} property columns, but uploaded GeoJSON has ${incomingColumnCount}.`
            );
        }

        const incomingColumns = [];

        for (const [name, values] of columnSamples.entries()) {
            if (Buffer.byteLength(name, "utf8") > 63) {
                throw new Error(
                    `Property name "${name}" exceeds PostgreSQL's 63-byte column-name limit.`
                );
            }

            const existingColumn = existingColumns.find(column => column.name === name);

            if (!existingColumn) {
                throw new Error(
                    `Incompatible column "${name}". This column does not exist in the existing table.`
                );
            }

            const incomingType = inferPgType(values);

            if (!existingColumn.pgType) {
                throw new Error(
                    `Unsupported existing PostgreSQL type for column "${name}".`
                );
            }

            const compatibleTypes = {
                "DOUBLE PRECISION": ["DOUBLE PRECISION", "BIGINT"],
                "BIGINT": ["BIGINT"],
                "TEXT": ["TEXT"],
                "BOOLEAN": ["BOOLEAN"],
                "JSONB": ["JSONB"]
            };

            const allowedTypes = compatibleTypes[existingColumn.pgType] || [];

            if (!allowedTypes.includes(incomingType)) {
                throw new Error(
                    `Incompatible data type for column "${name}". ` +
                    `Existing type: ${existingColumn.pgType}, ` +
                    `uploaded type: ${incomingType}.`
                );
            }
            incomingColumns.push({
                name,
                quoted: quoteIdent(name),
                pgType: existingColumn.pgType
            });
        }

        const records = features.map(feature => {
            const properties = {};

            for (const [key, value] of Object.entries(
                feature.properties || {}
            )) {
                const columnName = normalizePropertyName(key);
                properties[columnName] = value;
            }

            const record = {};

            for (const column of existingColumns) {
                record[column.name] =
                    Object.prototype.hasOwnProperty.call(
                        properties,
                        column.name
                    )
                        ? properties[column.name]
                        : null;
            }

            record.__geom = feature.geometry
                ? JSON.stringify(feature.geometry)
                : null;

            return record;
        });

        await client.query("BEGIN");
        transactionStarted = true;

        const insertColumns = [
            ...existingColumns.map(column =>
                quoteIdent(column.name)
            ),
            "geom"
        ].join(", ");

        const selectColumns = [
            ...existingColumns.map(column =>
                `r.${quoteIdent(column.name)}`
            ),
            `CASE
                WHEN r.__geom IS NULL THEN NULL
                ELSE ST_SetSRID(
                    ST_GeomFromGeoJSON(r.__geom),
                    4326
                )
             END`
        ].join(", ");

        const recordDefinitions = [
            ...existingColumns.map(column =>
                `${quoteIdent(column.name)} ${column.pgType}`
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

        await client.query("COMMIT");
        transactionStarted = false;

        return {
            success: true,
            tableName: safeTableName,
            insertedFeatures: features.length,
            message: "GeoJSON data updated successfully."
        };

    } catch (error) {
        if (transactionStarted) {
            await client.query("ROLLBACK");
        }

        throw error;

    } finally {
        client.release();
    }
}

module.exports = {
    updateGeoJsonDynamic
};