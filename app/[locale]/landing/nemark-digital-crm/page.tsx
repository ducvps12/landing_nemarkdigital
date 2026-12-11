'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
    Sparkles,
    Zap,
    Download,
    ExternalLink,
    CheckCircle2,
    Monitor,
    Smartphone,
    CreditCard,
    Layers,
    ShieldCheck,
    Lock,
    Copy,
    ChevronRight,
    Star,
    Award
} from 'lucide-react'

const SCREENSHOTS_LIST = [
    { title: 'Trang Chủ Hero Banner', img: '/screenshots/01_trang_chu_hero.png', desc: 'Thiết kế sang trọng, tối ưu chuyển đổi và nhận diện thương hiệu công nghệ' },
    { title: '1000+ Dự Án Tiêu Biểu', img: '/screenshots/02_trang_chu_du_an_tieu_bieu.png', desc: 'Thanh trượt Carousel mượt mà, lọc danh mục thời gian thực theo database' },
    { title: 'Kho Mẫu Website /mau-website', img: '/screenshots/03_kho_mau_website.png', desc: 'Bộ sưu tập mẫu web đa ngành nghề, chế độ xem Lưới (Grid) & Danh sách (List)' },
    { title: 'Chi Tiết Mẫu & Device Preview', img: '/screenshots/04_chi_tiet_mau_website.png', desc: 'Trải nghiệm xem demo mô phỏng trên PC, Tablet và Mobile ngay trên trình duyệt' },
    { title: 'Đăng Nhập Admin Bảo Mật', img: '/screenshots/05_admin_login.png', desc: 'Xác thực Session cookie mã hóa, Rate Limiting chống tấn công brute-force' },
    { title: 'Admin CRM: Quản Lý Mẫu Web', img: '/screenshots/06_admin_crm_mau_website.png', desc: 'Thống kê KPI, tìm kiếm, lọc và công tắc Switch bật/tắt hiện Trang chủ tức thì' },
    { title: 'Admin CRM: Quản Lý Danh Mục', img: '/screenshots/07_admin_crm_danh_muc.png', desc: 'Thêm/sửa danh mục, bật/tắt thanh lọc trang chủ, tự động đếm số lượng website' },
    { title: 'Trang Dịch Vụ Thiết Kế Web', img: '/screenshots/08_dich_vu_thiet_ke_web.png', desc: 'Bảng giá dịch vụ, cam kết chất lượng và quy trình bàn giao chuẩn mực' },
]

export default function NemarkDigitalCrmLandingPage() {
    const [copied, setCopied] = useState(false)
    const [activeImg, setActiveImg] = useState<string | null>(null)

    const zipPath = 'C:\\Users\\Administrator\\Desktop\\Goi_Ban_Giao_Nemark.zip'
    const liveDemoLink = 'https://nemarkdigital.com'
    const adminDemoLink = 'https://nemarkdigital.com/admin/login'

    const handleCopyZip = () => {
        navigator.clipboard.writeText(zipPath)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    return (
        <div className="min-h-screen bg-[#070b19] text-slate-100 font-sans selection:bg-blue-600 selection:text-white">
            {/* Top Bar Announcement */}
            <div className="bg-gradient-to-r from-blue-950 via-indigo-950 to-purple-950 py-2.5 px-4 text-center text-xs md:text-sm font-semibold border-b border-blue-500/30">
                <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 flex-wrap">
                    <span className="px-2.5 py-0.5 rounded-full bg-blue-500 text-white font-extrabold text-[11px] uppercase tracking-wider">
                        CHÍNH CHỦ NEMARK DIGITAL
                    </span>
                    <span>TRỌN BỘ MÃ NGUỒN LANDING PAGE AGENCY WEB & ADMIN CRM 4.0</span>
                    <span className="text-blue-300 hidden md:inline">— Next.js 16, React 19, Tailwind CSS v4, MySQL & Auto VietQR</span>
                </div>
            </div>

            {/* Header / Navbar */}
            <header className="sticky top-0 z-50 bg-[#070b19]/90 backdrop-blur-md border-b border-blue-500/20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 flex items-center justify-center text-white font-black text-xl shadow-[0_0_20px_rgba(59,130,246,0.5)]">
                            N
                        </div>
                        <div>
                            <span className="text-xl font-black bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
                                NEMARK DIGITAL
                            </span>
                            <span className="block text-[11px] font-semibold text-blue-300 tracking-wider">
                                AGENCY WEB & ADMIN CRM CORE
                            </span>
                        </div>
                    </div>

                    <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-slate-300">
                        <a href="#features" className="hover:text-blue-400 transition-colors">Tính Năng Cốt Lõi</a>
                        <a href="#screenshots" className="hover:text-blue-400 transition-colors">8 Ảnh UI Showcase</a>
                        <a href="#admin" className="hover:text-blue-400 transition-colors">Hệ Thống Admin CRM</a>
                        <a href="#pricing" className="hover:text-blue-400 transition-colors">Bảng Giá Source</a>
                    </nav>

                    <div className="flex items-center gap-3">
                        <a
                            href={adminDemoLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-4 py-2.5 rounded-xl text-xs md:text-sm font-bold bg-blue-600/20 hover:bg-blue-600/40 text-blue-300 border border-blue-500/40 transition-all flex items-center gap-2"
                        >
                            <Lock className="w-4 h-4" />
                            <span>Test Admin Demo</span>
                        </a>
                        <a
                            href={liveDemoLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-4 py-2.5 rounded-xl text-xs md:text-sm font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:opacity-90 text-white shadow-lg shadow-blue-500/30 transition-all flex items-center gap-2"
                        >
                            <ExternalLink className="w-4 h-4" />
                            <span>Trang Chủ Live</span>
                        </a>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <section className="relative pt-12 pb-24 overflow-hidden">
                <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[450px] bg-blue-600/15 blur-[150px] pointer-events-none rounded-full" />
                <div className="absolute top-1/3 right-10 w-96 h-96 bg-purple-600/15 blur-[130px] pointer-events-none rounded-full" />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center max-w-3xl mx-auto mb-10">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-950/60 border border-blue-500/40 text-blue-300 text-xs font-semibold mb-6">
                            <Sparkles className="w-4 h-4 text-blue-400" />
                            <span>Mã Nguồn Độc Quyền Xây Dựng Thương Hiệu Agency Thiết Kế Web & Bán Mẫu</span>
                        </div>

                        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tight mb-6">
                            SỞ HỮU TRỌN BỘ MÃ NGUỒN <br />
                            <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
                                NEMARK DIGITAL & ADMIN CRM 4.0
                            </span>
                        </h1>

                        <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-8">
                            Giải pháp toàn diện giúp bạn sở hữu ngay một website công ty thiết kế web đẳng cấp quốc tế:
                            Tích hợp sẵn <strong className="text-blue-300">Kho Mẫu Website xem trước đa thiết bị</strong>, <strong className="text-blue-300">Admin CRM 2 Tab quản trị thời gian thực</strong>, nạp tiền tự động VietQR MBBank, Crypto USDT và đẩy thông báo đơn hàng về Telegram tức thì.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <a
                                href={liveDemoLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full sm:w-auto px-8 py-4 rounded-xl text-base font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:scale-105 text-white shadow-xl shadow-blue-500/40 transition-all flex items-center justify-center gap-3"
                            >
                                <ExternalLink className="w-5 h-5" />
                                <span>TRẢI NGHIỆM LIVE DEMO: nemarkdigital.com</span>
                            </a>

                            <a
                                href={adminDemoLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full sm:w-auto px-8 py-4 rounded-xl text-base font-bold bg-slate-900/90 hover:bg-slate-800 text-blue-200 border border-blue-500/40 hover:border-blue-400 transition-all flex items-center justify-center gap-3"
                            >
                                <Lock className="w-5 h-5 text-blue-400" />
                                <span>TEST ADMIN CRM (admin / admin123)</span>
                            </a>
                        </div>

                        {/* File Packaged Location Info */}
                        <div className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-400">
                            <span>File Đóng Gói Sẵn Trên Desktop:</span>
                            <code className="px-2.5 py-1 bg-slate-900 rounded border border-blue-500/30 text-blue-300 font-mono">
                                Goi_Ban_Giao_Nemark.zip (83.9 MB)
                            </code>
                            <button
                                onClick={handleCopyZip}
                                className="p-1 hover:text-blue-400 transition-colors"
                                title="Copy đường dẫn"
                            >
                                {copied ? <span className="text-green-400 font-bold">✓ Đã chép</span> : <Copy className="w-3.5 h-3.5" />}
                            </button>
                        </div>
                    </div>

                    {/* Hero Visual Mockup Banner */}
                    <div className="relative rounded-2xl overflow-hidden border-2 border-blue-500/30 shadow-[0_0_50px_rgba(59,130,246,0.3)] bg-slate-900/50">
                        <img
                            src="/screenshots/01_trang_chu_hero.png"
                            alt="Nemark Digital Hero Banner"
                            className="w-full object-cover"
                        />
                        <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-center justify-between gap-4 bg-black/80 backdrop-blur-md p-4 rounded-xl border border-blue-500/30">
                            <div className="flex items-center gap-3">
                                <div className="w-3 h-3 rounded-full bg-green-400 animate-ping" />
                                <span className="text-xs sm:text-sm font-semibold text-white">Production Server 200 OK • Apache Reverse Proxy & Next.js 16</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="px-3 py-1 bg-blue-950 text-blue-300 text-xs font-semibold rounded-lg border border-blue-500/40">Next.js 16 (Turbopack)</span>
                                <span className="px-3 py-1 bg-indigo-950 text-indigo-300 text-xs font-semibold rounded-lg border border-indigo-500/40">React 19 & Tailwind v4</span>
                                <span className="px-3 py-1 bg-purple-950 text-purple-300 text-xs font-semibold rounded-lg border border-purple-500/40">MySQL Clean Seed</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4 Feature Highlights Grid */}
            <section id="features" className="py-16 bg-[#0a0f24] border-y border-blue-500/20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <h2 className="text-2xl sm:text-4xl font-extrabold text-white mb-3">
                            4 TRỤ CỘT TÍNH NĂNG VƯỢT TRỘI
                        </h2>
                        <p className="text-sm sm:text-base text-slate-400">
                            Tất cả những gì bạn cần để vận hành một Agency thiết kế website và bán phần mềm chuyên nghiệp
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div className="p-6 rounded-2xl bg-[#0e1533] border border-blue-500/20 hover:border-blue-400/60 transition-all hover:-translate-y-1">
                            <div className="w-12 h-12 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center text-2xl mb-4">
                                🚀
                            </div>
                            <h3 className="text-lg font-bold text-white mb-2">Next.js 16 & Turbopack</h3>
                            <p className="text-xs text-slate-400 leading-relaxed">
                                Xây dựng trên App Router hiện đại, hiệu năng 99/100 PageSpeed, tối ưu chuẩn SEO On-page từ thẻ Open Graph đến Sitemap tự động.
                            </p>
                        </div>

                        <div className="p-6 rounded-2xl bg-[#0e1533] border border-blue-500/20 hover:border-blue-400/60 transition-all hover:-translate-y-1">
                            <div className="w-12 h-12 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center text-2xl mb-4">
                                📱
                            </div>
                            <h3 className="text-lg font-bold text-white mb-2">Device Preview Độc Quyền</h3>
                            <p className="text-xs text-slate-400 leading-relaxed">
                                Kho Mẫu Website có modal mô phỏng trải nghiệm trên PC, Tablet và Mobile. Nút đặt cọc 100K VietQR tự động giúp chốt hợp đồng cực nhanh.
                            </p>
                        </div>

                        <div className="p-6 rounded-2xl bg-[#0e1533] border border-blue-500/20 hover:border-blue-400/60 transition-all hover:-translate-y-1">
                            <div className="w-12 h-12 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center text-2xl mb-4">
                                💼
                            </div>
                            <h3 className="text-lg font-bold text-white mb-2">Admin CRM 2 Tab Thời Gian Thực</h3>
                            <p className="text-xs text-slate-400 leading-relaxed">
                                Quản trị Mẫu Web và Danh mục ngành nghề với công tắc Switch 1-click bật/tắt hiển thị ra Trang chủ tức thì. Tự động tính số lượng website.
                            </p>
                        </div>

                        <div className="p-6 rounded-2xl bg-[#0e1533] border border-blue-500/20 hover:border-blue-400/60 transition-all hover:-translate-y-1">
                            <div className="w-12 h-12 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center text-2xl mb-4">
                                💳
                            </div>
                            <h3 className="text-lg font-bold text-white mb-2">Auto VietQR & Telegram Bot</h3>
                            <p className="text-xs text-slate-400 leading-relaxed">
                                Tích hợp quét mã VietQR MBBank tự động bắt biến động số dư, thanh toán USDT Binance, đẩy thông báo khách đặt cọc về Telegram cá nhân 24/7.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 8 Screenshots Showcase Grid */}
            <section id="screenshots" className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto mb-14">
                        <span className="text-xs font-bold text-blue-400 tracking-widest uppercase">GIAO DIỆN THỰC TẾ HỆ THỐNG</span>
                        <h2 className="text-2xl sm:text-4xl font-extrabold text-white mt-2 mb-3">
                            Bộ 8 Ảnh Chụp Giao Diện UI Chuẩn HD
                        </h2>
                        <p className="text-sm text-slate-400">
                            Tất cả ảnh chụp sắc nét đã lưu sẵn trong gói bàn giao để bạn làm tư liệu quảng cáo và đăng bài bán
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {SCREENSHOTS_LIST.map((item, idx) => (
                            <div
                                key={idx}
                                onClick={() => setActiveImg(item.img)}
                                className="group rounded-2xl overflow-hidden bg-[#0e1533] border border-blue-500/20 hover:border-blue-400 transition-all cursor-pointer flex flex-col hover:-translate-y-1 shadow-lg"
                            >
                                <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
                                    <img
                                        src={item.img}
                                        alt={item.title}
                                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-blue-600/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                        <span className="px-3 py-1 rounded-lg bg-black/80 text-white text-xs font-bold">Xem ảnh lớn</span>
                                    </div>
                                </div>
                                <div className="p-4 flex-1 flex flex-col justify-between">
                                    <h3 className="text-sm font-bold text-white mb-1 group-hover:text-blue-300 transition-colors">
                                        {item.title}
                                    </h3>
                                    <p className="text-xs text-slate-400 line-clamp-2">
                                        {item.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Admin CRM Deep Dive */}
            <section id="admin" className="py-20 bg-[#0a0f24] border-y border-blue-500/20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <span className="text-xs font-bold text-indigo-400 tracking-widest uppercase">BẢNG QUẢN TRỊ ĐỘC QUYỀN</span>
                            <h2 className="text-2xl sm:text-4xl font-extrabold text-white mt-2 mb-6">
                                Hệ Thống Admin CRM 2 Tab Thời Gian Thực
                            </h2>
                            <p className="text-sm text-slate-300 leading-relaxed mb-6">
                                Người quản trị hoàn toàn làm chủ mọi thông tin hiển thị trên website mà không cần phải chạm vào bất kỳ dòng code nào:
                            </p>

                            <div className="space-y-4 text-xs text-slate-300">
                                <div className="p-4 rounded-xl bg-[#0e1533] border border-blue-500/20 flex items-start gap-3">
                                    <div className="w-6 h-6 rounded bg-blue-500 text-white font-bold flex items-center justify-center shrink-0">1</div>
                                    <div>
                                        <strong className="text-white text-sm block mb-1">Tab 1: Quản Lý Mẫu Website</strong>
                                        Thêm mới mẫu web, tải ảnh mockup, điền giá và tính năng. Công tắc switch bật/tắt nhanh trạng thái *"Hiện Trang Chủ"* và *"Hoạt Động"* chỉ với 1 click.
                                    </div>
                                </div>

                                <div className="p-4 rounded-xl bg-[#0e1533] border border-blue-500/20 flex items-start gap-3">
                                    <div className="w-6 h-6 rounded bg-indigo-500 text-white font-bold flex items-center justify-center shrink-0">2</div>
                                    <div>
                                        <strong className="text-white text-sm block mb-1">Tab 2: Quản Lý Danh Mục Ngành Nghề</strong>
                                        Thêm/sửa danh mục (Bán hàng, Bất động sản, Mỹ phẩm, Giáo dục...), bật/tắt nút lọc hiển thị trên thanh filter ngoài trang chủ. Tự động đếm số lượng website tương ứng.
                                    </div>
                                </div>

                                <div className="p-4 rounded-xl bg-[#0e1533] border border-blue-500/20 flex items-start gap-3">
                                    <div className="w-6 h-6 rounded bg-purple-500 text-white font-bold flex items-center justify-center shrink-0">3</div>
                                    <div>
                                        <strong className="text-white text-sm block mb-1">Quản Lý Yêu Cầu & Đặt Cọc</strong>
                                        Lưu trữ danh sách khách hàng gửi yêu cầu tư vấn, thông tin số điện thoại, email và nội dung cần thiết kế.
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="rounded-2xl overflow-hidden border-2 border-blue-500/30 shadow-[0_0_40px_rgba(59,130,246,0.3)] bg-slate-900">
                            <img
                                src="/screenshots/06_admin_crm_mau_website.png"
                                alt="Admin CRM Mẫu Website Nemark"
                                className="w-full object-cover"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Thông Tin Admin & Database Sạch */}
            <section className="py-12 bg-gradient-to-r from-blue-950/40 via-indigo-950/40 to-slate-950 border-b border-blue-500/20">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/60 border border-blue-500/40 text-blue-300 text-xs font-bold mb-4">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>DATABASE SẠCH 100% (ZERO CUSTOMER DATA)</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">
                        Tài Khoản Quản Trị Khởi Tạo & Bảo Mật Tuyệt Đối
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 mb-6">
                        Toàn bộ dữ liệu khách hàng cũ đã được làm sạch hoàn toàn khỏi file `database_clean.sql`. Sau khi import, bạn đăng nhập quản trị ngay tại `/admin/login`:
                    </p>
                    <div className="inline-flex items-center gap-6 p-4 rounded-2xl bg-black/60 border border-blue-500/40 text-sm">
                        <div>Tài khoản: <strong className="text-blue-400 font-mono">admin</strong></div>
                        <div className="w-px h-5 bg-slate-700" />
                        <div>Mật khẩu: <strong className="text-blue-400 font-mono">admin123</strong></div>
                    </div>
                </div>
            </section>

            {/* Bảng Giá Source Code */}
            <section id="pricing" className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto mb-14">
                        <span className="text-xs font-bold text-blue-400 tracking-widest uppercase">BẢNG GIÁ MÃ NGUỒN BÀN GIAO</span>
                        <h2 className="text-2xl sm:text-4xl font-extrabold text-white mt-2 mb-3">
                            Lựa Chọn Gói Triển Khai Phù Hợp
                        </h2>
                        <p className="text-sm text-slate-400">
                            Source code Next.js 16 chuẩn sạch, đã đóng gói sẵn trong file ZIP 83.9 MB kèm Database và tài liệu A - Z
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Gói 1 */}
                        <div className="p-8 rounded-2xl bg-[#0e1533] border border-blue-500/30 hover:border-blue-400 transition-all flex flex-col">
                            <span className="text-xs font-bold text-blue-300 uppercase tracking-wider mb-2">GÓI TỰ CÀI ĐẶT</span>
                            <h3 className="text-2xl font-black text-white mb-2">Full Source + Database Sạch</h3>
                            <div className="text-3xl font-extrabold text-white mb-6">
                                1.190.000 <span className="text-sm font-normal text-slate-400">₫ (Một lần)</span>
                            </div>

                            <ul className="space-y-3.5 text-xs text-slate-300 mb-8 flex-1">
                                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" /> Full Source Code Next.js 16 (Goi_Ban_Giao_Nemark.zip)</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" /> Database sạch 100% (database_clean.sql)</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" /> Hệ thống Kho Mẫu Website & Device Preview</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" /> Hệ thống Admin CRM 2 Tab độc quyền</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" /> Bộ 8 ảnh chụp giao diện HD</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" /> Tài liệu hướng dẫn cài đặt từng bước chi tiết</li>
                            </ul>

                            <button
                                onClick={handleCopyZip}
                                className="w-full py-3.5 rounded-xl text-center text-sm font-bold bg-slate-800 hover:bg-slate-700 text-blue-200 border border-blue-500/30 transition-all"
                            >
                                {copied ? '✓ Đã Copy Đường Dẫn File ZIP' : 'Lấy File Zip Trên Desktop'}
                            </button>
                        </div>

                        {/* Gói 2: Best Seller */}
                        <div className="p-8 rounded-2xl bg-gradient-to-b from-[#132247] to-[#0e1533] border-2 border-blue-400 shadow-[0_0_40px_rgba(59,130,246,0.3)] relative flex flex-col -translate-y-2">
                            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 text-white font-extrabold text-[11px] shadow-md uppercase">
                                🔥 KHUYÊN DÙNG - SETUP NHANH 30 PHÚT
                            </div>

                            <span className="text-xs font-bold text-blue-300 uppercase tracking-wider mb-2">SETUP TRỌN GÓI A - Z</span>
                            <h3 className="text-2xl font-black text-white mb-2">Web Chạy Ngay Lên VPS</h3>
                            <div className="text-3xl font-extrabold text-blue-400 mb-6">
                                1.990.000 <span className="text-sm font-normal text-slate-300">₫ (Một lần)</span>
                            </div>

                            <ul className="space-y-3.5 text-xs text-slate-200 mb-8 flex-1">
                                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" /> Toàn bộ quyền lợi của Gói 1</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" /> Kỹ thuật viên cài đặt lên VPS Windows / Linux của bạn</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" /> Kết nối tên miền riêng & cài đặt SSL bảo mật</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" /> Đấu nối VietQR MBBank & cấu hình Bot Telegram</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" /> Cấu hình tự động chạy nền (PM2 / Scheduled Task)</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" /> Hỗ trợ kỹ thuật & bảo hành trọn đời</li>
                            </ul>

                            <a
                                href="https://zalo.me/0566229321"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full py-3.5 rounded-xl text-center text-sm font-bold bg-gradient-to-r from-blue-500 via-indigo-600 to-purple-600 hover:opacity-95 text-white shadow-lg shadow-blue-500/40 transition-all"
                            >
                                Đăng Ký Setup Qua Zalo (30 Phút)
                            </a>
                        </div>

                        {/* Gói 3 */}
                        <div className="p-8 rounded-2xl bg-[#0e1533] border border-blue-500/30 hover:border-blue-400 transition-all flex flex-col">
                            <span className="text-xs font-bold text-purple-300 uppercase tracking-wider mb-2">DOANH NGHIỆP / AGENCY</span>
                            <h3 className="text-2xl font-black text-white mb-2">Tùy Biến Thương Hiệu Riêng</h3>
                            <div className="text-3xl font-extrabold text-white mb-6">
                                3.490.000 <span className="text-sm font-normal text-slate-400">₫ (Một lần)</span>
                            </div>

                            <ul className="space-y-3.5 text-xs text-slate-300 mb-8 flex-1">
                                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" /> Toàn bộ quyền lợi của Gói 2</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" /> Đổi logo, màu sắc, tên thương hiệu, văn phòng</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" /> Nhập thêm các mẫu website riêng của bạn vào hệ thống</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" /> Bàn giao kho tư liệu marketing và hướng dẫn bán hàng</li>
                            </ul>

                            <a
                                href="https://zalo.me/0566229321"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full py-3.5 rounded-xl text-center text-sm font-bold bg-slate-800 hover:bg-slate-700 text-purple-200 border border-purple-500/30 transition-all"
                            >
                                Tư Vấn Gói Custom Agency
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Final */}
            <section className="py-16 bg-gradient-to-r from-blue-950/60 via-indigo-950 to-purple-950/60 border-t border-blue-500/30">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-2xl sm:text-4xl font-black text-white mb-4">
                        NÂNG TẦM THƯƠNG HIỆU AGENCY CỦA BẠN NGAY HÔM NAY!
                    </h2>
                    <p className="text-sm sm:text-base text-slate-300 mb-8">
                        Đừng để khách hàng từ chối vì website công ty thiếu chuyên nghiệp. Sở hữu ngay nền tảng hiện đại nhất với chi phí cực kỳ tiết kiệm.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-4">
                        <a
                            href={liveDemoLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-lg flex items-center gap-2"
                        >
                            <ExternalLink className="w-4 h-4" />
                            <span>Xem Trang Chủ: nemarkdigital.com</span>
                        </a>
                        <a
                            href={adminDemoLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-blue-200 border border-blue-500/40 font-bold text-sm flex items-center gap-2"
                        >
                            <Lock className="w-4 h-4 text-blue-400" />
                            <span>Test Admin CRM (admin / admin123)</span>
                        </a>
                    </div>
                </div>
            </section>

            {/* Image Modal Lightbox */}
            {activeImg && (
                <div
                    onClick={() => setActiveImg(null)}
                    className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer"
                >
                    <div className="max-w-5xl max-h-[90vh] overflow-hidden rounded-2xl border border-blue-500/40 shadow-2xl">
                        <img src={activeImg} alt="Screenshot Full Preview" className="w-full h-full object-contain" />
                    </div>
                </div>
            )}

            {/* Footer */}
            <footer className="py-8 bg-[#040712] border-t border-blue-500/20 text-xs text-slate-500 text-center">
                <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p>© 2026 Nemark Digital • Nền tảng phân phối & giải pháp thiết kế website chuyên nghiệp.</p>
                    <div className="flex items-center gap-4 text-slate-400">
                        <Link href="/mau-website" className="hover:text-blue-400">Kho Mẫu Website</Link>
                        <span>•</span>
                        <a href={liveDemoLink} target="_blank" rel="noopener noreferrer" className="hover:text-blue-400">Trang Chủ</a>
                        <span>•</span>
                        <a href="https://zalo.me/0566229321" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400">Zalo Hỗ Trợ</a>
                    </div>
                </div>
            </footer>
        </div>
    )
}
