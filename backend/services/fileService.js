const { prisma } = require('../lib/prisma');

async function storeTiffFileInfo(file, fileName, filePath) {
    return await prisma.geoTiffFiles.create({
        data: {
            name: fileName,
            originalName: file.originalname,
            filePath: filePath,
            fileSizeInMb: (file.size / (1024 * 1024)).toFixed(2)
        }
    });
}

async function storeGeoJSONFileInfo(file, fileName, tableName) {
    return await prisma.geoJsonFiles.create({
        data: {
            name: fileName,
            originalName: file.originalname,
            tableName: tableName,
            fileSizeInKb: (file.size / 1024).toFixed(2)
        }
    });
}

async function getAllTiffFilesInfo() {
    return await prisma.geoTiffFiles.findMany();
}

async function getAllJsonFilesInfo() {
    return await prisma.geoJsonFiles.findMany();
}

async function getTiffFileById(id) {
    return await prisma.geoTiffFiles.findUnique({
        where: { id }
    });
}

async function getJsonFileById(id) {
    return await prisma.geoJsonFiles.findUnique({
        where: { id }
    });
}

async function deleteTiffFileInfo(id) {
    await prisma.geoTiffFiles.delete({
        where: { id }
    })
}

async function deleteJsonFileInfo(id) {
    await prisma.geoJsonFiles.delete({
        where: { id }
    })
}

async function updateTiffFileInfo(id, fileData) {
    return await prisma.geoTiffFiles.update({
        where: {
            id: Number(id)
        },
        data: {
            originalName: fileData.originalName,
            filePath: fileData.filePath,
            fileSizeInKb: fileData.fileSizeInKb
        }
    });
}

module.exports = {
    storeTiffFileInfo,
    storeGeoJSONFileInfo,
    getAllTiffFilesInfo,
    getAllJsonFilesInfo,
    getTiffFileById,
    getJsonFileById,
    deleteTiffFileInfo,
    deleteJsonFileInfo,
    updateTiffFileInfo
}