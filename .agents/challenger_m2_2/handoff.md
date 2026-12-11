# BÁO CÁO THẨM ĐỊNH & PHẢN BIỆN THỰC NGHIỆM: MILESTONE M2 (KR SEOUL K-ACADEMY SIMULATOR)

- **Challenger**: `challenger_m2_2` (teamwork_preview_challenger)
- **Role**: Critic & Specialist (Empirical Challenger)
- **Thư mục làm việc**: `c:\Users\Administrator\Desktop\landing_page\.agents\challenger_m2_2`
- **File đối tượng thẩm định**: `components/common/modal/LiveWebsiteSimulator.tsx`
- **Tài liệu tham chiếu**: `ORIGINAL_REQUEST.md`, `PROJECT.md`, `worker_m2/handoff.md`
- **Thời gian hoàn thành**: 2026-09-07T01:28:00Z
- **Kết luận thẩm định (Verdict)**: **REJECT** (Yêu cầu khắc phục lỗi vỡ layout và tràn ngang trên Mobile Simulator trước khi chốt Milestone M2)

---

## 1. OBSERVATION (Quan Sát Trực Tiếp Từ Hệ Thống)

### 1.1. Kết Quả Kiểm Tra Lệnh Build (`npm run build`) — **ĐẠT (PASS)**
- **Lệnh thực thi**: `npm run build`
- **Mã thoát (Exit code)**: 0
- **Đầu ra thực tế**:
  ```text
  ▲ Next.js 16.1.1 (Turbopack)
  ✓ Compiled successfully in 15.7s
  ✓ Generating static pages using 9 workers (46/46) in 510.8ms
  ```
- **Xác nhận**: Không phát sinh bất kỳ lỗi cú pháp TypeScript, ESLint hay lỗi biên dịch Next.js nào.

### 1.2. Kết Quả Kiểm Tra Toàn Bộ Nút CTA Kích Hoạt `onOpenContactModal` — **ĐẠT (PASS)**
- Đã kiểm tra thực nghiệm độc lập toàn bộ 14 nút CTA trong Section 8 KR SEOUL K-ACADEMY bằng script `scripts/test-cta-and-quiz.mjs` chạy qua Puppeteer headless browser:
  1. Header CTA: `ĐẶT MẪU NÀY` (dòng 1949) -> Mở `OrderDepositModal` (100k VietQR) thành công: `PASS`
  2. Hero CTA: `ĐĂNG KÝ HỌC THỬ` (dòng 2022) -> Mở `OrderDepositModal` thành công: `PASS`
  3. Hero Card CTA: `NHẬN HỌC BỔNG 30%` (dòng 2070) -> Mở `OrderDepositModal` thành công: `PASS`
  4. Course 1 CTA: `Đăng ký` (dòng 2136) -> Mở `OrderDepositModal` thành công: `PASS`
  5. Course 2 CTA: `Đăng ký` (dòng 2183) -> Mở `OrderDepositModal` thành công: `PASS`
  6. Course 3 CTA: `Đăng ký` (dòng 2230) -> Mở `OrderDepositModal` thành công: `PASS`
  7. TOPIK Commitment CTA: `ĐĂNG KÝ TƯ VẤN LỘ TRÌNH MIỄN PHÍ` (dòng 2334) -> Mở `OrderDepositModal` thành công: `PASS`
  8. Schedule Row 1 CTA: `Giữ chỗ` (dòng 2570) -> Mở `OrderDepositModal` thành công: `PASS`
  9. Schedule Row 2 CTA: `Giữ chỗ` (dòng 2581) -> Mở `OrderDepositModal` thành công: `PASS`
  10. Schedule Row 3 CTA: `Giữ chỗ` (dòng 2592) -> Mở `OrderDepositModal` thành công: `PASS`
  11. Study Abroad CTA: `TƯ VẤN DU HỌC MIỄN PHÍ` (dòng 2617) -> Mở `OrderDepositModal` thành công: `PASS`
  12. Footer CTA: `ĐẶT CỌC MẪU NÀY (100K)` (dòng 2651) -> Mở `OrderDepositModal` thành công: `PASS`
  13. Mobile Drawer CTA: `ĐẶT CỌC MẪU NÀY (100K)` (dòng 205) -> Mở `OrderDepositModal` thành công: `PASS`
  14. Quiz Completion CTA: `Nhận Lộ Trình & Ưu Đãi Ngay` (dòng 2520) -> Mở `OrderDepositModal` thành công: `PASS`
- **Số lỗi JavaScript console/page error**: 0 lỗi.

### 1.3. Kết Quả Kiểm Tra Động Cơ Trắc Nghiệm Hangeul & TOPIK — **ĐẠT (PASS)**
- Trắc nghiệm hoạt động trung thực (Integrity compliant), không giả lập:
  - Trạng thái khởi tạo: Hiển thị badge `CHƯA LÀM (0/4)`.
  - Chọn đáp án đúng: Nút chuyển màu xanh emerald (`bg-emerald-600`), icon Check xuất hiện, hiển thị giải thích ngữ pháp SNU.
  - Chọn đáp án sai: Nút chọn chuyển màu đỏ rose (`bg-rose-600`), đáp án đúng hiển thị màu xanh kèm tag `Đúng`.
  - Khi hoàn thành 4 câu đúng (4/4): Huy hiệu xếp hạng `🏆 XUẤT SẮC - ĐẠT CHUẨN TOPIK II (CẤP 3–4)`, điểm 100%, mã học bổng `KOREA-VIP30`.
  - Nút "Làm lại": Xóa toàn bộ lựa chọn, đưa trạng thái về `CHƯA LÀM (0/4)` và gỡ card kết quả.

### 1.4. Kết Quả Stress Test Responsive Desktop, Tablet, Mobile — **KHÔNG ĐẠT (FAIL: PHÁT HIỆN LỖI THỰC NGHIỆM)**
Qua thực nghiệm stress-test trên môi trường giả lập thiết bị (`DevicePreviewModal`) và kiểm tra DOM dimensions bằng script `scripts/diagnose-overflow.mjs` và `scripts/check-hero-grid.mjs`, phát hiện các lỗi nghiêm trọng sau:

1. **Lỗi 1: Vỡ layout Hero Section trên Mobile Simulator (`#kr-hero`)**
   - **Vị trí**: `components/common/modal/LiveWebsiteSimulator.tsx`, dòng 1983:
     ```tsx
     <div className="relative max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
     ```
   - **Thực tế quan sát**:
     - Do component `LiveWebsiteSimulator` được hiển thị bên trong `DevicePreviewModal` (khung mô phỏng điện thoại rộng 414px / 392px thực tế) trên màn hình máy tính của người dùng (viewport trình duyệt >= 1024px), breakpoint CSS của Tailwind `lg:grid-cols-12` bị kích hoạt!
     - Đo lường DOM thực tế:
       - Chiều rộng vùng grid (`heroGridWidth`): `312px`
       - Cột trái (`leftColWidth`): bị ép thành `192px`
       - Thẻ nổi bật bên phải (`rightColWidth`): bị ép thành `128px`
     - **Hậu quả**: Hai cột hiển thị song song bị bóp nghẹt thành 192px và 128px bên trong màn hình điện thoại 414px, làm vỡ nát toàn bộ chữ, nút bấm và ảnh khóa học, thay vì xếp chồng theo chiều dọc (stack 1 cột).

2. **Lỗi 2: Tràn ngang (Horizontal Overflow) nghiêm trọng tại `#kr-hero` (+90px)**
   - **Vị trí**: `LiveWebsiteSimulator.tsx`, dòng 1980–1988:
     ```tsx
     <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />
     <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-sky-300 text-xs font-bold uppercase tracking-wider shadow-sm">
         <Sparkles className="w-3.5 h-3.5 text-amber-300" />
         <span>PHƯƠNG PHÁP PHẢN XẠ K-WAVE CHUẨN GIỌNG SEOUL</span>
     </div>
     ```
   - **Thực tế quan sát**:
     - `clientWidth`: `392px`
     - `scrollWidth`: `482px` (Tràn ngang +90px so với container).
     - Khối blur `w-96` (384px) đặt tại `left-1/4` (98px) đẩy cạnh phải ra tới `482px`.
     - Dòng chữ badge 45 ký tự uppercase không có thuộc tính xuống dòng (`flex-wrap` hoặc `max-w-full`), vượt quá bề ngang màn hình điện thoại.

3. **Lỗi 3: Vỡ layout và tràn ngang tại Section Du Học Hàn Quốc 1-1 (`#kr-duhoc`)**
   - **Vị trí**: `LiveWebsiteSimulator.tsx`, dòng 2605:
     ```tsx
     <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
     ```
   - **Thực tế quan sát**:
     - `md:flex-row` bị kích hoạt bởi màn hình máy tính của khách hàng, ép phần chữ (145px) và nút bấm (208px) cộng khoảng cách gap (24px) nằm chung 1 dòng: `145 + 24 + 208 = 377px`.
     - Cộng thêm padding hai bên của section (`px-4 sm:px-8` = 64px), tổng bề ngang là `441px`, vượt quá `392px` của mobile container.
     - Đo lường DOM thực tế: `clientWidth: 392px`, `scrollWidth: 409px` (Tràn ngang +17px).

4. **Lỗi 4: Vỡ layout cột đôi tại Section Cam Kết TOPIK (`#kr-topik`) và Footer**
   - **Vị trí**:
     - Dòng 2248: `<div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">`
     - Dòng 2631: `<div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mb-8 text-left">`
   - **Thực tế quan sát**:
     - Trên Mobile Simulator, `lg:grid-cols-2` và `md:grid-cols-3` chia thành 2 và 3 cột hẹp khiến nội dung lộ trình và thông tin liên hệ bị co dúm lại.

---

## 2. LOGIC CHAIN (Chuỗi Suy Luận Từ Quan Sát Đến Kết Luận)

1. **Khái niệm thiết kế mô phỏng (Device Simulator)**:
   - Trong `DevicePreviewModal.tsx`, khung hiển thị thiết bị (Desktop 1360px, Tablet 768px, Mobile 414px) nằm trong một trang web đang chạy trên trình duyệt thực tế của khách hàng (thường là Desktop, viewport width >= 1024px).
   - Biến `device` ('desktop' | 'tablet' | 'mobile') và biến `isMobileView = device === 'mobile' || device === 'tablet'` được sinh ra trong `LiveWebsiteSimulator.tsx` (dòng 73) CHÍNH LÀ ĐỂ điều khiển giao diện thay thế cho các media query của CSS thuần.

2. **Sự thiếu nhất quán trong mã nguồn của Worker M2**:
   - Ở Section Các Khóa Học Tiêu Biểu (`#kr-courses`, dòng 2100), Worker M2 đã làm rất đúng khi dùng:
     ```tsx
     <div className={`grid ${isMobileView ? 'grid-cols-1 gap-5' : 'grid-cols-3 gap-6'}`}>
     ```
     -> Nhờ vậy Section `#kr-courses` hiển thị 1 cột hoàn hảo trên Mobile, không bị vỡ.
   - Ở H1 Hero (dòng 1991) và Stats row (dòng 2001), Worker M2 cũng đã dùng `isMobileView`.
   - **TUY NHIÊN**, Worker M2 đã bỏ sót không áp dụng `isMobileView` cho:
     - Khung Hero tổng thể (`lg:grid-cols-12` tại dòng 1983).
     - Khung Luyện Thi TOPIK Cấp Tốc (`lg:grid-cols-2` tại dòng 2248).
     - Khung Du Học Hàn Quốc (`md:flex-row` tại dòng 2605).
     - Khung Footer (`md:grid-cols-3` tại dòng 2631).

3. **Hậu quả trực quan**:
   - Khi người dùng bấm chuyển sang chế độ "Mobile" trên thanh công cụ của modal để xem trước bản web mobile, giao diện KR SEOUL K-ACADEMY bị méo mó: các khối ngang bị chia thành 12 cột, 3 cột, tràn ngang ra khỏi khung viền điện thoại Titanium của modal.
   - Tiêu chí nghiệm thu tại `ORIGINAL_REQUEST.md` (§Acceptance Criteria):
     > *"Các tính năng tương tác (chọn khóa học, test trình độ sơ cấp, menu mobile) hoạt động mượt mà trên cả 3 chế độ PC, Tablet, Mobile."*
     chưa được đáp ứng trọn vẹn về mặt visual responsiveness.

---

## 3. CAVEATS (Lưu Ý Kỹ Thuật & Giới Hạn)

1. **Về chức năng và nghiệp vụ**:
   - Tính năng trắc nghiệm Hangeul, tính điểm, voucher học bổng hoạt động rất tốt, mượt mà và không có lỗi logic.
   - Toàn bộ 14 nút CTA đều được kết nối chuẩn xác với `onOpenContactModal`.
   - Build của dự án sạch sẽ 100%, 0 lỗi type/lint.
2. **Nguyên nhân cốt lõi duy nhất**:
   - Lỗi phát sinh đơn thuần là sự phụ thuộc vào media query Tailwind (`md:`, `lg:`) thay vì sử dụng biến điều kiện `isMobileView` đã có sẵn trong component.

---

## 4. CONCLUSION (Kết Luận & Quyết Định Thẩm Định)

- **Quyết định (Verdict)**: **REJECT**
- **Lý do**: Không đạt Tiêu chí 1 về độ tương thích giao diện mượt mà trên Mobile (390px - 414px) do hiện tượng chia cột co dúm và tràn ngang (`scrollWidth` 482px vs `clientWidth` 392px).
- **Yêu cầu hành động (Actionable Remediation cho Worker M2)**:
  Worker M2 cần cập nhật file `components/common/modal/LiveWebsiteSimulator.tsx` tại các vị trí sau:

  1. **Dòng 1983 (`#kr-hero` Grid)**:
     ```tsx
     // Thay:
     <div className="relative max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
     <div className="lg:col-span-7 space-y-4 text-left">
     ...
     <div className="lg:col-span-5 flex justify-center">

     // Bằng:
     <div className={`relative max-w-6xl mx-auto grid ${isMobileView ? 'grid-cols-1 gap-8' : 'grid-cols-1 lg:grid-cols-12 gap-8'} items-center`}>
     <div className={`${isMobileView ? 'w-full' : 'lg:col-span-7'} space-y-4 text-left`}>
     ...
     <div className={`${isMobileView ? 'w-full' : 'lg:col-span-5'} flex justify-center`}>
     ```

  2. **Dòng 1986 (`#kr-hero` Badge K-Wave)**:
     Thêm `flex-wrap max-w-full text-center` và giảm nhẹ text size trên mobile:
     ```tsx
     <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-sky-300 ${isMobileView ? 'text-[10px]' : 'text-xs'} font-bold uppercase tracking-wider shadow-sm flex-wrap max-w-full`}>
     ```

  3. **Dòng 2248 (`#kr-topik` Grid)**:
     ```tsx
     // Thay:
     <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
     // Bằng:
     <div className={`grid ${isMobileView ? 'grid-cols-1 gap-8' : 'grid-cols-1 lg:grid-cols-2 gap-10'} items-center`}>
     ```

  4. **Dòng 2605 (`#kr-duhoc` Container)**:
     ```tsx
     // Thay:
     <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
     // Bằng:
     <div className={`max-w-5xl mx-auto flex ${isMobileView ? 'flex-col items-start' : 'flex-col md:flex-row items-center'} justify-between gap-6`}>
     ```

  5. **Dòng 2631 (Footer Grid)**:
     ```tsx
     // Thay:
     <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mb-8 text-left">
     // Bằng:
     <div className={`max-w-6xl mx-auto grid ${isMobileView ? 'grid-cols-1 gap-8' : 'grid-cols-1 md:grid-cols-3 gap-8'} mb-8 text-left`}>
     ```

  6. **Dòng 1875–1878 (Topbar)**:
     Ẩn khẩu hiệu dài khi `isMobileView` là `true` để thanh topbar không bị chật chội trên điện thoại.

---

## 5. VERIFICATION METHOD (Phương Pháp Kiểm Tra & Đối Soát Độc Lập)

1. **Lệnh kiểm tra build**:
   ```bash
   npm run build
   ```
2. **Lệnh kiểm tra tự động toàn bộ 14 CTA và Quiz Engine**:
   ```bash
   node scripts/test-cta-and-quiz.mjs
   ```
   *Kết quả mong đợi*: 14/14 CTAs passed, Quiz complete state 4/4, 0 unhandled errors.
3. **Lệnh kiểm tra tràn ngang DOM trên Mobile**:
   ```bash
   node scripts/diagnose-overflow.mjs
   ```
   *Điều kiện nghiệm thu (Invalidation condition)*: Sau khi Worker M2 áp dụng các sửa đổi trên, `secScrollWidth` của `#kr-hero`, `#kr-courses`, `#kr-topik`, `#kr-duhoc` phải `<=` `secClientWidth` (không còn tràn ngang và không còn chia 12 cột trên màn hình điện thoại).
