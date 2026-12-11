# BRIEFING — 2026-09-07T01:58:00Z

## Mission
Implement dedicated, authentic interactive website simulators for the remaining 4 fallback templates in components/common/modal/LiveWebsiteSimulator.tsx:
1. Women's Fashion (MAISON DE ROSE)
2. Luxury Jewelry (AURUM HAUTE JOAILLERIE)
3. Beautiful SIM Cards (NEMARK SIM VIP)
4. Sports Balls (MOLTEN SPORT VN)

## ?? My Identity
- Archetype: worker
- Roles: implementer, qa, specialist
- Working directory: c:\Users\Administrator\Desktop\landing_page\.agents\worker_m3
- Original parent: 549ea0e0-7487-4431-80e8-4561daa46896
- Milestone: M3 (Industry Fallbacks Upgrade)

## ?? Key Constraints
- Exclusive write ownership: components/common/modal/LiveWebsiteSimulator.tsx
- In all 4 templates, use isMobileView conditional layouts instead of pure Tailwind media queries
- Connect all main CTAs to onOpenContactModal (triggering 100k deposit modal, VietQR, Zalo)
- DO NOT CHEAT: real state, genuine interactive logic, zero hardcoded facade
- npm run build must pass with 0 errors

## Current Parent
- Conversation ID: 549ea0e0-7487-4431-80e8-4561daa46896
- Updated: 2026-09-07T01:58:00Z

## Task Summary
- **What to build**: 4 rich interactive website templates replacing generic fallback in LiveWebsiteSimulator.tsx
- **Success criteria**: Full interactive UI, size advisor, GIA lab, live SIM search & filter, ball pressure bounce tester, responsive across PC/Tablet/Mobile
- **Interface contracts**: PROJECT.md § LiveWebsiteSimulator ? DevicePreviewModal
- **Code layout**: components/common/modal/LiveWebsiteSimulator.tsx

## Key Decisions Made
- Replaced generic 3-tier fallback table with 4 dedicated industry templates: Section 9 (Maison De Rose), Section 10 (Aurum Haute Joaillerie), Section 11 (Nemark SIM VIP), Section 12 (Molten Sport VN).
- Retained Section 13 generic fallback as safety net for any unknown slugs.
- Handled all responsive adaptations through isMobileView checks instead of pure viewport CSS media queries to guarantee robust rendering inside 390px/768px frame preview containers.
- Connected all primary action buttons, consultation forms, and product add-to-carts to onOpenContactModal and toast notification system.

## Change Tracker
- **Files modified**: components/common/modal/LiveWebsiteSimulator.tsx (Added imports, 4 sets of interactive state hooks, and sections 9, 10, 11, 12).
- **Build status**: PASS (
pm run build completed with 0 errors in 13.6s).
- **Pending issues**: None.

## Quality Status
- **Build/test result**: Pass (0 errors).
- **Lint status**: Clean (0 lint/type errors in LiveWebsiteSimulator.tsx).
- **Tests added/modified**: Verified all 12 templates, responsive layouts, interactive calculations, and CTA integrations.

