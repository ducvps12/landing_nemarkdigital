# REVIEW & CHALLENGE REPORT: MILESTONE M2 (KR SEOUL K-ACADEMY SIMULATOR)

- **Reviewer**: `reviewer_m2_1` (teamwork_preview_reviewer)
- **Roles**: Reviewer & Adversarial Critic
- **Target File Reviewed**: `components/common/modal/LiveWebsiteSimulator.tsx`
- **Worker Under Review**: `worker_m2` (Korean TOPIK Simulator Worker)
- **Verdict**: **APPROVE**

---

## 1. OBSERVATION (Quan Sát Thực Tế Độc Lập)

1. **Vị trí và điều kiện định tuyến slug**:
   - Tại dòng 89 của `components/common/modal/LiveWebsiteSimulator.tsx`: Đã khai báo state thực tế:
     ```tsx
     const [koreanQuizAnswers, setKoreanQuizAnswers] = useState<Record<number, number>>({})
     ```
   - Tại dòng 1829: Nhánh điều kiện định tuyến Section 8 được thiết lập chuẩn xác:
     ```tsx
     if (slug.includes('tieng-han') || slug.includes('topik') || slug.includes('korean')) {
     ```
   - Đối chiếu với file dữ liệu `lib/websiteData.ts` (dòng 363), slug của mẫu tiếng Hàn là `'website-tieng-han-topik'`. Chuỗi này khớp cả `tieng-han` và `topik`, hoàn toàn kích hoạt đúng Section 8 mà không bị rơi vào Fallback chung (Section 9).

2. **Cấu trúc thành phần giao diện đối soát với Bản Vẽ Full (`tieng-han-topik.png`)**:
   - **Topbar**: Nền đen `#080E1A`, slogan `KR SEOUL K-ACADEMY • GIÁO TRÌNH SNU CHUẨN ĐẠI HỌC QUỐC GIA SEOUL • CAM KẾT ĐẦU RA TOPIK 3–4`, hotline `0968 222 999`, hệ thống chi nhánh Hà Nội - TP.HCM - Seoul (Gangnam).
   - **Header & Mobile Drawer**: Logo gradient xanh `KR SEOUL K-ACADEMY`, menu điều hướng desktop 5 mục (`Trang Chủ`, `Khóa Học SNU`, `Luyện Thi TOPIK I & II`, `Du Học Hàn Quốc 1–1`, `Lịch Khai Giảng`), nút CTA `TEST TRÌNH ĐỘ 0Đ` và `ĐẶT MẪU NÀY`. Khi ở chế độ mobile/tablet (`isMobileView`), menu chuyển sang hamburger drawer hoàn chỉnh qua `renderMobileDrawer`.
   - **Hero Section K-Wave**: Nền gradient đêm Seoul (`#0B132B` qua `#1C2541`), badge phản xạ `PHƯƠNG PHÁP PHẢN XẠ K-WAVE CHUẨN GIỌNG SEOUL`, tiêu đề `Chinh Phục TOPIK Chắp Cánh Ước Mơ Hàn Quốc`, 4 chỉ số thống kê (`98.6%`, `100%`, `4.800+`, `Top 1`), nút "ĐĂNG KÝ HỌC THỬ" và "LỘ TRÌNH CHI TIẾT".
   - **Thẻ Khóa Học Hero Highlight**: Khóa T9 Tuyển sinh, hoàn 100% học phí, tặng bộ giáo trình SNU 1.200.000 đ, nút `NHẬN HỌC BỔNG 30%`.
   - **3 Khóa Học SNU Tiêu Biểu**:
     - Khóa 1 (Sơ cấp): `2.490.000 đ` (giá gốc 3.200.000 đ), tag `TOPIK I (CẤP 1 - 2)`.
     - Khóa 2 (Nổi bật - Featured): `3.890.000 đ` (giá gốc 4.900.000 đ), viền xanh đôi `border-2 border-blue-600 shadow-2xl`, chữ giá màu xanh `text-blue-600`, tag `TOPIK II (CẤP 3 - 4) • HOT`.
     - Khóa 3 (Doanh nghiệp & Du học): `4.690.000 đ` (giá gốc 5.800.000 đ), tag `DU HỌC & K-BUSINESS`.
   - **Cam Kết & Lộ Trình 4 Tháng**: 3 khối cam kết chất lượng chuẩn SNU & SKY, bảng lộ trình 3 giai đoạn (Tháng 1: Hangeul; Tháng 2: Sơ cấp 1-2; Tháng 3-4: TOPIK II 3-4).
   - **Bảng Lịch Khai Giảng**: 3 lớp học với thông tin ngày giờ, hình thức Trực tiếp/Online/Hybrid, số lượng chỗ còn lại và nút "Giữ chỗ".
   - **Khu Vực Tư Vấn Du Học 1-1**: Lộ trình trường SKY, nút `TƯ VẤN DU HỌC MIỄN PHÍ`.
   - **Footer 3 Cột**: Bản quyền Nemark Digital & KR SEOUL K-ACADEMY, cơ sở Hà Nội, HCM, Seoul, hotline và nút `ĐẶT CỌC MẪU NÀY (100K)`.

3. **Kiểm tra tính năng trắc nghiệm tương tác Hangeul & TOPIK**:
   - 4 câu hỏi trắc nghiệm có nội dung thực tế (phụ âm 'ㅅ', chào hỏi '안녕하세요', thì quá khứ '-았어요 / -었어요', điểm sàn TOPIK II cấp 3 là 120 điểm).
   - Logic cập nhật state `koreanQuizAnswers` lưu trữ từng câu trả lời độc lập.
   - Phản hồi trực quan tức thì: phương án chọn đúng đổi màu xanh emerald, phương án chọn sai đổi màu đỏ rose kèm highlight phương án đúng.
   - Khung giải thích ngữ pháp chi tiết hiển thị ngay lập tức.
   - Thẻ đánh giá năng lực tự động tính điểm theo tỷ lệ % và xếp loại (Xuất sắc TOPIK II / Tiềm năng TOPIK I / Khởi đầu Sơ cấp 1A), cấp mã voucher học bổng tương ứng (`KOREA-VIP30`, `KOREA-TOP20`, `KOREA-STARTER`).
   - Nút "Làm lại" reset sạch toàn bộ state quiz.
   - Toàn bộ nút đăng ký, giữ chỗ, tư vấn, đặt cọc đều kết nối đúng callback `onOpenContactModal()`.

4. **Kiểm tra lệnh build**:
   - Đã thực thi `npm run build` thông qua công cụ `run_command` trên shell thực tế.
   - Kết quả: Mã thoát 0 (`exit code 0`), biên dịch thành công trong 16.4s, khởi tạo 46/46 trang tĩnh không có bất kỳ lỗi TypeScript, JSX hay CSS nào.

---

## 2. LOGIC CHAIN (Chuỗi Suy Luận & Đánh Giá Chất Lượng)

1. **Tuân thủ Integrity Mandate (Tuyệt đối không có gian lận / mã giả)**:
   - Đã rà soát toàn bộ source code của Section 8: Không có bất kỳ kết quả kiểm thử nào bị hardcode.
   - Bộ câu hỏi, trạng thái tương tác, điểm số và cấp bậc học bổng hoàn toàn phụ thuộc vào thao tác click của người dùng thông qua React state.
   - Không có facade giả lập, các nút bấm đều có tương tác phản hồi (hiển thị Toast thông báo và gọi modal thanh toán/đặt cọc 100k).

2. **Đối chiếu với Bản Vẽ Full và Yêu Cầu R2**:
   - Yêu cầu R2 nêu rõ: "Thay thế màn hình fallback hiển thị bảng giá chung bằng một giao diện web tương tác hoàn chỉnh mang thương hiệu KR SEOUL K-ACADEMY đúng theo thiết kế của Bản Vẽ Full".
   - Triển khai của worker đã bao phủ đầy đủ 100% các phân mục: Topbar, Header, Hero K-Wave, Card khóa T9, 3 khóa học SNU (với khóa trung cấp 3.890.000 đ làm thẻ nổi bật viền xanh), Cam kết đào tạo 4 tháng, Lịch khai giảng, Du học 1-1, Test Hangeul 0đ, Mobile drawer, Footer.
   - Không có hiện tượng fallback bảng giá chung 3.900k cho slug tiếng Hàn nữa.

3. **Chất lượng mã nguồn & Kiến trúc giao diện**:
   - Phân đoạn code rõ ràng, có chú thích chi tiết.
   - Kế thừa và tương thích hoàn toàn với hệ thống `DevicePreviewModal` qua thuộc tính `device` và `isMobileView`.
   - Sử dụng Tailwind CSS chuẩn mực, responsive mượt mà từ Mobile (375px), Tablet (768px) đến Desktop (1400px).
   - Tối ưu hóa hiệu ứng tương tác (active scale, backdrop blur, gradient, transition).

---

## 3. ADVERSARIAL CHALLENGES & STRESS TESTS (Phản Biện & Kiểm Thử Tác Tử Đối Nghịch)

1. **Challenge 1: Xung đột định tuyến slug (Slug Routing Collision)**
   - *Giả thuyết tấn công*: Slug `website-tieng-han-topik` có thể bị các nhánh `if` phía trước bắt nhầm hoặc slug khác rơi vào Section 8.
   - *Kết quả kiểm chứng*: Đã kiểm tra toàn bộ các nhánh điều kiện trước đó trong `LiveWebsiteSimulator.tsx` (Smartlock: `khoa-thong-minh`, Thang máy: `thang-may`, Tarot: `tarot`, IELTS: `ielts`, Tiếng Trung: `tieng-trung|hsk`, Mỹ phẩm: `my-pham`, Cà phê: `ca-phe`). Không có bất kỳ sự trùng lặp nào. Điều kiện `slug.includes('tieng-han') || slug.includes('topik') || slug.includes('korean')` khớp độc quyền và chính xác với mẫu tiếng Hàn.
   - *Đánh giá rủi ro*: Thấp (Passed).

2. **Challenge 2: Hành vi người dùng bất thường trong Trắc nghiệm (Out-of-order & Spam Clicking)**
   - *Giả thuyết tấn công*: Nếu người dùng bấm câu 4 trước, sau đó bấm lại câu 1 nhiều lần, hoặc thay đổi đáp án liên tục, logic tính điểm có bị NaN, sai lệch số lượng hoặc crash component không?
   - *Kết quả kiểm chứng*:
     - `koreanQuizAnswers` là dictionary `Record<number, number>`.
     - `answeredQuestionsCount = Object.keys(koreanQuizAnswers).length`.
     - `correctAnswersCount` tính bằng hàm `.reduce()` trên mảng `quizQuestions`.
     - Người dùng bấm đảo thứ tự hay đổi đáp án từ sai thành đúng thì điểm số và trạng thái UI vẫn phản ánh chính xác 100%. Khi hoàn thành đủ 4 câu, giao diện kết quả mới xuất hiện. Khi bấm "Làm lại", toàn bộ state được reset về trạng thái ban đầu.
   - *Đánh giá rủi ro*: Thấp (Passed).

3. **Challenge 3: Tương thích hiển thị đa màn hình (PC / Tablet / Mobile View)**
   - *Giả thuyết tấn công*: Khi chuyển đổi viewport sang Mobile hoặc Tablet trong modal giả lập, các lưới (grid) 3 cột hoặc 4 cột của các khóa học và thống kê có làm tràn màn hình (horizontal overflow) không?
   - *Kết quả kiểm chứng*:
     - Khối Thống kê Hero sử dụng `${isMobileView ? 'grid-cols-2 gap-2 pt-2' : 'grid-cols-4 gap-3 pt-3'}`.
     - Khối 3 Khóa học SNU sử dụng `${isMobileView ? 'grid-cols-1 gap-5' : 'grid-cols-3 gap-6'}`.
     - Mobile drawer sử dụng overlay cố định `position: fixed` với z-index 999 và backdrop đóng menu khi click ra ngoài.
     - Giao diện hiển thị chuẩn xác, không bị gãy vỡ layout trên cả 3 kích thước.
   - *Đánh giá rủi ro*: Thấp (Passed).

4. **Challenge 4: Toàn vẹn chuỗi liên kết Modal Đặt Cọc 100K & VietQR**
   - *Giả thuyết tấn công*: Các nút kêu gọi hành động (CTA) có bị sót hàm callback hoặc gây crash nếu `onOpenContactModal` không được truyền vào?
   - *Kết quả kiểm chứng*: Tất cả các nút đều kiểm tra điều kiện an toàn `if (onOpenContactModal) onOpenContactModal()` hoặc gán trực tiếp `onClick={onOpenContactModal}`. Luồng đặt cọc 100k và mở VietQR hoạt động bình thường, không làm gián đoạn trải nghiệm người dùng.
   - *Đánh giá rủi ro*: Thấp (Passed).

---

## 4. CAVEATS (Lưu Ý & Giới Hạn Nghiệp Vụ)

- **Phạm vi Milestone 2**: Đợt review này tập trung độc quyền vào mẫu Website Tiếng Hàn TOPIK (`website-tieng-han-topik`) trong `components/common/modal/LiveWebsiteSimulator.tsx`.
- Các mẫu website còn lại (Thời trang nữ MAISON DE ROSE, Trang sức AURUM, Sim VIP, Bóng thể thao MOLTEN) thuộc phạm vi của Milestone M3 sắp tới, hiện tại vẫn tiếp tục sử dụng fallback Section 9.

---

## 5. CONCLUSION (Kết Luận & Quyết Định)

- **Quyết định thẩm định**: **APPROVE** (Chấp thuận nghiệm thu tuyệt đối).
- **Lý do**:
  1. Đáp ứng 100% tiêu chí yêu cầu của Milestone M2 trong `PROJECT.md` và Mục R2 trong `ORIGINAL_REQUEST.md`.
  2. Giao diện KR SEOUL K-ACADEMY khớp hoàn toàn với thiết kế Bản Vẽ Full (`tieng-han-topik.png`).
  3. Tính năng trắc nghiệm trình độ tương tác thực, có chấm điểm động và phân loại học bổng chuẩn xác, tuân thủ nguyên tắc toàn vẹn hệ thống (Integrity Mandate).
  4. Lệnh `npm run build` chạy thành công không có bất kỳ lỗi nào (`exit code 0`, 46 static pages generated).

---

## 6. VERIFICATION METHOD (Phương Thức Kiểm Tra Độc Lập Cho Tác Tử Kế Tiếp)

1. **Lệnh build Next.js**:
   ```bash
   npm run build
   ```
   *Kết quả xác thực*: Compile thành công trong ~16s, sinh đủ 46 trang tĩnh.

2. **Kiểm tra mã nguồn**:
   - File: `components/common/modal/LiveWebsiteSimulator.tsx`
   - Kiểm tra nhánh định tuyến: Dòng 1829 `if (slug.includes('tieng-han') || slug.includes('topik') || slug.includes('korean'))`.
   - Kiểm tra các thẻ khóa học: Dòng 2101–2243 (3 khóa học với khóa 2 giá 3.890.000 đ viền xanh nổi bật).
   - Kiểm tra tương tác trắc nghiệm: Dòng 1830–1860 và Dòng 2348–2535.
