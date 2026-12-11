'use client'

import { useLocale } from 'next-intl'

export default function HeroBanner() {
    const locale = useLocale()
    const isEn = locale === 'en'

    return (
        <section className="relative w-full min-h-[600px] lg:min-h-[680px] pt-32 pb-20 overflow-hidden bg-slate-950 flex items-center justify-center text-white" data-hero>
            {/* Background Ambient Glows */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[450px] bg-blue-600/15 rounded-full blur-[140px]" />
                <div className="absolute bottom-10 right-1/4 w-[400px] h-[300px] bg-indigo-500/15 rounded-full blur-[120px]" />
                <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-30" />
            </div>

            <div className="max-w-6xl mx-auto px-6 lg:px-8 relative z-10 text-center">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-widest mb-6 backdrop-blur-md" data-aos="fade-up">
                    <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                    <span>{isEn ? 'About Nemark Digital Solutions' : 'Giới thiệu về Nemark Digital'}</span>
                </div>

                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white font-heading tracking-tight max-w-4xl mx-auto leading-tight mb-6" data-aos="fade-up" data-aos-delay="100">
                    {isEn ? (
                        <>
                            Architecting High-Growth Software &amp;{' '}
                            <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
                                Modern Web Ecosystems
                            </span>
                        </>
                    ) : (
                        <>
                            Kiến tạo nền tảng số đột phá cho{' '}
                            <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
                                Doanh nghiệp thời đại mới
                            </span>
                        </>
                    )}
                </h1>

                <p className="text-base sm:text-lg md:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed mb-12 font-normal" data-aos="fade-up" data-aos-delay="200">
                    {isEn
                        ? 'NEMARK delivers end-to-end engineering spanning high-converting UX/UI websites, technical SEO, mobile apps, custom CRM portals, and managed cloud security for global teams.'
                        : 'NEMARK là đơn vị tiên phong cung cấp hệ sinh thái giải pháp số toàn diện từ thiết kế Website chuẩn UX/UI, tối ưu SEO, phát triển ứng dụng di động đến hạ tầng Cloud & Bảo mật doanh nghiệp.'}
                </p>

                {/* Key Metrics Badges */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto" data-aos="fade-up" data-aos-delay="300">
                    <div className="bg-slate-900/80 border border-slate-800 backdrop-blur-md rounded-2xl p-5 text-center hover:border-blue-500/40 transition-all">
                        <div className="text-2xl sm:text-3xl font-extrabold text-blue-400 mb-1">6+</div>
                        <div className="text-xs sm:text-sm text-slate-400 font-medium">
                            {isEn ? 'Years Engineering' : 'Năm kinh nghiệm'}
                        </div>
                    </div>

                    <div className="bg-slate-900/80 border border-slate-800 backdrop-blur-md rounded-2xl p-5 text-center hover:border-blue-500/40 transition-all">
                        <div className="text-2xl sm:text-3xl font-extrabold text-indigo-400 mb-1">500+</div>
                        <div className="text-xs sm:text-sm text-slate-400 font-medium">
                            {isEn ? 'Systems Deployed' : 'Dự án hoàn thành'}
                        </div>
                    </div>

                    <div className="bg-slate-900/80 border border-slate-800 backdrop-blur-md rounded-2xl p-5 text-center hover:border-blue-500/40 transition-all">
                        <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400 mb-1">99.8%</div>
                        <div className="text-xs sm:text-sm text-slate-400 font-medium">
                            {isEn ? 'Client Satisfaction' : 'Khách hàng hài lòng'}
                        </div>
                    </div>

                    <div className="bg-slate-900/80 border border-slate-800 backdrop-blur-md rounded-2xl p-5 text-center hover:border-blue-500/40 transition-all">
                        <div className="text-2xl sm:text-3xl font-extrabold text-purple-400 mb-1">24/7</div>
                        <div className="text-xs sm:text-sm text-slate-400 font-medium">
                            {isEn ? 'Engineering Support' : 'Hỗ trợ kỹ thuật'}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
