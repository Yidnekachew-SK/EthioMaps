const fs = require("fs/promises");
const path = require("path");
const fileService = require('../services/fileService');
const { updateGeoJsonDynamic } = require("../services/geoJsonUpdateService");

const UPLOADS_DIR = path.resolve(process.cwd(), "uploads/temp");

async function updateTiffFile(req, res) {
    let newFilePath;
    let databaseUpdated = false;

    if (req.user.role != 'GISAdmin') {
        return res.status(403).json({ error: "Forbidden" });
    }

    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ message: "Invalid TIFF file ID" });
        }

        const file = req.file;

        if (!file) {
            return res.status(400).json({ message: "Please select a TIFF file" });
        }

        const record = await fileService.getTiffFileById(id);

        if (!record) {
            await fs.unlink(file.path).catch(() => {});

            return res.status(404).json({ message: "TIFF file record not found" });
        }

        newFilePath = path.resolve(file.path);

        if (!newFilePath.startsWith(UPLOADS_DIR + path.sep)) {
            throw new Error("Invalid upload directory");
        }

        const relativePath = path.relative( process.cwd(), newFilePath);
        const oldFilePath = record.filePath ? path.resolve(process.cwd(), record.filePath) : null;

        if (oldFilePath && !oldFilePath.startsWith(UPLOADS_DIR + path.sep)) {
            throw new Error("Invalid existing file path");
        }

        await fileService.updateTiffFileInfo(id, {
            name: req.body.fileName?.trim() || record.name,
            originalName: file.originalname,
            filePath: relativePath,
            fileSizeInMb: (file.size / 1024).toFixed(2)
        });

        databaseUpdated = true;

        if (oldFilePath && oldFilePath !== newFilePath) {
            try {
                await fs.unlink(oldFilePath);
            } catch (error) {
                if (error.code !== "ENOENT") {
                    console.error("Old TIFF file deletion error:", error);
                }
            }
        }

        try {
            await adminService.logActivity({
                action: 'FILE_UPDATED',
                actorId: req.user.id,
                entityType: 'GEOTIFF_FILES',
                entityId: id
            })
        } catch (logErr) {
            console.error('Failed to log file update activity:', logErr)
        }

        return res.status(200).json({ success: true, message: "TIFF file updated successfully" });

    } catch (error) {
        console.error("TIFF update error:", error);

        if (newFilePath && !databaseUpdated) {
            await fs.unlink(newFilePath).catch(() => {});
        }

        return res.status(500).json({ success: false, message: error.message });
    }
}

async function updateGeoJson(req, res) {
    if (req.user.role != 'GISAdmin') {
        return res.status(403).json({ error: "Forbidden" });
    }
    
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ message: "Invalid GeoJSON file ID." });
        }

        const geoJsonFile = await fileService.getJsonFileById(id);

        if (!geoJsonFile) {
            return res.status(404).json({ message: "GeoJSON file not found." });
        }

        if (!req.file) {
            return res.status(400).json({ message: "Please upload a GeoJSON file." });
        }

        const geojson = JSON.parse(req.file.buffer.toString("utf8"));
        const tableName = geoJsonFile.tableName;
        const result = await updateGeoJsonDynamic( tableName, geojson);

        try {
            await adminService.logActivity({
                action: 'FILE_DELETED',
                actorId: req.user.id,
                entityType: 'GEOJSON_FILES',
                entityId: id
            })
        } catch (logErr) {
            console.error('Failed to log file update activity:', logErr)
        }

        return res.status(200).json({ message: "GeoJSON updated successfully.", ...result });

    } catch (error) {
        console.error("GeoJSON update error:", error);

        return res.status(400).json({ message: error.message });
    }
}

module.exports = {
    updateTiffFile,
    updateGeoJson
}