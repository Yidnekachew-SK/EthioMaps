const { body, validationResult, matchedData } = require('express-validator');
const bcrypt = require("bcryptjs");
const adminService = require('../services/adminService');

const ALLOWED_ROLES = ['SuperAdmin', 'GISAdmin', 'user'];
const validateCreatedUser = [
    body('fullname').trim()
        .isAlpha('en-US', { ignore: ' ' }).withMessage('Name should only be letters'),
    body('username').trim()
        .isAlphanumeric().withMessage('Username should only be letters and numbers'),
    body('password').trim()
        .matches(/^[a-zA-Z0-9_@,!#\-]+$/).withMessage('Invalid character used.')
        .isLength({min: 8}).withMessage('Password must be atleast 8 characters long'),
    body('role').trim()
        .isIn(ALLOWED_ROLES).withMessage(`Role must be one of: ${ALLOWED_ROLES.join(', ')}`),
]

const createUser = [
    validateCreatedUser,
    async (req, res) => {
        if (req.user.role != 'SuperAdmin') {
            return res.status(403).json({ error: "Forbidden" });
        }

        const error = validationResult(req);
        if(!error.isEmpty()) {
            return res.status(400).json({errors: error.mapped()})
        }

        const id = req.user.id;

        try {
            const { fullname, username, password, role } = matchedData(req);
            const hashedPassword = await bcrypt.hash(password, 10);

            await adminService.createUser(fullname, username, hashedPassword, role, id);

            return res.status(201).json({ message: 'User created successfully.' });
        } catch (err) {
            console.error(err);
            if (err.code === 'P2002') {
                return res.status(409).json({ message: 'Username is already taken' });
            }
        }
    }
]

async function getCreatedUsers(req, res) {
    const adminId = req.user.id;

    if (req.user.role != 'SuperAdmin') {
        return res.status(403).json({ error: "Forbidden" });
    }

    const createdUsers = await adminService.getCreatedUsers(adminId);

    if (createdUsers.length === 0) {
        return res.json([]);
    }

    const data = createdUsers.map((log) => ({
        ...log.targetUser,
        logId: log.id,
        createdAt: user.createdAt,
    }));

    return res.json(data);
}

async function getActivityLogs(req, res) {
    if (req.user.role != 'SuperAdmin') {
        return res.status(403).json({ error: "Forbidden" });
    }

    const data = await adminService.getActivitLogs();

    return res.json(data);
}

async function revokeUserRole(req, res) {
    if (req.user.role != 'SuperAdmin') {
        return res.status(403).json({ error: "Forbidden" });
    }

    await adminService.updateUserRole(Number(req.params.id), 'revoked', req.user.id);
    return res.json({ message: "User role revoked successfully." });
}

async function getCount(req, res) {
    if (req.user.role != 'SuperAdmin') {
        return res.status(403).json({ error: "Forbidden" });
    }

    try {
        if (req.params.type === 'users') {
            let count = await adminService.countCreatedUsers();
            return res.json({ count });
        } else if (req.params.type === 'login') {
            let count = await adminService.countLoggedUsers();
            return res.json({ count });
        } else if (req.params.type === 'active') {
            let count = await adminService.countActiveUsers();
            return res.json({ count });
        }
    } catch (error) {
        console.error(error);
        return res.json({message: error})
    }
}

async function getRecentUserOverview (req, res) {
    if (req.user.role != 'SuperAdmin') {
        return res.status(403).json({ error: "Forbidden" });
    }

    try {
        const users = await adminService.getCreatedUsers(req.user.id, 4);

        const data = users.map((user) => ({
            ...user.targetUser,
            logId: user.id,
            createdAt: user.createdAt,
        }));

        return res.json(data);
    } catch (err) {
        console.error(err);
        return res.json({ message: err });
    }
}

async function getRecentLogOverview (req, res) {
    if (req.user.role != 'SuperAdmin') {
        return res.status(403).json({ error: "Forbidden" });
    }

    try {
        const data = await adminService.getActivitLogs(4);
        return res.json(data);
    } catch (err) {
        console.error(err);
        return res.json({ message: err });
    }
}

module.exports = {
    createUser,
    getCreatedUsers,
    getActivityLogs,
    revokeUserRole,
    getCount,
    getRecentUserOverview,
    getRecentLogOverview
}