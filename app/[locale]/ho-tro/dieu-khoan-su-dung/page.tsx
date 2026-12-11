'use client'

import PolicyLayout from '@/components/common/policy/PolicyLayout'
import Link from 'next/link'
import { useSiteSettings } from '@/components/common/providers/SiteSettingsProvider'

const highlights = [
    {
        icon: 'gavel',
        title: 'Minh bạch quyền sở hữu',
        description: 'Khách hàng sở hữu toàn quyền mã nguồn, domain và dữ liệu sau khi hoàn tất nghĩa vụ thanh toán.',
    },
    {
        icon: 'savings',
        title: 'Cam kết hoàn 100% cọc',
        description: 'Khoản cọc giữ mẫu được trừ vào hợp đồng hoặc hoàn trả đầy đủ nếu hai bên chưa đi đến ký kết.',
    },
    {
        icon: 'verified_user',
        title: 'Bảo mật dữ liệu tuyệt đối',
        description: 'Không chia sẻ thông tin dự án, mã nguồn nguồn riêng tư hay tài khoản máy chủ cho bên thứ ba.',
    },
]

export default function TermsOfUsePage() {
    const { settings } = useSiteSettings()

    return (
        <PolicyLayout
            title="Điều Khoản Sử Dụng Dịch Vụ & Bàn Giao"
            subtitle="Quy định pháp lý, quyền sở hữu trí tuệ, SLA vận hành và cam kết trách nhiệm giữa Nemark Digital Solutions và Khách hàng"
            icon="article"
            lastUpdated="25/11/2026"
            highlights={highlights}
        >
            <h2>1. Phạm vi áp dụng</h2>
            <p>
                Điều khoản sử dụng này áp dụng cho tất cả khách hàng, đối tác sử dụng website <strong>nemarkdigital.com</strong>, đăng ký tư vấn, đặt cọc giữ mẫu website hoặc ký hợp đồng triển khai phần mềm, ứng dụng, hạ tầng và mua bộ mã nguồn thương mại tại <strong>{settings.companyName}</strong>.
            </p>

            <h2>2. Quy định đặt cọc giữ mẫu &amp; triển khai dự án</h2>
            <ul>
                <li>Mức đặt cọc giữ mẫu tiêu chuẩn (<strong>{settings.depositAmount.toLocaleString('vi-VN')} VNĐ</strong>) dùng để khóa ưu đãi theo mẫu đã chọn và bố trí kỹ thuật viên demo chuyên sâu 1-1.</li>
                <li>Khoản cọc này được <strong>trừ trực tiếp 100%</strong> vào giá trị hợp đồng khi ký kết, hoặc <strong>hoàn trả 100%</strong> trong 24h nếu khách hàng quyết định chưa triển khai.</li>
                <li>Với các dự án may đo từ đầu, tiến độ thanh toán và nghiệm thu từng giai đoạn được thể hiện rõ trong hợp đồng kinh tế hai bên.</li>
            </ul>

            <h2>3. Bản quyền &amp; Quyền sở hữu mã nguồn (Source Code)</h2>
            <ul>
                <li><strong>Gói mua Full Source Code:</strong> Khách hàng được cấp quyền cài đặt, chỉnh sửa và vận hành thương mại trên hệ thống của mình kèm cơ sở dữ liệu sạch (không chứa dữ liệu khách hàng cũ). Nghiêm cấm tự ý sao chép phát tán miễn phí công khai dưới danh nghĩa Nemark.</li>
                <li><strong>Gói thiết kế Website / App trọn gói:</strong> Sau khi thanh toán 100% giá trị hợp đồng, toàn bộ quyền sở hữu mã nguồn giao diện, database, domain và hosting đứng tên khách hàng được bàn giao đầy đủ.</li>
            </ul>

            <h2>4. Bảo mật thông tin &amp; Tài khoản hạ tầng</h2>
            <p>
                Mọi thông tin đăng nhập Hosting, VPS, API ngân hàng, Telegram Bot hay dữ liệu kinh doanh mà khách hàng cung cấp trong quá trình tích hợp đều chỉ phục vụ cho mục đích bàn giao và cài đặt. Chi tiết tham khảo tại{' '}
                <Link href="/ho-tro/chinh-sach-bao-mat" className="text-primary underline font-semibold">
                    Chính sách bảo mật thông tin
                </Link>.
            </p>

            <h2>5. Cam kết SLA vận hành &amp; Hỗ trợ sau bàn giao</h2>
            <ul>
                <li>Thời gian phản hồi sự cố kỹ thuật khẩn cấp: <strong>trong vòng 15 – 30 phút</strong> qua Hotline/Zalo <strong>{settings.hotline}</strong>.</li>
                <li>Hỗ trợ bảo hành sửa lỗi phát sinh do mã nguồn gốc theo đúng cam kết tại{' '}
                    <Link href="/ho-tro/chinh-sach-bao-hanh" className="text-primary underline font-semibold">
                        Chính sách bảo hành &amp; Bảo trì
                    </Link>.
                </li>
            </ul>

            <h2>6. Liên hệ pháp lý &amp; Giải đáp</h2>
            <ul>
                <li><strong>Đơn vị chủ quản:</strong> {settings.companyName}</li>
                <li><strong>Email:</strong> {settings.supportEmail}</li>
                <li><strong>Hotline / Zalo:</strong> {settings.hotline}</li>
            </ul>
        </PolicyLayout>
    )
}
