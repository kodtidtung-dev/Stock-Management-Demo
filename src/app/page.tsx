'use client'

import { useAuth } from '@/contexts/AuthContext'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import Image from 'next/image'
import {
  Coffee,
  Package,
  BarChart3,
  Bell,
  CheckCircle,
  Lock,
  Zap,
  Smartphone,
  Github,
  ChevronRight,
  Shield,
  TrendingUp
} from 'lucide-react'

export default function HomePage() {
  const { user, loading, login } = useAuth()
  const router = useRouter()
  const [isLoggingIn, setIsLoggingIn] = useState(false)

  useEffect(() => {
    if (!loading && user) {
      if (user.role === 'OWNER') {
        router.replace('/dashboard')
      } else {
        router.replace('/staff')
      }
    }
  }, [user, loading, router])

  const handleQuickLogin = async (username: string, password: string) => {
    setIsLoggingIn(true)
    try {
      const success = await login(username, password)
      if (success) {
        // Router will handle redirect based on role
      } else {
        alert('เข้าสู่ระบบไม่สำเร็จ')
      }
    } catch (error) {
      console.error('Login error:', error)
      alert('เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง')
    } finally {
      setIsLoggingIn(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white">กำลังโหลด...</p>
        </div>
      </div>
    )
  }

  // If user is logged in, show loading while redirecting
  if (user) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white">กำลังเข้าสู่ระบบ...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-gradient-to-r from-black to-white"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
          <div className="text-center">
            {/* Logo */}
            <div className="flex justify-center mb-6 animate-fade-in">
              <Image
                src="/6.png"
                alt="NS Logo"
                width={300}
                height={300}
                className="object-contain"
              />
            </div>

            {/* Title */}
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-4 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              Stock Management
            </h1>

            <p className="text-xl sm:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              ระบบจัดการสต็อกสมัยใหม่สำหรับร้านกาแฟและธุรกิจขนาดเล็ก
            </p>

            {/* Quick Login Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto mb-8 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              {/* Owner Demo */}
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:scale-105 transition-transform duration-300">
                <div className="flex items-center justify-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-yellow-500 rounded-full flex items-center justify-center">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-2">Demo Owner</h3>
                <p className="text-sm text-gray-400 mb-4">
                  ดูแดชบอร์ดและจัดการระบบทั้งหมด
                </p>
                <div className="bg-black/30 rounded-lg p-3 mb-4 font-mono text-sm">
                  <div>demo-owner</div>
                  <div>password123</div>
                </div>
                <button
                  onClick={() => handleQuickLogin('demo-owner', 'password123')}
                  disabled={isLoggingIn}
                  className="w-full bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 flex items-center justify-center space-x-2 disabled:opacity-50"
                >
                  {isLoggingIn ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>กำลังเข้าสู่ระบบ...</span>
                    </>
                  ) : (
                    <>
                      <span>เข้าสู่ระบบ Owner</span>
                      <ChevronRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>

              {/* Staff Demo */}
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:scale-105 transition-transform duration-300">
                <div className="flex items-center justify-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full flex items-center justify-center">
                    <Coffee className="w-6 h-6 text-white" />
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-2">Demo Staff</h3>
                <p className="text-sm text-gray-400 mb-4">
                  อัพเดทสต็อกประจำวัน
                </p>
                <div className="bg-black/30 rounded-lg p-3 mb-4 font-mono text-sm">
                  <div>demo-staff</div>
                  <div>password123</div>
                </div>
                <button
                  onClick={() => handleQuickLogin('demo-staff', 'password123')}
                  disabled={isLoggingIn}
                  className="w-full bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 flex items-center justify-center space-x-2 disabled:opacity-50"
                >
                  {isLoggingIn ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>กำลังเข้าสู่ระบบ...</span>
                    </>
                  ) : (
                    <>
                      <span>เข้าสู่ระบบ Staff</span>
                      <ChevronRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Manual Login Link */}
            <p className="text-sm text-gray-400">
              หรือ{' '}
              <button
                onClick={() => router.push('/login')}
                className="text-orange-400 hover:text-orange-300 underline"
              >
                เข้าสู่ระบบด้วยตนเอง
              </button>
            </p>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
            ฟีเจอร์ครบครัน สำหรับธุรกิจของคุณ
          </h2>
          <p className="text-xl text-gray-400">
            ระบบจัดการสต็อกที่ออกแบบมาเพื่อความสะดวกและประสิทธิภาพสูงสุด
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-orange-500/50 hover:scale-105 transition-all duration-300 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-yellow-500 rounded-xl flex items-center justify-center mb-4">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-2">Dashboard แบบ Real-time</h3>
            <p className="text-gray-400">
              ติดตามสต็อกสินค้าแบบเรียลไทม์ พร้อมกราฟและสถิติที่ชัดเจน
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-orange-500/50 hover:scale-105 transition-all duration-300 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-pink-500 rounded-xl flex items-center justify-center mb-4">
              <Bell className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-2">แจ้งเตือนอัตโนมัติ</h3>
            <p className="text-gray-400">
              แจ้งเตือนเมื่อสต็อกใกล้หมดหรือหมด ไม่พลาดการสั่งซื้อ
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-orange-500/50 hover:scale-105 transition-all duration-300 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center mb-4">
              <Lock className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-2">จัดการสิทธิ์การเข้าถึง</h3>
            <p className="text-gray-400">
              แยกสิทธิ์ระหว่าง Owner และ Staff อย่างชัดเจน
            </p>
          </div>

          {/* Feature 4 */}
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-orange-500/50 hover:scale-105 transition-all duration-300 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center mb-4">
              <Smartphone className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-2">ใช้งานบนมือถือได้</h3>
            <p className="text-gray-400">
              Responsive Design ใช้งานได้ทุกอุปกรณ์ ทุกหน้าจอ
            </p>
          </div>

          {/* Feature 5 */}
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-orange-500/50 hover:scale-105 transition-all duration-300 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mb-4">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-2">ประสิทธิภาพสูง</h3>
            <p className="text-gray-400">
              Optimistic Updates และ Background Sync เพื่อ UX ที่ดีที่สุด
            </p>
          </div>

          {/* Feature 6 */}
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-orange-500/50 hover:scale-105 transition-all duration-300 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl flex items-center justify-center mb-4">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-2">รายงานและวิเคราะห์</h3>
            <p className="text-gray-400">
              รายงานการใช้งานรายสัปดาห์ และประวัติการเปลี่ยนแปลง
            </p>
          </div>
        </div>
      </div>

      {/* Tech Stack Section */}
      <div className="bg-white/5 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold mb-4">สร้างด้วยเทคโนโลยีสมัยใหม่</h2>
            <p className="text-gray-400">Full-stack TypeScript with modern frameworks</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-black/30 rounded-xl p-6 text-center border border-white/10">
              <Package className="w-8 h-8 mx-auto mb-3 text-orange-400" />
              <div className="font-bold">Next.js 15</div>
              <div className="text-sm text-gray-400">React Framework</div>
            </div>
            <div className="bg-black/30 rounded-xl p-6 text-center border border-white/10">
              <CheckCircle className="w-8 h-8 mx-auto mb-3 text-blue-400" />
              <div className="font-bold">TypeScript</div>
              <div className="text-sm text-gray-400">Type Safety</div>
            </div>
            <div className="bg-black/30 rounded-xl p-6 text-center border border-white/10">
              <BarChart3 className="w-8 h-8 mx-auto mb-3 text-purple-400" />
              <div className="font-bold">Prisma ORM</div>
              <div className="text-sm text-gray-400">Database</div>
            </div>
            <div className="bg-black/30 rounded-xl p-6 text-center border border-white/10">
              <Zap className="w-8 h-8 mx-auto mb-3 text-yellow-400" />
              <div className="font-bold">Tailwind CSS</div>
              <div className="text-sm text-gray-400">Styling</div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="bg-gradient-to-r from-orange-500/20 to-yellow-500/20 rounded-3xl p-8 sm:p-12 border border-orange-500/30 text-center animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
            พร้อมลองใช้งานแล้วหรือยัง?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            ทดสอบระบบได้ทันทีด้วย Demo Account หรือดูโค้ดใน GitHub
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 text-white font-bold py-4 px-8 rounded-xl transition-all duration-200 flex items-center justify-center space-x-2"
            >
              <Coffee className="w-5 h-5" />
              <span>ทดลองใช้งาน Demo</span>
            </button>
            <a
              href="https://github.com/kodtidtung-dev/Stock-Management-Demo"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold py-4 px-8 rounded-xl transition-all duration-200 flex items-center justify-center space-x-2"
            >
              <Github className="w-5 h-5" />
              <span>View on GitHub</span>
            </a>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-400">
            <p className="mb-2">Built with ❤️ for coffee shop owners</p>
            <p className="text-sm">
              © 2025 Stock Management. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
