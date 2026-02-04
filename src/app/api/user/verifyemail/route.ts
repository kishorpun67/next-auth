import dbConnect from "@/src/dbConfig/dbConfig";
import { NextRequest, NextResponse } from "next/server";
import User from "@/src/models/userModel";
import { babelIncludeRegexes } from "next/dist/build/webpack-config";

dbConnect()

export async function POST(request:NextRequest)  {
    try{
        const reqBody = await request.json();
        const {token}:any = reqBody
        const user :any = await User.findOne({verifyToken:token,verifyTokenExpiry: {$gt: Date.now()} })

        if(!user) {
            return NextResponse.json({error:'Invalid token', code:400}, {status:400})
        }
        user.isVerified =true
        user.verifyToken = undefined
        user.verifyTokenExpiry =  undefined
        await user.save()
        return NextResponse.json({message:"Email verified sucessfully" , success:true})
    } catch(error:any) {
        return NextResponse.json({error:error.message}, {status:400})
    }
}