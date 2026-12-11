'use client'

import { useLocale } from 'next-intl'

export default function WebsiteSolutions() {
    const locale = useLocale()
    const isEn = locale === 'en'

    const solutions = isEn
        ? [
              {
                  number: '01',
                  title: 'Buyer-Journey UX/UI Flows',
                  description:
                      'Every wireframe maps real decision touchpoints to turn cold visitors into booked calls effortlessly.',
              },
              {
                  number: '02',
                  title: 'Bespoke Visual Brand Identity',
                  description:
                      'Custom color tokens, crisp typography, and tailored graphics faithful to your exact brand guidelines.',
              },
              {
                  number: '03',
                  title: 'Technical Google SEO Architecture',
                  description:
                      'Semantic heading structure, dynamic sitemaps, schema JSON-LD, and clean crawlable URL hierarchies.',
              },
              {
                  number: '04',
                  title: '100% Multi-Device Responsive',
                  description:
                      'Pixel-accurate breakpoints tested rigorously across desktop monitors, iPads, and iOS/Android viewports.',
              },
              {
                  number: '05',
                  title: 'Peak Speed & Edge Security',
                  description:
                      'Optimized image delivery, hardened HTTPS/API sanitization, and Core Web Vitals built for rankings.',
              },
              {
                  number: '06',
                  title: 'Modular Admin CMS & Integrations',
                  description:
                      'Easy-to-edit dashboards with built-in Stripe/PayPal/Crypto/VietQR payments, SMTP & Telegram alerts.',
              },
          ]
        : [
              {
                  number: '01',
                  title: 'Thiết kế theo hành trình người dùng',
                  description:
                      'Giao diện được xây dựng chuẩn UX – UI, bám sát hành vi người dùng trên từng điểm chạm.',
              },
              {
                  number: '02',
                  title: 'Giao diện độc bản & Nhận diện thương hiệu',
                  description:
                      'Website được thiết kế thống nhất với bộ nhận diện của doanh nghiệp: từ màu sắc, font chữ cho đến phong cách hình ảnh.',
              },
              {
                  number: '03',
                  title: 'Tối ưu cấu trúc chuẩn SEO Google',
                  description:
                      'Toàn bộ cấu trúc, tiêu đề, hình ảnh và liên kết nội bộ đều được tối ưu theo tiêu chí SEO.',
              },
              {
                  number: '04',
                  title: 'Tương thích đa thiết bị (Responsive)',
                  description:
                      'Thiết kế chuẩn responsive 100%, website hiển thị đẹp và đầy đủ tính năng trên cả máy tính, điện thoại & tablet.',
              },
              {
                  number: '05',
                  title: 'Tốc độ tải trang & Bảo mật tối ưu',
                  description:
                      'Website được tối ưu tốc độ tải trang và bảo mật cao, giúp website dễ dàng lên top Google.',
              },
              {
                  number: '06',
                  title: 'Hệ quản trị thông minh & Dễ sử dụng',
                  description:
                      'Website được xây dựng trên nền tảng linh hoạt, dễ dàng tích hợp các công cụ như: thanh toán online, email marketing,...',
              },
          ]

    return (
        <section className="py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-4" data-aos="fade-up">
                    <h2 className="text-2xl md:text-3xl font-bold text-primary-dark uppercase">
                        {isEn
                            ? 'NEMARK COMPREHENSIVE BUSINESS WEB ARCHITECTURE'
                            : 'NEMARK GIẢI PHÁP THIẾT KẾ WEBSITE TOÀN DIỆN CHO DOANH NGHIỆP'}
                    </h2>
                </div>
                <p className="text-center text-gray-600 mb-12" data-aos="fade-up">
                    {isEn
                        ? 'Beyond visually striking layouts — engineered end-to-end for measurable pipeline growth...'
                        : 'Không chỉ kiến tạo các mẫu website ấn tượng....'}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {solutions.map((solution, index) => (
                        <div
                            key={index}
                            className="solution-card bg-white p-6 border border-gray-200 hover:border-primary hover:shadow-xl group"
                            data-aos="fade-up"
                            data-aos-delay={index * 100}
                        >
                            <div className="flex items-start gap-4 mb-4">
                                <span className="solution-number text-5xl font-bold text-primary group-hover:text-primary-dark transition-all duration-300">
                                    {solution.number}
                                </span>
                                <h3 className="text-lg font-bold text-primary-dark pt-2 leading-tight">
                                    {solution.title}
                                </h3>
                            </div>

                            <p className="text-sm text-gray-600 leading-relaxed">
                                {solution.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            <style jsx>{`
                .solution-card {
                    border-radius: 2rem 0.5rem 2rem 0.5rem;
                    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
                }
                .solution-card:hover {
                    border-radius: 0.5rem 2rem 0.5rem 2rem;
                }
                .solution-number {
                    text-shadow: 2px 2px 4px rgba(73, 136, 196, 0.3),
                                 0 4px 8px rgba(73, 136, 196, 0.2);
                    line-height: 1;
                    min-width: 70px;
                }
                .group:hover .solution-number {
                    text-shadow: 3px 3px 6px rgba(26, 54, 93, 0.4),
                                 0 6px 12px rgba(26, 54, 93, 0.25);
                    transform: scale(1.08);
                }
            `}</style>
        </section>
    )
}
