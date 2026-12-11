## 2026-09-06T18:32:00Z
You are worker_m2_fix (Korean Simulator Remediation Worker).
Your working directory is: c:\Users\Administrator\Desktop\landing_page\.agents\worker_m2_fix
The workspace directory is: c:\Users\Administrator\Desktop\landing_page
The authoritative original user request is stored at: c:\Users\Administrator\Desktop\landing_page\.agents\ORIGINAL_REQUEST.md
The project scope document is stored at: c:\Users\Administrator\Desktop\landing_page\PROJECT.md
The challenger critique report is stored at: c:\Users\Administrator\Desktop\landing_page\.agents\challenger_m2_2\handoff.md

You MUST read c:\Users\Administrator\Desktop\landing_page\.agents\ORIGINAL_REQUEST.md and c:\Users\Administrator\Desktop\landing_page\.agents\challenger_m2_2\handoff.md first.

Exclusive Write Ownership:
`components/common/modal/LiveWebsiteSimulator.tsx` (DO NOT modify any other files).

MANDATORY INTEGRITY WARNING:
DO NOT CHEAT. All implementations must be genuine. DO NOT hardcode test results, create dummy/facade implementations, or circumvent the intended task. A teamwork_preview_auditor will independently verify your work. Integrity violations WILL be detected and your work WILL be rejected.

Mission:
Apply the exact actionable remediation detailed in Section 4 of `c:\Users\Administrator\Desktop\landing_page\.agents\challenger_m2_2\handoff.md` to `components/common/modal/LiveWebsiteSimulator.tsx`:
1. Hero Grid: Replace pure Tailwind media query `lg:grid-cols-12` with `${isMobileView ? 'grid-cols-1 gap-8' : 'grid-cols-1 lg:grid-cols-12 gap-8'}`. Replace child col-spans with `${isMobileView ? 'w-full' : 'lg:col-span-7'}` and `${isMobileView ? 'w-full' : 'lg:col-span-5'}`.
2. Hero Badge K-Wave: Add `flex-wrap max-w-full text-center` and conditional font size `${isMobileView ? 'text-[10px]' : 'text-xs'}` to eliminate +90px horizontal overflow.
3. TOPIK Grid: Use `${isMobileView ? 'grid-cols-1 gap-8' : 'grid-cols-1 lg:grid-cols-2 gap-10'}`.
4. Du Học Container: Use `${isMobileView ? 'flex-col items-start' : 'flex-col md:flex-row items-center'}`.
5. Footer Grid: Use `${isMobileView ? 'grid-cols-1 gap-8' : 'grid-cols-1 md:grid-cols-3 gap-8'}`.
6. Topbar: Conditionally hide long slogan when `isMobileView` is true.
7. Verification: Run `npm run build` and `node scripts/diagnose-overflow.mjs` (or inspect DOM scrollWidth <= clientWidth) to verify zero overflow and clean compilation.
8. Write your handoff report to `c:\Users\Administrator\Desktop\landing_page\.agents\worker_m2_fix\handoff.md` and report back to parent.
