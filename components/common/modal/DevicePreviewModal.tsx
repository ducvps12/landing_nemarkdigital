'use client'

import { useState, useEffect, useRef } from 'react'
import { useLocale } from 'next-intl'
import {
    Monitor,
    Tablet,
    Smartphone,
    RotateCw,
    X,
    Play,
    Pause,
    ArrowUp,
    ArrowLeft,
    Star,
    Sparkles,
    Globe,
    FileImage,
    Lock,
    ExternalLink,
} from 'lucide-react'
import { WebsiteTemplate } from '@/lib/websiteData'
import { useSiteSettings } from '@/components/common/providers/SiteSettingsProvider'

interface DevicePreviewModalProps {
    isOpen: boolean
    onClose: () => void
    product: WebsiteTemplate
    onOpenContactModal?: () => void
    initialDevice?: DeviceType
}

type DeviceType = 'desktop' | 'tablet' | 'mobile'
type Orientation = 'portrait' | 'landscape'
type PreviewMode = 'interactive' | 'screenshot'

function resolveLiveIframeUrl(demoUrl: string | undefined, slug: string): string | null {
    if (!demoUrl) return null
    const trimmed = demoUrl.trim()
    if (!trimmed || trimmed === `/mau-website/${slug}` || trimmed === '/mau-website') return null
    if (trimmed.startsWith('https://nemarkdigital.com')) {
        const rest = trimmed.slice('https://nemarkdigital.com'.length)
        return rest || '/'
    }
    return trimmed
}

function formatModalPrice(rawPrice: string | undefined, quickStart: string, rate: number, isEn: boolean): string {
    const parseUsd = (val: string) => {
        const num = Number(val.replace(/[^\d]/g, ''))
        if (!num || num < 1000) return '$59+'
        return `$${Math.max(5, Math.round(num / rate)).toLocaleString('en-US')}+`
    }
    if (!rawPrice || rawPrice.trim().toLowerCase() === 'liên hệ') {
        return isEn ? `From ${parseUsd(quickStart)}` : `Từ ${quickStart}`
    }
    return isEn ? parseUsd(rawPrice) : rawPrice
}

export default function DevicePreviewModal({
    isOpen,
    onClose,
    product,
    onOpenContactModal,
    initialDevice = 'desktop',
}: DevicePreviewModalProps) {
    const locale = useLocale()
    const isEn = locale === 'en'
    const { settings } = useSiteSettings()
    const rate = settings.vndExchangeRate > 0 ? settings.vndExchangeRate : 25400

    const liveIframeUrl = product ? resolveLiveIframeUrl(product.demoUrl, product.slug) : null
    const hasLiveIframe = Boolean(liveIframeUrl)

    const [device, setDevice] = useState<DeviceType>(initialDevice)
    const [orientation, setOrientation] = useState<Orientation>('portrait')
    const [previewMode, setPreviewMode] = useState<PreviewMode>(hasLiveIframe ? 'interactive' : 'screenshot')
    const [selectedImageIndex, setSelectedImageIndex] = useState(0)
    const [zoomLevel, setZoomLevel] = useState(100)
    const [isAutoScrolling, setIsAutoScrolling] = useState(false)
    const [scrollProgress, setScrollProgress] = useState(0)
    const scrollContainerRef = useRef<HTMLDivElement>(null)
    const autoScrollTimerRef = useRef<NodeJS.Timeout | null>(null)

    useEffect(() => {
        if (isOpen) {
            setDevice(initialDevice)
            setPreviewMode(hasLiveIframe ? 'interactive' : 'screenshot')
            setSelectedImageIndex(0)
            setZoomLevel(100)
            setIsAutoScrolling(false)
            setScrollProgress(0)
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = 'unset'
            if (autoScrollTimerRef.current) {
                clearInterval(autoScrollTimerRef.current)
            }
        }
        return () => {
            document.body.style.overflow = 'unset'
            if (autoScrollTimerRef.current) {
                clearInterval(autoScrollTimerRef.current)
            }
        }
    }, [isOpen, hasLiveIframe, initialDevice])

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && isOpen) {
                onClose()
            }
        }
        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [isOpen, onClose])

    const handleScroll = () => {
        if (!scrollContainerRef.current) return
        const { scrollTop, scrollHeight, clientHeight } = scrollContainerRef.current
        const maxScroll = scrollHeight - clientHeight
        if (maxScroll > 0) {
            setScrollProgress(Math.min(100, Math.round((scrollTop / maxScroll) * 100)))
        }
    }

    useEffect(() => {
        if (isAutoScrolling && scrollContainerRef.current) {
            const container = scrollContainerRef.current
            autoScrollTimerRef.current = setInterval(() => {
                if (container.scrollTop + container.clientHeight >= container.scrollHeight - 5) {
                    container.scrollTo({ top: 0, behavior: 'smooth' })
                } else {
                    container.scrollBy({ top: 2, behavior: 'auto' })
                }
            }, 30)
        } else if (autoScrollTimerRef.current) {
            clearInterval(autoScrollTimerRef.current)
        }
        return () => {
            if (autoScrollTimerRef.current) clearInterval(autoScrollTimerRef.current)
        }
    }, [isAutoScrolling])

    const scrollToTop = () => {
        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollTo({ top: 0, behavior: 'smooth' })
        }
    }

    if (!isOpen || !product) return null

    const images = product.mainImages && product.mainImages.length > 0
        ? product.mainImages
        : [product.image]
    const currentImage = images[selectedImageIndex] || product.image
    const displayPrice = formatModalPrice(product.price, settings.pricingQuickStart, rate, isEn)
    const isIframeActive = previewMode === 'interactive' && hasLiveIframe
    const isScrollableShot = currentImage.includes('full')

    const handleDeviceSelect = (nextDev: DeviceType) => {
        setDevice(nextDev)
        if (!hasLiveIframe) {
            const mobileIdx = images.findIndex((u) => u.includes('mobile'))
            if (nextDev === 'mobile' && mobileIdx !== -1) {
                setSelectedImageIndex(mobileIdx)
            } else if (nextDev !== 'mobile' && selectedImageIndex === mobileIdx) {
                setSelectedImageIndex(0)
            }
        }
    }

    const handleToggleAutoScroll = () => {
        if (!isAutoScrolling) {
            const fullIdx = images.findIndex((u) => u.includes('full'))
            if (fullIdx !== -1 && selectedImageIndex !== fullIdx) {
                setSelectedImageIndex(fullIdx)
            }
            setIsAutoScrolling(true)
        } else {
            setIsAutoScrolling(false)
        }
    }

    const getShotLabel = (imgUrl: string, idx: number) => {
        const lower = (imgUrl || '').toLowerCase()
        const num = idx + 1
        if (lower.includes('/full.')) return isEn ? `Shot ${num}: Full Page View` : `${num}. Toàn Bộ Trang (Cuộn)`
        if (lower.includes('/mobile.')) return isEn ? `Shot ${num}: Mobile Showcase` : `${num}. Giao Diện Mobile`
        if (lower.includes('/features.')) return isEn ? `Shot ${num}: Product / Catalog` : `${num}. Sản Phẩm & Chức Năng`
        if (lower.includes('/hero.')) return isEn ? `Shot ${num}: Hero Desktop` : `${num}. Giao Diện Đầu (Hero)`
        if (isEn) {
            if (idx === 0) return 'Shot 1: Hero Desktop'
            if (idx === 1) return 'Shot 2: Product / Catalog'
            if (idx === 2) return 'Shot 3: Mobile Showcase'
            if (idx === 3) return 'Shot 4: Full Page View'
            return `Shot ${num}`
        }
        return `${num}. Giao Diện Chi Tiết`
    }

    const getDeviceStyles = () => {
        if (device === 'desktop') {
            return {
                width: '100%',
                maxWidth: '1360px',
                height: 'calc(100vh - 120px)',
                borderRadius: '16px',
            }
        }
        if (device === 'tablet') {
            if (orientation === 'landscape') {
                return {
                    width: '1024px',
                    height: 'calc(100vh - 140px)',
                    maxHeight: '680px',
                    borderRadius: '32px',
                }
            }
            return {
                width: '768px',
                height: 'calc(100vh - 140px)',
                maxHeight: '960px',
                borderRadius: '32px',
            }
        }
        if (orientation === 'landscape') {
            return {
                width: '844px',
                height: 'calc(100vh - 140px)',
                maxHeight: '390px',
                borderRadius: '48px',
            }
        }
        return {
            width: '414px',
            height: 'calc(100vh - 140px)',
            maxHeight: '844px',
            borderRadius: '52px',
        }
    }

    const deviceStyles = getDeviceStyles()

    return (
        <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-[100] flex flex-col bg-slate-900 text-white select-none animate-in fade-in duration-200"
        >
            <div className="absolute inset-0 overflow-hidden pointer-events-none bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-900/60 to-slate-950">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-blue-500/10 rounded-full blur-[140px]" />
            </div>

            {/* Top Toolbar */}
            <header className="h-16 px-4 sm:px-6 bg-slate-900/95 backdrop-blur-xl border-b border-slate-800 flex items-center justify-between gap-4 shrink-0 z-20 shadow-lg">
                {/* Left: Product Info & Back */}
                <div className="flex items-center gap-3 min-w-0">
                    <button
                        onClick={onClose}
                        className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-all cursor-pointer"
                        title={isEn ? 'Close (ESC)' : 'Đóng (ESC)'}
                    >
                        <ArrowLeft className="w-5 h-5" />
                    </button>
                    <div className="truncate hidden sm:block">
                        <div className="flex items-center gap-2">
                            <h2 className="text-white font-bold text-sm sm:text-base tracking-tight truncate">
                                {product.title}
                            </h2>
                            <span className="px-2.5 py-0.5 bg-blue-500/10 text-blue-400 text-xs font-semibold rounded-full shrink-0 border border-blue-500/20">
                                {product.categoryLabel}
                            </span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-slate-400 mt-0.5">
                            <div className="flex items-center gap-1 text-amber-400">
                                <Star className="w-3.5 h-3.5 fill-current" />
                                <span className="font-semibold">{product.rating}</span>
                            </div>
                            <span>•</span>
                            <span className="text-emerald-400 font-semibold">{displayPrice}</span>
                        </div>
                    </div>
                </div>

                {/* Center: Mode & Device Switcher */}
                <div className="flex items-center gap-2 sm:gap-4">
                    {hasLiveIframe ? (
                        <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800">
                            <button
                                onClick={() => setPreviewMode('interactive')}
                                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                                    previewMode === 'interactive'
                                        ? 'bg-blue-600 text-white shadow-md'
                                        : 'text-slate-400 hover:text-white hover:bg-slate-900'
                                }`}
                                title={isEn ? 'Live interactive site preview' : 'Trải nghiệm trang web sống'}
                            >
                                <Globe className="w-3.5 h-3.5" />
                                <span>{isEn ? 'Live Site' : 'Live Demo'}</span>
                            </button>
                            <button
                                onClick={() => setPreviewMode('screenshot')}
                                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                                    previewMode === 'screenshot'
                                        ? 'bg-blue-600 text-white shadow-md'
                                        : 'text-slate-400 hover:text-white hover:bg-slate-900'
                                }`}
                                title={isEn ? 'UI design screenshots' : 'Xem bộ ảnh giao diện'}
                            >
                                <FileImage className="w-3.5 h-3.5" />
                                <span className="hidden sm:inline">{isEn ? 'UI Shots' : 'Ảnh Chi Tiết'}</span>
                            </button>
                        </div>
                    ) : (
                        <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-500/15 border border-blue-400/30 text-blue-300 text-xs font-bold">
                            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                            <span>{isEn ? 'Exclusive UI Concept' : 'Bản Thiết Kế Độc Quyền'}</span>
                        </div>
                    )}

                    <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800">
                        <button
                            onClick={() => handleDeviceSelect('desktop')}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                                device === 'desktop'
                                    ? 'bg-indigo-600 text-white shadow-md'
                                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                            }`}
                            title="PC / Desktop"
                        >
                            <Monitor className="w-3.5 h-3.5" />
                            <span className="hidden md:inline">PC</span>
                        </button>
                        <button
                            onClick={() => handleDeviceSelect('tablet')}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                                device === 'tablet'
                                    ? 'bg-indigo-600 text-white shadow-md'
                                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                            }`}
                            title="Tablet / iPad"
                        >
                            <Tablet className="w-3.5 h-3.5" />
                            <span className="hidden md:inline">Tablet</span>
                        </button>
                        <button
                            onClick={() => handleDeviceSelect('mobile')}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                                device === 'mobile'
                                    ? 'bg-indigo-600 text-white shadow-md'
                                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                            }`}
                            title="iPhone / Mobile"
                        >
                            <Smartphone className="w-3.5 h-3.5" />
                            <span className="hidden md:inline">Mobile</span>
                        </button>
                    </div>
                </div>

                {/* Right: Controls & CTA */}
                <div className="flex items-center gap-2">
                    {device !== 'desktop' && (
                        <button
                            onClick={() => setOrientation((prev) => (prev === 'portrait' ? 'landscape' : 'portrait'))}
                            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-all cursor-pointer"
                            title={isEn ? 'Rotate screen' : `Xoay màn hình (${orientation === 'portrait' ? 'Ngang' : 'Dọc'})`}
                        >
                            <RotateCw className="w-4 h-4" />
                        </button>
                    )}

                    {previewMode === 'screenshot' && images.some((u) => u.includes('full')) && (
                        <button
                            onClick={handleToggleAutoScroll}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                                isAutoScrolling
                                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                                    : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800 hover:text-white'
                            }`}
                            title={isEn ? 'Toggle auto-scroll' : 'Tự động cuộn trang'}
                        >
                            {isAutoScrolling ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                            <span className="hidden sm:inline">
                                {isAutoScrolling ? (isEn ? 'Pause' : 'Dừng cuộn') : isEn ? 'Auto Scroll' : 'Tự cuộn'}
                            </span>
                        </button>
                    )}

                    {onOpenContactModal && (
                        <button
                            onClick={() => {
                                onClose()
                                onOpenContactModal()
                            }}
                            className="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white text-xs sm:text-sm font-bold rounded-xl shadow-lg shadow-blue-600/30 transition-all transform hover:scale-105 cursor-pointer"
                        >
                            <Sparkles className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">{isEn ? 'Reserve Template' : 'Đặt Mẫu Này'}</span>
                            <span className="sm:hidden">{isEn ? 'Order' : 'Đặt mẫu'}</span>
                        </button>
                    )}

                    <button
                        onClick={onClose}
                        className="p-2 text-slate-400 hover:text-white hover:bg-red-500/20 hover:text-red-400 rounded-xl transition-all cursor-pointer ml-1"
                        title={isEn ? 'Close (ESC)' : 'Đóng (ESC)'}
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>
            </header>

            {/* Viewport Canvas Area */}
            <main className="flex-1 overflow-auto p-3 sm:p-6 flex items-center justify-center relative z-10">
                <div
                    style={{
                        ...deviceStyles,
                        transform: `scale(${zoomLevel / 100})`,
                        transformOrigin: 'center center',
                    }}
                    className={`flex flex-col bg-white border transition-all duration-300 relative overflow-hidden ${
                        device === 'desktop'
                            ? 'border-slate-700 shadow-[0_25px_70px_rgba(0,0,0,0.6)] ring-1 ring-white/10'
                            : device === 'tablet'
                            ? 'border-slate-700 shadow-[0_30px_90px_rgba(0,0,0,0.7)] ring-8 ring-slate-800 p-2 sm:p-3 bg-slate-900'
                            : 'border-slate-700 shadow-[0_30px_90px_rgba(0,0,0,0.8)] ring-6 ring-slate-800 p-2 sm:p-2.5 bg-slate-900'
                    }`}
                >
                    {device === 'desktop' && (
                        <div className="h-10 bg-slate-100 border-b border-slate-200 px-4 flex items-center justify-between gap-4 shrink-0 select-none">
                            <div className="flex items-center gap-2">
                                <span className="w-3 h-3 rounded-full bg-[#ff5f56] inline-block shadow-sm" />
                                <span className="w-3 h-3 rounded-full bg-[#ffbd2e] inline-block shadow-sm" />
                                <span className="w-3 h-3 rounded-full bg-[#27c93f] inline-block shadow-sm" />
                            </div>

                            <div className="flex-1 max-w-lg mx-auto flex items-center justify-center gap-2 px-4 py-1 bg-white rounded-lg border border-slate-200 text-xs text-slate-700 shadow-sm">
                                <Lock className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                                <span className="truncate font-mono text-[11px] text-slate-600">
                                    https://nemarkdigital.com{isEn ? '/en' : ''}/mau-website/{product.slug}
                                </span>
                            </div>

                        <div className="flex items-center gap-2">
                            <div className="text-[11px] font-mono text-slate-500 hidden sm:flex items-center gap-1.5">
                                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                <span>{previewMode === 'interactive' ? 'LIVE DEMO' : '1440 × 900'}</span>
                            </div>
                            {liveIframeUrl && (
                                <a
                                    href={liveIframeUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-200 hover:bg-blue-600 text-slate-700 hover:text-white text-[11px] font-bold transition-colors"
                                    title={isEn ? 'Open live demo in new tab' : 'Mở trang demo trong tab mới'}
                                >
                                    <ExternalLink className="w-3 h-3" />
                                    <span className="hidden md:inline">{isEn ? 'New Tab' : 'Tab mới'}</span>
                                </a>
                            )}
                        </div>
                        </div>
                    )}

                    {device === 'mobile' && orientation === 'portrait' && (
                        <div className="h-7 w-full flex items-center justify-between px-7 text-[11px] text-slate-400 font-semibold select-none shrink-0 mb-1">
                            <span>09:41</span>
                            <div className="w-28 h-5 bg-black rounded-full mx-auto flex items-center justify-between px-3">
                                <span className="w-2 h-2 rounded-full bg-slate-800" />
                                <span className="w-2.5 h-2.5 rounded-full bg-slate-900 border border-slate-700/60" />
                            </div>
                            <div className="flex items-center gap-1.5 text-[11px]">
                                <span>5G</span>
                                <div className="w-4 h-2.5 rounded-[3px] border border-slate-400 p-0.5 flex items-center">
                                    <div className="w-full h-full bg-white rounded-[1px]" />
                                </div>
                            </div>
                        </div>
                    )}

                    {device === 'tablet' && (
                        <div className="h-4 w-full flex items-center justify-center shrink-0 mb-1 select-none">
                            <span className="w-2.5 h-2.5 rounded-full bg-slate-950 border border-slate-800 shadow-inner" />
                        </div>
                    )}

                    <div
                        ref={scrollContainerRef}
                        onScroll={handleScroll}
                        data-preview-viewport="true"
                        className={`flex-1 w-full bg-white relative rounded-xl ${
                            isIframeActive ? 'overflow-hidden' : 'overflow-y-auto overflow-x-hidden'
                        }`}
                        style={{
                            scrollBehavior: isAutoScrolling ? 'auto' : 'smooth',
                        }}
                    >
                        {isIframeActive ? (
                            <iframe
                                key={`${liveIframeUrl}-${device}`}
                                src={liveIframeUrl!}
                                title={product.title}
                                className="w-full h-full border-0 bg-white block"
                                loading="eager"
                            />
                        ) : (
                            <div className={isScrollableShot ? 'bg-slate-950' : 'min-h-full flex flex-col bg-slate-950'}>
                                {images.length > 1 && (
                                    <div className="sticky top-0 z-30 bg-slate-900/95 backdrop-blur-md px-4 py-2 flex flex-wrap items-center justify-center gap-2 border-b border-slate-800 shadow-md shrink-0">
                                        {images.map((img, idx) => (
                                            <button
                                                key={idx}
                                                onClick={() => {
                                                    setSelectedImageIndex(idx)
                                                    setIsAutoScrolling(false)
                                                }}
                                                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                                                    selectedImageIndex === idx
                                                        ? 'bg-blue-600 text-white shadow-md'
                                                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
                                                }`}
                                            >
                                                {getShotLabel(img, idx)}
                                            </button>
                                        ))}
                                    </div>
                                )}
                                <div className={isScrollableShot ? 'w-full' : 'flex-1 flex items-center justify-center p-2 sm:p-4 bg-slate-950'}>
                                    <img
                                        src={currentImage}
                                        alt={product.title}
                                        className={
                                            isScrollableShot
                                                ? 'w-full h-auto object-cover object-top block select-none'
                                                : 'max-w-full max-h-full w-full h-auto object-contain rounded-lg shadow-2xl select-none'
                                        }
                                        loading="eager"
                                    />
                                </div>
                                <div className="p-6 text-center bg-slate-900 border-t border-slate-800 text-white shrink-0">
                                    <p className="text-xs text-slate-400 font-medium">
                                        {isEn
                                            ? 'Nemark Digital • Custom Branded UI Architecture • PC, Tablet & Mobile Responsive'
                                            : 'Nemark Digital • Thiết Kế Độc Quyền Theo Nhận Diện Thương Hiệu • Chuẩn PC, Tablet & Mobile'}
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>

                    {device === 'mobile' && (
                        <div className="h-5 w-full flex items-center justify-center shrink-0 mt-1 select-none">
                            <div className="w-28 h-1 bg-slate-600/80 rounded-full" />
                        </div>
                    )}
                </div>

                <div className="fixed bottom-6 right-6 flex items-center gap-3 z-30">
                    {scrollProgress > 15 && (
                        <button
                            onClick={scrollToTop}
                            className="p-3 bg-slate-900/90 hover:bg-slate-800 text-white rounded-full border border-slate-800 shadow-xl backdrop-blur-md transition-all cursor-pointer transform hover:scale-110"
                            title={isEn ? 'Scroll to top' : 'Lên đầu trang'}
                        >
                            <ArrowUp className="w-4 h-4" />
                        </button>
                    )}
                </div>
            </main>
        </div>
    )
}
