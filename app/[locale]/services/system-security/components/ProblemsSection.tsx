'use client'

import { ShieldCheck } from 'lucide-react'
import ProblemsToSolutionsSection from '@/components/common/sections/ProblemsToSolutionsSection'

export default function ProblemsSection() {
    return (
        <ProblemsToSolutionsSection
            badge="Cảnh báo an ninh"
            title="Hậu quả khi thiếu cấu hình & bảo mật hệ thống"
            subtitle="Website và máy chủ chưa được cấu hình chuẩn bảo mật là mục tiêu dễ bị khai thác nhất."
            problems={[
                { title: 'Nguy cơ tấn công & chiếm quyền quản trị' },
                { title: 'Dữ liệu khách hàng nhạy cảm bị rò rỉ' },
                { title: 'Thiếu Firewall chuyên dụng lọc truy cập' },
                { title: 'Không kiểm soát phân quyền nội bộ' },
                { title: 'Thiếu quy trình sao lưu & ứng cứu sự cố' },
                { title: 'Website bị chèn mã độc & Malware' },
            ]}
            solutionTitle="Cấu Hình & Bảo Mật Hệ Thống"
            solutionHighlight="An Toàn & Chuyên Nghiệp Tại Nemark"
            solutionPoints={[
                'Thiết lập Firewall đa lớp & Hardening OS',
                'Phân quyền truy cập Zero-Trust theo vai trò',
                'Quét mã độc & vá lỗ hổng bảo mật định kỳ',
                'Cảnh báo xâm nhập theo thời gian thực',
            ]}
            solutionIcon={ShieldCheck}
        />
    )
}
