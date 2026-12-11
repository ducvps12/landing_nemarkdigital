'use client'

import Image from 'next/image'
import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import ContactModal from '@/components/common/modal/ContactModal'
import CorporateTrustStrip from '@/components/common/sections/CorporateTrustStrip'

export default function HeroSection() {
    const [isModalOpen, setIsModalOpen] = useState(false)

    return (
        <section className="relative bg-gradient-to-br from-[#0F2854] via-[#1C4D8D] to-[#2563EB] overflow-hidden min-h-[72vh] flex items-center pt-24 pb-16">
            <div className="absolute inset-0 pointer-events-none opacity-10 bg-[radial-gradient(#FFFFFF_1px,transparent_1px)] [background-size:24px_24px]" />

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16 w-full z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                    {/* Left Content */}
                    <div className="lg:col-span-7 flex flex-col gap-6" data-aos="fade-right">
                        <span className="inline-flex items-center gap-2 w-fit px-3.5 py-1.5 rounded-full bg-white/15 border border-white/25 text-sky-100 text-xs font-bold uppercase tracking-wider">
                            <span className="w-2 h-2 rounded-full bg-emerald-400" />
                            Giám sát &amp; Vận hành hệ thống 24/7
                        </span>

                        <h1 className="text-white text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight">
                            Dịch vụ Bảo Trì &amp; Vận Hành
                            <span className="block text-amber-300 mt-1">Website Chuyên Nghiệp</span>
                        </h1>

                        <p className="text-sky-100 text-base md:text-lg leading-relaxed max-w-xl">
                            Giải pháp chăm sóc kỹ thuật định kỳ, sao lưu dữ liệu tự động và giám sát Uptime 24/7 giúp website doanh nghiệp{' '}
                            <strong className="text-white">vận hành ổn định</strong>, <strong className="text-white">bảo mật tối đa</strong> và xử lý sự cố tức thì.
                        </p>

                        <div className="flex flex-wrap gap-4 pt-1">
                            <button
                                onClick={() => setIsModalOpen(true)}
                                className="group bg-amber-400 hover:bg-amber-300 text-[#0F2854] px-8 py-4 rounded-xl text-sm sm:text-base font-extrabold transition-all duration-300 shadow-lg hover:scale-[1.02] uppercase tracking-wider inline-flex items-center gap-2"
                            >
                                <span>TƯ VẤN MIỄN PHÍ</span>
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>

                        <CorporateTrustStrip
                            theme="dark"
                            badgeText="Cam kết Uptime 99.9%"
                            stats={[{ value: '500+', label: 'website đang bảo trì ổn định' }]}
                        />
                    </div>

                    {/* Right Clean Browser-Framed Showcase */}
                    <div className="lg:col-span-5 flex justify-center lg:justify-end" data-aos="fade-left">
                        <div className="w-full max-w-[440px] rounded-2xl bg-white p-4 shadow-2xl border border-white/30">
                            <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
                                <div className="flex gap-1.5">
                                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                                </div>
                                <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                                    ● Uptime 99.9% Active
                                </span>
                            </div>
                            <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-slate-50">
                                <Image
                                    src="/images/nemark-maintenance-hero.png"
                                    alt="Chuyên gia bảo trì & vận hành website Nemark"
                                    fill
                                    className="object-contain p-2"
                                    priority
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <ContactModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                defaultService="Bảo trì & Vận hành Website"
            />
        </section>
    )
}
