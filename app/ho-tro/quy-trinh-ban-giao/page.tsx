'use client'

import PolicyLayout from '@/components/common/policy/PolicyLayout'

export default function DeliveryProcessPage() {
    return (
        <PolicyLayout
            title="Quy Trình Bàn Giao Sản Phẩm"
            subtitle="Quy trình nghiệm thu và bàn giao sản phẩm chuyên nghiệp, minh bạch"
            icon="assignment_turned_in"
            lastUpdated="01/03/2026"
        >
            <h2>1. Tổng quan quy trình</h2>
            <p>
                Nemark áp dụng quy trình bàn giao sản phẩm 6 bước chuyên nghiệp, đảm bảo chất lượng sản phẩm đạt yêu cầu
                và khách hàng hoàn toàn hài lòng trước khi tiếp nhận chính thức.
            </p>

            <h2>2. Các bước bàn giao</h2>

            <h3>Bước 1: Hoàn thiện sản phẩm</h3>
            <ul>
                <li>Đội ngũ phát triển hoàn thiện tất cả tính năng theo hợp đồng/báo giá</li>
                <li>Kiểm thử nội bộ (Internal QA) trên nhiều thiết bị và trình duyệt</li>
                <li>Fix toàn bộ lỗi kỹ thuật phát hiện trong quá trình kiểm thử</li>
            </ul>

            <h3>Bước 2: Demo sản phẩm</h3>
            <ul>
                <li>Tổ chức buổi demo sản phẩm cho khách hàng (online hoặc trực tiếp)</li>
                <li>Trình bày từng tính năng, giao diện theo yêu cầu ban đầu</li>
                <li>Ghi nhận phản hồi và yêu cầu chỉnh sửa (nếu có)</li>
            </ul>

            <h3>Bước 3: Chỉnh sửa theo phản hồi</h3>
            <ul>
                <li>Thực hiện chỉnh sửa theo phản hồi của khách hàng (tối đa 2 lượt chỉnh sửa trong phạm vi hợp đồng)</li>
                <li>Các yêu cầu phát sinh ngoài phạm vi sẽ được báo giá bổ sung</li>
                <li>Thời gian chỉnh sửa: 1-5 ngày làm việc tùy quy mô</li>
            </ul>

            <h3>Bước 4: Nghiệm thu và ký biên bản</h3>
            <ul>
                <li>Khách hàng kiểm tra lại toàn bộ sản phẩm sau chỉnh sửa</li>
                <li>Xác nhận đạt yêu cầu và ký biên bản nghiệm thu</li>
                <li>Thanh toán phần còn lại theo hợp đồng</li>
            </ul>

            <h3>Bước 5: Bàn giao tài liệu & tài khoản</h3>
            <p>Nemark bàn giao đầy đủ các tài liệu sau:</p>
            <ul>
                <li><strong>Tài khoản quản trị:</strong> Admin website/app, hosting, domain, email</li>
                <li><strong>Mã nguồn:</strong> Source code (nếu có trong hợp đồng), file thiết kế gốc</li>
                <li><strong>Tài liệu hướng dẫn:</strong> Hướng dẫn sử dụng, quản trị website/app</li>
                <li><strong>Biên bản bàn giao:</strong> Danh mục tài sản kỹ thuật số đã bàn giao</li>
                <li><strong>Thông tin bảo hành:</strong> Phạm vi, thời gian, kênh hỗ trợ bảo hành</li>
            </ul>

            <h3>Bước 6: Đào tạo sử dụng</h3>
            <ul>
                <li>Hướng dẫn trực tiếp cách sử dụng và quản trị sản phẩm</li>
                <li>Cung cấp video hướng dẫn (nếu cần)</li>
                <li>Hỗ trợ kỹ thuật trong 30 ngày đầu sau bàn giao</li>
            </ul>

            <h2>3. Tiêu chí nghiệm thu</h2>
            <table>
                <thead>
                    <tr>
                        <th>Tiêu chí</th>
                        <th>Yêu cầu</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Đầy đủ tính năng</td>
                        <td>100% tính năng theo hợp đồng/báo giá hoạt động đúng</td>
                    </tr>
                    <tr>
                        <td>Giao diện</td>
                        <td>Đúng thiết kế đã duyệt, responsive trên mobile/tablet/desktop</td>
                    </tr>
                    <tr>
                        <td>Tốc độ</td>
                        <td>Thời gian tải trang dưới 3 giây (điều kiện mạng bình thường)</td>
                    </tr>
                    <tr>
                        <td>Bảo mật</td>
                        <td>SSL đã cài đặt, không có lỗ hổng cơ bản</td>
                    </tr>
                    <tr>
                        <td>SEO cơ bản</td>
                        <td>Meta tags, sitemap, robots.txt đã cấu hình</td>
                    </tr>
                    <tr>
                        <td>Tương thích</td>
                        <td>Hoạt động tốt trên Chrome, Firefox, Safari, Edge</td>
                    </tr>
                </tbody>
            </table>

            <h2>4. Thời gian bàn giao</h2>
            <ul>
                <li>Thời gian bàn giao cụ thể được ghi rõ trong hợp đồng</li>
                <li>Trong trường hợp chậm tiến độ do Nemark, khách hàng sẽ được bồi thường theo thỏa thuận</li>
                <li>Trường hợp chậm do khách hàng (cung cấp nội dung, phản hồi muộn), thời gian sẽ được điều chỉnh tương ứng</li>
            </ul>

            <h2>5. Liên hệ</h2>
            <ul>
                <li><strong>Email:</strong> support@nemarkdigital.com</li>
                <li><strong>Hotline:</strong> 0914 659 183</li>
                <li><strong>Zalo OA:</strong> Nemark Digital Solutions</li>
            </ul>
        </PolicyLayout>
    )
}
