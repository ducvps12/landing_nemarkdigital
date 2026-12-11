# BRIEFING — 2026-09-07T01:04:00+07:00

## Mission
Investigate Requirement R2: Build the full interactive simulator interface for the Korean TOPIK website (KR SEOUL K-ACADEMY) in `src/components/LiveWebsiteSimulator.tsx`, replacing the fallback pricing table. Produce an architectural plan, component specifications, and handoff report.

## 🔒 My Identity
- Archetype: explorer
- Roles: survey, architectural design, UI/UX specification, code investigation
- Working directory: c:\Users\Administrator\Desktop\landing_page\.agents\explorer_survey_2
- Original parent: 549ea0e0-7487-4431-80e8-4561daa46896
- Milestone: Requirement R2 Korean TOPIK Interactive Simulator Investigation

## 🔒 Key Constraints
- Read-only investigation — do NOT implement production source code changes (only report and specs in own folder)
- Must read ORIGINAL_REQUEST.md first
- Self-contained handoff.md with 5 components
- Handoff must preserve device switching PC/Tablet/Mobile, 100k deposit modal, VietQR, Zalo hotline

## Current Parent
- Conversation ID: 549ea0e0-7487-4431-80e8-4561daa46896
- Updated: 2026-09-07T00:58:32+07:00

## Investigation State
- **Explored paths**:
  - `c:\Users\Administrator\Desktop\landing_page\.agents\ORIGINAL_REQUEST.md`
  - `components/common/modal/LiveWebsiteSimulator.tsx` (real path, no `src/`)
  - `components/common/modal/DevicePreviewModal.tsx`
  - `lib/websiteData.ts` (slug `website-tieng-han-topik`)
  - `public/projects/tieng-han-topik.png` (inspected directly: full blueprint)
  - `components/homepage/project/Project.tsx`
  - `messages/vi.json`
- **Key findings**:
  - Root cause of generic fallback: `LiveWebsiteSimulator.tsx` has unused Korean state at lines 86-88 but lacked the `if (slug.includes('tieng-han') || slug.includes('topik') || slug.includes('korean'))` block, dropping into fallback lines 1828-1905.
  - "Bản Vẽ Full" `tieng-han-topik.png` was thoroughly analyzed for all components: Topbar, Header, Hero K-Wave, 3 Featured Courses, Right Hero card, and Footer.
  - Tested build: `npm run build` succeeds (exit code 0, 46 static/dynamic routes).
- **Unexplored areas**: None. Complete specification and proposed code chunk ready.

## Key Decisions Made
- Extracted exact UI spec matching `tieng-han-topik.png` 100%.
- Created full drop-in code block in `proposed_korean_section.tsx`.
- Formulated self-contained 5-component handoff report in `handoff.md`.

## Artifact Index
- DISPATCH.md — Dispatch log
- BRIEFING.md — Situational awareness
- progress.md — Liveness heartbeat
- handoff.md — Final investigation report
- proposed_korean_section.tsx — Drop-in implementation code chunk for builder
