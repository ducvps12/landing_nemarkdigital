'use client'

import Image from 'next/image'
import { useState } from 'react'
import ContactModal from '@/components/common/modal/ContactModal'

export default function HeroSection() {
    const [isModalOpen, setIsModalOpen] = useState(false)
    const benefits = [
        'Tích hợp thanh toán online nhanh chóng, an toàn',
        'Kết nối API với hệ thống bên thứ ba, đồng bộ dữ liệu real-time',
        'Quản lý khách hàng tập trung qua CRM',
        'Tự động hóa quy trình bán hàng & chăm sóc khách hàng',
        'Sẵn sàng mở rộng hệ thống khi doanh nghiệp tăng trưởng'
    ]

    return (
        <section className="relative bg-gradient-to-br from-[#0F2854] via-[#1C4D8D] to-[#2563EB] overflow-hidden min-h-[72vh] flex items-center pt-24 pb-16">
            <div className="absolute inset-0 pointer-events-none opacity-10 bg-[radial-gradient(#FFFFFF_1px,transparent_1px)] [background-size:24px_24px]" />

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16 w-full z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

                    {/* Left Content */}
                    <div className="lg:col-span-7 flex flex-col gap-5" data-aos="fade-right">
                        <span className="inline-flex items-center gap-2 w-fit px-3.5 py-1.5 rounded-full bg-white/15 border border-white/25 text-sky-100 text-xs font-bold uppercase tracking-wider">
                            <span className="w-2 h-2 rounded-full bg-amber-400" />
                            Kết nối hệ thống &amp; Tự động hóa
                        </span>

                        {/* Main Heading */}
                        <h1 className="text-white text-3xl md:text-4xl lg:text-[2.65rem] font-extrabold leading-tight tracking-tight">
                            Tích Hợp Thanh Toán, API &amp; CRM Cho Doanh Nghiệp
                        </h1>

                        {/* Subtitle */}
                        <div className="space-y-1.5">
                            <p className="text-amber-300 text-base md:text-lg font-bold tracking-wide">
                                Tự động hóa thông minh – Quản lý tập trung – Bán hàng hiệu quả hơn
                            </p>
                            <p className="text-sky-100/90 text-sm md:text-base">
                                Tối ưu vận hành – Đồng bộ dữ liệu real-time – Mở rộng hệ thống linh hoạt
                            </p>
                        </div>

                        {/* Benefits List */}
                        <div className="space-y-2.5">
                            <p className="text-white font-semibold text-sm uppercase tracking-wider">NEMARK giúp doanh nghiệp bạn:</p>
                            {benefits.map((benefit, index) => (
                                <div key={index} className="flex items-start gap-2.5">
                                    <span className="text-amber-300 mt-0.5 flex-shrink-0">
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                        </svg>
                                    </span>
                                    <span className="text-white/95 text-sm md:text-base">{benefit}</span>
                                </div>
                            ))}
                        </div>

                        {/* CTA Button */}
                        <div className="pt-2">
                            <button
                                onClick={() => setIsModalOpen(true)}
                                className="group px-8 py-4 bg-amber-400 hover:bg-amber-300 text-[#0F2854] font-extrabold rounded-xl shadow-lg transition-all duration-300 hover:scale-[1.02] uppercase tracking-wider text-sm inline-flex items-center justify-center gap-2"
                            >
                                Nhận Tư Vấn Ngay
                                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                </svg>
                            </button>
                        </div>
                    </div>

                    {/* Right - Framed Executive Window Card */}
                    <div className="lg:col-span-5 flex justify-center lg:justify-end" data-aos="fade-left">
                        <div className="w-full max-w-[440px] rounded-2xl bg-white p-4 shadow-2xl border border-white/30">
                            <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
                                <div className="flex gap-1.5">
                                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                                </div>
                                <span className="text-[11px] font-bold text-primary-dark bg-blue-50 px-2.5 py-0.5 rounded-full">
                                    Payment • API • CRM Sync
                                </span>
                            </div>
                            <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-slate-50">
                                <Image
                                    src="/images/nemark-api-hero.png"
                                    alt="Tích hợp thanh toán API CRM"
                                    fill
                                    className="object-contain p-2"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} defaultService="Tích hợp thanh toán, API & CRM" />
        </section>
    )
}
