const { userService } = require("../users/service");
const { UserStatuses } = require("../models/users");

async function checkAccess(req, resp, next) {
    try {
        if (!req.session || !req.session.id) return resp.status(401).json({
            error: "invalid session",
        });

        const user = await userService.getByEmail(req.session.id);
        if (!user) return resp.status(401).json({
            error: "user not found",
        });
        if (user.status === UserStatuses.BLOCKED) return resp.status(403).json({
            error: "user is blocked",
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
