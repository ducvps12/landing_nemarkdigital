'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useTranslations } from 'next-intl'
import LanguageSwitcher from './LanguageSwitcher'

interface HeaderProps {
    onOpenContactModal: () => void
}

export default function Header({ onOpenContactModal }: HeaderProps) {
    const t = useTranslations('header')
    const [isScrolled, setIsScrolled] = useState(false)
    const [showServicesMenu, setShowServicesMenu] = useState(false)
    const [showStartupMenu, setShowStartupMenu] = useState(false)
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    // Mobile menu accordion states
    const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
    const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false)
    const [mobileStartupOpen, setMobileStartupOpen] = useState(false)
    const [mobileBlogOpen, setMobileBlogOpen] = useState(false)

    useEffect(() => {
        // Scroll observer for header background - checks if banner is in view
        const heroSection = document.querySelector('[data-hero]')
        if (heroSection) {
            const observer = new IntersectionObserver(
                (entries) => {
                    setIsScrolled(!entries[0]?.isIntersecting)
                },
                { threshold: 0.2 }
            )
            observer.observe(heroSection)
            return () => observer.disconnect()
        } else {
            setIsScrolled(true)
        }
    }, [])

    return (
        <header
            suppressHydrationWarning
            className="fixed w-full top-0 z-50 transition-all duration-300 bg-white shadow-lg border-b border-gray-200"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    {/* Logo */}
                    <Link href="/" className="shrink-0 flex items-center gap-2 cursor-pointer">
                        <img
                            src="/logo.jpg"
                            alt="Nemark Logo"
                            className="w-10 h-10 rounded-lg object-cover"
                        />
                        <span className="font-display font-bold text-2xl tracking-tight transition-colors text-primary-dark">
                            Nemark
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center gap-8">
                        <Link
                            href="/about"
                            className="text-sm font-bold transition-colors hover:text-primary hover:underline text-primary-dark uppercase"
                        >
                            {t('about')}
                        </Link>

                        <div
                            className="relative group"
                            onMouseEnter={() => setShowServicesMenu(true)}
                            onMouseLeave={() => setShowServicesMenu(false)}
                        >
                            <button className="flex items-center text-sm font-bold transition-colors hover:text-primary hover:underline text-primary-dark uppercase">
                                <span>{t('services')}</span>
                                <span className="material-icons-outlined text-base ml-1">expand_more</span>
                            </button>
                            <div className={`absolute left-1/2 -translate-x-1/2 top-full mt-0 w-[720px] bg-slate-800 rounded-xl shadow-xl border border-slate-700 p-6 transition-all duration-200 origin-top ${showServicesMenu ? 'opacity-100 translate-y-0 visible' : 'opacity-0 translate-y-2 invisible'
                                }`}>
                                <div className="grid grid-cols-2 gap-6">
                                    <div>
                                        <h4 className="font-display font-bold text-white mb-3 text-sm uppercase tracking-wider">{t('servicesMenu.servicesTitle')}</h4>
                                        <ul className="space-y-2">
                                            <li><Link href="#" className="block text-base text-white hover:text-primary hover:underline font-bold">{t('servicesMenu.webAppDesign')}</Link></li>
                                            <li><Link href="/dich-vu/thiet-ke-website" className="block text-sm text-slate-300 hover:text-primary hover:underline">{t('servicesMenu.websiteDesign')}</Link></li>
                                            <li><Link href="/services/app-design" className="block text-sm text-slate-300 hover:text-primary hover:underline">{t('servicesMenu.appDesign')}</Link></li>
                                            <li><Link href="#" className="block text-base text-white hover:text-primary hover:underline font-bold">{t('servicesMenu.websiteSolutions')}</Link></li>
                                            <li><Link href="/services/update-optimization" className="block text-sm text-slate-300 hover:text-primary hover:underline">{t('servicesMenu.upgradeOptimize')}</Link></li>
                                            <li><Link href="/services/website-maintenance" className="block text-sm text-slate-300 hover:text-primary hover:underline">{t('servicesMenu.maintenance')}</Link></li>
                                            <li><Link href="/services/website-operation" className="block text-sm text-slate-300 hover:text-primary hover:underline">{t('servicesMenu.speedSecurity')}</Link></li>
                                            <li><Link href="/services/api-integration" className="block text-sm text-slate-300 hover:text-primary hover:underline">{t('servicesMenu.apiIntegration')}</Link></li>
                                        </ul>
                                    </div>
                                    <div>
                                        <ul className="space-y-2">
                                            <li><Link href="#" className="block text-base text-white hover:text-primary hover:underline font-bold">{t('servicesMenu.seoMarketing')}</Link></li>
                                            <li><Link href="/services/seo" className="block text-sm text-slate-300 hover:text-primary hover:underline">{t('servicesMenu.seoOverall')}</Link></li>
                                            <li><Link href="#" className="block text-sm text-slate-300 hover:text-primary hover:underline">{t('servicesMenu.seoAudit')}</Link></li>
                                            <li><Link href="#" className="block text-base text-white hover:text-primary hover:underline font-bold">{t('servicesMenu.infrastructure')}</Link></li>
                                            <li><Link href="/services/domain-hosting" className="block text-sm text-slate-300 hover:text-primary hover:underline">{t('servicesMenu.domainHosting')}</Link></li>
                                            <li><Link href="/services/business-email" className="block text-sm text-slate-300 hover:text-primary hover:underline">{t('servicesMenu.businessEmail')}</Link></li>
                                            <li><Link href="/services/vps" className="block text-sm text-slate-300 hover:text-primary hover:underline">{t('servicesMenu.vps')}</Link></li>
                                            <li><Link href="/services/proxy" className="block text-sm text-slate-300 hover:text-primary hover:underline">{t('servicesMenu.proxy')}</Link></li>
                                            <li><Link href="/services/infra-management" className="block text-sm text-slate-300 hover:text-primary hover:underline">{t('servicesMenu.infraManagement')}</Link></li>
                                            <li><Link href="/services/system-security" className="block text-sm text-slate-300 hover:text-primary hover:underline">{t('servicesMenu.systemSecurity')}</Link></li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Startup Solutions Menu */}
                        <div
                            className="relative group"
                            onMouseEnter={() => setShowStartupMenu(true)}
                            onMouseLeave={() => setShowStartupMenu(false)}
                        >
                            <button className="flex items-center text-sm font-bold transition-colors hover:text-primary hover:underline text-primary-dark uppercase">
                                <span>{t('solutions')}</span>
                                <span className="material-icons-outlined text-base ml-1">expand_more</span>
                            </button>
                            <div className={`absolute left-1/2 -translate-x-1/2 top-full mt-0 w-[360px] bg-slate-800 rounded-xl shadow-xl border border-slate-700 p-6 transition-all duration-200 origin-top ${showStartupMenu ? 'opacity-100 translate-y-0 visible' : 'opacity-0 translate-y-2 invisible'
                                }`}>
                                <ul className="space-y-2">
                                    <li><Link href="/solutions/sme" className="block text-sm text-slate-300 hover:text-primary hover:underline font-bold">{t('solutionsMenu.sme')}</Link></li>
                                    <li><Link href="/solutions/startup" className="block text-sm text-slate-300 hover:text-primary hover:underline font-bold">{t('solutionsMenu.startup')}</Link></li>
                                    <li><Link href="/solutions/online-sales" className="block text-sm text-slate-300 hover:text-primary hover:underline font-bold">{t('solutionsMenu.onlineSales')}</Link></li>
                                    <li><Link href="/solutions/digital-conversion" className="block text-sm text-slate-300 hover:text-primary hover:underline font-bold">{t('solutionsMenu.digitalConversion')}</Link></li>
                                    <li><Link href="/solutions/digital-branding" className="block text-sm text-slate-300 hover:text-primary hover:underline font-bold">{t('solutionsMenu.digitalBranding')}</Link></li>
                                </ul>
                            </div>
                        </div>

                        <Link href="/projects" className="text-sm font-bold transition-colors hover:text-primary hover:underline text-primary-dark uppercase">
                            {t('projects')}
                        </Link>
                        <Link href="/careers" className="text-sm font-bold transition-colors hover:text-primary hover:underline text-primary-dark uppercase">
                            {t('careers')}
                        </Link>
                        <Link href="/news" className="text-sm font-bold transition-colors hover:text-primary hover:underline text-primary-dark uppercase">
                            {t('news')}
                        </Link>
                    </nav>

                    {/* Right Actions */}
                    <div className="flex items-center gap-3">
                        {/* Language Switcher */}
                        <div className="hidden sm:block">
                            <LanguageSwitcher />
                        </div>
                        {/* CTA Button */}
                        <button
                            onClick={onOpenContactModal}
                            className="hidden sm:inline-flex items-center justify-center gap-2 px-5 py-2.5 border border-transparent text-sm font-medium rounded-full text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-all cursor-pointer"
                        >
                            <span className="material-icons-outlined text-base">phone_in_talk</span>
                            <span className="uppercase">{t('contact')}</span>
                        </button>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="lg:hidden p-2 rounded-md text-primary-dark"
                        >
                            <span className="material-icons-outlined">menu</span>
                        </button>
                    </div>
                </div>

                {/* Mobile Menu - Full Screen Overlay */}
                {mobileMenuOpen && (
                    <div className="lg:hidden fixed inset-0 bg-white z-50 overflow-y-auto">
                        {/* Header with close button */}
                        <div className="flex justify-end items-center p-4">
                            <button
                                onClick={() => setMobileMenuOpen(false)}
                                className="p-2 text-slate-600 hover:text-slate-900"
                            >
                                <span className="material-icons-outlined text-3xl">close</span>
                            </button>
                        </div>


                        {/* Menu Items */}
                        <nav className="px-6 pt-4 space-y-1">
                            {/* TRANG CHỦ */}
                            <Link href="/" className="block text-sm font-medium text-slate-500 uppercase tracking-wide py-3" onClick={() => setMobileMenuOpen(false)}>{t('home')}</Link>

                            {/* GIỚI THIỆU */}
                            <Link href="/about" className="block text-sm font-medium text-slate-500 uppercase tracking-wide py-3" onClick={() => setMobileMenuOpen(false)}>{t('about')}</Link>

                            {/* DỊCH VỤ - Chỉ dịch vụ */}
                            <div>
                                <button onClick={() => setMobileServicesOpen(!mobileServicesOpen)} className="w-full flex items-center justify-between text-sm font-medium text-slate-500 uppercase tracking-wide py-3">
                                    <span>{t('mobileMenu.services')}</span>
                                    <span className={`material-icons-outlined text-lg transition-transform duration-200 ${mobileServicesOpen ? 'rotate-180' : ''}`}>expand_more</span>
                                </button>
                                {mobileServicesOpen && (
                                    <div className="pl-4 space-y-2 pb-2">
                                        <Link href="/dich-vu/thiet-ke-website" className="block text-sm text-slate-500 py-2" onClick={() => setMobileMenuOpen(false)}>{t('servicesMenu.websiteDesign')}</Link>
                                        <Link href="/services/app-design" className="block text-sm text-slate-500 py-2" onClick={() => setMobileMenuOpen(false)}>{t('servicesMenu.appDesign')}</Link>
                                        <Link href="/services/seo" className="block text-sm text-slate-500 py-2" onClick={() => setMobileMenuOpen(false)}>{t('servicesMenu.seoOverall')}</Link>
                                        <Link href="/services/domain-hosting" className="block text-sm text-slate-500 py-2" onClick={() => setMobileMenuOpen(false)}>{t('servicesMenu.domainHosting')}</Link>
                                        <Link href="/services/business-email" className="block text-sm text-slate-500 py-2" onClick={() => setMobileMenuOpen(false)}>{t('servicesMenu.businessEmail')}</Link>
                                        <Link href="/services/vps" className="block text-sm text-slate-500 py-2" onClick={() => setMobileMenuOpen(false)}>{t('servicesMenu.vps')}</Link>
                                        <Link href="/services/proxy" className="block text-sm text-slate-500 py-2" onClick={() => setMobileMenuOpen(false)}>{t('servicesMenu.proxy')}</Link>
                                        <Link href="/services/infra-management" className="block text-sm text-slate-500 py-2" onClick={() => setMobileMenuOpen(false)}>{t('servicesMenu.infraManagement')}</Link>
                                        <Link href="/services/system-security" className="block text-sm text-slate-500 py-2" onClick={() => setMobileMenuOpen(false)}>{t('servicesMenu.systemSecurity')}</Link>
                                    </div>
                                )}
                            </div>

                            {/* GIẢI PHÁP - Các giải pháp */}
                            <div>
                                <button onClick={() => setMobileSolutionsOpen(!mobileSolutionsOpen)} className="w-full flex items-center justify-between text-sm font-medium text-slate-500 uppercase tracking-wide py-3">
                                    <span>{t('mobileMenu.solutions')}</span>
                                    <span className={`material-icons-outlined text-lg transition-transform duration-200 ${mobileSolutionsOpen ? 'rotate-180' : ''}`}>expand_more</span>
                                </button>
                                {mobileSolutionsOpen && (
                                    <div className="pl-4 space-y-2 pb-2">
                                        <Link href="/services/update-optimization" className="block text-sm text-slate-500 py-2" onClick={() => setMobileMenuOpen(false)}>{t('servicesMenu.upgradeOptimize')}</Link>
                                        <Link href="/services/website-maintenance" className="block text-sm text-slate-500 py-2" onClick={() => setMobileMenuOpen(false)}>{t('servicesMenu.maintenance')}</Link>
                                        <Link href="/services/website-operation" className="block text-sm text-slate-500 py-2" onClick={() => setMobileMenuOpen(false)}>{t('servicesMenu.speedSecurity')}</Link>
                                        <Link href="/services/api-integration" className="block text-sm text-slate-500 py-2" onClick={() => setMobileMenuOpen(false)}>{t('servicesMenu.apiIntegration')}</Link>
                                        <Link href="/solutions/sme" className="block text-sm text-slate-500 py-2" onClick={() => setMobileMenuOpen(false)}>{t('solutionsMenu.sme')}</Link>
                                        <Link href="/solutions/startup" className="block text-sm text-slate-500 py-2" onClick={() => setMobileMenuOpen(false)}>{t('solutionsMenu.startup')}</Link>
                                        <Link href="/solutions/online-sales" className="block text-sm text-slate-500 py-2" onClick={() => setMobileMenuOpen(false)}>{t('solutionsMenu.onlineSales')}</Link>
                                        <Link href="/solutions/digital-conversion" className="block text-sm text-slate-500 py-2" onClick={() => setMobileMenuOpen(false)}>{t('solutionsMenu.digitalConversion')}</Link>
                                        <Link href="/solutions/digital-branding" className="block text-sm text-slate-500 py-2" onClick={() => setMobileMenuOpen(false)}>{t('solutionsMenu.digitalBranding')}</Link>
                                    </div>
                                )}
                            </div>

                            {/* DỰ ÁN */}
                            <Link href="/projects" className="block text-sm font-medium text-slate-500 uppercase tracking-wide py-3" onClick={() => setMobileMenuOpen(false)}>{t('projects')}</Link>

                            {/* BLOG K-TECH */}
                            <div>
                                <button onClick={() => setMobileBlogOpen(!mobileBlogOpen)} className="w-full flex items-center justify-between text-sm font-medium text-slate-500 uppercase tracking-wide py-3">
                                    <span>{t('mobileMenu.blog')}</span>
                                    <span className={`material-icons-outlined text-lg transition-transform duration-200 ${mobileBlogOpen ? 'rotate-180' : ''}`}>expand_more</span>
                                </button>
                                {mobileBlogOpen && (
                                    <div className="pl-4 space-y-2 pb-2">
                                        <Link href="/news" className="block text-sm text-slate-500 py-2" onClick={() => setMobileMenuOpen(false)}>{t('mobileMenu.newsLink')}</Link>
                                        <Link href="/careers" className="block text-sm text-slate-500 py-2" onClick={() => setMobileMenuOpen(false)}>{t('mobileMenu.careersLink')}</Link>
                                    </div>
                                )}
                            </div>

                            {/* LIÊN HỆ */}
                            <button onClick={() => { setMobileMenuOpen(false); onOpenContactModal(); }} className="block w-full text-left text-sm font-medium text-slate-500 uppercase tracking-wide py-3">{t('contactUs')}</button>
                        </nav>

                    </div>
                )}
            </div>
        </header>
    )
}
