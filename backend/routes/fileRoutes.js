const { Router } = require("express");
const path = require("path");
const uploadController = require('../controller/uploadController');
const upload = require("../middleware/geoTiffUpload");
const geoJSONUpload = require("../middleware/geoJsonUpload");
const fileController = require('../controller/fileController');
const updateController = require("../controller/updateController");
const passport_jwt = require('../middleware/passport-jwt');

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

fileRouter.post("/upload", passport_jwt.authenticate("jwt", { session: false }), routeFile);

fileRouter.get('/tiff', passport_jwt.authenticate("jwt", { session: false }), fileController.getAllTiffFileInfo);

fileRouter.get('/json', passport_jwt.authenticate("jwt", { session: false }), fileController.getAllJsonFileInfo);

fileRouter.delete('/json/:id', passport_jwt.authenticate("jwt", { session: false }), fileController.deleteJsonFile);

fileRouter.delete('/tiff/:id', passport_jwt.authenticate("jwt", { session: false }), fileController.deleteTiffFile);

fileRouter.put("/tiff/:id", passport_jwt.authenticate("jwt", { session: false }),
    upload.single("file"),
    updateController.updateTiffFile
);

fileRouter.put('/json/:id', passport_jwt.authenticate("jwt", { session: false }),
    geoJSONUpload.single("file"),
    updateController.updateGeoJson
);

module.exports = fileRouter;