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

    if (
        types.has("integer") &&
        types.has("float") &&
        types.size === 2
    ) {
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
        throw new Error(
            "Table name must start with a letter or underscore."
        );
    }

    if (tableName.length > 50) {
        throw new Error("Table name cannot exceed 50 characters.");
    }

    return tableName;
}

function normalizePropertyName(key) {
    if (["id", "geom"].includes(key.toLowerCase())) {
        return `property_${key}`;
    }

    return key;
}

function getPostgresType(udtName) {
    const types = {
        bool: "BOOLEAN",
        int8: "BIGINT",
        float8: "DOUBLE PRECISION",
        text: "TEXT",
        varchar: "TEXT",
        bpchar: "TEXT",
        jsonb: "JSONB"
    };

    return types[udtName] || null;
}

module.exports = {
    quoteIdent,
    inferPgType,
    createTableName,
    normalizePropertyName,
    getPostgresType
};