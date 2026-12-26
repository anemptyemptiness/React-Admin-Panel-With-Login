const { db } = require("../prisma/db");
const { hashPassword } = require("../utils/passwordCrypting");
const { smtp } = require("../smtp/smtp");
const { 
    getRegistrationTemplate, 
    getForgotPasswordTemplate,
    getChangedPasswordTemplate,
} = require("../smtp/templates");
const { UserStatuses } = require("../models/users");
const { encryptEmail } = require("../utils/crypt");

const userService = {
    async register(user) {
        await db.orm.public.Users.create({
            name: user.name,
            email: user.email,
            password: await hashPassword(user.password),
            status: UserStatuses.UNVERIFIED,
        });

        try {
            const encryptedEmail = encryptEmail(email);

            void smtp.sendMail(
                user.email,
                "Task 5 itransition: Подтверждение регистрации",
                getRegistrationTemplate(encryptedEmail),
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
        let query = db.orm.public.Users;

        if (filter.email) {
            query = query.where((u) => u.email.ilike(`%${filter.email}%`));
        }

        if (filter.status) {
            query = query.where((u) => u.status.eq(filter.status));
        }

        if (filter.lastLoginAt !== undefined) {
            query = query.orderBy((u) =>
                filter.lastLoginAt === "1" ? u.lastLoginAt.asc() : u.lastLoginAt.desc()
            );
        }

        return await query
            .select("id", "email", "name", "status", "lastLoginAt")
            .all();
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
            ).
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

    async forgotPassword(email) {
        const encryptedEmail = encryptEmail(email);

        await smtp.sendMail(
            email, 
            "Task 5 itransition: Восстановление пароля", 
            getForgotPasswordTemplate(encryptedEmail),
        );
    },

    async changePassword(email, password) {
        await db.orm.public.Users.
            where({
                email: email,
            }).
            updateFirst({
                password: await hashPassword(password),
            });
        
        try {
            void smtp.sendMail(
                email, 
                "Task 5 itransition: Пароль изменён", 
                getChangedPasswordTemplate(),
            )
        } catch {}
    },

    async getById(id) {
        return await db.orm.public.Users.
        select("id", "email", "name", "status", "lastLoginAt").
        first({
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
