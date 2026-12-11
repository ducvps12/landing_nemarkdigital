# TÀI LIỆU HƯỚNG DẪN CÀI ĐẶT & BÀN GIAO HỆ THỐNG
# NEMARK DIGITAL - NỀN TẢNG LANDING PAGE & ADMIN CRM HIỆN ĐẠI

---

## 1. GIỚI THIỆU & THÔNG TIN DỰ ÁN

Đây là bộ mã nguồn hoàn chỉnh của hệ thống **Nemark Digital** — Nền tảng Landing Page giới thiệu dịch vụ thiết kế website, đào tạo công nghệ, tích hợp sẵn kho giao diện mẫu kèm hệ quản trị **Admin CRM** toàn diện.

- **Frontend**: Next.js 16 (App Router), React 19, Tailwind CSS v4, Lucide Icons, AOS Animations, Swiper.
- **Backend / API**: Next.js Server Route Handlers, Node.js.
- **Cơ sở dữ liệu**: MySQL / MariaDB (kết nối qua `mysql2/promise`).
- **Xác thực & Bảo mật**: `iron-session` (cookie mã hóa), `bcryptjs` băm mật khẩu, Rate Limiting chống spam/brute-force.
- **Tích hợp thanh toán**: VietQR Ngân hàng Việt Nam (MBBank tự động quét biến động số dư), USDT Binance TRC20, PayPal.
- **Thông báo tự động**: Tích hợp Telegram Bot gửi thông báo đơn hàng / liên hệ tức thì về điện thoại admin.

---

## 2. CẤU TRÚC BỘ MÃ NGUỒN BÀN GIAO

```text
📦 Goi_Ban_Giao_Nemark/
├── 📁 app/                    # Next.js App Router (Trang chủ, Dịch vụ, Mẫu web, Admin)
│   ├── 📁 admin/              # Giao diện quản trị Admin Panel & CRM
│   ├── 📁 api/                # API Endpoints (Admin CRUD, Public Portfolio, Thanh toán)
│   └── 📁 [locale]/           # Hệ thống đa ngôn ngữ & các trang dịch vụ
├── 📁 components/             # Các UI Components tái sử dụng (Header, Footer, Modals...)
├── 📁 lib/                    # Logic kết nối Database MySQL, Auth Session, Helpers
│   ├── 📁 db/                 # Quản lý truy vấn bảng (WebsiteCategories, WebsiteTemplates...)
│   └── 📁 mysql/              # Pool kết nối MySQL
├── 📁 public/                 # Tài nguyên tĩnh (ảnh mockup, dự án, icons, logo)
├── 📁 database/               # File CSDL sạch đã loại bỏ dữ liệu khách hàng
│   └── 📄 database_clean.sql  # SQL Schema & Seed Data chuẩn
├── 📁 screenshots/            # Bộ ảnh chụp giao diện HD phục vụ quảng bá & đăng bán
├── 📄 .env.example            # Mẫu cấu hình môi trường chuẩn
├── 📄 HUONG_DAN_CAI_DAT_VA_BAN_GIAO.md  # Tài liệu kỹ thuật bàn giao (File này)
├── 📄 HUONG_DAN_DANG_BAN_SAN_PHAM.md    # Hướng dẫn & văn bản mẫu đăng bài bán source
├── 📄 package.json            # Khai báo thư viện & scripts
├── 📄 next.config.mjs         # Cấu hình Next.js
└── 📄 tsconfig.json           # Cấu hình TypeScript
```

---

## 3. THÔNG TIN ĐĂNG NHẬP ADMIN MẶC ĐỊNH

Khi import file CSDL sạch đính kèm (`database/database_clean.sql`), tài khoản quản trị mặc định là:

- **Đường dẫn đăng nhập**: `http://ten-mien-cua-ban/admin/login`
- **Tên đăng nhập (Username)**: `admin`
- **Mật khẩu (Password)**: `admin123`

> ⚠️ **LƯU Ý BẢO MẬT**: Sau khi bàn giao hoặc triển khai thực tế cho khách hàng, hãy đăng nhập và đổi lại mật khẩu quản trị để đảm bảo an toàn tuyệt đối.

---

## 4. QUY TRÌNH CÀI ĐẶT TỪ A ĐẾN Z

### Bước 1: Chuẩn bị môi trường máy chủ
- **Node.js**: Phiên bản 20.x, 22.x hoặc 24.x (Khuyên dùng LTS Node.js 20 hoặc 22).
- **MySQL Server**: Phiên bản 8.0+ hoặc MariaDB 10.5+.
- **Quản lý gói**: `npm`, `pnpm` hoặc `yarn`.

### Bước 2: Tạo Cơ sở dữ liệu & Import
1. Mở công cụ quản trị MySQL (phpMyAdmin, Navicat, HeidiSQL, MySQL Workbench hoặc CLI).
2. Tạo cơ sở dữ liệu mới (ví dụ đặt tên: `landingnemark`, bảng mã `utf8mb4_unicode_ci`):
   ```sql
   CREATE DATABASE landingnemark CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```
3. Import file `database/database_clean.sql` vào cơ sở dữ liệu vừa tạo.
   *File này đã khởi tạo sẵn toàn bộ cấu trúc bảng, 7 danh mục ngành nghề, 12 mẫu website showcase và tài khoản admin mặc định, đồng thời toàn bộ dữ liệu nhạy cảm của khách hàng cũ đã được làm sạch 100%.*

### Bước 3: Cấu hình file `.env`
1. Đổi tên hoặc sao chép file `.env.example` thành `.env`:
   ```bash
   cp .env.example .env
   ```
2. Mở file `.env` và cập nhật thông số kết nối MySQL của bạn:
   ```env
   MYSQL_HOST=localhost
   MYSQL_USER=root
   MYSQL_PASSWORD=mat_khau_mysql_cua_ban
   MYSQL_DATABASE=landingnemark

   # Chuỗi ký tự bí mật mã hóa phiên đăng nhập (tùy chỉnh chuỗi ngẫu nhiên bất kỳ)
   SESSION_SECRET=0vWiDwXUOHbhmfHlmau3h+LHbYgPZxIN7wzZWbOwMqg=

   # Thông báo Telegram (tùy chọn - nếu muốn nhận thông báo khi có khách đặt web)
   TELEGRAM_BOT_TOKEN=token_bot_telegram_cua_ban
   ADMIN_TELEGRAM_ID=chat_id_cua_ban
   ```

### Bước 4: Cài đặt thư viện dependencies
Chạy lệnh trong thư mục dự án:
```bash
npm install
# Hoặc nếu dùng pnpm:
pnpm install
```

### Bước 5: Chạy dự án

#### Chế độ phát triển (Development):
```bash
npm run dev
```
Truy cập: `http://localhost:3020`

#### Chế độ sản xuất (Production Deployment):
1. **Biên dịch mã nguồn**:
   ```bash
   npm run build
   ```
2. **Khởi chạy ứng dụng**:
   ```bash
   npm run start
   ```

---

## 5. HƯỚNG DẪN DEPLOY LÊN MÁY CHỦ VPS

### Phương án A: Triển khai trên VPS Linux (Ubuntu / Debian) với PM2 & Nginx
1. Cài đặt PM2 toàn cục:
   ```bash
   npm install -g pm2
   ```
2. Khởi chạy dự án dưới dạng service nền:
   ```bash
   pm2 start npm --name "landing-nemark" -- start
   pm2 save
   pm2 startup
   ```
3. Cấu hình Reverse Proxy Nginx trỏ tên miền về cổng 3020:
   ```nginx
   server {
       server_name yourdomain.com www.yourdomain.com;

       location / {
           proxy_pass http://127.0.0.1:3020;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```
4. Cài đặt SSL miễn phí qua Certbot:
   ```bash
   sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
   ```

### Phương án B: Triển khai trên VPS Windows Server
1. Chạy thông qua Windows Scheduled Task hoặc công cụ NSSM (Non-Sucking Service Manager) để biến lệnh `npm start` thành Windows Service tự chạy khi khởi động máy.
2. Dùng Apache / IIS / Caddy làm Reverse Proxy chuyển tiếp yêu cầu từ cổng 80/443 sang cổng 3020 nội bộ.

---

## 6. HƯỚNG DẪN SỬ DỤNG ADMIN CRM

1. Truy cập đường dẫn: `/admin/login`.
2. Đăng nhập với tài khoản: `admin` / `admin123`.
3. Menu bên trái chọn **"Mẫu Web & Dự án tiêu biểu"** (`/admin/portfolio`):
   - **Tab Mẫu Website**:
     - Bật/tắt công tắc *"Hiện Trang Chủ"* để đưa mẫu web hiển thị trực tiếp lên Carousel *"1000+ Dự án tiêu biểu"* ngoài trang chủ hoặc ẩn đi.
     - Bật/tắt công tắc *"Hoạt Động"* để kích hoạt hoặc tạm dừng hiển thị toàn hệ thống.
     - Nhấn *"Thêm Mẫu Website Mới"* để tải thêm dự án mới cho agency của bạn.
   - **Tab Danh mục Ngành nghề**:
     - Bật/tắt công tắc *"Hiện Thanh Lọc Trang Chủ"* để thêm/bớt các nút tab lọc ngành ngoài trang chủ.
     - Nhấn *"Thêm Danh Mục Mới"* để mở rộng các ngành nghề kinh doanh khác.
4. Menu **"Khách hàng & Tư vấn"** (`/admin/contacts`): Xem các yêu cầu báo giá và đặt cọc làm website của khách hàng gửi từ các biểu mẫu trên trang chủ.
