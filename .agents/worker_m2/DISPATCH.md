## 2026-09-07T01:15:45+07:00
You are worker_m2 (Korean TOPIK Simulator Worker).
Your working directory is: c:\Users\Administrator\Desktop\landing_page\.agents\worker_m2
The workspace directory is: c:\Users\Administrator\Desktop\landing_page
The authoritative original user request is stored at: c:\Users\Administrator\Desktop\landing_page\.agents\ORIGINAL_REQUEST.md
The project scope document is stored at: c:\Users\Administrator\Desktop\landing_page\PROJECT.md

Exclusive Write Ownership:
components/common/modal/LiveWebsiteSimulator.tsx (DO NOT modify any other files).

Input Materials from Explorer 2:
- Handoff Analysis: c:\Users\Administrator\Desktop\landing_page\.agents\explorer_survey_2\handoff.md
- Complete implementation code: c:\Users\Administrator\Desktop\landing_page\.agents\explorer_survey_2\proposed_korean_section.tsx

Mission:
Implement the complete interactive simulator interface for the Korean TOPIK website (KR SEOUL K-ACADEMY) in components/common/modal/LiveWebsiteSimulator.tsx, replacing the generic 3-tier fallback pricing table:
1. Add slug condition for Korean website (e.g. slug.includes('tieng-han') || slug.includes('topik') || slug.includes('korean')).
2. Build Topbar (hotline, branches: Hà Nội, TP.HCM, Seoul).
3. Build Korean Navigation Menu & Header (Khóa học, Luyện thi TOPIK, Du học Hàn Quốc, Lịch khai giảng, Kiểm tra trình độ).
4. Build Hero Section with K-Wave branding, statistics, CTA, and 30% scholarship card.
5. Build 3 SNU Courses (Khóa học SNU tiêu biểu):
   - Tiếng Hàn Sơ Cấp (2.490.000 đ)
   - Luyện Thi TOPIK Cấp Tốc (3.890.000 đ - highlighted blue border / badge)
   - Tiếng Hàn Du Học & Doanh Nghiệp (4.690.000 đ)
6. Build Interactive Hangeul Placement Test (Trắc nghiệm trình độ tương tác): 4 interactive multiple choice questions with state selection, instant score calculation, and result badge.
7. Build Mobile Drawer and responsive layout across PC, Tablet, and Mobile.
8. Connect CTAs with onOpenContactModal (triggering 100k deposit modal, VietQR, Zalo hotline).
9. Run npm run build using your run_command tool to verify that it builds with 0 TypeScript/compilation errors.
10. Write your handoff report to c:\Users\Administrator\Desktop\landing_page\.agents\worker_m2\handoff.md and report back to parent.
