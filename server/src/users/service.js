const { db } = require("../prisma/db");
const { hashPassword } = require("../utils/passwordCrypting");
const { smtp } = require("../smtp/smtp");
const { getRegistrationTemplate } = require("../smtp/templates");
const { UserStatuses } = require("../models/users");

const userService = {
    async register(user) {
        await db.orm.public.Users.create({
            name: user.name,
            email: user.email,
            password: await hashPassword(user.password),
            status: UserStatuses.UNVERIFIED,
        });

        try {
            void smtp.sendMail(
                user.email,
                "Task 5 itransition: Подтверждение регистрации",
                getRegistrationTemplate(user.email),
            );
        } catch {}
    },

    async login(email) {
        await db.orm.public.Users.where({ email: email }).updateFirst({ lastLoginAt: new Date() });
    },

    async approve(email) {
        await db.orm.public.Users.where({ email: email }).updateFirst({ status: UserStatuses.ACTIVE });
    },

    async getListByFilter(filter) {
        return await db.orm.public.Users.
            where(
                (filter.email ? (u) => u.email.ilike(`%${filter.email}%`) : {})
            ).
            where(
                (filter.status ? (u) => u.status.eq(filter.status) : {})
            ).
            orderBy((u) => filter.lastLoginAt === "1" ? u.lastLoginAt.asc() : u.lastLoginAt.desc()).
            select("id", "email", "name", "status", "lastLoginAt").
            all();
    },

    async delete(emails) {
        await db.orm.public.Users.
            where(
                (u) => u.email.in(emails),
            ).
            deleteAll();
    },

    async block(emails) {
        await db.orm.public.Users.
            where(
                (u) => u.email.in(emails),
            ).
            updateAll({
                status: UserStatuses.BLOCKED,
            });
    },

    async unblock(emails) {
        await db.orm.public.Users.
            where(
                (u) => u.email.in(emails),
            ).
            where(
                (u) => u.status.eq(UserStatuses.BLOCKED),
            )
            updateAll({
                status: UserStatuses.ACTIVE,
            });
    },

    async deleteUnverified() {
        await db.orm.public.Users.
            where({
                status: UserStatuses.UNVERIFIED,
            }).
            deleteAll();
    },

    async getById(id) {
        return await db.orm.public.Users.first({
            id: id,
        });
    },

    async getByEmail(email) {
        return await db.orm.public.Users.first({
            email: email,
        });
    },
};

module.exports = {
    userService: userService,
};
