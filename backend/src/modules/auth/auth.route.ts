import { Router } from "express";
import { createUserController, loginUserController } from "./auction.controller.js";

const authRouter = Router();

authRouter.post("/register",createUserController);
authRouter.post("/login",loginUserController);

export {authRouter};