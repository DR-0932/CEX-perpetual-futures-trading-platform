import type {Request,Response} from "express"
import { prisma } from '@cex/db'
import argon2 from "argon2";
import { signup_schema,login_schema } from "@cex/validation"
import { createAccessToken, createRefreshToken, RefreshTokenError, revokeRefreshToken, rotateAccessToken} from "../helper/token.js";

export async function signup(req:Request,res:Response):Promise<void>{
    const parsedBody = signup_schema.safeParse(req.body);
    
    if(!parsedBody.success){
        res.status(400).json({error:"Validation Error"})
        // console.log(parsedBody.error)
        return;
    }

    const {username,password,email,name} = parsedBody.data
    try{
        const hashed_password = await argon2.hash(password);
        const user = await prisma.user.create({
            data:{
                name,
                username,
                password:hashed_password,
                email   
            }
        })
        res.status(201).json({
            message:"user registered successfully",
            userId:user.id
        })
    }catch(e){
        console.log(e)
        res.status(400).json({e:"user already exists or internal server error"})
    }
}


export async function login(req:Request,res:Response):Promise<void>{
    const parsedBody = login_schema.safeParse(req.body);  //add zod
   
    if(!parsedBody.success){
        res.status(400).json({error:"Validation Error"})
        // console.log(parsedBody.error)
        return;
    } 
    const {identifier , password} = parsedBody.data
    try{
        const user = await prisma.user.findUnique({
                where: {
                username: identifier,
                }
            });

        if(!user){
            res.status(401).json({error:"user not found"})
            return;
        }
        
        const password_match =await argon2.verify( password, user?.password )
        if(!password_match){
            res.status(401).json({ error:"invalid password or username/email" })
            return
        }
        
        const token = createAccessToken(user.id);
        const refreshToken = await createRefreshToken(user.id);
        
        res.status(200).json({ token,refreshToken });
    
    }catch(e){
        console.error(e)
        res.status(500).json({ error:"interval server error" })
    }
}

export async function refresh(req:Request,res:Response) {
    const {refreshToken} = req.body ?? {};
    if(!refreshToken || typeof refreshToken !== "string"){
        res.status(400).json({ message: "Invalid refresh token"})
        return 
    }
  
    try {
        const token = await rotateAccessToken(refreshToken);
        res.status(200).json({ token })
    
    } catch (error) {
        if (error instanceof RefreshTokenError) {
        res.status(401).json({ message: error.message })
        return
    }
    throw error
  }    
}

export async function logout(req:Request, res:Response){
    const {refreshToken} = req.body ?? {};
    if(refreshToken && typeof refreshToken === "string"){
        await revokeRefreshToken(refreshToken);
    }
    res.status(200).json({ message: "Logged out"});
}

export async function me(req: Request, res: Response): Promise<void> {
    try {
        console.log("req.userId:", req.userId);
        const user = await prisma.user.findUnique({
            where: { id: req.userId },
            select: { id: true, username: true, email: true, name: true }
        })
        res.json(user)
   
    } catch (e) {
        res.status(500).json({ error: "internal server error",e })
    }
}