'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Header from '@/components/common/header/Header'
import Footer from '@/components/common/footer/Footer'
import ContactModal from '@/components/common/modal/ContactModal'
import AOS from 'aos'
import type { NewsBlogItem } from './NewsListClient'

function formatDate(dateString: string): string {
    const date = new Date(dateString)
    return date.toLocaleDateString('vi-VN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    })
}

function estimateReadTime(content: string): string {
    const wordsPerMinute = 200
    const wordCount = content?.split(/\s+/).length || 0
    const minutes = Math.ceil(wordCount / wordsPerMinute)
    return `${Math.max(1, minutes)} phút đọc`
}

export default function NewsArticleClient({ blog }: { blog: NewsBlogItem }) {
    const [isContactModalOpen, setIsContactModalOpen] = useState(false)

    useEffect(() => {
        AOS.init({
            duration: 800,
            once: true,
            easing: 'ease-out-cubic',
        })
    }, [])

    return (
        <div className="min-h-screen bg-white text-black overflow-x-clip">
            <Header onOpenContactModal={() => setIsContactModalOpen(true)} />

            <main className="flex flex-col items-center w-full pb-20">
                {/* Breadcrumbs & Meta */}
                <div className="w-full max-w-4xl px-4 md:px-8 pt-28 pb-4" data-aos="fade-up">
                    <div className="flex flex-wrap items-center gap-2 mb-6 text-sm md:text-base">
                        <Link className="text-primary font-medium hover:underline" href="/">Trang chủ</Link>
                        <span className="text-slate-500">/</span>
                        <Link className="text-primary font-medium hover:underline" href="/news">Tin tức</Link>
                        <span className="text-slate-500">/</span>
                        <span className="text-slate-900 font-semibold line-clamp-1">{blog.title}</span>
                    </div>

                    <h1 className="text-slate-900 text-3xl md:text-4xl lg:text-[42px] font-heading font-bold leading-[1.2] tracking-tight mb-6">
                        {blog.title}
                    </h1>

                    <div className="flex flex-wrap items-center gap-4 border-b border-slate-200 pb-6 mb-8">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                                <span className="material-icons-outlined text-sm">person</span>
                            </div>
                            <span className="text-sm font-semibold text-black">{blog.created_by}</span>
                        </div>
                        <span className="text-slate-300">|</span>
                        <div className="flex items-center gap-1 text-slate-700 text-sm">
                            <span className="material-icons-outlined text-lg">calendar_today</span>
                            <span>{formatDate(blog.created_at)}</span>
                        </div>
                        <span className="text-slate-300">|</span>
                        <div className="flex items-center gap-1 text-slate-700 text-sm">
                            <span className="material-icons-outlined text-lg">schedule</span>
                            <span>{estimateReadTime(blog.main_content)}</span>
                        </div>
                    </div>
                </div>

                {/* Featured Image (real img element for Google Image SEO) */}
                {blog.image_url && (
                    <div className="w-full max-w-5xl px-4 md:px-8 mb-10" data-aos="fade-up" data-aos-delay="100">
                        <div className="relative w-full aspect-[21/9] rounded-2xl overflow-hidden shadow-lg group bg-slate-100">
                            <img
                                src={blog.image_url}
                                alt={blog.title}
                                className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700"
                            />
                        </div>
                    </div>
                )}

                {/* Article Content */}
                <article className="w-full max-w-4xl px-4 md:px-8" data-aos="fade-up" data-aos-delay="200">
                    {blog.meta_des && (
                        <div className="bg-primary-light/20 border-l-4 border-primary p-6 rounded-r-lg mb-10">
                            <p className="text-black text-lg font-medium italic leading-relaxed">
                                {blog.meta_des}
                            </p>
                        </div>
                    )}

                    <div
                        className="prose prose-lg max-w-none
                            prose-headings:text-slate-900 prose-headings:font-bold prose-headings:mt-8 prose-headings:mb-4
                            prose-h1:text-3xl prose-h2:text-2xl prose-h3:text-xl prose-h4:text-lg
                            prose-p:text-slate-700 prose-p:leading-relaxed prose-p:mb-4
                            prose-strong:text-slate-900 prose-strong:font-bold
                            prose-ul:list-disc prose-ul:pl-6 prose-ul:my-4
                            prose-ol:list-decimal prose-ol:pl-6 prose-ol:my-4
                            prose-li:text-slate-700 prose-li:mb-2
                            prose-a:text-primary prose-a:underline prose-a:hover:text-primary-dark
                            prose-blockquote:border-l-4 prose-blockquote:border-primary prose-blockquote:pl-4 prose-blockquote:italic prose-blockquote:text-slate-600
                            prose-img:rounded-lg prose-img:shadow-md prose-img:my-6
                            break-words"
                        style={{ wordBreak: 'break-word', overflowWrap: 'break-word' }}
                    >
                        <div
                            dangerouslySetInnerHTML={{ __html: blog.main_content }}
                            style={{ wordBreak: 'break-word', overflowWrap: 'break-word' }}
                        />
                    </div>
                </article>

                {/* CTA Box */}
                <div className="w-full max-w-4xl px-4 md:px-8 mt-12" data-aos="fade-up">
                    <div className="bg-gradient-to-br from-primary to-primary-dark border border-primary/30 rounded-2xl p-8 md:p-10 text-center shadow-xl relative overflow-hidden">
                        <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 relative z-10">
                            NEMARK – GIẢI PHÁP SỐ TỐI ƯU CHO DOANH NGHIỆP
                        </h3>
                        <p className="text-slate-200 mb-8 max-w-2xl mx-auto relative z-10">
                            Chúng tôi cung cấp giải pháp thiết kế website chuẩn SEO, tốc độ cao và bàn giao toàn quyền quản trị cho doanh nghiệp của bạn.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto mb-8 text-left relative z-10">
                            {[
                                'Thiết kế chuẩn UX/UI',
                                'Tối ưu SEO On-page & Schema',
                                'Kết nối tên miền & SSL riêng',
                                'Hỗ trợ kỹ thuật 24/7',
                            ].map((feat) => (
                                <div key={feat} className="flex items-center gap-3 bg-white/10 p-3 rounded-lg">
                                    <span className="material-icons-outlined text-blue-200">verified</span>
                                    <span className="font-medium text-white text-sm">{feat}</span>
                                </div>
                            ))}
                        </div>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 relative z-10">
                            <button
                                type="button"
                                onClick={() => setIsContactModalOpen(true)}
                                className="inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold text-base py-3.5 px-7 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 w-full sm:w-auto cursor-pointer"
                            >
                                <span className="material-icons-outlined">mail</span>
                                <span>Nhận tư vấn miễn phí</span>
                            </button>
                            <Link
                                href="/mau-website"
                                className="inline-flex items-center justify-center gap-2 bg-white text-slate-900 hover:bg-slate-100 font-bold text-base py-3.5 px-7 rounded-full shadow-lg transition-all w-full sm:w-auto"
                            >
                                <span>Xem kho mẫu website</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />

            <ContactModal
                isOpen={isContactModalOpen}
                onClose={() => setIsContactModalOpen(false)}
            />
        </div>
    )
}
