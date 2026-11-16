const multer = require("multer");

const geoJSONUpload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 1024 * 1024 * 1024
    },
    fileFilter: (req, file, cb) => {
        const extension = require("path")
            .extname(file.originalname)
            .toLowerCase();

        if (![".geojson", ".json"].includes(extension)) {
            return cb(new Error("Only GeoJSON files are allowed"));
        }

        cb(null, true);
    }
});

module.exports = geoJSONUpload;