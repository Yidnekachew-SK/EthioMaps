const mapService = require("../services/mapService");

async function getMapData(req, res) {
    try {
        const tableName = req.params.name;

        const geojson = await mapService.getMapData(tableName);

        return res.status(200).json({ data: geojson });

    } catch (error) {
        console.error("Map data retrieval error:", error);

        return res.status(500).json({ message: error.message });
    }
}

async function getMatchingLayers(req, res) {
    try {
        const searchWord = req.params.name;
        const data = await mapService.getCategoryLayers(searchWord);

        return res.status(200).json({data});
    } catch (error) {
        console.error("Search layers error:", error);
        return res.status(500).json({ message: error.message });
    }
}

async function getAllLayers(req, res) {
    try {
        const data = await mapService.getAllOptions();

        return res.status(200).json({data});
    } catch (error) {
        console.error("Layers retrieval error:", error);
        return res.status(500).json({ message: error.message });
    }
}

module.exports = {
    getMapData,
    getMatchingLayers,
    getAllLayers
}