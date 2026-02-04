import {NextResponse, NextRequest} from 'next/server'
import getDataFromToken from '@/src/helpers/getDataFromToken'
import User from '@/src/models/userModel'
import dbConnect from "@/src/dbConfig/dbConfig"

export async function GET(request:NextRequest) {
    try {
        // const token 
        const userId = await getDataFromToken(request);
        const user = await User.findById({_id:userId}).select("-password -isAdmin")
        return NextResponse.json({message:'User found', data:user})
    } catch(error : any) {
        return  NextResponse.json({error:error.message}, {status:400})
    }
}

dbConnect()