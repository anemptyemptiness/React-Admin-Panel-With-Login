const { Router, urlencoded } = require("express");
const { usersController } = require("./controller");
const { checkAccess } = require("../middlewares/checkAccess");

const usersRouter = Router();

usersRouter.post("/register", usersController.register);
usersRouter.post("/login", usersController.login);
usersRouter.post("/logout", usersController.logout);
usersRouter.get("/approve/:token", usersController.approve);
usersRouter.get("/", checkAccess, usersController.getListByFilter);
usersRouter.delete("/", checkAccess, usersController.delete);
usersRouter.post("/block", checkAccess, usersController.block);
usersRouter.post("/unblock", checkAccess, usersController.unblock);
usersRouter.delete("/unverified", checkAccess, usersController.deleteUnverified);
usersRouter.post("/forgot-password", usersController.forgotPassword);
usersRouter.post("/change-password", usersController.changePassword);
usersRouter.get("/email-by-crypt-token/:token", usersController.getEmailByCryptToken)
usersRouter.get("/me", checkAccess, usersController.getMe)

module.exports = {
    usersRouter: usersRouter,
};
