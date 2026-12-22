const { db } = require("../prisma/db");
const { hashPassword } = require("../utils/passwordCrypting");
const { smtp } = require("../smtp/smtp");
const { getRegistrationTemplate } = require("../smtp/templates");

const userService = {
    async register(user) {
        try {
            await db.orm.public.Users.create({
                name: user.name,
                email: user.email,
                password: await hashPassword(user.password),
                status: UserStatuses.UNVERIFIED,
            });

            await smtp.sendMail(
                user.email,
                "Task 5 itransition: Подтверждение регистрации",
                getRegistrationTemplate(user.email),
            );
        } catch (error) {
            return error;
        }
    },

    async login(email, password) {
        try {
            const user = await db.orm.public.Users.first({
                email: email,
                status: {
                    not: UserStatuses.BLOCKED,
                },
            });
            
            if (!user) throw new Error(`get user: user ${email} not found`);
            if (await hashPassword(password) !== user.password) throw new Error(`invalid password`);
            
            await db.orm.public.Users.where({ email: email }).updateFirst({ lastLoginAt: new Date() });
        } catch (error) {
            return error;
        }
    },

    async logout(email) {
        try {
            const user = await db.orm.public.Users.first({
                email: email,
            });

            if (!user) throw new Error(`get user: user ${email} not found`);
        } catch (error) {
            return error;
        }
    },

    async approve(email) {
        try {
            const user = await db.orm.public.Users.first({ 
                email: email, 
                status: UserStatuses.UNVERIFIED,
            });

            if (!user) throw new Error(`get user: user ${email} not found`);

            await db.orm.public.Users.where({ email: email }).updateFirst({ status: UserStatuses.ACTIVE });
        } catch (error) {
            return error;
        }
    },

    async getListByFilter(filter) {
        try {
            return await db.orm.public.Users.where({
                email: {
                    contains: filter.email,
                    mode: "insensitive",
                },
            }).orderBy({
                lastLoginAt: filter.lastLoginAt === 1 ? "ASC" : "DESC",
            }).all();
        } catch (error) {
            return error;
        }
    },

    async delete(emails) {
        try {
            await db.orm.public.Users.where({
                email: {
                    in: emails,
                },
            }).deleteAll();
        } catch (error) {
            return error;
        }
    },

    async block(emails) {
        try {
            await db.orm.public.Users.where({
                email: {
                    in: emails,
                },
            }).updateAll({
                status: UserStatuses.BLOCKED,
            });
        } catch (error) {
            return error;
        }
    },

    async unblock(emails) {
        try {
            await db.orm.public.Users.where({
                email: {
                    in: emails,
                },
            }).updateAll({
                status: UserStatuses.ACTIVE,
            });
        } catch (error) {
            return error;
        }
    },

    async deleteUnverified(emails) {
        try {
            await db.orm.public.Users.where({
                email: {
                    in: emails,
                },
                status: UserStatuses.UNVERIFIED,
            }).deleteAll();
        } catch (error) {
            return error;
        }
    },

    async getByEmail(email) {
        try {
            const user = await db.orm.public.Users.first({
                email: email,
            });

            if (!user) throw new Error(`get user: user ${email} not found`);

            return user;
        } catch (error) {
            return error;
        }
    }
};

module.exports = {
    userService: userService,
};
