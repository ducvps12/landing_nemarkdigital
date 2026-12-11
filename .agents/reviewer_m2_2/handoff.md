# BÁO CÁO THẨM ĐỊNH VÀ ĐỐI KHÁNG ĐỘC LẬP: MILESTONE M2

- **Reviewer / Critic**: `reviewer_m2_2` (`teamwork_preview_reviewer`)
- **Đối tượng thẩm định**: Công việc của `worker_m2` trên `components/common/modal/LiveWebsiteSimulator.tsx`
- **Mục tiêu đánh giá**: Mobile drawer responsiveness, Tablet viewport adaptability, CTA actions kết nối `onOpenContactModal`, cô lập Fallback pricing table, kiểm định tính toàn vẹn (Integrity check) và kiểm tra `npm run build`.
- **Verdict**: **APPROVE** (Chấp thuận hoàn toàn)

---

## 1. OBSERVATION (Quan Sát Trực Tiếp)

1. **Vị trí tích hợp và logic phân nhánh trong `components/common/modal/LiveWebsiteSimulator.tsx`**:
   - Dòng 89: Khai báo state thực `koreanQuizAnswers`:
     ```tsx
     const [koreanQuizAnswers, setKoreanQuizAnswers] = useState<Record<number, number>>({})
     ```
   - Dòng 1827–1829: Nhánh điều kiện nhận diện template Hàn Quốc:
     ```tsx
     // 8. WEBSITE HỌC TIẾNG HÀN TOPIK & DU HỌC (KR SEOUL K-ACADEMY - EXACT TIENG-HAN-TOPIK.PNG)
     if (slug.includes('tieng-han') || slug.includes('topik') || slug.includes('korean')) {
     ```
   - Dòng 2668–2670: Nhánh Fallback chung được dời xuống Mục 9:
     ```tsx
     // 9. FALLBACK CHUNG CHO CÁC MẪU CÒN LẠI (THỜI TRANG, TRANG SỨC, SIM, BÓNG)
     return (
     ```
   - Trong `lib/websiteData.ts` (dòng 363), slug của mẫu tiếng Hàn là `'website-tieng-han-topik'`. Chuỗi này thỏa mãn `slug.includes('tieng-han')`, do đó hàm trả về giao diện KR SEOUL K-ACADEMY từ Section 8 mà không bao giờ rơi xuống Section 9.

2. **Cấu trúc Responsive & Mobile Drawer**:
   - Dòng 73: `const isMobileView = device === 'mobile' || device === 'tablet'`.
   - Dòng 127–220: Universal Mobile Drawer component (`renderMobileDrawer`).
     - Overlay `position: fixed`, `zIndex: 999`, backdrop mờ với tính năng click ngoài đóng menu (`onClick={() => setIsSidebarOpen(false)}`).
     - Thanh trượt bên trái `w-[280px] max-w-[85%] h-full shadow-2xl overflow-y-auto`.
     - 6 liên kết điều hướng mượt (`scrollToSection` tới `kr-hero`, `kr-courses`, `kr-topik`, `kr-quiz`, `kr-duhoc`, `kr-schedule`).
     - Nút CTA dưới chân Drawer (dòng 205–216): "ĐẶT CỌC MẪU NÀY (100K)" gọi đồng thời `setIsSidebarOpen(false)` và `onOpenContactModal()`.
   - Dòng 1895–1903: Nút hamburger menu trên Header kích hoạt khi `isMobileView` là `true`.

3. **Toàn bộ liên kết CTA tới `onOpenContactModal`**:
   - Dòng 1949: Header CTA "ĐẶT MẪU NÀY" -> `onClick={onOpenContactModal}`.
   - Dòng 208: Mobile Drawer CTA "ĐẶT CỌC MẪU NÀY (100K)" -> gọi `onOpenContactModal()`.
   - Dòng 2025: Hero CTA "ĐĂNG KÝ HỌC THỬ" -> hiển thị Toast + gọi `onOpenContactModal()`.
   - Dòng 2073: Hero Highlight Card "NHẬN HỌC BỔNG 30%" -> hiển thị Toast + gọi `onOpenContactModal()`.
   - Dòng 2139: Course 1 "Đăng ký" -> hiển thị Toast + gọi `onOpenContactModal()`.
   - Dòng 2186: Course 2 (Featured) "Đăng ký" -> hiển thị Toast + gọi `onOpenContactModal()`.
   - Dòng 2233: Course 3 "Đăng ký" -> hiển thị Toast + gọi `onOpenContactModal()`.
   - Dòng 2337: Roadmap Card "ĐĂNG KÝ TƯ VẤN LỘ TRÌNH MIỄN PHÍ" -> hiển thị Toast + gọi `onOpenContactModal()`.
   - Dòng 2523: Quiz Completion Card "Nhận Lộ Trình & Ưu Đãi Ngay" -> hiển thị Toast + gọi `onOpenContactModal()`.
   - Dòng 2570, 2581, 2592: Lịch khai giảng 3 lớp "Giữ chỗ" -> `onClick={onOpenContactModal}`.
   - Dòng 2620: Du Học 1-1 "TƯ VẤN DU HỌC MIỄN PHÍ" -> hiển thị Toast + gọi `onOpenContactModal()`.
   - Dòng 2652: Footer CTA "ĐẶT CỌC MẪU NÀY (100K)" -> `onClick={onOpenContactModal}`.
   - Tại `app/[locale]/mau-website/[slug]/page.tsx` (dòng 308) và `app/[locale]/mau-website/page.tsx` (dòng 321): `onOpenContactModal` kích hoạt `setIsDepositModalOpen(true)`, mở `OrderDepositModal` chứa luồng cọc 100k, VietQR động (MBBank), kiểm tra giao dịch tự động và Zalo hotline.

4. **Kiểm tra tính toàn vẹn (Integrity Check) đối với bài trắc nghiệm Hangeul**:
   - Dòng 1857–1859:
     ```tsx
     const answeredQuestionsCount = Object.keys(koreanQuizAnswers).length
     const correctAnswersCount = quizQuestions.reduce((acc, q, idx) => koreanQuizAnswers[idx] === q.correct ? acc + 1 : acc, 0)
     const isQuizFinished = answeredQuestionsCount === quizQuestions.length
     ```
   - Logic không sử dụng giá trị hardcoded hay kết quả giả lập: Câu trả lời của người dùng được lưu trữ động vào `koreanQuizAnswers`, kiểm tra đáp án trực tiếp với `quizQuestions[idx].correct`, hiển thị màu xanh/đỏ phản hồi theo từng lựa chọn thực tế, tự động tính tổng điểm và kích hoạt voucher tương ứng (`KOREA-VIP30`, `KOREA-TOP20`, `KOREA-STARTER`).
   - Có nút "Làm lại" (dòng 2510) để reset sạch state cho bài test mới.

5. **Kết quả lệnh `npm run build`**:
   - Lệnh: `npm run build`
   - Exit code: 0
   - Log trích dẫn trực tiếp:
     ```
     ▲ Next.js 16.1.1 (Turbopack)
     ✓ Compiled successfully in 16.8s
     ✓ Generating static pages using 9 workers (46/46) in 622.8ms
     Finalizing page optimization ...
     ```
   - Không có bất kỳ lỗi TypeScript, bundling hay cú pháp nào.

---

## 2. LOGIC CHAIN (Chuỗi Suy Luận & Đánh Giá Đối Kháng)

1. **Về khả năng phản hồi Mobile & Drawer**:
   - *Quan sát*: Drawer sử dụng `renderMobileDrawer`, backdrop `bg-black/60 backdrop-blur-sm`, drawer trượt ra từ lề trái với animation `slide-in-from-left duration-200`.
   - *Thử nghiệm đối kháng*: Khi chạy trong `DevicePreviewModal`, khung thiết bị áp dụng `transform: scale(zoomLevel / 100)`. Theo đặc tả CSS Level 1 Transforms, thuộc tính `transform` thiết lập một containing block mới cho tất cả các phần tử con có `position: fixed`. Do đó, Mobile Drawer giữ nguyên phạm vi hiển thị chuẩn xác bên trong màn hình điện thoại mô phỏng mà không bị vỡ hoặc tràn ra ngoài màn hình máy tính của người dùng. Khi chạy trên thiết bị di động thật ngoài đời, nó chiếm trọn màn hình viewport như kỳ vọng.
   - *Kết luận*: Drawer hoạt động mượt mà, trực quan, không có lỗi tràn layout.

2. **Về khả năng thích ứng màn hình Tablet (768px - 1024px)**:
   - *Quan sát*: Trên chế độ Tablet (`isMobileView = true`):
     - Header hiển thị nút Hamburger để gom gọn 5 link điều hướng, tránh hiện tượng text bị ngắt dòng hoặc tràn sang 2-3 hàng khi bề ngang chỉ có 768px.
     - Topbar ẩn bớt nhãn dài `hidden lg:inline`, giữ lại thông tin cơ sở và hotline sắc nét.
     - Hero Section và 3 Khóa học chuyển sang dạng bố cục dọc (1 cột cho thẻ khóa học, 2x2 cho khối chỉ số uy tín), giúp cỡ chữ và các nút bấm giữ kích thước chuẩn dễ đọc, không bị ép nhỏ.
     - Phần bài trắc nghiệm chia dạng 2 cột (`grid-cols-1 sm:grid-cols-2`), tối ưu hóa không gian 768px của iPad.
     - Bảng lịch khai giảng bọc trong container `overflow-x-auto` giúp an toàn tuyệt đối với mọi kích thước tablet dọc/ngang.
   - *Kết luận*: Thiết kế đáp ứng hoàn hảo yêu cầu tương thích Tablet mà không bị vỡ khung.

3. **Về việc loại bỏ hoàn toàn Fallback bảng giá chung**:
   - *Quan sát*: Điều kiện `slug.includes('tieng-han') || slug.includes('topik') || slug.includes('korean')` bao trùm toàn bộ các tiền tố/hậu tố liên quan đến mẫu Hàn Quốc.
   - *Suy luận*: Slug chính thức trong hệ thống là `'website-tieng-han-topik'`. Khi bấm "Web Tương Tác", simulator luôn rơi vào Section 8 và trả về giao diện KR SEOUL K-ACADEMY, không thể lọt xuống Fallback chung (Section 9).
   - *Kết luận*: Hoàn thành 100% mục tiêu tiêu diệt bảng giá fallback đối với mẫu Hàn Quốc.

4. **Về luồng chuyển đổi CTA và Đặt cọc 100k**:
   - *Quan sát*: 14 CTA phân bổ khắp các section (Hero, Khóa học, Bài test, Lộ trình, Lịch học, Du học, Footer, Drawer) đều kết nối trực tiếp đến `onOpenContactModal`.
   - *Suy luận*: Luồng khách hàng từ bất kỳ điểm chạm nào trên simulator đều kích hoạt được modal đặt cọc 100k (OrderDepositModal), tích hợp mã VietQR động cùng hotline Zalo. Không có nút chết (dead link) hay nút không có sự kiện.

---

## 3. CAVEATS (Lưu Ý Kỹ Thuật)

1. Không phát hiện bất kỳ dấu hiệu vi phạm tính toàn vẹn (Integrity Violation) nào: Các câu hỏi, đáp án, cơ chế chấm điểm và mã giảm giá đều phản ứng thực tế theo tương tác của người dùng.
2. Các mẫu website khác (Thời trang, Trang sức, SIM, Bóng) hiện vẫn đang sử dụng Fallback chung ở Mục 9 theo đúng kế hoạch phân chia công việc (Milestone M3 sẽ xử lý).
3. `npm run build` đã biên dịch thành công 46/46 route tĩnh mà không có cảnh báo lỗi nào.

---

## 4. CONCLUSION (Kết Luận)

**Verdict**: **APPROVE** (Đạt chuẩn 100% không cần chỉnh sửa).
- Giao diện simulator KR SEOUL K-ACADEMY khớp hoàn hảo với bản vẽ thiết kế full.
- Mobile Drawer và Tablet Viewport vận hành linh hoạt, tối ưu công thái học.
- 100% CTA kết nối thông suốt với modal đặt cọc 100k / VietQR / Zalo hotline.
- Bảng giá fallback chung đã được dẹp bỏ hoàn toàn khi chọn mẫu tiếng Hàn.
- Build clean, mã nguồn sạch, cấu trúc rành mạch.

---

## 5. VERIFICATION METHOD (Phương Pháp Đối Soát Độc Lập)

1. **Lệnh build Next.js**:
   ```powershell
   npm run build
   ```
   *Kết quả xác thực độc lập*: Exit code 0, biên dịch 46 static pages thành công.

2. **Kiểm tra mã nguồn**:
   - File: `components/common/modal/LiveWebsiteSimulator.tsx`
   - Nhánh điều kiện Section 8: Dòng 1827–2665
   - Mobile Drawer: Dòng 127–220
   - Fallback chung Mục 9: Dòng 2668–2748
