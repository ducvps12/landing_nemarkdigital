'use client'

import { useEffect, useState } from 'react'
import { useLocale } from 'next-intl'
import { X, Sparkles, Gift, ArrowRight, CheckCircle2, CreditCard } from 'lucide-react'
import { useSiteSettings } from '@/components/common/providers/SiteSettingsProvider'

interface TetPromoPopupProps {
    onOpenConsult: () => void
    onOpenDeposit: () => void
}

const STORAGE_KEY = 'nemark_tet_2027_promo_dismissed'

export default function TetPromoPopup({ onOpenConsult, onOpenDeposit }: TetPromoPopupProps) {
    const { settings } = useSiteSettings()
    const locale = useLocale()
    const isEn = locale === 'en'
    const [visible, setVisible] = useState(false)

    useEffect(() => {
        if (!settings.promoBannerEnabled) return
        if (typeof window !== 'undefined' && window.self !== window.top) return
        try {
            if (sessionStorage.getItem(STORAGE_KEY) === '1') return
        } catch {
            // ignore storage errors
        }

        const timer = setTimeout(() => {
            setVisible(true)
        }, 1800)

        return () => clearTimeout(timer)
    }, [settings.promoBannerEnabled])

    const dismiss = () => {
        setVisible(false)
        try {
            sessionStorage.setItem(STORAGE_KEY, '1')
        } catch {
            // ignore
        }
    }

    if (!visible) return null

    const depositK = Math.round((settings.depositAmount || 100000) / 1000)
    const rate = settings.vndExchangeRate > 0 ? settings.vndExchangeRate : 25400
    const depositUsd = Math.max(1, Math.round((settings.depositAmount || 100000) / rate))
    const benefits = isEn
        ? [
              'Free .COM/.NET Domain + 1-Year NVMe Hosting',
              'Built-in PayPal, USDT & VietQR Instant Check',
              'SEO-Ready Architecture & Sub-Second Mobile Speed',
              `100% Refundable $${depositUsd} Deposit Before Kickoff`,
          ]
        : [
              'Tặng Tên miền .COM/.NET + Hosting NVMe 1 năm',
              'Tích hợp sẵn VietQR Tự Động & Báo đơn Telegram',
              'Thiết kế chuẩn SEO Google, tốc độ tải siêu nhanh',
              `Hoàn 100% cọc ${depositK}k nếu chưa chốt làm`,
          ]

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/65 backdrop-blur-sm animate-in fade-in"
            role="dialog"
            aria-modal="true"
            aria-labelledby="tet-promo-title"
        >
            <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-amber-300/60 max-h-[92vh] overflow-y-auto">
                <button
                    type="button"
                    onClick={dismiss}
                    aria-label={isEn ? 'Close Tết Promo' : 'Đóng thông báo ưu đãi Tết'}
                    className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-slate-950/60 hover:bg-slate-950/85 text-white flex items-center justify-center backdrop-blur-md transition cursor-pointer"
                >
                    <X className="w-5 h-5" />
                </button>

                <div className="relative w-full aspect-[16/7] bg-gradient-to-r from-red-900 via-rose-800 to-slate-900 overflow-hidden">
                    <img
                        src="/banner/tet-promo-2027.png"
                        alt={isEn ? 'Tết 2027 Tech Promo - Nemark Digital Solutions' : 'Ưu đãi Khai Xuân Tết 2027 - Nemark Digital Solutions'}
                        className="w-full h-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent" />
                    <div className="absolute bottom-3 left-4 right-14 sm:bottom-4 sm:left-6">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-amber-300 to-yellow-400 text-slate-950 text-[11px] font-extrabold uppercase tracking-wider shadow-md">
                            <Gift className="w-3.5 h-3.5" />
                            {isEn ? 'Lunar New Year 2027 Special' : 'Lì Xì Khai Xuân • Đón Tết 2027'}
                        </span>
                    </div>
                </div>

                <div className="p-5 sm:p-7 space-y-4">
                    <div>
                        <h2 id="tet-promo-title" className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug">
                            {isEn
                                ? 'Spring Launch Offer — Scale Revenue With Custom Web & Systems'
                                : 'Ưu Đãi Tết Bứt Phá Doanh Thu Với Website & Hệ Thống Riêng'}
                        </h2>
                        <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                            {isEn ? (
                                <>
                                    Book early before year-end peak season and claim exclusive launch bonuses from{' '}
                                    <strong className="text-slate-900">{settings.companyName}</strong>.
                                </>
                            ) : (
                                <>
                                    Đặt lịch triển khai sớm đón mùa mua sắm cuối năm — nhận ngay trọn bộ quà tặng công nghệ độc quyền từ{' '}
                                    <strong className="text-slate-900">{settings.companyName}</strong>.
                                </>
                            )}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm">
                        {benefits.map((item) => (
                            <div
                                key={item}
                                className="flex items-start gap-2 rounded-xl bg-amber-50/70 border border-amber-200/80 p-2.5 text-slate-800 font-medium"
                            >
                                <CheckCircle2 className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                                <span>{item}</span>
                            </div>
                        ))}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                        <button
                            type="button"
                            onClick={() => {
                                dismiss()
                                onOpenConsult()
                            }}
                            className="flex-1 py-3 px-5 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-700 hover:to-red-700 text-white font-bold text-sm shadow-lg shadow-rose-600/25 flex items-center justify-center gap-2 transition cursor-pointer"
                        >
                            <Sparkles className="w-4 h-4 text-amber-300" />
                            <span>{isEn ? 'Claim Free Consultation' : 'Nhận Lì Xì Tư Vấn Miễn Phí'}</span>
                            <ArrowRight className="w-4 h-4" />
                        </button>

                        <button
                            type="button"
                            onClick={() => {
                                dismiss()
                                onOpenDeposit()
                            }}
                            className="py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-amber-300 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition cursor-pointer"
                        >
                            <CreditCard className="w-4 h-4" />
                            <span>{isEn ? `Lock Offer ($${depositUsd} Deposit)` : `Cọc ${depositK}k Giữ Suất Tết`}</span>
                        </button>
                    </div>

                    <div className="text-center">
                        <button
                            type="button"
                            onClick={dismiss}
                            className="text-xs text-slate-400 hover:text-slate-600 underline cursor-pointer"
                        >
                            {isEn ? 'Dismiss for this session' : 'Để sau, không hiển thị lại trong phiên này'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
