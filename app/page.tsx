import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-yellow-50 via-pink-50 to-orange-100">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-green-900 via-teal-900 to-cyan-900">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-6 py-20 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-center lg:text-left">
              <div className="flex items-center justify-center lg:justify-start space-x-3 mb-6">
                <div className="bg-gradient-to-br from-green-500 to-teal-600 p-3 rounded-xl shadow-lg">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C10.34 2 9 3.34 9 5s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3zm0 8c-2.67 0-8 1.34-8 4v4h16v-4c0-2.66-5.33-4-8-4z"/>
                  </svg>
                </div>
                <span className="text-green-300 font-semibold text-lg">PetWorld</span>
              </div>

              <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                ดูแล
                <span className="block bg-gradient-to-r from-green-400 to-teal-400 bg-clip-text text-transparent">
                  เพื่อนแสนรัก
                </span>
              </h1>

              <p className="text-xl text-green-100 mb-8 leading-relaxed max-w-lg">
                เรามีอาหาร ของเล่น และบริการสำหรับสัตว์เลี้ยงทุกชนิด เพื่อให้เพื่อนของคุณสุขภาพดีและมีความสุข
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link
                  href="/products"
                  className="px-8 py-4 bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 text-white rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 font-semibold text-lg group"
                >
                  <span className="flex items-center space-x-2">
                    <span>เลือกซื้อสินค้า</span>
                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/>
                    </svg>
                  </span>
                </Link>

                <Link
                  href="/login"
                  className="px-8 py-4 border-2 border-green-300 text-green-100 hover:bg-green-600 hover:border-green-600 rounded-xl transition-all duration-300 font-semibold text-lg"
                >
                  เข้าสู่ระบบ
                </Link>

                <Link href="/register" className="px-8 py-4 text-green-200 hover:text-white transition-colors duration-300 font-semibold text-lg">
                  สมัครสมาชิก
                </Link>
              </div>
            </div>

            {/* Right Content - Placeholder for pet image */}
            <div className="relative">
              <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
                <div className="aspect-square bg-gradient-to-br from-green-200 to-teal-200 rounded-2xl flex items-center justify-center">
                  <svg className="w-32 h-32 text-green-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C10.34 2 9 3.34 9 5s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3zm0 8c-2.67 0-8 1.34-8 4v4h16v-4c0-2.66-5.33-4-8-4z"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              ทำไมต้องเลือก PetWorld?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              เรามุ่งมั่นในการดูแลสัตว์เลี้ยงของคุณด้วยคุณภาพสูงสุด
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: (
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C10.34 2 9 3.34 9 5s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3zM12 8c-4 0-7 2-7 4v4h14v-4c0-2-3-4-7-4z"/>
                  </svg>
                ),
                title: "อาหารคุณภาพ",
                description: "เราคัดสรรอาหารสัตว์เลี้ยงชั้นนำที่เหมาะสมกับทุกสายพันธุ์"
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 4c-1.1 0-2 .9-2 2v4h4V6c0-1.1-.9-2-2-2zM5 20h14v-2H5v2z"/>
                  </svg>
                ),
                title: "ของเล่นและอุปกรณ์",
                description: "มีของเล่นและอุปกรณ์ที่ช่วยให้สัตว์เลี้ยงมีความสุขและสมบูรณ์"
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 12c-4 0-7 2-7 4v4h14v-4c0-2-3-4-7-4z"/>
                  </svg>
                ),
                title: "บริการดูแลสัตว์",
                description: "เรามีบริการอาบน้ำ ตัดขน และดูแลสัตว์เลี้ยงครบวงจร"
              }
            ].map((feature, index) => (
              <div key={index} className="text-center group">
                <div className="bg-gradient-to-br from-green-500 to-teal-600 p-4 rounded-2xl shadow-lg mx-auto w-16 h-16 flex items-center justify-center mb-6 group-hover:shadow-xl group-hover:scale-105 transition-all duration-300">
                  <div className="text-white">
                    {feature.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-teal-600">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            พร้อมดูแลเพื่อนแสนรักของคุณแล้วหรือยัง?
          </h2>
          <p className="text-xl text-green-100 mb-8 leading-relaxed">
            เริ่มต้นการดูแลสัตว์เลี้ยงของคุณได้เลยวันนี้
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/products"
              className="px-10 py-4 bg-white text-green-600 hover:bg-gray-50 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 font-bold text-lg group"
            >
              <span className="flex items-center space-x-2">
                <span>ดูสินค้า</span>
              </span>
            </Link>

            <Link
              href="/register"
              className="px-10 py-4 border-2 border-white text-white hover:bg-white hover:text-green-600 rounded-xl transition-all duration-300 font-bold text-lg"
            >
              สมัครสมาชิก
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-yellow-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "5,000+", label: "สัตว์เลี้ยงสุขใจ" },
              { number: "200+", label: "สายพันธุ์อาหาร" },
              { number: "50+", label: "แบรนด์สัตว์เลี้ยง" },
              { number: "99.9%", label: "ความพึงพอใจ" }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-green-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
