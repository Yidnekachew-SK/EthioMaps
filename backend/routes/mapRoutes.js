const { Router } = require("express");
const mapController = require('../controller/mapController');

const mapRouter = Router();

mapRouter.get('/mapData/:name', mapController.getMapData);

mapRouter.get('/layers/:name', mapController.getMatchingLayers);

mapRouter.get('/layers', mapController.getAllLayers)

module.exports = mapRouter