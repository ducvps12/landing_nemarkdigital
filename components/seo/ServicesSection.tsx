'use client'

import { useLocale } from 'next-intl'
import {
    Wrench,
    KeyRound,
    Network,
    FileCheck2,
    Zap,
    Globe2,
    Link2,
    BarChart3,
} from 'lucide-react'

export default function ServicesSection() {
    const locale = useLocale()
    const isEn = locale === 'en'

    const services = isEn
        ? [
              {
                  number: '01',
                  title: 'Technical SEO & Crawl Audit',
                  description:
                      'Eliminate indexing gaps, crawl budget waste, redirect chains, canonical conflicts, and robots/sitemap bottlenecks so Googlebot renders 100% of money pages.',
                  icon: Wrench,
              },
              {
                  number: '02',
                  title: 'Keyword & Search Intent Mapping',
                  description:
                      'Reverse-engineer Top-10 SERP winners and organize high-converting queries across informational, commercial, and transactional buyer stages.',
                  icon: KeyRound,
              },
              {
                  number: '03',
                  title: 'Silo Architecture & On-Page',
                  description:
                      'Clean URL hierarchy, semantic H1–H3 structure, high-CTR meta copy, and contextual internal link equity flows across topic clusters.',
                  icon: Network,
              },
              {
                  number: '04',
                  title: 'E-E-A-T Content & GEO',
                  description:
                      'Subject-matter editorial writing built with real practitioner evidence and structured Q&A summaries favored by Google AI Overviews.',
                  icon: FileCheck2,
              },
              {
                  number: '05',
                  title: 'Core Web Vitals (90+ Green)',
                  description:
                      'Next-gen AVIF/WebP image optimization, script splitting, and LCP/CLS/INP tuning for sub-1.5s mobile loads and superior ranking signals.',
                  icon: Zap,
              },
              {
                  number: '06',
                  title: 'Entity Authority & Schema JSON-LD',
                  description:
                      'Unify your brand Knowledge Graph across social channels, Google Business Profile, and validated Organization, Product, FAQ & Breadcrumb schemas.',
                  icon: Globe2,
              },
              {
                  number: '07',
                  title: 'Editorial Backlinks & Digital PR',
                  description:
                      'Contextual placements and digital PR features on vetted, real-traffic publications — strictly zero PBN spam or automated link blasts.',
                  icon: Link2,
              },
              {
                  number: '08',
                  title: 'Rank Tracking & CRO Analytics',
                  description:
                      'Transparent weekly/monthly Looker, Search Console & GA4 dashboards paired with ongoing landing page CTA conversion improvements.',
                  icon: BarChart3,
              },
          ]
        : [
              {
                  number: '01',
                  title: 'Audit Kỹ Thuật Technical SEO',
                  description:
                      'Kiểm tra và xử lý triệt để lỗi index, crawl budget, redirect chain, canonical, HTTPS và cấu trúc robots.txt / sitemap.xml giúp Googlebot đọc hiểu 100% website.',
                  icon: Wrench,
              },
              {
                  number: '02',
                  title: 'Nghiên Cứu Từ Khóa & Search Intent',
                  description:
                      'Phân tích đối thủ Top 10, khai thác bộ từ khóa sinh lời cao theo đúng hành vi tìm kiếm và phân nhóm theo ý định mua hàng của khách hàng mục tiêu.',
                  icon: KeyRound,
              },
              {
                  number: '03',
                  title: 'Tối Ưu Kiến Trúc Silo & On-Page',
                  description:
                      'Quy hoạch cấu trúc URL, heading H1–H3, Meta Title/Description, Internal Link luồng sức mạnh (Topic Cluster) và tối ưu tỷ lệ click (CTR) trên SERP.',
                  icon: Network,
              },
              {
                  number: '04',
                  title: 'Sản Xuất Content Chuẩn E-E-A-T & GEO',
                  description:
                      'Biên tập bài viết chuyên môn sâu giàu trải nghiệm thực tế, tối ưu định dạng hỏi–đáp giúp dễ xuất hiện trong khung Google AI Overviews.',
                  icon: FileCheck2,
              },
              {
                  number: '05',
                  title: 'Tối Ưu Core Web Vitals (Xanh 90+)',
                  description:
                      'Nén hình ảnh WebP/AVIF, loại bỏ JS thừa, tối ưu LCP/CLS/INP giúp website tải dưới 1.5 giây — tăng điểm chất lượng xếp hạng trên thiết bị di động.',
                  icon: Zap,
              },
              {
                  number: '06',
                  title: 'Xây Dựng Entity & Schema Markup',
                  description:
                      'Đồng bộ thực thể thương hiệu trên 50–100 mạng xã hội uy tín, Google Business Profile cùng bộ mã Schema Organization, Product, FAQ, Breadcrumb.',
                  icon: Globe2,
              },
              {
                  number: '07',
                  title: 'Off-Page, Guest Post & PR Báo Chí',
                  description:
                      'Triển khai backlink chất lượng từ báo điện tử, website cùng lĩnh vực có độ uy tín cao (DR/Traffic thật), hoàn toàn nói không với spam link rác.',
                  icon: Link2,
              },
              {
                  number: '08',
                  title: 'Theo Dõi Thứ Hạng & Tối Ưu Chuyển Đổi',
                  description:
                      'Báo cáo tiến độ tuần/tháng minh bạch qua Search Console & GA4, liên tục tinh chỉnh CTA/Landing Page để biến lượt truy cập thành đơn hàng thực tế.',
                  icon: BarChart3,
              },
          ]

    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-14" data-aos="fade-up">
                    <span className="inline-block px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-primary-dark text-xs font-bold uppercase tracking-wider mb-3">
                        {isEn ? 'Scope of Execution' : 'Hạng mục triển khai'}
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                        {isEn ? 'Full-Stack SEO Capabilities at NEMARK' : 'Dịch vụ SEO Tổng Thể tại NEMARK'}
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                    {services.map((service, index) => {
                        const Icon = service.icon
                        const isOdd = (index + 1) % 2 !== 0
                        const borderRadiusClass = isOdd
                            ? 'rounded-tl-3xl rounded-br-3xl rounded-tr-xl rounded-bl-xl'
                            : 'rounded-tr-3xl rounded-bl-3xl rounded-tl-xl rounded-br-xl'

                        return (
                            <div
                                key={service.number}
                                data-aos="fade-up"
                                data-aos-delay={index * 70}
                                className={`group bg-slate-50/70 hover:bg-white p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1.5 relative overflow-hidden border border-slate-200 hover:border-primary/50 ${borderRadiusClass}`}
                            >
                                {/* Animated bottom gradient accent */}
                                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

                                <div className="flex items-center justify-between mb-4">
                                    <span className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-br from-amber-400 to-orange-500">
                                        {service.number}
                                    </span>
                                    <div className="w-10 h-10 rounded-xl bg-blue-100/70 text-primary-dark group-hover:bg-primary group-hover:text-white transition-colors duration-300 flex items-center justify-center">
                                        <Icon className="w-5 h-5" />
                                    </div>
                                </div>

                                <h3 className="font-bold text-base md:text-lg text-slate-900 mb-2 group-hover:text-primary-dark transition-colors">
                                    {service.title}
                                </h3>

                                <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
                                    {service.description}
                                </p>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
