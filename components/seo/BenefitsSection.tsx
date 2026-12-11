'use client'

import Image from 'next/image'
import { useLocale } from 'next-intl'
import CountUp from 'react-countup'
import { useInView } from 'react-intersection-observer'
import { TrendingUp, Users, ShoppingCart, Award, PiggyBank } from 'lucide-react'

export default function BenefitsSection() {
    const locale = useLocale()
    const isEn = locale === 'en'
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })

    const benefits = isEn
        ? [
              {
                  number: 1,
                  metricPrefix: 'Top ',
                  metricEnd: 3,
                  metricSuffix: '',
                  text: 'Durable Page-1 rankings on Google Search & AI Overview citations',
                  bgImage: '/seo/benefit-1.png',
                  icon: TrendingUp,
              },
              {
                  number: 2,
                  metricPrefix: '+',
                  metricEnd: 320,
                  metricSuffix: '%',
                  text: 'High-intent global and local organic traffic compounding month over month',
                  bgImage: '/seo/benefit-2.png',
                  icon: Users,
              },
              {
                  number: 3,
                  metricPrefix: '+',
                  metricEnd: 185,
                  metricSuffix: '%',
                  text: 'Higher lead and order conversion rates matched to commercial intent',
                  bgImage: '/seo/benefit-3.png',
                  icon: ShoppingCart,
              },
              {
                  number: 4,
                  metricPrefix: '',
                  metricEnd: 100,
                  metricSuffix: '%',
                  text: 'Verified brand entity & authority graph across Google & digital press',
                  bgImage: '/seo/benefit-4.png',
                  icon: Award,
              },
              {
                  number: 5,
                  metricPrefix: '-',
                  metricEnd: 45,
                  metricSuffix: '%',
                  text: 'Lower long-term acquisition cost (CAC) with reduced ad dependence',
                  bgImage: '/seo/benefit-5.png',
                  icon: PiggyBank,
              },
          ]
        : [
              {
                  number: 1,
                  metricPrefix: 'Top ',
                  metricEnd: 3,
                  metricSuffix: '',
                  text: 'Nâng cao thứ hạng từ khóa bền vững trên Google & AI Overview',
                  bgImage: '/seo/benefit-1.png',
                  icon: TrendingUp,
              },
              {
                  number: 2,
                  metricPrefix: '+',
                  metricEnd: 320,
                  metricSuffix: '%',
                  text: 'Tăng lưu lượng truy cập tự nhiên (Organic Traffic) chất lượng cao',
                  bgImage: '/seo/benefit-2.png',
                  icon: Users,
              },
              {
                  number: 3,
                  metricPrefix: '+',
                  metricEnd: 185,
                  metricSuffix: '%',
                  text: 'Tăng tỷ lệ chuyển đổi đơn hàng nhờ đúng nhu cầu tìm kiếm',
                  bgImage: '/seo/benefit-3.png',
                  icon: ShoppingCart,
              },
              {
                  number: 4,
                  metricPrefix: '',
                  metricEnd: 100,
                  metricSuffix: '%',
                  text: 'Xây dựng uy tín thương hiệu & Entity chuẩn xác đa nền tảng',
                  bgImage: '/seo/benefit-4.png',
                  icon: Award,
              },
              {
                  number: 5,
                  metricPrefix: '-',
                  metricEnd: 45,
                  metricSuffix: '%',
                  text: 'Tiết kiệm chi phí Marketing dài hạn, giảm lệ thuộc Ads',
                  bgImage: '/seo/benefit-5.png',
                  icon: PiggyBank,
              },
          ]

    const topRow = benefits.slice(0, 3)
    const bottomRow = benefits.slice(3, 5)

    const renderCard = (benefit: (typeof benefits)[number], idx: number) => {
        const Icon = benefit.icon
        return (
            <div
                key={benefit.number}
                data-aos="fade-up"
                data-aos-delay={idx * 90}
                className="group rounded-2xl overflow-hidden bg-white border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-primary/40 transition-all duration-300 hover:-translate-y-1 flex flex-col"
            >
                <div className="relative h-28 overflow-hidden bg-slate-100">
                    <Image
                        src={benefit.bgImage}
                        alt={benefit.text}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F2854]/80 via-[#0F2854]/30 to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white">
                        <div className="w-9 h-9 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center">
                            <Icon className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-2xl font-black text-amber-300 drop-shadow">
                            {benefit.metricPrefix}
                            {inView ? <CountUp end={benefit.metricEnd} duration={2} /> : benefit.metricEnd}
                            {benefit.metricSuffix}
                        </span>
                    </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                        <div className="text-[11px] font-bold uppercase tracking-wider text-primary-dark mb-1">
                            {isEn ? `Outcome #${benefit.number}` : `Hiệu quả #${benefit.number}`}
                        </div>
                        <p className="font-semibold text-slate-800 leading-relaxed text-sm sm:text-base">
                            {benefit.text}
                        </p>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <section ref={ref} className="py-20 bg-slate-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-14" data-aos="fade-up">
                    <span className="inline-block px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-primary-dark text-xs font-bold uppercase tracking-wider mb-3">
                        {isEn ? 'Measurable ROI' : 'Hiệu quả đo lường thực tế'}
                    </span>
                    <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">
                        {isEn ? 'What You Achieve With Nemark SEO' : 'Bạn nhận được gì sau khi triển khai SEO?'}
                    </h2>
                </div>

                <div className="max-w-5xl mx-auto space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {topRow.map((benefit, idx) => renderCard(benefit, idx))}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
                        {bottomRow.map((benefit, idx) => renderCard(benefit, idx + 3))}
                    </div>
                </div>
            </div>
        </section>
    )
}
