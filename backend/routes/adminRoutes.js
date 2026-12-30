const { Router } = require("express");
const adminController = require('../controller/adminController');
const passport_jwt = require('../middleware/passport-jwt');

const adminRouter = Router();

adminRouter.post('/user', passport_jwt.authenticate("jwt", { session: false }), adminController.createUser);

adminRouter.get('/user', passport_jwt.authenticate("jwt", { session: false }), adminController.getCreatedUsers);

adminRouter.get('/logs', passport_jwt.authenticate("jwt", { session: false }), adminController.getActivityLogs);

adminRouter.put('/role/:id', passport_jwt.authenticate("jwt", { session: false }), adminController.revokeUserRole);

adminRouter.get('/count/:type', passport_jwt.authenticate("jwt", { session: false }), adminController.getCount);

adminRouter.get('/overview/users', passport_jwt.authenticate("jwt", { session: false }), adminController.getRecentUserOverview);

adminRouter.get('/overview/logs', passport_jwt.authenticate("jwt", { session: false }), adminController.getRecentLogOverview);

module.exports = adminRouter