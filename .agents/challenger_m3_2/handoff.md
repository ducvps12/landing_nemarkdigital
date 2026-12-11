# Handoff Report — challenger_m3_2 (Empirical Responsiveness & Overflow Challenger)

## 1. Observation
1. **Objective Verification Mandate**:
   - Objective 1: Stress test responsiveness and horizontal overflow across Desktop, Tablet (768px), and Mobile (390px/414px) for all 4 templates in `components/common/modal/LiveWebsiteSimulator.tsx`.
   - Objective 2: Confirm that `scrollWidth <= clientWidth` (zero horizontal overflow) on mobile preview frames for Fashion, Jewelry, SIM, and Sports balls.
   - Objective 3: Test CTA clicks and verify they trigger `onOpenContactModal` without runtime exceptions.
   - Objective 4: Run `npm run build` using `run_command` to verify clean compilation.
   - Objective 5: Record verdict (APPROVE or REJECT) in `handoff.md` and notify parent.

2. **Build Compilation (`npm run build`)**:
   - Command: `npm run build`
   - Output:
     ```
     ▲ Next.js 16.1.1 (Turbopack)
     - Environments: .env
     Creating an optimized production build ...
     ✓ Compiled successfully in 17.7s
     Collecting page data using 9 workers ...
     ✓ Generating static pages using 9 workers (46/46) in 584.6ms
     Finalizing page optimization ...
     Exit code: 0
     ```
   - Build status: **PASSED**. Clean compilation with 0 TypeScript/Turbopack errors.

3. **Empirical Test Suite Execution (`scripts/challenger_m3_2_empirical_test.mjs`)**:
   - Command: `node scripts/challenger_m3_2_empirical_test.mjs`
   - Test count: **95 PASSED, 6 FAILED** (Total 101 assertions).
   - Verbatim Test Failure Logs:
     ```
     Testing Template: Luxury Jewelry (AURUM HAUTE JOAILLERIE) (slug: website-trang-suc-cao-cap)
       Step 7: Testing Mobile mode (414px device frame)...
         [PASS] Mobile frame container width <= 414px — clientWidth: 392px
         [FAIL] Mobile frame container zero horizontal overflow — scrollWidth: 397px, clientWidth: 392px (diff: 5px)
         -> Verifying section-by-section horizontal overflow inside mobile frame:
         [PASS] Section #jewelry-hero zero horizontal overflow — scrollWidth: 392px, clientWidth: 392px (diff: 0px)
         [PASS] Section #jewelry-categories zero horizontal overflow — scrollWidth: 392px, clientWidth: 392px (diff: 0px)
         [FAIL] Section #jewelry-flagship zero horizontal overflow — scrollWidth: 397px, clientWidth: 392px (diff: 5px)
         [PASS] Section #jewelry-gia-lab zero horizontal overflow — scrollWidth: 392px, clientWidth: 392px (diff: 0px)
         [PASS] Section #jewelry-bridal zero horizontal overflow — scrollWidth: 392px, clientWidth: 392px (diff: 0px)
         [PASS] Section #jewelry-boutiques zero horizontal overflow — scrollWidth: 392px, clientWidth: 392px (diff: 0px)

     Testing Template: Sports Balls (MOLTEN SPORT VN) (slug: website-ban-bong-the-thao)
       Step 7: Testing Mobile mode (414px device frame)...
         [PASS] Mobile frame container width <= 414px — clientWidth: 392px
         [FAIL] Mobile frame container zero horizontal overflow — scrollWidth: 414px, clientWidth: 392px (diff: 22px)
         -> Verifying section-by-section horizontal overflow inside mobile frame:
         [PASS] Section #sport-hero zero horizontal overflow — scrollWidth: 392px, clientWidth: 392px (diff: 0px)
         [FAIL] Section #sport-products zero horizontal overflow — scrollWidth: 414px, clientWidth: 392px (diff: 22px)
         [PASS] Section #sport-pressure-lab zero horizontal overflow — scrollWidth: 392px, clientWidth: 392px (diff: 0px)
         [PASS] Section #sport-guarantees zero horizontal overflow — scrollWidth: 392px, clientWidth: 392px (diff: 0px)
         [PASS] Section #sport-footer zero horizontal overflow — scrollWidth: 392px, clientWidth: 392px (diff: 0px)
     ```

4. **DOM Forensic Bounding Rect Diagnosis (`scripts/diagnose_sport_overflow.mjs`)**:
   - For `#sport-products`:
     ```json
     {
       "secScroll": 414,
       "secClient": 392,
       "overflows": [
         {
           "tag": "DIV",
           "className": "flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200 self-start",
           "offsetWidth": 244,
           "scrollWidth": 242,
           "clientWidth": 242,
           "rectRight": 1177.625,
           "secRight": 1156,
           "diff": 21.625,
           "text": "Tất Cả Bóng Đá Bóng Rổ Bóng Chuyền"
         },
         {
           "tag": "BUTTON",
           "className": "px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer text-slate-600 hover:text-slate-900",
           "offsetWidth": 66,
           "scrollWidth": 66,
           "clientWidth": 66,
           "rectRight": 1172.625,
           "secRight": 1156,
           "diff": 16.625,
           "text": "Bóng Chuyền"
         }
       ]
     }
     ```
   - Target lines in `components/common/modal/LiveWebsiteSimulator.tsx`:
     - Line 4988:
       ```tsx
       <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
       ```
     - Line 3613:
       ```tsx
       <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
       ```

5. **CTA and Lead Generation Modal Invocations**:
   - Primary CTAs ("ĐẶT MẪU NÀY", "ĐẶT LỊCH VIP", "GIỮ SỐ NGAY", "Mua Ngay") across all 4 templates successfully trigger `onOpenContactModal()`, opening `OrderDepositModal` (100k VietQR + Zalo) with zero runtime exceptions or console errors.

---

## 2. Logic Chain

1. **Objective 2 Criterion**:
   The authoritative objective requires:
   *"Confirm that scrollWidth <= clientWidth (zero horizontal overflow) on mobile preview frames for Fashion, Jewelry, SIM, and Sports balls."*

2. **Simulated Device Frame vs Browser Viewport Mechanism**:
   In `DevicePreviewModal`, the user previews websites in a simulated mobile device frame (`width: 414px`). However, the host browser window on a desktop computer has a viewport width >= 640px (e.g. 1920px).

3. **Tailwind CSS Media Query Leakage**:
   Tailwind CSS responsive modifiers like `sm:flex-row` evaluate against the host window (`window.innerWidth >= 640px`), NOT the dimensions of the simulated frame container (414px).
   Worker M3 recognized this architecture in their handoff report:
   > *"Because LiveWebsiteSimulator runs inside desktop, tablet (768px), and mobile (390px) simulated device frames within DevicePreviewModal, pure CSS @media (max-width: 768px) media queries do not trigger reliably when the parent iframe or container is scaled. Designed all 4 templates using responsive isMobileView ? '...' : '...' conditional styling..."*

4. **Failure to Apply `isMobileView` Condition in Sections 10 & 12**:
   Despite the stated architectural principle, Worker M3 omitted `isMobileView` on the section headers of:
   - **Sports Balls (`#sport-products`, Line 4988)**:
     Hardcoded `<div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">`. On desktop preview, `sm:flex-row` forces the title (250px) and the 4 filter tab buttons ("Tất Cả", "Bóng Đá", "Bóng Rổ", "Bóng Chuyền", 244px) into a single horizontal row. The combined width of 510px exceeds the 392px container width, pushing the filter tabs 21.625px outside the container (`scrollWidth: 414px > clientWidth: 392px`).
   - **Luxury Jewelry (`#jewelry-flagship`, Line 3613)**:
     Hardcoded `<div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">`. On desktop preview, `sm:flex-row` forces the title and 4 filter tab buttons ("Tất Cả", "Nhẫn Nữ", "Dây Chuyền", "Lắc Tay & Bông Tai") side-by-side, causing a 5px horizontal overflow (`scrollWidth: 397px > clientWidth: 392px`).

5. **Impact and Severity**:
   Because `scrollWidth > clientWidth`, horizontal overflow is empirically present in the mobile preview frames for both Luxury Jewelry and Sports Balls, failing the zero-overflow gate criterion.

---

## 3. Caveats
- Real Viewport Mobile (Native 390px): When loaded directly on a native mobile browser (where `window.innerWidth < 640px`), `sm:flex-row` does not activate, so the title and tabs stack vertically in `flex-col`. The overflow only occurs when users or reviewers view the mobile device frame inside `DevicePreviewModal` on a desktop/laptop browser (which is the primary user-facing preview interface of Nemark Digital).
- Implementation Fix: Because Challenger is strictly review-only (`Key Constraints: Review-only — do NOT modify implementation code`), no code edits were made to `LiveWebsiteSimulator.tsx`. The required fix is straightforward: change line 3613 and line 4988 to use `isMobileView ? 'flex-col items-start' : 'flex-col sm:flex-row sm:items-end'` and add `flex-wrap` / `max-w-full overflow-x-auto` to the filter tab containers.

---

## 4. Conclusion
- **Verdict: REJECT**
- **Rationale**:
  1. `npm run build` compiles cleanly (Exit code 0).
  2. All CTA clicks properly invoke `onOpenContactModal` with zero exceptions.
  3. Interactive domain features (GIA 4Cs Valuation Lab, Smart Size Advisor, SIM Filter/Installment Engine, Ball Bounce Simulator) function properly.
  4. **FAILING GATE**: Objective 2 is violated due to persistent horizontal overflow on simulated mobile preview frames in `components/common/modal/LiveWebsiteSimulator.tsx`:
     - Section `#sport-products`: 22px horizontal overflow (`scrollWidth: 414px, clientWidth: 392px`).
     - Section `#jewelry-flagship`: 5px horizontal overflow (`scrollWidth: 397px, clientWidth: 392px`).
- **Required Action for Worker M3**:
  1. In `components/common/modal/LiveWebsiteSimulator.tsx` line 3613 (`#jewelry-flagship`):
     Replace:
     ```tsx
     <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
     ```
     With:
     ```tsx
     <div className={`flex ${isMobileView ? 'flex-col items-start' : 'flex-col sm:flex-row sm:items-end'} justify-between gap-4 mb-8`}>
     ```
  2. In `components/common/modal/LiveWebsiteSimulator.tsx` line 4988 (`#sport-products`):
     Replace:
     ```tsx
     <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
     ```
     With:
     ```tsx
     <div className={`flex ${isMobileView ? 'flex-col items-start' : 'flex-col sm:flex-row sm:items-end'} justify-between gap-4 mb-8`}>
     ```
  3. Add `flex-wrap` or `max-w-full overflow-x-auto` on the filter tab wrappers (lines 3624 and 4999) to protect narrow viewports.

---

## 5. Verification Method
1. **Run Empirical Challenger Stress Harness**:
   ```bash
   node scripts/challenger_m3_2_empirical_test.mjs
   ```
2. **Inspect Specific Overflow Elements**:
   ```bash
   node scripts/diagnose_sport_overflow.mjs
   ```
3. **Invalidation Condition**:
   The rejection is invalidated only when re-running `node scripts/challenger_m3_2_empirical_test.mjs` yields 0 failures and confirms `scrollWidth <= clientWidth` across all sections in Desktop, Tablet, and Mobile preview modes.
