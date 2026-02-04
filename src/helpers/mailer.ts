import nodemailer from 'nodemailer'
import User from "@/src/models/userModel";
import bcryptjs from 'bcryptjs'
import { Html } from 'next/document'

export const sendMail = async({email, emailType, userId} :any) =>{
    try{
        const   hashToken = await bcryptjs.hash(userId.toString(), 10)
        if(emailType ==="VERIFY") {
            const user =  await User.findByIdAndUpdate(userId
                ,{  
                    verifyToken:hashToken,
                    verifyTokenExpiry: Date.now() +3600000, 
                },
                {new:true, runValidators:true}
            )
        } else if(emailType==="RESET"){
            const user = User.findByIdAndUpdate({_id:userId}
                ,{  
                    verifyToken:hashToken,
                    verifyTokenExpiry: Date.now() +3600000, 
                },
                {new:true, runValidators:true}
            )
        }

        const transport = nodemailer.createTransport({
            host: "sandbox.smtp.mailtrap.io",
            port: 2525,
            auth: {
            user: "1b47c9f2685ca0",
            pass: "34b19b2f0ed3f9"
            }
        });

        const mailOptions = {
            from:'kishorpun@gmail.com',
            to:email,
            subject: emailType === "VERIFY" ? "Verify your email" : "Reset your password",
            html: `<p>CliCK <a href="${process.env.DOMAIN}/verifyemail?token=${hashToken}">here</a>
            to ${emailType=== "VERIFY" ? "verify your email" : "reset your password" }</p>`
        }
        
        const mailResponse = await transport.sendMail(mailOptions)
        return mailResponse
    } catch (error : any) {
        throw new Error(error.message)
    }
}