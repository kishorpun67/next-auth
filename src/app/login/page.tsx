
"use client"
import Link from "next/link"
import React, { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import axios, { Axios } from "axios"
import toast from "react-hot-toast"
export  default function loginPage() {
    const router = useRouter()
    const [user, setUser] = React.useState({
        email: "" ,
        password: ""
    })
    const [disableButton, setDisableButton] = useState(false)
    const [loading, setLoading] = useState(false)
    const login = async () => {
        try{
            console.log(user);
            setLoading(true)
            let response = await axios.post("/api/user/login", user)
            console.log(response);
            router.push('/profile')
        }catch(error: any) {
            toast.error(error.message)
            console.log(error.message, 'error toast');
        }finally{
            setLoading(false)
        }
    }
    useEffect(()=>{
        if(user.email.length > 0 && user.password.length){
            setDisableButton(false)
        }else{
            setDisableButton(true)
        }
    },[user])
    return (
        <div className="bg-gray-50 min-h-screen flex items-center justify-center px-4">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden">
                <div className="p-8 space-y-6" id="signup-form">
                    <div>
                        <label  className="block text-sm font-medium text-gray-700 mb-1">
                        Email Address
                        </label>
                        <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all duration-200"
                        value={user.email}
                        onChange={(e)=> setUser({...user, email:e.target.value})}
                        />
                    </div>
                    <div className="relative">
                        <label  className="block text-sm font-medium text-gray-700 mb-1">
                        Password
                        </label>
                        <div className="relative">
                        <input
                            type="password"
                            id="password"
                            name="password"
                            required
                            placeholder="••••••••"
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all duration-200 pr-10"
                            value={user.password}
                            onChange={(e)=> setUser({...user, password:e.target.value})}
                        />
                        {/* <button
                            type="button"
                            id="togglePassword"
                            className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-indigo-600"
                        >
                           SignUp
                        </button> */}
                        </div>
                    </div>

                    <button   
                        disabled={disableButton }
                        onClick={login}
                        className="w-full bg-indigo-600 text-white py-3 rounded-lg font-medium hover:bg-indigo-700 focus:ring-4 focus:ring-indigo-300 transition-all duration-200 transform hover:scale-[1.02]"
                    >
                        Signup
                    </button>

                    <p className="text-center text-sm text-gray-600">
                        I don't have an account? 
                        <Link href="/signup" className="text-indigo-600 hover:text-indigo-800 font-medium">Create Account</Link>
                    </p>
                </div>
            </div>
        </div>
    )
}