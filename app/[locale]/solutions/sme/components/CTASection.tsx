'use client'

import Image from 'next/image'
import UniversalLeadForm from '@/components/common/forms/UniversalLeadForm'

export default function CTASection() {
    const benefits = [
        {
            title: 'Tối ưu chi phí',
            description: 'Thiết kế giải pháp vừa đủ dùng, không dư thừa tính năng',
        },
        {
            title: 'Triển khai nhanh – dễ sử dụng',
            description: 'Hệ thống đơn giản, dễ vận hành',
        },
        {
            title: 'Đồng hành & hỗ trợ liên tục',
            description: 'Được tư vấn trong suốt quá trình sử dụng',
        },
    ]

    const process = [
        { step: '01', title: 'Tư vấn & Phân tích', description: 'Lắng nghe nhu cầu, phân tích hiện trạng doanh nghiệp', icon: '💬' },
        { step: '02', title: 'Đề xuất giải pháp', description: 'Tư vấn package phù hợp với ngân sách và mục tiêu', icon: '📋' },
        { step: '03', title: 'Triển khai', description: 'Thiết kế, phát triển và tích hợp hệ thống', icon: '⚙️' },
        { step: '04', title: 'Bàn giao & Đào tạo', description: 'Hướng dẫn sử dụng, đào tạo team vận hành', icon: '🎓' },
        { step: '05', title: 'Hỗ trợ dài hạn', description: 'Đồng hành, bảo trì và nâng cấp liên tục', icon: '🤝' },
    ]

    return (
        <section className="py-16 md:py-20 bg-gradient-to-b from-[#FFF9E6] to-[#FFFBF0] overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 lg:px-8">
                <div className="text-center mb-3" data-aos="fade-up">
                    <h2 className="text-2xl md:text-3xl font-extrabold text-[#4A90E2] uppercase tracking-wide mb-2">Quy Trình</h2>
                    <div className="w-16 h-1 bg-[#4A90E2] mx-auto"></div>
                </div>

                <div className="text-center mb-10" data-aos="fade-up" data-aos-delay="100">
                    <h3 className="text-lg md:text-xl font-bold text-gray-800">
                        Giải pháp phù hợp ngân sách – Tối ưu vận hành cho SME
                    </h3>
                </div>

                <div className="mb-12" data-aos="fade-up" data-aos-delay="200">
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6">
                        {process.map((item, index) => (
                            <div
                                key={index}
                                className="relative bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-gray-100"
                            >
                                <div className="absolute -top-3 -right-3 w-10 h-10 bg-gradient-to-br from-[#4A90E2] to-[#357ABD] text-white rounded-full flex items-center justify-center font-black text-sm shadow-md">
                                    {item.step}
                                </div>
                                <div className="text-4xl mb-3 text-center">{item.icon}</div>
                                <h4 className="text-[#4A90E2] font-bold text-sm mb-2 text-center leading-tight">{item.title}</h4>
                                <p className="text-gray-600 text-xs text-center leading-relaxed">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    <div data-aos="fade-right">
                        <div className="flex flex-col md:flex-row gap-8 items-start">
                            <div className="shrink-0">
                                <Image
                                    src="/images/nemark-why-choose-us.png"
                                    alt="SME Solution"
                                    width={280}
                                    height={350}
                                    className="w-56 md:w-64 h-auto object-contain"
                                />
                            </div>
                            <div className="space-y-6 flex-1">
                                {benefits.map((benefit, index) => (
                                    <div key={index}>
                                        <h4 className="text-[#4A90E2] font-bold text-xl mb-2">{benefit.title}</h4>
                                        <p className="text-gray-700 text-base leading-relaxed">{benefit.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="relative" data-aos="fade-left">
                        <div className="absolute -inset-2 bg-gradient-to-r from-[#4A90E2]/20 to-[#357ABD]/20 rounded-3xl blur-xl pointer-events-none"></div>
                        <div className="relative">
                            <UniversalLeadForm
                                serviceDefault="Giải pháp chuyển đổi số cho SME"
                                sourcePage="/solutions/sme"
                                variant="primary-header"
                                title="Đăng Ký Tư Vấn Miễn Phí"
                                subtitle="Đề xuất gói giải pháp vừa vặn ngân sách SME"
                                extraField={{
                                    name: 'business',
                                    label: 'Lĩnh vực hoạt động',
                                    placeholder: 'Lĩnh vực hoạt động của doanh nghiệp bạn',
                                }}
                                submitLabel="ĐĂNG KÝ TƯ VẤN MIỄN PHÍ"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
