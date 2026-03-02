'use client'

import PolicyLayout from '@/components/common/policy/PolicyLayout'

export default function VATInvoicePage() {
    return (
        <PolicyLayout
            title="Hướng Dẫn Xuất Hóa Đơn VAT"
            subtitle="Thông tin, quy trình và thời gian xuất hóa đơn giá trị gia tăng"
            icon="receipt_long"
            lastUpdated="01/03/2026"
        >
            <h2>1. Thông tin chung</h2>
            <p>
                Nemark cung cấp hóa đơn GTGT (VAT) điện tử theo quy định của pháp luật Việt Nam
                cho tất cả các giao dịch dịch vụ. Hóa đơn được xuất qua hệ thống hóa đơn điện tử
                có mã của cơ quan thuế.
            </p>

            <h2>2. Thông tin cần cung cấp</h2>
            <p>Để xuất hóa đơn VAT, Quý khách vui lòng cung cấp đầy đủ các thông tin sau:</p>
            <table>
                <thead>
                    <tr>
                        <th>Thông tin</th>
                        <th>Yêu cầu</th>
                        <th>Ví dụ</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td><strong>Tên công ty</strong></td>
                        <td>Đúng theo đăng ký kinh doanh</td>
                        <td>CÔNG TY TNHH ABC</td>
                    </tr>
                    <tr>
                        <td><strong>Mã số thuế</strong></td>
                        <td>MST đang hoạt động</td>
                        <td>0123456789</td>
                    </tr>
                    <tr>
                        <td><strong>Địa chỉ</strong></td>
                        <td>Đúng theo đăng ký kinh doanh</td>
                        <td>123 Đường ABC, Quận XYZ, TP HCM</td>
                    </tr>
                    <tr>
                        <td><strong>Email nhận hóa đơn</strong></td>
                        <td>Email chính thức của công ty</td>
                        <td>ketoan@congtyabc.com</td>
                    </tr>
                    <tr>
                        <td><strong>Tên người mua</strong></td>
                        <td>Người đại diện hoặc kế toán</td>
                        <td>Nguyễn Văn A</td>
                    </tr>
                </tbody>
            </table>

            <div className="mt-4 p-4 bg-amber-50 rounded-xl border border-amber-200">
                <p className="text-sm text-amber-800">
                    <strong>⚠️ Lưu ý quan trọng:</strong> Thông tin xuất hóa đơn phải chính xác theo đăng ký kinh doanh.
                    Nemark không chịu trách nhiệm nếu thông tin khách hàng cung cấp sai, dẫn đến hóa đơn không hợp lệ.
                </p>
            </div>

            <h2>3. Thời điểm xuất hóa đơn</h2>
            <ul>
                <li><strong>Dịch vụ một lần</strong> (thiết kế website, app): Xuất hóa đơn khi hoàn tất thanh toán và bàn giao sản phẩm</li>
                <li><strong>Dịch vụ định kỳ</strong> (hosting, VPS, SEO): Xuất hóa đơn vào đầu mỗi chu kỳ thanh toán</li>
                <li><strong>Domain</strong>: Xuất hóa đơn khi đăng ký/gia hạn thành công</li>
                <li><strong>Thanh toán trước nhiều tháng</strong>: Có thể xuất 1 hóa đơn tổng hoặc chia theo tháng (theo yêu cầu)</li>
            </ul>

            <h2>4. Thời gian xử lý</h2>
            <table>
                <thead>
                    <tr>
                        <th>Trường hợp</th>
                        <th>Thời gian xuất hóa đơn</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Yêu cầu khi thanh toán</td>
                        <td>1 - 3 ngày làm việc sau khi nhận đủ thông tin</td>
                    </tr>
                    <tr>
                        <td>Yêu cầu bổ sung sau thanh toán</td>
                        <td>3 - 5 ngày làm việc</td>
                    </tr>
                    <tr>
                        <td>Hóa đơn điều chỉnh/thay thế</td>
                        <td>5 - 7 ngày làm việc</td>
                    </tr>
                </tbody>
            </table>

            <h2>5. Quy trình xuất hóa đơn</h2>
            <ol>
                <li><strong>Bước 1:</strong> Khách hàng gửi thông tin xuất hóa đơn qua email <strong>support@nemarkdigital.com</strong> với tiêu đề: <em>"Yêu cầu xuất HĐ VAT - [Mã hợp đồng]"</em></li>
                <li><strong>Bước 2:</strong> Bộ phận kế toán xác nhận thông tin trong vòng 1 ngày làm việc</li>
                <li><strong>Bước 3:</strong> Xuất hóa đơn điện tử trên hệ thống có mã CQT</li>
                <li><strong>Bước 4:</strong> Gửi hóa đơn điện tử qua email đã đăng ký</li>
            </ol>

            <h2>6. Thuế suất áp dụng</h2>
            <ul>
                <li><strong>Dịch vụ công nghệ thông tin:</strong> Thuế GTGT 8% (theo quy định hiện hành)</li>
                <li><strong>Tên miền:</strong> Thuế GTGT 10%</li>
                <li><strong>Hosting, VPS:</strong> Thuế GTGT 8%</li>
            </ul>
            <p className="text-sm text-slate-500 italic">
                * Thuế suất có thể thay đổi theo quy định của nhà nước. Nemark luôn áp dụng thuế suất đúng quy định tại thời điểm xuất hóa đơn.
            </p>

            <h2>7. Câu hỏi thường gặp</h2>

            <h3>Tôi có thể yêu cầu xuất hóa đơn sau khi thanh toán không?</h3>
            <p>
                Có, Quý khách có thể yêu cầu xuất hóa đơn trong vòng <strong>30 ngày</strong> kể từ ngày thanh toán.
                Sau 30 ngày, việc xuất hóa đơn có thể bị hạn chế theo quy định thuế.
            </p>

            <h3>Tôi có thể yêu cầu hóa đơn cho cá nhân không?</h3>
            <p>
                Có, Nemark xuất hóa đơn cho cả cá nhân và doanh nghiệp. Đối với cá nhân,
                chỉ cần cung cấp họ tên và số CMND/CCCD.
            </p>

            <h2>8. Liên hệ kế toán</h2>
            <ul>
                <li><strong>Email:</strong> support@nemarkdigital.com</li>
                <li><strong>Hotline:</strong> 0914 659 183</li>
                <li>Tiêu đề email: <strong>"YC xuất HĐ VAT - [Tên công ty]"</strong></li>
            </ul>
        </PolicyLayout>
    )
}
