'use client'

export default function SolutionsSitemapSection() {
    const solutions = [
        {
            number: '1',
            emoji: '🎨',
            title: 'Thiết kế Website & Branding',
            subtitle: 'Tạo nền tảng UX/UI đẹp mắt, chính xác và chuyên nghiệp',
            items: [
                'Thiết kế Logo, UX/UI (App/Web)',
                'Chọn lựa hệ thống công nghệ phù hợp (CMS/Custom)',
                'Tích hợp các API cần thiết (Payment, Shipping, CRM...)',
                'Tối ưu tốc độ trang web cho trải nghiệm tốt nhất'
            ],
            color: 'bg-gradient-to-br from-[#4A90E2] to-[#357ABD]'
        },
        {
            number: '2',
            emoji: '📈',
            title: 'Chiến lược Marketing Tổng thể',
            subtitle: 'Cung cấp giải pháp Tiếp thị',
            items: [
                'Marketing tiếp cận (SEO)',
                'Mở rộng thương hiệu và nhận thức',
                'Đa kênh mạng xã hội (Social Media)',
                'Nội dung sáng tạo và viral để thu hút'
            ],
            color: 'bg-gradient-to-br from-[#5B9BD5] to-[#4472C4]'
        },
        {
            number: '3',
            emoji: '⭐',
            title: 'Hệ thống CRM',
            subtitle: 'Hệ thống Kỹ thuật số (Quản lý Marketing/Bán hàng)',
            items: [
                'Marketing Automation',
                'Mở ra dễ dàng cơ hội về tiềm năng khách hàng',
                'Theo dõi và phân tích hành vi khách hàng',
                'Hệ thống CRM chuyên nghiệp tích hợp đa kênh'
            ],
            color: 'bg-gradient-to-br from-[#4A90E2] to-[#357ABD]',
            featured: true
        },
        {
            number: '4',
            emoji: '✉️',
            title: 'Email & Lead nurturing',
            subtitle: 'Email Marketing có hiệu quả & Tự động hóa',
            items: [
                'Chiến lược Email Marketing hiệu quả',
                'Tự động hóa Email theo hành vi khách hàng',
                'A/B Testing để tối ưu tỷ lệ mở và click',
                'Nurture leads để chuyển đổi thành khách hàng'
            ],
            color: 'bg-gradient-to-br from-[#5B9BD5] to-[#4472C4]'
        },
        {
            number: '5',
            emoji: '🚀',
            title: 'Giải pháp Tối ưu MMO (Phân tích)',
            subtitle: 'Cung cấp dữ liệu Theo dõi KPI',
            items: [
                'Thiết lập Google Analytics 4 & Tag Manager',
                'Theo dõi conversion và ROI marketing',
                'Dashboard báo cáo tùy chỉnh theo nhu cầu',
                'Tối ưu chiến dịch dựa trên dữ liệu thực tế'
            ],
            color: 'bg-gradient-to-br from-[#4A90E2] to-[#357ABD]'
        }
    ]

    return (
        <section className="py-16 md:py-20 bg-gradient-to-b from-white via-primary-light/10 to-white relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute top-20 left-10 w-60 h-60 bg-[#0077B6] rounded-full blur-3xl"></div>
                <div className="absolute bottom-20 right-10 w-60 h-60 bg-[#F5C518] rounded-full blur-3xl"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 lg:px-8 relative z-10">
                {/* Header */}
                <div className="text-center mb-12" data-aos="fade-up">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-[#0077B6] mb-4">
                        Giải pháp Nemark cung cấp
                    </h2>
                    <div className="w-24 h-1.5 bg-[#F5C518] mx-auto rounded-full"></div>
                    <p className="text-black mt-4 max-w-3xl mx-auto">
                        Nền tảng công nghệ toàn diện hỗ trợ SME xây dựng kênh kinh doanh trực tuyến,
                        tăng trưởng doanh thu và tiếp cận khách hàng hiệu quả hơn
                    </p>
                </div>

                {/* Solutions Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 lg:gap-6">
                    {solutions.map((solution, index) => (
                        <div
                            key={index}
                            className={`bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden group hover:-translate-y-2 border-2 ${solution.featured ? 'border-[#F5C518] scale-105' : 'border-gray-200'
                                }`}
                            data-aos="fade-up"
                            data-aos-delay={index * 100}
                        >
                            {/* Featured Badge */}
                            {solution.featured && (
                                <div className="absolute top-3 right-3 z-10">
                                    <div className="bg-gradient-to-r from-[#FF6B35] to-[#F7931E] text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                                        PHỔ BIẾN NHẤT
                                    </div>
                                </div>
                            )}

                            {/* Header with gradient background */}
                            <div className={`${solution.color} p-6 text-white relative`}>
                                {/* Emoji Icon - Larger and centered */}
                                <div className="flex justify-center mb-4">
                                    <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg">
                                        <span className="text-4xl">{solution.emoji}</span>
                                    </div>
                                </div>

                                <h3 className="text-base font-bold mb-2 leading-tight text-center">
                                    {solution.title}
                                </h3>
                                <p className="text-xs text-white/90 leading-snug text-center">
                                    {solution.subtitle}
                                </p>
                            </div>

                            {/* Content */}
                            <div className="p-5">
                                <ul className="space-y-2.5">
                                    {solution.items.map((item, itemIndex) => (
                                        <li key={itemIndex} className="flex items-start gap-2 text-xs text-gray-700 leading-relaxed">
                                            <svg className="w-4 h-4 text-[#4A90E2] shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                            </svg>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Bottom accent line */}
                            <div className={`h-1.5 ${solution.color} opacity-0 group-hover:opacity-100 transition-opacity`}></div>
                        </div>
                    ))}
                </div>

                {/* Bottom CTA */}
                <div className="text-center mt-12" data-aos="fade-up" data-aos-delay="600">
                    <p className="text-gray-600 mb-4">
                        Tất cả giải pháp được tùy chỉnh phù hợp với quy mô và ngân sách của doanh nghiệp bạn
                    </p>
                    <div className="inline-flex items-center gap-2 text-[#0077B6] font-semibold">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                        <span>Linh hoạt - Tối ưu - Hiệu quả</span>
                    </div>
                </div>
            </div>
        </section>
    )
}
