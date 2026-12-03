# Verify: vtu-online (Visvesvaraya Technological University), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m04) · Not a major university.
**Site record:** `lib/data.ts:3089-3161` (MCA block `:3124-3132`); `lib/data/page-content/vtu-online-mca.json`; no profile file
**Official sources:** BLOCKED. https://onlinedegree.vtu.ac.in/robots.txt returns HTTP 500 (re-checked today), treated as disallow, so nothing was fetched from that host. https://vtu.ac.in/?s=online+MCA was fetched (robots allows) and holds only regular-mode MCA circulars.
**Regulators:** UGC-DEB register fetched 2026-12-03 (full deb.csv; the register spells the name "Visveswaraiah"). NAAC not checked.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | Portal host blocked (robots.txt 500) | https://onlinedegree.vtu.ac.in/robots.txt | 2026-12-03 | BLOCKED | no officialUrl | NOT PUBLISHED (blocked; decided below) |
| 2 | Fee | - | - | 2026-12-03 | BLOCKED | `:3126` 'Not published'; JSON `:23`, `:63` | MATCH (not published) |
| 3 | Duration | - | - | 2026-12-03 | BLOCKED | `:3127` '2 Yrs'; JSON `:51` | NOT PUBLISHED |
| 4 | Eligibility | - | - | 2026-12-03 | BLOCKED | `:3106` MBA-style; JSON `:47` maths/CS rule | NOT PUBLISHED (drop/neutralise) |
| 5 | Specialisations | DEB names: MCA; MCA (AI and Data Science); MCA (Cyber Security and Cloud Computing) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | `:3125` General, AI & DS, Cyber Security & Cloud Computing | MATCH |
| 6 | Exam mode | - | - | 2026-12-03 | BLOCKED | `:3100` 'Online' | NOT PUBLISHED (drop) |
| 7 | Project / career | - | - | 2026-12-03 | BLOCKED | `:3130` 8 employers; `:3131` internship line | NOT PUBLISHED (drop) |
| 8 | UGC-DEB 2026-27 | Rows 11163, 4942, 4943: 2026-27, July, Online(OL). Also 2444, 212, 637 (2025-26) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | approvals 'UGC DEB' | MATCH |
| 9 | NAAC | not checked | - | 2026-12-03 | NOT FOUND | `:3097` 'B+'; JSON `:5`, `:9`, `:43` | not checked |

**Counts:** MATCH 3 · DIFFERS 0 · MISSING ON OUR SITE 0 · NOT PUBLISHED 5 · UNCLEAR 0 (NAAC not checked)

## Notes
- The MCA-only DEB extract misses VTU because of the "Visveswaraiah" spelling. The full register has six online MCA rows.
- We print NAAC B+, which is below B++. CLAUDE.md asks for a warning callout on such universities once the grade is confirmed on naac.gov.in.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Row 1: blocked, not bypassed. No guide.
- Specs and DEB: match. No gating.
- Fee: stays 'Not published'.
- Drop the MBA-style eligibility, exam-mode, internship and employer lines. Neutralise JSON `:47` (no maths/CS claim).
- NAAC B+: hand to the NAAC pass for naac.gov.in confirmation and a warning callout.
- Guide-ready: no. No rows added to audits/QUESTIONS-FOR-RISHI.md.
