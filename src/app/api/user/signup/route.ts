import { NextResponse, NextRequest } from "next/server";
import bcrypt from "bcryptjs";
import dbConnect from "@/src/dbConfig/dbConfig";
import User from "@/src/models/userModel";
import { sendMail } from "@/src/helpers/mailer";

export async function POST(request: NextRequest) {
    console.log('welcome backend');
    try{
        await dbConnect();

        const reqBody =  await request.json()
        const {username, email, password} = reqBody

        const findUser = await User.findOne({username})
        if(findUser) {
            return NextResponse.json({error: "username already taken hora", data:findUser}, {status: 400})
        }
        // const findEmal = User.findOne({email})
        // if(findEmal) {
        //     return NextResponse.json({error: "Email already exist"}, {status:200})
        // }

        // hashPassword 
        const salt = bcrypt.genSaltSync(10);
        const hashPassword = bcrypt.hashSync(password, salt);
        
        const user = new User({
            username,
            email,
            password : hashPassword
        })
        const saveUser = await user.save()

        // send verification email
        await sendMail({email, emailType: "VERIFY", userId: saveUser._id})
        return NextResponse.json({
            message: "Created User Sucessfully",
            sucess:true,
            saveUser
        }, 
        {
            status:200
        }
        )
    } catch (error: any) {
        return NextResponse.json({error:error.message}, {status: 500})
    }

 
}
