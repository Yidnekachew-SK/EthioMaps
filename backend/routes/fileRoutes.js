const { Router } = require("express");
const path = require("path");
const uploadController = require('../controller/uploadController');
const upload = require("../middleware/geoTiffUpload");
const geoJSONUpload = require("../middleware/geoJsonUpload");
const fileController = require('../controller/fileController');
const updateController = require("../controller/updateController");

const fileRouter = Router();

const routeFile = (req, res, next) => {

    const extension = path.extname(req.headers["file-name"] || "").toLowerCase();

    if ([".geojson", ".json"].includes(extension)) {
        return geoJSONUpload.single("file")(req, res, (err) => {
            if (err) return next(err);
            return uploadController.processGeoJSON(req, res, next);
        });
    }

    if ([".tif", ".tiff"].includes(extension)) {
        return upload.single("file")(req, res, (err) => {
            if (err) return next(err);
            return uploadController.uploadFile(req, res, next);
        });
    }

    return res.status(400).json({
        success: false,
        message: "Unsupported file type"
    });
};

fileRouter.post("/upload", routeFile);

fileRouter.get('/tiff', fileController.getAllTiffFileInfo);

fileRouter.get('/json', fileController.getAllJsonFileInfo);

fileRouter.delete('/json/:id', fileController.deleteJsonFile);

fileRouter.delete('/tiff/:id', fileController.deleteTiffFile);

fileRouter.put("/tiff/:id",
    upload.single("file"),
    updateController.updateTiffFile
);

fileRouter.put('json/:id', (req, res) => {
    res.status(400).json({
        success: false,
        message: "GeoJSON update is not implemented yet"
    });
})

module.exports = fileRouter;