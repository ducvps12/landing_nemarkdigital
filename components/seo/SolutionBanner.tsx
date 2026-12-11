'use client'

import { useState, useEffect } from 'react'
import { useLocale } from 'next-intl'
import { Settings2, Search, FileText, Share2, CheckCircle2, Gauge } from 'lucide-react'

const PILLARS_VI = [
    {
        id: 'audit',
        step: '01',
        title: 'Audit Kỹ Thuật & Core Web Vitals',
        short: 'Nền tảng tốc độ & Index',
        icon: Settings2,
        summary:
            'Rà soát toàn bộ cấu trúc website: xử lý triệt để lỗi index, redirect 301, canonical, sitemap XML, Schema JSON-LD và tối ưu điểm Core Web Vitals xanh 90+ trên cả Mobile lẫn PC.',
        metrics: [
            { label: 'Core Web Vitals', value: '98 / 100', progress: 98 },
            { label: 'Crawl & Index', value: '100% Clean', progress: 100 },
            { label: 'Schema JSON-LD', value: 'Chuẩn Google', progress: 95 },
        ],
        query: 'công ty thiết kế website uy tín',
        resultTitle: 'Nemark Digital - Thiết Kế Website Chuẩn SEO & Tăng Chuyển Đổi',
        badge: 'Structured Data Verified',
    },
    {
        id: 'intent',
        step: '02',
        title: 'Phân Tích Từ Khóa & Search Intent',
        short: 'Đúng tệp khách mua hàng',
        icon: Search,
        summary:
            'Nghiên cứu hành vi tìm kiếm thực tế theo phễu nhận thức → so sánh → chốt đơn. Phân bổ bộ từ khóa theo mô hình Topic Cluster & Silo giúp nâng sức mạnh toàn miền.',
        metrics: [
            { label: 'Độ phủ bộ từ khóa', value: '500+ Keywords', progress: 94 },
            { label: 'Nhóm chuyển đổi cao', value: '68% Commercial', progress: 88 },
            { label: 'Cấu trúc Silo', value: 'Chuẩn SEO', progress: 96 },
        ],
        query: 'báo giá dịch vụ seo tổng thể',
        resultTitle: 'Bảng Giá SEO Tổng Thể Nemark - Cam Kết KPI Từ Khóa & Traffic',
        badge: 'Top #1 Commercial Intent',
    },
    {
        id: 'content',
        step: '03',
        title: 'Content E-E-A-T & AI Overview (GEO)',
        short: 'Chinh phục Google AI Search',
        icon: FileText,
        summary:
            'Sản xuất nội dung chuyên sâu chuẩn E-E-A-T giàu dẫn chứng thực tế, cấu trúc hỏi–đáp rõ ràng giúp bài viết vừa giữ Top 1–3 vừa dễ xuất hiện trong Google AI Overviews.',
        metrics: [
            { label: 'Chất lượng E-E-A-T', value: '95% Unique', progress: 95 },
            { label: 'Trích dẫn AI Overview', value: '+240% Cited', progress: 91 },
            { label: 'Thời gian đọc trang', value: '3p 45s / phiên', progress: 89 },
        ],
        query: 'tối ưu website xuất hiện ai overview',
        resultTitle: 'Chiến lược GEO & Content E-E-A-T đưa thương hiệu lên AI Overview',
        badge: 'Cited in AI Overview',
    },
    {
        id: 'entity',
        step: '04',
        title: 'Entity Thương Hiệu & Backlink Báo Chí',
        short: 'Bền vững qua mọi Update',
        icon: Share2,
        summary:
            'Xác thực thực thể doanh nghiệp (Entity) đồng bộ đa nền tảng Social, Google Business Profile kết hợp Guest Post & PR báo chí uy tín nâng cao độ tin cậy tự nhiên.',
        metrics: [
            { label: 'Độ phủ Social Entity', value: '100+ Signals', progress: 97 },
            { label: 'Backlink Báo / Guest Post', value: 'DR 50+ Clean', progress: 92 },
            { label: 'Chống biến động Core', value: 'White-Hat 100%', progress: 100 },
        ],
        query: 'nemark digital agency uy tín',
        resultTitle: 'Nemark Digital Solutions | Hồ sơ Entity & Đối tác chuyển đổi số',
        badge: 'Knowledge Panel Active',
    },
]

const PILLARS_EN = [
    {
        id: 'audit',
        step: '01',
        title: 'Technical Audit & Core Web Vitals',
        short: 'Crawl Health & Speed Base',
        icon: Settings2,
        summary:
            'End-to-end architecture audit resolving crawl waste, index bloat, canonicals, bilingual hreflang, XML sitemaps, and JSON-LD schema alongside 90+ green Core Web Vitals scores.',
        metrics: [
            { label: 'Core Web Vitals', value: '98 / 100', progress: 98 },
            { label: 'Crawl & Indexing', value: '100% Clean', progress: 100 },
            { label: 'Schema JSON-LD', value: 'Validated', progress: 95 },
        ],
        query: 'next.js technical seo agency',
        resultTitle: 'Nemark Digital - High-Speed SEO Architecture & Conversion Design',
        badge: 'Structured Data Verified',
    },
    {
        id: 'intent',
        step: '02',
        title: 'Keyword Matrix & Search Intent',
        short: 'Revenue-Focused Targeting',
        icon: Search,
        summary:
            'Full-funnel demand mapping from discovery to commercial comparison and checkout. Structured into strict Silo & Topic Clusters so every page passes internal equity.',
        metrics: [
            { label: 'Keyword Universe', value: '500+ Queries', progress: 94 },
            { label: 'Buyer Intent Mix', value: '68% Commercial', progress: 88 },
            { label: 'Silo Internal Links', value: 'Zero Cannibalization', progress: 96 },
        ],
        query: 'global enterprise seo agency pricing',
        resultTitle: 'Nemark Enterprise SEO Plans - Guaranteed Organic Pipeline KPIs',
        badge: 'Top #1 Commercial Intent',
    },
    {
        id: 'content',
        step: '03',
        title: 'E-E-A-T Content & AI Overview (GEO)',
        short: 'Win Google AI Answers',
        icon: FileText,
        summary:
            'Authoritative domain content backed by primary data, structured entities, and concise Q&A blocks crafted to rank #1 and earn brand citations in Google AI Overviews.',
        metrics: [
            { label: 'Original E-E-A-T', value: '95% Unique', progress: 95 },
            { label: 'AI Overview Citations', value: '+240% Lift', progress: 91 },
            { label: 'Avg. Engagement Time', value: '3m 45s / visit', progress: 89 },
        ],
        query: 'optimize website for google ai overview',
        resultTitle: 'Generative Engine Optimization (GEO) & E-E-A-T Framework',
        badge: 'Cited in AI Overview',
    },
    {
        id: 'entity',
        step: '04',
        title: 'Brand Entity & High-DR Digital PR',
        short: 'Core-Update Resilience',
        icon: Share2,
        summary:
            'Synchronized Knowledge Graph signals across social profiles, directories, and high-authority DR 50+ editorial placements without toxic spam networks.',
        metrics: [
            { label: 'Brand Entity Signals', value: '100+ Profiles', progress: 97 },
            { label: 'Editorial Backlinks', value: 'DR 50+ Clean', progress: 92 },
            { label: 'Update Safety', value: '100% White-Hat', progress: 100 },
        ],
        query: 'nemark digital solutions global agency',
        resultTitle: 'Nemark Digital Solutions | Verified Entity & Engineering Partner',
        badge: 'Knowledge Panel Active',
    },
]

export default function SolutionBanner() {
    const locale = useLocale()
    const isEn = locale === 'en'
    const pillars = isEn ? PILLARS_EN : PILLARS_VI

    const [activeIndex, setActiveIndex] = useState(0)
    const [isPaused, setIsPaused] = useState(false)

    useEffect(() => {
        if (isPaused) return
        const timer = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % pillars.length)
        }, 4500)
        return () => clearInterval(timer)
    }, [isPaused, pillars.length])

    const active = pillars[activeIndex % pillars.length]

    return (
        <section className="py-20 bg-gradient-to-b from-slate-50 via-blue-50/50 to-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Clean Corporate Heading matching Nemark Agency style */}
                <div className="text-center max-w-3xl mx-auto mb-12" data-aos="fade-up">
                    <span className="inline-block px-3.5 py-1 rounded-full bg-blue-100/80 border border-blue-200 text-[#1C4D8D] text-xs font-bold uppercase tracking-wider mb-3">
                        {isEn ? 'Built to Dominate Industry Rankings' : 'Giúp website của bạn ON TOP đầu ngành'}
                    </span>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 mb-3 leading-tight">
                        {isEn ? 'Our 4-Pillar Organic Growth Engine' : 'Hệ thống 4 Trụ Cột SEO Tăng Trưởng Toàn Diện'}
                    </h2>
                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                        {isEn
                            ? 'From technical crawl engineering and search intent mapping to E-E-A-T authority content and Google AI Overview visibility.'
                            : 'Từ phân tích thị trường, nghiên cứu hành vi tìm kiếm cho đến tối ưu kỹ thuật, sản xuất nội dung chuẩn E-E-A-T và phủ sóng AI Overview.'}
                    </p>
                </div>

                {/* Corporate Split White Panel */}
                <div
                    className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                    data-aos="fade-up"
                    data-aos-delay="100"
                >
                    {/* Left Pillar Tabs */}
                    <div className="lg:col-span-5 flex flex-col gap-3">
                        {pillars.map((pillar, idx) => {
                            const Icon = pillar.icon
                            const isActive = idx === activeIndex
                            return (
                                <button
                                    key={pillar.id}
                                    type="button"
                                    onClick={() => setActiveIndex(idx)}
                                    className={`text-left rounded-2xl p-4 sm:p-5 border transition-all duration-300 flex items-start gap-4 ${
                                        isActive
                                            ? 'bg-[#0F2854] text-white border-[#0F2854] shadow-xl shadow-blue-900/15'
                                            : 'bg-white text-slate-900 border-slate-200 hover:border-primary/50 hover:shadow-md'
                                    }`}
                                >
                                    <div
                                        className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                                            isActive
                                                ? 'bg-primary text-white'
                                                : 'bg-blue-50 text-[#1C4D8D]'
                                        }`}
                                    >
                                        <Icon className="w-5 h-5" />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <div className="flex items-center gap-2 mb-0.5">
                                            <span
                                                className={`text-[11px] font-extrabold uppercase tracking-wider ${
                                                    isActive ? 'text-amber-300' : 'text-primary-dark'
                                                }`}
                                            >
                                                {isEn ? `Pillar ${pillar.step}` : `Trụ cột ${pillar.step}`}
                                            </span>
                                            <span className={`text-[11px] ${isActive ? 'text-sky-200' : 'text-slate-500'}`}>
                                                • {pillar.short}
                                            </span>
                                        </div>
                                        <h3 className={`text-sm sm:text-base font-bold ${isActive ? 'text-white' : 'text-slate-900'}`}>
                                            {pillar.title}
                                        </h3>
                                    </div>
                                </button>
                            )
                        })}
                    </div>

                    {/* Right Clean White Showcase Card */}
                    <div className="lg:col-span-7">
                        <div className="h-full rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-xl flex flex-col justify-between">
                            <div>
                                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-slate-100">
                                    <div className="flex items-center gap-2.5">
                                        <span className="px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#1C4D8D] text-xs font-extrabold">
                                            {isEn ? `Pillar ${active.step}` : `Trụ cột ${active.step}`}
                                        </span>
                                        <span className="text-base sm:text-lg font-extrabold text-slate-900">
                                            {active.title}
                                        </span>
                                    </div>
                                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                                        <Gauge className="w-4 h-4" /> {isEn ? 'Verified Impact' : 'Hiệu quả thực tế'}
                                    </span>
                                </div>

                                <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
                                    {active.summary}
                                </p>

                                {/* Simulated Google Search Preview Card */}
                                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-5 mb-6">
                                    <div className="flex items-center gap-2 text-xs bg-white rounded-lg px-3.5 py-2.5 border border-slate-200 mb-3 shadow-2xs">
                                        <Search className="w-3.5 h-3.5 text-primary shrink-0" />
                                        <span className="truncate font-semibold text-slate-800">{active.query}</span>
                                        <span className="ml-auto px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-bold text-[11px] shrink-0">
                                            #1 Google
                                        </span>
                                    </div>
                                    <div className="text-[#1C4D8D] font-bold text-sm sm:text-base mb-1.5">
                                        {active.resultTitle}
                                    </div>
                                    <div className="flex flex-wrap items-center gap-2 text-xs text-emerald-700 font-semibold">
                                        <CheckCircle2 className="w-3.5 h-3.5" />
                                        <span>{active.badge}</span>
                                        <span className="text-slate-300">•</span>
                                        <span className="text-slate-500 font-normal">https://nemarkdigital.com</span>
                                    </div>
                                </div>
                            </div>

                            {/* Metric Progress Bars */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                {active.metrics.map((metric) => (
                                    <div
                                        key={metric.label}
                                        className="rounded-xl bg-slate-50 border border-slate-200/80 p-3.5"
                                    >
                                        <div className="text-[11px] text-slate-500 font-medium mb-1">{metric.label}</div>
                                        <div className="text-sm font-extrabold text-[#0F2854] mb-2">{metric.value}</div>
                                        <div className="h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
                                            <div
                                                className="h-full rounded-full bg-gradient-to-r from-[#4988C4] to-[#0F2854] transition-all duration-700"
                                                style={{ width: `${metric.progress}%` }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
