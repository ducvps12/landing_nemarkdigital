'use client'

import { useLocale } from 'next-intl'
import { CheckCircle2, Smartphone, BellRing } from 'lucide-react'

export default function NemarkSolutions() {
    const locale = useLocale()
    const isEn = locale === 'en'

    const features = isEn
        ? [
              'Senior UX/UI designers and native mobile engineers shipped across dozens of production builds',
              'Deep vertical domain expertise across E-Commerce, Fintech, Booking, and CRM operations',
              'Tailored mobile workflows engineered cleanly around real customer conversion habits',
              'Full end-to-end delivery from Figma prototype to App Store & Google Play approval',
              'Cross-platform iOS & Android performance with clean code ownership and seamless scaling',
          ]
        : [
              'Đội ngũ UI/UX, lập trình & kỹ sư công nghệ giàu kinh nghiệm, luôn cập nhật xu hướng mới',
              'Am hiểu đa lĩnh vực: thương mại điện tử, bán lẻ, quản lý doanh nghiệp',
              'Tư vấn & phát triển app sát nhu cầu thực tế, hiện đại, dễ sử dụng',
              'Cung cấp dịch vụ phát triển ứng dụng mobile theo yêu cầu, trọn gói theo quy trình',
              'Triển khai app đa nền tảng iOS & Android, tối ưu thẩm mỹ và hiệu năng',
          ]

    return (
        <section className="py-16 lg:py-24 bg-white relative overflow-hidden">
            <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    {/* Left - Clean Corporate Mobile Mockup Pedestal */}
                    <div className="relative" data-aos="fade-right">
                        <div className="relative mx-auto max-w-md rounded-3xl bg-gradient-to-br from-slate-50 via-blue-50/70 to-indigo-50/60 border border-slate-200/80 p-6 sm:p-8 shadow-xl">
                            <div className="rounded-2xl overflow-hidden shadow-lg bg-white">
                                <img
                                    src="/apps/app-ecommerce.png"
                                    alt={isEn ? 'Nemark E-Commerce Mobile App UI' : 'Giải pháp ứng dụng mua hàng di động Nemark'}
                                    className="w-full h-auto object-cover block"
                                />
                            </div>

                            <div className="mt-5 grid grid-cols-2 gap-3">
                                <div className="flex items-center gap-2.5 rounded-xl bg-white border border-slate-200 px-3.5 py-2.5 shadow-2xs">
                                    <Smartphone className="w-4 h-4 text-primary shrink-0" />
                                    <div className="text-xs">
                                        <div className="font-bold text-slate-900">iOS &amp; Android</div>
                                        <div className="text-[11px] text-slate-500">{isEn ? 'Native Fluid UI' : 'Đa nền tảng mượt mà'}</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2.5 rounded-xl bg-white border border-slate-200 px-3.5 py-2.5 shadow-2xs">
                                    <BellRing className="w-4 h-4 text-emerald-600 shrink-0" />
                                    <div className="text-xs">
                                        <div className="font-bold text-slate-900">Push &amp; Loyalty</div>
                                        <div className="text-[11px] text-slate-500">{isEn ? 'Auto Retention' : 'Tự động giữ chân'}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Content */}
                    <div data-aos="fade-left">
                        <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-primary-dark border border-blue-200 mb-6">
                            <span>{isEn ? 'Enterprise Mobile Solutions' : 'Giải pháp chuẩn doanh nghiệp'}</span>
                        </div>

                        <h2 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-slate-900 mb-4 leading-tight">
                            {isEn ? 'Omnichannel Commerce on ' : 'Giải pháp '}
                            <span className="block text-primary">
                                {isEn ? 'Mobile & Mini App Ecosystems' : 'Mua hàng trên Mobile App'}
                            </span>
                        </h2>

                        <p className="text-base text-slate-600 mb-6 leading-relaxed">
                            {isEn
                                ? 'Engineered UX flows with one-tap checkout, real-time notifications, and loyalty wallets to lift repeat revenue.'
                                : 'Giao diện hiện đại, tối ưu trải nghiệm người dùng, tăng tỷ lệ chuyển đổi và doanh thu cho doanh nghiệp.'}
                        </p>

                        <ul className="space-y-3.5 mb-8">
                            {features.map((feature, index) => (
                                <li key={index} className="flex items-start gap-3">
                                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                                    <span className="text-slate-700 leading-relaxed">{feature}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    )
}
