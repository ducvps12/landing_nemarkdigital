'use client'

import { useState, useEffect } from 'react'
import { useLocale } from 'next-intl'
import Link from 'next/link'
import { ArrowRight, CheckCircle2, Layers, ShieldCheck, Smartphone, Star } from 'lucide-react'

interface HeroSectionProps {
    onOpenContactModal: () => void
}

const APP_DEMOS_VI = [
    {
        id: 'ecommerce',
        tab: 'TMĐT & Bán lẻ',
        title: 'App Mua Sắm & Tích Điểm',
        category: 'Omnichannel Retail • iOS & Android',
        image: '/apps/app-ecommerce.png',
        stack: 'React Native + Next.js API',
        deployTime: '6 – 8 tuần',
        rating: '4.9★ App Store',
        highlights: ['Giỏ hàng & Flash Sale real-time', 'Thanh toán VietQR / Ví điện tử', 'Push Notification giữ chân khách'],
    },
    {
        id: 'fintech',
        tab: 'Fintech & Ví',
        title: 'App Tài Chính & Ngân Hàng Số',
        category: 'Banking & Wallet • Bảo mật 2FA',
        image: '/apps/app-banking-finance.png',
        stack: 'Flutter Native + Go / Node',
        deployTime: '8 – 12 tuần',
        rating: '99.9% Crash-Free',
        highlights: ['Xác thực FaceID / Sinh trắc học', 'Chuyển khoản QR & Đối soát tức thì', 'Mã hóa dữ liệu chuẩn doanh nghiệp'],
    },
    {
        id: 'delivery',
        tab: 'F&B & Booking',
        title: 'App Đặt Món & Giao Hàng',
        category: 'On-Demand Service • GPS Tracking',
        image: '/apps/app-food-delivery.png',
        stack: 'React Native + WebSocket',
        deployTime: '6 – 8 tuần',
        rating: '+40% Đơn Repeat',
        highlights: ['Theo dõi tài xế & đơn real-time', 'Đặt bàn, tích điểm thành viên VIP', 'Đồng bộ POS & Bếp tại cửa hàng'],
    },
]

const APP_DEMOS_EN = [
    {
        id: 'ecommerce',
        tab: 'E-Commerce',
        title: 'Omnichannel Shopping & Loyalty App',
        category: 'Retail & D2C • iOS & Android',
        image: '/apps/app-ecommerce.png',
        stack: 'React Native + Next.js API',
        deployTime: '6 – 8 weeks',
        rating: '4.9★ App Store',
        highlights: ['Instant cart & Flash Sale sync', 'Global Apple Pay / Card / QR Webhooks', 'Automated behavioral Push Alerts'],
    },
    {
        id: 'fintech',
        tab: 'Fintech',
        title: 'Digital Wallet & Banking Suite',
        category: 'Fintech & Security • 2FA Encrypted',
        image: '/apps/app-banking-finance.png',
        stack: 'Flutter Native + Go / Node',
        deployTime: '8 – 12 weeks',
        rating: '99.9% Crash-Free',
        highlights: ['Biometric FaceID / TouchID auth', 'Real-time ledger & QR settlement', 'PCI-aligned encrypted API layer'],
    },
    {
        id: 'delivery',
        tab: 'F&B Booking',
        title: 'Food Ordering & On-Demand App',
        category: 'Hospitality • Live GPS Routing',
        image: '/apps/app-food-delivery.png',
        stack: 'React Native + WebSocket',
        deployTime: '6 – 8 weeks',
        rating: '+40% Repeat Orders',
        highlights: ['Live driver map & order status', 'Table reservations & VIP tiers', 'Instant POS kitchen ticket sync'],
    },
]

export default function HeroSection({ onOpenContactModal }: HeroSectionProps) {
    const locale = useLocale()
    const isEn = locale === 'en'
    const demos = isEn ? APP_DEMOS_EN : APP_DEMOS_VI

    const [activeIdx, setActiveIdx] = useState(0)
    const [isPaused, setIsPaused] = useState(false)

    useEffect(() => {
        if (isPaused) return
        const timer = setInterval(() => {
            setActiveIdx((prev) => (prev + 1) % demos.length)
        }, 4500)
        return () => clearInterval(timer)
    }, [isPaused, demos.length])

    const current = demos[activeIdx % demos.length]

    return (
        <section className="relative min-h-[84vh] flex items-center pt-28 pb-16 overflow-hidden bg-[#0F2854]" data-hero>
            {/* Studio Photo + High-Contrast Navy Directional Scrim */}
            <div className="absolute inset-0 z-0">
                <img
                    src="/apps/app-hero-studio.jpg"
                    alt={isEn ? 'Nemark Mobile App Engineering Team' : 'Đội ngũ kỹ sư thiết kế Mobile App Nemark'}
                    className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0F2854]/95 via-[#0F2854]/80 to-[#1C4D8D]/45" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
                    {/* Left Content */}
                    <div className="lg:col-span-7 text-left" data-aos="fade-right">
                        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/25 text-sky-100 text-xs font-bold uppercase tracking-wider mb-5 backdrop-blur-sm">
                            <span className="w-2 h-2 rounded-full bg-amber-400" />
                            {isEn ? 'Mobile App Engineering • iOS & Android' : 'Phát triển Mobile App • iOS & Android'}
                        </span>

                        <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold text-white leading-[1.15] tracking-tight mb-4">
                            {isEn ? 'Custom Mobile App Design' : 'Dịch vụ Thiết Kế Mobile App'}
                            <span className="block text-amber-300 mt-1">
                                {isEn ? 'TRULY SCALABLE SYSTEMS' : 'TRỌN GÓI & ĐA NỀN TẢNG'}
                            </span>
                        </h1>

                        <p className="text-lg md:text-xl text-white/95 mb-3 font-medium max-w-xl leading-relaxed">
                            {isEn
                                ? 'Build fluid iOS & Android applications with bespoke UX/UI, high security, and seamless ERP/CRM API integration.'
                                : 'Kiến tạo ứng dụng di động mượt mà trên cả iOS & Android, chuẩn UX/UI thực chiến và đồng bộ dữ liệu trực tiếp với Website / CRM.'}
                        </p>

                        <p className="text-sm md:text-base text-slate-200 mb-8 max-w-xl leading-relaxed">
                            {isEn ? (
                                <>
                                    Engineered with <span className="text-white font-semibold">React Native, Flutter &amp; Swift</span> — bundled with <span className="text-amber-300 font-semibold">100% Source Code</span> &amp; App Store submission support.
                                </>
                            ) : (
                                <>
                                    Triển khai tối ưu bằng <span className="text-white font-semibold">React Native, Flutter &amp; Swift</span> — cam kết bàn giao <span className="text-amber-300 font-semibold">100% Source Code</span> và hỗ trợ duyệt App Store / CH Play.
                                </>
                            )}
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 mb-8">
                            <button
                                onClick={onOpenContactModal}
                                className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary hover:bg-primary-dark text-white rounded-xl font-bold shadow-lg shadow-black/25 hover:scale-[1.02] transition-all duration-300 cursor-pointer"
                            >
                                <span>{isEn ? 'FREE APP CONSULTATION' : 'TƯ VẤN APP MIỄN PHÍ'}</span>
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </button>
                            <Link
                                href="#pricing"
                                className="inline-flex items-center justify-center px-8 py-4 bg-white hover:bg-slate-100 text-[#0F2854] rounded-xl font-bold shadow-lg transition-all duration-300"
                            >
                                {isEn ? 'View Pricing & Samples' : 'Xem bảng giá & Mẫu App'}
                            </Link>
                        </div>

                        <div className="grid grid-cols-3 gap-5 max-w-lg pt-4 border-t border-white/20">
                            <div>
                                <div className="text-2xl font-black text-white">99.9%</div>
                                <div className="text-xs text-sky-200">{isEn ? 'Store Approval Rate' : 'Tỉ lệ duyệt Store'}</div>
                            </div>
                            <div>
                                <div className="text-2xl font-black text-amber-300">iOS + Android</div>
                                <div className="text-xs text-sky-200">{isEn ? 'Unified Codebase' : 'Đồng bộ 2 nền tảng'}</div>
                            </div>
                            <div>
                                <div className="text-2xl font-black text-white">100%</div>
                                <div className="text-xs text-sky-200">{isEn ? 'Source Ownership' : 'Bàn giao Source Code'}</div>
                            </div>
                        </div>
                    </div>

                    {/* Right Clean White Executive App Preview Card */}
                    <div
                        className="lg:col-span-5"
                        data-aos="fade-left"
                        data-aos-delay="120"
                        onMouseEnter={() => setIsPaused(true)}
                        onMouseLeave={() => setIsPaused(false)}
                    >
                        <div className="rounded-2xl bg-white text-slate-900 border border-white/70 p-5 sm:p-6 shadow-2xl">
                            {/* Header + Switcher */}
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 mb-4 border-b border-slate-100">
                                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#0F2854]">
                                    <Smartphone className="w-4 h-4 text-primary" />
                                    {isEn ? 'App Blueprint Showcase' : 'Giải pháp App Thực Chiến'}
                                </span>
                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
                                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                                    {current.rating}
                                </span>
                            </div>

                            {/* Interactive Domain Tabs */}
                            <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 rounded-xl mb-4">
                                {demos.map((demo, idx) => (
                                    <button
                                        key={demo.id}
                                        type="button"
                                        onClick={() => setActiveIdx(idx)}
                                        className={`py-2 px-2 rounded-lg text-[11px] font-bold transition-all cursor-pointer truncate ${
                                            idx === activeIdx
                                                ? 'bg-[#0F2854] text-white shadow-sm'
                                                : 'text-slate-600 hover:text-slate-900'
                                        }`}
                                    >
                                        {demo.tab}
                                    </button>
                                ))}
                            </div>

                            {/* Preview Body: Clean Mockup Thumbnail + Technical Specs */}
                            <div className="grid grid-cols-12 gap-4 items-center mb-4">
                                <div className="col-span-5 rounded-xl bg-slate-50 border border-slate-200 p-2">
                                    <img
                                        src={current.image}
                                        alt={current.title}
                                        className="w-full aspect-square object-cover rounded-lg block"
                                    />
                                </div>
                                <div className="col-span-7 space-y-2.5">
                                    <div>
                                        <span className="text-[11px] font-bold uppercase tracking-wider text-primary-dark">
                                            {current.category}
                                        </span>
                                        <h3 className="text-sm sm:text-base font-extrabold text-slate-900 leading-snug mt-0.5">
                                            {current.title}
                                        </h3>
                                    </div>
                                    <ul className="space-y-1.5">
                                        {current.highlights.map((hl) => (
                                            <li key={hl} className="flex items-start gap-1.5 text-xs text-slate-600 leading-snug">
                                                <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                                                <span>{hl}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            {/* Tech Spec Strip */}
                            <div className="grid grid-cols-2 gap-2.5 pt-3.5 border-t border-slate-100 text-xs">
                                <div className="rounded-xl bg-slate-50 border border-slate-200/80 px-3 py-2 flex items-center gap-2">
                                    <Layers className="w-4 h-4 text-primary shrink-0" />
                                    <div className="min-w-0">
                                        <div className="text-[10px] text-slate-500">Tech Stack</div>
                                        <div className="font-bold text-slate-800 truncate">{current.stack}</div>
                                    </div>
                                </div>
                                <div className="rounded-xl bg-slate-50 border border-slate-200/80 px-3 py-2 flex items-center gap-2">
                                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                                    <div className="min-w-0">
                                        <div className="text-[10px] text-slate-500">{isEn ? 'Timeline' : 'Thời gian triển khai'}</div>
                                        <div className="font-bold text-slate-800 truncate">{current.deployTime}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
