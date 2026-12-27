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

async function updateUserRole(id, newRole) {
    return await prisma.users.update({
        where: { id },
        data: { role: newRole }
    });
}

async function countCreatedUsers() {
    return await prisma.activityLog.count({
        where: { action: USER_CREATED }
    })
}

async function countLoggedUsers() {
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);

    return await prisma.users.count({
        where: {
            actionsPerformed: {
                some: {
                    action: 'USER_LOGIN',
                    createdAt: {
                        gte: startOfToday,
                    },
                },
            },
        },
    })
}

async function countActiveUsers() {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    thirtyDaysAgo.setHours(0, 0, 0, 0);

    return await prisma.users.count({
       where: {
            actionsPerformed: {
                some: {
                    action: 'USER_LOGIN',
                    createdAt: {
                        gte: thirtyDaysAgo,
                    },
                },
            },
        },
    })
}

module.exports = {
    getCreatedUsers,
    getActivitLogs,
    createUser,
    updateUserRole,
    countCreatedUsers,
    countLoggedUsers,
    countActiveUsers
}