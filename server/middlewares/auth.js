
import { clerkClient } from "@clerk/express";

export const auth = async (req,res,next)=>{
    try{
const { userId, has } = await req.auth();
const user = await clerkClient.users.getUser(userId);
next()
    }catch (error){
res.json({ success: false, message: error.message})
    }
}