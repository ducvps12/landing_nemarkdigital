# Execution Plan — Nemark Digital Project Enhancements

## Overview
Address blurriness in Project.tsx carousel and implement authentic interactive simulators for KR SEOUL K-ACADEMY and remaining fallback templates, ensuring flawless build and multi-device support.

## Milestones & Phases

### Phase 0: Survey & Scope Specification
- Spawn 3 parallel Explorers:
  - Explorer 1: Inspect `Project.tsx`, Swiper coverflow configuration, CSS 3D transform properties, image attributes, Retina/HD rendering.
  - Explorer 2: Inspect `LiveWebsiteSimulator.tsx`, Korean TOPIK blueprint/data structure, existing interactive simulators (e.g. real estate, car dealership, restaurant if any), and how "Bản Vẽ Full" is structured.
  - Explorer 3: Inspect the remaining fallback simulator templates (Women's fashion, Luxury jewelry, Beautiful SIM cards, Sports balls) in `LiveWebsiteSimulator.tsx` and related mockups/assets.
- Synthesize survey findings into `PROJECT.md`.

### Phase 1: Milestone 1 (R1) — Carousel Sharpness & Smoothness (Project.tsx)
- Explorer recommendations -> Worker implementation -> Reviewers & Challenger & Auditor verification -> Gate check.
- Target: Remove GPU rasterization artifacts from perspective/translate3d/backface-visibility, add image-rendering: -webkit-optimize-contrast, crisp-edges, tune Swiper 3D coverflow parameters.

### Phase 2: Milestone 2 (R2) — KR SEOUL K-ACADEMY Interactive Simulator (LiveWebsiteSimulator.tsx)
- Worker implementation based on full blueprint -> Reviewers & Challenger & Auditor verification -> Gate check.
- Target: Topbar hotline/branches, Korean menu, Hero K-Wave, SNU courses, express TOPIK prep, interactive Hangeul placement test, mobile drawer.

### Phase 3: Milestone 3 (R3) — Remaining Simulator Fallbacks Upgrade (LiveWebsiteSimulator.tsx)
- Worker implementation for Women's fashion, Luxury jewelry, Beautiful SIM cards, Sports balls -> Reviewers & Challenger & Auditor verification -> Gate check.
- Target: Authentic industry-specific interactive layouts replacing generic 3-tier pricing fallback.

### Phase 4: Milestone 4 — E2E Multi-Device Verification & Clean Build
- Run `npm run build` with zero errors.
- Verify PC, Tablet, Mobile responsive behavior, modals (100k deposit, VietQR, Zalo hotline).
- Final review and completion report to Sentinel.
