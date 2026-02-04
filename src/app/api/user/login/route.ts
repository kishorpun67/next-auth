import { NextResponse, NextRequest } from "next/server";
import bcrypt from "bcryptjs";
import dbConnect from "@/src/dbConfig/dbConfig";
import User from "@/src/models/userModel";
import jwt from 'jsonwebtoken'

export async function POST(request: NextRequest)  {
   try{
        const reqBody = await request.json()
        const {email, password} = reqBody

        // check if user exsist  
        const user = await  User.findOne({email})
        if(!user) { 
            return NextResponse.json({error: "User doesn't exist"}, {status: 400})
        }

        // check if password is correct 
        const validPassword = bcrypt.compareSync(password, user?.password); // true
        if(!validPassword) {
            return NextResponse.json({error: "Invalid password"}, {status: 400})
        }

        // create token data 
        const tokenData = {
            id:user._id,
            username: user.username,
            email :user.email
        }

        const token = await jwt.sign(tokenData, process.env.JWT_SCERET_KEY, {expiresIn:"1h"})
        const response = NextResponse.json({message:'login sucessfully', success:true})
        response.cookies.set("token", token, {
            httpOnly:true,
            // path: "/",
            // secure:true,
        })
        return response;

   } catch(error: any) {
        return NextResponse.json({error:error.message}, {status:400})
   }
 }


dbConnect()