'use client'

import Image from 'next/image'
import Link from 'next/link'
import Header from '@/components/common/header/Header'
import Footer from '@/components/common/footer/Footer'
import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import AOS from 'aos'
import { Search, Filter, Grid, List, Star, Heart } from 'lucide-react'
import ContactModal from '@/components/common/modal/ContactModal'
import { websiteTemplates, listingCategories } from '@/lib/websiteData'

export default function MauWebsitePage() {
    const searchParams = useSearchParams()
    const categoryParam = searchParams.get('category')

    const [isContactModalOpen, setIsContactModalOpen] = useState(false)
    const [selectedCategory, setSelectedCategory] = useState(categoryParam || 'all')
    const [searchTerm, setSearchTerm] = useState('')
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

    useEffect(() => {
        AOS.init({
            duration: 800,
            once: true,
            easing: 'ease-out-cubic'
        })
    }, [])

    useEffect(() => {
        if (categoryParam) {
            setSelectedCategory(categoryParam)
        }
    }, [categoryParam])

    const categories = listingCategories

    const websites = websiteTemplates.map((t, i) => ({
        id: i + 1,
        title: t.title,
        slug: t.slug,
        image: t.image,
        category: t.categoryId,
        categoryLabel: t.categoryLabel,
        price: t.price,
        rating: t.rating,
        likes: t.likes,
        tags: t.tags,
    }))

    const filteredWebsites = websites.filter(website => {
        const matchesCategory = selectedCategory === 'all' || website.category === selectedCategory
        const matchesSearch = website.title.toLowerCase().includes(searchTerm.toLowerCase())
        return matchesCategory && matchesSearch
    })

    return (
        <div className="min-h-screen bg-gray-50">
            <Header onOpenContactModal={() => setIsContactModalOpen(true)} />

            {/* Hero Section - Full Width */}
            <section className="pt-28 pb-14 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #1e2a5e 0%, #3953D4 50%, #2563eb 100%)' }}>
                <div className="absolute inset-0">
                    <div className="absolute top-10 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl" />
                    <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-300/5 rounded-full blur-3xl" />
                </div>
                <div className="max-w-[1440px] mx-auto px-4 lg:px-8 relative z-10" data-aos="fade-up">
                    <h1 className="text-3xl lg:text-5xl font-bold text-white mb-4 text-center">
                        Bộ Sưu Tập <span className="text-blue-200">Mẫu Website</span>
                    </h1>
                    <p className="text-blue-100 max-w-2xl mx-auto text-center text-lg mb-8">
                        Khám phá hơn 100+ mẫu website đẹp, hiện đại và chuyên nghiệp.
                        Tất cả đều được tối ưu SEO và responsive trên mọi thiết bị.
                    </p>
                    <div className="flex justify-center">
                        <div className="flex items-center gap-6 text-white/80 text-sm">
                            <div className="flex items-center gap-2">
                                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                                <span>Cập nhật liên tục</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Star className="w-4 h-4 text-amber-400 fill-current" />
                                <span>Đánh giá 4.8/5</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <main className="py-10">
                <div className="max-w-[1440px] mx-auto px-4 lg:px-8">

                    {/* Search & Filter Bar */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 lg:p-5 mb-8 -mt-8 relative z-20" data-aos="fade-up">
                        <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
                            {/* Search */}
                            <div className="relative flex-1 max-w-lg w-full">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Tìm kiếm mẫu website..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-sm"
                                />
                            </div>

                            {/* Results count + View Toggle */}
                            <div className="flex items-center gap-4">
                                <span className="text-sm text-gray-500">
                                    <span className="font-semibold text-gray-900">{filteredWebsites.length}</span> mẫu website
                                </span>
                                <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
                                    <button
                                        onClick={() => setViewMode('grid')}
                                        className={`p-2 rounded-md transition-all ${viewMode === 'grid'
                                            ? 'bg-white text-primary shadow-sm'
                                            : 'text-gray-400 hover:text-gray-600'
                                            }`}
                                    >
                                        <Grid className="w-4 h-4" />
                                    </button>
                                    <button
                                        onClick={() => setViewMode('list')}
                                        className={`p-2 rounded-md transition-all ${viewMode === 'list'
                                            ? 'bg-white text-primary shadow-sm'
                                            : 'text-gray-400 hover:text-gray-600'
                                            }`}
                                    >
                                        <List className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Category Pills - Horizontal */}
                    <div className="flex flex-wrap gap-2 mb-8" data-aos="fade-up" data-aos-delay="100">
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => setSelectedCategory(cat.id)}
                                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${selectedCategory === cat.id
                                    ? 'bg-primary text-white shadow-lg shadow-primary/25'
                                    : 'bg-white text-gray-600 border border-gray-200 hover:border-primary/40 hover:text-primary hover:shadow-sm'
                                    }`}
                            >
                                {cat.name}
                                <span className={`ml-1.5 text-xs ${selectedCategory === cat.id ? 'text-white/70' : 'text-gray-400'}`}>
                                    ({cat.count})
                                </span>
                            </button>
                        ))}
                    </div>

                    {/* Main Content - Website Grid */}
                    <div>
                        {viewMode === 'grid' ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6">
                                {filteredWebsites.map((website, index) => (
                                    <Link
                                        key={website.id}
                                        href={`/mau-website/${website.slug}`}
                                        className="group bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg hover:border-primary/30 transition-all"
                                        data-aos="fade-up"
                                        data-aos-delay={index * 100}
                                    >
                                        {/* Image */}
                                        <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                                            <img
                                                src={website.image}
                                                alt={website.title}
                                                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                                            />
                                            <div className="absolute top-3 left-3">
                                                <span className="px-3 py-1 bg-primary text-white text-xs font-medium rounded-full">
                                                    {website.categoryLabel}
                                                </span>
                                            </div>
                                            <button className="absolute top-3 right-3 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center text-gray-400 hover:text-red-500 transition-colors">
                                                <Heart className="w-4 h-4" />
                                            </button>
                                        </div>

                                        {/* Content */}
                                        <div className="p-4">
                                            <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-primary transition-colors line-clamp-2">
                                                {website.title}
                                            </h3>

                                            {/* Tags */}
                                            <div className="flex flex-wrap gap-1 mb-3">
                                                {website.tags.slice(0, 3).map((tag, i) => (
                                                    <span key={i} className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded">
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>

                                            {/* Footer */}
                                            <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                                                <div className="flex items-center gap-1 text-amber-500">
                                                    <Star className="w-4 h-4 fill-current" />
                                                    <span className="font-medium text-sm">{website.rating}</span>
                                                </div>
                                                <span className="text-primary font-semibold">{website.price}</span>
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {filteredWebsites.map((website, index) => (
                                    <Link
                                        key={website.id}
                                        href={`/mau-website/${website.slug}`}
                                        className="group flex gap-4 bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg hover:border-primary/30 transition-all p-4"
                                        data-aos="fade-up"
                                        data-aos-delay={index * 50}
                                    >
                                        {/* Image */}
                                        <div className="w-48 h-32 shrink-0 rounded-lg overflow-hidden bg-gray-100">
                                            <img
                                                src={website.image}
                                                alt={website.title}
                                                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                                            />
                                        </div>

                                        {/* Content */}
                                        <div className="flex-1">
                                            <div className="flex items-start justify-between mb-2">
                                                <h3 className="font-semibold text-gray-900 group-hover:text-primary transition-colors">
                                                    {website.title}
                                                </h3>
                                                <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
                                                    {website.categoryLabel}
                                                </span>
                                            </div>

                                            {/* Tags */}
                                            <div className="flex flex-wrap gap-1 mb-3">
                                                {website.tags.map((tag, i) => (
                                                    <span key={i} className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded">
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>

                                            {/* Footer */}
                                            <div className="flex items-center gap-4">
                                                <div className="flex items-center gap-1 text-amber-500">
                                                    <Star className="w-4 h-4 fill-current" />
                                                    <span className="font-medium text-sm">{website.rating}</span>
                                                </div>
                                                <div className="flex items-center gap-1 text-gray-400">
                                                    <Heart className="w-4 h-4" />
                                                    <span className="text-sm">{website.likes}</span>
                                                </div>
                                                <span className="ml-auto text-primary font-semibold">{website.price}</span>
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        )}

                        {filteredWebsites.length === 0 && (
                            <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
                                <div className="text-gray-400 mb-4">
                                    <Search className="w-16 h-16 mx-auto" />
                                </div>
                                <h3 className="text-lg font-semibold text-gray-700 mb-2">
                                    Không tìm thấy kết quả
                                </h3>
                                <p className="text-gray-500">
                                    Thử tìm kiếm với từ khóa khác hoặc chọn danh mục khác
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </main>

            <ContactModal isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} />
            <Footer />
        </div>
    )
}
