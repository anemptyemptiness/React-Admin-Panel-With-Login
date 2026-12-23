const { Router } = require("express");
const { usersController } = require("./controller");
const { checkAccess } = require("../middlewares/checkAccess");

const usersRouter = Router();

usersRouter.post("/register", usersController.register);
usersRouter.post("/login", usersController.login);
usersRouter.post("/logout", usersController.logout);
usersRouter.get("/approve/:email", usersController.approve);
usersRouter.get("/", checkAccess, usersController.getListByFilter);
usersRouter.delete("/", checkAccess, usersController.delete);
usersRouter.post("/block", checkAccess, usersController.block);
usersRouter.post("/unblock", checkAccess, usersController.unblock);
usersRouter.delete("/unverified", checkAccess, usersController.deleteUnverified);

module.exports = {
    usersRouter: usersRouter,
};
