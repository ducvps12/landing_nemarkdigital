'use client'

import { Server } from 'lucide-react'
import ProblemsToSolutionsSection from '@/components/common/sections/ProblemsToSolutionsSection'

export default function ProblemsSection() {
    return (
        <ProblemsToSolutionsSection
            badge="Thách thức hạ tầng"
            title="Hậu quả khi không quản lý & vận hành hạ tầng bài bản"
            subtitle="Hệ thống Server/Cloud thiếu giám sát 24/7 dễ dẫn đến gián đoạn dịch vụ và thất thoát dữ liệu doanh nghiệp."
            problems={[
                { title: 'Server gián đoạn bất ngờ, mất dữ liệu' },
                { title: 'Hiệu suất hệ thống suy giảm dần' },
                { title: 'Không có giám sát & cảnh báo sớm' },
                { title: 'Chi phí vận hành IT phình to' },
                { title: 'Thiếu nhân sự kỹ thuật chuyên trách' },
                { title: 'Rủi ro bảo mật không kiểm soát' },
            ]}
            solutionTitle="Quản Lý & Vận Hành Hạ Tầng CNTT"
            solutionHighlight="Chuyên Nghiệp & Bền Vững Tại Nemark"
            solutionPoints={[
                'Giám sát tài nguyên CPU/RAM/Disk 24/7',
                'Cân bằng tải & tối ưu chi phí Cloud/VPS',
                'Backup tự động định kỳ & khôi phục nhanh',
                'Đội ngũ kỹ sư SysAdmin trực xử lý sự cố',
            ]}
            solutionIcon={Server}
        />
    )
}
