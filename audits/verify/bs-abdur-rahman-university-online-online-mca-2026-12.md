# Verify: bs-abdur-rahman-university-online (B.S. Abdur Rahman Crescent Institute of Science and Technology, CDOE), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m00) · Not a major university.
**Site record:** `lib/data.ts:7460-7516` (officialUrl `:7463`, naac `:7471`, examMode `:7474`, top-level eligibility `:7480`, MCA block `:7499-7508`); `lib/data/page-content/bs-abdur-rahman-university-online-mca.json` (hub content JSON); `lib/content.ts:4137` MCA entry; `data/university-profiles/bs-abdur-rahman-university-online.json:186` programmes.MCA (captured before today; not re-verifiable today).
**Official sources tried today:** https://online.crescent-institute.edu.in/mca , `/`, `/mba`, `/faq`, `/mca-eligiblity`, `/mca-syllabus`: every URL on the online host returns HTTP 500 (server error "Failed to lookup view"), three attempts with an honest UA. https://crescent.education/ links "Online MBA / MCA" to that same host. The distance host (distance.crescent-institute.edu.in) answers but covers ODL, not the online MCA. **BLOCKED (site down).**
**Regulators:** UGC-DEB full register copy fetched 2026-12-03. NAAC not checked.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | crescent.education links "Online MBA / MCA" to the online host; the host returns HTTP 500 | https://crescent.education/ ; https://online.crescent-institute.edu.in/mca | 2026-12-03 | BLOCKED | `:7463` officialUrl online host | MATCH (URL); content not readable |
| 2 | Fee | Not readable | same | 2026-12-03 | BLOCKED | `:7501` 'Not published'; hub JSON says no fee published | MATCH (nothing printed) |
| 3 | Duration | Not readable today | same | 2026-12-03 | BLOCKED | `:7502` '2 Yrs'; hub JSON 'two-year ... four semesters' | UNSOURCED TODAY (decision below) |
| 4 | Eligibility | Not readable today | same | 2026-12-03 | BLOCKED | hub JSON faqs[1] template "bachelor's degree with mathematics or computer science"; top-level `:7480` 'Graduation with 50% marks' | FIX (remove the hub JSON template rule) |
| 5 | Specialisations | Not readable | same | 2026-12-03 | BLOCKED | `:7500` ['General'] | MATCH (General is a valid core track; DEB 2022-24 rows read "MCA (GENERAL)") |
| 6 | Curriculum | Not readable | same | 2026-12-03 | BLOCKED | `lib/content.ts:4137` sem1-sem4 lists | FIX (cannot verify today: stop printing) |
| 7 | Exam mode | Not readable | same | 2026-12-03 | BLOCKED | `:7474` 'Online' | FIX (R1 neutral line) |
| 8 | Career support / employers | Not readable | same | 2026-12-03 | BLOCKED | `:7505` topCompanies 8 employers; `:7506` internship line | FIX (drop, unsourced) |
| 9 | UGC-DEB 2026-27 | Row 11353: 2026-27, July, Online(OL), B.S. Abdur Rahman Crescent Institute of Science and Technology, MCA. Also ODL row 12550 (2026-27). 2025-26 OL row 3650 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | hub JSON ugcDeb | MATCH |
| 10 | Name in hub JSON | n/a | - | 2026-12-03 | - | hub JSON writes "B.S. Abdur Rahman Crescent Institute of Science and" (name truncated) in tldr, hero, ugcDeb, redFlags, faqs | FIX (use the full name) |
| 11 | NAAC | not checked | - | - | NOT CHECKED | `:7471` 'A+' | - |

**Counts:** MATCH 4 · FIX 6 · BLOCKED/unsourced today 1 · UNCLEAR 0

## Decisions (R9: blocked, no guide)
- The online host is down today. No guide is written. Unsourced site values are handled by suppression: content.ts syllabus, employer list, internship line, the hub JSON eligibility template and the exam-mode claim stop printing on MCA pages.
- Duration "2 years": keep only the DEB-backed programme existence; the two-year figure is the standard MCA length and the profile capture recorded it, but it was not readable today. Writers keep '2 Yrs' as is (no change proposed) and do not add new duration copy.
- DEB: online MCA row 11353 for 2026-27 exists, so no gating.
- Re-run this sheet when the host returns; profile `:186` holds earlier captures (eligibility with CGPA 5.0/50%, CPGEE test) that must be re-confirmed before use.
- The hub JSON's truncated university name is a copy defect; fix it.
- No rows added to audits/QUESTIONS-FOR-RISHI.md.
