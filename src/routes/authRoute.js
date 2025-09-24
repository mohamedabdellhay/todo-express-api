import express from "express";
import AuthService from "../services/authService.js";

const authRouter = express.Router();

authRouter.post("/login", AuthService.login);
authRouter.post("/register", AuthService.register);

export default authRouter;
