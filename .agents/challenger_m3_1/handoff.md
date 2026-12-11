# BÁO CÁO THẨM ĐỊNH & THÁCH THỨC ĐỘC LẬP: MILESTONE M3 (INDUSTRY FALLBACKS INTERACTIVE UPGRADE)

- **Agent**: `challenger_m3_1` (teamwork_preview_challenger / EMPIRICAL CHALLENGER)
- **Roles**: critic, specialist
- **Mã định danh nhiệm vụ**: `549ea0e0-7487-4431-80e8-4561daa46896`
- **Thời gian thẩm định**: 2026-09-07T02:08:00Z
- **Phán quyết cuối cùng (Verdict)**: **APPROVE** (ĐẠT 100% MỤC TIÊU XÁC MINH, 105/105 TEST ASSERTIONS ĐẬU HOÀN TOÀN)

---

## 1. OBSERVATION (Quan Sát Trực Tiếp Từ Mã Nguồn & Môi Trường Thực Thi)

### 1.1 Khảo Sát Toàn Vẹn Biên Dịch Độc Lập
- **Lệnh thực thi**: `npm run build`
- **Kết quả thực tế**:
  ```
  > landing_page@0.1.0 build
  > next build

  ▲ Next.js 16.1.1 (Turbopack)
  - Environments: .env
  ✓ Compiled successfully in 14.0s
  ✓ Generating static pages using 9 workers (46/46) in 453.4ms
  Finalizing page optimization ...
  Exit code: 0
  ```
- **Xác nhận**: 46/46 static pages được biên dịch thành công, không có bất kỳ lỗi cú pháp JSX, TypeScript hay Turbopack nào trong `components/common/modal/LiveWebsiteSimulator.tsx`.

### 1.2 Khảo Sát File Mục Tiêu `components/common/modal/LiveWebsiteSimulator.tsx` (5408 dòng)
- **State hooks chuyên biệt cho 4 mẫu M3** (Dòng 112–140):
  - Fashion: `fashionTab`, `fashionHeight`, `fashionWeight`, `selectedFashionSize`.
  - Jewelry: `jewelryTab`, `jewelryCarat`, `jewelryClarity`, `jewelryColor`, `isGiaVerifying`, `giaVerified`.
  - SIM VIP: `simSearch`, `simCarrier`, `simPrefix`, `simType`, `simInstallmentMonths`, `simPrepayPercent`, `selectedSimPrice`, `selectedSimNumber`.
  - Sports Balls: `ballTab`, `ballPressure`, `selectedBallCategory`, `isTestingBounce`, `bounceResult`.
- **4 Template tương tác ngành hàng được tích hợp đúng vị trí**:
  - **Mục 9 (Dòng 2718–3304)**: `slug.includes('thoi-trang') || slug.includes('fashion')` -> Mẫu thời trang nữ cao cấp `MAISON DE ROSE` với BST Xuân Hè 2026, bộ lọc danh mục và bộ tính size Smart Size & Silhouette Advisor.
  - **Mục 10 (Dòng 3305–3989)**: `slug.includes('trang-suc') || slug.includes('jewelry')` -> Mẫu trang sức kim cương `AURUM HAUTE JOAILLERIE` với phòng thẩm định GIA 4Cs Valuation Lab & Laser Inscription.
  - **Mục 11 (Dòng 3990–4664)**: `slug.includes('sim')` -> Mẫu SIM số đẹp đẳng cấp doanh nhân `NEMARK SIM VIP` với công cụ tìm kiếm Central Live Search, lọc đa tiêu chí, tính phong thủy và dự toán trả góp 0%.
  - **Mục 12 (Dòng 4665–5325)**: `slug.includes('bong') || slug.includes('the-thao') || slug.includes('sport')` -> Mẫu dụng cụ bóng thể thao `MOLTEN SPORT VN` với buồng đo áp suất và mô phỏng độ nảy bóng thi đấu.
  - **Mục 13 (Dòng 5326–5407)**: Fallback bảng giá chung 3 gói dịch vụ được giữ nguyên ở cuối cùng làm lưới an toàn dự phòng tuyệt đối cho các slug tùy chỉnh khác.

### 1.3 Tổng Hợp Kết Quả Thực Thi Test Suites Của Challenger
Challenger đã tự động hóa và chạy 3 bộ test độc lập:
1. **Bộ test giải thuật & toán học thuần túy (`scripts/test_m3_computational_engines.mjs`)**:
   - **40 / 40 assertions PASSED (0 FAILED)**
2. **Bộ test E2E tương tác trình duyệt Puppeteer (`scripts/test_m3_puppeteer_e2e.mjs`)**:
   - **49 / 49 assertions PASSED (0 FAILED, 0 ERRORS)**
3. **Bộ test giao diện Responsive & Mobile Drawer (`scripts/test_m3_mobile_viewports.mjs`)**:
   - **16 / 16 assertions PASSED (0 FAILED, 0px overflow)**
- **Tổng cộng**: **105 / 105 assertions PASSED (100% hoàn thành xuất sắc)**.

---

## 2. LOGIC CHAIN (Chuỗi Suy Luận & Thẩm Định Chi Tiết 4 Template)

### 2.1 Template 1: Thời Trang Nữ Cao Cấp — MAISON DE ROSE (`website-thoi-trang-nu`)
- **Hiển thị thương hiệu & loại bỏ fallback**:
  - Khi mở modal và chuyển "Web Tương Tác", giao diện hiển thị chuẩn xác thương hiệu `MAISON DE ROSE`, thanh thông báo BST Xuân Hè 2026, 4 sản phẩm best-seller.
  - Hoàn toàn không còn xuất hiện fallback 3 gói giá chung ("Gói Tiêu Chuẩn 3.900.000 đ").
- **Bộ lọc danh mục**:
  - Bấm tab "Đầm Dạ Hội": Số lượng card hiển thị lọc chính xác còn 2 sản phẩm (`Đầm Maxi Hoa Nhí`, `Chân Váy Xếp Ly Dáng Dài`).
  - Bấm tab "Công Sở VIP": Lọc chính xác 2 sản phẩm (`Áo Khoác Blazer Dạ Tweed`, `Áo Sơ Mi Lụa Satin`).
  - Bấm "Tất Cả": Trả về đủ 4 sản phẩm.
- **Giải thuật tính Size & Thử nghiệm Sliders**:
  - Khảo sát biến thiên chiều cao (150–175 cm) và cân nặng (42–68 kg):
    - Khi đặt `h=152 cm, w=44 kg`: Hiển thị chuẩn xác `SIZE S (152cm / 44kg)` kèm tag "Phù hợp người mảnh mai".
    - Khi đặt `h=162 cm, w=50 kg`: Hiển thị chuẩn xác `SIZE M (162cm / 50kg)` kèm tag "Phom chuẩn Á Đông".
    - Khi đặt `h=168 cm, w=60 kg`: Hiển thị chuẩn xác `SIZE L (168cm / 60kg)` kèm tag "Thoải mái & Thanh lịch".
    - Khi đặt `h=173 cm, w=66 kg`: Hiển thị chuẩn xác `SIZE XL (173cm / 66kg)` kèm tag "Phom dáng che khuyết điểm".
  - Nút "CHỌN SIZE NÀY ĐỂ MUA SẮM" kích hoạt callback `onOpenContactModal()` và phát thông báo toast xác nhận thành công.

### 2.2 Template 2: Trang Sức Kim Cương — AURUM HAUTE JOAILLERIE (`website-trang-suc-cao-cap`)
- **Hiển thị thương hiệu & loại bỏ fallback**:
  - Hiển thị logo A monogram mạ vàng và thương hiệu `AURUM Haute Joaillerie`, Topbar bảo hiểm 100%, 4 tuyệt tác kim cương Royal Heritage.
  - Fallback 3 gói giá chung biến mất hoàn toàn.
- **Phòng thẩm định GIA 4Cs & Công thức định giá**:
  - Giá trị ước tính tuân thủ nghiêm ngặt công thức `Math.round((base * cM * clM) / 100000) * 100000`:
    - Mặc định (1.0 CT, VVS1, Nước D): `95.000.000 * 1.15 * 1.20 = 131.100.000 đ` kèm mã `GIA #248910468`.
    - Mức đáy (0.5 CT, SI1, Nước F): `35.000.000 * 1.00 * 1.00 = 35.000.000 đ`.
    - Mức đỉnh (2.0 CT, VVS1, Nước D): `380.000.000 * 1.15 * 1.20 = 524.400.000 đ`.
  - Mã GIA tự động cập nhật linh hoạt theo các thông số 4Cs được chọn.
- **Mô phỏng khắc laser vi mô cạnh kim cương**:
  - Bấm nút "Xác Thực Mã Khắc Laser Cạnh Kim Cương":
    - Trạng thái loading xuất hiện ngay lập tức với spinner xoay tròn và nhãn "ĐANG QUÉT MÃ KHẮC LASER VI MÔ...".
    - Sau 900ms, animation hoàn tất và xuất hiện xác nhận "Xác thực khớp 100% cơ sở dữ liệu GIA toàn cầu" (màu ngọc lục bảo).
    - Khi người dùng thay đổi carat hoặc màu sắc, cờ xác thực tự động reset về chưa kiểm định, buộc phải quét lại nếu đổi viên kim cương.

### 2.3 Template 3: SIM Số Đẹp Doanh Nhân — NEMARK SIM VIP (`website-sim-so-dep`)
- **Hiển thị thương hiệu & loại bỏ fallback**:
  - Mở ra giao diện đen - vàng hoàng gia `NEMARK SIM VIP`, concierge hotline, 8 sim số quý hiếm kèm điểm sum phong thủy và mệnh tương sinh.
  - Fallback dịch vụ chung không xuất hiện.
- **Công cụ tìm kiếm Central Live Search & Regex**:
  - Gõ "8888": Lọc đúng 1 sim duy nhất `0988.888.888` (Bát Quý 8).
  - Gõ "6868": Lọc đúng 2 sim `0968.68.68.68` và `0903.68.68.68`.
  - Bộ lọc nhà mạng (Carrier):
    - Viettel: Trả về chính xác 4 sim Viettel.
    - Vinaphone: Trả về chính xác 2 sim Vinaphone.
    - Mobifone: Trả về chính xác 2 sim Mobifone.
  - Bộ lọc đầu số cổ (Prefix): Chọn "098" trả về đúng 2 số cổ Viettel.
- **Bảng dự toán trả góp 0% lãi suất**:
  - Khi bấm nút "Tính Trả Góp" trên card sim `0968.68.68.68` (680.000.000 đ):
    - Dữ liệu số sim và giá niêm yết được truyền trơn tru sang form dự toán.
    - Chọn trả trước 20% và vay 24 tháng:
      - Tiền trả trước (20%): `136.000.000 đ`.
      - Khoản vay trả góp: `544.000.000 đ`.
      - Mỗi tháng góp: `544.000.000 / 24 = 22.666.667 đ`.
    - Toàn bộ kết quả hiển thị trên giao diện khớp từng đồng xu với phép tính toán học.

### 2.4 Template 4: Bóng Thể Thao Cao Cấp — MOLTEN SPORT VN (`website-ban-bong-the-thao`)
- **Hiển thị thương hiệu & loại bỏ fallback**:
  - Giao diện chuẩn thể thao quốc tế xanh - trắng mang nhãn hiệu `MOLTEN SPORT VN`, 6 sản phẩm bóng thi đấu đạt chuẩn AFC / FIBA / FIVB.
  - Fallback chung không xuất hiện.
- **Buồng mô phỏng áp suất & Độ nảy Rebound Sensor**:
  - Bóng đá số 5 (Football):
    - Áp suất chuẩn 0.80 Bar: Độ nảy `140 cm`, đánh giá `✅ ĐẠT TIÊU CHUẨN FIFA QUALITY PRO`.
    - Kéo slider về 0.50 Bar: Độ nảy `88 cm`, đánh giá `⚠️ ÁP SUẤT QUÁ MỀM`.
    - Kéo slider lên 1.10 Bar: Độ nảy `193 cm`, đánh giá `⚠️ ÁP SUẤT QUÁ CĂNG`.
  - Chuyển sang Bóng rổ số 7 (Basketball): Áp suất tự chuyển về 0.62 Bar, độ nảy `127 cm`, đánh giá `✅ ĐẠT TIÊU CHUẨN FIBA APPROVED`.
  - Chuyển sang Bóng chuyền số 5 (Volleyball): Áp suất tự chuyển về 0.32 Bar, độ nảy `67 cm`, đánh giá chuẩn FIVB.
  - Bấm nút "Thử Độ Nảy & Áp Suất":
    - Nút chuyển sang "Đang Đo Độ Nảy...", kích hoạt animation `animate-bounce` trên quả bóng đồ họa trong buồng thử nghiệm.
    - Sau 800ms, animation kết thúc mượt mà và trả kết quả đo đạc chính xác.
- **Bộ lọc danh mục sản phẩm**:
  - Lọc "Bóng Đá": Hiển thị đúng 2 quả bóng đá (`Molten Vantaggio 5000`, `Molten F5V4800`).
  - Lọc "Bóng Rổ": Hiển thị đúng 2 quả bóng rổ (`Molten BG4500`, `Molten B7G3800`).
  - Lọc "Bóng Chuyền": Hiển thị đúng 2 quả bóng chuyền (`Mikasa V200W`, `Molten V5M5000`).

### 2.5 Kiểm Tra Chế Độ Mobile & Drawer Trên Cả 4 Mẫu
- Trên viewport di động 390x844:
  - Tất cả 4 mẫu đều có độ lệch tràn ngang bằng `0px` (`scrollWidth - clientWidth = 0`), không gây vỡ layout hay thanh cuộn ngang khó chịu.
  - Header hiển thị nút menu hamburger nhạy bén.
  - Bấm mở Drawer: Mở thanh điều hướng riêng theo theme màu của từng thương hiệu (Hồng phấn cho Fashion, Vàng đen cho Jewelry và SIM, Xanh cho Sports).
  - Nút "ĐẶT CỌC MẪU NÀY (100K)" và hotline được tích hợp đầy đủ trong drawer.
  - Đóng drawer bằng click vào nền mờ (Backdrop) hoạt động mượt mà 100%.

---

## 3. CAVEATS (Lưu Ý Kỹ Thuật & Giới Hạn)
- **Tương tác trong iframe modal**: Do `DevicePreviewModal` sử dụng các nút chuyển đổi thiết bị PC, Tablet, Mobile bằng cách điều chỉnh chiều rộng container của modal, các thuộc tính CSS media query truyền thống phụ thuộc vào window desktop thực tế. Việc sử dụng state `isMobileView` trong `LiveWebsiteSimulator` là giải pháp kiến trúc tối ưu, đảm bảo giao diện luôn hiển thị chính xác theo khung nhìn người dùng chọn.
- **Lưới an toàn**: Section 13 vẫn được bảo tồn nguyên vẹn làm fallback cho bất kỳ danh mục tương lai nào chưa có giao diện tùy biến.

---

## 4. CONCLUSION (Kết Luận & Phán Quyết)

**PHÁN QUYẾT CUỐI CÙNG: APPROVE**

1. **Đáp ứng 100% mục tiêu của Milestone M3**: Cả 4 giao diện ngành hàng còn lại (Thời trang nữ, Trang sức cao cấp, SIM số VIP, Bóng thể thao) đã được nâng cấp hoàn toàn từ bảng giá dịch vụ chung thành các website tương tác chuyên biệt, giàu tính năng và trải nghiệm thương hiệu độc bản.
2. **Khả năng tương tác thực chất**: Mọi thanh trượt, bộ lọc regex, thuật toán tính giá kim cương GIA, công cụ tính trả góp 0% và buồng đo áp suất bóng đều có logic tính toán và quản lý state React chính xác, không phải mockup tĩnh.
3. **Chất lượng build**: Lệnh `npm run build` hoàn thành với exit code 0, 46/46 static pages sẵn sàng cho production.
4. **Bảo toàn tính năng hiện có**: Không làm ảnh hưởng đến KR SEOUL K-ACADEMY (M2) hay Carousel dự án (M1).

Milestone M3 đã vượt qua toàn bộ các thử thách kiểm tra nghiêm ngặt và đủ điều kiện để phê duyệt hoàn thành.

---

## 5. VERIFICATION METHOD (Phương Pháp Tái Hiện Độc Lập)

Bất kỳ chuyên viên hay hệ thống kiểm thử nào cũng có thể độc lập tái hiện toàn bộ kết quả trên thông qua các bước sau:

1. **Kiểm tra biên dịch dự án**:
   ```powershell
   npm run build
   ```
   *Kết quả kỳ vọng*: Exit code 0, tạo thành công 46/46 pages.

2. **Chạy bộ test stress giải thuật tính toán thuần túy (40 assertions)**:
   ```powershell
   node scripts/test_m3_computational_engines.mjs
   ```
   *Kết quả kỳ vọng*: `TOTAL ASSERTIONS: 40 | PASSED: 40 | FAILED: 0`, exit code 0.

3. **Chạy bộ test tự động E2E Puppeteer cho cả 4 template (49 assertions)**:
   ```powershell
   node scripts/test_m3_puppeteer_e2e.mjs
   ```
   *Kết quả kỳ vọng*: `PUPPETEER TEST SUMMARY: PASSED: 49 | FAILED: 0 | ERRORS: 0`, exit code 0.

4. **Chạy bộ test kiểm tra Mobile Viewport & Drawer cho cả 4 template (16 assertions)**:
   ```powershell
   node scripts/test_m3_mobile_viewports.mjs
   ```
   *Kết quả kỳ vọng*: `MOBILE VERIFICATION SUMMARY: PASSED: 16 | FAILED: 0`, exit code 0.
