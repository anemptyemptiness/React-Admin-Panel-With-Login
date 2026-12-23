const { userService } = require("../users/service");
const { UserStatuses } = require("../models/users");

async function checkAccess(req, resp, next) {
    try {
        if (!req.session.email) throw new Error("invalid session");

        const user = await userService.getByEmail(req.session.email);
        if (user.status !== UserStatuses.ACTIVE) return resp.status(403).json({
            error: "user is not active",
        });
    } catch (error) {
        return resp.status(500).json({
            error: error.message,
        })
    }

    next();
}

module.exports = {
    checkAccess: checkAccess,
};
