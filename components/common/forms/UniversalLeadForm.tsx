'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import toast from 'react-hot-toast'
import { CheckCircle2, Loader2, MessageCircle, Send } from 'lucide-react'
import { useSiteSettings } from '@/components/common/providers/SiteSettingsProvider'

export interface UniversalLeadFormProps {
    serviceDefault: string
    sourcePage: string
    title?: string
    subtitle?: string
    submitLabel?: string
    showEmail?: boolean
    requireEmail?: boolean
    showMessage?: boolean
    showTermsNote?: boolean
    variant?: 'primary-header' | 'amber' | 'enterprise' | 'clean'
    extraField?: {
        name: string
        label?: string
        placeholder: string
        type?: string
        required?: boolean
    }
    selectField?: {
        name: string
        label: string
        options: string[]
        defaultValue?: string
    }
}

export default function UniversalLeadForm({
    serviceDefault,
    sourcePage,
    title = 'ĐĂNG KÝ TƯ VẤN & BÁO GIÁ',
    subtitle = 'Đội ngũ chuyên gia Nemark sẽ liên hệ lại trong vòng 15 phút',
    submitLabel = 'GỬI YÊU CẦU TƯ VẤN',
    showEmail = false,
    requireEmail = false,
    showMessage = false,
    showTermsNote = true,
    variant = 'clean',
    extraField,
    selectField,
}: UniversalLeadFormProps) {
    const { settings } = useSiteSettings()
    const cleanZalo = (settings.zaloPhone || '0566229321').replace(/[^0-9]/g, '')

    const [name, setName] = useState('')
    const [phone, setPhone] = useState('')
    const [email, setEmail] = useState('')
    const [extraValue, setExtraValue] = useState('')
    const [selectValue, setSelectValue] = useState(selectField?.defaultValue || selectField?.options?.[0] || '')
    const [message, setMessage] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [submitted, setSubmitted] = useState(false)
    const [errorMsg, setErrorMsg] = useState('')

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setErrorMsg('')

        if (!name.trim() || name.trim().length < 2) {
            setErrorMsg('Vui lòng nhập họ tên hợp lệ (ít nhất 2 ký tự)')
            return
        }

        const cleanedPhone = phone.replace(/[\s+().-]/g, '').trim()
        if (!/^[0-9]{8,15}$/.test(cleanedPhone)) {
            setErrorMsg('Số điện thoại không hợp lệ (gồm 8-15 chữ số)')
            return
        }

        if (requireEmail && !email.trim()) {
            setErrorMsg('Vui lòng nhập email của bạn')
            return
        }

        setIsSubmitting(true)
        try {
            const detailLines: string[] = []
            if (extraField && extraValue.trim()) {
                detailLines.push(`${extraField.label || extraField.placeholder}: ${extraValue.trim()}`)
            }
            if (selectField && selectValue) {
                detailLines.push(`${selectField.label}: ${selectValue}`)
            }
            if (message.trim()) {
                detailLines.push(message.trim())
            }

            const res = await fetch('/api/customer-info', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: name.trim(),
                    phone: cleanedPhone,
                    email: email.trim(),
                    service: serviceDefault,
                    message: detailLines.join('\n'),
                    sourcePage,
                }),
            })

            const data = await res.json()
            if (!res.ok) {
                const err = data.error || 'Không thể gửi thông tin, vui lòng thử lại!'
                setErrorMsg(err)
                toast.error(err)
                return
            }

            setSubmitted(true)
            toast.success(data.message || 'Gửi yêu cầu thành công!')
            setName('')
            setPhone('')
            setEmail('')
            setExtraValue('')
            setMessage('')
        } catch {
            const msg = 'Lỗi kết nối máy chủ. Vui lòng gọi Hotline hoặc nhắn Zalo trực tiếp!'
            setErrorMsg(msg)
            toast.error(msg)
        } finally {
            setIsSubmitting(false)
        }
    }

    const wrapperClasses = {
        'primary-header': 'bg-white rounded-2xl shadow-2xl overflow-hidden',
        amber: 'bg-amber-400 rounded-2xl p-6 sm:p-8 shadow-2xl',
        enterprise: 'bg-white rounded-3xl p-6 sm:p-10 shadow-2xl',
        clean: 'bg-white rounded-2xl p-6 sm:p-8 shadow-xl border border-slate-200',
    }[variant]

    const inputClass =
        variant === 'amber'
            ? 'w-full px-4 py-3 rounded-lg bg-white border border-amber-300 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary'
            : 'w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all'

    if (submitted) {
        return (
            <div className={wrapperClasses}>
                <div className="p-6 sm:p-8 text-center bg-white rounded-2xl">
                    <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                        <CheckCircle2 className="w-9 h-9" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">Đã Tiếp Nhận Yêu Cầu Thành Công!</h3>
                    <p className="text-sm text-slate-600 mb-6">
                        Thông tin đã được chuyển tới bộ phận kỹ thuật Nemark. Chuyên viên sẽ liên hệ qua số điện thoại/Zalo trong 15 phút.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                        <a
                            href={`https://zalo.me/${cleanZalo}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold shadow-md transition-all"
                        >
                            <MessageCircle className="w-4 h-4" />
                            <span>Chat Zalo Ngay ({settings.hotline})</span>
                        </a>
                        <button
                            type="button"
                            onClick={() => setSubmitted(false)}
                            className="px-5 py-3 rounded-xl border border-slate-200 text-slate-700 text-sm font-semibold hover:bg-slate-50 cursor-pointer"
                        >
                            Gửi yêu cầu khác
                        </button>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className={wrapperClasses}>
            {variant === 'primary-header' ? (
                <div className="bg-primary px-6 py-4 text-center">
                    <h3 className="text-white font-bold text-base uppercase tracking-wider">{title}</h3>
                    {subtitle && <p className="text-white/85 text-xs mt-1">{subtitle}</p>}
                </div>
            ) : (
                <div className="text-center mb-6">
                    <h3 className={`text-xl sm:text-2xl font-bold mb-2 ${variant === 'amber' ? 'text-slate-900' : 'text-slate-900'}`}>
                        {title}
                    </h3>
                    {subtitle && (
                        <p className={`text-sm ${variant === 'amber' ? 'text-amber-950 font-medium' : 'text-slate-600'}`}>
                            {subtitle}
                        </p>
                    )}
                </div>
            )}

            <form onSubmit={handleSubmit} className={variant === 'primary-header' ? 'p-6 lg:p-8 space-y-4' : 'space-y-4'}>
                {errorMsg && (
                    <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm font-medium">
                        {errorMsg}
                    </div>
                )}

                <div>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Họ và tên của bạn *"
                        className={inputClass}
                        required
                    />
                </div>

                <div>
                    <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Số điện thoại / Zalo *"
                        className={inputClass}
                        required
                    />
                </div>

                {showEmail && (
                    <div>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder={requireEmail ? 'Email liên hệ *' : 'Email (không bắt buộc)'}
                            className={inputClass}
                            required={requireEmail}
                        />
                    </div>
                )}

                {extraField && (
                    <div>
                        <input
                            type={extraField.type || 'text'}
                            value={extraValue}
                            onChange={(e) => setExtraValue(e.target.value)}
                            placeholder={extraField.placeholder}
                            className={inputClass}
                            required={extraField.required}
                        />
                    </div>
                )}

                {selectField && (
                    <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                            {selectField.label}
                        </label>
                        <select
                            value={selectValue}
                            onChange={(e) => setSelectValue(e.target.value)}
                            className={inputClass}
                        >
                            {selectField.options.map((opt) => (
                                <option key={opt} value={opt}>
                                    {opt}
                                </option>
                            ))}
                        </select>
                    </div>
                )}

                {showMessage && (
                    <div>
                        <textarea
                            rows={3}
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder="Mô tả ngắn nhu cầu của bạn..."
                            className={`${inputClass} resize-none`}
                        />
                    </div>
                )}

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 px-6 bg-primary hover:bg-primary-dark text-white font-bold text-sm sm:text-base rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
                >
                    {isSubmitting ? (
                        <>
                            <Loader2 className="w-5 h-5 animate-spin" />
                            <span>Đang gửi yêu cầu...</span>
                        </>
                    ) : (
                        <>
                            <Send className="w-4 h-4" />
                            <span>{submitLabel}</span>
                        </>
                    )}
                </button>

                {showTermsNote && (
                    <p className={`text-center text-xs pt-1 ${variant === 'amber' ? 'text-amber-950/80' : 'text-slate-500'}`}>
                        Bằng việc đăng ký, bạn đồng ý với{' '}
                        <Link href="/ho-tro/dieu-khoan-su-dung" className="font-semibold underline hover:text-primary">
                            Điều khoản sử dụng
                        </Link>{' '}
                        và{' '}
                        <Link href="/ho-tro/chinh-sach-bao-mat" className="font-semibold underline hover:text-primary">
                            Chính sách bảo mật
                        </Link>
                        .
                    </p>
                )}
            </form>
        </div>
    )
}
