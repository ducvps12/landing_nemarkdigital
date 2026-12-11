'use client'

import { Gauge } from 'lucide-react'
import ProblemsToSolutionsSection from '@/components/common/sections/ProblemsToSolutionsSection'

export default function ProblemsSection() {
    return (
        <ProblemsToSolutionsSection
            badge="Tác hại tiềm ẩn"
            title="Hậu quả khi website tải chậm & thiếu bảo mật"
            subtitle="Mỗi giây tải chậm làm giảm mạnh tỷ lệ giữ chân khách hàng và thứ hạng tìm kiếm tự nhiên."
            problems={[
                { title: 'Tỷ lệ thoát trang tăng vọt' },
                { title: 'Ngân sách quảng cáo kém hiệu quả' },
                { title: 'Sụt giảm thứ hạng SEO Google' },
                { title: 'Rủi ro mất dữ liệu khách hàng' },
                { title: 'Đánh mất uy tín thương hiệu' },
                { title: 'Doanh thu trực tuyến suy giảm' },
            ]}
            solutionTitle="Tăng Tốc & Bảo Mật Website Toàn Diện"
            solutionHighlight="An Toàn & Hiệu Quả Tại Nemark"
            solutionPoints={[
                'Tối ưu Core Web Vitals & tốc độ tải < 1.5s',
                'Tường lửa WAF & chống DDoS đa tầng',
                'Dọn mã độc, vá lỗ hổng bảo mật triệt để',
                'Giám sát vận hành & cảnh báo tức thì',
            ]}
            solutionImageSrc="/images/nemark-website-problems.png"
            solutionImageAlt="Chuyên gia tư vấn tăng tốc và bảo mật website"
            solutionIcon={Gauge}
        />
    )
}
