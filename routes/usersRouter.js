const express = require("express");
const userController = require("../controller/userController");
const usersRouter = express.Router();

usersRouter.post("/add", userController.addNewUser);
usersRouter.post("/login", userController.checkUser);
module.exports = usersRouter;
