const { Router } = require("express");
const mapController = require('../controller/mapController');

const mapRouter = Router();

mapRouter.get('/mapData/:name', mapController.getMapData);

module.exports = mapRouter