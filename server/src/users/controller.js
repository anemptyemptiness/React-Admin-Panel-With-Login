const { userService } = require("./service");
const { verifyPassword } = require("../utils/passwordCrypting");
const { UserStatuses } = require("../models/users");
const { decryptEmail } = require("../utils/crypt");

const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;

const usersController = {
    async register(req, resp) {
        try {
            const {name, email, password} = req.body;

            if (password.length < 1) return resp.status(400).json({
                error: "user: wrong password length",
            });

            await userService.register({ 
                name: name, 
                email: email, 
                password: password, 
            });

            return resp.status(200).json();
        } catch (error) {
            return resp.status(500).json({
                error: error.message,
            });
        }
    },

    async login(req, resp) {
        try {
            const {email, password, rememberMe} = req.body;

            const user = await userService.getByEmail(email);
            if (!user) return resp.status(400).json({
                error: "invalid email or password",
            })
            if (user.status === UserStatuses.BLOCKED) return resp.status(400).json({
                error: "invalid user status",
            });
            if (!(await verifyPassword(user.password, password))) return resp.status(400).json({
                error: "invalid email or password",
            });

            await userService.login(email);

            req.session.userId = String(user.id);
            
            if (rememberMe) req.session.cookie.maxAge = THIRTY_DAYS_MS;

            return resp.status(200).json();
        } catch (error) {
            return resp.status(500).json({
                error: error.message,
            });
        }
    },

    async logout(req, resp) {
        try {
            const userId = req.session.userId;
            if (!userId) return resp.status(401).json({
                error: "invalid session",
            });

            const user = await userService.getById(userId);            
            if (!user) return resp.status(401).json({
                error: "invalid user",
            });

            return req.session.destroy((error) => {
                if (error) {
                    return resp.status(500).json({
                        error: error.message,
                    });
                }

                resp.clearCookie("connect.sid", {
                    path: "/",
                    httpOnly: true,
                    secure: req.secure || false,
                });

                return resp.status(200).json();
            });
        } catch (error) {
            return resp.status(500).json({
                error: error.message,
            });
        }
    },

    async approve(req, resp) {
        try {
            const token = req.params.token;
            if (!token) return resp.status(400).json({
                error: "invalid token",
            });

            const email = decryptEmail(token);
            if (!email) return resp.status(400).json({
                error: "invalid token",
            });

            const user = await userService.getByEmail(email);
            if (!user) return resp.status(400).json({
                error: "invalid email",
            });
            if (user.status !== UserStatuses.UNVERIFIED) return resp.status(400).json({
                error: "invalid user status",
            });

            await userService.approve(email);

            return resp.status(200).json();
        } catch (error) {
            return resp.status(500).json({
                error: error.message,
            });
        }
    },

    async getListByFilter(req, resp) {
        try {
            const {
                lastLoginAt,
                email,
                status,
            } = req.query;

            return resp.status(200).json({
                users: await userService.getListByFilter({
                    email: email,
                    status: status,
                    lastLoginAt: lastLoginAt,
                }),
            });
        } catch (error) {
            return resp.status(500).json({
                error: error.message,
            });
        }
    },

    async delete(req, resp) {
        try {
            const emails = req.body.emails;

            if (!usersController.checkEmails(emails)) return resp.status(400).json({ error: "invalid email" });
            if (emails.length === 0) return resp.status(200).json();

            await userService.delete(emails);

            return resp.status(200).json()
        } catch (error) {
            return resp.status(500).json({
                error: error.message,
            });
        }
    },

    async block(req, resp) {
        try {
            const emails = req.body.emails;

            if (!usersController.checkEmails(emails)) return resp.status(400).json({ error: "invalid email" });
            if (emails.length === 0) return resp.status(200).json();

            await userService.block(emails);

            return resp.status(200).json()
        } catch (error) {
            return resp.status(500).json({
                error: error.message,
            });
        }
    },

    async unblock(req, resp) {
        try {
            const emails = req.body.emails;

            if (!usersController.checkEmails(emails)) return resp.status(400).json({ error: "invalid email" });
            if (emails.length === 0) return resp.status(200).json();

            await userService.unblock(emails);

            return resp.status(200).json()
        } catch (error) {
            return resp.status(500).json({
                error: error.message,
            });
        }
    },

    async deleteUnverified(req, resp) {
        try {
            await userService.deleteUnverified();

            return resp.status(200).json()
        } catch (error) {
            return resp.status(500).json({
                error: error.message,
            });
        }
    },

    async forgotPassword(req, resp) {
        try {
            const email = req.body.email;
            if (!email) return resp.status(400).json({
                error: "invalid email",
            });

            const user = await userService.getByEmail(email);
            if (!user) return resp.status(404).json({
                error: "user not found",
            });

            await userService.forgotPassword(user.email);

            return resp.status(200).json();
        } catch (error) {
            return resp.status(500).json({
                error: error.message,
            });
        }
    },

    async changePassword(req, resp) {
        try {
            const { email, password } = req.body;
            if (!email || !password) return resp.status(400).json({
                error: "invalid email or password",
            });

            const user = await userService.getByEmail(email);
            if (!user) return resp.status(404).json({
                error: "user not found",
            });
            if (user.status === UserStatuses.BLOCKED) return resp.status(400).json({
                error: "user is blocked",
            });

            await userService.changePassword(email, password);

            return resp.status(200).json();
        } catch (error) {
            return resp.status(500).json({
                error: error.message,
            });
        }
    },

    async getEmailByCryptToken(req, resp) {
        try {
            const token = req.params.token;
            if (!token) return resp.status(400).json({
                error: "invalid token",
            });

            const email = decryptEmail(token)
            if (!email) return resp.status(400).json({
                error: "invalid email",
            });

            return resp.status(200).json({
                email: email,
            });
        } catch (error) {
            return resp.status(500).json({
                error: error.message
            });
        }
    },

    async getMe(req, resp) {
        try {
            if (!req.session) return resp.status(401).json({
                error: "invalid session",
            });
            if (!req.session.userId) return resp.status(401).json({
                error: "invalid session",
            });

            const user = await userService.getById(req.session.userId);
            if (!user) return resp.status(401).json({
                error: "invalid user",
            });

            return resp.status(200).json(user);
        } catch (error) {
            return resp.status(500).json({
                error: error.message,
            });
        }
    },

    checkEmails(emails) {
        if (!Array.isArray(emails)) return false;
        for (let i = 0; i < emails.length; i++) if (typeof emails.at(i) !== "string") return false;
        return true;
    },
};

module.exports = {
    usersController: usersController,
};
