# Original User Request

## 2026-09-06T17:57:16Z

# Teamwork Project Prompt — Draft

Khắc phục triệt để lỗi ảnh bị mờ ở mục "1000+ Dự án tiêu biểu" trên trang chủ và đồng bộ giao diện "Web Tương Tác" khớp 100% với "Bản Vẽ Full" cho mẫu Website Tiếng Hàn TOPIK (KR SEOUL K-ACADEMY) cùng các mẫu website tiêu biểu khác trong dự án Nemark Digital.

Working directory: c:\Users\Administrator\Desktop\landing_page
Integrity mode: development

## Requirements

### R1. Sửa lỗi mờ ảnh và giật lag ở Carousel "1000+ Dự án tiêu biểu" (Project.tsx)
Loại bỏ hoàn toàn hiện tượng mờ do GPU rasterization của CSS 3D transform (`perspective`, `backface-visibility`, `translate3d`, `will-change`), tối ưu hóa hiển thị ảnh (`image-rendering`, crisp edges) và cấu hình Swiper coverflow để ảnh mẫu hiển thị sắc nét chuẩn HD/Retina trên cả Desktop lẫn Mobile.

### R2. Xây dựng giao diện "Web Tương Tác" cho Website Học Tiếng Hàn TOPIK (LiveWebsiteSimulator.tsx)
Thay thế màn hình fallback hiển thị bảng giá chung ("Gói Tiêu Chuẩn 3.900.000 đ") bằng một giao diện web tương tác hoàn chỉnh mang thương hiệu KR SEOUL K-ACADEMY đúng theo thiết kế của "Bản Vẽ Full" (Bao gồm: Topbar hotline/chi nhánh, Menu tiếng Hàn, Hero K-Wave, Khóa học SNU tiêu biểu, Luyện thi TOPIK cấp tốc, Trắc nghiệm trình độ Hangeul tương tác, Drawer trên mobile).

### R3. Nâng cấp các mẫu còn lại đang bị rơi vào Fallback bảng giá chung
Cập nhật giao diện tương tác cho các mẫu còn lại (Thời trang nữ, Trang sức cao cấp, Sim số đẹp, Bóng thể thao) để khi bấm "Web Tương Tác" khách hàng nhìn thấy đúng giao diện website thật theo ngành hàng của họ thay vì bảng báo giá dịch vụ chung.

## Acceptance Criteria

### Carousel & Chất Lượng Ảnh
- [ ] Ảnh các dự án trong mục "1000+ Dự án tiêu biểu" hiển thị sắc nét, chữ và icon trên ảnh không bị mờ nhòe do 3D transform.
- [ ] Hiệu ứng hover cuộn trang mượt mà, không bị giật lag trên Chrome/Edge.

### Đồng Bộ "Web Tương Tác" & "Bản Vẽ Full" (Tiếng Hàn TOPIK)
- [ ] Khi chọn mẫu "Website Học Tiếng Hàn TOPIK & Du Học" và bấm "Web Tương Tác", màn hình hiển thị đúng giao diện KR SEOUL K-ACADEMY (tương đồng với Bản Vẽ Full), không còn hiện 3 gói dịch vụ chung.
- [ ] Các tính năng tương tác (chọn khóa học, test trình độ sơ cấp, menu mobile) hoạt động mượt mà trên cả 3 chế độ PC, Tablet, Mobile.

### Build & Tính Toàn Vẹn Hệ Thống
- [ ] Lệnh `npm run build` chạy thành công không có lỗi TypeScript hoặc linting.
- [ ] Không làm ảnh hưởng đến các modal đặt cọc 100k, VietQR, Zalo hotline hay các simulator khác đã hoạt động tốt.
