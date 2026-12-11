'use client'

import { useState, useEffect } from 'react'
import toast from 'react-hot-toast'
import { useTranslations, useLocale } from 'next-intl'
import { CheckCircle2, CreditCard, MessageCircle, Send, Sparkles } from 'lucide-react'
import { useSiteSettings } from '@/components/common/providers/SiteSettingsProvider'

interface ContactModalProps {
    isOpen: boolean
    onClose: () => void
    defaultService?: string
    onOpenDeposit?: (serviceLabel?: string) => void
}

export default function ContactModal({
    isOpen,
    onClose,
    defaultService,
    onOpenDeposit,
}: ContactModalProps) {
    const t = useTranslations('contactModal')
    const locale = useLocale()
    const isEn = locale === 'en'
    const { settings } = useSiteSettings()
    const cleanZalo = (settings.zaloPhone || '0566229321').replace(/[^0-9]/g, '')
    const teleClean = (settings.telegramBotUsername || '@cloudfy07').replace(/^@/, '').trim()
    const rate = settings.vndExchangeRate > 0 ? settings.vndExchangeRate : 25400
    const depositK = Math.round((settings.depositAmount || 100000) / 1000)
    const depositUsd = Math.max(1, Math.round((settings.depositAmount || 100000) / rate))

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        service: '',
        message: '',
    })
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [submittedSuccess, setSubmittedSuccess] = useState(false)

    const serviceKeys = ['s1', 's2', 's3', 's4', 's5', 's6', 's7'] as const

    useEffect(() => {
        if (isOpen) {
            setSubmittedSuccess(false)
            if (defaultService) {
                setFormData((prev) => ({
                    ...prev,
                    service: defaultService,
                }))
            }
        }
    }, [isOpen, defaultService])

    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && isOpen) {
                onClose()
            }
        }
        document.addEventListener('keydown', handleEscape)
        return () => document.removeEventListener('keydown', handleEscape)
    }, [isOpen, onClose])

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = 'unset'
        }
        return () => {
            document.body.style.overflow = 'unset'
        }
    }, [isOpen])

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        const cleanedPhone = formData.phone.replace(/[\s+().-]/g, '').trim()
        if (!/^[0-9]{8,15}$/.test(cleanedPhone)) {
            toast.error(
                isEn
                    ? 'Please enter a valid WhatsApp / Phone number (8-15 digits)'
                    : 'Số điện thoại không hợp lệ (gồm 8-15 chữ số)'
            )
            return
        }

        setIsSubmitting(true)
        try {
            const response = await fetch('/api/customer-info', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: formData.name.trim(),
                    email: formData.email.trim(),
                    phone: cleanedPhone,
                    service: formData.service || defaultService || (isEn ? 'Web Design' : 'Thiết kế Website'),
                    message: formData.message.trim(),
                    sourcePage: isEn ? 'ContactModal (EN)' : 'ContactModal',
                }),
            })

            const result = await response.json()

            if (response.ok) {
                toast.success(result.message || t('successMessage'))
                setSubmittedSuccess(true)
            } else {
                toast.error(result.error || t('errorMessage'))
            }
        } catch {
            toast.error(t('errorMessage'))
        } finally {
            setIsSubmitting(false)
        }
    }

    const handleResetAndClose = () => {
        setSubmittedSuccess(false)
        setFormData({
            name: '',
            email: '',
            phone: '',
            service: '',
            message: '',
        })
        onClose()
    }

    if (!isOpen) return null

    const hasCustomDefault =
        Boolean(defaultService) &&
        !serviceKeys.some((key) => t(`services.${key}`) === defaultService)

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in"
                onClick={handleResetAndClose}
            />

            <div className="relative w-full z-50 max-w-3xl bg-white rounded-2xl shadow-2xl animate-scale-in max-h-[90vh] overflow-y-auto scrollbar-hide">
                {/* Header */}
                <div className="sticky top-0 z-10 text-white px-4 md:px-6 py-4 md:py-5 rounded-t-2xl" style={{ backgroundColor: '#0EA5E9' }}>
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-xl md:text-2xl font-display font-bold">{t('title')}</h2>
                            <p className="text-xs md:text-sm text-cyan-50 mt-1">{t('subtitle')}</p>
                        </div>
                        <button
                            onClick={handleResetAndClose}
                            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/20 transition-colors cursor-pointer"
                            aria-label={t('close')}
                        >
                            <span className="material-icons text-2xl">close</span>
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-[60%_40%] gap-0">
                    {/* Left: Form OR Success Hybrid Flow */}
                    <div className="p-4 md:p-6 order-2 lg:order-1">
                        {submittedSuccess ? (
                            <div className="py-6 text-center space-y-4">
                                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                                    <CheckCircle2 className="w-9 h-9" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-extrabold text-slate-900">
                                        {isEn ? 'Consultation Request Received!' : 'Đã tiếp nhận yêu cầu tư vấn!'}
                                    </h3>
                                    <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                                        {isEn ? (
                                            <>
                                                Our solutions engineer has been notified and will reach out to <strong>{formData.phone}</strong> or Telegram shortly.
                                            </>
                                        ) : (
                                            <>
                                                Kỹ thuật viên Nemark đã nhận được thông báo tức thì và sẽ liên hệ với bạn qua SĐT/Zalo{' '}
                                                <strong>{formData.phone}</strong> trong ít phút.
                                            </>
                                        )}
                                    </p>
                                </div>

                                <div className="space-y-2.5 pt-2">
                                    {isEn ? (
                                        <a
                                            href={`https://t.me/${teleClean}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="w-full py-3 px-4 rounded-xl bg-[#0088cc] hover:bg-[#0077b3] text-white font-bold text-sm flex items-center justify-center gap-2 transition"
                                        >
                                            <Send className="w-4 h-4" />
                                            <span>Message Telegram @{teleClean} for Faster Demo</span>
                                        </a>
                                    ) : (
                                        <a
                                            href={`https://zalo.me/${cleanZalo}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="w-full py-3 px-4 rounded-xl bg-[#0068FF] hover:bg-blue-700 text-white font-bold text-sm flex items-center justify-center gap-2 transition"
                                        >
                                            <MessageCircle className="w-4 h-4" />
                                            <span>Nhắn Zalo ngay để nhận Demo sớm</span>
                                        </a>
                                    )}

                                    {onOpenDeposit && (
                                        <button
                                            type="button"
                                            onClick={() => {
                                                const svc = formData.service || defaultService
                                                handleResetAndClose()
                                                onOpenDeposit(svc)
                                            }}
                                            className="w-full py-3 px-4 rounded-xl border-2 border-emerald-600 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold text-sm flex items-center justify-center gap-2 transition cursor-pointer"
                                        >
                                            <CreditCard className="w-4 h-4" />
                                            <span>
                                                {isEn
                                                    ? `Lock Priority Slot ($${depositUsd} Refundable Deposit)`
                                                    : `Đặt cọc ${depositK}k giữ suất ưu đãi (Hoàn 100% nếu hủy)`}
                                            </span>
                                        </button>
                                    )}

                                    <button
                                        type="button"
                                        onClick={handleResetAndClose}
                                        className="w-full py-2 text-xs text-slate-500 hover:text-slate-800 font-medium cursor-pointer"
                                    >
                                        {isEn ? 'Close window' : 'Đóng cửa sổ'}
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-4 md:space-y-4">
                                <div>
                                    <label htmlFor="modal-name" className="block text-sm font-semibold text-slate-700 mb-1.5">
                                        {t('nameLabel')} <span className="text-red-500">*</span>
                                    </label>
                                    <div className="relative">
                                        <span className="absolute left-3 top-1/2 -translate-y-1/2 material-icons-outlined text-slate-400 text-xl">
                                            person
                                        </span>
                                        <input
                                            type="text"
                                            id="modal-name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            className="w-full pl-11 pr-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all text-slate-900"
                                            placeholder={t('namePlaceholder')}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="modal-phone" className="block text-sm font-semibold text-slate-700 mb-1.5">
                                        {isEn ? 'WhatsApp / Phone Number' : `${t('phoneLabel')} / Zalo`} <span className="text-red-500">*</span>
                                    </label>
                                    <div className="relative">
                                        <span className="absolute left-3 top-1/2 -translate-y-1/2 material-icons-outlined text-slate-400 text-xl">
                                            phone
                                        </span>
                                        <input
                                            type="tel"
                                            id="modal-phone"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            required
                                            className="w-full pl-11 pr-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all text-slate-900"
                                            placeholder={isEn ? '+1 415 555 0192' : '0566 229 321'}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="modal-email" className="block text-sm font-semibold text-slate-700 mb-1.5">
                                        {t('emailLabel')}{' '}
                                        <span className="text-xs font-normal text-slate-400">
                                            {isEn ? '(optional)' : '(không bắt buộc)'}
                                        </span>
                                    </label>
                                    <div className="relative">
                                        <span className="absolute left-3 top-1/2 -translate-y-1/2 material-icons-outlined text-slate-400 text-xl">
                                            email
                                        </span>
                                        <input
                                            type="email"
                                            id="modal-email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            className="w-full pl-11 pr-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all text-slate-900"
                                            placeholder="example@email.com"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="modal-service" className="block text-sm font-semibold text-slate-700 mb-1.5">
                                        {t('serviceLabel')} <span className="text-red-500">*</span>
                                    </label>
                                    <div className="relative">
                                        <span className="absolute left-3 top-1/2 -translate-y-1/2 material-icons-outlined text-slate-400 text-xl">
                                            category
                                        </span>
                                        <select
                                            id="modal-service"
                                            name="service"
                                            value={formData.service}
                                            onChange={handleChange}
                                            required
                                            className="w-full pl-11 pr-10 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all appearance-none bg-white cursor-pointer text-slate-900 truncate"
                                        >
                                            <option value="">{t('servicePlaceholder')}</option>
                                            {hasCustomDefault && defaultService && (
                                                <option value={defaultService}>{defaultService}</option>
                                            )}
                                            {serviceKeys.map((key) => (
                                                <option key={key} value={t(`services.${key}`)}>{t(`services.${key}`)}</option>
                                            ))}
                                        </select>
                                        <span className="absolute right-3 top-1/2 -translate-y-1/2 material-icons text-slate-400 pointer-events-none">
                                            expand_more
                                        </span>
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="modal-message" className="block text-sm font-semibold text-slate-700 mb-1.5">
                                        {t('messageLabel')}
                                    </label>
                                    <div className="relative">
                                        <span className="absolute left-3 top-3 material-icons-outlined text-slate-400 text-xl">
                                            message
                                        </span>
                                        <textarea
                                            id="modal-message"
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            rows={3}
                                            className="w-full pl-11 pr-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all resize-none text-slate-900"
                                            placeholder={t('messagePlaceholder')}
                                        />
                                    </div>
                                </div>

                                <div className="pt-1 space-y-2.5">
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-full px-6 py-3 text-white font-semibold rounded-xl hover:shadow-lg hover:scale-[1.01] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
                                        style={{ backgroundColor: '#0EA5E9' }}
                                    >
                                        {isSubmitting ? (
                                            <>
                                                <span className="material-icons animate-spin">refresh</span>
                                                {t('submitting')}
                                            </>
                                        ) : (
                                            <>
                                                <span className="material-icons-outlined">send</span>
                                                {t('submitButton')}
                                            </>
                                        )}
                                    </button>

                                    {onOpenDeposit && (
                                        <button
                                            type="button"
                                            onClick={() => {
                                                const svc = formData.service || defaultService
                                                handleResetAndClose()
                                                onOpenDeposit(svc)
                                            }}
                                            className="w-full py-2 text-xs font-semibold text-emerald-700 hover:text-emerald-800 hover:bg-emerald-50 rounded-lg flex items-center justify-center gap-1.5 transition cursor-pointer"
                                        >
                                            <Sparkles className="w-3.5 h-3.5" />
                                            <span>
                                                {isEn
                                                    ? `Want to reserve early? Book with $${depositUsd} deposit →`
                                                    : `Muốn giữ suất ưu đãi ngay? Cọc ${depositK}k qua VietQR →`}
                                            </span>
                                        </button>
                                    )}
                                </div>
                            </form>
                        )}
                    </div>

                    {/* Right: Agency Consultation Visual + Brand Context */}
                    <div className="relative hidden lg:flex flex-col justify-end order-1 lg:order-2 overflow-hidden bg-slate-900 min-h-[430px]">
                        <img
                            src="/images/contact-consultation.png?v=3"
                            alt={isEn ? 'Nemark Engineering & Solution Strategy Team' : 'Đội ngũ kỹ sư và tư vấn giải pháp công nghệ Nemark'}
                            className="absolute inset-0 w-full h-full object-cover object-center"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent" />
                        <div className="relative z-10 p-5 text-white space-y-2.5">
                            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-500/25 border border-blue-300/30 backdrop-blur-md text-[11px] font-bold text-blue-100">
                                <Sparkles className="w-3 h-3 text-amber-300" />
                                <span>{settings.companyName}</span>
                            </div>
                            <p className="text-sm font-bold leading-snug text-white">
                                {isEn
                                    ? '1-on-1 architecture consultation for Websites, Apps & Automation systems directly with engineers'
                                    : 'Tư vấn giải pháp Website, App & Hệ thống tự động 1-1 trực tiếp cùng kỹ sư'}
                            </p>
                            <div className="pt-1 border-t border-white/15 flex items-center justify-between text-[11px] text-slate-200">
                                {isEn ? (
                                    <span>
                                        Telegram: <strong className="text-white">@{teleClean}</strong>
                                    </span>
                                ) : (
                                    <span>
                                        Hotline/Zalo: <strong className="text-white">{settings.hotline}</strong>
                                    </span>
                                )}
                                <span className="text-emerald-300 font-semibold">
                                    {isEn ? 'Reply < 15 mins' : 'Phản hồi < 15 phút'}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
                @keyframes fade-in {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                @keyframes scale-in {
                    from {
                        opacity: 0;
                        transform: scale(0.95);
                    }
                    to {
                        opacity: 1;
                        transform: scale(1);
                    }
                }
                .animate-fade-in {
                    animation: fade-in 0.2s ease-out;
                }
                .animate-scale-in {
                    animation: scale-in 0.25s ease-out;
                }
                .scrollbar-hide {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
                .scrollbar-hide::-webkit-scrollbar {
                    display: none;
                }
            `}</style>
        </div>
    )
}
