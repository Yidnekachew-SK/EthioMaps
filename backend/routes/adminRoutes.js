const { Router } = require("express");
const adminController = require('../controller/adminController');

const adminRouter = Router();

//adminRouter.get('/', );

adminRouter.post('/user', adminController.createUser);

adminRouter.get('/user', adminController.getCreatedUsers);

adminRouter.get('/logs', adminController.getActivityLogs);

adminRouter.put('/role/:id', adminController.updateUserRole);

adminRouter.get('/count/:type', adminController.getCount)

module.exports = adminRouter