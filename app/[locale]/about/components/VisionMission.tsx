'use client'

import Image from 'next/image'
import { useLocale } from 'next-intl'

const VISION_IMAGE = '/images/nemark-consultation.png'
const MISSION_IMAGE = '/images/vision.png'

export default function VisionMission() {
    const locale = useLocale()
    const isEn = locale === 'en'

    return (
        <section className="py-16 lg:py-20 bg-white">
            <div className="max-w-6xl mx-auto px-6 lg:px-8">
                {/* VISION */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center mb-16" data-aos="fade-up">
                    <div className="space-y-4">
                        <h2 className="text-2xl md:text-3xl font-heading font-bold text-primary uppercase tracking-wide">
                            {isEn ? 'Our Vision' : 'Tầm Nhìn'}
                        </h2>
                        <p className="text-primary italic text-lg font-medium">
                            {isEn
                                ? 'Setting global benchmarks in UX engineering and conversion-first web architecture'
                                : 'Tiên phong kiến tạo chuẩn mực công nghệ & website chuẩn UX/UI tối ưu chuyển đổi'}
                        </p>

                        <div className="space-y-4 text-text-secondary leading-relaxed">
                            {isEn ? (
                                <>
                                    <p>
                                        Starting from <strong className="font-semibold text-slate-800">deep alignment with real customer acquisition funnels</strong>, NEMARK believes great technology goes beyond utility—it drives{' '}
                                        <strong className="font-semibold text-slate-800">measurable compounding revenue</strong>.
                                    </p>
                                    <p>
                                        We strive to be the premier engineering partner helping{' '}
                                        <strong className="font-semibold text-slate-800">Vietnamese and International businesses</strong> launch globally competitive products with full code ownership.
                                    </p>
                                </>
                            ) : (
                                <>
                                    <p>
                                        Xuất phát từ <strong className="font-semibold text-slate-800">sự thấu hiểu sâu sắc nhu cầu của khách hàng</strong>, NEMARK tin rằng công nghệ không chỉ là công cụ, mà là nền tảng tạo nên <strong className="font-semibold text-slate-800">sự bứt phá doanh thu</strong>.
                                    </p>
                                    <p>
                                        Chúng tôi hướng đến trở thành đối tác công nghệ chiến lược hàng đầu, không ngừng đổi mới, sáng tạo và kiến tạo các giải pháp thiết thực, giúp <strong className="font-semibold text-slate-800">doanh nghiệp Việt Nam và Quốc Tế</strong> tự tin vươn xa và phát triển bền vững trong kỷ nguyên số.
                                    </p>
                                </>
                            )}
                        </div>
                    </div>

                    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl border border-slate-100 bg-slate-50">
                        <Image
                            src={VISION_IMAGE}
                            alt={isEn ? 'Nemark Digital Vision & Strategy Consulting' : 'Tầm nhìn NEMARK'}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, 50vw"
                        />
                    </div>
                </div>

                {/* Separator Line */}
                <div className="w-full h-px bg-slate-200 my-8" />

                {/* MISSION */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center" data-aos="fade-up" data-aos-delay="100">
                    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl border border-slate-100 bg-slate-50 order-2 md:order-1">
                        <Image
                            src={MISSION_IMAGE}
                            alt={isEn ? 'Nemark Engineering Mission' : 'Sứ mệnh NEMARK'}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, 50vw"
                        />
                    </div>

                    <div className="space-y-4 order-1 md:order-2">
                        <h2 className="text-2xl md:text-3xl font-heading font-bold text-primary uppercase tracking-wide">
                            {isEn ? 'Our Mission' : 'Sứ Mệnh'}
                        </h2>
                        <p className="text-primary italic text-lg font-medium">
                            {isEn
                                ? 'Unlocking full-stack digital capability so brands grow effortlessly 24/7'
                                : 'Giải phóng sức mạnh công nghệ, đồng hành nâng tầm vị thế thương hiệu'}
                        </p>

                        <div className="text-text-secondary leading-relaxed">
                            <p>
                                {isEn ? (
                                    <>
                                        The mission of <strong className="font-semibold text-slate-800">NEMARK</strong> is to remove technical complexity and put agency-grade tools within reach of every team. We deliver cost-effective SEO websites, mobile apps, and automation portals—your &quot;24/7 digital flagship&quot;—so founders can focus 100% on core customer growth while <strong className="font-semibold text-slate-800">NEMARK</strong> handles every layer of infrastructure and code.
                                    </>
                                ) : (
                                    <>
                                        Sứ mệnh của <strong className="font-semibold text-slate-800">NEMARK</strong> là phá bỏ mọi rào cản công nghệ phức tạp để trao quyền bứt phá cho cộng đồng doanh nghiệp. Chúng tôi cam kết mang giải pháp công nghệ chuyên sâu với chi phí tối ưu, kiến tạo nền tảng website chuẩn SEO và ứng dụng di động chất lượng cao – những &quot;đại sứ số&quot; hoạt động hiệu quả 24/7. <strong className="font-semibold text-slate-800">NEMARK</strong> đồng hành giải quyết mọi bài toán kỹ thuật, giúp doanh nghiệp tập trung trọn vẹn vào tăng trưởng cốt lõi.
                                    </>
                                )}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
