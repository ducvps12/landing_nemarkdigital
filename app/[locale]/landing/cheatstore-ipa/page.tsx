'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
    ShieldCheck,
    Zap,
    Download,
    ExternalLink,
    Copy,
    CheckCircle2,
    Smartphone,
    CreditCard,
    Users,
    Key,
    Monitor,
    Sparkles,
    Lock,
    Terminal,
    Flame
} from 'lucide-react'

export default function CheatStoreIpaLandingPage() {
    const [copied, setCopied] = useState(false)
    const mediafireLink = 'https://www.mediafire.com/folder/iuccxeiax5rn1/CheatStore_Ipa'
    const liveDemoLink = 'https://cheatingcommunity.store'

    const handleCopy = () => {
        navigator.clipboard.writeText(mediafireLink)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    return (
        <div className="min-h-screen overflow-x-hidden bg-[#070913] text-slate-100 font-sans selection:bg-cyan-500 selection:text-black">
            {/* Top Bar Announcement */}
            <div className="bg-gradient-to-r from-cyan-950 via-indigo-950 to-blue-950 py-2.5 px-4 text-center text-xs md:text-sm font-semibold border-b border-cyan-500/30">
                <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 flex-wrap">
                    <span className="px-2 py-0.5 rounded-full bg-cyan-400 text-black font-extrabold text-[11px] uppercase tracking-wider">
                        SOURCE CODE HOT 2026
                    </span>
                    <span>HỆ THỐNG WEB SHOP BÁN KEY HACK & CÀI ĐẶT FILE iPA iOS CHUẨN LARAVEL</span>
                    <span className="text-cyan-300 hidden md:inline">— Direct Install iPA Không Cần PC, Auto VietQR & Gạch Thẻ 1S</span>
                </div>
            </div>

            {/* Header / Navbar */}
            <header className="sticky top-0 z-50 bg-[#070913]/90 backdrop-blur-md border-b border-cyan-500/20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-black font-black text-xl shadow-[0_0_20px_rgba(34,211,238,0.5)]">
                            ⚡
                        </div>
                        <div>
                            <span className="text-xl font-black bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400 bg-clip-text text-transparent">
                                CHEATSTORE iPA
                            </span>
                            <span className="block text-[11px] font-semibold text-cyan-300 tracking-wider">
                                CHEATING COMMUNITY STORE
                            </span>
                        </div>
                    </div>

                    <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-slate-300">
                        <a href="#features" className="hover:text-cyan-400 transition-colors">Tính Năng</a>
                        <a href="#ipa-install" className="hover:text-cyan-400 transition-colors">Cài Đặt iPA iOS</a>
                        <a href="#deposit-ui" className="hover:text-cyan-400 transition-colors">Auto VietQR & Thẻ Cào</a>
                        <a href="#seller" className="hover:text-cyan-400 transition-colors">Phân Quyền CTV/Seller</a>
                        <a href="#pricing" className="hover:text-cyan-400 transition-colors">Bảng Giá Source</a>
                    </nav>

                    <div className="flex items-center gap-3">
                        <a
                            href={liveDemoLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-4 py-2.5 rounded-xl text-xs md:text-sm font-bold bg-cyan-600/20 hover:bg-cyan-600/40 text-cyan-300 border border-cyan-500/40 transition-all flex items-center gap-2"
                        >
                            <ExternalLink className="w-4 h-4" />
                            <span>Live Demo</span>
                        </a>
                        <a
                            href={mediafireLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-4 py-2.5 rounded-xl text-xs md:text-sm font-bold bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 hover:opacity-90 text-black shadow-lg shadow-cyan-500/30 transition-all flex items-center gap-2"
                        >
                            <Download className="w-4 h-4" />
                            <span>Tải Source Code</span>
                        </a>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <section className="relative pt-12 pb-24 overflow-hidden">
                {/* Cyan Glow Orbs */}
                <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-cyan-600/15 blur-[150px] pointer-events-none rounded-full" />
                <div className="absolute top-1/3 right-10 w-96 h-96 bg-blue-600/15 blur-[120px] pointer-events-none rounded-full" />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center max-w-3xl mx-auto mb-10">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/40 text-cyan-300 text-xs font-semibold mb-6">
                            <Sparkles className="w-4 h-4 text-cyan-400" />
                            <span>Bộ Mã Nguồn Độc Quyền Dành Cho Shop Game & Dịch Vụ Mod iPA iOS</span>
                        </div>

                        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tight mb-6">
                            HỆ THỐNG WEB SHOP <br />
                            <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-400 bg-clip-text text-transparent">
                                BÁN KEY & CÀI ĐẶT FILE iPA iOS
                            </span>
                        </h1>

                        <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-8">
                            Nền tảng thương mại điện tử tự động hóa 100%: Cho phép khách hàng <strong className="text-cyan-300">cài đặt trực tiếp file iPA lên iPhone/iPad</strong> không cần máy tính, tự động cấp Key khi thanh toán, tích hợp VietQR MBBank & gạch thẻ cào 1S, phân quyền giá sỉ cho cộng tác viên.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <a
                                href={liveDemoLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full sm:w-auto px-8 py-4 rounded-xl text-base font-bold bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 hover:scale-105 text-black shadow-xl shadow-cyan-500/40 transition-all flex items-center justify-center gap-3"
                            >
                                <ExternalLink className="w-5 h-5" />
                                <span>TRẢI NGHIỆM LIVE DEMO: cheatingcommunity.store</span>
                            </a>

                            <a
                                href={mediafireLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full sm:w-auto px-8 py-4 rounded-xl text-base font-bold bg-slate-900/90 hover:bg-slate-800 text-cyan-200 border border-cyan-500/40 hover:border-cyan-400 transition-all flex items-center justify-center gap-3"
                            >
                                <Download className="w-5 h-5 text-cyan-400" />
                                <span>TẢI SOURCE CODE (MEDIAFIRE)</span>
                            </a>
                        </div>

                        {/* Mediafire direct copy link */}
                        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-400">
                            <span>Link MediaFire:</span>
                            <code className="px-2.5 py-1 bg-slate-900 rounded border border-cyan-500/30 text-cyan-300 font-mono break-all max-w-full">
                                mediafire.com/folder/iuccxeiax5rn1/CheatStore_Ipa
                            </code>
                            <button
                                onClick={handleCopy}
                                className="p-1 hover:text-cyan-400 transition-colors"
                                title="Copy link"
                            >
                                {copied ? <span className="text-green-400 font-bold">✓ Đã chép</span> : <Copy className="w-3.5 h-3.5" />}
                            </button>
                        </div>
                    </div>

                    {/* Hero Showcase Mockup 3D Image */}
                    <div className="relative rounded-2xl overflow-hidden border-2 border-cyan-500/30 shadow-[0_0_50px_rgba(34,211,238,0.3)] bg-slate-900/50">
                        <img
                            src="/landing-assets/cheatstore/showcase_banner.png"
                            alt="CheatStore iPA Showcase Banner Multi Device"
                            className="w-full object-cover"
                        />
                        <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-center justify-between gap-4 bg-black/80 backdrop-blur-md p-4 rounded-xl border border-cyan-500/30">
                            <div className="flex items-center gap-3">
                                <div className="w-3 h-3 rounded-full bg-green-400 animate-ping" />
                                <span className="text-xs sm:text-sm font-semibold text-white">Live Domain: cheatingcommunity.store • Sẵn sàng kinh doanh</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="px-3 py-1 bg-cyan-950 text-cyan-300 text-xs font-semibold rounded-lg border border-cyan-500/40">Direct Install iOS</span>
                                <span className="px-3 py-1 bg-blue-950 text-blue-300 text-xs font-semibold rounded-lg border border-blue-500/40">Auto VietQR MB</span>
                                <span className="px-3 py-1 bg-indigo-950 text-indigo-300 text-xs font-semibold rounded-lg border border-indigo-500/40">Gạch Thẻ 1S</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4 Feature Highlights Grid */}
            <section id="features" className="py-16 bg-[#0b0e1e] border-y border-cyan-500/20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <h2 className="text-2xl sm:text-4xl font-extrabold text-white mb-3">
                            TÍNH NĂNG VƯỢT TRỘI ĐỘC QUYỀN
                        </h2>
                        <p className="text-sm sm:text-base text-slate-400">
                            Xây dựng chuyên biệt cho lĩnh vực bán Tool, Hack game & Chứng chỉ iPA iOS
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div className="p-6 rounded-2xl bg-[#0e1226] border border-cyan-500/20 hover:border-cyan-400/60 transition-all hover:-translate-y-1">
                            <div className="w-12 h-12 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center text-2xl mb-4">
                                📲
                            </div>
                            <h3 className="text-lg font-bold text-white mb-2">Direct Install iPA iOS</h3>
                            <p className="text-xs text-slate-400 leading-relaxed">
                                Cài đặt trực tiếp file iPA lên iPhone/iPad thông qua giao thức itms-services mà không cần cắm cáp máy tính hay dùng AltStore, Sideloadly.
                            </p>
                        </div>

                        <div className="p-6 rounded-2xl bg-[#0e1226] border border-cyan-500/20 hover:border-cyan-400/60 transition-all hover:-translate-y-1">
                            <div className="w-12 h-12 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center text-2xl mb-4">
                                🔑
                            </div>
                            <h3 className="text-lg font-bold text-white mb-2">Kho Key & Biến Thể Tự Động</h3>
                            <p className="text-xs text-slate-400 leading-relaxed">
                                Bán key linh hoạt: Gói 1 ngày, 7 ngày, 30 ngày, Vĩnh viễn. Import kho key hàng loạt từ file TXT, tự động nhả key ngay khi khách mua thành công.
                            </p>
                        </div>

                        <div className="p-6 rounded-2xl bg-[#0e1226] border border-cyan-500/20 hover:border-cyan-400/60 transition-all hover:-translate-y-1">
                            <div className="w-12 h-12 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center text-2xl mb-4">
                                💳
                            </div>
                            <h3 className="text-lg font-bold text-white mb-2">VietQR MB & Gạch Thẻ 1S</h3>
                            <p className="text-xs text-slate-400 leading-relaxed">
                                Tự động nạp tiền 24/7 qua VietQR MBBank và Gạch Thẻ 1S Callback. Khách nạp tiền là tự động cộng số dư vào ví trong 10-30 giây.
                            </p>
                        </div>

                        <div className="p-6 rounded-2xl bg-[#0e1226] border border-cyan-500/20 hover:border-cyan-400/60 transition-all hover:-translate-y-1">
                            <div className="w-12 h-12 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center text-2xl mb-4">
                                👥
                            </div>
                            <h3 className="text-lg font-bold text-white mb-2">Phân Quyền CTV & Seller</h3>
                            <p className="text-xs text-slate-400 leading-relaxed">
                                Cơ chế 2 tầng giá: Giá Lẻ cho khách vãng lai và Giá Sỉ cho Cộng tác viên/Đại lý. Seller nạp tiền trước và lấy sỉ key để bán lại hưởng chênh lệch.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Deposit UI Screenshot Showcase */}
            <section id="deposit-ui" className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <span className="text-xs font-bold text-cyan-400 tracking-widest uppercase">TỰ ĐỘNG HÓA THANH TOÁN</span>
                            <h2 className="text-2xl sm:text-4xl font-extrabold text-white mt-2 mb-6">
                                Hệ Thống Nạp Tiền VietQR Auto 24/7 & Gạch Thẻ 1S
                            </h2>
                            <p className="text-sm text-slate-300 leading-relaxed mb-6">
                                Web được đấu nối sẵn 2 cổng nạp phổ biến nhất hiện nay, hoạt động mượt mà không cần can thiệp thủ công:
                            </p>

                            <div className="space-y-4 text-xs text-slate-300">
                                <div className="p-4 rounded-xl bg-[#0e1226] border border-cyan-500/20 flex items-start gap-3">
                                    <div className="w-6 h-6 rounded bg-cyan-400 text-black font-black flex items-center justify-center shrink-0">1</div>
                                    <div>
                                        <strong className="text-white text-sm block mb-1">Quét Mã VietQR MBBank Tự Động:</strong>
                                        Tạo mã QR kèm đúng nội dung chuyển khoản và số tiền. Web tự động gọi API kiểm tra biến động số dư, tiền vào ví sau 10 giây.
                                    </div>
                                </div>

                                <div className="p-4 rounded-xl bg-[#0e1226] border border-cyan-500/20 flex items-start gap-3">
                                    <div className="w-6 h-6 rounded bg-sky-400 text-black font-black flex items-center justify-center shrink-0">2</div>
                                    <div>
                                        <strong className="text-white text-sm block mb-1">Cổng Gạch Thẻ Cào Tự Động 1S:</strong>
                                        Hỗ trợ Viettel, Vinaphone, Mobifone, Vietnamobile, Zing, Garena. Callback tự động xử lý thẻ đúng/sai và cộng tiền tức thì.
                                    </div>
                                </div>

                                <div className="p-4 rounded-xl bg-[#0e1226] border border-cyan-500/20 flex items-start gap-3">
                                    <div className="w-6 h-6 rounded bg-blue-400 text-black font-black flex items-center justify-center shrink-0">3</div>
                                    <div>
                                        <strong className="text-white text-sm block mb-1">Live Activity Đơn Hàng Realtime:</strong>
                                        Pop-up thông báo *"Khách hàng xxx vừa mua Key Liên Quân 7 ngày"* nhảy liên tục ở góc dưới, kích thích tỉ lệ chốt đơn của khách mới.
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="rounded-2xl overflow-hidden border-2 border-cyan-500/30 shadow-[0_0_35px_rgba(34,211,238,0.25)] bg-slate-900">
                            <img
                                src="/landing-assets/cheatstore/deposit_ui_screenshot.png"
                                alt="Giao diện nạp tiền VietQR và Thẻ Cào thực tế"
                                className="w-full object-cover"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Thông Tin Admin Sạch */}
            <section className="py-12 bg-gradient-to-r from-cyan-950/40 via-blue-950/40 to-slate-950 border-y border-cyan-500/20">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-900/60 border border-cyan-500/40 text-cyan-300 text-xs font-bold mb-4">
                        <Lock className="w-3.5 h-3.5" />
                        <span>TÀI KHOẢN ADMIN BÀN GIAO SẴN CÓ</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">
                        Database Đã Làm Sạch 100% • Tài Khoản Quản Trị Khởi Tạo
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 mb-6">
                        Đã xóa toàn bộ đơn hàng và lịch sử nhạy cảm của khách cũ. Khi import database `database_clean_install.sql`, bạn có thể đăng nhập ngay với thông tin:
                    </p>
                    <div className="inline-flex items-center gap-6 p-4 rounded-2xl bg-black/60 border border-cyan-500/40 text-sm">
                        <div>Tài khoản: <strong className="text-cyan-400 font-mono">admin</strong></div>
                        <div className="w-px h-5 bg-slate-700" />
                        <div>Mật khẩu: <strong className="text-cyan-400 font-mono">Admin@123456</strong></div>
                    </div>
                </div>
            </section>

            {/* Bảng Giá Source Code */}
            <section id="pricing" className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto mb-14">
                        <span className="text-xs font-bold text-cyan-400 tracking-widest uppercase">BẢNG GIÁ MÃ NGUỒN BÀN GIAO</span>
                        <h2 className="text-2xl sm:text-4xl font-extrabold text-white mt-2 mb-3">
                            Lựa Chọn Gói Triển Khai Phù Hợp
                        </h2>
                        <p className="text-sm text-slate-400">
                            Source code gọn gàng (34.58 MB), đã bao gồm Core Laravel, thư viện vendor và CSDL chuẩn hóa
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Gói 1 */}
                        <div className="p-8 rounded-2xl bg-[#0e1226] border border-cyan-500/30 hover:border-cyan-400 transition-all flex flex-col">
                            <span className="text-xs font-bold text-cyan-300 uppercase tracking-wider mb-2">GÓI TỰ CÀI ĐẶT</span>
                            <h3 className="text-2xl font-black text-white mb-2">Full Source + Database Sạch</h3>
                            <div className="text-3xl font-extrabold text-white mb-6">
                                999.000 <span className="text-sm font-normal text-slate-400">₫ (Một lần)</span>
                            </div>

                            <ul className="space-y-3.5 text-xs text-slate-300 mb-8 flex-1">
                                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" /> Full Source Code Laravel kèm vendor (34.58 MB)</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" /> Database sạch 100% (database_clean_install.sql)</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" /> Tính năng Direct Install file iPA iOS</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" /> Tự động hóa VietQR & Gạch Thẻ 1S</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" /> File hướng dẫn cài đặt từng bước (3 phút)</li>
                            </ul>

                            <a
                                href={mediafireLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full py-3.5 rounded-xl text-center text-sm font-bold bg-slate-800 hover:bg-slate-700 text-cyan-200 border border-cyan-500/30 transition-all"
                            >
                                Tải Source Code (MediaFire)
                            </a>
                        </div>

                        {/* Gói 2: Best Seller */}
                        <div className="p-8 rounded-2xl bg-gradient-to-b from-[#132645] to-[#0e1226] border-2 border-cyan-400 shadow-[0_0_40px_rgba(34,211,238,0.3)] relative flex flex-col -translate-y-2">
                            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-extrabold text-[11px] shadow-md uppercase">
                                🔥 KHUYÊN DÙNG - SETUP NHANH 30 PHÚT
                            </div>

                            <span className="text-xs font-bold text-cyan-300 uppercase tracking-wider mb-2">SETUP TRỌN GÓI A - Z</span>
                            <h3 className="text-2xl font-black text-white mb-2">Web Chạy Ngay Lên Host/VPS</h3>
                            <div className="text-3xl font-extrabold text-cyan-400 mb-6">
                                1.490.000 <span className="text-sm font-normal text-slate-300">₫ (Một lần)</span>
                            </div>

                            <ul className="space-y-3.5 text-xs text-slate-200 mb-8 flex-1">
                                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" /> Toàn bộ quyền lợi của Gói 1</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" /> Kỹ thuật viên cài đặt lên Hosting/VPS của bạn</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" /> Đấu nối cấu hình VietQR MBBank tự động</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" /> Đấu nối gạch thẻ cào tự động 24/7</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" /> Hướng dẫn tạo link Direct Install iPA cho khách</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" /> Hỗ trợ kỹ thuật & bảo hành trọn đời</li>
                            </ul>

                            <a
                                href="https://zalo.me/0566229321"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full py-3.5 rounded-xl text-center text-sm font-bold bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 hover:opacity-95 text-black shadow-lg shadow-cyan-500/40 transition-all"
                            >
                                Đăng Ký Setup Qua Zalo
                            </a>
                        </div>

                        {/* Gói 3 */}
                        <div className="p-8 rounded-2xl bg-[#0e1226] border border-cyan-500/30 hover:border-cyan-400 transition-all flex flex-col">
                            <span className="text-xs font-bold text-blue-300 uppercase tracking-wider mb-2">DOANH NGHIỆP / ĐẠI LÝ LỚN</span>
                            <h3 className="text-2xl font-black text-white mb-2">Tùy Biến Giao Diện Độc Quyền</h3>
                            <div className="text-3xl font-extrabold text-white mb-6">
                                2.490.000 <span className="text-sm font-normal text-slate-400">₫ (Một lần)</span>
                            </div>

                            <ul className="space-y-3.5 text-xs text-slate-300 mb-8 flex-1">
                                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" /> Toàn bộ quyền lợi của Gói 2</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" /> Thay đổi Logo, Banner theo thương hiệu riêng của bạn</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" /> Tích hợp thêm các game khác (PUBG, Tốc Chiến, Free Fire)</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" /> Tích hợp Bot Telegram báo đơn hàng riêng</li>
                            </ul>

                            <a
                                href="https://zalo.me/0566229321"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full py-3.5 rounded-xl text-center text-sm font-bold bg-slate-800 hover:bg-slate-700 text-blue-200 border border-blue-500/30 transition-all"
                            >
                                Tư Vấn Gói Custom
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Final */}
            <section className="py-16 bg-gradient-to-r from-cyan-950/60 via-blue-950 to-indigo-950/60 border-t border-cyan-500/30">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-2xl sm:text-4xl font-black text-white mb-4">
                        SỞ HỮU HỆ THỐNG SHOP BÁN KEY iPA NGAY HÔM NAY!
                    </h2>
                    <p className="text-sm sm:text-base text-slate-300 mb-8">
                        Thị trường Mod iPA iOS không cần PC đang có nhu cầu cực lớn. Hãy bắt đầu kinh doanh và xây dựng mạng lưới CTV của bạn ngay!
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-4">
                        <a
                            href={liveDemoLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-6 py-3.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-black font-bold text-sm shadow-lg flex items-center gap-2"
                        >
                            <ExternalLink className="w-4 h-4" />
                            <span>Xem Live Demo: cheatingcommunity.store</span>
                        </a>
                        <a
                            href={mediafireLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-cyan-200 border border-cyan-500/40 font-bold text-sm flex items-center gap-2"
                        >
                            <Download className="w-4 h-4" />
                            <span>Tải Thư Mục MediaFire</span>
                        </a>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-8 bg-[#04060d] border-t border-cyan-500/20 text-xs text-slate-500 text-center">
                <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p>© 2026 Cheating Community Store • Nền tảng phân phối & giải pháp web shop iPA iOS.</p>
                    <div className="flex items-center gap-4 text-slate-400">
                        <Link href="/mau-website" className="hover:text-cyan-400">Kho Mẫu Website Nemark</Link>
                        <span>•</span>
                        <a href={liveDemoLink} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400">Demo Online</a>
                        <span>•</span>
                        <a href="https://zalo.me/0566229321" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400">Hỗ Trợ Zalo</a>
                    </div>
                </div>
            </footer>
        </div>
    )
}
