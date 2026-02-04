import { NextRequest, NextResponse } from "next/server";
import jwt from 'jsonwebtoken';

const getDataFromToken = (request: NextRequest) => {
    try {
        // 1. Get the token
        const token = request.cookies.get('token')?.value || '';
        
        if (!token) {
            throw new Error("Authentication token missing");
        }

        // 2. Verify and extract ID
        // Note: jwt.verify is synchronous by default, so no 'await' needed here
        const decodedToken: any = jwt.verify(token, process.env.JWT_SCERET_KEY!);
        
        return decodedToken.id; 

    } catch (error: any) {
        // Throw the error so the calling function can catch it
        NextResponse.json({error:error.message, 'mesage':'error from getData'})
    }
}

export default getDataFromToken;