'use client'

import Link from 'next/link'
import Header from '@/components/common/header/Header'
import Footer from '@/components/common/footer/Footer'
import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { useLocale } from 'next-intl'
import {
    ChevronLeft,
    ChevronRight,
    ChevronDown,
    Maximize2,
    Minimize2,
    Star,
    Heart,
    Check,
    Monitor,
    Tablet,
    Smartphone,
    Eye,
    Sparkles,
} from 'lucide-react'
import ContactModal from '@/components/common/modal/ContactModal'
import DevicePreviewModal from '@/components/common/modal/DevicePreviewModal'
import OrderDepositModal from '@/components/common/modal/OrderDepositModal'
import { websiteDatabase, defaultTemplate, websiteTemplates, WebsiteTemplate } from '@/lib/websiteData'
import { useSiteSettings } from '@/components/common/providers/SiteSettingsProvider'

const EN_CAT_MAP: Record<string, string> = {
    'ban-hang': 'E-Commerce',
    'bán hàng': 'E-Commerce',
    'noi-that': 'Interior Design',
    'nội thất': 'Interior Design',
    'bat-dong-san': 'Real Estate',
    'bất động sản': 'Real Estate',
    'gioi-thieu': 'Company Profile',
    'giới thiệu': 'Company Profile',
    'agency & phần mềm saas': 'SaaS & Agency',
    'giao-duc': 'Education & LMS',
    'giáo dục': 'Education & LMS',
    'thoi-trang': 'Fashion & Retail',
    'thời trang': 'Fashion & Retail',
    'my-pham': 'Beauty & Spa',
    'mỹ phẩm': 'Beauty & Spa',
    gaming: 'Gaming & Auto Service',
    'shop game & cày thuê': 'Gaming & Auto Service',
    'shop game & cài đặt ipa': 'Gaming & iPA Store',
    'bot discord & web portal': 'Discord Bot & Portal',
}

function parseVndToUsd(raw: string | undefined, rate: number, fallbackUsd: string): string {
    if (!raw) return fallbackUsd
    const cleaned = raw.replace(/[^\d]/g, '')
    const num = Number(cleaned)
    if (!num || num < 1000) return fallbackUsd
    const usd = Math.max(5, Math.round(num / rate))
    return `$${usd.toLocaleString('en-US')}+`
}

export default function WebsiteDetailPage() {
    const locale = useLocale()
    const isEn = locale === 'en'
    const prefix = isEn ? '/en' : ''
    const { settings } = useSiteSettings()
    const rate = settings.vndExchangeRate > 0 ? settings.vndExchangeRate : 25400
    const depositUsd = Math.max(1, Math.round((settings.depositAmount || 100000) / rate))
    const params = useParams()
    const slug = params.slug as string

    const dbEntry = websiteDatabase[slug]
    const initialProduct = dbEntry || {
        ...defaultTemplate,
        slug,
        title: slug.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
    }

    const [product, setProduct] = useState(initialProduct)
    const [activeImage, setActiveImage] = useState(0)
    const [isContactModalOpen, setIsContactModalOpen] = useState(false)
    const [isDepositModalOpen, setIsDepositModalOpen] = useState(false)
    const [isPreviewModalOpen, setIsPreviewModalOpen] = useState(false)
    const [previewDevice, setPreviewDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop')
    const [isExpanded, setIsExpanded] = useState(false)
    const [relatedWebsites] = useState<WebsiteTemplate[]>(() =>
        websiteTemplates.filter((t) => t.slug !== slug).slice(0, 4)
    )

    const openDemoWithDevice = (dev: 'desktop' | 'tablet' | 'mobile') => {
        setPreviewDevice(dev)
        setIsPreviewModalOpen(true)
    }

    useEffect(() => {
        let isMounted = true

        async function fetchDetail() {
            try {
                const res = await fetch(`/api/portfolio?slug=${encodeURIComponent(slug)}`)
                if (res.ok) {
                    const json = await res.json()
                    if (json.data && isMounted) {
                        const d = json.data
                        setProduct({
                            slug: d.slug,
                            title: d.title,
                            category: d.category || 'selling',
                            categoryId: d.categoryId || d.category_id || 'ban-hang',
                            categoryLabel: d.categoryLabel || d.category_label || 'Bán hàng',
                            subcategories: Array.isArray(d.subcategories) ? d.subcategories : [],
                            price: d.price || 'Liên hệ',
                            time: d.time || '3-5 ngày',
                            description: d.description || '',
                            demoUrl: d.demoUrl || d.demo_url || `/mau-website/${d.slug}`,
                            image: d.image || '/projects/fashion-full.png',
                            mainImages: Array.isArray(d.mainImages)
                                ? d.mainImages
                                : Array.isArray(d.main_images)
                                ? d.main_images
                                : [d.image || '/projects/fashion-full.png'],
                            features: Array.isArray(d.features) ? d.features : [],
                            details: Array.isArray(d.details) ? d.details : [],
                            tags: Array.isArray(d.tags) ? d.tags : [],
                            rating: Number(d.rating) || 4.8,
                            likes: Number(d.likes) || 100,
                        })
                    }
                }
            } catch (err) {
                console.error('Error fetching template detail:', err)
            }
        }

        if (slug) {
            fetchDetail()
        }

        return () => {
            isMounted = false
        }
    }, [slug])

    const formatTemplatePrice = (price?: string) => {
        if (!price || price.trim().toLowerCase() === 'liên hệ') {
            return isEn ? `From ${parseVndToUsd(settings.pricingQuickStart, rate, '$59')}` : `Từ ${settings.pricingQuickStart}`
        }
        return isEn ? parseVndToUsd(price, rate, '$59+') : price
    }

    return (
        <div className="min-h-screen bg-white">
            <Header onOpenContactModal={() => setIsContactModalOpen(true)} />

            <main className="pt-24 pb-16">
                <div className="max-w-7xl mx-auto px-4 lg:px-8">
                    {/* Breadcrumb */}
                    <nav className="flex items-center gap-2 text-sm text-gray-600 mb-8">
                        <Link href={prefix || '/'} className="hover:text-primary transition-colors">
                            {isEn ? 'Home' : 'Trang chủ'}
                        </Link>
                        <span>›</span>
                        <Link href={`${prefix}/mau-website`} className="hover:text-primary transition-colors">
                            {isEn ? 'Website Templates' : 'Mẫu website'}
                        </Link>
                        <span>›</span>
                        <span className="text-primary font-medium">{product.title}</span>
                    </nav>

                    {/* Main Content */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-16">
                        {/* Left - Clean Browser-Framed Image Gallery */}
                        <div>
                            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-lg bg-white mb-4">
                                {/* Gallery Browser Toolbar */}
                                <div className="px-4 py-2.5 bg-slate-100 border-b border-slate-200 flex items-center justify-between gap-2">
                                    <div className="flex items-center gap-1.5">
                                        <span className="w-2.5 h-2.5 rounded-full bg-rose-400 inline-block" />
                                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" />
                                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block" />
                                        <span className="ml-2 text-xs font-mono text-slate-500">
                                            {activeImage + 1}/{product.mainImages.length}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <button
                                            type="button"
                                            onClick={() => openDemoWithDevice('desktop')}
                                            className="px-3 py-1 bg-primary hover:bg-primary-dark text-white text-xs font-bold rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
                                        >
                                            <Eye className="w-3.5 h-3.5" />
                                            <span>{isEn ? 'Live Demo' : 'Demo Sống'}</span>
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setIsExpanded(!isExpanded)}
                                            className="px-2.5 py-1 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                                        >
                                            {isExpanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
                                            <span>{isExpanded ? (isEn ? 'Collapse' : 'Thu gọn') : isEn ? 'Expand' : 'Mở rộng'}</span>
                                        </button>
                                    </div>
                                </div>

                                <div
                                    className={`relative bg-slate-900 overflow-hidden transition-all duration-500 group ${
                                        isExpanded ? 'h-[600px] lg:h-[700px]' : 'aspect-video'
                                    }`}
                                >
                                    <div className={`absolute inset-0 overflow-y-auto ${isExpanded ? 'cursor-grab' : ''}`}>
                                        <img
                                            src={product.mainImages[activeImage] || product.image}
                                            alt={product.title}
                                            className="w-full h-auto min-h-full object-cover object-top"
                                        />
                                    </div>

                                    <div className="hidden sm:flex absolute inset-0 bg-slate-950/35 opacity-0 group-hover:opacity-100 transition-opacity items-center justify-center pointer-events-none">
                                        <button
                                            type="button"
                                            onClick={() => openDemoWithDevice('desktop')}
                                            className="pointer-events-auto px-6 py-3 bg-primary hover:bg-primary-dark text-white font-bold text-sm rounded-full shadow-2xl flex items-center gap-2 transition-all transform hover:scale-105 cursor-pointer"
                                        >
                                            <Eye className="w-5 h-5" />
                                            <span>{isEn ? 'Launch Interactive Demo' : 'Mở Demo Tương Tác Trực Tiếp'}</span>
                                        </button>
                                    </div>

                                    {isExpanded && (
                                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/70 text-white text-xs px-4 py-2 rounded-full flex items-center gap-2 pointer-events-none">
                                            <ChevronDown className="w-4 h-4" />
                                            {isEn ? 'Scroll to inspect full layout' : 'Cuộn để xem trọn trang'}
                                        </div>
                                    )}

                                    {product.mainImages.length > 1 && (
                                        <>
                                            <button
                                                type="button"
                                                onClick={() => setActiveImage((prev) => (prev > 0 ? prev - 1 : product.mainImages.length - 1))}
                                                className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/90 rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-all cursor-pointer text-slate-800"
                                            >
                                                <ChevronLeft className="w-5 h-5" />
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => setActiveImage((prev) => (prev < product.mainImages.length - 1 ? prev + 1 : 0))}
                                                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/90 rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-all cursor-pointer text-slate-800"
                                            >
                                                <ChevronRight className="w-5 h-5" />
                                            </button>
                                        </>
                                    )}
                                </div>
                            </div>

                            {product.mainImages.length > 1 && (
                                <div className="grid grid-cols-4 sm:grid-cols-5 gap-2.5">
                                    {product.mainImages.map((img: string, index: number) => (
                                        <button
                                            key={index}
                                            type="button"
                                            onClick={() => setActiveImage(index)}
                                            className={`aspect-video rounded-xl overflow-hidden border-2 transition-all cursor-pointer bg-slate-100 ${
                                                activeImage === index
                                                    ? 'border-primary ring-2 ring-primary/30'
                                                    : 'border-slate-200 hover:border-primary/50'
                                            }`}
                                        >
                                            <img src={img} alt="" className="w-full h-full object-cover object-top" />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Right - Product Info */}
                        <div>
                            <div className="bg-white rounded-xl border border-gray-200 p-6 lg:p-8 shadow-sm">
                                <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-6">
                                    {product.title}
                                </h1>

                                <div className="space-y-4 mb-6">
                                    <div className="flex items-center gap-4">
                                        <div className="flex items-center gap-1 text-amber-500">
                                            <Star className="w-5 h-5 fill-current" />
                                            <span className="font-semibold">{product.rating}</span>
                                        </div>
                                        <div className="flex items-center gap-1 text-gray-400">
                                            <Heart className="w-5 h-5" />
                                            <span>
                                                {product.likes} {isEn ? 'likes' : 'lượt thích'}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="flex items-start">
                                        <span className="w-28 text-gray-600 shrink-0">{isEn ? 'Category:' : 'Danh mục:'}</span>
                                        <span className="text-primary font-medium">
                                            {isEn
                                                ? EN_CAT_MAP[(product.categoryLabel || '').trim().toLowerCase()] ||
                                                  EN_CAT_MAP[product.categoryId] ||
                                                  product.categoryLabel
                                                : product.categoryLabel}
                                        </span>
                                    </div>
                                    <div className="flex items-center">
                                        <span className="w-28 text-gray-600">{isEn ? 'Price:' : 'Giá:'}</span>
                                        <span className="text-primary font-semibold text-xl">
                                            {formatTemplatePrice(product.price)}
                                        </span>
                                    </div>
                                    <div className="flex items-center">
                                        <span className="w-28 text-gray-600">{isEn ? 'Delivery:' : 'Thời gian:'}</span>
                                        <span className="text-gray-900">{isEn ? '3 – 5 Business Days' : product.time}</span>
                                    </div>
                                    <div className="flex items-start">
                                        <span className="w-28 text-gray-600 shrink-0">{isEn ? 'Overview:' : 'Mô tả:'}</span>
                                        <span className="text-gray-700">{product.description}</span>
                                    </div>
                                </div>

                                <div className="mb-6 rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5">
                                    <div className="flex items-center justify-between">
                                        <span className="text-xs font-bold uppercase tracking-wide text-slate-700">
                                            {isEn ? 'Reference Deployment Tiers' : 'Bảng giá triển khai tham khảo'}
                                        </span>
                                        <Link
                                            href={`${prefix}/dich-vu/thiet-ke-website#quick-quote`}
                                            className="text-xs font-bold text-primary hover:underline"
                                        >
                                            {isEn ? 'Cost Calculator →' : 'Dự toán chi tiết →'}
                                        </Link>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                                        <div className="rounded-lg bg-white border border-slate-200 p-2.5">
                                            <div className="text-slate-500 font-medium">{isEn ? 'Quick Template' : 'Triển khai theo mẫu'}</div>
                                            <div className="font-extrabold text-slate-900 mt-0.5">
                                                {isEn ? parseVndToUsd(settings.pricingQuickStart, rate, '$59+') : settings.pricingQuickStart}
                                            </div>
                                        </div>
                                        <div className="rounded-lg bg-white border border-blue-200 p-2.5">
                                            <div className="text-blue-600 font-medium">{isEn ? 'Custom Branding' : 'Tùy chỉnh yêu cầu'}</div>
                                            <div className="font-extrabold text-blue-700 mt-0.5">
                                                {isEn ? parseVndToUsd(settings.pricingCustom, rate, '$199+') : settings.pricingCustom}
                                            </div>
                                        </div>
                                        <div className="rounded-lg bg-white border border-emerald-200 p-2.5">
                                            <div className="text-emerald-600 font-medium">{isEn ? 'Full Source Code' : 'Bàn giao Full Source'}</div>
                                            <div className="font-extrabold text-emerald-700 mt-0.5">
                                                {isEn ? parseVndToUsd(settings.pricingSource, rate, '$475+') : settings.pricingSource}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-3 mb-6">
                                    <div className="flex flex-col sm:flex-row gap-3">
                                        <button
                                            type="button"
                                            onClick={() => openDemoWithDevice('desktop')}
                                            className="flex-1 px-6 py-3.5 bg-gradient-to-r from-primary to-blue-700 hover:from-primary-dark hover:to-blue-800 text-white font-bold rounded-xl shadow-lg shadow-blue-600/25 transition-all text-center flex items-center justify-center gap-2 cursor-pointer"
                                        >
                                            <Eye className="w-5 h-5" />
                                            <span>{isEn ? 'LIVE DEMO (PC / TABLET / MOBILE)' : 'XEM DEMO TRỰC TIẾP (PC / MOBILE)'}</span>
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setIsDepositModalOpen(true)}
                                            className="px-6 py-3.5 border-2 border-primary bg-primary/10 hover:bg-primary text-primary hover:text-white font-bold rounded-xl shadow-md transition-all cursor-pointer flex items-center justify-center gap-1.5"
                                        >
                                            <Sparkles className="w-4 h-4" />
                                            <span>
                                                {isEn
                                                    ? `Reserve ($${depositUsd} Deposit)`
                                                    : `Đặt mẫu ngay (Cọc ${Math.round((settings.depositAmount || 100000) / 1000)}k)`}
                                            </span>
                                        </button>
                                    </div>

                                    <div className="flex items-center justify-center gap-4 sm:gap-6 py-2.5 px-3 bg-slate-50 rounded-xl text-xs text-slate-700 border border-slate-200">
                                        <button
                                            type="button"
                                            onClick={() => openDemoWithDevice('desktop')}
                                            className="flex items-center gap-1.5 hover:text-primary transition-colors cursor-pointer font-medium"
                                        >
                                            <Monitor className="w-4 h-4 text-primary" />
                                            <span>PC / Desktop</span>
                                        </button>
                                        <span className="text-slate-300">•</span>
                                        <button
                                            type="button"
                                            onClick={() => openDemoWithDevice('tablet')}
                                            className="flex items-center gap-1.5 hover:text-primary transition-colors cursor-pointer font-medium"
                                        >
                                            <Tablet className="w-4 h-4 text-primary" />
                                            <span>iPad / Tablet</span>
                                        </button>
                                        <span className="text-slate-300">•</span>
                                        <button
                                            type="button"
                                            onClick={() => openDemoWithDevice('mobile')}
                                            className="flex items-center gap-1.5 hover:text-primary transition-colors cursor-pointer font-medium"
                                        >
                                            <Smartphone className="w-4 h-4 text-primary" />
                                            <span>Mobile UI</span>
                                        </button>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    {product.features.map((feature: string, index: number) => (
                                        <div key={index} className="flex items-center gap-3 text-green-600">
                                            <Check className="w-5 h-5" />
                                            <span className="text-gray-700">{feature}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="mt-8">
                                <h3 className="text-xl font-bold text-gray-900 mb-4">
                                    {isEn ? 'Technical Specifications:' : 'Thông tin chi tiết:'}
                                </h3>
                                <div className="bg-gray-50 rounded-xl p-6 space-y-3">
                                    {product.details.map((detail: { label: string; value: string }, index: number) => (
                                        <div key={index} className="flex items-start">
                                            <span className="w-32 text-gray-600 shrink-0 font-medium">{detail.label}:</span>
                                            <span className="text-gray-900">{detail.value}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Related Websites */}
                    {relatedWebsites.length > 0 && (
                        <section>
                            <h2 className="text-2xl font-bold text-primary mb-8 uppercase">
                                {isEn ? 'Similar Templates' : 'Website tương tự'}
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                {relatedWebsites.map((website) => (
                                    <Link
                                        key={website.slug}
                                        href={`${prefix}/mau-website/${website.slug}`}
                                        className="group bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-lg transition-all"
                                    >
                                        <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                                            <img
                                                src={website.image || website.mainImages[0]}
                                                alt={website.title}
                                                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                                            />
                                        </div>
                                        <div className="p-4">
                                            <h3 className="font-bold text-slate-900 group-hover:text-primary transition-colors line-clamp-2 text-sm">
                                                {website.title}
                                            </h3>
                                            <div className="flex items-center justify-between mt-2">
                                                <div className="flex items-center gap-1 text-amber-500">
                                                    <Star className="w-4 h-4 fill-current" />
                                                    <span className="text-sm font-bold">{website.rating}</span>
                                                </div>
                                                <span className="text-primary font-bold text-sm">{formatTemplatePrice(website.price)}</span>
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </section>
                    )}
                </div>
            </main>

            <DevicePreviewModal
                isOpen={isPreviewModalOpen}
                onClose={() => setIsPreviewModalOpen(false)}
                product={product as any}
                initialDevice={previewDevice}
                onOpenContactModal={() => setIsDepositModalOpen(true)}
            />

            <OrderDepositModal
                isOpen={isDepositModalOpen}
                onClose={() => setIsDepositModalOpen(false)}
                template={product}
            />

            <ContactModal isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} />
            <Footer />
        </div>
    )
}
