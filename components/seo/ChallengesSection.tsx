'use client'

import { useLocale } from 'next-intl'
import { TrendingDown, DollarSign, MousePointerClick, Activity, FileWarning } from 'lucide-react'

export default function ChallengesSection() {
    const locale = useLocale()
    const isEn = locale === 'en'

    const challenges = isEn
        ? [
              {
                  number: '01',
                  title: 'Zero Organic Reach',
                  text: 'Your site exists online, yet barely captures non-branded search visitors from Google',
                  solution: 'Technical crawl fixes & demand-backed keyword coverage',
                  icon: TrendingDown,
              },
              {
                  number: '02',
                  title: 'Over-Reliance on Paid Ads',
                  text: 'Ad CPCs keep climbing and leads stop flowing the moment your ad budget pauses',
                  solution: 'Build compounding organic assets that lower blended CPA',
                  icon: DollarSign,
              },
              {
                  number: '03',
                  title: 'Traffic Without Sales',
                  text: 'Informational posts rank well, yet wrong search intent generates zero inquiries',
                  solution: 'Capture bottom-of-funnel buyer keywords & conversion UX',
                  icon: MousePointerClick,
              },
              {
                  number: '04',
                  title: 'Algorithm Volatility',
                  text: 'Unstable keyword positions collapse after every Google Core or Spam Update',
                  solution: 'Update-proof White-Hat SEO aligned with E-E-A-T standards',
                  icon: Activity,
              },
              {
                  number: '05',
                  title: 'Thin, Generic Copy',
                  text: 'Redundant AI fluff causes visitors to bounce in seconds instead of trusting you',
                  solution: 'Expert-led topic hubs + intentional Silo internal linking',
                  icon: FileWarning,
              },
          ]
        : [
              {
                  number: '01',
                  title: 'Chưa có Traffic',
                  text: 'Website có nhưng không có khách truy cập tự nhiên từ Google',
                  solution: 'Audit kỹ thuật & phủ bộ từ khóa nhu cầu thật',
                  icon: TrendingDown,
              },
              {
                  number: '02',
                  title: 'Lệ thuộc Quảng cáo',
                  text: 'Chạy Ads tốn kém chi phí, vừa tắt quảng cáo là mất sạch khách hàng',
                  solution: 'Xây tài sản Organic bền vững, hạ CPA dài hạn',
                  icon: DollarSign,
              },
              {
                  number: '03',
                  title: 'Top không ra đơn',
                  text: 'Từ khóa lên Top nhưng sai Intent người mua nên không phát sinh doanh thu',
                  solution: 'Tối ưu từ khóa chuyển đổi BOFU & UX phễu bán hàng',
                  icon: MousePointerClick,
              },
              {
                  number: '04',
                  title: 'Rớt hạng thất thường',
                  text: 'Thứ hạng từ khóa thiếu ổn định, tụt mạnh mỗi lần Google cập nhật',
                  solution: 'SEO White-Hat chuẩn E-E-A-T, chống biến động Update',
                  icon: Activity,
              },
              {
                  number: '05',
                  title: 'Nội dung kém hút',
                  text: 'Nội dung nghèo nàn, trùng lặp khiến khách thoát trang chỉ sau vài giây',
                  solution: 'Sản xuất bài viết chuyên sâu + Internal Link Silo',
                  icon: FileWarning,
              },
          ]

    return (
        <section className="py-20 bg-slate-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-14" data-aos="fade-up">
                    <span className="inline-block px-3.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-600 text-xs font-bold uppercase tracking-wider mb-3">
                        {isEn ? 'Common Bottlenecks' : 'Nỗi đau phổ biến'}
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                        {isEn ? 'SEO Roadblocks Holding Back Your Growth' : 'Thách thức khiến doanh nghiệp trăn trở khi làm SEO'}
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
                    {challenges.map((challenge, index) => {
                        const Icon = challenge.icon
                        return (
                            <div
                                key={challenge.number}
                                data-aos="fade-up"
                                data-aos-delay={index * 90}
                                className="group relative bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-slate-200/80 hover:border-primary/50 flex flex-col justify-between overflow-hidden"
                            >
                                {/* Top gradient hairline reveal */}
                                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-cyan-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

                                <div>
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="w-11 h-11 rounded-xl bg-blue-50 text-primary-dark group-hover:bg-primary group-hover:text-white transition-colors duration-300 flex items-center justify-center">
                                            <Icon className="w-5 h-5" />
                                        </div>
                                        <span className="text-3xl font-black text-slate-200 group-hover:text-primary/35 transition-colors duration-300">
                                            {challenge.number}
                                        </span>
                                    </div>
                                    <h3 className="text-base font-bold text-slate-900 mb-2">
                                        {challenge.title}
                                    </h3>
                                    <p className="text-sm text-slate-600 leading-relaxed mb-4">
                                        {challenge.text}
                                    </p>
                                </div>

                                <div className="pt-3 border-t border-slate-100 text-xs font-semibold text-primary-dark group-hover:text-blue-600 transition-colors">
                                    → {challenge.solution}
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
