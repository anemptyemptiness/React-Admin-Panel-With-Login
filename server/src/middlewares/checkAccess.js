const { userService } = require("../users/service");

async function checkAccess(req, resp, next) {
    try {
        const user = userService.getByEmail(req.cookie.email);
        if (user.status !== UserStatuses.ACTIVE) throw new Error("user is not active");
    } catch (error) {
        return error;
    }

    next();
}

module.exports = {
    checkAccess: checkAccess,
};
