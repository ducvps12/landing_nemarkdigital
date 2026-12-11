'use client'

import { useState } from 'react'
import { useLocale } from 'next-intl'
import { Building2, Rocket, ShieldCheck, CheckCircle2, Sparkles } from 'lucide-react'
import ContactModal from '@/components/common/modal/ContactModal'

export default function PricingSection() {
    const locale = useLocale()
    const isEn = locale === 'en'
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [selectedTier, setSelectedTier] = useState(
        isEn ? 'Full-Stack SEO - Growth Pro Plan' : 'Dịch vụ SEO Tổng thể - Gói Chuyên Nghiệp'
    )

    const pricingTiers = isEn
        ? [
              {
                  name: 'Starter Plan',
                  subtitle: 'For Startups & new sites building a clean organic foundation',
                  icon: Building2,
                  features: [
                      'Industry demand audit & starter keyword map',
                      'Conversion funnel & landing layout advisory',
                      '15 SEO-ready E-E-A-T articles / month',
                      'Multilingual copy & hreflang support',
                      'Complete On-Page SEO (H1–H3, Meta, URLs)',
                      'Clean Silo internal link architecture',
                      'Ongoing crawl health & monitoring',
                      'Optimization for up to ~50 product/service pages',
                      'Core brand Entity profiles across major networks',
                      '20 vetted editorial backlinks / placement',
                      '1 complementary Google Ads search setup',
                      'Weekly / monthly executive email reports',
                  ],
              },
              {
                  name: 'Growth Pro Plan',
                  subtitle: 'For scaling businesses targeting Page-1 & AI Overviews',
                  featured: true,
                  icon: Rocket,
                  features: [
                      'Full-stack SEO roadmap & Silo architecture',
                      'Top-10 competitor teardown & content gap matrix',
                      '25 deep-dive E-E-A-T articles / month',
                      '100% original domain-expert copywriting',
                      'Advanced On-Page, Image SEO & FAQ Schema',
                      'Deep Topic Cluster internal equity network',
                      '24/7 Google Search Console & server health audit',
                      'Optimization for ~100 product/service pages',
                      'Entity synchronization across 50 trusted networks',
                      '40 high-DR contextual Guest Posts / Digital PR',
                      'Cross-channel Google Ads alignment support',
                      'Live Chat & GA4 lead attribution integration',
                  ],
              },
              {
                  name: 'Enterprise Plan',
                  subtitle: 'For category leaders scaling national & global pipeline',
                  icon: ShieldCheck,
                  features: [
                      'Long-term multi-market & global hreflang domination',
                      '35 specialist long-form guides & case studies / mo',
                      'E-E-A-T + Generative Engine Optimization (GEO)',
                      'Full Technical SEO (Schema, SSR, Crawl budget)',
                      '90+ Green Core Web Vitals speed engineering',
                      'Dedicated technical & editorial team oversight',
                      'Optimization for 200+ product/category pages',
                      'Omnichannel Entity syndication across 100 profiles',
                      '60 authoritative backlinks & mainstream PR press',
                      'Multi-channel attribution sync (Ads / CRM / BI)',
                      'Verification & Local SEO for up to 05 GBP locations',
                  ],
              },
          ]
        : [
              {
                  name: 'Gói Cơ Bản',
                  subtitle: 'Dành cho Startup & Website mới cần dựng nền tảng Organic',
                  icon: Building2,
                  features: [
                      'Nghiên cứu Insight & Bộ từ khóa ngành',
                      'Tư vấn kịch bản phễu chuyển đổi cơ bản',
                      'Biên tập 15 bài viết chuẩn SEO / tháng',
                      'Hỗ trợ tối ưu nội dung đa ngôn ngữ',
                      'Tối ưu SEO On-Page (H1–H3, Meta Title)',
                      'Cấu trúc Internal Link Silo cơ bản',
                      'Giám sát & vận hành kỹ thuật hàng ngày',
                      'Tối ưu SEO cho ~ 50 trang sản phẩm / dịch vụ',
                      'Xây dựng Entity định hình từ hệ thống Social',
                      'Triển khai 20 Backlink chất lượng',
                      'Hỗ trợ setup 01 chiến dịch Google Ads bổ trợ',
                      'Báo cáo tiến độ tuần / tháng qua Email',
                  ],
              },
              {
                  name: 'Gói Chuyên Nghiệp',
                  subtitle: 'Dành cho Doanh nghiệp muốn bứt phá Top Google & AI Overview',
                  featured: true,
                  icon: Rocket,
                  features: [
                      'Lập kế hoạch SEO Tổng Thể & Silo chuyên sâu',
                      'Phân tích đối thủ Top 10 & khoảng trống nội dung',
                      'Biên tập 25 bài chuẩn SEO E-E-A-T / tháng',
                      'Nội dung chuyên môn hóa cao (100% Unique)',
                      'Tối ưu On-Page & SEO Hình ảnh + Schema FAQ',
                      'Mạng lưới Internal Link Topic Cluster chuyên sâu',
                      'Giám sát kỹ thuật Website & Search Console 24/7',
                      'Tối ưu SEO cho ~ 100 trang sản phẩm / dịch vụ',
                      'Xây dựng Entity đồng bộ từ 50 Social uy tín',
                      'Triển khai 40 Backlink chất lượng cao / Guest Post',
                      'Hỗ trợ tối ưu chiến dịch Google Ads song song',
                      'Tích hợp Live Chat & Tracking chuyển đổi GA4',
                  ],
              },
              {
                  name: 'Gói Doanh Nghiệp',
                  subtitle: 'Dành cho DN muốn thống lĩnh toàn ngành & tối đa doanh thu',
                  icon: ShieldCheck,
                  features: [
                      'Chiến lược SEO phủ sóng toàn bộ thị trường dài hạn',
                      'Biên tập 35 bài chuyên gia & Case Study / tháng',
                      'Nội dung chuẩn E-E-A-T & tối ưu AI Overview (GEO)',
                      'Technical SEO toàn diện (Schema, Render, Crawl)',
                      'Tối ưu tốc độ tải trang điểm xanh 90+ (Core Web Vitals)',
                      'Quản trị nội dung & kỹ thuật chuyên sâu toàn site',
                      'Tối ưu SEO cho ~ 200+ trang sản phẩm / danh mục',
                      'Phủ sóng thương hiệu đồng bộ 100 Social Entity',
                      '60 Backlink uy tín (Guest Post & Báo chí chính thống)',
                      'Quản lý đa kênh & đồng bộ dữ liệu Google Ads / CRM',
                      'Xác minh & SEO Local 05 địa điểm Google Maps',
                  ],
              },
          ]

    const openPricingModal = (tierName: string) => {
        setSelectedTier(isEn ? `Full-Stack SEO - ${tierName}` : `Dịch vụ SEO Tổng thể - ${tierName}`)
        setIsModalOpen(true)
    }

    return (
        <section
            id="pricing-section"
            className="py-20 bg-gradient-to-br from-slate-50 via-blue-50/60 to-indigo-50/70"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-14" data-aos="fade-up">
                    <span className="inline-block px-3.5 py-1 rounded-full bg-blue-100 text-primary-dark text-xs font-bold uppercase tracking-wider mb-3">
                        {isEn ? 'Transparent Retainers • Guaranteed KPIs' : 'Chi phí minh bạch • Cam kết KPI'}
                    </span>
                    <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3">
                        {isEn ? 'Full-Stack SEO Retainer Plans' : 'Bảng giá dịch vụ SEO Tổng Thể'}
                    </h2>
                    <p className="text-slate-600 text-base md:text-lg">
                        {isEn
                            ? 'Tailored execution roadmaps scaled to your site complexity, competition, and international market goals.'
                            : 'Lộ trình linh hoạt theo quy mô website và mục tiêu tăng trưởng của từng doanh nghiệp'}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-7 items-stretch">
                    {pricingTiers.map((tier, index) => {
                        const Icon = tier.icon
                        return (
                            <div
                                key={tier.name}
                                data-aos="fade-up"
                                data-aos-delay={index * 100}
                                className={`relative rounded-3xl p-7 sm:p-8 flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-2 ${
                                    tier.featured
                                        ? 'bg-gradient-to-b from-[#0F2854] to-[#1C4D8D] text-white border-2 border-[#1C4D8D] shadow-2xl shadow-blue-900/20 md:scale-[1.03]'
                                        : 'bg-white text-slate-900 border border-slate-200 shadow-lg hover:shadow-xl'
                                }`}
                            >
                                {tier.featured && (
                                    <div className="absolute top-0 right-0 bg-amber-400 text-[#0F2854] text-[11px] font-black px-4 py-1.5 rounded-bl-2xl shadow-md flex items-center gap-1 uppercase tracking-wider">
                                        <Sparkles className="w-3.5 h-3.5" />
                                        {isEn ? 'Most Popular' : 'Phổ biến nhất'}
                                    </div>
                                )}

                                <div className="flex items-center gap-3.5 mb-4">
                                    <div
                                        className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                                            tier.featured
                                                ? 'bg-white/15 border border-white/25 text-amber-300'
                                                : 'bg-blue-50 border border-blue-100 text-primary-dark'
                                        }`}
                                    >
                                        <Icon className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3
                                            className={`text-xl font-extrabold ${
                                                tier.featured ? 'text-white' : 'text-slate-900'
                                            }`}
                                        >
                                            {tier.name}
                                        </h3>
                                    </div>
                                </div>

                                <p
                                    className={`text-xs sm:text-sm leading-relaxed mb-6 pb-5 border-b ${
                                        tier.featured
                                            ? 'text-sky-100 border-white/15'
                                            : 'text-slate-600 border-slate-100'
                                    }`}
                                >
                                    {tier.subtitle}
                                </p>

                                <ul className="space-y-3 mb-8 flex-1">
                                    {tier.features.map((feature, idx) => (
                                        <li
                                            key={idx}
                                            className={`text-sm leading-relaxed flex items-start gap-2.5 ${
                                                tier.featured ? 'text-slate-100' : 'text-slate-700'
                                            }`}
                                        >
                                            <CheckCircle2
                                                className={`w-4 h-4 shrink-0 mt-1 ${
                                                    tier.featured ? 'text-amber-300' : 'text-primary'
                                                }`}
                                            />
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>

                                <button
                                    onClick={() => openPricingModal(tier.name)}
                                    className={`w-full py-3.5 rounded-xl font-bold transition-all duration-300 ${
                                        tier.featured
                                            ? 'bg-amber-400 hover:bg-amber-300 text-[#0F2854] shadow-lg'
                                            : 'bg-[#0F2854] hover:bg-[#1C4D8D] text-white shadow-md'
                                    }`}
                                >
                                    {isEn ? 'Get Free Quote & Audit' : 'Nhận báo giá & Audit miễn phí'}
                                </button>
                            </div>
                        )
                    })}
                </div>
            </div>

            <ContactModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                defaultService={selectedTier}
            />
        </section>
    )
}
