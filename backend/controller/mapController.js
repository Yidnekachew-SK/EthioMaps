const mapDataService = require("../services/mapService");

async function getMapData(req, res) {
    try {
        const tableName = req.params.name;

        const geojson = await mapDataService.getMapData(tableName);

        return res.status(200).json({ data: geojson });

    } catch (error) {
        console.error("Map data retrieval error:", error);

        return res.status(500).json({ message: error.message });
    }
}

module.exports = {
    getMapData
}