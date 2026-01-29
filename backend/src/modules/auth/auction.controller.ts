import { createUser, loginUserService } from "./auth.service.js";
import type { Request,Response } from "express";
export const createUserController = async (req:Request,res:Response)=>{
    const {name,password} = req.body;
    const result = await createUser(name,password);

    const { message, statusCode, data } = result;
    return res.status(statusCode).json({message,data})
}

export const loginUserController = async (req:Request,res:Response)=>{
    const {name,password} = req.body;
    const result = await loginUserService(name,password);

    const { message, statusCode, data } = result;
    return res.status(statusCode).json({message,data})
}
