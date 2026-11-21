const { prisma } = require('../lib/prisma');
const fileService = require('../services/fileService');

async function getAllTiffFileInfo(req, res) {
    const info = await fileService.getAllTiffFilesInfo();
    res.json(info);
}

async function getAllJsonFileInfo(req, res) {
    const info = await fileService.getAllJsonFilesInfo();
    res.json(info);
}

module.exports = {
    getAllTiffFileInfo,
    getAllJsonFileInfo
}