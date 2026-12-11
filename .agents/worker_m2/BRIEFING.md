# BRIEFING — 2026-09-07T01:19:00Z

## Mission
Implement the complete interactive simulator interface for the Korean TOPIK website (KR SEOUL K-ACADEMY) in components/common/modal/LiveWebsiteSimulator.tsx, replacing the generic 3-tier fallback pricing table.

## 🔒 My Identity
- Archetype: worker_m2
- Roles: implementer, qa, specialist
- Working directory: c:\Users\Administrator\Desktop\landing_page\.agents\worker_m2
- Original parent: 549ea0e0-7487-4431-80e8-4561daa46896
- Milestone: M2 - KR SEOUL K-ACADEMY Simulator

## 🔒 Key Constraints
- Exclusive write ownership: components/common/modal/LiveWebsiteSimulator.tsx (DO NOT modify any other files).
- Zero TypeScript / lint errors on `npm run build`.
- 100% genuine implementation (no dummy/facade implementations, genuine state management for the 4-question placement test).
- Support PC, Tablet, and Mobile with Mobile Drawer.
- Maintain callbacks to `onOpenContactModal`.

## Current Parent
- Conversation ID: 549ea0e0-7487-4431-80e8-4561daa46896
- Updated: 2026-09-07T01:19:00Z

## Task Summary
- **What to build**: KR SEOUL K-ACADEMY interactive simulator UI in LiveWebsiteSimulator.tsx.
- **Success criteria**:
  1. Add slug condition for Korean website (`tieng-han`, `topik`, `korean`) -> COMPLETED.
  2. Topbar with hotline, branches (HN, HCM, Seoul) -> COMPLETED.
  3. Header & Navigation menu matching blueprint -> COMPLETED.
  4. Hero section with K-Wave branding, statistics, CTA, 30% scholarship card -> COMPLETED.
  5. 3 SNU Courses (Sơ Cấp 2.490.000 đ, TOPIK Cấp Tốc 3.890.000 đ highlighted, Du Học & Doanh Nghiệp 4.690.000 đ) -> COMPLETED.
  6. Interactive Hangeul Placement Test with genuine 4-question state selection, real score calculation, instant feedback, result badge, and reset -> COMPLETED.
  7. Mobile drawer & responsive layout across PC, Tablet, Mobile -> COMPLETED.
  8. Connect CTAs with `onOpenContactModal` -> COMPLETED.
  9. `npm run build` succeeds with 0 errors -> COMPLETED (exit code 0, 46 static pages generated).
- **Interface contracts**: PROJECT.md § Interface Contracts (product, device, onOpenContactModal)
- **Code layout**: components/common/modal/LiveWebsiteSimulator.tsx

## Change Tracker
- **Files modified**: components/common/modal/LiveWebsiteSimulator.tsx (Added `koreanQuizAnswers` state and Section 8 KR SEOUL K-ACADEMY interactive simulator)
- **Build status**: PASS (Next.js 16.1.1 production build succeeded with exit code 0)
- **Pending issues**: None

## Quality Status
- **Build/test result**: Pass (0 errors)
- **Lint status**: clean
- **Tests added/modified**: Interactive placement test genuine state verification

## Key Decisions Made
- Implemented real state `koreanQuizAnswers: Record<number, number>` tracking individual answer choices for all 4 test questions.
- Dynamic evaluation with real-time feedback, per-choice correct/incorrect indicators, score calculation (`correctAnswersCount / 4`), and responsive assessment cards.
- Connected all interactive CTAs ("ĐĂNG KÝ HỌC THỬ", "NHẬN HỌC BỔNG 30%", "Đăng ký", "ĐẶT CỌC MẪU NÀY", "Giữ chỗ", "TƯ VẤN DU HỌC MIỄN PHÍ") to `onOpenContactModal`.

## Artifact Index
- handoff.md — Final handoff report
- progress.md — Liveness and progress heartbeat
- DISPATCH.md — Assignment instructions
