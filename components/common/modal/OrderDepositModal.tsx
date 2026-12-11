'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { useLocale } from 'next-intl'
import {
    X,
    Check,
    Copy,
    Sparkles,
    ShieldCheck,
    ArrowRight,
    CheckCircle,
    MessageCircle,
    ExternalLink,
    Send,
    Wallet,
    CreditCard,
} from 'lucide-react'
import toast from 'react-hot-toast'
import { WebsiteTemplate } from '@/lib/websiteData'
import { useSiteSettings } from '@/components/common/providers/SiteSettingsProvider'

interface OrderDepositModalProps {
    isOpen: boolean
    onClose: () => void
    template?: WebsiteTemplate | null
}

type Step = 'info' | 'payment' | 'success'

export default function OrderDepositModal({
    isOpen,
    onClose,
    template,
}: OrderDepositModalProps) {
    const locale = useLocale()
    const isEn = locale === 'en'
    const prefix = isEn ? '/en' : ''
    const { settings } = useSiteSettings()
    const [step, setStep] = useState<Step>('info')
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        notes: '',
    })
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [memoCode, setMemoCode] = useState('')
    const [copiedField, setCopiedField] = useState<string | null>(null)
    const [isPaid, setIsPaid] = useState(false)
    const [isCheckingPayment, setIsCheckingPayment] = useState(false)
    const [intlMethod, setIntlMethod] = useState<'paypal' | 'usdt' | 'vietqr'>('paypal')
    const checkTimerRef = useRef<NodeJS.Timeout | null>(null)

    const DEPOSIT_AMOUNT = settings.depositAmount || 100000
    const rate = settings.vndExchangeRate > 0 ? settings.vndExchangeRate : 25400
    const depositUsd = Math.max(1, Math.round(DEPOSIT_AMOUNT / rate))
    const cleanZalo = (settings.zaloPhone || '0566229321').replace(/[^0-9]/g, '')
    const teleClean = (settings.telegramBotUsername || '@cloudfy07').replace(/^@/, '').trim()
    const formattedDeposit = DEPOSIT_AMOUNT.toLocaleString('vi-VN')

    useEffect(() => {
        if (isOpen) {
            setStep('info')
            setIsPaid(false)
            setIntlMethod('paypal')
            const randomCode = Math.floor(10000 + Math.random() * 90000)
            setMemoCode(`NEMARK${randomCode}`)
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = 'unset'
            if (checkTimerRef.current) clearInterval(checkTimerRef.current)
        }
        return () => {
            document.body.style.overflow = 'unset'
            if (checkTimerRef.current) clearInterval(checkTimerRef.current)
        }
    }, [isOpen])

    useEffect(() => {
        if (isOpen && step === 'payment' && memoCode && !isPaid) {
            checkTimerRef.current = setInterval(async () => {
                try {
                    const res = await fetch('/api/payment/vietqr/check', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ memo: memoCode, minAmountVnd: Math.floor(DEPOSIT_AMOUNT * 0.9) }),
                    })
                    const data = await res.json()
                    if (data.paid) {
                        setIsPaid(true)
                        setStep('success')
                        toast.success(isEn ? 'Deposit verified successfully!' : 'Đã xác nhận thanh toán cọc thành công!')
                        if (checkTimerRef.current) clearInterval(checkTimerRef.current)
                    }
                } catch (e) {
                    console.error('Check deposit payment error:', e)
                }
            }, 4000)
        } else if (checkTimerRef.current) {
            clearInterval(checkTimerRef.current)
        }
        return () => {
            if (checkTimerRef.current) clearInterval(checkTimerRef.current)
        }
    }, [isOpen, step, memoCode, isPaid, DEPOSIT_AMOUNT, isEn])

    const copyToClipboard = (text: string, field: string) => {
        navigator.clipboard.writeText(text)
        setCopiedField(field)
        toast.success(isEn ? `Copied ${field}!` : `Đã sao chép ${field}!`)
        setTimeout(() => setCopiedField(null), 2500)
    }

    const handleInfoSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!formData.name.trim() || formData.name.trim().length < 2) {
            toast.error(isEn ? 'Please enter a valid full name' : 'Vui lòng nhập họ và tên hợp lệ')
            return
        }
        const cleanedPhone = formData.phone.replace(/[\s+().-]/g, '').trim()
        if (!/^[0-9]{8,15}$/.test(cleanedPhone)) {
            toast.error(
                isEn
                    ? 'Please enter a valid WhatsApp / Phone number (8-15 digits)'
                    : 'Vui lòng nhập số điện thoại / Zalo hợp lệ (8-15 chữ số)'
            )
            return
        }

        setIsSubmitting(true)
        try {
            const serviceSummary = `[ĐẶT CỌC${isEn ? '/INTL' : ''}] ${(template?.title || 'Website Template').slice(0, 140)} (${memoCode})`
            const res = await fetch('/api/customer-info', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: formData.name.trim(),
                    phone: cleanedPhone,
                    email: formData.email.trim(),
                    service: serviceSummary,
                    message: `Mẫu website: ${template?.title || ''} (${template?.slug || ''})\nSố tiền cọc: ${formattedDeposit}đ (~$${depositUsd} USD)\nMã chuyển khoản: ${memoCode}\nGhi chú khách: ${formData.notes || 'Không có'}`,
                    sourcePage: typeof window !== 'undefined' ? window.location.pathname : `${prefix}/mau-website`,
                    isDeposit: true,
                    templateTitle: template?.title || 'Website Template',
                    templateSlug: template?.slug || '',
                    depositCode: memoCode,
                    depositAmount: DEPOSIT_AMOUNT,
                }),
            })

            if (!res.ok) {
                const errJson = await res.json().catch(() => ({}))
                toast.error(errJson.error || (isEn ? 'Please verify your contact fields' : 'Vui lòng kiểm tra lại thông tin đã nhập'))
                return
            }

            setStep('payment')
        } catch (err) {
            console.error('Submit customer info error:', err)
            toast.error(
                isEn
                    ? `Connection error — please message Telegram @${teleClean} directly!`
                    : 'Không thể kết nối máy chủ, vui lòng thử lại hoặc nhắn Zalo!'
            )
        } finally {
            setIsSubmitting(false)
        }
    }

    const handleManualVerify = async () => {
        setIsCheckingPayment(true)
        try {
            const res = await fetch('/api/payment/vietqr/check', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ memo: memoCode, minAmountVnd: Math.floor(DEPOSIT_AMOUNT * 0.9) }),
            })
            const data = await res.json()
            if (data.paid) {
                setIsPaid(true)
                setStep('success')
                toast.success(isEn ? 'Deposit verified successfully!' : 'Đã xác nhận tiền cọc thành công!')
            } else {
                toast.error(
                    isEn
                        ? `Automatic settlement is VietQR-only. For PayPal/USDT, please send receipt to @${teleClean} on Telegram.`
                        : 'Hệ thống chưa nhận được giao dịch. Vui lòng quét mã QR hoặc bấm Xác nhận Zalo bên dưới!'
                )
            }
        } catch {
            toast.error(
                isEn
                    ? `Unable to verify right now — send your transfer proof to Telegram @${teleClean}!`
                    : 'Không thể kiểm tra lúc này. Bạn có thể bấm kết nối Zalo để gửi ảnh bill cọc nhé!'
            )
        } finally {
            setIsCheckingPayment(false)
        }
    }

    const openZaloChat = () => {
        window.open(`https://zalo.me/${cleanZalo}`, '_blank', 'noopener,noreferrer')
    }

    const openTelegramChat = () => {
        window.open(`https://t.me/${teleClean}`, '_blank', 'noopener,noreferrer')
    }

    if (!isOpen) return null

    const transferContent = `COC ${memoCode} ${formData.phone.replace(/\D/g, '')}`
    const bankCode = settings.bankId || 'ACB'
    const accountNo = settings.bankAccountNo || '24488671'
    const accountName = settings.bankAccountName || 'MAI XUAN ANH'
    const qrUrl = `https://img.vietqr.io/image/${bankCode}-${accountNo}-compact2.png?amount=${DEPOSIT_AMOUNT}&addInfo=${encodeURIComponent(transferContent)}&accountName=${encodeURIComponent(accountName)}`

    return (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-200">
            <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity" onClick={onClose} />

            <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh] border border-slate-100 z-10 animate-in zoom-in-95 duration-200">
                <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-blue-900 text-white p-5 sm:p-6 shrink-0 relative">
                    <button
                        onClick={onClose}
                        className="absolute top-5 right-5 p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-full transition-all cursor-pointer"
                        title={isEn ? 'Close' : 'Đóng'}
                    >
                        <X className="w-5 h-5" />
                    </button>

                    <div className="flex items-center gap-2 mb-2">
                        <span className="px-3 py-1 bg-amber-400 text-slate-950 text-xs font-black rounded-full shadow-sm flex items-center gap-1">
                            <Sparkles className="w-3.5 h-3.5 fill-current" />
                            {isEn ? 'RESERVE BUILD & 1-ON-1 DEMO' : 'ĐẶT CỌC GIỮ MẪU & TƯ VẤN 1-1'}
                        </span>
                        <span className="px-2.5 py-0.5 bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-[11px] font-bold rounded-full hidden sm:inline-flex items-center gap-1">
                            <ShieldCheck className="w-3.5 h-3.5" />
                            {isEn ? '100% Refundable Deposit' : 'Hoàn 100% Cọc Khi Chốt'}
                        </span>
                    </div>

                    <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white pr-8">
                        {template?.title || (isEn ? 'SEO-Ready Website Template 2026' : 'Mẫu Website Chuẩn SEO 2026')}
                    </h2>
                    <p className="text-xs sm:text-sm text-blue-100 mt-1 max-w-lg">
                        {isEn ? (
                            <>
                                Refundable reservation deposit <strong className="text-amber-300">${depositUsd} USD</strong> ({formattedDeposit}đ) to lock your template &amp; private demo session. <span className="underline font-bold">100% credited to your contract</span>.
                            </>
                        ) : (
                            <>
                                Phí cọc cam kết <strong className="text-amber-300">{formattedDeposit}đ</strong> để giữ ưu đãi &amp; chuyên viên tư vấn demo riêng. <span className="underline font-bold">Hoàn tiền 100% khi ký hợp đồng</span>.
                            </>
                        )}
                    </p>
                </div>

                <div className="bg-slate-50 border-b border-slate-200 px-4 sm:px-6 py-2.5 flex items-center justify-between text-xs font-bold text-slate-500 shrink-0">
                    <div className={`flex items-center gap-1.5 ${step === 'info' ? 'text-blue-600' : 'text-slate-400'}`}>
                        <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step === 'info' ? 'bg-blue-600 text-white' : 'bg-slate-200'}`}>1</span>
                        <span>{isEn ? 'Details' : 'Thông tin'}</span>
                    </div>
                    <span className="text-slate-300">→</span>
                    <div className={`flex items-center gap-1.5 ${step === 'payment' ? 'text-blue-600' : 'text-slate-400'}`}>
                        <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step === 'payment' ? 'bg-blue-600 text-white' : 'bg-slate-200'}`}>2</span>
                        <span>{isEn ? `Payment ($${depositUsd} USD)` : `Quét QR (${formattedDeposit}đ)`}</span>
                    </div>
                    <span className="text-slate-300">→</span>
                    <div className={`flex items-center gap-1.5 ${step === 'success' ? 'text-emerald-600' : 'text-slate-400'}`}>
                        <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step === 'success' ? 'bg-emerald-600 text-white' : 'bg-slate-200'}`}>3</span>
                        <span>{isEn ? `Telegram @${teleClean}` : 'Kết nối Zalo'}</span>
                    </div>
                </div>

                <div className="p-5 sm:p-6 overflow-y-auto flex-1 text-slate-800">
                    {step === 'info' && (
                        <form onSubmit={handleInfoSubmit} className="space-y-4">
                            {template && (
                                <div className="flex items-center gap-3.5 p-3 bg-blue-50/70 rounded-2xl border border-blue-100">
                                    <div className="w-16 h-12 bg-white rounded-xl overflow-hidden shadow-sm shrink-0 border border-slate-200">
                                        <img
                                            src={template.image.split('?')[0]}
                                            alt={template.title}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <div className="text-xs font-bold text-blue-900 truncate">{template.title}</div>
                                        <div className="text-[11px] text-slate-500 flex items-center gap-2 mt-0.5">
                                            <span>{isEn ? 'Type:' : 'Mẫu:'} <strong className="text-slate-700">{template.categoryLabel}</strong></span>
                                            <span>•</span>
                                            <span>
                                                {isEn ? 'Deposit:' : 'Tiền cọc:'}{' '}
                                                <strong className="text-blue-700 font-bold">
                                                    {isEn ? `$${depositUsd} USD (${formattedDeposit}đ)` : `${formattedDeposit} đ`}
                                                </strong>
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                                    {isEn ? 'Your Full Name' : 'Họ và tên của bạn'} <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    required
                                    placeholder={isEn ? 'e.g. Alex Johnson' : 'Ví dụ: Nguyễn Văn An'}
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-blue-500 focus:bg-white focus:outline-none transition-all"
                                />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                                <div>
                                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                                        {isEn ? 'WhatsApp / Phone Number' : 'Số điện thoại (Có Zalo)'} <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="tel"
                                        required
                                        placeholder={isEn ? '+1 415 555 0192' : '0912 345 678'}
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-blue-500 focus:bg-white focus:outline-none transition-all"
                                    />
                                    <span className="text-[11px] text-slate-500 mt-1 block">
                                        {isEn
                                            ? `Our engineer will also reply fast on Telegram @${teleClean}.`
                                            : 'Chuyên viên Nemark sẽ kết bạn Zalo tư vấn 1-1 ngay.'}
                                    </span>
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                                        {isEn ? 'Email (Recommended for Demo Link)' : 'Email (Không bắt buộc)'}
                                    </label>
                                    <input
                                        type="email"
                                        placeholder="email@example.com"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-blue-500 focus:bg-white focus:outline-none transition-all"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                                    {isEn ? 'Customizations / Telegram @username (Optional)' : 'Yêu cầu chỉnh sửa / Tính năng bổ sung (Nếu có)'}
                                </label>
                                <textarea
                                    rows={2}
                                    placeholder={
                                        isEn
                                            ? 'Share your Telegram @username, brand palette, or requested features...'
                                            : 'Mô tả ngành nghề, tông màu hoặc tính năng bạn muốn thêm...'
                                    }
                                    value={formData.notes}
                                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-blue-500 focus:bg-white focus:outline-none transition-all resize-none"
                                />
                            </div>

                            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3.5 flex items-start gap-3 text-xs text-emerald-900">
                                <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                                <div>
                                    <strong className="font-bold text-emerald-800">
                                        {isEn ? 'Transparent 100% Refund Policy:' : 'Chính Sách Hoàn Cọc & Điều Khoản Minh Bạch:'}
                                    </strong>
                                    <p className="mt-0.5 text-emerald-700 leading-relaxed">
                                        {isEn ? (
                                            <>
                                                Your ${depositUsd} USD reservation deposit is deducted directly from your final contract or refunded 100% if you cancel before onboarding.{' '}
                                                <Link href={`${prefix}/ho-tro/dieu-khoan-su-dung`} className="underline font-bold">
                                                    View Terms
                                                </Link>
                                                .
                                            </>
                                        ) : (
                                            <>
                                                Tiền cọc {formattedDeposit}đ được trừ trực tiếp vào hợp đồng hoặc hoàn trả 100% nếu bạn chưa triển khai.{' '}
                                                <Link href="/ho-tro/dieu-khoan-su-dung" className="underline font-bold">
                                                    Xem Điều khoản sử dụng
                                                </Link>
                                                .
                                            </>
                                        )}
                                    </p>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full py-4 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 hover:from-blue-700 hover:to-indigo-800 text-white font-black text-sm rounded-2xl shadow-xl shadow-blue-600/30 flex items-center justify-center gap-2 transform hover:scale-[1.01] transition-all cursor-pointer disabled:opacity-50"
                            >
                                {isSubmitting ? (
                                    <span>{isEn ? 'Submitting reservation...' : 'Đang ghi nhận đơn giữ mẫu...'}</span>
                                ) : (
                                    <>
                                        <span>
                                            {isEn ? `CONTINUE TO PAYMENT ($${depositUsd} USD)` : `TIẾP TỤC THANH TOÁN CỌC ${formattedDeposit}Đ`}
                                        </span>
                                        <ArrowRight className="w-4 h-4" />
                                    </>
                                )}
                            </button>
                        </form>
                    )}

                    {step === 'payment' && (
                        <div className="space-y-5">
                            {isEn ? (
                                <>
                                    {/* International Payment Method Selector */}
                                    <div className="grid grid-cols-3 gap-2 p-1 bg-slate-100 rounded-xl">
                                        <button
                                            type="button"
                                            onClick={() => setIntlMethod('paypal')}
                                            className={`py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                                                intlMethod === 'paypal' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                                            }`}
                                        >
                                            <CreditCard className="w-3.5 h-3.5" />
                                            <span>PayPal</span>
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setIntlMethod('usdt')}
                                            className={`py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                                                intlMethod === 'usdt' ? 'bg-white text-emerald-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                                            }`}
                                        >
                                            <Wallet className="w-3.5 h-3.5" />
                                            <span>USDT ({settings.binanceNetwork || 'TRC20'})</span>
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setIntlMethod('vietqr')}
                                            className={`py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                                                intlMethod === 'vietqr' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                                            }`}
                                        >
                                            <Sparkles className="w-3.5 h-3.5" />
                                            <span>VN VietQR</span>
                                        </button>
                                    </div>

                                    {intlMethod === 'paypal' && (
                                        <div className="space-y-3 bg-blue-50/70 border border-blue-200 rounded-2xl p-4 text-xs">
                                            <div className="flex items-center justify-between">
                                                <span className="font-bold text-blue-900 text-sm">Send ${depositUsd}.00 USD via PayPal</span>
                                                <span className="px-2.5 py-1 bg-blue-100 text-blue-800 rounded-lg font-mono font-bold">Ref: {memoCode}</span>
                                            </div>
                                            <div className="p-3 bg-white border border-blue-100 rounded-xl flex items-center justify-between gap-2">
                                                <div className="min-w-0">
                                                    <span className="text-slate-500 block text-[11px]">PayPal Receiver Email:</span>
                                                    <strong className="text-blue-700 font-mono font-bold text-sm break-all">
                                                        {settings.paypalReceiverEmail || 'mtienduc@gmail.com'}
                                                    </strong>
                                                </div>
                                                <button
                                                    type="button"
                                                    onClick={() => copyToClipboard(settings.paypalReceiverEmail || 'mtienduc@gmail.com', 'PayPal Email')}
                                                    className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-semibold flex items-center gap-1 cursor-pointer shrink-0"
                                                >
                                                    <Copy className="w-3.5 h-3.5" />
                                                    <span>{copiedField === 'PayPal Email' ? 'Copied' : 'Copy'}</span>
                                                </button>
                                            </div>
                                            <div className="p-3 bg-white border border-blue-100 rounded-xl flex items-center justify-between gap-2">
                                                <div className="min-w-0">
                                                    <span className="text-slate-500 block text-[11px]">Transfer Note / Reference Code:</span>
                                                    <strong className="text-indigo-700 font-mono font-bold text-xs break-all">{memoCode}</strong>
                                                </div>
                                                <button
                                                    type="button"
                                                    onClick={() => copyToClipboard(memoCode, 'Reference Code')}
                                                    className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-semibold flex items-center gap-1 cursor-pointer shrink-0"
                                                >
                                                    <Copy className="w-3.5 h-3.5" />
                                                    <span>{copiedField === 'Reference Code' ? 'Copied' : 'Copy'}</span>
                                                </button>
                                            </div>
                                            <p className="text-slate-600 leading-relaxed">
                                                After transferring, message your screenshot to Telegram{' '}
                                                <a href={`https://t.me/${teleClean}`} target="_blank" rel="noopener noreferrer" className="font-bold text-blue-700 underline">
                                                    @{teleClean}
                                                </a>{' '}
                                                for immediate onboarding.
                                            </p>
                                        </div>
                                    )}

                                    {intlMethod === 'usdt' && (
                                        <div className="space-y-3 bg-emerald-50/70 border border-emerald-200 rounded-2xl p-4 text-xs">
                                            <div className="flex items-center justify-between">
                                                <span className="font-bold text-emerald-900 text-sm">
                                                    Send {depositUsd} USDT ({settings.binanceNetwork || 'TRC20'})
                                                </span>
                                                <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 rounded-lg font-mono font-bold">Ref: {memoCode}</span>
                                            </div>
                                            <div className="p-3 bg-white border border-emerald-100 rounded-xl flex items-center justify-between gap-2">
                                                <div className="min-w-0">
                                                    <span className="text-slate-500 block text-[11px]">USDT Wallet Address ({settings.binanceNetwork || 'TRC20'}):</span>
                                                    <strong className="text-emerald-800 font-mono font-bold text-xs break-all">
                                                        {settings.binanceUsdtAddress || `Contact Telegram @${teleClean} for wallet address`}
                                                    </strong>
                                                </div>
                                                {settings.binanceUsdtAddress && (
                                                    <button
                                                        type="button"
                                                        onClick={() => copyToClipboard(settings.binanceUsdtAddress, 'USDT Address')}
                                                        className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-semibold flex items-center gap-1 cursor-pointer shrink-0"
                                                    >
                                                        <Copy className="w-3.5 h-3.5" />
                                                        <span>{copiedField === 'USDT Address' ? 'Copied' : 'Copy'}</span>
                                                    </button>
                                                )}
                                            </div>
                                            <p className="text-slate-600 leading-relaxed">
                                                Send the TxID to Telegram{' '}
                                                <a href={`https://t.me/${teleClean}`} target="_blank" rel="noopener noreferrer" className="font-bold text-emerald-800 underline">
                                                    @{teleClean}
                                                </a>{' '}
                                                so our engineer unlocks your live build session right away.
                                            </p>
                                        </div>
                                    )}
                                </>
                            ) : (
                                <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3.5 text-xs text-amber-900 flex items-center justify-between gap-3">
                                    <div className="flex items-center gap-2">
                                        <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
                                        <span>Quét mã VietQR bằng app ngân hàng bất kỳ để cọc <strong>{formattedDeposit}đ</strong></span>
                                    </div>
                                    <span className="px-2.5 py-1 bg-amber-200 text-amber-900 rounded-lg font-bold text-[11px] shrink-0 font-mono">
                                        {formattedDeposit} VNĐ
                                    </span>
                                </div>
                            )}

                            {(!isEn || intlMethod === 'vietqr') && (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-center">
                                    <div className="flex flex-col items-center justify-center p-4 bg-slate-900 rounded-2xl border border-slate-800 text-white text-center shadow-lg">
                                        <div className="w-48 h-48 bg-white p-2 rounded-xl shadow-inner mb-3">
                                            <img src={qrUrl} alt={`VietQR ${bankCode}`} className="w-full h-full object-contain" />
                                        </div>
                                        <div className="flex items-center gap-2 text-xs text-emerald-400 font-bold">
                                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                                            <span>{isEn ? 'Auto-verification polling active...' : 'Đang chờ xác nhận tự động...'}</span>
                                        </div>
                                        <span className="text-[10px] text-slate-400 mt-1">
                                            {isEn ? `Scan with VN Bank App • Transfer ${formattedDeposit} VND` : `Mở App Ngân Hàng > Quét QR > Chuyển đúng ${formattedDeposit}đ`}
                                        </span>
                                    </div>

                                    <div className="space-y-2.5 text-xs">
                                        <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                                            <span className="text-slate-500 block text-[11px]">{isEn ? 'Bank:' : 'Ngân hàng:'}</span>
                                            <strong className="text-slate-900 font-bold text-sm">{settings.bankName}</strong>
                                        </div>

                                        <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between gap-2">
                                            <div className="min-w-0">
                                                <span className="text-slate-500 block text-[11px]">{isEn ? 'Account No:' : 'Số tài khoản:'}</span>
                                                <strong className="text-blue-600 font-mono font-bold text-base">{accountNo}</strong>
                                            </div>
                                            <button
                                                onClick={() => copyToClipboard(accountNo, 'Account')}
                                                className="px-2.5 py-1.5 bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 rounded-lg font-semibold flex items-center gap-1 cursor-pointer shrink-0 shadow-sm"
                                            >
                                                <Copy className="w-3.5 h-3.5" />
                                                <span>{copiedField === 'Account' ? (isEn ? 'Copied' : 'Đã chép') : 'Copy'}</span>
                                            </button>
                                        </div>

                                        <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                                            <span className="text-slate-500 block text-[11px]">{isEn ? 'Account Name:' : 'Chủ tài khoản:'}</span>
                                            <strong className="text-slate-900 font-bold uppercase">{accountName}</strong>
                                        </div>

                                        <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between gap-2">
                                            <div className="min-w-0">
                                                <span className="text-slate-500 block text-[11px]">{isEn ? 'Transfer Memo:' : 'Nội dung chuyển khoản:'}</span>
                                                <strong className="text-indigo-700 font-mono font-bold text-xs break-all">{transferContent}</strong>
                                            </div>
                                            <button
                                                onClick={() => copyToClipboard(transferContent, 'Memo')}
                                                className="px-2.5 py-1.5 bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 rounded-lg font-semibold flex items-center gap-1 cursor-pointer shrink-0 shadow-sm"
                                            >
                                                <Copy className="w-3.5 h-3.5" />
                                                <span>{copiedField === 'Memo' ? (isEn ? 'Copied' : 'Đã chép') : 'Copy'}</span>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
                                <button
                                    onClick={handleManualVerify}
                                    disabled={isCheckingPayment}
                                    className="flex-1 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center justify-center gap-2 cursor-pointer transition-all disabled:opacity-50"
                                >
                                    <CheckCircle className="w-4 h-4" />
                                    <span>
                                        {isCheckingPayment
                                            ? isEn ? 'Checking payment...' : 'Đang kiểm tra giao dịch...'
                                            : isEn ? `Verify Deposit ($${depositUsd} USD)` : `Tôi Đã Chuyển Khoản ${formattedDeposit}đ`}
                                    </span>
                                </button>

                                {isEn ? (
                                    <button
                                        onClick={() => {
                                            setStep('success')
                                            openTelegramChat()
                                        }}
                                        className="px-5 py-3.5 bg-[#0088cc] hover:bg-[#0077b3] text-white font-bold text-xs rounded-xl shadow-md flex items-center justify-center gap-2 cursor-pointer transition-all"
                                    >
                                        <Send className="w-4 h-4" />
                                        <span>Confirm on Telegram @{teleClean}</span>
                                    </button>
                                ) : (
                                    <button
                                        onClick={() => {
                                            setStep('success')
                                            openZaloChat()
                                        }}
                                        className="px-5 py-3.5 bg-[#0068FF] hover:bg-[#0054cc] text-white font-bold text-xs rounded-xl shadow-md flex items-center justify-center gap-2 cursor-pointer transition-all"
                                    >
                                        <MessageCircle className="w-4 h-4" />
                                        <span>Chat Zalo Xác Nhận Ngay</span>
                                    </button>
                                )}
                            </div>
                        </div>
                    )}

                    {step === 'success' && (
                        <div className="py-4 text-center space-y-5">
                            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner animate-bounce">
                                <Check className="w-8 h-8 stroke-[3]" />
                            </div>

                            <div>
                                <h3 className="text-xl sm:text-2xl font-black text-slate-900 mb-1">
                                    {isEn ? 'TEMPLATE RESERVATION CONFIRMED!' : 'ĐẶT CỌC GIỮ MẪU THÀNH CÔNG!'}
                                </h3>
                                <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                                    {isEn ? (
                                        <>
                                            Thank you <strong className="text-slate-900">{formData.name}</strong>! {settings.companyName} has logged your request for <strong>{template?.title}</strong>.
                                        </>
                                    ) : (
                                        <>
                                            Cảm ơn bạn <strong className="text-slate-900">{formData.name}</strong>! {settings.companyName} đã ghi nhận yêu cầu giữ mẫu <strong>{template?.title}</strong>.
                                        </>
                                    )}
                                </p>
                            </div>

                            {isEn ? (
                                <div className="bg-gradient-to-br from-sky-50 to-indigo-50 border-2 border-[#0088cc]/30 rounded-2xl p-5 text-left shadow-sm">
                                    <div className="flex items-center gap-3 mb-3">
                                        <div className="w-10 h-10 bg-[#0088cc] text-white rounded-xl flex items-center justify-center shrink-0 font-bold shadow-md">
                                            <Send className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-900 text-sm">
                                                Connect 1-on-1 with Nemark Engineering on Telegram
                                            </h4>
                                            <span className="text-xs text-slate-500 font-mono">
                                                Telegram: @{teleClean} • Email: {settings.supportEmail}
                                            </span>
                                        </div>
                                    </div>
                                    <p className="text-xs text-slate-600 mb-4 leading-relaxed">
                                        Send your reference code (<strong className="font-mono">{memoCode}</strong>) on Telegram to receive your custom staging link, 3–5 day delivery sprint schedule, and branding tailoring.
                                    </p>

                                    <button
                                        onClick={openTelegramChat}
                                        className="w-full py-3.5 bg-[#0088cc] hover:bg-[#0077b3] text-white font-extrabold text-sm rounded-xl shadow-lg shadow-sky-500/25 flex items-center justify-center gap-2 transform hover:scale-[1.02] transition-all cursor-pointer"
                                    >
                                        <Send className="w-5 h-5" />
                                        <span>OPEN TELEGRAM NOW (@{teleClean})</span>
                                        <ExternalLink className="w-4 h-4" />
                                    </button>
                                </div>
                            ) : (
                                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-[#0068FF]/30 rounded-2xl p-5 text-left shadow-sm">
                                    <div className="flex items-center gap-3 mb-3">
                                        <div className="w-10 h-10 bg-[#0068FF] text-white rounded-xl flex items-center justify-center shrink-0 font-bold shadow-md">
                                            Zalo
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-900 text-sm">
                                                Kết Nối Zalo Tư Vấn 1-1 Với Chuyên Viên Nemark
                                            </h4>
                                            <span className="text-xs text-slate-500 font-mono">
                                                Hotline / Zalo: {settings.hotline}
                                            </span>
                                        </div>
                                    </div>
                                    <p className="text-xs text-slate-600 mb-4 leading-relaxed">
                                        Chuyên viên kỹ thuật sẽ gửi demo chi tiết, lộ trình bàn giao 3-5 ngày và tư vấn tùy biến theo đúng thương hiệu của bạn.
                                    </p>

                                    <button
                                        onClick={openZaloChat}
                                        className="w-full py-3.5 bg-[#0068FF] hover:bg-[#0054cc] text-white font-extrabold text-sm rounded-xl shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2 transform hover:scale-[1.02] transition-all cursor-pointer"
                                    >
                                        <MessageCircle className="w-5 h-5 fill-current" />
                                        <span>MỞ ZALO CHAT NGAY ({settings.hotline})</span>
                                        <ExternalLink className="w-4 h-4" />
                                    </button>
                                </div>
                            )}

                            <button
                                onClick={onClose}
                                className="text-xs text-slate-400 hover:text-slate-600 font-medium underline cursor-pointer"
                            >
                                {isEn ? 'Close Window' : 'Đóng cửa sổ này'}
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
