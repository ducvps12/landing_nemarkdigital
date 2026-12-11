'use client'

import { ShieldCheck } from 'lucide-react'
import ProblemsToSolutionsSection from '@/components/common/sections/ProblemsToSolutionsSection'

export default function ProblemsSection() {
    return (
        <ProblemsToSolutionsSection
            badge="Rủi ro vận hành"
            title="Những sự cố khiến website doanh nghiệp gián đoạn"
            subtitle="Thiếu đội ngũ theo dõi kỹ thuật định kỳ dễ khiến website lỗi giao diện, mất dữ liệu hoặc nhiễm mã độc lúc cao điểm."
            problems={[
                { title: 'Website lỗi sau thời gian sử dụng' },
                { title: 'Nguy cơ bảo mật & tấn công mã độc' },
                { title: 'Hệ thống thiếu giám sát định kỳ' },
                { title: 'Thiếu quy trình sao lưu dữ liệu' },
                { title: 'Phát sinh lỗi khi cập nhật tính năng' },
                { title: 'Không có đội kỹ thuật xử lý nhanh' },
            ]}
            solutionTitle="Tất Cả Được Giải Quyết Trọn Gói Với"
            solutionHighlight="Dịch Vụ Bảo Trì Nemark"
            solutionPoints={[
                'Kiểm tra & vá lỗi định kỳ hàng tuần',
                'Sao lưu dữ liệu tự động đa lớp',
                'Cập nhật hệ thống & SSL an toàn',
                'Hỗ trợ kỹ thuật ưu tiên 24/7',
            ]}
            solutionImageSrc="/images/nemark-security-risk.png"
            solutionImageAlt="Giải pháp bảo trì website Nemark"
            solutionIcon={ShieldCheck}
        />
    )
}
