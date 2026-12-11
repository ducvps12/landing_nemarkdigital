'use client'

import React, { useMemo, useState } from 'react'
import { useLocale } from 'next-intl'
import toast from 'react-hot-toast'
import { Calculator, CheckCircle2, Clock, Loader2, MessageCircle, Send, Sparkles } from 'lucide-react'
import { useSiteSettings } from '@/components/common/providers/SiteSettingsProvider'

interface ProjectTypeOption {
    id: string
    label: string
    desc: string
    baseMin: number
    baseMax: number
    baseDays: number
}

interface FeatureOption {
    id: string
    label: string
    addMin: number
    addMax: number
    addDays: number
}

const PROJECT_TYPES_VI: ProjectTypeOption[] = [
    {
        id: 'landing',
        label: 'Landing Page Chuyển Đổi',
        desc: 'Tối ưu chạy Ads, giới thiệu sản phẩm / chiến dịch',
        baseMin: 2_500_000,
        baseMax: 4_500_000,
        baseDays: 4,
    },
    {
        id: 'corporate',
        label: 'Website Doanh Nghiệp',
        desc: 'Đa trang, hồ sơ năng lực, tin tức chuẩn SEO',
        baseMin: 3_900_000,
        baseMax: 7_500_000,
        baseDays: 7,
    },
    {
        id: 'ecommerce',
        label: 'Thương Mại Điện Tử / Shop Auto',
        desc: 'Giỏ hàng, đơn hàng, nạp rút VietQR / MoMo',
        baseMin: 6_500_000,
        baseMax: 12_000_000,
        baseDays: 12,
    },
    {
        id: 'webapp',
        label: 'Web App / Hệ Thống CRM Riêng',
        desc: 'Next.js, phân quyền, API tích hợp, dashboard riêng',
        baseMin: 9_900_000,
        baseMax: 22_000_000,
        baseDays: 18,
    },
]

const PROJECT_TYPES_EN: ProjectTypeOption[] = [
    {
        id: 'landing',
        label: 'High-Converting Landing Page',
        desc: 'Tuned for paid ads, SaaS launches & rapid product sprints',
        baseMin: 2_500_000,
        baseMax: 4_500_000,
        baseDays: 4,
    },
    {
        id: 'corporate',
        label: 'Multi-Page Corporate Website',
        desc: 'SEO hub, brand profile, blog CMS & bilingual routing',
        baseMin: 3_900_000,
        baseMax: 7_500_000,
        baseDays: 7,
    },
    {
        id: 'ecommerce',
        label: 'E-Commerce / Automated Storefront',
        desc: 'Cart, global PayPal / Crypto / Bank webhooks & orders',
        baseMin: 6_500_000,
        baseMax: 12_000_000,
        baseDays: 12,
    },
    {
        id: 'webapp',
        label: 'Custom Web App / CRM Portal',
        desc: 'Next.js SSR, RBAC permissions, REST APIs & admin analytics',
        baseMin: 9_900_000,
        baseMax: 22_000_000,
        baseDays: 18,
    },
]

const FEATURES_VI: FeatureOption[] = [
    { id: 'figma', label: 'Thiết kế UI/UX độc quyền Figma', addMin: 1_500_000, addMax: 3_000_000, addDays: 3 },
    { id: 'seo', label: 'Chuẩn SEO kỹ thuật & PageSpeed 95+', addMin: 800_000, addMax: 1_500_000, addDays: 2 },
    { id: 'payment', label: 'Thanh toán Online / VietQR Auto', addMin: 1_200_000, addMax: 2_500_000, addDays: 3 },
    { id: 'i18n', label: 'Đa ngôn ngữ Việt / Anh (i18n)', addMin: 1_000_000, addMax: 2_000_000, addDays: 2 },
    { id: 'bot', label: 'Bot Telegram / AI Chatbot CSKH', addMin: 1_200_000, addMax: 2_800_000, addDays: 3 },
    { id: 'admin', label: 'Admin Panel quản trị toàn diện', addMin: 1_500_000, addMax: 3_000_000, addDays: 4 },
]

const FEATURES_EN: FeatureOption[] = [
    { id: 'figma', label: 'Bespoke Figma UX/UI Design System', addMin: 1_500_000, addMax: 3_000_000, addDays: 3 },
    { id: 'seo', label: 'Technical SEO & 95+ Core Web Vitals', addMin: 800_000, addMax: 1_500_000, addDays: 2 },
    { id: 'payment', label: 'Stripe / PayPal / USDT / Bank API', addMin: 1_200_000, addMax: 2_500_000, addDays: 3 },
    { id: 'i18n', label: 'Bilingual EN / VI Localization (hreflang)', addMin: 1_000_000, addMax: 2_000_000, addDays: 2 },
    { id: 'bot', label: 'Telegram Alerts / AI Lead Chatbot', addMin: 1_200_000, addMax: 2_800_000, addDays: 3 },
    { id: 'admin', label: 'Full-Stack Admin Dashboard CMS', addMin: 1_500_000, addMax: 3_000_000, addDays: 4 },
]

export default function QuickQuoteWidget() {
    const locale = useLocale()
    const isEn = locale === 'en'
    const { settings } = useSiteSettings()
    const rate = settings.vndExchangeRate > 0 ? settings.vndExchangeRate : 25400
    const cleanZalo = (settings.zaloPhone || '0566229321').replace(/[^0-9]/g, '')
    const teleClean = (settings.telegramBotUsername || '@cloudfy07').replace(/^@/, '').trim()

    const projectTypes = isEn ? PROJECT_TYPES_EN : PROJECT_TYPES_VI
    const features = isEn ? FEATURES_EN : FEATURES_VI

    const formatCost = (amount: number) =>
        isEn
            ? `$${Math.max(5, Math.round(amount / rate)).toLocaleString('en-US')}`
            : `${new Intl.NumberFormat('vi-VN').format(amount)} ₫`

    const [selectedTypeId, setSelectedTypeId] = useState<string>('corporate')
    const [selectedFeatures, setSelectedFeatures] = useState<string[]>(['seo', 'admin'])
    const [fullname, setFullname] = useState('')
    const [phone, setPhone] = useState('')
    const [email, setEmail] = useState('')
    const [submitting, setSubmitting] = useState(false)
    const [submitted, setSubmitted] = useState(false)

    const toggleFeature = (id: string) => {
        setSelectedFeatures((prev) =>
            prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
        )
    }

    const estimate = useMemo(() => {
        const type = projectTypes.find((t) => t.id === selectedTypeId) || projectTypes[1]
        const chosen = features.filter((f) => selectedFeatures.includes(f.id))
        const minCost = type.baseMin + chosen.reduce((acc, f) => acc + f.addMin, 0)
        const maxCost = type.baseMax + chosen.reduce((acc, f) => acc + f.addMax, 0)
        const days = type.baseDays + chosen.reduce((acc, f) => acc + f.addDays, 0)
        return {
            type,
            chosen,
            minCost,
            maxCost,
            days,
        }
    }, [selectedTypeId, selectedFeatures, projectTypes, features])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!fullname.trim() || fullname.trim().length < 2) {
            toast.error(isEn ? 'Please enter your full name' : 'Vui lòng nhập họ tên của bạn')
            return
        }
        const cleanedPhone = phone.replace(/[\s+().-]/g, '').trim()
        if (!/^[0-9]{8,15}$/.test(cleanedPhone)) {
            toast.error(
                isEn
                    ? 'Please enter a valid WhatsApp / Phone number (8-15 digits)'
                    : 'Vui lòng nhập số điện thoại hợp lệ (8-15 chữ số)'
            )
            return
        }

        setSubmitting(true)
        try {
            const featureNames = estimate.chosen.map((f) => f.label).join(', ') || (isEn ? 'Standard Bundle' : 'Gói tiêu chuẩn')
            const res = await fetch('/api/customer-info', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: fullname.trim(),
                    phone: cleanedPhone,
                    email: email.trim() || undefined,
                    service: `[${isEn ? 'Quote' : 'Dự toán'}] ${estimate.type.label}`.slice(0, 240),
                    message: `Nhu cầu dự toán: ${estimate.type.label}\nTính năng: ${featureNames}\nƯớc tính chi phí: ${formatCost(estimate.minCost)} - ${formatCost(estimate.maxCost)}\nThời gian dự kiến: ~${estimate.days} ngày`,
                    sourcePage: 'QuickQuoteWidget',
                }),
            })
            const data = await res.json()
            if (!res.ok) {
                throw new Error(data.error || (isEn ? 'Submission failed' : 'Gửi yêu cầu thất bại'))
            }
            setSubmitted(true)
            toast.success(
                isEn
                    ? 'Estimate sent! An engineer will contact you within 15 minutes.'
                    : 'Đã gửi cấu hình dự toán! Chuyên viên Nemark sẽ liên hệ trong 15 phút.'
            )
        } catch (err) {
            toast.error(err instanceof Error ? err.message : isEn ? 'Something went wrong' : 'Có lỗi xảy ra, vui lòng thử lại')
        } finally {
            setSubmitting(false)
        }
    }

    const templateQuickUsd = `$${Math.max(10, Math.round(1_500_000 / rate))}+`

    return (
        <section id="quick-quote" className="w-full py-12 md:py-16 bg-gradient-to-b from-slate-50 to-white">
            <div className="max-w-6xl mx-auto px-4 md:px-6">
                <div className="text-center max-w-2xl mx-auto mb-8 md:mb-10">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold mb-3">
                        <Calculator className="w-3.5 h-3.5" />
                        {isEn ? 'INSTANT SCOPE & COST CALCULATOR' : 'CÔNG CỤ DỰ TOÁN CHI PHÍ NHANH'}
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                        {isEn ? 'Estimate Your Project Budget & Timeline' : 'Ước Tính Ngân Sách & Thời Gian Triển Khai'}
                    </h2>
                    <p className="text-sm text-slate-600 mt-2">
                        {isEn ? (
                            <>
                                Select your platform architecture and modules for a transparent ballpark quote in 30 seconds. Quick template launches start at{' '}
                                <strong className="text-blue-600">{templateQuickUsd}</strong>.
                            </>
                        ) : (
                            <>
                                Chọn loại website và tính năng bạn cần — nhận báo giá tham khảo minh bạch chỉ trong 30 giây. Gói triển khai nhanh theo mẫu từ{' '}
                                <strong className="text-blue-600">{settings.pricingQuickStart}</strong>.
                            </>
                        )}
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white rounded-3xl border border-slate-200 shadow-xl p-5 sm:p-8">
                    <div className="lg:col-span-7 space-y-6">
                        <div>
                            <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wide mb-3">
                                {isEn ? '1. Choose Platform Architecture' : '1. Chọn loại hệ thống website'}
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {projectTypes.map((type) => {
                                    const active = type.id === selectedTypeId
                                    return (
                                        <button
                                            key={type.id}
                                            type="button"
                                            onClick={() => setSelectedTypeId(type.id)}
                                            className={`text-left p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                                                active
                                                    ? 'border-blue-600 bg-blue-50/70 shadow-sm'
                                                    : 'border-slate-200 hover:border-blue-300 bg-white'
                                            }`}
                                        >
                                            <div className="font-bold text-sm text-slate-900">{type.label}</div>
                                            <div className="text-xs text-slate-500 mt-1">{type.desc}</div>
                                            <div className="text-xs font-bold text-blue-600 mt-2">
                                                {isEn ? `From ${formatCost(type.baseMin)}` : `Từ ${formatCost(type.baseMin)}`}
                                            </div>
                                        </button>
                                    )
                                })}
                            </div>
                        </div>

                        <div>
                            <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wide mb-3">
                                {isEn ? '2. Add Advanced Modules' : '2. Chọn module & tính năng nâng cao'}
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                {features.map((feat) => {
                                    const checked = selectedFeatures.includes(feat.id)
                                    return (
                                        <button
                                            key={feat.id}
                                            type="button"
                                            onClick={() => toggleFeature(feat.id)}
                                            className={`flex items-start gap-2.5 p-3 rounded-xl border text-left transition-all cursor-pointer ${
                                                checked
                                                    ? 'border-emerald-500 bg-emerald-50/70 text-slate-900'
                                                    : 'border-slate-200 hover:border-slate-300 text-slate-700'
                                            }`}
                                        >
                                            <CheckCircle2
                                                className={`w-4 h-4 shrink-0 mt-0.5 ${
                                                    checked ? 'text-emerald-600' : 'text-slate-300'
                                                }`}
                                            />
                                            <div className="text-xs font-semibold leading-snug">{feat.label}</div>
                                        </button>
                                    )
                                })}
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-5 bg-slate-900 text-white rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
                        <div>
                            <div className="flex items-center justify-between text-xs text-slate-300 mb-2">
                                <span className="uppercase font-bold tracking-wider">
                                    {isEn ? 'Estimated Range' : 'Dự toán tạm tính'}
                                </span>
                                <span className="inline-flex items-center gap-1 text-amber-300 font-semibold">
                                    <Sparkles className="w-3.5 h-3.5" />
                                    {isEn ? '100% Deposit Credited' : 'Hoàn 100% cọc khi ký'}
                                </span>
                            </div>

                            <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400">
                                {formatCost(estimate.minCost)} - {formatCost(estimate.maxCost)}
                            </div>

                            <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-slate-300 pb-4 border-b border-white/10">
                                <span className="inline-flex items-center gap-1.5">
                                    <Clock className="w-4 h-4 text-blue-400" />
                                    {isEn ? 'Timeline:' : 'Thời gian:'}{' '}
                                    <strong className="text-white">
                                        {isEn ? `~${estimate.days} days` : `~${estimate.days} ngày`}
                                    </strong>
                                </span>
                                <span>
                                    {isEn ? 'Booking deposit:' : 'Cọc giữ ưu đãi:'}{' '}
                                    <strong className="text-white">{formatCost(settings.depositAmount)}</strong>
                                </span>
                            </div>
                        </div>

                        {submitted ? (
                            <div className="py-6 text-center space-y-3">
                                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                                <h4 className="text-lg font-bold text-white">
                                    {isEn ? 'Estimate Configuration Received!' : 'Đã ghi nhận cấu hình dự toán!'}
                                </h4>
                                <p className="text-xs text-slate-300">
                                    {isEn
                                        ? `Our solution architects have received your scope and will send a detailed proposal via Telegram @${teleClean} or Email shortly.`
                                        : 'Kỹ sư giải pháp của Nemark đã nhận được thông tin qua hệ thống và sẽ gửi báo giá chi tiết qua Zalo trong ít phút.'}
                                </p>
                                <div className="pt-2 flex flex-col gap-2">
                                    {isEn ? (
                                        <a
                                            href={`https://t.me/${teleClean}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="w-full py-2.5 rounded-xl bg-[#0088cc] hover:bg-[#0077b3] text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition"
                                        >
                                            <Send className="w-4 h-4" /> Chat Telegram @{teleClean}
                                        </a>
                                    ) : (
                                        <a
                                            href={`https://zalo.me/${cleanZalo}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition"
                                        >
                                            <MessageCircle className="w-4 h-4" /> Chat Zalo nhận Demo ngay
                                        </a>
                                    )}
                                    <button
                                        type="button"
                                        onClick={() => setSubmitted(false)}
                                        className="text-xs text-slate-400 hover:text-white underline cursor-pointer"
                                    >
                                        {isEn ? 'Recalculate different scope' : 'Tính lại cấu hình khác'}
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-3 mt-4">
                                <p className="text-xs font-semibold text-slate-200">
                                    {isEn
                                        ? 'Receive a technical proposal & itemized quote for this configuration:'
                                        : 'Nhận bản đề xuất kỹ thuật & báo giá chi tiết cho cấu hình này:'}
                                </p>
                                <input
                                    type="text"
                                    required
                                    value={fullname}
                                    onChange={(e) => setFullname(e.target.value)}
                                    placeholder={isEn ? 'Your Full Name *' : 'Họ và tên *'}
                                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/15 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
                                />
                                <input
                                    type="tel"
                                    required
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    placeholder={isEn ? 'WhatsApp / Phone (8–15 digits) *' : 'Số điện thoại / Zalo *'}
                                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/15 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
                                />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder={isEn ? 'Work Email (for PDF quote, optional)' : 'Email nhận file báo giá (không bắt buộc)'}
                                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/15 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
                                />
                                <button
                                    type="submit"
                                    disabled={submitting}
                                    className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-500 to-emerald-500 hover:from-blue-600 hover:to-emerald-600 disabled:opacity-60 text-white font-bold text-sm shadow-lg flex items-center justify-center gap-2 transition cursor-pointer"
                                >
                                    {submitting ? (
                                        <>
                                            <Loader2 className="w-4 h-4 animate-spin" />
                                            <span>{isEn ? 'Sending configuration...' : 'Đang gửi cấu hình...'}</span>
                                        </>
                                    ) : (
                                        <>
                                            <Send className="w-4 h-4" />
                                            <span>{isEn ? 'GET ITEMIZED PROPOSAL' : 'NHẬN BÁO GIÁ CHI TIẾT'}</span>
                                        </>
                                    )}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </section>
    )
}
