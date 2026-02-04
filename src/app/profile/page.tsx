"use client"
import axios from "axios"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { toast } from "react-hot-toast/headless"
export default function ProfilePage() {
    const router = useRouter()
    const [data, setData] = useState("")
    const logout = async () =>{
        try{
            await axios.get('/api/user/logout')
            toast.success('lougt out successfully')
            router.push('/login')
        } catch(error:any) {
            console.log(error.message);
            toast.error(error.message)
        }
    }

    const getUserDetails = async() => {
        const res = await axios.get('/api/user/me')
        console.log(res.data.data);
        setData(res.data.data)
    }
    return (
        <div className="bg-gray-50 min-h-screen py-12 px-4">
            <div className="max-w-4xl mx-auto">
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                <div className="relative h-48 bg-gradient-to-r from-indigo-600 to-purple-600">
                    <div className="absolute -bottom-16 left-8 md:left-12">
                    <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-white overflow-hidden shadow-2xl">
                        <img 
                        src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                        alt="Profile Picture" 
                        className="w-full h-full object-cover"
                        />
                        <button className="absolute bottom-2 right-2 bg-indigo-600 text-white p-2 rounded-full hover:bg-indigo-700 transition">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                        </svg>
                        </button>
                    </div>
                    </div>
                </div>
                <div className="pt-20 pb-12 px-8 md:px-12">
                    <div className="text-center md:text-left">
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Kishor Pun</h1>
                    <p className="text-lg text-indigo-600 font-medium mt-1">{data == ""? "fakde" : data.email}</p>
                    <p className="mt-4 text-gray-600 max-w-2xl mx-auto md:mx-0">
                        {data=="" ? "no data" : <Link href={`/profile/`}> click</Link>}
                    </p>
                    </div>

                    <div className="mt-10 grid grid-cols-3 gap-6 text-center">
                    <div>
                        <h3 className="text-2xl font-bold text-gray-900">128</h3>
                        <p className="text-gray-600">Projects</p>
                    </div>
                    <div>
                        <h3 className="text-2xl font-bold text-gray-900">4.8k</h3>
                        <p className="text-gray-600">Followers</p>
                    </div>
                    <div>
                        <h3 className="text-2xl font-bold text-gray-900">2.1k</h3>
                        <p className="text-gray-600">Following</p>
                    </div>
                    </div>

                    <div className="mt-12 grid md:grid-cols-2 gap-8">
                    <div className="space-y-6">
                        <h2 className="text-xl font-semibold text-gray-900">Personal Information</h2>
                        <div className="space-y-4">
                        <div className="flex items-center">
                            <svg className="h-5 w-5 text-gray-500 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                            <span className="text-gray-700">{}</span>
                        </div>
                        <div className="flex items-center">
                            <svg className="h-5 w-5 text-gray-500 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            <span className="text-gray-700">Dubai, UAE</span>
                        </div>
                        <div className="flex items-center">
                            <svg className="h-5 w-5 text-gray-500 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            <span className="text-gray-700">Joined January 2025</span>
                        </div>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <h2 className="text-xl font-semibold text-gray-900">Skills</h2>
                        <div className="flex flex-wrap gap-2">
                        <span className="px-4 py-2 bg-indigo-100 text-indigo-800 rounded-full text-sm font-medium">JavaScript</span>
                        <span className="px-4 py-2 bg-indigo-100 text-indigo-800 rounded-full text-sm font-medium">React</span>
                        <span className="px-4 py-2 bg-indigo-100 text-indigo-800 rounded-full text-sm font-medium">Node.js</span>
                        <span className="px-4 py-2 bg-indigo-100 text-indigo-800 rounded-full text-sm font-medium">Tailwind CSS</span>
                        <span className="px-4 py-2 bg-indigo-100 text-indigo-800 rounded-full text-sm font-medium">Next.js</span>
                        <span className="px-4 py-2 bg-indigo-100 text-indigo-800 rounded-full text-sm font-medium">MongoDB</span>
                        <span className="px-4 py-2 bg-indigo-100 text-indigo-800 rounded-full text-sm font-medium">API Development</span>
                        </div>
                    </div>
                    </div>

                    <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                    <button 
                    onClick={getUserDetails}
                    className="bg-indigo-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-indigo-700 transition transform hover:scale-105">
                        Get User
                    </button>
                    <button 
                    onClick={logout}
                    className="border-2 border-indigo-600 text-indigo-600 px-8 py-3 rounded-lg font-medium hover:bg-indigo-50 transition">
                        Logout
                    </button>
                    </div>
                </div>
                </div>
            </div>
        </div>
    )
}