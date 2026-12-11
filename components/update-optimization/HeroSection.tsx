'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Zap, ArrowRight } from 'lucide-react'
import ContactModal from '@/components/common/modal/ContactModal'
import CorporateTrustStrip from '@/components/common/sections/CorporateTrustStrip'

interface HeroSectionProps {
    onOpenContactModal: () => void
}

export default function HeroSection({ onOpenContactModal }: HeroSectionProps) {
    const [isModalOpen, setIsModalOpen] = useState(false)

    return (
        <section className="relative overflow-hidden min-h-[74vh] flex items-center pt-24 pb-16 bg-gradient-to-br from-slate-50 via-blue-50/70 to-sky-100/60">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#1C4D8D_1px,transparent_1px)] [background-size:28px_28px]" />
                <div className="absolute top-12 right-1/4 w-72 h-72 rounded-full bg-blue-300/20 blur-3xl" />
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 w-full z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
                    {/* Left Content */}
                    <div className="flex flex-col gap-5 text-left" data-aos="fade-right">
                        <span className="inline-flex items-center gap-2 w-fit px-3.5 py-1 rounded-full bg-blue-100/80 border border-blue-200 text-[#1C4D8D] text-xs font-bold uppercase tracking-wider">
                            Dịch vụ nâng cấp hệ thống
                        </span>

                        <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight text-[#0F2854]">
                            NÂNG CẤP &amp; TỐI ƯU
                            <span className="block text-primary mt-1">WEBSITE TOÀN DIỆN</span>
                        </h1>

                        <p className="text-base md:text-lg leading-relaxed text-slate-600 max-w-xl">
                            Website cũ kỹ, vận hành chậm chạp làm mất khách hàng? Đừng để đối thủ vượt mặt. Nemark giúp{' '}
                            <strong className="text-[#1C4D8D]">&ldquo;tái sinh&rdquo;</strong> website của bạn: làm mới giao diện UX/UI, tăng tốc độ tải trang và tối ưu tỷ lệ chuyển đổi.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 pt-1">
                            <button
                                onClick={() => setIsModalOpen(true)}
                                className="group px-7 py-3.5 bg-[#0F2854] hover:bg-[#1C4D8D] text-white font-bold rounded-xl shadow-lg shadow-blue-900/15 transition-all duration-300 hover:scale-[1.02] text-sm inline-flex items-center justify-center gap-2"
                            >
                                <span>Nhận tư vấn miễn phí</span>
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </button>
                            <Link
                                href="#pricing"
                                className="px-7 py-3.5 bg-white border border-slate-300 text-[#0F2854] font-bold rounded-xl hover:border-primary hover:text-primary transition-all duration-300 text-sm text-center shadow-2xs"
                            >
                                Xem báo giá
                            </Link>
                        </div>

                        <CorporateTrustStrip
                            stats={[
                                { value: '500+', label: 'Website đã nâng cấp' },
                                { value: '98%', label: 'Khách hàng hài lòng' },
                            ]}
                            badgeText="Chuẩn Core Web Vitals"
                        />
                    </div>

                    {/* Right Clean Non-Overlapping Performance Showcase Card */}
                    <div className="flex justify-center lg:justify-end" data-aos="fade-left">
                        <div className="w-full max-w-[440px] rounded-2xl p-6 border border-slate-200/90 shadow-2xl bg-white">
                            {/* Browser Bar */}
                            <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
                                <div className="flex gap-1.5">
                                    <span className="w-3 h-3 rounded-full bg-rose-400" />
                                    <span className="w-3 h-3 rounded-full bg-amber-400" />
                                    <span className="w-3 h-3 rounded-full bg-emerald-400" />
                                </div>
                                <div className="flex-1 h-7 rounded-lg bg-slate-50 border border-slate-200/80 flex items-center px-3 justify-between">
                                    <span className="text-[11px] font-mono text-slate-500">https://nemarkdigital.com</span>
                                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">PageSpeed 98</span>
                                </div>
                            </div>

                            {/* Stats Row */}
                            <div className="pt-5 space-y-5">
                                <div className="grid grid-cols-3 gap-3">
                                    <div className="rounded-xl p-3 text-center bg-blue-50/70 border border-blue-100">
                                        <p className="text-xs text-slate-500 font-medium">Tốc độ</p>
                                        <p className="text-xl font-extrabold text-[#1C4D8D]">98</p>
                                    </div>
                                    <div className="rounded-xl p-3 text-center bg-emerald-50/70 border border-emerald-100">
                                        <p className="text-xs text-slate-500 font-medium">Chuẩn SEO</p>
                                        <p className="text-xl font-extrabold text-emerald-700">95</p>
                                    </div>
                                    <div className="rounded-xl p-3 text-center bg-amber-50/70 border border-amber-100">
                                        <p className="text-xs text-slate-500 font-medium">UX Score</p>
                                        <p className="text-xl font-extrabold text-amber-600">92</p>
                                    </div>
                                </div>

                                {/* Before / After Comparison Bars */}
                                <div className="space-y-3 rounded-xl bg-slate-50 border border-slate-200/70 p-4">
                                    <div className="flex items-center gap-3">
                                        <span className="text-xs font-semibold text-slate-500 w-14">Trước</span>
                                        <div className="flex-1 h-3.5 bg-slate-200 rounded-full overflow-hidden">
                                            <div className="h-full rounded-full bg-slate-400" style={{ width: '35%' }} />
                                        </div>
                                        <span className="text-xs font-mono text-slate-500 w-10 text-right">4.2s</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span className="text-xs font-bold text-[#0F2854] w-14">Sau</span>
                                        <div className="flex-1 h-3.5 bg-slate-200 rounded-full overflow-hidden">
                                            <div className="h-full rounded-full bg-gradient-to-r from-[#4988C4] to-[#0F2854]" style={{ width: '94%' }} />
                                        </div>
                                        <span className="text-xs font-mono font-bold text-emerald-700 w-10 text-right">0.9s</span>
                                    </div>
                                </div>

                                {/* Footer KPI pill integrated cleanly inside card (no overlapping!) */}
                                <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                                    <div className="flex items-center gap-2.5">
                                        <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#1C4D8D] flex items-center justify-center">
                                            <Zap className="w-4 h-4" />
                                        </div>
                                        <div>
                                            <div className="text-[11px] text-slate-500">Hiệu suất tải trang</div>
                                            <div className="text-sm font-extrabold text-[#0F2854]">Nhanh hơn 3x lần</div>
                                        </div>
                                    </div>
                                    <span className="text-xs font-bold text-primary-dark bg-blue-50 px-2.5 py-1 rounded-full border border-blue-100">
                                        Nemark Digital
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <ContactModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                defaultService="Nâng cấp & Tối ưu Website"
            />
        </section>
    )
}
