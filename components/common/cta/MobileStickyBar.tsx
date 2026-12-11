'use client'

import Link from 'next/link'
import { useLocale } from 'next-intl'
import { Phone, LayoutGrid, Send } from 'lucide-react'
import { useSiteSettings } from '@/components/common/providers/SiteSettingsProvider'

export default function MobileStickyBar() {
    const locale = useLocale()
    const isEn = locale === 'en'
    const { settings } = useSiteSettings()
    const cleanPhone = (settings.hotline || '0566229321').replace(/[^0-9]/g, '')
    const cleanZalo = (settings.zaloPhone || '0566229321').replace(/[^0-9]/g, '')
    const teleUser = (settings.telegramBotUsername || '@cloudfy07').replace(/^@/, '')

    return (
        <nav
            aria-label={isEn ? 'Quick actions' : 'Hành động nhanh'}
            className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] px-2 py-2"
        >
            <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
                <a
                    href={`tel:${cleanPhone}`}
                    className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-emerald-600 text-white font-bold text-xs shadow-sm active:scale-95 transition-transform"
                >
                    <Phone className="w-3.5 h-3.5 shrink-0" />
                    <span>{isEn ? 'Call Us' : 'Gọi ngay'}</span>
                </a>
                {isEn ? (
                    <a
                        href={`https://t.me/${teleUser}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-[#229ED9] text-white font-bold text-xs shadow-sm active:scale-95 transition-transform"
                    >
                        <Send className="w-3.5 h-3.5 shrink-0" />
                        <span>Telegram</span>
                    </a>
                ) : (
                    <a
                        href={`https://zalo.me/${cleanZalo}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-[#0068FF] text-white font-bold text-xs shadow-sm active:scale-95 transition-transform"
                    >
                        <svg className="w-4 h-4 shrink-0" viewBox="0 0 40 40" fill="none" aria-hidden="true">
                            <path
                                d="M20 4C11.16 4 4 10.62 4 18.78c0 4.63 2.31 8.76 5.93 11.48-.34 2.11-1.39 4.35-1.55 4.66-.21.41.09.76.53.65 2.09-.53 4.67-1.69 6.03-2.55 1.59.47 3.29.74 5.06.74 8.84 0 16-6.62 16-14.78C36 10.62 28.84 4 20 4z"
                                fill="#FFFFFF"
                            />
                            <text x="20" y="22.8" textAnchor="middle" fill="#0068FF" fontSize="11.2" fontWeight="800" fontFamily="system-ui, sans-serif">
                                Zalo
                            </text>
                        </svg>
                        <span>Chat Zalo</span>
                    </a>
                )}
                <Link
                    href={isEn ? '/en/mau-website' : '/mau-website'}
                    className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-slate-900 text-white font-bold text-xs shadow-sm active:scale-95 transition-transform"
                >
                    <LayoutGrid className="w-3.5 h-3.5 shrink-0" />
                    <span>{isEn ? 'Templates' : 'Kho mẫu'}</span>
                </Link>
            </div>
        </nav>
    )
}
