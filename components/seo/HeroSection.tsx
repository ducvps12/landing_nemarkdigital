'use client'

import { useState, useEffect } from 'react'
import { useLocale } from 'next-intl'
import CountUp from 'react-countup'
import { Sparkles, TrendingUp, ArrowRight, Search, CheckCircle2 } from 'lucide-react'

interface HeroSectionProps {
    onOpenContactModal: () => void
}

const SAMPLE_KEYWORDS_VI = [
    {
        keyword: 'thiết kế website chuẩn seo',
        fromRank: '#18',
        toRank: '#1',
        trafficGain: '+340%',
        snippet: 'Nemark Digital triển khai kiến trúc Next.js SSR, Schema chuẩn Google & Content E-E-A-T giúp lên Top bền vững.',
    },
    {
        keyword: 'giải pháp chuyển đổi số sme',
        fromRank: '#24',
        toRank: '#1',
        trafficGain: '+285%',
        snippet: 'Hệ sinh thái CRM, ERP và Landing Page tự động hóa tối ưu tỷ lệ chuyển đổi cho doanh nghiệp vừa và nhỏ.',
    },
    {
        keyword: 'dịch vụ seo tổng thể uy tín',
        fromRank: '#14',
        toRank: '#2',
        trafficGain: '+410%',
        snippet: 'Chiến lược SEO White-Hat toàn diện từ Audit Technical, Silo Topic Cluster đến phủ sóng Entity đa kênh.',
    },
]

const SAMPLE_KEYWORDS_EN = [
    {
        keyword: 'next.js technical seo agency',
        fromRank: '#18',
        toRank: '#1',
        trafficGain: '+340%',
        snippet: 'Nemark Digital architects server-rendered Next.js pages, validated JSON-LD schemas & E-E-A-T hubs for durable #1 rankings.',
    },
    {
        keyword: 'b2b saas organic growth strategy',
        fromRank: '#24',
        toRank: '#1',
        trafficGain: '+285%',
        snippet: 'Full-funnel topical clusters and high-intent BOFU landing pages built to convert global search traffic into qualified pipeline.',
    },
    {
        keyword: 'enterprise ai overview optimization',
        fromRank: '#14',
        toRank: '#2',
        trafficGain: '+410%',
        snippet: 'White-hat technical SEO, entity authority & structured Q&A content engineered for Google AI Overview citations.',
    },
]

export default function HeroSection({ onOpenContactModal }: HeroSectionProps) {
    const locale = useLocale()
    const isEn = locale === 'en'
    const sampleKeywords = isEn ? SAMPLE_KEYWORDS_EN : SAMPLE_KEYWORDS_VI

    const [activeIdx, setActiveIdx] = useState(0)

    useEffect(() => {
        const timer = setInterval(() => {
            setActiveIdx((prev) => (prev + 1) % sampleKeywords.length)
        }, 4000)
        return () => clearInterval(timer)
    }, [sampleKeywords.length])

    const current = sampleKeywords[activeIdx % sampleKeywords.length]

    return (
        <section className="relative min-h-[82vh] flex items-center pt-28 pb-16 overflow-hidden bg-[#0F2854]">
            {/* Studio Photo + Corporate Enterprise Navy Scrim */}
            <div className="absolute inset-0 z-0">
                <img
                    src="/seo/hero.png"
                    alt={isEn ? 'Nemark Digital SEO & AI Search Strategy Team' : 'Đội ngũ chuyên gia SEO Nemark'}
                    className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0F2854]/95 via-[#0F2854]/80 to-[#1C4D8D]/55" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
                    {/* Left Content */}
                    <div className="lg:col-span-7 text-left" data-aos="fade-right">
                        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/25 text-sky-100 text-xs font-bold uppercase tracking-wider mb-5 backdrop-blur-sm">
                            <span className="w-2 h-2 rounded-full bg-amber-400" />
                            {isEn ? 'Full-Stack SEO & AI Overview (GEO)' : 'SEO Tổng Thể & AI Overview (GEO)'}
                        </span>

                        <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold text-white leading-[1.15] tracking-tight mb-4">
                            {isEn ? 'Enterprise & Global SEO' : 'Dịch vụ SEO Tổng Thể'}
                            <span className="block text-amber-300 mt-1">NEMARK DIGITAL</span>
                        </h1>

                        <p className="text-lg md:text-xl text-white/95 mb-3 font-medium max-w-xl leading-relaxed">
                            {isEn
                                ? 'Compounding organic revenue and sustainable search rankings built for the AI-driven Google era.'
                                : 'Giải pháp tăng trưởng Traffic tự nhiên bền vững cho doanh nghiệp trong kỷ nguyên tìm kiếm AI.'}
                        </p>

                        <p className="text-sm md:text-base text-slate-200 mb-8 max-w-xl leading-relaxed">
                            {isEn ? (
                                <>
                                    Capture Page-1 visibility built on Google{' '}
                                    <span className="text-white font-semibold">E-E-A-T</span>, earn citations in{' '}
                                    <span className="text-amber-300 font-semibold">AI Overviews</span> &amp; turn organic clicks into qualified leads.
                                </>
                            ) : (
                                <>
                                    Phủ sóng Top Google chuẩn <span className="text-white font-semibold">E-E-A-T</span>, ưu tiên xuất hiện trong{' '}
                                    <span className="text-amber-300 font-semibold">AI Overviews</span> &amp; tối ưu chuyển đổi đơn hàng thực tế.
                                </>
                            )}
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 mb-8">
                            <button
                                onClick={onOpenContactModal}
                                className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary hover:bg-primary-dark text-white rounded-xl font-bold shadow-lg shadow-black/25 hover:scale-[1.02] transition-all duration-300"
                            >
                                <span>{isEn ? 'FREE SEO AUDIT & CONSULTATION' : 'TƯ VẤN SEO MIỄN PHÍ'}</span>
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </button>
                            <button
                                onClick={() => {
                                    const pricingSection = document.getElementById('pricing-section')
                                    if (pricingSection) {
                                        pricingSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
                                    }
                                }}
                                className="px-8 py-4 bg-white hover:bg-slate-100 text-[#0F2854] rounded-xl font-bold shadow-lg transition-all duration-300"
                            >
                                {isEn ? 'View Retainer Plans' : 'Báo giá chi tiết'}
                            </button>
                        </div>

                        <div className="grid grid-cols-3 gap-5 max-w-md pt-4 border-t border-white/20">
                            <div>
                                <div className="text-2xl font-black text-white">
                                    +<CountUp end={320} duration={2.2} />%
                                </div>
                                <div className="text-xs text-sky-200">{isEn ? 'Avg. Traffic Lift' : 'Traffic trung bình'}</div>
                            </div>
                            <div>
                                <div className="text-2xl font-black text-amber-300">
                                    Top <CountUp end={3} duration={1.8} />
                                </div>
                                <div className="text-xs text-sky-200">{isEn ? 'Ranking KPIs' : 'Cam kết từ khóa'}</div>
                            </div>
                            <div>
                                <div className="text-2xl font-black text-white">
                                    <CountUp end={100} duration={2} />%
                                </div>
                                <div className="text-xs text-sky-200">{isEn ? 'White-Hat Ethics' : 'Chuẩn White-Hat'}</div>
                            </div>
                        </div>
                    </div>

                    {/* Right Clean Corporate Light Executive Card */}
                    <div className="lg:col-span-5" data-aos="fade-left" data-aos-delay="120">
                        <div className="rounded-2xl bg-white text-slate-900 border border-white/60 p-5 sm:p-6 shadow-2xl">
                            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
                                <span className="text-xs font-extrabold uppercase tracking-wider text-[#0F2854]">
                                    {isEn ? 'Google & AI Search Growth' : 'Báo cáo tăng trưởng Google & AI'}
                                </span>
                                <span className="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
                                    {current.trafficGain} Clicks
                                </span>
                            </div>

                            {/* Search Bar Preview */}
                            <div className="flex items-center gap-2.5 rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2.5 mb-4">
                                <Search className="w-4 h-4 text-primary shrink-0" />
                                <span className="text-sm text-slate-900 font-semibold truncate flex-1">
                                    {current.keyword}
                                </span>
                                <span className="text-xs font-extrabold text-primary-dark bg-blue-50 px-2 py-0.5 rounded-md shrink-0">
                                    {current.fromRank} → {current.toRank}
                                </span>
                            </div>

                            {/* AI Overview Result Preview */}
                            <div className="rounded-xl bg-blue-50/70 border border-blue-200/80 p-4 mb-4">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1C4D8D]">
                                        <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                                        Google AI Overview
                                    </span>
                                    <span className="text-xs text-emerald-700 font-bold flex items-center gap-1">
                                        <CheckCircle2 className="w-3.5 h-3.5" /> {isEn ? 'Cited Source' : 'Trích dẫn nguồn'}
                                    </span>
                                </div>
                                <p className="text-xs text-slate-700 leading-relaxed mb-2">
                                    {current.snippet}
                                </p>
                                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-white border border-blue-100 text-[11px] text-[#0F2854] font-bold">
                                    nemarkdigital.com
                                </div>
                            </div>

                            {/* Clean Organic SVG Curve */}
                            <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3.5">
                                <div className="flex items-center justify-between text-xs mb-2">
                                    <span className="text-slate-600 font-medium flex items-center gap-1.5">
                                        <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
                                        {isEn ? '6-Month Organic Velocity' : 'Tăng trưởng Organic 6 tháng'}
                                    </span>
                                    <span className="font-bold text-[#0F2854]">Rank {current.toRank} Google</span>
                                </div>
                                <svg viewBox="0 0 320 68" className="w-full h-14 overflow-visible">
                                    <defs>
                                        <linearGradient id="seoCorpCurve" x1="0" y1="0" x2="1" y2="0">
                                            <stop offset="0%" stopColor="#4988C4" />
                                            <stop offset="100%" stopColor="#0F2854" />
                                        </linearGradient>
                                        <linearGradient id="seoCorpFill" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="0%" stopColor="#4988C4" stopOpacity="0.22" />
                                            <stop offset="100%" stopColor="#4988C4" stopOpacity="0" />
                                        </linearGradient>
                                    </defs>
                                    <path
                                        d="M 4 58 C 55 56, 95 46, 145 38 C 195 30, 240 16, 314 8 L 314 66 L 4 66 Z"
                                        fill="url(#seoCorpFill)"
                                    />
                                    <path
                                        d="M 4 58 C 55 56, 95 46, 145 38 C 195 30, 240 16, 314 8"
                                        fill="none"
                                        stroke="url(#seoCorpCurve)"
                                        strokeWidth="3"
                                        strokeLinecap="round"
                                    />
                                    <circle cx="314" cy="8" r="4.5" fill="#1C4D8D" />
                                </svg>
                            </div>

                            <div className="flex items-center justify-center gap-2 mt-4">
                                {sampleKeywords.map((kw, i) => (
                                    <button
                                        key={kw.keyword}
                                        type="button"
                                        aria-label={isEn ? `View keyword ${kw.keyword}` : `Xem từ khóa ${kw.keyword}`}
                                        onClick={() => setActiveIdx(i)}
                                        className={`h-1.5 rounded-full transition-all duration-300 ${
                                            i === activeIdx ? 'w-8 bg-[#1C4D8D]' : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                                        }`}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
