const { prisma } = require('../lib/prisma');

async function getCreatedUsers(id) {
    return await prisma.activityLog.findMany({
        where: {
            action: 'USER_CREATED',
            userId: id,
            targetUserId: { not: null },
        },
        orderBy: { createdAt: 'desc' },
        select: {
            id: true,
            createdAt: true,
            targetUser: {
                select: {
                    name: true,
                    username: true,
                    role: true,
                },
            },
        },
    })
}

async function getActivitLogs() {
    return await prisma.activityLog.findMany({
        orderBy: { createdAt: 'desc' },
        include: {
            actor: {
                select: { name: true },
            },
            targetUser: {
                select: { name: true },
            },
        },
    })
}

async function createUser(name, username, password, role) {
    return await prisma.users.create({
        data: {
            name,
            username,
            password,
            role
        }
    });
}

async function UpdateUserRole(id, newRole) {
    return await prisma.users.update({
        where: { id },
        data: { role: newRole }
    });
}

module.exports = {
    getCreatedUsers,
    getUserDeatils,
    getActivitLogs,
    createUser,
    UpdateUserRole
}