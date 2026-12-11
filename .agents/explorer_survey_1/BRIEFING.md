# BRIEFING — 2026-09-06T18:03:30Z

## Mission
Investigate Requirement R1: Fix blurriness and stuttering in the "1000+ Dự án tiêu biểu" carousel in `components/homepage/project/Project.tsx` and related CSS. Formulate root cause analysis and exact code modifications for razor-sharp rendering on Desktop & Mobile while maintaining smooth coverflow motion.

## 🔒 My Identity
- Archetype: explorer
- Roles: Carousel Blurriness Explorer
- Working directory: c:\Users\Administrator\Desktop\landing_page\.agents\explorer_survey_1
- Original parent: 549ea0e0-7487-4431-80e8-4561daa46896
- Milestone: Phase 1 - Requirement R1 Exploration

## 🔒 Key Constraints
- Read-only investigation — do NOT implement directly in source code
- Files for content delivery, Messages for coordination
- Handoff must follow the 5-component structure (Observation, Logic Chain, Caveats, Conclusion, Verification Method)

## Current Parent
- Conversation ID: 549ea0e0-7487-4431-80e8-4561daa46896
- Updated: 2026-09-06T18:03:30Z

## Investigation State
- **Explored paths**:
  - `components/homepage/project/Project.tsx`: Component architecture, Swiper setup, inline styling, JSX CSS block.
  - `public/projects/*`: Binary header inspections revealed high-res PNG/JPEG assets (768x1376 up to 1280x3102).
  - `lib/websiteData.ts`: 12 project templates configured with local images and slugs.
  - `messages/vi.json`: Vietnamese i18n keys for "1000+ Dự án tiêu biểu từ Nemark".
  - Git history (`git log -p components/homepage/project/Project.tsx`): Commit `d1fedfea` specifically introduced the problematic GPU layers (`translate3d(0,0,0)`, `perspective: 1000px`, `backface-visibility: hidden`, `will-change: transform`).
- **Key findings**:
  1. Inner card has conflicting inline styles: `perspective: 1000px`, `backfaceVisibility: 'hidden'`, `transform: 'translate3d(0,0,0)'`.
  2. Subpixel antialiasing & ClearType are disabled by `backface-visibility: hidden`, causing blurry text.
  3. `roundLengths: true` is missing in Swiper, causing fractional subpixel layout positioning (`-1023.67px`) which blurs GPU layers.
  4. Global `will-change: transform` on all 12 images saturates GPU VRAM (~180MB) and thrashes texture caches, causing swipe stuttering.
  5. Image scroll offset uses `calc(-100% + 350px)` instead of `calc(-100% + 467px)` for the 3:4 aspect container, cutting off 116px of footer content.
  6. Lack of `image-rendering: -webkit-optimize-contrast` / `crisp-edges` causes soft bilinear resampling on downscaled UI screenshots.
- **Unexplored areas**: None. Complete root causes and solution formulated.

## Key Decisions Made
- Confirmed file location is `components/homepage/project/Project.tsx` (App Router setup without root `src/` directory).
- Designed complete drop-in replacement with refined Swiper coverflow, `roundLengths={true}`, cleaned-up DOM, and targeted hover CSS.

## Artifact Index
- `c:\Users\Administrator\Desktop\landing_page\.agents\explorer_survey_1\DISPATCH.md` — Initial dispatch prompt
- `c:\Users\Administrator\Desktop\landing_page\.agents\explorer_survey_1\BRIEFING.md` — Agent briefing & memory
- `c:\Users\Administrator\Desktop\landing_page\.agents\explorer_survey_1\progress.md` — Liveness and task progress
- `c:\Users\Administrator\Desktop\landing_page\.agents\explorer_survey_1\handoff.md` — Self-contained handoff report
