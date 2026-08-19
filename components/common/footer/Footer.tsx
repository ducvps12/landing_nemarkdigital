'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useTranslations } from 'next-intl'
import CTAWithForm from '@/components/common/cta/CTAWithForm'

export default function Footer() {
    const t = useTranslations('footer')
    const [email, setEmail] = useState('')

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        // Handle email submission
        console.log('Email submitted:', email)
        setEmail('')
    }

    return (
        <>
            {/* CTA Section */}
            <CTAWithForm />

            {/* Footer */}
            <footer suppressHydrationWarning className="bg-slate-900 text-slate-300 py-16 border-t border-slate-800">
                <div className="w-full px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {/* Column 1: Logo & Social */}
                        <div className="lg:col-span-1">
                            <div className="flex items-center gap-2 mb-6">
                                <img
                                    src="/logo.jpg"
                                    alt="Nemark Logo"
                                    className="w-10 h-10 rounded-lg object-cover"
                                />
                                <span className="font-display font-bold text-2xl text-white">
                                    Nemark
                                </span>
                            </div>
                            {/* Social Icons */}
                            <div className="mb-4">
                                <h4 className="text-white font-bold text-sm mb-3 uppercase tracking-wider">
                                    {t('connectTitle')}
                                </h4>
                                <div className="flex gap-3 mb-4">
                                    <Link href="#" className="w-10 h-10 bg-slate-700 rounded-lg flex items-center justify-center hover:bg-primary transition-all hover:scale-110" title="Facebook">
                                        <span className="material-icons text-base">facebook</span>
                                    </Link>
                                    <Link href="https://zalo.me/0566229321" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-slate-700 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-all hover:scale-110" title="Zalo Support: 0566229321">
                                        <span className="material-icons text-base">chat</span>
                                    </Link>
                                    <Link href="https://t.me/apicodex777_bot" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-slate-700 rounded-lg flex items-center justify-center hover:bg-sky-500 transition-all hover:scale-110" title="Telegram Bot: @apicodex777_bot">
                                        <span className="material-icons text-base">send</span>
                                    </Link>
                                    <Link href="https://nemarkdigital.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-slate-700 rounded-lg flex items-center justify-center hover:bg-primary transition-all hover:scale-110" title="Website">
                                        <span className="material-icons text-base">language</span>
                                    </Link>
                                </div>

                                {/* Support Direct Info */}
                                <div className="bg-slate-800/80 border border-slate-700/80 rounded-xl p-3 text-xs space-y-2">
                                    <p className="text-slate-300 font-semibold text-xs border-b border-slate-700 pb-1 flex items-center gap-1.5">
                                        <span className="material-icons text-primary text-sm">support_agent</span>
                                        Tư vấn & Hỗ trợ kỹ thuật:
                                    </p>
                                    <div className="flex items-center gap-2 text-slate-300 hover:text-white">
                                        <span className="material-icons text-blue-400 text-sm">chat</span>
                                        <span>Zalo / Phone:</span>
                                        <a href="https://zalo.me/0566229321" target="_blank" rel="noopener noreferrer" className="text-blue-400 font-bold hover:underline">0566 229 321</a>
                                    </div>
                                    <div className="flex items-center gap-2 text-slate-300 hover:text-white">
                                        <span className="material-icons text-sky-400 text-sm">smart_toy</span>
                                        <span>Telegram Bot:</span>
                                        <a href="https://t.me/apicodex777_bot" target="_blank" rel="noopener noreferrer" className="text-sky-400 font-bold hover:underline">@apicodex777_bot</a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Column 2: Thông tin */}
                        <div>
                            <h4 className="text-white font-bold text-lg mb-4 uppercase tracking-wider border-b border-slate-700 pb-2 hover:text-primary transition-colors cursor-pointer">
                                {t('infoTitle')}
                            </h4>
                            <ul className="space-y-2 text-sm">
                                <li><Link href="/about" className="hover:text-primary hover:underline transition-colors">{t('info.about')}</Link></li>
                                <li><Link href="/about#team" className="hover:text-primary hover:underline transition-colors">{t('info.experts')}</Link></li>
                                <li><Link href="/about#partners" className="hover:text-primary hover:underline transition-colors">{t('info.partners')}</Link></li>
                                <li><Link href="/careers" className="hover:text-primary hover:underline transition-colors">{t('info.careers')}</Link></li>
                                <li><Link href="#cta" className="hover:text-primary hover:underline transition-colors">{t('info.cooperation')}</Link></li>
                            </ul>
                        </div>

                        {/* Column 3: Hỗ trợ */}
                        <div>
                            <h4 className="text-white font-bold text-lg mb-4 uppercase tracking-wider border-b border-slate-700 pb-2 hover:text-primary transition-colors cursor-pointer">
                                {t('supportTitle')}
                            </h4>
                            <ul className="space-y-2 text-sm">
                                <li><Link href="/ho-tro/chinh-sach-bao-mat" className="hover:text-primary hover:underline transition-colors">{t('support.privacy')}</Link></li>
                                <li><Link href="/ho-tro/chinh-sach-thanh-toan" className="hover:text-primary hover:underline transition-colors">{t('support.payment')}</Link></li>
                                <li><Link href="/ho-tro/chinh-sach-bao-hanh" className="hover:text-primary hover:underline transition-colors">{t('support.warranty')}</Link></li>
                                <li><Link href="/ho-tro/quy-trinh-ban-giao" className="hover:text-primary hover:underline transition-colors">{t('support.delivery')}</Link></li>
                                <li><Link href="/ho-tro/khieu-nai-su-co" className="hover:text-primary hover:underline transition-colors">{t('support.complaints')}</Link></li>
                                <li><Link href="/ho-tro/hoa-don-vat" className="hover:text-primary hover:underline transition-colors">{t('support.invoice')}</Link></li>
                                <li><Link href="/ho-tro/gop-y-dich-vu" className="hover:text-primary hover:underline transition-colors">{t('support.feedback')}</Link></li>
                            </ul>
                        </div>

                        {/* Column 4: Dịch vụ (Services) */}
                        <div>
                            <h4 className="text-white font-bold text-lg mb-4 uppercase tracking-wider border-b border-slate-700 pb-2 hover:text-primary transition-colors cursor-pointer">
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

                    {/* Bộ Công Thương Badge */}
                    <div className="border-t border-slate-800 mt-12 pt-8 flex justify-center">
                        <a
                            href="http://online.gov.vn/Home/WebDetails/118498"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-3 bg-slate-800 hover:bg-slate-700 border border-slate-600 rounded-lg px-5 py-3 transition-colors group"
                        >
                            <img
                                src="/images/bocongthuong.png"
                                alt="Đã thông báo Bộ Công Thương"
                                className="h-10 w-auto"
                                onError={(e) => {
                                    // Fallback if image doesn't exist - show icon instead
                                    const target = e.target as HTMLImageElement;
                                    target.style.display = 'none';
                                }}
                            />
                            <div className="text-left">
                                <p className="text-xs text-slate-400">Website đã thông báo với</p>
                                <p className="text-sm font-semibold text-white group-hover:text-primary transition-colors">BỘ CÔNG THƯƠNG</p>
                            </div>
                        </a>
                    </div>

                    {/* Copyright */}
                    <div className="mt-6 text-center text-sm text-slate-500">
                        <p>{t('copyright')}</p>
                    </div>
                </div>
            </footer>

            {/* Floating Action Buttons */}
            <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
                {/* Telegram Bot */}
                <Link
                    href="https://t.me/apicodex777_bot"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative w-14 h-14 bg-sky-500 rounded-full flex items-center justify-center shadow-lg hover:bg-sky-600 transition-colors text-white"
                >
                    <span className="absolute right-full mr-4 bg-slate-800 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                        Telegram: @apicodex777_bot
                    </span>
                    <span className="material-icons text-3xl">send</span>
                </Link>

                {/* Zalo Chat */}
                <Link
                    href="https://zalo.me/0566229321"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center shadow-lg hover:bg-blue-700 transition-colors text-white"
                >
                    <span className="absolute right-full mr-4 bg-slate-800 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                        Chat Zalo
                    </span>
                    <span className="material-icons text-3xl">chat</span>
                </Link>

                {/* Phone */}
                <Link
                    href="tel:0566229321"
                    className="group relative w-14 h-14 bg-primary rounded-full flex items-center justify-center shadow-lg hover:bg-primary-dark transition-all text-white animate-pulse hover:animate-none"
                >
                    <span className="absolute right-full mr-4 bg-slate-800 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                        {t('consultNow')}
                    </span>
                    <span className="material-icons text-3xl">phone_in_talk</span>
                </Link>

                {/* Scroll to Top */}
                <button
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center shadow-md hover:bg-slate-600 transition-colors text-slate-300"
                    aria-label="Scroll to top"
                >
                    <span className="material-icons">arrow_upward</span>
                </button>
            </div>
        </>
    )
}
