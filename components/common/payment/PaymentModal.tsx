'use client'

import { useState, useEffect, useRef } from 'react'
import {
    X,
    Check,
    Copy,
    QrCode,
    RefreshCw,
    ShieldCheck,
    CheckCircle,
    Phone,
} from 'lucide-react'
import { useSiteSettings } from '@/components/common/providers/SiteSettingsProvider'

interface PaymentModalProps {
    isOpen: boolean
    onClose: () => void
    title?: string
    amountVnd?: number
    defaultMemo?: string
    serviceName?: string
}

type PaymentTab = 'mbbank' | 'binance' | 'paypal'

export default function PaymentModal({
    isOpen,
    onClose,
    title = 'Thanh Toán Dịch Vụ',
    amountVnd = 1000000,
    defaultMemo,
    serviceName = 'Dịch Vụ Nemark Digital',
}: PaymentModalProps) {
    const { settings } = useSiteSettings()
    const [activeTab, setActiveTab] = useState<PaymentTab>('mbbank')
    const [copiedField, setCopiedField] = useState<string | null>(null)
    const [isChecking, setIsChecking] = useState(false)
    const [isPaid, setIsPaid] = useState(false)
    const [memo, setMemo] = useState('')
    const checkTimerRef = useRef<NodeJS.Timeout | null>(null)

    // Generate unique memo on open
    useEffect(() => {
        if (isOpen) {
            const randomCode = Math.floor(100000 + Math.random() * 900000)
            const newMemo = defaultMemo || `NEMARK${randomCode}`
            setMemo(newMemo)
            setIsPaid(false)
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = 'unset'
            if (checkTimerRef.current) clearInterval(checkTimerRef.current)
        }
        return () => {
            document.body.style.overflow = 'unset'
            if (checkTimerRef.current) clearInterval(checkTimerRef.current)
        }
    }, [isOpen, defaultMemo])

    // Auto-polling VietQR status every 4 seconds when in mbbank tab
    useEffect(() => {
        if (isOpen && activeTab === 'mbbank' && memo && !isPaid) {
            checkTimerRef.current = setInterval(async () => {
                try {
                    const res = await fetch('/api/payment/vietqr/check', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ memo, minAmountVnd: amountVnd * 0.9 }),
                    })
                    const data = await res.json()
                    if (data.paid) {
                        setIsPaid(true)
                        if (checkTimerRef.current) clearInterval(checkTimerRef.current)
                    }
                } catch (e) {
                    console.error('Check payment error:', e)
                }
            }, 4000)
        } else if (checkTimerRef.current) {
            clearInterval(checkTimerRef.current)
        }
        return () => {
            if (checkTimerRef.current) clearInterval(checkTimerRef.current)
        }
    }, [isOpen, activeTab, memo, isPaid, amountVnd])

    const copyToClipboard = (text: string, field: string) => {
        navigator.clipboard.writeText(text)
        setCopiedField(field)
        setTimeout(() => setCopiedField(null), 2500)
    }

    const checkManual = async () => {
        setIsChecking(true)
        try {
            const res = await fetch('/api/payment/vietqr/check', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ memo, minAmountVnd: amountVnd * 0.9 }),
            })
            const data = await res.json()
            if (data.paid) {
                setIsPaid(true)
            }
        } catch (e) {
            console.error('Manual check error:', e)
        } finally {
            setIsChecking(false)
        }
    }

    if (!isOpen) return null

    const accountNo = settings.bankAccountNo || '24488671'
    const accountName = settings.bankAccountName || 'MAI XUAN ANH'
    const bankId = settings.bankId || 'ACB'
    const bankName = settings.bankName || 'ACB (Ngân Hàng TMCP Á Châu)'
    const cleanPhone = (settings.hotline || '0566229321').replace(/[^0-9]/g, '')
    const qrUrl = `https://img.vietqr.io/image/${bankId}-${accountNo}-compact2.png?amount=${amountVnd}&addInfo=${encodeURIComponent(memo)}&accountName=${encodeURIComponent(accountName)}`
    const usdtAddress = settings.binanceUsdtAddress || 'TYyTFMozHeEbHoj1uHUh5NYUC95nhFLnp8'
    const usdtQr = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${usdtAddress}`
    const paypalEmail = settings.paypalReceiverEmail || 'mtienduc@gmail.com'

    return (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-200">
            <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
                {/* Header */}
                <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white p-5 flex items-center justify-between">
                    <div>
                        <div className="flex items-center gap-2">
                            <span className="px-2.5 py-0.5 bg-blue-500/20 text-blue-300 border border-blue-400/30 text-[11px] font-bold rounded-full">
                                CỔNG THANH TOÁN 24/7
                            </span>
                        </div>
                        <h3 className="font-extrabold text-lg mt-1 text-white tracking-tight">
                            {title}
                        </h3>
                        <p className="text-xs text-slate-300 truncate max-w-xs">{serviceName}</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-xl transition-all cursor-pointer"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Success Banner if paid */}
                {isPaid && (
                    <div className="bg-emerald-500 text-white p-4 flex items-center gap-3 animate-in slide-in-from-top">
                        <CheckCircle className="w-6 h-6 shrink-0" />
                        <div>
                            <div className="font-bold text-sm">GIAO DỊCH THÀNH CÔNG!</div>
                            <div className="text-xs text-emerald-100">Hệ thống đã tự động ghi nhận thanh toán của bạn.</div>
                        </div>
                    </div>
                )}

                {/* Payment Method Selector Tabs */}
                <div className="flex border-b border-slate-100 bg-slate-50 p-2 gap-2">
                    <button
                        onClick={() => setActiveTab('mbbank')}
                        className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${activeTab === 'mbbank'
                            ? 'bg-blue-600 text-white shadow-md'
                            : 'text-slate-600 hover:bg-slate-200'
                            }`}
                    >
                        <span>🏦 VietQR ({bankId})</span>
                    </button>
                    <button
                        onClick={() => setActiveTab('binance')}
                        className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${activeTab === 'binance'
                            ? 'bg-amber-500 text-slate-950 shadow-md font-extrabold'
                            : 'text-slate-600 hover:bg-slate-200'
                            }`}
                    >
                        <span>💎 USDT (Binance)</span>
                    </button>
                    <button
                        onClick={() => setActiveTab('paypal')}
                        className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${activeTab === 'paypal'
                            ? 'bg-blue-800 text-white shadow-md'
                            : 'text-slate-600 hover:bg-slate-200'
                            }`}
                    >
                        <span>🌐 PayPal</span>
                    </button>
                </div>

                {/* Tab Content */}
                <div className="p-5 overflow-y-auto flex-1 space-y-4">
                    {/* MBBank Tab */}
                    {activeTab === 'mbbank' && (
                        <div className="space-y-4">
                            {/* VietQR Display */}
                            <div className="bg-gradient-to-b from-blue-50/50 to-white p-4 rounded-2xl border border-blue-100 text-center">
                                <div className="text-xs font-bold text-blue-700 mb-2 flex items-center justify-center gap-1">
                                    <QrCode className="w-4 h-4" /> QUÉT MÃ VIETQR QUA ỨNG DỤNG NGÂN HÀNG
                                </div>
                                <img
                                    src={qrUrl}
                                    alt="VietQR MBBank"
                                    className="w-56 h-auto mx-auto rounded-xl shadow-md border border-slate-200 bg-white"
                                />
                                <div className="text-[11px] text-slate-500 mt-2">
                                    Tự động điền số tiền và nội dung chuyển khoản
                                </div>
                            </div>

                            {/* Details List */}
                            <div className="space-y-2 text-xs bg-slate-50 p-4 rounded-2xl border border-slate-200">
                                <div className="flex justify-between items-center py-1 border-b border-slate-200/60">
                                    <span className="text-slate-500">Ngân hàng:</span>
                                    <span className="font-bold text-slate-900">{bankName}</span>
                                </div>

                                <div className="flex justify-between items-center py-1 border-b border-slate-200/60">
                                    <span className="text-slate-500">Chủ tài khoản:</span>
                                    <span className="font-bold text-slate-900 uppercase">{accountName}</span>
                                </div>

                                <div className="flex justify-between items-center py-1 border-b border-slate-200/60">
                                    <span className="text-slate-500">Số tài khoản:</span>
                                    <div className="flex items-center gap-2">
                                        <span className="font-mono font-extrabold text-blue-600 text-sm">{accountNo}</span>
                                        <button
                                            onClick={() => copyToClipboard(accountNo, 'acc')}
                                            className="p-1 hover:text-blue-600 rounded"
                                            title="Sao chép"
                                        >
                                            {copiedField === 'acc' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                                        </button>
                                    </div>
                                </div>

                                <div className="flex justify-between items-center py-1 border-b border-slate-200/60">
                                    <span className="text-slate-500">Số tiền:</span>
                                    <span className="font-extrabold text-red-600 text-sm">
                                        {amountVnd.toLocaleString('vi-VN')} VNĐ
                                    </span>
                                </div>

                                <div className="flex justify-between items-center py-1">
                                    <span className="text-slate-500">Nội dung CK:</span>
                                    <div className="flex items-center gap-2">
                                        <span className="font-mono font-bold text-amber-600">{memo}</span>
                                        <button
                                            onClick={() => copyToClipboard(memo, 'memo')}
                                            className="p-1 hover:text-blue-600 rounded"
                                            title="Sao chép"
                                        >
                                            {copiedField === 'memo' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Auto check button */}
                            <div className="flex items-center justify-between gap-3 pt-1">
                                <div className="text-[11px] text-slate-400 flex items-center gap-1.5">
                                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                    <span>Hệ thống đang tự động kiểm tra...</span>
                                </div>
                                <button
                                    onClick={checkManual}
                                    disabled={isChecking || isPaid}
                                    className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 transition-all cursor-pointer"
                                >
                                    <RefreshCw className={`w-3.5 h-3.5 ${isChecking ? 'animate-spin' : ''}`} />
                                    <span>Kiểm tra ngay</span>
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Binance Tab */}
                    {activeTab === 'binance' && (
                        <div className="space-y-4">
                            <div className="bg-gradient-to-b from-amber-50/50 to-white p-4 rounded-2xl border border-amber-200 text-center">
                                <div className="text-xs font-bold text-amber-900 mb-2 flex items-center justify-center gap-1">
                                    <QrCode className="w-4 h-4" /> QUÉT MÃ NẠP USDT TRC20
                                </div>
                                <img
                                    src={usdtQr}
                                    alt="Binance USDT TRC20"
                                    className="w-48 h-auto mx-auto rounded-xl shadow-md border border-amber-200 bg-white"
                                />
                                <div className="text-[11px] text-amber-800 font-bold mt-2">
                                    Mạng lưới: TRX Tron (TRC20)
                                </div>
                            </div>

                            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2 text-xs">
                                <div className="text-slate-500 font-semibold">Địa chỉ ví nhận USDT:</div>
                                <div className="flex items-center justify-between gap-2 bg-white px-3 py-2 rounded-xl border border-slate-200">
                                    <span className="font-mono text-xs text-slate-900 break-all select-all font-bold">
                                        {usdtAddress}
                                    </span>
                                    <button
                                        onClick={() => copyToClipboard(usdtAddress, 'usdt_addr')}
                                        className="p-1.5 text-slate-500 hover:text-amber-600 rounded-lg cursor-pointer"
                                        title="Sao chép"
                                    >
                                        {copiedField === 'usdt_addr' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                                    </button>
                                </div>
                                <div className="text-[11px] text-slate-500 pt-1">
                                    * Vui lòng chuyển chính xác mạng <strong>TRC20</strong>. Sau khi chuyển xong, hệ thống hoặc hỗ trợ viên sẽ xác nhận sau 1 - 3 phút.
                                </div>
                            </div>
                        </div>
                    )}

                    {/* PayPal Tab */}
                    {activeTab === 'paypal' && (
                        <div className="space-y-4">
                            <div className="bg-blue-50 p-5 rounded-2xl border border-blue-200 text-center space-y-3">
                                <span className="px-3 py-1 bg-blue-700 text-white font-extrabold text-xs rounded-lg inline-block">
                                    PAYPAL INTERNATIONAL
                                </span>
                                <div className="text-sm font-bold text-slate-800">
                                    Thanh toán bằng thẻ Visa/Mastercard hoặc tài khoản PayPal
                                </div>
                                <div className="bg-white p-3 rounded-xl border border-blue-200 flex items-center justify-between">
                                    <span className="font-mono font-bold text-slate-900 text-sm">{paypalEmail}</span>
                                    <button
                                        onClick={() => copyToClipboard(paypalEmail, 'paypal_email')}
                                        className="p-1 text-slate-500 hover:text-blue-600"
                                    >
                                        {copiedField === 'paypal_email' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer Note */}
                <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                    <div className="flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>Bảo mật chuẩn SSL 256-bit</span>
                    </div>
                    <a
                        href={`tel:${cleanPhone}`}
                        className="text-blue-600 font-bold hover:underline flex items-center gap-1"
                    >
                        <Phone className="w-3 h-3" /> {settings.hotline}
                    </a>
                </div>
            </div>
        </div>
    )
}
