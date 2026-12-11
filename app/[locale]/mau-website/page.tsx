'use client'

import Link from 'next/link'
import Header from '@/components/common/header/Header'
import Footer from '@/components/common/footer/Footer'
import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { useLocale } from 'next-intl'
import { Search, Grid, List, Star, Eye, ArrowUpRight, Monitor, Smartphone } from 'lucide-react'
import ContactModal from '@/components/common/modal/ContactModal'
import DevicePreviewModal from '@/components/common/modal/DevicePreviewModal'
import OrderDepositModal from '@/components/common/modal/OrderDepositModal'
import { websiteTemplates, listingCategories, WebsiteTemplate } from '@/lib/websiteData'
import { useSiteSettings } from '@/components/common/providers/SiteSettingsProvider'

const EN_CATEGORY_MAP: Record<string, string> = {
    all: 'All Templates',
    'tất cả': 'All Templates',
    'ban-hang': 'E-Commerce',
    selling: 'E-Commerce',
    'bán hàng': 'E-Commerce',
    'doanh-nghiep': 'Corporate',
    corporate: 'Corporate',
    'doanh nghiệp': 'Corporate',
    interior: 'Interior Design',
    'noi-that': 'Interior Design',
    'nội thất': 'Interior Design',
    realestate: 'Real Estate',
    realEstate: 'Real Estate',
    bds: 'Real Estate',
    'bat-dong-san': 'Real Estate',
    'bất động sản': 'Real Estate',
    intro: 'Company Profile',
    'gioi-thieu': 'Company Profile',
    'giới thiệu': 'Company Profile',
    education: 'Education & LMS',
    'giao-duc': 'Education & LMS',
    'giáo dục': 'Education & LMS',
    gaming: 'Gaming & Auto Service',
    'shop game & cày thuê': 'Gaming & Auto Service',
    'shop game & cài đặt ipa': 'Gaming & iPA Store',
    'bot discord & web portal': 'Discord Bot & Portal',
    'agency & phần mềm saas': 'SaaS & Agency',
    'du-lich': 'Travel & Hotel',
    'du lịch': 'Travel & Hotel',
    'thoi-trang': 'Fashion & Retail',
    'thời trang': 'Fashion & Retail',
    'my-pham': 'Beauty & Spa',
    'mỹ phẩm': 'Beauty & Spa',
    'y-te': 'Healthcare',
    'y tế': 'Healthcare',
    'nha-hang': 'Food & Restaurant',
    'nhà hàng': 'Food & Restaurant',
    'xe-co': 'Automotive',
    'tin-tuc': 'News & Portal',
    'cong-nghe': 'Tech & SaaS',
}

function parseVndToUsd(raw: string | undefined, rate: number, fallbackUsd: string): string {
    if (!raw) return fallbackUsd
    const cleaned = raw.replace(/[^\d]/g, '')
    const num = Number(cleaned)
    if (!num || num < 1000) return fallbackUsd
    const usd = Math.max(5, Math.round(num / rate))
    return `$${usd.toLocaleString('en-US')}+`
}

export default function MauWebsitePage() {
    const locale = useLocale()
    const isEn = locale === 'en'
    const prefix = isEn ? '/en' : ''
    const { settings } = useSiteSettings()
    const rate = settings.vndExchangeRate > 0 ? settings.vndExchangeRate : 25400
    const searchParams = useSearchParams()
    const categoryParam = searchParams.get('category')

    const translateCatName = (id: string, fallbackName: string) => {
        if (!isEn) return fallbackName
        const lowerLabel = (fallbackName || '').trim().toLowerCase()
        return EN_CATEGORY_MAP[lowerLabel] || EN_CATEGORY_MAP[id] || EN_CATEGORY_MAP[id.toLowerCase()] || fallbackName
    }

    const formatTemplatePrice = (price?: string) => {
        if (!price || price.trim().toLowerCase() === 'liên hệ') {
            return isEn ? `From ${parseVndToUsd(settings.pricingQuickStart, rate, '$59')}` : `Từ ${settings.pricingQuickStart}`
        }
        if (isEn) {
            return parseVndToUsd(price, rate, '$59+')
        }
        return price
    }

    const [isContactModalOpen, setIsContactModalOpen] = useState(false)
    const [isDepositModalOpen, setIsDepositModalOpen] = useState(false)
    const [selectedCategory, setSelectedCategory] = useState(categoryParam || 'all')
    const [searchTerm, setSearchTerm] = useState('')
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
    const [previewProduct, setPreviewProduct] = useState<WebsiteTemplate | null>(null)
    const [orderingTemplate, setOrderingTemplate] = useState<WebsiteTemplate | null>(null)
    const [templates, setTemplates] = useState<WebsiteTemplate[]>(websiteTemplates)
    const [categories, setCategories] = useState<{ id: string; name: string; count: number }[]>(listingCategories)

    useEffect(() => {
        if (categoryParam) {
            setSelectedCategory(categoryParam)
        }
    }, [categoryParam])

    useEffect(() => {
        let isMounted = true

        async function fetchTemplatesAndCategories() {
            try {
                const [tplsRes, catsRes] = await Promise.all([
                    fetch('/api/portfolio'),
                    fetch('/api/categories'),
                ])

                let loadedTemplates = websiteTemplates
                if (tplsRes.ok) {
                    const tplsJson = await tplsRes.json()
                    if (tplsJson.data && Array.isArray(tplsJson.data) && tplsJson.data.length > 0) {
                        loadedTemplates = tplsJson.data.map((item: any) => ({
                            slug: item.slug,
                            title: item.title,
                            category: item.category || 'selling',
                            categoryId: item.categoryId || item.category_id || 'ban-hang',
                            categoryLabel: item.categoryLabel || item.category_label || 'Bán hàng',
                            subcategories: Array.isArray(item.subcategories) ? item.subcategories : [],
                            price: item.price || 'Liên hệ',
                            time: item.time || '3-5 ngày',
                            description: item.description || '',
                            demoUrl: item.demoUrl || item.demo_url || `/mau-website/${item.slug}`,
                            image: item.image || '/projects/fashion-full.png',
                            mainImages: Array.isArray(item.mainImages)
                                ? item.mainImages
                                : Array.isArray(item.main_images)
                                ? item.main_images
                                : [item.image || '/projects/fashion-full.png'],
                            features: Array.isArray(item.features) ? item.features : [],
                            details: Array.isArray(item.details) ? item.details : [],
                            tags: Array.isArray(item.tags) ? item.tags : [],
                            rating: Number(item.rating) || 4.8,
                            likes: Number(item.likes) || 100,
                        }))
                    }
                }

                if (isMounted) {
                    setTemplates(loadedTemplates)
                }

                if (catsRes.ok) {
                    const catsJson = await catsRes.json()
                    if (catsJson.data && Array.isArray(catsJson.data) && catsJson.data.length > 0) {
                        const dynamicCats = [
                            { id: 'all', name: 'Tất cả', count: loadedTemplates.length },
                            ...catsJson.data.map((c: any) => ({
                                id: c.key_name,
                                name: c.name,
                                count: loadedTemplates.filter(
                                    (t) => t.category === c.key_name || t.categoryId === c.key_name
                                ).length,
                            })),
                        ]
                        if (isMounted) {
                            setCategories(dynamicCats)
                        }
                    }
                }
            } catch (err) {
                console.error('Lỗi khi tải mẫu website và danh mục từ API:', err)
            }
        }

        fetchTemplatesAndCategories()

        return () => {
            isMounted = false
        }
    }, [])

    const filteredWebsites = templates.filter((website) => {
        const matchesCategory =
            selectedCategory === 'all' ||
            website.categoryId === selectedCategory ||
            website.category === selectedCategory
        const searchLower = searchTerm.toLowerCase()
        const matchesSearch =
            website.title.toLowerCase().includes(searchLower) ||
            website.categoryLabel.toLowerCase().includes(searchLower) ||
            website.tags.some((tag) => tag.toLowerCase().includes(searchLower))
        return matchesCategory && matchesSearch
    })

    const depositUsd = `$${Math.max(1, Math.round((settings.depositAmount || 100000) / rate))}`

    return (
        <div className="min-h-screen bg-gray-50">
            <Header onOpenContactModal={() => setIsContactModalOpen(true)} />

            {/* Hero Section - Full Width */}
            <section
                className="pt-28 pb-14 relative overflow-hidden"
                style={{ background: 'linear-gradient(135deg, #1e2a5e 0%, #3953D4 50%, #2563eb 100%)' }}
            >
                <div className="absolute inset-0">
                    <div className="absolute top-10 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl" />
                    <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-300/5 rounded-full blur-3xl" />
                </div>
                <div className="max-w-[1440px] mx-auto px-4 lg:px-8 relative z-10">
                    <h1 className="text-3xl lg:text-5xl font-bold text-white mb-4 text-center">
                        {isEn ? (
                            <>
                                Website Template <span className="text-blue-200">Showcase</span>
                            </>
                        ) : (
                            <>
                                Bộ Sưu Tập <span className="text-blue-200">Mẫu Website</span>
                            </>
                        )}
                    </h1>
                    <p className="text-blue-100 max-w-2xl mx-auto text-center text-base sm:text-lg mb-8">
                        {isEn
                            ? `Explore ${templates.length}+ curated, conversion-focused templates. Test every UI live across Desktop, Tablet & Mobile before booking.`
                            : `Trải nghiệm ${templates.length}+ mẫu giao diện chọn lọc đa ngành. Xem demo tương tác trực tiếp trên PC, Tablet & Mobile trước khi đặt mẫu.`}
                    </p>
                    <div className="flex flex-wrap justify-center gap-4 sm:gap-6 text-white/90 text-xs sm:text-sm">
                        <div className="flex items-center gap-2 bg-white/10 px-3.5 py-1.5 rounded-full backdrop-blur-xs">
                            <Monitor className="w-4 h-4 text-blue-200" />
                            <span>{isEn ? 'Live Interactive Preview' : 'Xem Demo Tương Tác Trực Tiếp'}</span>
                        </div>
                        <div className="flex items-center gap-2 bg-white/10 px-3.5 py-1.5 rounded-full backdrop-blur-xs">
                            <Smartphone className="w-4 h-4 text-emerald-300" />
                            <span>{isEn ? '100% Responsive & SEO Ready' : 'Chuẩn Responsive & SEO Google'}</span>
                        </div>
                        <div className="flex items-center gap-2 bg-white/10 px-3.5 py-1.5 rounded-full backdrop-blur-xs">
                            <Star className="w-4 h-4 text-amber-400 fill-current" />
                            <span>{isEn ? 'Rated 4.9/5 by Clients' : 'Đánh giá 4.9/5 từ khách hàng'}</span>
                        </div>
                    </div>
                </div>
            </section>

            <main className="py-10">
                <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
                    {/* Search & Filter Bar */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 lg:p-5 mb-8 -mt-8 relative z-20">
                        <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
                            {/* Search */}
                            <div className="relative flex-1 max-w-lg w-full">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder={
                                        isEn
                                            ? 'Search templates by industry, style, or keyword...'
                                            : 'Tìm kiếm mẫu website theo tên hoặc ngành nghề...'
                                    }
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white transition-all text-sm"
                                />
                            </div>

                            {/* View Mode & Filter */}
                            <div className="flex items-center gap-3 w-full lg:w-auto justify-between lg:justify-end">
                                <span className="text-xs font-semibold text-slate-500">
                                    {isEn
                                        ? `${filteredWebsites.length} templates ready`
                                        : `Hiển thị ${filteredWebsites.length} mẫu giao diện`}
                                </span>
                                <div className="flex items-center bg-gray-100 p-1 rounded-xl">
                                    <button
                                        onClick={() => setViewMode('grid')}
                                        className={`p-2 rounded-lg transition-colors cursor-pointer ${viewMode === 'grid' ? 'bg-white text-primary shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
                                        title={isEn ? 'Grid View' : 'Lưới'}
                                    >
                                        <Grid className="w-5 h-5" />
                                    </button>
                                    <button
                                        onClick={() => setViewMode('list')}
                                        className={`p-2 rounded-lg transition-colors cursor-pointer ${viewMode === 'list' ? 'bg-white text-primary shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
                                        title={isEn ? 'List View' : 'Danh sách'}
                                    >
                                        <List className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Categories Tabs (Hide 0-count empty categories) */}
                    <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
                        {categories
                            .filter((cat) => cat.id === 'all' || cat.count > 0)
                            .map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => setSelectedCategory(cat.id)}
                                className={`px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all cursor-pointer ${
                                    selectedCategory === cat.id
                                        ? 'bg-primary text-white shadow-md shadow-primary/25'
                                        : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                                }`}
                            >
                                {translateCatName(cat.id, cat.name)}
                                <span className={`ml-1.5 text-xs ${selectedCategory === cat.id ? 'text-white/70' : 'text-gray-400'}`}>
                                    ({cat.count})
                                </span>
                            </button>
                        ))}
                    </div>

                    {/* Main Content - Website Grid */}
                    <div>
                        {viewMode === 'grid' ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {filteredWebsites.map((website) => (
                                    <div
                                        key={website.slug}
                                        className="group bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-xl hover:-translate-y-1 hover:border-primary/40 transition-all duration-300 flex flex-col"
                                    >
                                        {/* Browser Chrome Bar */}
                                        <div className="px-3.5 py-2 bg-slate-100 border-b border-slate-200 flex items-center justify-between gap-2">
                                            <div className="flex items-center gap-1.5 shrink-0">
                                                <span className="w-2.5 h-2.5 rounded-full bg-rose-400 inline-block" />
                                                <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" />
                                                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block" />
                                            </div>
                                            <div className="flex-1 mx-2 px-2.5 py-0.5 bg-white rounded-md border border-slate-200/80 text-[10px] font-mono text-slate-500 truncate text-center">
                                                nemark.vn/{website.slug}
                                            </div>
                                            <div className="flex items-center gap-0.5 text-amber-500 text-xs font-bold shrink-0">
                                                <Star className="w-3.5 h-3.5 fill-current" />
                                                <span>{website.rating}</span>
                                            </div>
                                        </div>

                                        {/* Clean 16:9 Browser Viewport Image (no pill covering logo) */}
                                        <div
                                            onClick={() => setPreviewProduct(website)}
                                            className="relative aspect-video overflow-hidden bg-slate-900 cursor-pointer border-b border-slate-100"
                                        >
                                            <img
                                                src={website.image}
                                                alt={website.title}
                                                className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                                            />
                                            {/* Subtle desktop hover indicator */}
                                            <div className="hidden sm:flex absolute inset-0 bg-slate-950/35 opacity-0 group-hover:opacity-100 transition-opacity items-center justify-center pointer-events-none">
                                                <span className="px-4 py-2 rounded-full bg-white/95 text-slate-900 font-bold text-xs shadow-lg flex items-center gap-1.5">
                                                    <Eye className="w-3.5 h-3.5 text-primary" />
                                                    <span>{isEn ? 'Open Live Demo' : 'Mở Demo Tương Tác'}</span>
                                                </span>
                                            </div>
                                        </div>

                                        {/* Card Body */}
                                        <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                                            <div>
                                                <div className="flex items-center justify-between gap-2 mb-2">
                                                    <span className="px-2.5 py-0.5 bg-blue-50 text-primary border border-blue-100 text-[11px] font-bold rounded-full">
                                                        {translateCatName(website.categoryId, website.categoryLabel)}
                                                    </span>
                                                    <span className="text-primary font-extrabold text-sm">
                                                        {formatTemplatePrice(website.price)}
                                                    </span>
                                                </div>

                                                <Link href={`${prefix}/mau-website/${website.slug}`}>
                                                    <h3 className="font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors line-clamp-2 text-base leading-snug">
                                                        {website.title}
                                                    </h3>
                                                </Link>

                                                <div className="flex flex-wrap gap-1.5 mb-4">
                                                    {website.tags.slice(0, 3).map((tag, i) => (
                                                        <span key={i} className="px-2 py-0.5 bg-slate-100 text-slate-600 text-[11px] font-medium rounded-md">
                                                            {tag}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Always-visible Conversion Footer CTAs (Mobile + Desktop) */}
                                            <div className="flex items-center gap-2 pt-3 border-t border-slate-100">
                                                <button
                                                    type="button"
                                                    onClick={() => setPreviewProduct(website)}
                                                    className="flex-1 py-2.5 px-3 bg-primary hover:bg-primary-dark text-white font-bold text-xs rounded-xl shadow-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                                                >
                                                    <Eye className="w-3.5 h-3.5" />
                                                    <span>{isEn ? 'Live Demo' : 'Xem Demo'}</span>
                                                </button>
                                                <Link
                                                    href={`${prefix}/mau-website/${website.slug}`}
                                                    className="py-2.5 px-3.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-xl flex items-center justify-center gap-1 transition-colors whitespace-nowrap"
                                                >
                                                    <span>{isEn ? 'Details' : 'Chi tiết'}</span>
                                                    <ArrowUpRight className="w-3.5 h-3.5" />
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {filteredWebsites.map((website) => (
                                    <div
                                        key={website.slug}
                                        className="group flex flex-col sm:flex-row gap-4 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-lg hover:border-primary/30 transition-all p-4"
                                    >
                                        {/* Image */}
                                        <div
                                            onClick={() => setPreviewProduct(website)}
                                            className="w-full sm:w-64 aspect-video shrink-0 rounded-xl overflow-hidden bg-slate-900 relative cursor-pointer border border-slate-200"
                                        >
                                            <img
                                                src={website.image}
                                                alt={website.title}
                                                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                                            />
                                        </div>

                                        {/* Content */}
                                        <div className="flex-1 flex flex-col justify-between">
                                            <div>
                                                <div className="flex items-start justify-between gap-2 mb-2">
                                                    <Link href={`${prefix}/mau-website/${website.slug}`}>
                                                        <h3 className="font-bold text-slate-900 group-hover:text-primary transition-colors text-base">
                                                            {website.title}
                                                        </h3>
                                                    </Link>
                                                    <span className="px-3 py-1 bg-blue-50 text-primary border border-blue-100 text-xs font-bold rounded-full shrink-0">
                                                        {translateCatName(website.categoryId, website.categoryLabel)}
                                                    </span>
                                                </div>

                                                <p className="text-sm text-slate-600 line-clamp-2 mb-3">
                                                    {website.description}
                                                </p>

                                                <div className="flex flex-wrap gap-1.5 mb-3">
                                                    {website.tags.slice(0, 4).map((tag, i) => (
                                                        <span key={i} className="px-2 py-0.5 bg-slate-100 text-slate-600 text-xs rounded-md">
                                                            {tag}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Footer */}
                                            <div className="flex items-center justify-between gap-4 pt-3 border-t border-slate-100">
                                                <div className="flex items-center gap-4">
                                                    <div className="flex items-center gap-1 text-amber-500">
                                                        <Star className="w-4 h-4 fill-current" />
                                                        <span className="font-bold text-sm">{website.rating}</span>
                                                    </div>
                                                    <span className="text-primary font-extrabold">{formatTemplatePrice(website.price)}</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <button
                                                        type="button"
                                                        onClick={() => setPreviewProduct(website)}
                                                        className="px-4 py-2 bg-primary hover:bg-primary-dark text-white font-bold text-xs rounded-xl transition-colors cursor-pointer flex items-center gap-1.5"
                                                    >
                                                        <Eye className="w-3.5 h-3.5" />
                                                        <span>{isEn ? 'Live Demo' : 'Xem Demo'}</span>
                                                    </button>
                                                    <Link
                                                        href={`${prefix}/mau-website/${website.slug}`}
                                                        className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-xl transition-colors"
                                                    >
                                                        {isEn ? 'Details' : 'Chi tiết'}
                                                    </Link>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {filteredWebsites.length === 0 && (
                            <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
                                <div className="text-gray-400 mb-4">
                                    <Search className="w-16 h-16 mx-auto" />
                                </div>
                                <h3 className="text-lg font-semibold text-gray-700 mb-2">
                                    {isEn ? 'No Matching Templates Found' : 'Không tìm thấy kết quả'}
                                </h3>
                                <p className="text-gray-500">
                                    {isEn
                                        ? 'Try searching a different keyword or switching categories'
                                        : 'Thử tìm kiếm với từ khóa khác hoặc chọn danh mục khác'}
                                </p>
                            </div>
                        )}

                        {/* Transparent 3-Tier Pricing Summary Banner */}
                        <div className="mt-10 bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 sm:p-8 text-white shadow-xl">
                            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                                <div className="space-y-1.5 max-w-xl">
                                    <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                                        {isEn ? 'Transparent Deployment Pricing' : 'Bảng Giá Triển Khai Minh Bạch'}
                                    </div>
                                    <h3 className="text-xl sm:text-2xl font-extrabold">
                                        {isEn
                                            ? 'Choose a launch package aligned with your budget'
                                            : 'Chọn gói triển khai phù hợp với ngân sách của bạn'}
                                    </h3>
                                    <p className="text-xs sm:text-sm text-slate-300">
                                        {isEn
                                            ? `100% refundable template reservation fee (${depositUsd} USD via PayPal / USDT TRC20 / VietQR) credited toward your contract.`
                                            : `Hoàn 100% tiền cọc giữ mẫu (${settings.depositAmount.toLocaleString('vi-VN')} ₫) khi ký hợp đồng triển khai hoặc bàn giao source code.`}
                                    </p>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 flex-1">
                                    <div className="rounded-xl bg-white/10 border border-white/15 p-3.5">
                                        <div className="text-[11px] text-slate-300 font-medium">
                                            {isEn ? 'Quick Launch' : 'Triển khai theo mẫu'}
                                        </div>
                                        <div className="text-base sm:text-lg font-extrabold text-white mt-1">
                                            {isEn ? parseVndToUsd(settings.pricingQuickStart, rate, '$59+') : settings.pricingQuickStart}
                                        </div>
                                    </div>
                                    <div className="rounded-xl bg-blue-500/20 border border-blue-400/40 p-3.5">
                                        <div className="text-[11px] text-blue-200 font-medium">
                                            {isEn ? 'Custom Branding' : 'Tùy chỉnh yêu cầu'}
                                        </div>
                                        <div className="text-base sm:text-lg font-extrabold text-white mt-1">
                                            {isEn ? parseVndToUsd(settings.pricingCustom, rate, '$199+') : settings.pricingCustom}
                                        </div>
                                    </div>
                                    <div className="rounded-xl bg-emerald-500/20 border border-emerald-400/40 p-3.5">
                                        <div className="text-[11px] text-emerald-200 font-medium">
                                            {isEn ? 'Full Source Handover' : 'Bàn giao Full Source'}
                                        </div>
                                        <div className="text-base sm:text-lg font-extrabold text-emerald-300 mt-1">
                                            {isEn ? parseVndToUsd(settings.pricingSource, rate, '$475+') : settings.pricingSource}
                                        </div>
                                    </div>
                                </div>

                                <div className="shrink-0">
                                    <Link
                                        href={`${prefix}/dich-vu/thiet-ke-website#quick-quote`}
                                        className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-white text-slate-900 hover:bg-blue-50 font-bold text-sm transition whitespace-nowrap"
                                    >
                                        {isEn ? 'Cost Calculator →' : 'Dự toán chi phí →'}
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* Device Preview Modal */}
            {previewProduct && (
                <DevicePreviewModal
                    isOpen={!!previewProduct}
                    onClose={() => setPreviewProduct(null)}
                    product={previewProduct}
                    onOpenContactModal={() => {
                        setOrderingTemplate(previewProduct)
                        setIsDepositModalOpen(true)
                    }}
                />
            )}

            {/* Order Deposit Modal */}
            <OrderDepositModal
                isOpen={isDepositModalOpen}
                onClose={() => setIsDepositModalOpen(false)}
                template={orderingTemplate || previewProduct}
            />

            <ContactModal isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} />
            <Footer />
        </div>
    )
}
