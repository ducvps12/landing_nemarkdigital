'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useLocale } from 'next-intl'

interface Article {
    id: number
    slug: string
    title: string
    excerpt: string
    date: string
    readTime: string
    icon: string
    image: string
    author: string
}

const fallbackArticlesVi: Article[] = [
    {
        id: 1,
        slug: '1',
        title: 'Xu hướng công nghệ nổi bật năm 2026',
        excerpt: 'Khám phá những xu hướng công nghệ đang định hình tương lai doanh nghiệp số.',
        date: '15/01/2026',
        readTime: '5 phút đọc',
        icon: 'trending_up',
        image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800',
        author: 'Admin',
    },
    {
        id: 2,
        slug: '2',
        title: 'Chuyển đổi số cho doanh nghiệp vừa và nhỏ',
        excerpt: 'Hướng dẫn từng bước để doanh nghiệp SME bắt đầu hành trình chuyển đổi số.',
        date: '10/01/2026',
        readTime: '7 phút đọc',
        icon: 'business',
        image: 'https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=800',
        author: 'Admin',
    },
    {
        id: 3,
        slug: '3',
        title: 'Thiết kế website hiện đại: Những yếu tố then chốt',
        excerpt: 'Tìm hiểu các nguyên tắc thiết kế website chuyên nghiệp và thu hút khách hàng.',
        date: '05/01/2026',
        readTime: '6 phút đọc',
        icon: 'web',
        image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
        author: 'Admin',
    },
]

const fallbackArticlesEn: Article[] = [
    {
        id: 1,
        slug: '1',
        title: 'AI Search & Technical SEO Trends Shaping 2026',
        excerpt: 'How structured data, Core Web Vitals, and E-E-A-T drive organic conversions across global markets.',
        date: 'Jan 15, 2026',
        readTime: '5 min read',
        icon: 'trending_up',
        image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800',
        author: 'Nemark Editorial',
    },
    {
        id: 2,
        slug: '2',
        title: 'Scalable Web Architecture for Growing SMEs',
        excerpt: 'Step-by-step blueprint for migrating legacy sites onto modern Next.js SSR + cloud databases.',
        date: 'Jan 10, 2026',
        readTime: '7 min read',
        icon: 'business',
        image: 'https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=800',
        author: 'Nemark Engineering',
    },
    {
        id: 3,
        slug: '3',
        title: 'Conversion-Focused UX/UI Design Principles',
        excerpt: 'Designing sub-second landing funnels that turn international visitors into high-LTV customers.',
        date: 'Jan 05, 2026',
        readTime: '6 min read',
        icon: 'web',
        image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
        author: 'Nemark Design',
    },
]

function formatDate(dateString: string, isEn: boolean): string {
    const date = new Date(dateString)
    return date.toLocaleDateString(isEn ? 'en-US' : 'vi-VN', {
        day: '2-digit',
        month: isEn ? 'short' : '2-digit',
        year: 'numeric',
    })
}

function estimateReadTime(content: string, isEn: boolean): string {
    const wordsPerMinute = 200
    const wordCount = content?.split(/\s+/).length || 0
    const minutes = Math.ceil(wordCount / wordsPerMinute)
    return isEn ? `${Math.max(1, minutes)} min read` : `${Math.max(1, minutes)} phút đọc`
}

export default function NewsSection() {
    const locale = useLocale()
    const isEn = locale === 'en'
    const prefix = isEn ? '/en' : ''
    const [articles, setArticles] = useState<Article[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function fetchNews() {
            if (isEn) {
                setArticles(fallbackArticlesEn)
                setLoading(false)
                return
            }
            try {
                const response = await fetch('/api/blogs?limit=6')
                const result = await response.json()

                if (result.data && result.data.length > 0) {
                    const mappedArticles: Article[] = result.data.slice(0, 6).map((blog: any) => ({
                        id: blog.id,
                        slug: blog.id.toString(),
                        title: blog.title,
                        excerpt: blog.meta_des || '',
                        date: formatDate(blog.created_at, false),
                        readTime: estimateReadTime(blog.main_content || '', false),
                        icon: 'article',
                        image: blog.image_url
                            ? blog.image_url.startsWith('http')
                                ? blog.image_url
                                : blog.image_url.split('?')[0].trim()
                            : 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800',
                        author: blog.created_by || 'Admin',
                    }))
                    setArticles(mappedArticles)
                } else {
                    setArticles(fallbackArticlesVi)
                }
            } catch {
                setArticles(fallbackArticlesVi)
            } finally {
                setLoading(false)
            }
        }

        fetchNews()
    }, [isEn])

    if (loading) {
        return (
            <section className="w-full py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-white">
                <div className="max-w-7xl mx-auto flex flex-col items-center">
                    <div className="text-center">
                        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary" />
                        <p className="mt-4 text-text-secondary">{isEn ? 'Loading insights...' : 'Đang tải tin tức...'}</p>
                    </div>
                </div>
            </section>
        )
    }

    return (
        <section className="w-full py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-white">
            <div className="max-w-7xl mx-auto flex flex-col items-center">
                {/* Section Header */}
                <div className="mb-12 flex justify-center" data-aos="fade-up">
                    <div className="inline-flex items-center justify-center px-6 py-2 bg-primary/20 border border-primary/30 rounded-full backdrop-blur-sm">
                        <span className="w-2 h-2 rounded-full bg-primary mr-3 animate-pulse" />
                        <h2 className="text-primary text-sm font-bold tracking-[0.15em] uppercase">
                            {isEn ? 'LATEST INSIGHTS' : 'TIN TỨC'}
                        </h2>
                    </div>
                </div>

                {/* News Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
                    {articles.map((article, index) => (
                        <Link
                            key={article.id}
                            href={isEn ? `${prefix}/services/seo` : `/news/${article.slug}`}
                            className="group flex flex-col bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-slate-200 hover:border-primary/30"
                            data-aos="fade-up"
                            data-aos-delay={index * 100}
                        >
                            <div className="relative overflow-hidden aspect-video w-full">
                                <div
                                    className="absolute inset-0 bg-cover bg-center transform group-hover:scale-105 transition-transform duration-500 ease-out"
                                    style={{ backgroundImage: `url('${article.image}')` }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />

                                <div className="absolute top-4 left-4">
                                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary/90 text-white text-xs font-bold">
                                        {article.author}
                                    </span>
                                </div>
                            </div>

                            <div className="flex flex-col flex-grow p-6">
                                <div className="flex items-center gap-2 mb-3">
                                    <span className="material-icons-outlined text-primary text-lg">
                                        {article.icon}
                                    </span>
                                    <span className="text-xs font-medium text-text-secondary">
                                        {article.date}
                                    </span>
                                    <span className="text-slate-400">•</span>
                                    <span className="text-xs font-medium text-text-secondary">
                                        {article.readTime}
                                    </span>
                                </div>

                                <h3 className="text-lg font-bold leading-tight text-text-main group-hover:text-primary transition-colors line-clamp-3 mb-2">
                                    {article.title}
                                </h3>

                                <p className="text-sm text-text-secondary line-clamp-2 mt-auto pt-2">
                                    {article.excerpt}
                                </p>

                                <div className="mt-4 flex items-center gap-1 text-primary text-sm font-semibold group-hover:gap-2 transition-all">
                                    <span>{isEn ? 'Explore insights' : 'Đọc tiếp'}</span>
                                    <span className="material-icons-outlined text-base">arrow_forward</span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* View More Button */}
                <div className="mt-16 w-full flex justify-center" data-aos="fade-up">
                    <Link
                        href={isEn ? '/news' : '/news'}
                        className="group relative inline-flex items-center justify-center px-8 py-3.5 bg-accent hover:bg-accent-dark text-white text-sm font-bold uppercase tracking-wider rounded-lg transition-all duration-300 shadow-lg hover:shadow-accent/30 active:translate-y-0.5"
                    >
                        <span>{isEn ? 'VIEW ALL ARTICLES' : 'XEM THÊM'}</span>
                        <span className="material-icons-outlined ml-2 text-lg transition-transform group-hover:translate-x-1">
                            arrow_forward
                        </span>
                    </Link>
                </div>
            </div>
        </section>
    )
}
