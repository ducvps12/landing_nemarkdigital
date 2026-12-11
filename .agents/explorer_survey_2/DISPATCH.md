## 2026-09-06T17:58:32Z
Received task:
Investigate Requirement R2: Build the full interactive simulator interface for the Korean TOPIK website (KR SEOUL K-ACADEMY) in `src/components/LiveWebsiteSimulator.tsx` (and related files), replacing the fallback pricing table ("Gói Tiêu Chuẩn 3.900.000 đ").
1. Inspect `src/components/LiveWebsiteSimulator.tsx` and the project to see how templates are defined, how "Web Tương Tác" is activated, how blueprints ("Bản Vẽ Full") are displayed or referenced, and how other live interactive templates are implemented.
2. Search for any existing references to "KR SEOUL K-ACADEMY", Korean TOPIK, or blueprints in the codebase (e.g., in mock data, images in `public/` or `src/assets/`, or template lists in `Project.tsx` / `LiveWebsiteSimulator.tsx`).
3. Detail all required UI components and interactive features specified in R2:
   - Topbar: hotline, branches (Hà Nội, TP.HCM, Seoul)
   - Header & Korean Navigation Menu: Khóa học, Luyện thi TOPIK, Du học Hàn Quốc, Lịch khai giảng, Kiểm tra trình độ
   - Hero Section: K-Wave themed banner, compelling headline, CTA buttons, statistics
   - SNU Courses / Khóa học SNU tiêu biểu (Giáo trình Đại học Quốc gia Seoul)
   - Luyện thi TOPIK cấp tốc (TOPIK I, TOPIK II, cam kết đầu ra)
   - Interactive Hangeul placement test / Trắc nghiệm trình độ tương tác (multiple choice questions with instant score feedback)
   - Mobile responsive drawer menu
4. Plan the component architecture, state management, and props so it integrates seamlessly with `LiveWebsiteSimulator.tsx` (preserving device switching PC/Tablet/Mobile, 100k deposit modal, VietQR, Zalo hotline).
5. Output your detailed architectural plan and implementation specification to:
   `c:\Users\Administrator\Desktop\landing_page\.agents\explorer_survey_2\handoff.md`.
6. Update your `progress.md` and send a completion message back to parent.
