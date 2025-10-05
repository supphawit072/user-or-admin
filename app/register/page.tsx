'use client'

import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useState } from 'react'

export default function RegisterPage(){
    const router = useRouter()
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [name, setName] = useState('')
    const [error , setError] = useState('')

    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError('')
        const res = await fetch('/api/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password, name }),
        })
        if (res.ok) {
            alert('สมัครสมาชิกสำเร็จ! กรุณาเข้าสู่ระบบ')
            router.push('/login')
        } else {
            const data = await res.json()
            setError(data.message || 'เกิดข้อผิดพลาดในการสมัครสมาชิก')
        }
    }

    return(
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-yellow-50 via-pink-50 to-orange-100">
            <div className="w-full max-w-sm p-8 space-y-6 bg-white rounded-2xl shadow-lg">
                <div className="flex justify-center mb-4">
                    <svg className="w-16 h-16 text-green-500" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C10.34 2 9 3.34 9 5s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3zm0 8c-2.67 0-8 1.34-8 4v4h16v-4c0-2.66-5.33-4-8-4z"/>
                    </svg>
                </div>
                <h1 className='text-2xl font-bold text-center text-green-700'>สร้างบัญชี</h1>
                <form onSubmit={onSubmit} className="space-y-4">
                    <input 
                        className='w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400' 
                        placeholder="ชื่อ-นามสกุล" 
                        value={name} 
                        onChange={e =>setName(e.target.value)}  
                        required
                    />
                    <input 
                        className='w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400' 
                        placeholder="ชื่อผู้ใช้ (Username)" 
                        value={username} 
                        onChange={e =>setUsername(e.target.value)}  
                        required
                    />
                    <input 
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400" 
                        placeholder="รหัสผ่าน" 
                        type='password' 
                        value={password} 
                        onChange={e => setPassword(e.target.value)} 
                        required
                    />
                    {error && <p className='text-red-600 text-sm text-center'>{error}</p>}
                    <button 
                        type="submit" 
                        className="w-full px-4 py-2 font-semibold text-white bg-green-500 rounded-lg hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-offset-2 transition-all duration-200"
                    >
                        สมัครสมาชิก
                    </button>
                </form>
                <div className="text-center text-sm text-gray-600">
                    มีบัญชีอยู่แล้ว?{' '}
                    <Link href="/login" className="font-medium text-green-600 hover:underline">เข้าสู่ระบบที่นี่</Link>
                </div>
                <p className="text-center text-sm text-gray-500 mt-2">
                    สมัครสมาชิกเพื่อเข้าถึงสินค้าและบริการสำหรับสัตว์เลี้ยงของคุณ 🐾
                </p>
            </div>
        </div>
    )
}
