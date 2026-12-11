'use client'

import { useLocale } from 'next-intl'
import { Users, ShoppingBag, Search, ShieldCheck } from 'lucide-react'

export default function WhyProxySection() {
    const locale = useLocale()
    const isEn = locale === 'en'

    const benefits = isEn
        ? [
              {
                  number: '01',
                  title: 'Multi-Account Management',
                  description:
                      'Operate hundreds of Facebook, TikTok, Google, or YouTube profiles smoothly. Assigning an isolated residential IP to each profile dramatically reduces checkpoints and suspensions.',
                  icon: Users,
              },
              {
                  number: '02',
                  title: 'Cross-Border E-Commerce',
                  description:
                      'Consistent, clean Vietnam & US IPs for Amazon, eBay, Etsy, Shopify, and cross-border seller operations, ad accounts, and geo-localized storefronts.',
                  icon: ShoppingBag,
              },
              {
                  number: '03',
                  title: 'SEO Rank Tracking & Scraping',
                  description:
                      'Power SERP rank trackers, price monitors, and multi-threaded web crawlers at high speed without rate limits, CAPTCHA walls, or subnet blocks.',
                  icon: Search,
              },
              {
                  number: '04',
                  title: 'Enterprise Privacy & Anonymity',
                  description:
                      'Mask your origin server IP to safeguard internal tools, protect competitive intelligence workflows, and enforce secure encrypted routing.',
                  icon: ShieldCheck,
              },
          ]
        : [
              {
                  number: '01',
                  title: 'Quản trị Đa tài khoản',
                  description:
                      'Giải quyết triệt để bài toán vận hành hàng trăm tài khoản Facebook, TikTok, Zalo, Google, YouTube... Mỗi tài khoản sử dụng một IP sạch riêng biệt giúp hạn chế tối đa khóa tài khoản (Checkpoint).',
                  icon: Users,
              },
              {
                  number: '02',
                  title: 'Kinh doanh TMĐT Quốc tế',
                  description:
                      'Cấp IP quốc tế (Mỹ, Anh, Châu Âu...) chuẩn xác để truy cập Dropshipping, eBay, Amazon, Etsy đồng bộ, ổn định kết nối cho tài khoản bán hàng và quảng cáo.',
                  icon: ShoppingBag,
              },
              {
                  number: '03',
                  title: 'Hỗ trợ SEO & Thu thập dữ liệu',
                  description:
                      'Hỗ trợ phần mềm Marketing, công cụ kiểm tra thứ hạng SEO và thu thập dữ liệu đa nguồn liên tục ở tốc độ cao mà không bị giới hạn hoặc khóa IP.',
                  icon: Search,
              },
              {
                  number: '04',
                  title: 'Bảo mật & Ẩn danh Tuyệt đối',
                  description:
                      'Ẩn địa chỉ IP thật để bảo vệ danh tính hệ thống doanh nghiệp, tăng lớp an toàn khi kết nối dữ liệu nhạy cảm và truy cập Internet riêng tư.',
                  icon: ShieldCheck,
              },
          ]

    return (
        <section className="py-20 bg-slate-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-14" data-aos="fade-up">
                    <span className="inline-block px-3.5 py-1 rounded-full bg-blue-100 text-primary-dark text-xs font-bold uppercase tracking-wider mb-3">
                        {isEn ? 'Real-World Use Cases' : 'Ứng dụng thực tế'}
                    </span>
                    <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900">
                        {isEn ? 'What Are Clean Proxies Built For?' : 'Proxy dùng để làm gì?'}
                    </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {benefits.map((benefit, index) => {
                        const Icon = benefit.icon
                        return (
                            <div
                                key={benefit.number}
                                className="group bg-white rounded-2xl p-7 shadow-sm hover:shadow-xl border border-slate-200/80 hover:border-primary/40 transition-all duration-300 hover:-translate-y-1.5 flex flex-col"
                                data-aos="fade-up"
                                data-aos-delay={index * 90}
                            >
                                <div className="flex items-center justify-between mb-5">
                                    <div className="w-12 h-12 rounded-xl bg-blue-50 text-primary-dark group-hover:bg-primary group-hover:text-white transition-colors flex items-center justify-center">
                                        <Icon className="w-6 h-6" />
                                    </div>
                                    <span className="text-2xl font-black text-slate-200 group-hover:text-primary/30 transition-colors">
                                        {benefit.number}
                                    </span>
                                </div>
                                <h3 className="text-lg font-display font-bold text-slate-900 mb-2.5 group-hover:text-primary-dark transition-colors">
                                    {benefit.title}
                                </h3>
                                <p className="text-sm text-slate-600 leading-relaxed">
                                    {benefit.description}
                                </p>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
