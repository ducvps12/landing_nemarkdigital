'use client'

import Image from 'next/image'
import UniversalLeadForm from '@/components/common/forms/UniversalLeadForm'

export default function CTASection() {
    return (
        <section className="py-16 md:py-20 bg-primary-light relative overflow-hidden">
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-10 left-10 w-40 h-40 bg-white/5 rounded-full blur-xl"></div>
                <div className="absolute bottom-10 right-10 w-60 h-60 bg-white/5 rounded-full blur-xl"></div>
                <div className="absolute top-1/2 left-1/4 w-32 h-32 bg-cyan-400/10 rounded-full blur-2xl"></div>
                <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-primary/10 rounded-full blur-2xl"></div>
            </div>

            <div className="max-w-6xl mx-auto px-4 lg:px-8 relative z-10">
                <h2
                    className="text-center text-xl md:text-2xl lg:text-3xl font-extrabold text-primary-dark uppercase tracking-wide mb-8"
                    data-aos="fade-up"
                >
                    Hãy Để Nemark Giúp Website Của Bạn Nhanh Hơn - An Toàn Hơn - Mạnh Mẽ Hơn
                </h2>

                <div
                    className="bg-white rounded-2xl shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2"
                    data-aos="fade-up"
                    data-aos-delay="100"
                >
                    <div>
                        <UniversalLeadForm
                            serviceDefault="Vận hành & Tăng tốc Website"
                            sourcePage="/services/website-operation"
                            variant="primary-header"
                            title="Nhận Báo Giá & Tư Vấn Vận Hành"
                            subtitle="Kỹ thuật viên hỗ trợ kiểm tra miễn phí"
                            extraField={{
                                name: 'website',
                                label: 'Website cần tối ưu',
                                placeholder: 'Link website của bạn',
                            }}
                            submitLabel="GỬI YÊU CẦU TƯ VẤN NGAY"
                        />
                    </div>

                    <div className="hidden lg:flex items-center justify-center bg-gradient-to-br from-primary-light/20 to-white p-8">
                        <Image
                            src="/images/nemark-consultation.png"
                            alt="Tư vấn website"
                            width={400}
                            height={400}
                            className="w-full max-w-[350px] h-auto object-contain"
                        />
                    </div>
                </div>

                <p className="text-center text-sm md:text-base font-bold text-primary-dark mt-8" data-aos="fade-up" data-aos-delay="200">
                    Nemark – Website mạnh là nền móng cho marketing hiệu quả.
                </p>
            </div>
        </section>
    )
}
