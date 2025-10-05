'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { signIn } from 'next-auth/react'

export default function LoginPage() {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const router = useRouter()

    const onLogin = async (e: React.FormEvent) => {
        e.preventDefault()
        setError('')
        try {
            const res = await signIn('credentials', {
                username,
                password,
                redirect: false,
            })

            if (res?.error) {
                setError('ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง')
                return
            }

            router.replace('/dashboard') // redirect หลัง login
        } catch (error) {
            setError('เกิดข้อผิดพลาดในการเข้าสู่ระบบ')
        }
    }

    return (
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-yellow-50 via-pink-50 to-orange-100">
            <div className="w-full max-w-sm p-8 space-y-6 bg-white rounded-2xl shadow-lg">
                <div className="flex justify-center mb-4">
                    <svg className="w-16 h-16 text-green-500" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C10.34 2 9 3.34 9 5s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3zm0 8c-2.67 0-8 1.34-8 4v4h16v-4c0-2.66-5.33-4-8-4z"/>
                    </svg>
                </div>
                <h1 className="text-2xl font-bold text-center text-green-700">เข้าสู่ระบบ</h1>
                <form onSubmit={onLogin} className="space-y-4">
                    <input 
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400" 
                        placeholder="Username"
                        value={username} 
                        onChange={e => setUsername(e.target.value)} 
                        required 
                    />
                    <input 
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400" 
                        placeholder="Password" 
                        type="password"
                        value={password} 
                        onChange={e => setPassword(e.target.value)} 
                        required 
                    />
                    {error && <p className="text-red-600 text-sm text-center">{error}</p>}
                    <div className="flex items-center space-x-4">
                        <button 
                            type="submit" 
                            className="w-full px-4 py-2 font-semibold text-white bg-green-500 rounded-lg hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-offset-2 transition-all duration-200"
                        >
                            เข้าสู่ระบบ
                        </button>
                        <Link 
                            href="/register" 
                            className="w-full px-4 py-2 font-semibold text-center text-green-700 bg-green-100 rounded-lg hover:bg-green-200 focus:outline-none focus:ring-2 focus:ring-green-300 focus:ring-offset-2 transition-all duration-200"
                        >
                            สมัครสมาชิก
                        </Link>
                    </div>
                </form>
                <p className="text-center text-sm text-gray-500 mt-2">
                    ล็อกอินเพื่อเข้าถึงสินค้าและบริการสำหรับสัตว์เลี้ยงของคุณ 🐾
                </p>
            </div>
        </div>
    )
}
