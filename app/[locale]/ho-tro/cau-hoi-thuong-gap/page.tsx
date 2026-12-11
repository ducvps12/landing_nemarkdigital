'use client'

import { useState } from 'react'
import Header from '@/components/common/header/Header'
import Footer from '@/components/common/footer/Footer'
import ContactModal from '@/components/common/modal/ContactModal'
import { useSiteSettings } from '@/components/common/providers/SiteSettingsProvider'
import { ChevronDown, HelpCircle, MessageCircle, Phone } from 'lucide-react'
import Link from 'next/link'

export default function FAQPage() {
    const { settings } = useSiteSettings()
    const [isContactModalOpen, setIsContactModalOpen] = useState(false)
    const [openIndex, setOpenIndex] = useState<number | null>(0)

    const depositFormatted = (settings.depositAmount || 100000).toLocaleString('vi-VN')
    const cleanZalo = (settings.zaloPhone || '0566229321').replace(/[^0-9]/g, '')

    const faqs = [
        {
            q: `Đặt cọc giữ mẫu ${depositFormatted}đ có được hoàn lại nếu không chốt làm không?`,
            a: `Có 100%. Khoản cọc ${depositFormatted}đ dùng để giữ ưu đãi tháng hiện tại và sắp xếp kỹ thuật viên làm demo/tư vấn chuyên sâu 1-1. Nếu bạn chốt triển khai, tiền cọc được trừ trực tiếp vào hợp đồng. Nếu bạn đổi ý không làm, Nemark hoàn trả 100% qua chuyển khoản trong 24 giờ.`,
        },
        {
            q: 'Thời gian hoàn thành một website theo mẫu hoặc thiết kế riêng là bao lâu?',
            a: 'Các gói mua Full Source Code đóng gói sẵn bàn giao và hướng dẫn setup trong 30 phút. Website theo mẫu trong Kho Giao Diện bàn giao hoàn thiện trong 3 - 5 ngày làm việc. Hệ thống thiết kế may đo / CRM / App riêng từ 2 - 6 tuần tùy độ phức tạp.',
        },
        {
            q: 'Website có tương thích tốt trên Điện thoại, iPad và chuẩn SEO Google không?',
            a: 'Tất cả sản phẩm của Nemark đều được thiết kế Responsive 100% cho PC, Tablet và Mobile, tích hợp sẵn Sitemap động, Robots.txt, thẻ Meta/OpenGraph và tối ưu tốc độ tải trang PageSpeed cao.',
        },
        {
            q: 'Tôi có được toàn quyền chỉnh sửa nội dung, giá và tài khoản thanh toán trong Admin không?',
            a: 'Có. Hệ thống đi kèm Admin Control Panel trực quan cho phép bạn thay đổi Hotline, Zalo, Telegram Bot, tài khoản ngân hàng VietQR/USDT, quản lý mẫu web, bài viết tin tức và theo dõi khách hàng ngay trên web mà không cần đụng vào code hay cơ sở dữ liệu thủ công.',
        },
        {
            q: 'Nemark hỗ trợ những hình thức thanh toán và xuất hóa đơn nào?',
            a: `Chúng tôi hỗ trợ chuyển khoản VietQR tự động (${settings.bankName}), tiền mã hóa Binance USDT (TRC20), PayPal quốc tế và xuất đầy đủ hóa đơn điện tử VAT cho doanh nghiệp.`,
        },
        {
            q: 'Sau khi bàn giao, nếu phát sinh lỗi hoặc muốn nâng cấp thêm tính năng thì sao?',
            a: `Mọi sản phẩm do Nemark triển khai đều được bảo hành kỹ thuật chuẩn theo hợp đồng và hỗ trợ xử lý sự cố 24/7 qua Hotline/Zalo ${settings.hotline} trong vòng 15 - 30 phút.`,
        },
    ]

    return (
        <div className="min-h-screen bg-slate-50 overflow-x-hidden">
            <Header onOpenContactModal={() => setIsContactModalOpen(true)} />

            <main className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
                <div className="text-center mb-12">
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-4">
                        <HelpCircle className="w-4 h-4" />
                        Trung tâm giải đáp thắc mắc
                    </span>
                    <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4">
                        Câu Hỏi Thường Gặp (FAQ)
                    </h1>
                    <p className="text-slate-600 max-w-2xl mx-auto text-sm sm:text-base">
                        Giải đáp nhanh về quy trình đặt cọc giữ mẫu, bàn giao source code, thanh toán VietQR và chính sách bảo hành tại {settings.companyName}.
                    </p>
                </div>

                <div className="space-y-4 mb-12">
                    {faqs.map((item, idx) => {
                        const isOpen = openIndex === idx
                        return (
                            <div
                                key={idx}
                                className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden transition-all"
                            >
                                <button
                                    type="button"
                                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors cursor-pointer"
                                >
                                    <span className="font-bold text-slate-900 text-sm sm:text-base">{item.q}</span>
                                    <ChevronDown
                                        className={`w-5 h-5 text-primary shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                                    />
                                </button>
                                {isOpen && (
                                    <div className="px-6 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                                        {item.a}
                                    </div>
                                )}
                            </div>
                        )
                    })}
                </div>

                <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-8 text-white text-center shadow-xl">
                    <h2 className="text-xl sm:text-2xl font-bold mb-2">Vẫn còn câu hỏi riêng cho dự án của bạn?</h2>
                    <p className="text-blue-100 text-sm mb-6">
                        Nhắn Zalo hoặc gọi trực tiếp cho chuyên viên kỹ thuật Nemark để được tư vấn 1-1 miễn phí.
                    </p>
                    <div className="flex flex-wrap justify-center gap-3">
                        <a
                            href={`https://zalo.me/${cleanZalo}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-blue-700 font-bold text-sm rounded-xl hover:bg-blue-50 transition-all shadow-md"
                        >
                            <MessageCircle className="w-4 h-4" />
                            <span>Chat Zalo ({settings.hotline})</span>
                        </a>
                        <a
                            href={`tel:${cleanZalo}`}
                            className="inline-flex items-center gap-2 px-6 py-3 bg-white/15 hover:bg-white/25 border border-white/30 text-white font-bold text-sm rounded-xl transition-all"
                        >
                            <Phone className="w-4 h-4" />
                            <span>Gọi Hotline</span>
                        </a>
                        <Link
                            href="/mau-website"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900/40 hover:bg-slate-900/60 text-white font-bold text-sm rounded-xl transition-all"
                        >
                            <span>Xem Kho Mẫu Website</span>
                        </Link>
                    </div>
                </div>
            </main>

            <Footer />
            <ContactModal isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} />
        </div>
    )
}
