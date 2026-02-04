"use client"

import axios from "axios"
import Link from "next/link"
import { useParams } from "next/navigation"
import { useState, useEffect } from "react"


export default function VerifyEmailPage() {
    const [token, setToken] = useState("")
    const [verified, setVerified] = useState(false)
    const [error, setError] = useState(false)

    const verifyUserEmail = async() => {
        
        try {
            const response = await axios.post('/api/user/verifyemail', {token})
            console.log(response, 'thisreponse');
            setVerified(true)
        } catch(error:any) {
            setError(true)
            throw new Error(error.message)
        }
    }

    useEffect(()=>{
        const token = window.location.search.split("=")[1];
        setToken(token)
    })
    useEffect(()=>{
        if(token.length > 0) {
            verifyUserEmail()
        }
    }, [token])

    return (
        <>
            <div className="bg-gray-50 min-h-screen flex items-center justify-center px-4">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden">
                <div className="p-8 space-y-6">
                    <h4>Verif Email</h4>
                    <p>{token ? token : 'no data'}</p>
                    {verified && (
                        <div>
                            <h2>Email Verified</h2>
                            <Link href="/loging"> Login
                            </Link>
                        </div>
                        
                    )}
                    {error && (
                        <h3>
                            {error}
                        </h3>
                    )}
                </div>
            </div>
        </div>
        </>
    )
}