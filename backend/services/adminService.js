const { prisma } = require('../lib/prisma');

async function getCreatedUsers(id, limit) {
    return await prisma.activityLog.findMany({
        take: limit,
        where: {
            action: 'USER_CREATED',
            actorId: id,
            targetUserId: { not: null },
        },
        orderBy: { createdAt: 'desc' },
        select: {
            id: true,
            createdAt: true,
            targetUser: {
                select: {
                    id: true,
                    name: true,
                    username: true,
                    role: true,
                },
            },
        },
    })
}

async function getActivitLogs(limit) {
    return await prisma.activityLog.findMany({
        orderBy: { createdAt: 'desc' },
        take: limit,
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

async function createUser(name, username, password, role, actorId) {
    return await prisma.$transaction(async (tx) => {
        const newUser = await tx.users.create({
            data: {
                name,
                username,
                password,
                role,
            },
        });

        await tx.activityLog.create({
            data: {
                action: 'USER_CREATED',
                actorId: actorId,
                targetUserId: newUser.id,
                entityType: 'USERS',
                entityId: newUser.id,
            },
        });

        return newUser;
    });
}

async function updateUserRole(id, newRole, actorId) {
    return await prisma.$transaction(async (tx) => {
        await tx.users.update({
            where: { id },
            data: { role: newRole }
        });

        await tx.activityLog.create({
            data: {
                action: 'ACCESS_REVOKED',
                actorId: actorId,
                targetUserId: id,
                entityType: 'USERS',
                entityId: id,
            },
        });
    })
}

async function countCreatedUsers() {
    return await prisma.activityLog.count({
        where: { action: 'USER_CREATED' }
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

async function logActivity(data) {
    await prisma.activityLog.create({
        data: data 
    })
}

module.exports = {
    getCreatedUsers,
    getActivitLogs,
    createUser,
    updateUserRole,
    countCreatedUsers,
    countLoggedUsers,
    countActiveUsers,
    logActivity
}