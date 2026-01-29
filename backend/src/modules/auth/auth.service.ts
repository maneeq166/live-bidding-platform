import { prisma } from "../../lib/prisma.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"
export const createUser = async (name:string,password:string)=>{
    if(!name||!password){
        return {
            data:null,
            message:"Required fields are missing",
            statusCode:400
        }
    }

    const userExists = await prisma.user.findUnique({where:{name}});

    if(userExists){
        return {
            data:null,
            message:"User already exists",
            statusCode:400        
        }
    
    }

    const hashedPassword = await bcrypt.hash(password,10);

    const user = await prisma.user.create({data:{name,password:hashedPassword}})

    const token = jwt.sign({name,id:user.id},process.env.JWT_SECRET as any);


    return {
        data:token,
        message:`user created ${name}`,
        statusCode:201
    }
}

export const loginUserService = async (name:string,password:string)=>{
    if(!name||!password){
        return {
            data:null,
            message:"Required fields are missing",
            statusCode:400
        }
    }

    const userExists = await prisma.user.findUnique({where:{name}})

    if(!userExists){
        return{
            data:null,
            message:"User does not exist",
            statusCode:400
        }
    }

    const token = jwt.sign({name,id:userExists.id},process.env.JWT_SECRET as any);

    return {
        data:token,
        message:`${userExists.name} Logged in`,
        statusCode:200
    }
}


