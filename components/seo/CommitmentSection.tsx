'use client'

import Image from 'next/image'
import { useState } from 'react'
import { useLocale } from 'next-intl'
import { Check, ArrowRight } from 'lucide-react'
import ContactModal from '@/components/common/modal/ContactModal'

export default function CommitmentSection() {
    const locale = useLocale()
    const isEn = locale === 'en'
    const [isModalOpen, setIsModalOpen] = useState(false)

    const commitments = isEn
        ? [
              'Written SLA committing to transparent target rankings & organic traffic milestones',
              '100% White-Hat SEO methodology engineered to endure Google Core Updates',
              'Complimentary Technical SEO fixes, Schema JSON-LD & Core Web Vitals optimization',
              'Weekly transparent reporting via Google Search Console & Google Analytics 4',
          ]
        : [
              'Cam kết KPI Top từ khóa & tăng trưởng Organic Traffic minh bạch bằng văn bản',
              'Triển khai 100% kỹ thuật White-Hat SEO bền vững qua mọi đợt Google Update',
              'Hoàn thiện Technical SEO, Schema JSON-LD & tối ưu Core Web Vitals miễn phí',
              'Báo cáo tiến độ thứ hạng hàng tuần trên Search Console & Google Analytics 4',
          ]

    return (
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
            <div className="max-w-7xl mx-auto">
                <div className="bg-gradient-to-r from-primary-darker via-blue-700 to-blue-600 rounded-3xl overflow-hidden shadow-2xl">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 items-center">
                        {/* Left Content */}
                        <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center" data-aos="fade-right">
                            <div className="mb-8">
                                <span className="inline-block text-xs font-bold uppercase tracking-widest text-sky-200 mb-2">
                                    {isEn ? 'Performance Guarantee' : 'Bảo chứng hiệu quả'}
                                </span>
                                <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-3">
                                    {isEn ? 'OUR COMMITMENT' : 'NEMARK CAM KẾT'}
                                </h2>
                                <div className="w-20 h-1 bg-amber-400 rounded-full" />
                            </div>

                            <div className="space-y-4 mb-8">
                                {commitments.map((commitment, index) => (
                                    <div key={index} className="flex items-start gap-3.5">
                                        <div className="flex-shrink-0 w-6 h-6 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center mt-0.5 shadow-sm">
                                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                                        </div>
                                        <p className="text-white/95 text-base md:text-lg leading-relaxed">
                                            {commitment}
                                        </p>
                                    </div>
                                ))}
                            </div>

                            <div>
                                <button
                                    onClick={() => setIsModalOpen(true)}
                                    className="group inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-base md:text-lg px-8 py-4 rounded-full transition-all duration-300 hover:scale-105 shadow-lg shadow-amber-400/25"
                                >
                                    <span>{isEn ? 'BOOK FREE SEO STRATEGY CALL' : 'TƯ VẤN SEO NGAY'}</span>
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </button>
                            </div>
                        </div>

                        {/* Right Image */}
                        <div className="relative flex items-end justify-center p-8 lg:p-12" data-aos="fade-left">
                            <div className="bg-white/95 rounded-3xl p-6 pb-0 shadow-2xl relative overflow-hidden max-w-md w-full border border-white/40">
                                <div className="absolute -top-6 -left-6 w-28 h-28 bg-blue-100 rounded-full blur-xl animate-float" />
                                <div className="absolute top-10 right-10 w-3 h-3 bg-blue-500 rounded-full animate-ping" />
                                <div className="absolute bottom-14 left-10 w-2.5 h-2.5 bg-amber-400 rounded-full animate-pulse" />

                                <div className="relative z-10">
                                    <Image
                                        src="/images/seo/presenter.png"
                                        alt={isEn ? 'Nemark SEO Strategy Consultant' : 'Chuyên gia tư vấn chiến lược SEO Nemark'}
                                        width={400}
                                        height={500}
                                        className="w-full h-auto object-contain drop-shadow-md"
                                        priority
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <ContactModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                defaultService={isEn ? 'Full-Stack SEO Service - Nemark' : 'Dịch vụ SEO Tổng thể - Nemark'}
            />
        </section>
    )
}
