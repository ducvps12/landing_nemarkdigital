'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
    Gamepad2,
    Zap,
    ShieldCheck,
    CreditCard,
    Flame,
    CheckCircle2,
    ExternalLink,
    Download,
    Copy,
    ChevronRight,
    Star,
    Layers,
    Server,
    Smartphone,
    Monitor,
    Gift,
    Users,
    MessageCircle,
    ShoppingBag,
    Award
} from 'lucide-react'

// 12 Trái Skin Ác Quỷ Blox Fruit
const FRUITS_SKINS = [
    { name: 'Skin Scarlet Ghost', img: '/landing-assets/hachiware/items/skin_scarlet_ghost.png', rarity: 'Mythical', tag: 'Hot' },
    { name: 'Skin Diamond (Topaz)', img: '/landing-assets/hachiware/items/skin_diamond_topaz.png', rarity: 'Legendary', tag: 'Hiếm' },
    { name: 'Skin Blade (Lime)', img: '/landing-assets/hachiware/items/skin_blade_lime.png', rarity: 'Legendary', tag: 'Mới' },
    { name: 'Gravity (Starlight)', img: '/landing-assets/hachiware/items/gravity_starlight.png', rarity: 'Mythical', tag: 'VIP' },
    { name: 'Skin Magnet (Arosteel)', img: '/landing-assets/hachiware/items/skin_magnet_arosteel.png', rarity: 'Legendary', tag: 'Độc quyền' },
    { name: 'Fiend Fruit (Runic)', img: '/landing-assets/hachiware/items/skin_fiend_fruit_runic.png', rarity: 'Mythical', tag: 'Siêu phẩm' },
    { name: 'Trái T-Rex', img: '/landing-assets/hachiware/items/trai_trex_fruit.png', rarity: 'Mythical', tag: 'Hot' },
    { name: 'Trái Mammoth', img: '/landing-assets/hachiware/items/trai_mammoth_fruit.png', rarity: 'Mythical', tag: 'Mạnh mẽ' },
    { name: 'Trái Gas', img: '/landing-assets/hachiware/items/trai_gas_fruit.png', rarity: 'Mythical', tag: 'Cực HOT' },
    { name: 'Trái Portal', img: '/landing-assets/hachiware/items/trai_portal_fruit.png', rarity: 'Legendary', tag: 'Di chuyển' },
    { name: 'Trái Buddha', img: '/landing-assets/hachiware/items/trai_buddha_fruit.png', rarity: 'Legendary', tag: 'Quốc dân' },
    { name: 'Trái Dough (Mochi)', img: '/landing-assets/hachiware/items/trai_dough_fruit.png', rarity: 'Mythical', tag: 'Awakened' },
]

// 10 Mục Cày Thuê Blox Fruit
const BOOSTING_SERVICES = [
    { title: 'Săn Leviathan Sea 3', desc: 'Đánh quái biển khổng lồ, lấy Tim Leviathan, Vảy rồng Leviathan', icon: '🐉', tag: 'Hot Trend' },
    { title: 'Tìm Tim Leviathan', desc: 'Hỗ trợ săn và kéo tim biển sâu Sea 3 an toàn 100%', icon: '❤️', tag: 'Cực Hiếm' },
    { title: 'Cày Nhẫn & Raid Dungeon', desc: 'Đánh raid lấy fragment, mua nhẫn và nâng cấp trang bị', icon: '💍', tag: 'Nhanh chóng' },
    { title: 'Thức Tỉnh Tộc V4 Full Gear', desc: 'Gạt cần Mirai, đi Trial tìm bánh răng, nâng cấp Max V4', icon: '⚡', tag: 'Phổ biến' },
    { title: 'Mở Khóa Tộc Draco Mới', desc: 'Làm nhiệm vụ tộc mới, hoàn thành thử thách thần thoại', icon: '🛡️', tag: 'Mới nhất' },
    { title: 'Cày Cấp (Level Max 2550)', desc: 'Kéo cấp siêu tốc từ Level 1 đến Max 2550 trong vài giờ', icon: '📈', tag: 'Giá rẻ' },
    { title: 'Săn Kiếm & Súng Huyền Thoại', desc: 'CDK, TTK, Soul Guitar, Hallow Scythe, Dark Dagger...', icon: '⚔️', tag: 'Chuẩn 100%' },
    { title: 'Farm Beli & Fragment', desc: 'Cày hàng triệu Beli và chục ngàn Fragment dự trữ', icon: '💰', tag: 'Tự động' },
    { title: 'Farm Nguyên Liệu & Vật Phẩm', desc: 'Mirror Fractal, Dragon Scale, Dark Fragments, Bones...', icon: '📦', tag: 'Đầy đủ' },
    { title: 'Cày Thuê Theo Yêu Cầu Riêng', desc: 'Nhận cày combo tùy chỉnh theo yêu cầu cá nhân của khách', icon: '🎯', tag: 'Linh hoạt' },
]

export default function ShopCayThueLandingPage() {
    const [copied, setCopied] = useState(false)
    const mediafireLink = 'https://www.mediafire.com/folder/6l2vmuqqneqbe/shop_caythue_bloxfruit'
    const liveDemoLink = 'https://shophachiware.site'

    const handleCopy = () => {
        navigator.clipboard.writeText(mediafireLink)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    return (
        <div className="min-h-screen overflow-x-hidden bg-[#0b0c16] text-slate-100 font-sans selection:bg-purple-500 selection:text-white">
            {/* Top Bar Announcement */}
            <div className="bg-gradient-to-r from-purple-900 via-indigo-900 to-pink-900 py-2.5 px-4 text-center text-xs md:text-sm font-medium border-b border-purple-500/30">
                <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 flex-wrap">
                    <span className="px-2 py-0.5 rounded-full bg-pink-500 text-white font-bold text-[11px] animate-pulse">SIÊU PHẨM 2026</span>
                    <span>BỘ MÃ NGUỒN WEB SHOP CÀY THUÊ & BÁN ACC BLOX FRUIT CHUẨN LARAVEL 11</span>
                    <span className="text-purple-300 hidden md:inline">— Tích hợp 10 Mục Cày Thuê, Nạp VietQR & Thẻ Cào Tự Động</span>
                </div>
            </div>

            {/* Header / Navbar */}
            <header className="sticky top-0 z-50 bg-[#0b0c16]/90 backdrop-blur-md border-b border-purple-500/20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <img
                            src="/landing-assets/hachiware/hachiware_logo.png"
                            alt="Hachiware Logo"
                            className="w-12 h-12 object-contain drop-shadow-[0_0_12px_rgba(168,85,247,0.6)]"
                        />
                        <div>
                            <span className="text-xl font-black bg-gradient-to-r from-purple-400 via-pink-400 to-amber-300 bg-clip-text text-transparent">
                                HACHIWARE SHOP
                            </span>
                            <span className="block text-[11px] font-semibold text-purple-300 tracking-wider">
                                BLOX FRUIT COMMERCE SYSTEM
                            </span>
                        </div>
                    </div>

                    <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-slate-300">
                        <a href="#features" className="hover:text-purple-400 transition-colors">Tính Năng</a>
                        <a href="#services" className="hover:text-purple-400 transition-colors">10 Mục Cày Thuê</a>
                        <a href="#skins" className="hover:text-purple-400 transition-colors">Trái Skin Blox Fruit</a>
                        <a href="#admin" className="hover:text-purple-400 transition-colors">Admin Cho Thợ Cày</a>
                        <a href="#pricing" className="hover:text-purple-400 transition-colors">Bảng Giá Source</a>
                    </nav>

                    <div className="flex items-center gap-3">
                        <a
                            href={liveDemoLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-4 py-2.5 rounded-xl text-xs md:text-sm font-bold bg-purple-600/20 hover:bg-purple-600/40 text-purple-300 border border-purple-500/40 transition-all flex items-center gap-2"
                        >
                            <ExternalLink className="w-4 h-4" />
                            <span>Live Demo</span>
                        </a>
                        <a
                            href={mediafireLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-4 py-2.5 rounded-xl text-xs md:text-sm font-bold bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 hover:opacity-90 text-white shadow-lg shadow-purple-600/30 transition-all flex items-center gap-2"
                        >
                            <Download className="w-4 h-4" />
                            <span>Tải Source Code</span>
                        </a>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <section className="relative pt-12 pb-24 overflow-hidden">
                {/* Neon Background Orbs */}
                <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-purple-600/20 blur-[140px] pointer-events-none rounded-full" />
                <div className="absolute top-1/3 left-10 w-96 h-96 bg-pink-600/15 blur-[120px] pointer-events-none rounded-full" />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center max-w-3xl mx-auto mb-10">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-900/50 border border-purple-500/40 text-purple-300 text-xs font-semibold mb-6">
                            <Flame className="w-4 h-4 text-pink-400 animate-bounce" />
                            <span>Bộ Source Code Bán Chạy Số #1 Thị Trường Roblox Blox Fruit</span>
                        </div>

                        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tight mb-6">
                            HỆ THỐNG WEB SHOP <br />
                            <span className="bg-gradient-to-r from-pink-400 via-purple-300 to-cyan-400 bg-clip-text text-transparent">
                                CÀY THUÊ & BÁN ACC BLOX FRUIT
                            </span>
                        </h1>

                        <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-8">
                            Nền tảng thương mại điện tử chuyên nghiệp chuẩn <strong className="text-purple-300">Laravel 11 & MySQL</strong>.
                            Sẵn sàng khởi chạy kinh doanh shop game trong 30 phút với <strong>98 gói cày thuê</strong>, nạp tiền tự động VietQR, bán trái rương độc quyền và bảng quản trị thợ cày tối tân.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <a
                                href={liveDemoLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full sm:w-auto px-8 py-4 rounded-xl text-base font-bold bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 hover:scale-105 text-white shadow-xl shadow-purple-600/40 transition-all flex items-center justify-center gap-3"
                            >
                                <ExternalLink className="w-5 h-5" />
                                <span>TRẢI NGHIỆM LIVE DEMO TRỰC TIẾP</span>
                            </a>

                            <a
                                href={mediafireLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full sm:w-auto px-8 py-4 rounded-xl text-base font-bold bg-slate-900/80 hover:bg-slate-800 text-purple-200 border border-purple-500/40 hover:border-purple-400 transition-all flex items-center justify-center gap-3"
                            >
                                <Download className="w-5 h-5 text-pink-400" />
                                <span>TẢI SOURCE (MEDIAFIRE FOLDER)</span>
                            </a>
                        </div>

                        {/* Mediafire direct copy link */}
                        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-400">
                            <span>Link MediaFire:</span>
                            <code className="px-2.5 py-1 bg-slate-900 rounded border border-purple-500/30 text-purple-300 font-mono break-all max-w-full">
                                mediafire.com/folder/6l2vmuqqneqbe/shop_caythue_bloxfruit
                            </code>
                            <button
                                onClick={handleCopy}
                                className="p-1 hover:text-pink-400 transition-colors"
                                title="Copy link"
                            >
                                {copied ? <span className="text-green-400 font-bold">✓ Đã chép</span> : <Copy className="w-3.5 h-3.5" />}
                            </button>
                        </div>
                    </div>

                    {/* Hero Visual Mockup Banner */}
                    <div className="relative rounded-2xl overflow-hidden border-2 border-purple-500/30 shadow-[0_0_50px_rgba(168,85,247,0.3)] bg-slate-900/50">
                        <div className="aspect-[16/9] md:aspect-[21/9] w-full relative">
                            <img
                                src="/landing-assets/hachiware/hero_banner.png"
                                alt="Shop Cày Thuê Blox Fruit Hero Banner"
                                className="w-full h-full object-cover object-center"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0b0c16] via-transparent to-transparent opacity-80" />
                            <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-center justify-between gap-4">
                                <div className="flex items-center gap-3 bg-black/70 backdrop-blur-md px-4 py-2.5 rounded-xl border border-purple-500/30">
                                    <div className="w-3 h-3 rounded-full bg-green-400 animate-ping" />
                                    <span className="text-xs sm:text-sm font-semibold text-white">Live Server: 160.191.244.99 • HTTPS 100% Hoạt Động</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="px-3 py-1 bg-purple-900/80 text-purple-200 text-xs font-semibold rounded-lg border border-purple-500/40">Laravel 11.x</span>
                                    <span className="px-3 py-1 bg-pink-900/80 text-pink-200 text-xs font-semibold rounded-lg border border-pink-500/40">VietQR MBBank</span>
                                    <span className="px-3 py-1 bg-cyan-900/80 text-cyan-200 text-xs font-semibold rounded-lg border border-cyan-500/40">60 FPS Responsive</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4 Feature Highlights Grid */}
            <section id="features" className="py-16 bg-[#0f111f] border-y border-purple-500/20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <h2 className="text-2xl sm:text-4xl font-extrabold text-white mb-3">
                            TÍNH NĂNG ĐỘC QUYỀN VƯỢT TRỘI
                        </h2>
                        <p className="text-sm sm:text-base text-slate-400">
                            Được thiết kế tỉ mỉ theo đúng chuẩn các shop cày thuê Top 1 Việt Nam hiện nay
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div className="p-6 rounded-2xl bg-[#141629] border border-purple-500/20 hover:border-purple-500/60 transition-all hover:-translate-y-1">
                            <div className="w-12 h-12 rounded-xl bg-purple-600/20 text-purple-400 flex items-center justify-center text-2xl mb-4">
                                🐉
                            </div>
                            <h3 className="text-lg font-bold text-white mb-2">10 Mục Cày Thuê (98 Gói)</h3>
                            <p className="text-xs text-slate-400 leading-relaxed">
                                Cày Leviathan Sea 3, Tim Leviathan, Nhẫn Dungeon, Thức tỉnh V4, Tộc Draco, Kiếm Súng, Beli, Level... cấu hình giá & chiết khấu cực kỳ linh hoạt.
                            </p>
                        </div>

                        <div className="p-6 rounded-2xl bg-[#141629] border border-purple-500/20 hover:border-purple-500/60 transition-all hover:-translate-y-1">
                            <div className="w-12 h-12 rounded-xl bg-pink-600/20 text-pink-400 flex items-center justify-center text-2xl mb-4">
                                💼
                            </div>
                            <h3 className="text-lg font-bold text-white mb-2">Admin Panel 3 Phân Hệ</h3>
                            <p className="text-xs text-slate-400 leading-relaxed">
                                Đơn Chờ Xử Lý, Đơn Đang Cày, Đơn Hoàn Thành. Nút Copy 1-Click Tài khoản/Mật khẩu/2FA giúp thợ cày nhận đơn và xử lý siêu tốc.
                            </p>
                        </div>

                        <div className="p-6 rounded-2xl bg-[#141629] border border-purple-500/20 hover:border-purple-500/60 transition-all hover:-translate-y-1">
                            <div className="w-12 h-12 rounded-xl bg-cyan-600/20 text-cyan-400 flex items-center justify-center text-2xl mb-4">
                                💳
                            </div>
                            <h3 className="text-lg font-bold text-white mb-2">Nạp Tiền VietQR 24/7</h3>
                            <p className="text-xs text-slate-400 leading-relaxed">
                                Tích hợp thanh toán quét mã QR MBBank tự động bắt biến động số dư. Tích hợp gạch thẻ cào tự động và ví điện tử, tiền vào ví sau 10 giây.
                            </p>
                        </div>

                        <div className="p-6 rounded-2xl bg-[#141629] border border-purple-500/20 hover:border-purple-500/60 transition-all hover:-translate-y-1">
                            <div className="w-12 h-12 rounded-xl bg-amber-600/20 text-amber-400 flex items-center justify-center text-2xl mb-4">
                                🍎
                            </div>
                            <h3 className="text-lg font-bold text-white mb-2">Trái Rương & Skin Độc Quyền</h3>
                            <p className="text-xs text-slate-400 leading-relaxed">
                                Hệ thống bán Trái Rương / Skin Blox Fruit, bán Nick Race V4, Random Acc VIP, Túi Mù Blox Fruit giúp tăng trưởng doanh thu vượt bậc.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 10 Mục Cày Thuê Showcase */}
            <section id="services" className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col lg:flex-row items-end justify-between mb-12 gap-6">
                        <div>
                            <span className="text-xs font-bold text-pink-400 tracking-widest uppercase">DANH MỤC CÀY THUÊ CÓ SẴN</span>
                            <h2 className="text-2xl sm:text-4xl font-extrabold text-white mt-2">
                                10 Mục Cày Thuê & 98 Gói Dịch Vụ Cài Sẵn
                            </h2>
                        </div>
                        <div className="text-sm text-slate-400 max-w-md">
                            Khách mua source code về không cần tốn công nhập liệu, toàn bộ 98 gói cày thuê với đầy đủ giá tiền, icon và mô tả đã được seed sẵn trong Database!
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                        {BOOSTING_SERVICES.map((item, idx) => (
                            <div
                                key={idx}
                                className="p-5 rounded-2xl bg-[#121424] border border-purple-500/20 hover:border-pink-500/50 hover:bg-[#181a30] transition-all group"
                            >
                                <div className="flex items-center justify-between mb-3">
                                    <span className="text-3xl group-hover:scale-110 transition-transform">{item.icon}</span>
                                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-900/60 text-purple-300 border border-purple-500/30">
                                        {item.tag}
                                    </span>
                                </div>
                                <h3 className="text-sm font-bold text-white mb-1.5 group-hover:text-pink-300 transition-colors">
                                    {item.title}
                                </h3>
                                <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                                    {item.desc}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Banner Leviathan Sea 3 Highlight */}
                    <div className="mt-8 rounded-2xl overflow-hidden border border-purple-500/30 relative">
                        <img
                            src="/landing-assets/hachiware/leviathan_sea3.png"
                            alt="Cày Leviathan Sea 3"
                            className="w-full h-56 sm:h-72 object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent flex items-center p-6 sm:p-12">
                            <div className="max-w-lg">
                                <span className="px-3 py-1 rounded-full bg-red-600/80 text-white text-xs font-bold mb-3 inline-block">HOT TREND BIỂN SEA 3</span>
                                <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
                                    Dịch Vụ Săn Leviathan & Kéo Tim Biển
                                </h3>
                                <p className="text-xs sm:text-sm text-slate-300 mb-4">
                                    Gói cày thuê hot nhất hiện nay mang lại lượng đơn đặt hàng và doanh thu khổng lồ cho chủ shop mỗi ngày.
                                </p>
                                <a
                                    href={liveDemoLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow-lg transition-all"
                                >
                                    <span>Xem chi tiết trên Demo</span>
                                    <ExternalLink className="w-3.5 h-3.5" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 12 Trái Skin Ác Quỷ Showcase */}
            <section id="skins" className="py-20 bg-[#0e101c] border-y border-purple-500/20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto mb-14">
                        <span className="text-xs font-bold text-cyan-400 tracking-widest uppercase">VẬT PHẨM ĐỘC QUYỀN</span>
                        <h2 className="text-2xl sm:text-4xl font-extrabold text-white mt-2 mb-3">
                            12 Trái Skin & Vật Phẩm Blox Fruit Trong Suốt
                        </h2>
                        <p className="text-sm text-slate-400">
                            Tất cả hình ảnh vật phẩm đều là file PNG tách nền trong suốt chất lượng cao, hiển thị lộng lẫy trên mọi thiết bị
                        </p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                        {FRUITS_SKINS.map((fruit, idx) => (
                            <div
                                key={idx}
                                className="p-4 rounded-2xl bg-[#141628] border border-purple-500/20 hover:border-cyan-400/60 hover:bg-[#1a1c33] transition-all flex flex-col items-center text-center group"
                            >
                                <div className="relative w-24 h-24 mb-3 flex items-center justify-center">
                                    <div className="absolute inset-0 bg-cyan-500/10 rounded-full blur-xl group-hover:bg-cyan-500/30 transition-all" />
                                    <img
                                        src={fruit.img}
                                        alt={fruit.name}
                                        className="w-20 h-20 object-contain relative z-10 group-hover:scale-110 transition-transform duration-300 drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]"
                                    />
                                </div>
                                <span className="text-xs font-bold text-white mb-1 group-hover:text-cyan-300 transition-colors">
                                    {fruit.name}
                                </span>
                                <div className="flex items-center gap-1.5 mt-auto">
                                    <span className="text-[10px] px-2 py-0.5 rounded bg-purple-900/60 text-purple-300 font-semibold">
                                        {fruit.rarity}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Bán Acc, Túi Mù & Trái Rương */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <span className="text-xs font-bold text-amber-400 tracking-widest uppercase">HỆ THỐNG GIAN HÀNG NICK</span>
                        <h2 className="text-2xl sm:text-4xl font-extrabold text-white mt-2 mb-3">
                            Bán Acc Race V4, Random VIP & Túi Mù Blox Fruit
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div className="rounded-2xl overflow-hidden border border-purple-500/30 bg-[#141628]">
                            <img src="/landing-assets/hachiware/acc_race_v4.png" alt="Acc Race V4" className="w-full h-40 object-cover" />
                            <div className="p-4">
                                <h3 className="text-base font-bold text-white mb-1">ACC RACE V4 VIP</h3>
                                <p className="text-xs text-slate-400 mb-3">Nick đã thức tỉnh tộc Thiên Thần, Cá, Cyborg, Ghoul V4 Max Gear.</p>
                                <span className="text-xs font-bold text-pink-400">Tự động trả nick sau khi mua</span>
                            </div>
                        </div>

                        <div className="rounded-2xl overflow-hidden border border-purple-500/30 bg-[#141628]">
                            <img src="/landing-assets/hachiware/acc_random_blox.png" alt="Random Blox" className="w-full h-40 object-cover" />
                            <div className="p-4">
                                <h3 className="text-base font-bold text-white mb-1">RANDOM BLOX FRUIT</h3>
                                <p className="text-xs text-slate-400 mb-3">Vòng quay / Hộp ngẫu nhiên trúng acc có Mochi V2, CDK, Melee xịn.</p>
                                <span className="text-xs font-bold text-purple-400">Tỷ lệ trúng acc VIP 100%</span>
                            </div>
                        </div>

                        <div className="rounded-2xl overflow-hidden border border-purple-500/30 bg-[#141628]">
                            <img src="/landing-assets/hachiware/acc_co_trai_ruong.png" alt="Acc Trái Rương" className="w-full h-40 object-cover" />
                            <div className="p-4">
                                <h3 className="text-base font-bold text-white mb-1">ACC CÓ SẴN TRÁI RƯƠNG</h3>
                                <p className="text-xs text-slate-400 mb-3">Nick có sẵn Kitsune, Leopard, Dragon trong rương đồ chưa ăn.</p>
                                <span className="text-xs font-bold text-cyan-400">Check thông tin tự động</span>
                            </div>
                        </div>

                        <div className="rounded-2xl overflow-hidden border border-purple-500/30 bg-[#141628]">
                            <img src="/landing-assets/hachiware/tui_mu_blox.png" alt="Túi Mù Blox" className="w-full h-40 object-cover" />
                            <div className="p-4">
                                <h3 className="text-base font-bold text-white mb-1">TÚI MÙ MAY MẮN</h3>
                                <p className="text-xs text-slate-400 mb-3">Mini game mở túi mù cực cuốn hút giới trẻ, tăng doanh thu cực khủng.</p>
                                <span className="text-xs font-bold text-amber-400">Tỉ lệ kích cầu cực cao</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Admin Panel Section */}
            <section id="admin" className="py-20 bg-[#0f111f] border-y border-purple-500/20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <span className="text-xs font-bold text-purple-400 tracking-widest uppercase">QUẢN TRỊ DÀNH CHO THỢ CÀY</span>
                            <h2 className="text-2xl sm:text-4xl font-extrabold text-white mt-2 mb-6">
                                Bảng Quản Trị Phân Chia 3 Phần Độc Quyền
                            </h2>
                            <p className="text-sm text-slate-300 leading-relaxed mb-6">
                                Hệ thống quản trị được tối ưu hóa đặc biệt cho quy trình làm việc giữa <strong>Chủ Shop</strong> và <strong>Đội ngũ Thợ Cày</strong>:
                            </p>

                            <div className="space-y-4">
                                <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-[#141628] border border-purple-500/20">
                                    <div className="w-7 h-7 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0 font-bold text-xs">1</div>
                                    <div>
                                        <h4 className="text-sm font-bold text-white">Đơn Chờ Xử Lý (Pending)</h4>
                                        <p className="text-xs text-slate-400">Khách đặt cọc, đơn tự động nhảy vào hàng chờ. Thợ cày vào nhận đơn chỉ với 1 click.</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-[#141628] border border-purple-500/20">
                                    <div className="w-7 h-7 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center shrink-0 font-bold text-xs">2</div>
                                    <div>
                                        <h4 className="text-sm font-bold text-white">Đơn Đang Cày (Processing)</h4>
                                        <p className="text-xs text-slate-400">Hiển thị tiến độ, thời gian bắt đầu cày và thợ cày phụ trách.</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-[#141628] border border-purple-500/20">
                                    <div className="w-7 h-7 rounded-lg bg-green-500/20 text-green-400 flex items-center justify-center shrink-0 font-bold text-xs">3</div>
                                    <div>
                                        <h4 className="text-sm font-bold text-white">Đơn Hoàn Thành (Completed)</h4>
                                        <p className="text-xs text-slate-400">Lưu lại lịch sử, tự động cộng hoa hồng cho thợ và gửi thông báo hoàn tất cho khách.</p>
                                    </div>
                                </div>

                                <div className="p-4 rounded-xl bg-purple-900/30 border border-purple-500/40 text-xs text-purple-200 flex items-center gap-2.5">
                                    <Zap className="w-4 h-4 text-pink-400 shrink-0" />
                                    <span><strong>Nút Copy 1-Click:</strong> Thợ cày chỉ cần bấm 1 nút là tự động copy toàn bộ Tài khoản, Mật khẩu, Mã 2FA dự phòng vào bộ nhớ tạm để đăng nhập Roblox nhanh chóng.</span>
                                </div>
                            </div>
                        </div>

                        <div className="rounded-2xl overflow-hidden border border-purple-500/30 shadow-2xl bg-slate-900 p-2">
                            <img
                                src="/landing-assets/hachiware/cay_thue.png"
                                alt="Admin Panel Cày Thuê"
                                className="w-full rounded-xl object-cover"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Bảng Giá Source Code & Tùy Chọn Mua */}
            <section id="pricing" className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto mb-14">
                        <span className="text-xs font-bold text-pink-400 tracking-widest uppercase">BẢNG GIÁ SOURCE CODE BÀN GIAO</span>
                        <h2 className="text-2xl sm:text-4xl font-extrabold text-white mt-2 mb-3">
                            Lựa Chọn Gói Bàn Giao Phù Hợp
                        </h2>
                        <p className="text-sm text-slate-400">
                            Source code sạch 100%, không dính mã độc, giải nén là chạy ngay trên Hosting cPanel / DirectAdmin / VPS
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Gói 1: Source Code Gốc */}
                        <div className="p-8 rounded-2xl bg-[#141628] border border-purple-500/30 hover:border-purple-400 transition-all flex flex-col">
                            <span className="text-xs font-bold text-purple-300 uppercase tracking-wider mb-2">GÓI TỰ CÀI ĐẶT</span>
                            <h3 className="text-2xl font-black text-white mb-2">Full Source + Database</h3>
                            <div className="text-3xl font-extrabold text-white mb-6">
                                999.000 <span className="text-sm font-normal text-slate-400">₫ (Một lần)</span>
                            </div>

                            <ul className="space-y-3.5 text-xs text-slate-300 mb-8 flex-1">
                                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" /> Full Source Code Laravel 11 kèm vendor</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" /> Database Clean 100% kèm 98 gói cày thuê</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" /> Toàn bộ ảnh banner, vật phẩm, skin HD</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" /> File hướng dẫn cài đặt từng bước (3 phút)</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" /> Link tải tốc độ cao MediaFire & Google Drive</li>
                            </ul>

                            <a
                                href={mediafireLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full py-3.5 rounded-xl text-center text-sm font-bold bg-slate-800 hover:bg-slate-700 text-purple-200 border border-purple-500/30 transition-all"
                            >
                                Tải Source Code (MediaFire)
                            </a>
                        </div>

                        {/* Gói 2: Setup Trọn Gói (Best Seller) */}
                        <div className="p-8 rounded-2xl bg-gradient-to-b from-[#1e173b] to-[#141628] border-2 border-pink-500 shadow-[0_0_40px_rgba(236,72,153,0.3)] relative flex flex-col -translate-y-2">
                            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 text-white font-extrabold text-[11px] shadow-md uppercase">
                                🔥 KHUYÊN DÙNG - BÁN CHẠY NHẤT
                            </div>

                            <span className="text-xs font-bold text-pink-300 uppercase tracking-wider mb-2">SETUP TRỌN GÓI A - Z</span>
                            <h3 className="text-2xl font-black text-white mb-2">Web Chạy Ngay Trong 30 Phút</h3>
                            <div className="text-3xl font-extrabold text-white mb-6">
                                1.490.000 <span className="text-sm font-normal text-slate-400">₫ (Một lần)</span>
                            </div>

                            <ul className="space-y-3.5 text-xs text-slate-200 mb-8 flex-1">
                                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-pink-400 shrink-0" /> Toàn bộ quyền lợi của Gói 1</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-pink-400 shrink-0" /> Kỹ thuật viên cài đặt lên Hosting/VPS của bạn</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-pink-400 shrink-0" /> Kết nối tên miền riêng & cài đặt SSL bảo mật</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-pink-400 shrink-0" /> Đấu nối cấu hình VietQR MBBank tự động</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-pink-400 shrink-0" /> Đấu nối gạch thẻ cào tự động 24/7</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-pink-400 shrink-0" /> Hỗ trợ kỹ thuật & bảo hành trọn đời</li>
                            </ul>

                            <a
                                href="https://zalo.me/0566229321"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full py-3.5 rounded-xl text-center text-sm font-bold bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 hover:opacity-90 text-white shadow-lg shadow-pink-500/40 transition-all"
                            >
                                Đăng Ký Setup Ngay (Qua Zalo)
                            </a>
                        </div>

                        {/* Gói 3: Custom Độc Quyền */}
                        <div className="p-8 rounded-2xl bg-[#141628] border border-purple-500/30 hover:border-purple-400 transition-all flex flex-col">
                            <span className="text-xs font-bold text-cyan-300 uppercase tracking-wider mb-2">DOANH NGHIỆP / AGENCY</span>
                            <h3 className="text-2xl font-black text-white mb-2">Tùy Biến Thương Hiệu Độc Quyền</h3>
                            <div className="text-3xl font-extrabold text-white mb-6">
                                2.490.000 <span className="text-sm font-normal text-slate-400">₫ (Một lần)</span>
                            </div>

                            <ul className="space-y-3.5 text-xs text-slate-300 mb-8 flex-1">
                                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" /> Toàn bộ quyền lợi của Gói 2</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" /> Thiết kế lại Logo, Banner theo thương hiệu riêng</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" /> Thêm các gói cày game khác (Genshin, Honkai, Liên Quân)</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" /> Tích hợp Telegram Bot báo đơn hàng riêng</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" /> Hướng dẫn vận hành và marketing kéo khách</li>
                            </ul>

                            <a
                                href="https://zalo.me/0566229321"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full py-3.5 rounded-xl text-center text-sm font-bold bg-slate-800 hover:bg-slate-700 text-cyan-200 border border-cyan-500/30 transition-all"
                            >
                                Liên Hệ Tư Vấn Gói Custom
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Final Banner */}
            <section className="py-16 bg-gradient-to-r from-purple-900/60 via-indigo-950 to-pink-900/60 border-t border-purple-500/30">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-2xl sm:text-4xl font-black text-white mb-4">
                        BẮT ĐẦU KINH DOANH SHOP CÀY THUÊ NGAY HÔM NAY!
                    </h2>
                    <p className="text-sm sm:text-base text-slate-300 mb-8">
                        Thị trường Blox Fruit đang ở giai đoạn bùng nổ mạnh mẽ nhất. Đừng bỏ lỡ cơ hội sở hữu cỗ máy kiếm tiền tự động 24/7.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-4">
                        <a
                            href={liveDemoLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-6 py-3.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-sm shadow-lg flex items-center gap-2"
                        >
                            <ExternalLink className="w-4 h-4" />
                            <span>Xem Live Demo: shophachiware.site</span>
                        </a>
                        <a
                            href={mediafireLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-purple-200 border border-purple-500/40 font-bold text-sm flex items-center gap-2"
                        >
                            <Download className="w-4 h-4" />
                            <span>Tải Thư Mục MediaFire</span>
                        </a>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-8 bg-[#07080f] border-t border-purple-500/20 text-xs text-slate-500 text-center">
                <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p>© 2026 Hachiware Shop • Nền tảng phân phối & giải pháp web shop Roblox Blox Fruit.</p>
                    <div className="flex items-center gap-4 text-slate-400">
                        <Link href="/mau-website" className="hover:text-purple-400">Kho Mẫu Website Nemark</Link>
                        <span>•</span>
                        <a href={liveDemoLink} target="_blank" rel="noopener noreferrer" className="hover:text-purple-400">Demo Online</a>
                        <span>•</span>
                        <a href="https://zalo.me/0566229321" target="_blank" rel="noopener noreferrer" className="hover:text-purple-400">Hỗ Trợ Zalo</a>
                    </div>
                </div>
            </footer>
        </div>
    )
}
