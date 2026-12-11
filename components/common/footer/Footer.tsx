'use client'

import Link from 'next/link'
import { useTranslations, useLocale } from 'next-intl'
import CTAWithForm from '@/components/common/cta/CTAWithForm'
import { useSiteSettings } from '@/components/common/providers/SiteSettingsProvider'

export default function Footer() {
    const t = useTranslations('footer')
    const isEn = useLocale() === 'en'
    const { settings } = useSiteSettings()

    const cleanPhone = (settings.hotline || '0566229321').replace(/[^0-9]/g, '')
    const cleanZalo = (settings.zaloPhone || settings.hotline || '0566229321').replace(/[^0-9]/g, '')
    const teleUser = (settings.telegramBotUsername || '@cloudfy07').replace(/^@/, '')
    const fbHref = settings.facebookUrl || '/about'

    return (
        <>
            {/* CTA Section */}
            <CTAWithForm />

            {/* Footer */}
            <footer suppressHydrationWarning className="bg-slate-900 text-slate-300 py-16 border-t border-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
                        {/* Column 1: Logo & Social */}
                        <div className="lg:col-span-1">
                            <div className="flex items-center gap-2 mb-6">
                                <img
                                    src="/logo.jpg"
                                    alt={`${settings.companyName} Logo`}
                                    className="w-10 h-10 rounded-lg object-cover"
                                />
                                <span className="font-display font-bold text-2xl text-white">
                                    Nemark
                                </span>
                            </div>

                            <div className="mb-4">
                                <h4 className="text-white font-bold text-sm mb-3 uppercase tracking-wider">
                                    {t('connectTitle')}
                                </h4>
                                <div className="flex gap-3 mb-4">
                                    <a
                                        href={fbHref}
                                        target={fbHref.startsWith('http') ? '_blank' : undefined}
                                        rel={fbHref.startsWith('http') ? 'noopener noreferrer' : undefined}
                                        className="w-10 h-10 bg-slate-700 rounded-lg flex items-center justify-center hover:bg-primary transition-all hover:scale-110"
                                        title="Facebook"
                                    >
                                        <span className="material-icons text-base">facebook</span>
                                    </a>
                                    <a
                                        href={`https://zalo.me/${cleanZalo}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-10 h-10 bg-slate-700 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-all hover:scale-110"
                                        title={`Zalo Support: ${settings.hotline}`}
                                    >
                                        <span className="material-icons text-base">chat</span>
                                    </a>
                                    <a
                                        href={`https://t.me/${teleUser}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-10 h-10 bg-slate-700 rounded-lg flex items-center justify-center hover:bg-sky-500 transition-all hover:scale-110"
                                        title={`Telegram: @${teleUser}`}
                                    >
                                        <span className="material-icons text-base">send</span>
                                    </a>
                                        <Link
                                            href={isEn ? '/en' : '/'}
                                            className="w-10 h-10 bg-slate-700 rounded-lg flex items-center justify-center hover:bg-primary transition-all hover:scale-110"
                                            title={isEn ? 'Nemark Home' : 'Trang chủ Nemark'}
                                        >
                                        <span className="material-icons text-base">language</span>
                                    </Link>
                                </div>

                                {/* Support Direct Info */}
                                <div className="bg-slate-800/80 border border-slate-700/80 rounded-xl p-3 text-xs space-y-2">
                                    <p className="text-slate-300 font-semibold text-xs border-b border-slate-700 pb-1 flex items-center gap-1.5">
                                        <span className="material-icons text-primary text-sm">support_agent</span>
                                        {t('supportTechLabel')}
                                    </p>
                                    <div className="flex items-center gap-2 text-slate-300 hover:text-white">
                                        <span className="material-icons text-blue-400 text-sm">chat</span>
                                        <span>Zalo / Hotline:</span>
                                        <a
                                            href={`https://zalo.me/${cleanZalo}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-blue-400 font-bold hover:underline"
                                        >
                                            {settings.hotline}
                                        </a>
                                    </div>
                                    <div className="flex items-center gap-2 text-slate-300 hover:text-white">
                                        <span className="material-icons text-sky-400 text-sm">smart_toy</span>
                                        <span>Telegram:</span>
                                        <a
                                            href={`https://t.me/${teleUser}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-sky-400 font-bold hover:underline truncate"
                                        >
                                            @{teleUser}
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Column 2: Thông tin */}
                        <div>
                            <h4 className="text-white font-bold text-lg mb-4 uppercase tracking-wider border-b border-slate-700 pb-2 hover:text-primary transition-colors">
                                {t('infoTitle')}
                            </h4>
                            <ul className="space-y-2 text-sm">
                                <li><Link href="/about" className="hover:text-primary hover:underline transition-colors">{t('info.about')}</Link></li>
                                <li><Link href="/mau-website" className="hover:text-primary hover:underline transition-colors">{t('templatesLink')}</Link></li>
                                <li><Link href="/projects" className="hover:text-primary hover:underline transition-colors">{t('info.partners')}</Link></li>
                                <li><Link href="/about#team" className="hover:text-primary hover:underline transition-colors">{t('info.experts')}</Link></li>
                                <li><Link href="/careers" className="hover:text-primary hover:underline transition-colors">{t('info.careers')}</Link></li>
                                <li><Link href="#cta" className="hover:text-primary hover:underline transition-colors">{t('info.cooperation')}</Link></li>
                            </ul>
                        </div>

                        {/* Column 3: Hỗ trợ & Pháp lý */}
                        <div>
                            <h4 className="text-white font-bold text-lg mb-4 uppercase tracking-wider border-b border-slate-700 pb-2 hover:text-primary transition-colors">
                                {t('supportTitle')}
                            </h4>
                            <ul className="space-y-2 text-sm">
                                <li><Link href="/ho-tro/dieu-khoan-su-dung" className="hover:text-primary hover:underline transition-colors">{t('support.terms')}</Link></li>
                                <li><Link href="/ho-tro/cau-hoi-thuong-gap" className="hover:text-primary hover:underline transition-colors">{t('support.faq')}</Link></li>
                                <li><Link href="/ho-tro/chinh-sach-bao-mat" className="hover:text-primary hover:underline transition-colors">{t('support.privacy')}</Link></li>
                                <li><Link href="/ho-tro/chinh-sach-thanh-toan" className="hover:text-primary hover:underline transition-colors">{t('support.payment')}</Link></li>
                                <li><Link href="/ho-tro/chinh-sach-bao-hanh" className="hover:text-primary hover:underline transition-colors">{t('support.warranty')}</Link></li>
                                <li><Link href="/ho-tro/quy-trinh-ban-giao" className="hover:text-primary hover:underline transition-colors">{t('support.delivery')}</Link></li>
                                <li><Link href="/ho-tro/khieu-nai-su-co" className="hover:text-primary hover:underline transition-colors">{t('support.complaints')}</Link></li>
                                <li><Link href="/ho-tro/hoa-don-vat" className="hover:text-primary hover:underline transition-colors">{t('support.invoice')}</Link></li>
                                <li><Link href="/ho-tro/gop-y-dich-vu" className="hover:text-primary hover:underline transition-colors">{t('support.feedback')}</Link></li>
                            </ul>
                        </div>

                        {/* Column 4: Dịch vụ */}
                        <div>
                            <h4 className="text-white font-bold text-lg mb-4 uppercase tracking-wider border-b border-slate-700 pb-2 hover:text-primary transition-colors">
                                {t('services')}
                            </h4>
                            <ul className="space-y-2 text-sm">
                                <li><Link href="/dich-vu/thiet-ke-website" className="hover:text-primary hover:underline transition-colors">{t('serviceLinks.websiteDesign')}</Link></li>
                                <li><Link href="/services/app-design" className="hover:text-primary hover:underline transition-colors">{t('serviceLinks.appDesign')}</Link></li>
                                <li><Link href="/services/update-optimization" className="hover:text-primary hover:underline transition-colors">{t('serviceLinks.upgradeOptimize')}</Link></li>
                                <li><Link href="/services/website-maintenance" className="hover:text-primary hover:underline transition-colors">{t('serviceLinks.maintenance')}</Link></li>
                                <li><Link href="/services/website-operation" className="hover:text-primary hover:underline transition-colors">{t('serviceLinks.speedSecurity')}</Link></li>
                                <li><Link href="/services/api-integration" className="hover:text-primary hover:underline transition-colors">{t('serviceLinks.apiIntegration')}</Link></li>
                                <li><Link href="/services/seo" className="hover:text-primary hover:underline transition-colors">{t('serviceLinks.seo')}</Link></li>
                                <li><Link href="/services/domain-hosting" className="hover:text-primary hover:underline transition-colors">{t('serviceLinks.domainHosting')}</Link></li>
                                <li><Link href="/services/business-email" className="hover:text-primary hover:underline transition-colors">{t('serviceLinks.businessEmail')}</Link></li>
                                <li><Link href="/services/vps" className="hover:text-primary hover:underline transition-colors">{t('serviceLinks.vps')}</Link></li>
                                <li><Link href="/services/proxy" className="hover:text-primary hover:underline transition-colors">{t('serviceLinks.proxy')}</Link></li>
                            </ul>
                        </div>
                    </div>

                    {/* Copyright */}
                    <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-slate-500">
                        <p>© {new Date().getFullYear()} {settings.companyName}. All rights reserved.</p>
                        <p>{settings.supportEmail} • Hotline: {settings.hotline}</p>
                    </div>
                </div>
            </footer>

            {/* Floating Quick Contact Dock */}
            <div className="fixed bottom-20 right-4 md:bottom-6 md:right-6 z-40 flex flex-col gap-2.5 items-center">
                {/* Telegram */}
                <a
                    href={`https://t.me/${teleUser}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative w-11 h-11 md:w-12 md:h-12 rounded-2xl bg-gradient-to-br from-[#2AABEE] to-[#229ED9] flex items-center justify-center shadow-[0_8px_20px_-4px_rgba(34,158,217,0.5)] ring-1 ring-white/30 text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-4px_rgba(34,158,217,0.65)] active:scale-95"
                    aria-label="Telegram"
                >
                    <span className="absolute right-full mr-3 px-3 py-1.5 bg-slate-900/95 backdrop-blur-md text-white text-xs font-semibold rounded-lg shadow-xl border border-white/10 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none hidden md:block">
                        {isEn ? `Telegram: @${teleUser}` : `Telegram: @${teleUser}`}
                    </span>
                    <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M19.72 4.35a1.2 1.2 0 0 0-1.26-.15L3.88 10.35a1.15 1.15 0 0 0 .06 2.15l3.64 1.25 1.4 4.48a.9.9 0 0 0 1.48.38l2.14-1.97 3.7 2.73a1.2 1.2 0 0 0 1.88-.72l2.18-13.15a1.2 1.2 0 0 0-.64-1.15zm-3.11 3.1-6.56 5.93a.6.6 0 0 0-.18.35l-.32 2.25-.92-2.96a.6.6 0 0 1 .27-.7l6.94-4.38c.38-.24.79.16.47.51z" />
                    </svg>
                </a>

                {/* Zalo */}
                <a
                    href={`https://zalo.me/${cleanZalo}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden md:flex group relative w-12 h-12 rounded-2xl bg-gradient-to-br from-[#0084FF] to-[#005BE0] items-center justify-center shadow-[0_8px_20px_-4px_rgba(0,104,255,0.5)] ring-1 ring-white/30 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-4px_rgba(0,104,255,0.65)] active:scale-95"
                    aria-label="Chat Zalo"
                >
                    <span className="absolute right-full mr-3 px-3 py-1.5 bg-slate-900/95 backdrop-blur-md text-white text-xs font-semibold rounded-lg shadow-xl border border-white/10 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none">
                        Chat Zalo: {settings.hotline}
                    </span>
                    <svg className="w-8 h-8" viewBox="0 0 40 40" fill="none" aria-hidden="true">
                        <path
                            d="M20 4C11.16 4 4 10.62 4 18.78c0 4.63 2.31 8.76 5.93 11.48-.34 2.11-1.39 4.35-1.55 4.66-.21.41.09.76.53.65 2.09-.53 4.67-1.69 6.03-2.55 1.59.47 3.29.74 5.06.74 8.84 0 16-6.62 16-14.78C36 10.62 28.84 4 20 4z"
                            fill="#FFFFFF"
                        />
                        <text
                            x="20"
                            y="22.8"
                            textAnchor="middle"
                            fill="#0068FF"
                            fontSize="11.2"
                            fontWeight="800"
                            fontFamily="system-ui, -apple-system, sans-serif"
                            letterSpacing="-0.3"
                        >
                            Zalo
                        </text>
                    </svg>
                </a>

                {/* Hotline */}
                <a
                    href={`tel:${cleanPhone}`}
                    className="hidden md:flex group relative w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 items-center justify-center shadow-[0_8px_20px_-4px_rgba(16,185,129,0.5)] ring-1 ring-white/30 text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-4px_rgba(16,185,129,0.65)] active:scale-95"
                    aria-label="Hotline"
                >
                    <span className="absolute -top-1 -right-1 flex h-3 w-3 pointer-events-none">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75" />
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-300 border-2 border-white" />
                    </span>
                    <span className="absolute right-full mr-3 px-3 py-1.5 bg-slate-900/95 backdrop-blur-md text-white text-xs font-semibold rounded-lg shadow-xl border border-white/10 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none">
                        {t('consultNow')}: {settings.hotline}
                    </span>
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M15.05 5A5 5 0 0 1 19 8.95M15.05 1A9 9 0 0 1 23 8.94" />
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                </a>

                {/* Scroll To Top */}
                <button
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="group relative w-11 h-11 md:w-12 md:h-12 rounded-2xl bg-slate-900/90 hover:bg-slate-800 backdrop-blur-md flex items-center justify-center shadow-lg border border-white/15 text-slate-200 hover:text-white transition-all duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer"
                    aria-label="Scroll to top"
                >
                    <span className="absolute right-full mr-3 px-2.5 py-1 bg-slate-900/95 text-white text-xs font-medium rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none hidden md:block">
                        {t('scrollTop')}
                    </span>
                    <svg className="w-5 h-5 fill-none stroke-current stroke-2" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
                    </svg>
                </button>
            </div>
        </>
    )
}
