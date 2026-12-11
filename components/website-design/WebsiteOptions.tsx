'use client'

import Image from 'next/image'
import { useLocale } from 'next-intl'
import { useSiteSettings } from '@/components/common/providers/SiteSettingsProvider'

export default function WebsiteOptions() {
    const locale = useLocale()
    const isEn = locale === 'en'
    const { settings } = useSiteSettings()
    const rate = settings.vndExchangeRate > 0 ? settings.vndExchangeRate : 25400
    const usdMin = Math.round(1_500_000 / rate)
    const usdMax = Math.round(3_000_000 / rate)

    return (
        <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-4" data-aos="fade-up">
                    <h2 className="text-2xl md:text-3xl font-bold text-primary-dark uppercase">
                        {isEn ? 'CHOOSE YOUR IDEAL BUILD TRACK' : 'LỰA CHỌN GÓI GIẢI PHÁP PHÙ HỢP'}
                    </h2>
                </div>
                <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto" data-aos="fade-up">
                    {isEn
                        ? 'With over 6 years of full-stack engineering experience, Nemark offers flexible launch tracks tailored for lean startups up to custom global enterprise builds.'
                        : 'Với hơn 6 năm kinh nghiệm thực chiến, Nemark mang đến các giải pháp linh hoạt, từ tiết kiệm chi phí cho khởi nghiệp đến thiết kế cao cấp cho doanh nghiệp lớn.'}
                </p>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Option 1 */}
                    <div className="border border-gray-200 rounded-2xl overflow-hidden" data-aos="fade-right">
                        <div className="aspect-video relative">
                            <Image
                                src="/website-design/option-template.png"
                                alt={isEn ? 'Template-based website launch' : 'Website theo mẫu'}
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div className="p-6">
                            <h3 className="text-xl font-bold text-primary-dark mb-2">
                                {isEn ? 'TEMPLATE-BASED WEBSITE' : 'THIẾT KẾ WEBSITE THEO MẪU'}
                            </h3>
                            <p className="text-accent font-semibold mb-4">
                                {isEn
                                    ? `Lean startup budget (From $${usdMin} – $${usdMax} USD)`
                                    : 'Tối ưu chi phí khởi tạo (Chỉ từ 1.500.000đ – 3.000.000đ)'}
                            </p>
                            <ul className="space-y-2 text-sm text-gray-600">
                                {isEn ? (
                                    <>
                                        <li>• Pick from 100+ modern industry templates styled to match your brand colors &amp; logo.</li>
                                        <li>• Includes essential modules: About, Blog, Service Catalog, Telegram / Live Chat triggers.</li>
                                        <li>• Rapid turnaround delivered live within 2 – 3 business days.</li>
                                        <li>• <span className="text-primary font-semibold">Bonus Included:</span> Free .com/.net Domain &amp; 1GB NVMe Hosting for Year 1.</li>
                                    </>
                                ) : (
                                    <>
                                        <li>• Lựa chọn từ kho giao diện mẫu hiện đại, chỉnh sửa màu sắc theo thương hiệu.</li>
                                        <li>• Tích hợp đầy đủ tính năng cơ bản: Giới thiệu, Tin tức, Sản phẩm, Chat Zalo/Facebook.</li>
                                        <li>• Triển khai thần tốc, bàn giao chỉ trong 2 – 3 ngày làm việc.</li>
                                        <li>• <span className="text-primary font-semibold">Quà tặng:</span> Miễn phí Tên miền quốc tế (.com/.net) &amp; Hosting SSD 1GB năm đầu.</li>
                                    </>
                                )}
                            </ul>
                            <p className="mt-4 text-sm text-gray-500 italic">
                                {isEn
                                    ? 'Best fit: Indie makers, boutique storefronts & early-stage startups shipping fast.'
                                    : 'Phù hợp: Cá nhân, Shop online nhỏ, Startup cần web nhanh & rẻ.'}
                            </p>
                        </div>
                    </div>

                    {/* Option 2 */}
                    <div className="border border-primary rounded-2xl overflow-hidden" data-aos="fade-left">
                        <div className="aspect-video relative">
                            <Image
                                src="/website-design/option-custom.png"
                                alt={isEn ? 'Bespoke custom website design' : 'Website theo yêu cầu'}
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div className="p-6">
                            <h3 className="text-xl font-bold text-primary-dark mb-2">
                                {isEn ? 'BESPOKE CUSTOM ARCHITECTURE' : 'THIẾT KẾ WEBSITE THEO YÊU CẦU'}
                            </h3>
                            <p className="text-accent font-semibold mb-4">
                                {isEn
                                    ? 'Original UI/UX Branding — Pro & Premium Plans'
                                    : 'Thiết kế độc bản – Chuẩn nhận diện thương hiệu (Gói Pro & Premium)'}
                            </p>
                            <ul className="space-y-2 text-sm text-gray-600">
                                {isEn ? (
                                    <>
                                        <li>• Dedicated UX/UI wireframing &amp; prototyping on Figma with zero recycled templates.</li>
                                        <li>• Custom business workflows tailored for SaaS, E-Commerce, Booking &amp; Real Estate.</li>
                                        <li>• Advanced Technical SEO &amp; Google Lighthouse optimization (85–95+ scores).</li>
                                        <li>• Conversion rate optimization covering funnel CTAs, dynamic forms &amp; GA4 tracking.</li>
                                        <li>• Priority 24/7 engineering concierge + Lifetime bug warranty.</li>
                                    </>
                                ) : (
                                    <>
                                        <li>• Quy trình bài bản: Thiết kế UI/UX riêng trên Figma, không dùng Template có sẵn.</li>
                                        <li>• Lập trình tính năng chuyên sâu theo đặc thù ngành (BĐS, Spa, E-commerce, Booking).</li>
                                        <li>• Tối ưu SEO Technical &amp; Tốc độ tải trang đạt chuẩn Google (85 – 95 điểm).</li>
                                        <li>• Tư vấn chiến lược tăng tỷ lệ chuyển đổi (CTA, Form, Tracking hành vi).</li>
                                        <li>• Hỗ trợ kỹ thuật ưu tiên 24/7 + Bảo hành trọn đời.</li>
                                    </>
                                )}
                            </ul>
                            <p className="mt-4 text-sm text-gray-500 italic">
                                {isEn
                                    ? 'Best fit: Scaling B2B firms, international agencies & established category brands.'
                                    : 'Phù hợp: Doanh nghiệp B2B, Showroom, Thương hiệu lớn cần khẳng định vị thế.'}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
