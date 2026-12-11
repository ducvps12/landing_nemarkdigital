'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { useTranslations } from 'next-intl'
import LanguageSwitcher from './LanguageSwitcher'
import { useSiteSettings } from '@/components/common/providers/SiteSettingsProvider'
import {
    Menu,
    X,
    ChevronDown,
    Phone,
    Home,
    Info,
    Layers,
    Lightbulb,
    FolderGit2,
    LayoutGrid,
    Newspaper,
    Sparkles,
    MessageCircle,
    CheckCircle2
} from 'lucide-react'

interface HeaderProps {
    onOpenContactModal: () => void
}

export default function Header({ onOpenContactModal }: HeaderProps) {
    const t = useTranslations('header')
    const { settings } = useSiteSettings()
    const cleanPhone = (settings.hotline || '0566229321').replace(/[^0-9]/g, '')
    const cleanZalo = (settings.zaloPhone || settings.hotline || '0566229321').replace(/[^0-9]/g, '')
    const [isScrolled, setIsScrolled] = useState(false)
    const [hoveredMenu, setHoveredMenu] = useState<'services' | 'startup' | null>(null)
    const [pinnedMenu, setPinnedMenu] = useState<'services' | 'startup' | null>(null)
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
    const desktopNavRef = useRef<HTMLElement>(null)

    const showServicesMenu = pinnedMenu === 'services' || (pinnedMenu === null && hoveredMenu === 'services')
    const showStartupMenu = pinnedMenu === 'startup' || (pinnedMenu === null && hoveredMenu === 'startup')

    const clearCloseTimer = () => {
        if (closeTimerRef.current) {
            clearTimeout(closeTimerRef.current)
            closeTimerRef.current = null
        }
    }

    const handleMenuMouseEnter = (menu: 'services' | 'startup') => {
        clearCloseTimer()
        if (pinnedMenu === null) {
            setHoveredMenu(menu)
        }
    }

    const handleMenuMouseLeave = () => {
        if (pinnedMenu !== null) return
        clearCloseTimer()
        closeTimerRef.current = setTimeout(() => {
            setHoveredMenu(null)
        }, 220)
    }

    const handleMenuToggleClick = (menu: 'services' | 'startup') => {
        clearCloseTimer()
        if (pinnedMenu === menu) {
            setPinnedMenu(null)
            setHoveredMenu(null)
        } else {
            setPinnedMenu(menu)
            setHoveredMenu(null)
        }
    }

    const closeDesktopMenus = () => {
        clearCloseTimer()
        setPinnedMenu(null)
        setHoveredMenu(null)
    }

    // Mobile menu accordion states
    const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
    const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false)

    // Close pinned/open desktop dropdown on click outside or Escape key
    useEffect(() => {
        const handlePointerDown = (e: MouseEvent) => {
            if (desktopNavRef.current && !desktopNavRef.current.contains(e.target as Node)) {
                setPinnedMenu(null)
                setHoveredMenu(null)
            }
        }
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setPinnedMenu(null)
                setHoveredMenu(null)
            }
        }
        document.addEventListener('mousedown', handlePointerDown)
        window.addEventListener('keydown', handleEsc)
        return () => {
            clearCloseTimer()
            document.removeEventListener('mousedown', handlePointerDown)
            window.removeEventListener('keydown', handleEsc)
        }
    }, [])

    useEffect(() => {
        // Scroll observer for header background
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

    // Prevent body scroll when mobile drawer is open
    useEffect(() => {
        if (mobileMenuOpen) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = 'unset'
        }
        return () => {
            document.body.style.overflow = 'unset'
        }
    }, [mobileMenuOpen])

    // Close mobile drawer on Escape key
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && mobileMenuOpen) {
                setMobileMenuOpen(false)
            }
        }
        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [mobileMenuOpen])

    return (
        <header
            suppressHydrationWarning
            className={`fixed w-full top-0 z-50 transition-all duration-300 ${
                isScrolled
                    ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-slate-200/80'
                    : 'bg-white shadow-sm border-b border-slate-100'
            }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16 sm:h-20 gap-2">
                    
                    {/* Left Section: Mobile Sidebar Button + Brand Logo */}
                    <div className="flex items-center gap-2 sm:gap-4 min-w-0">
                        {/* Mobile Sidebar Hamburger Button (Placed on the LEFT) */}
                        <button
                            type="button"
                            onClick={() => setMobileMenuOpen(true)}
                            aria-label={t('openMenu')}
                            className="lg:hidden p-1.5 sm:p-2 rounded-xl text-slate-700 hover:text-primary hover:bg-slate-100 active:scale-95 transition-all border border-slate-200/80 bg-slate-50/70 shadow-2xs shrink-0"
                        >
                            <Menu className="w-5 h-5 text-slate-800" />
                        </button>

                        {/* Brand Logo */}
                        <Link href="/" className="shrink-0 flex items-center gap-1.5 sm:gap-2.5 cursor-pointer group">
                            <img
                                src="/logo.jpg"
                                alt="Nemark Logo"
                                className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl object-cover shadow-xs border border-slate-200/60 group-hover:scale-105 transition-transform"
                            />
                            <div className="flex flex-col">
                                <span className="font-display font-black text-[15px] sm:text-2xl tracking-tight text-slate-900 group-hover:text-primary transition-colors leading-tight">
                                    Nemark
                                </span>
                                <span className="hidden sm:block text-[9px] uppercase tracking-wider font-semibold text-slate-400 -mt-0.5">
                                    Digital Agency
                                </span>
                            </div>
                        </Link>
                    </div>

                    {/* Center: Desktop Navigation */}
                    <nav ref={desktopNavRef} className="hidden lg:flex items-center gap-7 xl:gap-8">
                        <Link
                            href="/about"
                            onClick={closeDesktopMenus}
                            className="text-sm font-bold transition-colors hover:text-primary text-slate-800 uppercase tracking-wide"
                        >
                            {t('about')}
                        </Link>

                        {/* Desktop Services Menu */}
                        <div
                            className="relative"
                            onMouseEnter={() => handleMenuMouseEnter('services')}
                            onMouseLeave={handleMenuMouseLeave}
                        >
                            <button
                                type="button"
                                aria-expanded={showServicesMenu}
                                aria-haspopup="true"
                                onClick={() => handleMenuToggleClick('services')}
                                className={`flex items-center gap-1 text-sm font-bold transition-colors hover:text-primary uppercase tracking-wide py-2 cursor-pointer ${
                                    showServicesMenu ? 'text-primary' : 'text-slate-800'
                                }`}
                            >
                                <span>{t('services')}</span>
                                <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform duration-200 ${showServicesMenu ? 'rotate-180 text-primary' : ''}`} />
                            </button>
                            <div
                                onClick={(e) => {
                                    if ((e.target as HTMLElement).closest('a')) closeDesktopMenus()
                                }}
                                className={`absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[min(720px,calc(100vw-2rem))] transition-all duration-200 origin-top ${showServicesMenu ? 'opacity-100 translate-y-0 visible' : 'opacity-0 translate-y-2 invisible pointer-events-none'
                                }`}
                            >
                                <div className="bg-white rounded-2xl shadow-2xl shadow-slate-900/15 border border-slate-200 p-6">
                                    <div className="grid grid-cols-2 gap-6">
                                        <div>
                                            <div className="flex items-center gap-2 pb-2.5 mb-3 border-b border-slate-100">
                                                <Sparkles className="w-4 h-4 text-primary" />
                                                <h4 className="font-display font-bold text-slate-900 text-xs uppercase tracking-wider">{t('servicesMenu.servicesTitle')}</h4>
                                            </div>
                                            <ul className="space-y-1">
                                                <li><Link href="/dich-vu/thiet-ke-website" className="block text-sm text-slate-900 hover:text-primary-dark font-bold px-2.5 py-1 rounded-lg hover:bg-blue-50/80 transition-colors">{t('servicesMenu.webAppDesign')}</Link></li>
                                                <li><Link href="/dich-vu/thiet-ke-website" className="block text-xs text-slate-600 hover:text-primary-dark px-4 py-1 rounded-lg hover:bg-slate-50 transition-colors">{t('servicesMenu.websiteDesign')}</Link></li>
                                                <li><Link href="/services/app-design" className="block text-xs text-slate-600 hover:text-primary-dark px-4 py-1 rounded-lg hover:bg-slate-50 transition-colors">{t('servicesMenu.appDesign')}</Link></li>
                                                <li><Link href="/services/update-optimization" className="block text-sm text-slate-900 hover:text-primary-dark font-bold mt-2 px-2.5 py-1 rounded-lg hover:bg-blue-50/80 transition-colors">{t('servicesMenu.websiteSolutions')}</Link></li>
                                                <li><Link href="/services/update-optimization" className="block text-xs text-slate-600 hover:text-primary-dark px-4 py-1 rounded-lg hover:bg-slate-50 transition-colors">{t('servicesMenu.upgradeOptimize')}</Link></li>
                                                <li><Link href="/services/website-maintenance" className="block text-xs text-slate-600 hover:text-primary-dark px-4 py-1 rounded-lg hover:bg-slate-50 transition-colors">{t('servicesMenu.maintenance')}</Link></li>
                                                <li><Link href="/services/website-operation" className="block text-xs text-slate-600 hover:text-primary-dark px-4 py-1 rounded-lg hover:bg-slate-50 transition-colors">{t('servicesMenu.speedSecurity')}</Link></li>
                                                <li><Link href="/services/api-integration" className="block text-xs text-slate-600 hover:text-primary-dark px-4 py-1 rounded-lg hover:bg-slate-50 transition-colors">{t('servicesMenu.apiIntegration')}</Link></li>
                                            </ul>
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-2 pb-2.5 mb-3 border-b border-slate-100">
                                                <Layers className="w-4 h-4 text-primary" />
                                                <h4 className="font-display font-bold text-slate-900 text-xs uppercase tracking-wider">{t('servicesMenu.seoMarketing')} & {t('servicesMenu.infrastructure')}</h4>
                                            </div>
                                            <ul className="space-y-1">
                                                <li><Link href="/services/seo" className="block text-xs text-slate-700 font-medium hover:text-primary-dark px-2.5 py-1.5 rounded-lg hover:bg-blue-50/80 transition-colors">{t('servicesMenu.seoOverall')}</Link></li>
                                                <li><Link href="/services/domain-hosting" className="block text-xs text-slate-700 font-medium hover:text-primary-dark px-2.5 py-1.5 rounded-lg hover:bg-blue-50/80 transition-colors">{t('servicesMenu.domainHosting')}</Link></li>
                                                <li><Link href="/services/business-email" className="block text-xs text-slate-700 font-medium hover:text-primary-dark px-2.5 py-1.5 rounded-lg hover:bg-blue-50/80 transition-colors">{t('servicesMenu.businessEmail')}</Link></li>
                                                <li><Link href="/services/vps" className="block text-xs text-slate-700 font-medium hover:text-primary-dark px-2.5 py-1.5 rounded-lg hover:bg-blue-50/80 transition-colors">{t('servicesMenu.vps')}</Link></li>
                                                <li><Link href="/services/proxy" className="block text-xs text-slate-700 font-medium hover:text-primary-dark px-2.5 py-1.5 rounded-lg hover:bg-blue-50/80 transition-colors">{t('servicesMenu.proxy')}</Link></li>
                                                <li><Link href="/services/infra-management" className="block text-xs text-slate-700 font-medium hover:text-primary-dark px-2.5 py-1.5 rounded-lg hover:bg-blue-50/80 transition-colors">{t('servicesMenu.infraManagement')}</Link></li>
                                                <li><Link href="/services/system-security" className="block text-xs text-slate-700 font-medium hover:text-primary-dark px-2.5 py-1.5 rounded-lg hover:bg-blue-50/80 transition-colors">{t('servicesMenu.systemSecurity')}</Link></li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Desktop Startup Solutions Menu */}
                        <div
                            className="relative"
                            onMouseEnter={() => handleMenuMouseEnter('startup')}
                            onMouseLeave={handleMenuMouseLeave}
                        >
                            <button
                                type="button"
                                aria-expanded={showStartupMenu}
                                aria-haspopup="true"
                                onClick={() => handleMenuToggleClick('startup')}
                                className={`flex items-center gap-1 text-sm font-bold transition-colors hover:text-primary uppercase tracking-wide py-2 cursor-pointer ${
                                    showStartupMenu ? 'text-primary' : 'text-slate-800'
                                }`}
                            >
                                <span>{t('solutions')}</span>
                                <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform duration-200 ${showStartupMenu ? 'rotate-180 text-primary' : ''}`} />
                            </button>
                            <div
                                onClick={(e) => {
                                    if ((e.target as HTMLElement).closest('a')) closeDesktopMenus()
                                }}
                                className={`absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[360px] transition-all duration-200 origin-top ${showStartupMenu ? 'opacity-100 translate-y-0 visible' : 'opacity-0 translate-y-2 invisible pointer-events-none'
                                }`}
                            >
                                <div className="bg-white rounded-2xl shadow-2xl shadow-slate-900/15 border border-slate-200 p-5">
                                    <div className="flex items-center gap-2 pb-2.5 mb-3 border-b border-slate-100">
                                        <Lightbulb className="w-4 h-4 text-primary" />
                                        <h4 className="font-display font-bold text-slate-900 text-xs uppercase tracking-wider">{t('solutions')}</h4>
                                    </div>
                                    <ul className="space-y-1.5">
                                        <li><Link href="/solutions/sme" className="block text-xs font-semibold text-slate-700 hover:text-primary-dark hover:bg-blue-50/80 px-3 py-2 rounded-lg transition-colors">{t('solutionsMenu.sme')}</Link></li>
                                        <li><Link href="/solutions/startup" className="block text-xs font-semibold text-slate-700 hover:text-primary-dark hover:bg-blue-50/80 px-3 py-2 rounded-lg transition-colors">{t('solutionsMenu.startup')}</Link></li>
                                        <li><Link href="/solutions/online-sales" className="block text-xs font-semibold text-slate-700 hover:text-primary-dark hover:bg-blue-50/80 px-3 py-2 rounded-lg transition-colors">{t('solutionsMenu.onlineSales')}</Link></li>
                                        <li><Link href="/solutions/digital-conversion" className="block text-xs font-semibold text-slate-700 hover:text-primary-dark hover:bg-blue-50/80 px-3 py-2 rounded-lg transition-colors">{t('solutionsMenu.digitalConversion')}</Link></li>
                                        <li><Link href="/solutions/digital-branding" className="block text-xs font-semibold text-slate-700 hover:text-primary-dark hover:bg-blue-50/80 px-3 py-2 rounded-lg transition-colors">{t('solutionsMenu.digitalBranding')}</Link></li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <Link href="/mau-website" onClick={closeDesktopMenus} className="text-sm font-bold transition-colors hover:text-primary text-slate-800 uppercase tracking-wide whitespace-nowrap">
                            {t('templates')}
                        </Link>
                        <Link href="/projects" onClick={closeDesktopMenus} className="text-sm font-bold transition-colors hover:text-primary text-slate-800 uppercase tracking-wide whitespace-nowrap">
                            {t('projects')}
                        </Link>
                        <Link href="/news" onClick={closeDesktopMenus} className="text-sm font-bold transition-colors hover:text-primary text-slate-800 uppercase tracking-wide whitespace-nowrap">
                            {t('news')}
                        </Link>
                    </nav>

                    {/* Right Actions: Language Switcher & Contact Pill */}
                    <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
                        <LanguageSwitcher />

                        {/* CTA Contact Button */}
                        <button
                            type="button"
                            onClick={() => {
                                closeDesktopMenus()
                                onOpenContactModal()
                            }}
                            className="inline-flex items-center justify-center gap-1 sm:gap-2 px-2.5 py-1.5 sm:px-5 sm:py-2.5 border border-transparent text-[11px] sm:text-sm font-bold rounded-full text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-all cursor-pointer shadow-sm hover:shadow-md active:scale-98 whitespace-nowrap"
                        >
                            <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                            <span className="uppercase tracking-wide">{t('contact')}</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Drawer Navigation (Slides from LEFT) */}
            <div
                className={`lg:hidden fixed inset-0 z-50 transition-visibility duration-300 ${
                    mobileMenuOpen ? 'visible' : 'invisible pointer-events-none'
                }`}
                aria-hidden={!mobileMenuOpen}
            >
                {/* Backdrop Overlay */}
                <div
                    onClick={() => setMobileMenuOpen(false)}
                    className={`absolute inset-0 bg-slate-950/60 backdrop-blur-xs transition-opacity duration-300 ease-out ${
                        mobileMenuOpen ? 'opacity-100' : 'opacity-0'
                    }`}
                />

                {/* Left Sidebar Drawer Panel */}
                <div
                    className={`absolute inset-y-0 left-0 w-[320px] max-w-[85vw] bg-white text-slate-900 shadow-2xl flex flex-col z-10 transition-transform duration-300 ease-out border-r border-slate-200/80 ${
                        mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
                    }`}
                >
                    {/* Drawer Header */}
                    <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 bg-slate-50/80">
                        <Link
                            href="/"
                            onClick={() => setMobileMenuOpen(false)}
                            className="flex items-center gap-2.5"
                        >
                            <img
                                src="/logo.jpg"
                                alt="Nemark Logo"
                                className="w-8 h-8 rounded-lg object-cover shadow-xs border border-slate-200/60"
                            />
                            <div className="flex flex-col">
                                <span className="font-display font-black text-lg tracking-tight text-slate-900 leading-tight">
                                    Nemark
                                </span>
                                <span className="text-[9px] uppercase tracking-wider font-semibold text-slate-400 -mt-0.5">
                                    Digital Agency
                                </span>
                            </div>
                        </Link>

                        {/* Close button */}
                        <button
                            type="button"
                            onClick={() => setMobileMenuOpen(false)}
                            aria-label={t('closeMenu')}
                            className="w-8 h-8 rounded-full flex items-center justify-center text-slate-500 hover:text-slate-800 hover:bg-slate-200/60 active:scale-95 transition-all"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Quick Hotline & Zalo Row */}
                    <div className="px-4 py-2.5 bg-primary/5 border-b border-primary/10 flex items-center justify-between gap-2">
                        <a
                            href={`tel:${cleanPhone}`}
                            className="flex-1 flex items-center justify-center gap-1.5 py-1.5 px-2 bg-white rounded-lg border border-primary/20 text-xs font-bold text-primary shadow-2xs hover:bg-primary-light/10 transition-colors"
                        >
                            <Phone className="w-3.5 h-3.5 text-primary shrink-0" />
                            <span>{settings.hotline}</span>
                        </a>
                        <a
                            href={`https://zalo.me/${cleanZalo}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 flex items-center justify-center gap-1.5 py-1.5 px-2 bg-primary text-white rounded-lg text-xs font-bold shadow-2xs hover:bg-primary-dark transition-colors"
                        >
                            <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{t('chatZalo')}</span>
                        </a>
                    </div>

                    {/* Navigation Items (Scrollable) */}
                    <div className="flex-1 overflow-y-auto px-4 py-3 space-y-1 divide-y divide-slate-100">
                        {/* Section 1: Home & About */}
                        <div className="space-y-1 pb-2">
                            <Link
                                href="/"
                                onClick={() => setMobileMenuOpen(false)}
                                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-bold text-slate-700 hover:text-primary hover:bg-slate-50 transition-colors uppercase tracking-wide"
                            >
                                <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                                    <Home className="w-4 h-4 text-primary" />
                                </div>
                                <span>{t('home')}</span>
                            </Link>

                            <Link
                                href="/about"
                                onClick={() => setMobileMenuOpen(false)}
                                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-bold text-slate-700 hover:text-primary hover:bg-slate-50 transition-colors uppercase tracking-wide"
                            >
                                <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                                    <Info className="w-4 h-4 text-primary" />
                                </div>
                                <span>{t('about')}</span>
                            </Link>
                        </div>

                        {/* Section 2: Services Accordion */}
                        <div className="pt-2 pb-2">
                            <button
                                type="button"
                                onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-bold text-slate-700 hover:text-primary hover:bg-slate-50 transition-colors uppercase tracking-wide"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                                        <Layers className="w-4 h-4 text-primary" />
                                    </div>
                                    <span>{t('mobileMenu.services')}</span>
                                </div>
                                <ChevronDown
                                    className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                                        mobileServicesOpen ? 'rotate-180 text-primary' : ''
                                    }`}
                                />
                            </button>
                            {mobileServicesOpen && (
                                <div className="ml-5 pl-4 border-l-2 border-primary/20 space-y-1 py-1.5 animate-fadeIn">
                                    <Link
                                        href="/dich-vu/thiet-ke-website"
                                        className="flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-primary py-1.5 transition-colors"
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        <CheckCircle2 className="w-3 h-3 text-primary shrink-0" />
                                        <span>{t('servicesMenu.websiteDesign')}</span>
                                    </Link>
                                    <Link
                                        href="/services/app-design"
                                        className="flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-primary py-1.5 transition-colors"
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        <CheckCircle2 className="w-3 h-3 text-primary shrink-0" />
                                        <span>{t('servicesMenu.appDesign')}</span>
                                    </Link>
                                    <Link
                                        href="/services/seo"
                                        className="flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-primary py-1.5 transition-colors"
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        <CheckCircle2 className="w-3 h-3 text-primary shrink-0" />
                                        <span>{t('servicesMenu.seoOverall')}</span>
                                    </Link>
                                    <Link
                                        href="/services/domain-hosting"
                                        className="flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-primary py-1.5 transition-colors"
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        <CheckCircle2 className="w-3 h-3 text-primary shrink-0" />
                                        <span>{t('servicesMenu.domainHosting')}</span>
                                    </Link>
                                    <Link
                                        href="/services/business-email"
                                        className="flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-primary py-1.5 transition-colors"
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        <CheckCircle2 className="w-3 h-3 text-primary shrink-0" />
                                        <span>{t('servicesMenu.businessEmail')}</span>
                                    </Link>
                                    <Link
                                        href="/services/vps"
                                        className="flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-primary py-1.5 transition-colors"
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        <CheckCircle2 className="w-3 h-3 text-primary shrink-0" />
                                        <span>{t('servicesMenu.vps')}</span>
                                    </Link>
                                    <Link
                                        href="/services/proxy"
                                        className="flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-primary py-1.5 transition-colors"
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        <CheckCircle2 className="w-3 h-3 text-primary shrink-0" />
                                        <span>{t('servicesMenu.proxy')}</span>
                                    </Link>
                                    <Link
                                        href="/services/infra-management"
                                        className="flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-primary py-1.5 transition-colors"
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        <CheckCircle2 className="w-3 h-3 text-primary shrink-0" />
                                        <span>{t('servicesMenu.infraManagement')}</span>
                                    </Link>
                                    <Link
                                        href="/services/system-security"
                                        className="flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-primary py-1.5 transition-colors"
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        <CheckCircle2 className="w-3 h-3 text-primary shrink-0" />
                                        <span>{t('servicesMenu.systemSecurity')}</span>
                                    </Link>
                                </div>
                            )}
                        </div>

                        {/* Section 3: Solutions Accordion */}
                        <div className="pt-2 pb-2">
                            <button
                                type="button"
                                onClick={() => setMobileSolutionsOpen(!mobileSolutionsOpen)}
                                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-bold text-slate-700 hover:text-primary hover:bg-slate-50 transition-colors uppercase tracking-wide"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                                        <Lightbulb className="w-4 h-4 text-primary" />
                                    </div>
                                    <span>{t('mobileMenu.solutions')}</span>
                                </div>
                                <ChevronDown
                                    className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                                        mobileSolutionsOpen ? 'rotate-180 text-primary' : ''
                                    }`}
                                />
                            </button>
                            {mobileSolutionsOpen && (
                                <div className="ml-5 pl-4 border-l-2 border-primary/20 space-y-1 py-1.5 animate-fadeIn">
                                    <Link
                                        href="/solutions/sme"
                                        className="flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-primary py-1.5 transition-colors"
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        <CheckCircle2 className="w-3 h-3 text-primary shrink-0" />
                                        <span>{t('solutionsMenu.sme')}</span>
                                    </Link>
                                    <Link
                                        href="/solutions/startup"
                                        className="flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-primary py-1.5 transition-colors"
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        <CheckCircle2 className="w-3 h-3 text-primary shrink-0" />
                                        <span>{t('solutionsMenu.startup')}</span>
                                    </Link>
                                    <Link
                                        href="/solutions/online-sales"
                                        className="flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-primary py-1.5 transition-colors"
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        <CheckCircle2 className="w-3 h-3 text-primary shrink-0" />
                                        <span>{t('solutionsMenu.onlineSales')}</span>
                                    </Link>
                                    <Link
                                        href="/solutions/digital-conversion"
                                        className="flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-primary py-1.5 transition-colors"
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        <CheckCircle2 className="w-3 h-3 text-primary shrink-0" />
                                        <span>{t('solutionsMenu.digitalConversion')}</span>
                                    </Link>
                                    <Link
                                        href="/solutions/digital-branding"
                                        className="flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-primary py-1.5 transition-colors"
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        <CheckCircle2 className="w-3 h-3 text-primary shrink-0" />
                                        <span>{t('solutionsMenu.digitalBranding')}</span>
                                    </Link>
                                </div>
                            )}
                        </div>

                        {/* Section 4: Templates, Projects & News */}
                        <div className="pt-2 pb-2 space-y-1">
                            <Link
                                href="/mau-website"
                                onClick={() => setMobileMenuOpen(false)}
                                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-bold text-slate-700 hover:text-primary hover:bg-slate-50 transition-colors uppercase tracking-wide"
                            >
                                <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                                    <LayoutGrid className="w-4 h-4 text-primary" />
                                </div>
                                <span>{t('templates')}</span>
                            </Link>

                            <Link
                                href="/projects"
                                onClick={() => setMobileMenuOpen(false)}
                                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-bold text-slate-700 hover:text-primary hover:bg-slate-50 transition-colors uppercase tracking-wide"
                            >
                                <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                                    <FolderGit2 className="w-4 h-4 text-primary" />
                                </div>
                                <span>{t('projects')}</span>
                            </Link>

                            <Link
                                href="/news"
                                onClick={() => setMobileMenuOpen(false)}
                                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-bold text-slate-700 hover:text-primary hover:bg-slate-50 transition-colors uppercase tracking-wide"
                            >
                                <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                                    <Newspaper className="w-4 h-4 text-primary" />
                                </div>
                                <span>{t('news')}</span>
                            </Link>
                        </div>
                    </div>

                    {/* Drawer Bottom Footer */}
                    <div className="p-4 border-t border-slate-100 bg-slate-50/80 space-y-3">
                        <div className="flex items-center justify-between">
                            <span className="text-xs font-medium text-slate-500">{t('languageLabel')}</span>
                            <LanguageSwitcher />
                        </div>

                        <button
                            type="button"
                            onClick={() => {
                                setMobileMenuOpen(false)
                                onOpenContactModal()
                            }}
                            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-white bg-primary hover:bg-primary-dark font-bold text-sm uppercase tracking-wider shadow-sm hover:shadow-md transition-all active:scale-98"
                        >
                            <Phone className="w-4 h-4" />
                            <span>{t('contact')}</span>
                        </button>
                    </div>
                </div>
            </div>
        </header>
    )
}

