import type { Metadata } from 'next'
import { generateRouteMetadata } from '@/lib/seo/metadata'
import { JsonLdScript, buildFaqSchema, buildBreadcrumbSchema } from '@/components/seo/JsonLd'

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>
}): Promise<Metadata> {
    return generateRouteMetadata('faq', params)
}

const FAQ_SCHEMA_ITEMS = [
    {
        question: 'Đặt cọc giữ mẫu 100.000đ có được hoàn lại nếu không chốt làm không?',
        answer: 'Có 100%. Khoản cọc dùng để giữ ưu đãi tháng hiện tại và sắp xếp kỹ thuật viên tư vấn 1-1. Nếu chốt triển khai, tiền cọc trừ thẳng vào hợp đồng; nếu đổi ý, Nemark hoàn trả 100% trong 24 giờ.',
    },
    {
        question: 'Thời gian hoàn thành một website theo mẫu hoặc thiết kế riêng là bao lâu?',
        answer: 'Gói Full Source Code bàn giao và hướng dẫn setup trong 30 phút. Website theo mẫu bàn giao hoàn thiện trong 3 - 5 ngày làm việc. Hệ thống thiết kế may đo / CRM từ 2 - 6 tuần.',
    },
    {
        question: 'Website có tương thích tốt trên Điện thoại, iPad và chuẩn SEO Google không?',
        answer: 'Tất cả sản phẩm của Nemark đều Responsive 100% cho PC, Tablet và Mobile, tích hợp Sitemap động, Robots.txt, Schema JSON-LD và tối ưu PageSpeed cao.',
    },
    {
        question: 'Tôi có được toàn quyền chỉnh sửa nội dung, giá và tài khoản thanh toán trong Admin không?',
        answer: 'Có. Admin Control Panel cho phép chỉnh sửa Hotline, Zalo, Telegram Bot, ngân hàng VietQR/USDT, kho mẫu web, bài viết và quản lý khách hàng trực tiếp không cần đụng code.',
    },
    {
        question: 'Nemark hỗ trợ những hình thức thanh toán và xuất hóa đơn nào?',
        answer: 'Hỗ trợ chuyển khoản VietQR tự động, Binance USDT (TRC20), PayPal quốc tế và xuất đầy đủ hóa đơn điện tử VAT cho doanh nghiệp.',
    },
    {
        question: 'Sau khi bàn giao, nếu phát sinh lỗi hoặc muốn nâng cấp thêm tính năng thì sao?',
        answer: 'Mọi sản phẩm đều được bảo hành kỹ thuật theo hợp đồng và hỗ trợ xử lý sự cố 24/7 trong 15 - 30 phút.',
    },
]

export default function FaqLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <JsonLdScript data={buildFaqSchema(FAQ_SCHEMA_ITEMS)} />
            <JsonLdScript
                data={buildBreadcrumbSchema([
                    { name: 'Trang chủ', path: '/' },
                    { name: 'Câu hỏi thường gặp (FAQ)', path: '/ho-tro/cau-hoi-thuong-gap' },
                ])}
            />
            {children}
        </>
    )
}
