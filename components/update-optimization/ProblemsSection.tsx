'use client'

import { Rocket } from 'lucide-react'
import ProblemsToSolutionsSection from '@/components/common/sections/ProblemsToSolutionsSection'

export default function ProblemsSection() {
    return (
        <ProblemsToSolutionsSection
            badge="Vấn đề thường gặp"
            title="Thách thức phổ biến khiến website mất cơ hội kinh doanh"
            subtitle="Nếu website của bạn đang gặp một trong các dấu hiệu dưới đây, đây là lúc cần tái cấu trúc toàn diện."
            problems={[
                {
                    title: 'Website tải chậm',
                    description: 'Trang phản hồi trên 4 giây khiến khách thoát ngay trước khi kịp xem sản phẩm.',
                },
                {
                    title: 'Giao diện lỗi thời',
                    description: 'Thiết kế cũ thiếu đồng bộ làm giảm uy tín doanh nghiệp ngay từ cái nhìn đầu tiên.',
                },
                {
                    title: 'Lỗi hiển thị Mobile',
                    description: 'Vỡ khung, chữ nhỏ hoặc nút bấm khó thao tác trên điện thoại — mất hơn 70% khách hàng.',
                },
                {
                    title: 'Cấu trúc kém chuẩn SEO',
                    description: 'Thiếu Heading, Schema và tốc độ xanh nên khó đạt thứ hạng cao trên Google.',
                },
                {
                    title: 'Tỷ lệ chuyển đổi thấp',
                    description: 'Có lượt truy cập nhưng bố cục CTA rối rắm, khách xem xong rời đi không để lại thông tin.',
                },
            ]}
            solutionTitle="Tái Sinh & Tối Ưu Website Toàn Diện"
            solutionHighlight="Chuẩn UX/UI & PageSpeed 90+"
            solutionPoints={[
                'Làm mới giao diện doanh nghiệp hiện đại',
                'Tối ưu Core Web Vitals xanh trên Mobile & PC',
                'Chuẩn hóa cấu trúc SEO & Schema JSON-LD',
                'Thiết kế lại luồng chuyển đổi & form chốt đơn',
            ]}
            solutionIcon={Rocket}
        />
    )
}
