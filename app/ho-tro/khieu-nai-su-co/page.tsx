'use client'

import PolicyLayout from '@/components/common/policy/PolicyLayout'

export default function ComplaintsPage() {
    return (
        <PolicyLayout
            title="Quy Định Khiếu Nại & Xử Lý Sự Cố"
            subtitle="Kênh tiếp nhận, quy trình và cam kết thời gian xử lý khiếu nại"
            icon="support_agent"
            lastUpdated="01/03/2026"
        >
            <h2>1. Kênh tiếp nhận khiếu nại</h2>
            <p>Quý khách có thể gửi khiếu nại qua các kênh sau:</p>
            <table>
                <thead>
                    <tr>
                        <th>Kênh</th>
                        <th>Thông tin</th>
                        <th>Thời gian hoạt động</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td><strong>Hotline</strong></td>
                        <td>0914 659 183</td>
                        <td>8h00 - 22h00 hàng ngày</td>
                    </tr>
                    <tr>
                        <td><strong>Email</strong></td>
                        <td>support@nemarkdigital.com</td>
                        <td>24/7 (phản hồi trong 2h giờ hành chính)</td>
                    </tr>
                    <tr>
                        <td><strong>Zalo OA</strong></td>
                        <td>Nemark Digital Solutions</td>
                        <td>8h00 - 22h00 hàng ngày</td>
                    </tr>
                    <tr>
                        <td><strong>Trực tiếp</strong></td>
                        <td>Số nhà 19, Đường 452, Thôn Linh Sơn, Xã Hạ Bằng, Hà Nội</td>
                        <td>8h00 - 17h30 (Thứ 2 - Thứ 6)</td>
                    </tr>
                </tbody>
            </table>

            <h2>2. Thông tin cần cung cấp khi khiếu nại</h2>
            <ul>
                <li>Họ tên, số điện thoại, email của người khiếu nại</li>
                <li>Mã hợp đồng / mã đơn hàng (nếu có)</li>
                <li>Mô tả chi tiết vấn đề gặp phải</li>
                <li>Hình ảnh, video minh chứng (nếu có)</li>
                <li>Thời gian phát sinh sự cố</li>
                <li>Yêu cầu xử lý mong muốn</li>
            </ul>

            <h2>3. Phân loại khiếu nại</h2>
            <table>
                <thead>
                    <tr>
                        <th>Loại</th>
                        <th>Mô tả</th>
                        <th>Ví dụ</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td className="font-semibold">Sự cố kỹ thuật</td>
                        <td>Website/App bị lỗi, không hoạt động</td>
                        <td>Trang web không truy cập được, chức năng bị lỗi</td>
                    </tr>
                    <tr>
                        <td className="font-semibold">Chất lượng dịch vụ</td>
                        <td>Sản phẩm không đạt yêu cầu cam kết</td>
                        <td>Giao diện khác thiết kế duyệt, thiếu tính năng</td>
                    </tr>
                    <tr>
                        <td className="font-semibold">Tiến độ</td>
                        <td>Dự án chậm tiến độ so với cam kết</td>
                        <td>Quá hạn bàn giao mà không có thông báo</td>
                    </tr>
                    <tr>
                        <td className="font-semibold">Thanh toán</td>
                        <td>Vấn đề liên quan đến phí dịch vụ</td>
                        <td>Tính phí sai, yêu cầu hoàn tiền</td>
                    </tr>
                    <tr>
                        <td className="font-semibold">Thái độ phục vụ</td>
                        <td>Nhân viên không đáp ứng tiêu chuẩn phục vụ</td>
                        <td>Phản hồi chậm, thiếu chuyên nghiệp</td>
                    </tr>
                </tbody>
            </table>

            <h2>4. Quy trình xử lý khiếu nại</h2>
            <ol>
                <li>
                    <strong>Tiếp nhận (Trong 2 giờ):</strong> Xác nhận đã nhận khiếu nại và cấp mã ticket theo dõi
                </li>
                <li>
                    <strong>Đánh giá (1-2 ngày làm việc):</strong> Phân loại mức độ, xác minh thông tin và giao cho bộ phận phụ trách
                </li>
                <li>
                    <strong>Xử lý:</strong> Thực hiện biện pháp khắc phục theo cam kết thời gian ở mục 5
                </li>
                <li>
                    <strong>Thông báo kết quả:</strong> Liên hệ khách hàng thông báo kết quả xử lý và giải pháp
                </li>
                <li>
                    <strong>Xác nhận hoàn tất:</strong> Khách hàng xác nhận hài lòng với kết quả. Nếu chưa hài lòng, tiếp tục xử lý hoặc chuyển lên cấp quản lý
                </li>
            </ol>

            <h2>5. Thời gian xử lý cam kết</h2>
            <table>
                <thead>
                    <tr>
                        <th>Mức độ</th>
                        <th>Thời gian phản hồi</th>
                        <th>Thời gian xử lý</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td className="font-semibold text-red-600">Khẩn cấp</td>
                        <td>30 phút</td>
                        <td>2 - 4 giờ</td>
                    </tr>
                    <tr>
                        <td className="font-semibold text-orange-600">Cao</td>
                        <td>2 giờ</td>
                        <td>24 giờ</td>
                    </tr>
                    <tr>
                        <td className="font-semibold text-yellow-600">Trung bình</td>
                        <td>4 giờ</td>
                        <td>3 ngày làm việc</td>
                    </tr>
                    <tr>
                        <td className="font-semibold text-green-600">Thông thường</td>
                        <td>24 giờ</td>
                        <td>5 - 7 ngày làm việc</td>
                    </tr>
                </tbody>
            </table>

            <h2>6. Quyền lợi khách hàng</h2>
            <ul>
                <li>Được tiếp nhận và xử lý khiếu nại công bằng, minh bạch</li>
                <li>Được cập nhật tiến độ xử lý trong suốt quá trình</li>
                <li>Được bồi thường thiệt hại nếu lỗi thuộc về Nemark (theo thỏa thuận hợp đồng)</li>
                <li>Được chuyển khiếu nại lên cấp quản lý nếu chưa hài lòng với kết quả</li>
                <li>Được quyền khiếu nại đến cơ quan bảo vệ quyền lợi người tiêu dùng nếu hai bên không thỏa thuận được</li>
            </ul>

            <h2>7. Cam kết của Nemark</h2>
            <ul>
                <li>Mọi khiếu nại đều được xử lý nghiêm túc và nhanh chóng</li>
                <li>Bảo mật thông tin khiếu nại của khách hàng</li>
                <li>Liên tục cải thiện quy trình dựa trên phản hồi của khách hàng</li>
                <li>Tuân thủ các quy định pháp luật về bảo vệ quyền lợi người tiêu dùng</li>
            </ul>
        </PolicyLayout>
    )
}
