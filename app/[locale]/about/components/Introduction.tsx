'use client'

import { useLocale } from 'next-intl'

export default function Introduction() {
    const locale = useLocale()
    const isEn = locale === 'en'

    return (
        <section className="relative py-16 lg:py-20 bg-primary-light/20 overflow-hidden">
            <div className="max-w-5xl mx-auto px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-10" data-aos="fade-up">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-primary leading-tight tracking-tight">
                        {isEn ? (
                            <>
                                Six Years Building Resilient Digital Products
                                <br />
                                for Ambitious Businesses
                            </>
                        ) : (
                            <>
                                Hành trình 6 năm miệt mài xây dựng và hỗ trợ
                                <br />
                                giải pháp công nghệ cho khách hàng
                            </>
                        )}
                    </h2>
                </div>

                {/* Content - 3 paragraphs */}
                <div className="space-y-6 text-base md:text-lg leading-relaxed text-text-main" data-aos="fade-up" data-aos-delay="100">
                    {isEn ? (
                        <>
                            <p>
                                Founded in 2019, <strong className="font-semibold">NEMARK</strong> set out to eliminate technical friction for growing companies. Rather than handing out cookie-cutter templates, we examine each client workflow carefully to engineer fast, maintainable, and commercially effective software.
                            </p>
                            <p>
                                Guided by engineering craftsmanship, we refine every detail—from sub-second page speeds and clean schema architecture to conversion copy—so our partners scale operations globally with confidence.
                            </p>
                            <p>
                                Over six years of continuous delivery, <strong className="font-semibold">NEMARK</strong> has become a trusted full-stack engineering hub supporting hundreds of startups and enterprises across Asia, Europe, and North America.
                            </p>
                        </>
                    ) : (
                        <>
                            <p>
                                Khởi đầu năm 2019, <strong className="font-semibold">NEMARK</strong> mang sứ mệnh khơi thông dòng chảy công nghệ, giúp doanh nghiệp Việt xoá bỏ những rào cản chuyển đổi số. Chúng tôi không chỉ cung cấp giải pháp, mà chọn lắng nghe từng bài toán thực tế để thiết kế nên những quy trình vận hành tối ưu và linh hoạt.
                            </p>

                            <p>
                                Giữ vững tinh thần của &quot;người thợ rèn&quot;, chúng tôi thầm lặng tôi luyện từng giải pháp sao cho vừa vặn nhất với đặc thù riêng biệt của mỗi khách hàng. Sự tỉ mỉ và tinh chuẩn xác là kim chỉ nam để <strong className="font-semibold">NEMARK</strong> uốn nắn nên những hệ thống quản trị bền bỉ, giúp <strong className="font-semibold">doanh nghiệp</strong> tự tin vận hành trơn tru và phát triển bền vững.
                            </p>

                            <p>
                                Sau 6 năm miệt mài, <strong className="font-semibold">NEMARK</strong> tự hào trở thành &quot;Trạm tiếp năng lượng&quot; công nghệ, nơi nạp thêm nội lực để <strong className="font-semibold">doanh nghiệp</strong> bứt phá trong kỷ nguyên số. Hành trình này được bồi đắp bởi sự tin tưởng của <strong className="font-semibold">đối tác</strong>, khẳng định vị thế một điểm tựa vững chãi cho những <strong className="font-semibold">khát vọng vươn xa</strong>.
                            </p>
                        </>
                    )}
                </div>
            </div>
        </section>
    )
}
