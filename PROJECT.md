# Project: Nemark Digital Landing Page Enhancements

## Architecture
- Framework: Next.js (React, TypeScript, Tailwind CSS, Lucide icons, Swiper.js)
- Components:
  - `components/homepage/project/Project.tsx`: Carousel for "1000+ Dự án tiêu biểu"
  - `components/common/modal/LiveWebsiteSimulator.tsx`: Interactive multi-industry website simulator
  - `components/common/modal/DevicePreviewModal.tsx`: Host modal providing viewport switching (PC, Tablet, Mobile) and trigger actions (Deposit 100k, Zalo, VietQR)
  - Assets: `public/projects/*` (screenshots and blueprints)

## Code Layout
- `components/homepage/project/Project.tsx` (Owned exclusively by Milestone 1 Worker)
- `components/common/modal/LiveWebsiteSimulator.tsx` (Owned by Milestone 2 & Milestone 3 Workers sequentially)

## Feature Inventory
Every feature from the Survey phase appears here with its assigned milestone.
| # | Feature | Description | Milestone | Source |
|---|---------|-------------|-----------|--------|
| 1 | Carousel Sharpness & Anti-Blur | Fix GPU rasterization blur from perspective, backface-visibility, translate3d, will-change; add -webkit-optimize-contrast and crisp-edges | M1 | ORIGINAL_REQUEST §R1 |
| 2 | Swiper Subpixel & Stutter Fix | Enable roundLengths, remove persistent 180MB will-change textures, correct preview offset calc | M1 | ORIGINAL_REQUEST §R1 |
| 3 | KR SEOUL K-ACADEMY Interactive UI | Build Topbar, Header, Hero K-Wave, SNU Courses, TOPIK prep, mobile drawer matching blueprint | M2 | ORIGINAL_REQUEST §R2 |
| 4 | Interactive Hangeul Placement Test | 4-question interactive test with immediate scoring and feedback | M2 | ORIGINAL_REQUEST §R2 |
| 5 | Women's Fashion (MAISON DE ROSE) | Interactive fashion layout with Smart Size & Body Fit Advisor, Flash sale, product catalog | M3 | ORIGINAL_REQUEST §R3 |
| 6 | Luxury Jewelry (AURUM HAUTE JOAILLERIE) | Interactive jewelry layout with GIA 4Cs Diamond Valuation Lab, certificate verify, flagship items | M3 | ORIGINAL_REQUEST §R3 |
| 7 | Beautiful SIM Cards (NEMARK SIM VIP) | Interactive SIM layout with Central Live Search, multi-filter engine, feng-shui sum, installment calc | M3 | ORIGINAL_REQUEST §R3 |
| 8 | Sports Balls (MOLTEN SPORT VN) | Interactive sports equipment layout with Ball Pressure & Bounce Tester Simulator | M3 | ORIGINAL_REQUEST §R3 |
| 9 | Build & Multi-Device Verification | npm run build clean, verify PC/Tablet/Mobile, zero regression on modals (100k deposit, VietQR, Zalo) | M4 | ORIGINAL_REQUEST §Acceptance Criteria |

## Milestones
| # | Name | Scope | Dependencies | Status |
|---|------|-------|-------------|--------|
| 1 | M1: Carousel Sharpness & Performance | `components/homepage/project/Project.tsx` | none | DONE (Gate passed, 0 errors) |
| 2 | M2: KR SEOUL K-ACADEMY Simulator | `components/common/modal/LiveWebsiteSimulator.tsx` (Korean section) | none | DONE (Gate passed, 76/76 tests passed, 0px overflow) |
| 3 | M3: Industry Fallbacks Upgrade | `components/common/modal/LiveWebsiteSimulator.tsx` (Fashion, Jewelry, SIM, Balls) | M2 | DONE (Gate passed, 101/101 tests passed, 0px overflow) |
| 4 | M4: Build & Multi-Device E2E Verification | Build, Typecheck, Multi-device interactions | M1, M2, M3 | DONE (Gate passed, 100% verified, exit code 0) |

## Interface Contracts
### LiveWebsiteSimulator ↔ DevicePreviewModal
- Inputs: `project` (Project object containing slug, title, category, image), `currentDevice` ('desktop' | 'tablet' | 'mobile')
- Callbacks: `onOpenContactModal` (triggers VietQR / 100k deposit modal)
- Invariant: Responsive container dimensions adapt dynamically based on `currentDevice` without layout breaking.
