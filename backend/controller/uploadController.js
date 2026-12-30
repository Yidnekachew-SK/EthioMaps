const path = require("path");
const fileService = require('../services/fileService');
const geoJSONService = require("../services/geoJsonService");
const adminService = require('../services/adminService');

const processGeoJSON = async (req, res) => {
    if (req.user.role != 'GISAdmin') {
        return res.status(403).json({ error: "Forbidden" });
    }

    try {
        const file = req.file;
        const fileName = req.body.fileName;

        if (!file) {
            return res.status(400).json({
                success: false,
                message: "Please select a GeoJSON file."
            });
        }

        if (!fileName || !fileName.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please enter a file name."
            });
        }

        const geojsonData = JSON.parse(
            file.buffer.toString("utf8")
        );

        const result = await geoJSONService.importGeoJsonDynamic(
            fileName,
            geojsonData
        );

        const data = await fileService.storeGeoJSONFileInfo(
            file,
            fileName,
            result.tableName
        );

        try {
            await adminService.logActivity({
                action: 'FILE_UPLOADED',
                actorId: req.user.id,
                entityType: 'GEOJSON_FILES',
                entityId: data.id
            })
        } catch (logErr) {
            console.error('Failed to log file upload activity:', logErr)
        }

        return res.status(200).json({
            success: true,
            message: "GeoJSON file uploaded successfully.",
            tableName: result.tableName,
            featureCount: result.featureCount
        });

    } catch (error) {
        console.error("GeoJSON upload error:", error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


uploadFile = async (req, res) => {
    if (req.user.role != 'GISAdmin') {
        return res.status(403).json({ error: "Forbidden" });
    }
    
    try {
        const file = req.file;

        if (!file) {
            return res.status(400).json({
                success: false,
                message: "Please select a file"
            });
        }

        const extension = path.extname(file.originalname).toLowerCase();
        const relativePath = path.relative(process.cwd(),file.path);

        if ([".tif", ".tiff"].includes(extension)) {
            const data = await fileService.storeTiffFileInfo(file, req.body.fileName, relativePath);

            try {
                await adminService.logActivity({
                    action: 'FILE_UPLOADED',
                    actorId: req.user.id,
                    entityType: 'GEOTIFF_FILES',
                    entityId: data.id
                })
            } catch (logErr) {
                console.error('Failed to log file upload activity:', logErr)
            }

            return res.status(200).json({
                success: true,
                message: "File received successfully",
            });
        }

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

module.exports = {
    uploadFile,
    processGeoJSON
}