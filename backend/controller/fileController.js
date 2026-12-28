const { prisma } = require('../lib/prisma');
const fileService = require('../services/fileService');
const geoJSONService = require("../services/geoJsonService");
const adminService = require('../services/adminService');
const fs = require("fs/promises");
const path = require("path");
const { EntityType } = require('@prisma/client');

async function getAllTiffFileInfo(req, res) {
    if (req.user.role != 'Admin') {
        return res.status(403).json({ error: "Forbidden" });
    }

    const info = await fileService.getAllTiffFilesInfo();
    res.json(info);
}

async function getAllJsonFileInfo(req, res) {
    if (req.user.role != 'Admin') {
        return res.status(403).json({ error: "Forbidden" });
    }

    const info = await fileService.getAllJsonFilesInfo();
    res.json(info);
}

const uploadFolder = path.resolve(process.cwd(), "uploads/temp");

async function deleteTiffFile(req, res) {
    if (req.user.role != 'Admin') {
        return res.status(403).json({ error: "Forbidden" });
    }

    try {
        const id = Number(req.params.id);

        const data = await fileService.getTiffFileById(id);

        if (!data) {
            return res.status(404).json({
                message: "TIFF file record not found"
            });
        }

        if (data.filePath) {
            const absolutePath = path.resolve(
                process.cwd(),
                data.filePath
            );

            if (!absolutePath.startsWith(uploadFolder + path.sep)) {
                return res.status(400).json({ message: "Invalid file path" });
            }

            try {
                await fs.unlink(absolutePath);
            } catch (error) {
                if (error.code !== "ENOENT") {
                    throw error;
                }
            }
        }

        await fileService.deleteTiffFileInfo(id);

        try {
            await adminService.logActivity({
                action: 'FILE_DELETED',
                actorId: req.user.id,
                entityType: 'GEOTIFF_FILES',
                entityId: id
            })
        } catch (logErr) {
            console.error('Failed to log GEOTIFF file deletion activity:', logErr)
        }

        return res.status(200).json({ message: "TIFF file file deleted successfully" });

    } catch (error) {
        console.error("TIFF file deletion error:", error);

        return res.status(500).json({ message: error.message });
    }
}

async function deleteJsonFile(req, res) {
    if (req.user.role != 'Admin') {
        return res.status(403).json({ error: "Forbidden" });
    }
    
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ message: "Invalid GeoJSON file ID" });
        }

        const data = await fileService.getJsonFileById(id);

        if (!data) {
            return res.status(404).json({ message: "GeoJSON file record not found" });
        }

        await geoJSONService.deleteGeoJsonTable(data.tableName);

        await fileService.deleteJsonFileInfo(id);

        try {
            await adminService.logActivity({
                action: 'FILE_DELETED',
                actorId: req.user.id,
                entityType: 'GEOJSON_FILES',
                entityId: id
            })
        } catch (logErr) {
            console.error('Failed to log GEOJSON FILE deletion activity:', logErr)
        }

        return res.status(200).json({ message: "GeoJSON file deleted successfully" });

    } catch (error) {
        console.error("GeoJSON file deletion error:", error);

        return res.status(500).json({  message: error.message });
    }
}

module.exports = {
    getAllTiffFileInfo,
    getAllJsonFileInfo,
    deleteTiffFile,
    deleteJsonFile
}