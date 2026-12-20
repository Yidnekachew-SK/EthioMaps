const { Pool } = require("pg");
require("dotenv").config();
const { prisma } = require('../lib/prisma');

const pool = new Pool({
    connectionString: process.env.DATABASE_URL
});

function quoteIdent(name) {
    return `"${String(name).replace(/"/g, '""')}"`;
}

async function getMapData(tableName) {
    const client = await pool.connect();

    try {
        if (!/^[a-z_][a-z0-9_]{0,49}$/.test(tableName)) {
            throw new Error("Invalid table name.");
        }

        const query = `
            SELECT
                id,
                to_jsonb(t) - 'id' - 'geom' AS properties,
                ST_AsGeoJSON(t.geom)::json AS geometry
            FROM public.${quoteIdent(tableName)} AS t
        `;

        const result = await client.query(query);
        
        const geojson = {
            type: "FeatureCollection",
            features: result.rows.map(row => ({
                type: "Feature",
                id: row.id,
                properties: row.properties,
                geometry: row.geometry,
            }))
        };

        return geojson;

    } finally {
        client.release();
    }
}

async function getCategoryLayers(word) {
    const [jsonData, tiffData] = await Promise.all([
        prisma.geoJsonFiles.findMany({
            where: {
                name: { startsWith: word, mode: 'insensitive' },
            },
            select: { name: true}
        }),
        prisma.geoTiffFiles.findMany({
            where: {
                name: { startsWith: word, mode: 'insensitive' },
            },
            select: { name: true}
        })
    ]);

    return [...jsonData, ...tiffData];
}

async function getAllOptions() {
    const [jsonOptions, tiffOptions] = await Promise.all([
        prisma.geoJsonFiles.findMany({
            select: { id: true, name: true, type: true, tableName: true}
        }),
        prisma.geoTiffFiles.findMany({
            select: { id: true, name: true, type: true, filePath: true}
        })
    ]);

    return [...jsonOptions, ...tiffOptions];
}

module.exports = {
    getMapData,
    getCategoryLayers,
    getAllOptions
}