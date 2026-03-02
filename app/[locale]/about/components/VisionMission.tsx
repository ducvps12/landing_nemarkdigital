import Image from 'next/image'

// Placeholder images - thay bằng ảnh thật sau
const VISION_IMAGE = 'https://sf-static.upanhlaylink.com/img/image_202601158bd4f292375edb00e016d9aaeb24a14e.jpg'
const MISSION_IMAGE = '/images/vision.png'

export default function VisionMission() {
    return (
        <section className="py-16 lg:py-20 bg-white">
            <div className="max-w-6xl mx-auto px-6 lg:px-8">
                {/* TẦM NHÌN - Text Left, Image Right */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center mb-12" data-aos="fade-up">
                    {/* Text Content */}
                    <div className="space-y-4">
                        <h2 className="text-2xl md:text-3xl font-heading font-bold text-primary uppercase tracking-wide">
                            Tầm Nhìn
                        </h2>
                        <p className="text-primary italic text-lg">
                            Đáp ứng nhu cầu làm đẹp của hàng triệu khách hàng.......
                        </p>

                        <div className="space-y-4 text-text-secondary leading-relaxed">
                            <p>
                                Xuất phát từ <strong className="font-semibold">sự thấu hiểu sâu sắc nhu cầu của khách hàng</strong>, NEMARK tin rằng công nghệ không chỉ là công cụ, mà là nền tảng tạo nên <strong className="font-semibold">sự bứt phá</strong>.
                            </p>
                            <p>
                                Chúng tôi hướng đến trở thành đội ngũ trẻ tiên phong trong lĩnh vực công nghệ số, không ngừng đổi mới, sáng tạo và kiến tạo các giải pháp thiết thực, giúp <strong className="font-semibold">doanh nghiệp Việt</strong> tự tin phát triển bền vững trong kỷ nguyên số.
                            </p>
                        </div>
                    </div>

                    {/* Image */}
                    <div className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-lg">
                        <Image
                            src={VISION_IMAGE}
                            alt="Tầm nhìn NEMARK"
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, 50vw"
                        />

                    </div>
                </div>

                {/* Separator Line */}
                <div className="w-full h-px bg-primary my-8" />

                {/* SỨ MỆNH - Image Left, Text Right */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center" data-aos="fade-up" data-aos-delay="100">
                    {/* Image */}
                    <div className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-lg order-2 md:order-1">
                        <Image
                            src={MISSION_IMAGE}
                            alt="Sứ mệnh NEMARK"
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, 50vw"
                        />

                    </div>

                    {/* Text Content */}
                    <div className="space-y-4 order-1 md:order-2">
                        <h2 className="text-2xl md:text-3xl font-heading font-bold text-primary uppercase tracking-wide">
                            Sứ Mệnh
                        </h2>
                        <p className="text-primary italic text-lg">
                            Sứ mệnh của .....
                        </p>

                        <div className="text-text-secondary leading-relaxed">
                            <p>
                                Sứ mệnh của <strong className="font-semibold">NEMARK</strong> là phá bỏ mọi rào cản công nghệ để giải phóng sức mạnh cho cộng đồng doanh nghiệp Việt. Chúng tôi cam kết mang giải pháp công nghệ chuyên sâu đến với hàng triệu khách hàng với chi phí tối ưu, kiến tạo nền tảng website chuẩn SEO bền vững – những "đại sứ số" hoạt động 24/7. <strong className="font-semibold">NEMARK</strong> đồng hành giải quyết mọi bài toán kỹ thuật, giúp <strong className="font-semibold">doanh nghiệp</strong> tập trung trọn vẹn vào mục tiêu tăng trưởng cốt lõi.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
