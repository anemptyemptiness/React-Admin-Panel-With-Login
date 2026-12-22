const { userService } = require("./service");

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
            const [email, password] = req.body;

            await userService.login(email, password);

            req.cookie.email = email;

            return resp.json(200).json();
        } catch (error) {
            return resp.status(500).json({
                error: error,
            });
        }
    },

    async logout(req, resp) {
        try {
            const email = req.cookie.email;

            await userService.logout(email);

            req.session.destroy();
        } catch (error) {
            return resp.status(500).json({
                error: error,
            });
        }
    },

    async approve(req, resp) {
        try {
            const email = req.params.email;
            if (!email || email === "") return resp.status(400).json({ error: "Email is invalid" });

            await userService.approve(email);

            return resp.status(200).json();
        } catch (error) {
            return resp.status(500).json({
                error: error,
            });
        }
    },

    async getListByFilter(req, resp) {
        try {
            const [
                lastLoginAt,
                email,
            ] = req.query;

            return resp.status(200).json({
                users: await userService.getListByFilter({
                    email: email,
                    lastLoginAt: lastLoginAt,
                }),
            });
        } catch (error) {
            return resp.status(500).json({
                error: error,
            });
        }
    },

    async delete(req, resp) {
        try {
            const emails = req.body.emails;

            if (!Array.isArray(emails)) return resp.status(400).json({ error: "invalid emails" });
            if (emails.length === 0) return resp.status(200).json();
            
            for (let i = 0; i < emails.length; i++)
                if (typeof emails.at(i) !== "string") return resp.status(400).json({ error: "invalid email" });


        } catch (error) {
            return resp.status(500).json({
                error: error,
            });
        }
    },

    async block(req, resp) {
        try {
            
        } catch (error) {
            return resp.status(500).json({
                error: error,
            });
        }
    },

    async unblock(req, resp) {
        try {
            
        } catch (error) {
            return resp.status(500).json({
                error: error,
            });
        }
    },

    async deleteUnverified(req, resp) {
        try {
            
        } catch (error) {
            return resp.status(500).json({
                error: error,
            });
        }
    },
};

module.exports = {
    usersController: usersController,
};
