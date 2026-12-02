# Verify: dr-babasaheb-ambedkar-open-university-online, MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA batch, 16 universities)
**Site record:** `lib/data.ts:3353-3435` (MBA block `:3378-3387`). No `officialUrl`, `feeVerifiedOn` or `feeBreakdown`/`feePlans` entry. **Hub:** https://edifyedu.in/universities/dr-babasaheb-ambedkar-open-university-online/mba (not fetched today).
**Headline:** DBAOU does **not** offer an online MBA. Its MBA is an Open and Distance Learning (ODL) programme only. The rows below record the ODL MBA as printed, and say so.
**Official sources read:** https://baou.edu.in/courses/MBA (ODL MBA page) and https://baouonline.edu.in/index.php/post-graduate-programmes (the university's online-mode PG list). Robots allows both agents on both hosts (no robots.txt, HTTP 404).
**Regulators:** UGC-DEB register (fetched today); NAAC xlsx as on 14-08-2025 (re-downloaded today); NIRF BLOCKED.

| # | Fact | Site now (lib/data.ts) | Official source says | Source URL | Checked | Found | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Online MBA exists? | MBA listed in `programs` (`:3376`) and presented as an online programme; `examMode: 'Online'` | Online PG list: MA (English), MA (Gujarati), MA (Sociology), MCA, MCOM, MLIS, MAJMC. **No MBA.** The MBA page heading reads "Post Graduate (Open & Distance Learning)" | https://baouonline.edu.in/index.php/post-graduate-programmes ; https://baou.edu.in/courses/MBA | 2026-11-28 | FOUND | DIFFERS (site calls an ODL programme online) |
| 2 | UGC-DEB 2026-27 | approvals 'UGC DEB' | "MASTER OF BUSINESS ADMINISTRATION", mode "Open and Distance Learning (ODL)", 2026-27, Session July. DBAOU's 10 Online(OL) rows for 2026-27 do not include an MBA | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | DIFFERS (entitled for ODL, not online) |
| 3 | Portal | No `officialUrl` field | ODL MBA page https://baou.edu.in/courses/MBA ; online programmes portal https://baouonline.edu.in (linked from baou.edu.in as "Post Graduate(OL)") | https://baou.edu.in/courses/MBA | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 4 | Fee | `:3380` fees '₹30K – ₹30K' | ODL MBA: "Course Fee Rs. 7,500/- Per Semester". No total printed | https://baou.edu.in/courses/MBA | 2026-11-28 | FOUND | DIFFERS |
| 5 | EMI | `:3369` emiFrom 2500 | No EMI printed | https://baou.edu.in/courses/MBA | 2026-11-28 | NOT FOUND | DIFFERS (site shows an EMI the university does not publish) |
| 6 | Duration | `:3381` '2 Years' | "Min-Duration 2 (Years)", "Max-Duration 4 (Years)" | https://baou.edu.in/courses/MBA | 2026-11-28 | FOUND | MATCH |
| 7 | Eligibility | `:3370` 'Graduation with 50% marks from recognized university' | Any bachelor's of minimum 3 years "with at least 50% marks (45% for reserved category-SC,ST,OBC)", or CA/ICWA/CS, or a master's degree | https://baou.edu.in/courses/MBA | 2026-11-28 | FOUND | MATCH (alternatives and 45% relaxation not shown) |
| 8 | Exam mode | `:3364` examMode 'Online' | Page lists "Proposed Learner Support Centres/Examination Centres for MBA Programmes" (regional centres in Gujarat). Evaluation is continuous assignments plus semester exams | https://baou.edu.in/courses/MBA | 2026-11-28 | FOUND | DIFFERS (exam centres, not online) |
| 9 | Specialisations | `:3379` ['Finance', 'Marketing'] | "MBA Program is available in Three Specialization": Finance; HRM (Human Resource Management); Marketing | https://baou.edu.in/courses/MBA | 2026-11-28 | FOUND | DIFFERS (HRM missing) |
| 10 | NAAC | `:3361` 'A++' | Row 93: DR. BABASAHEB AMBEDKAR OPEN UNIVERSITY, cycle 1, CGPA 3.55, A++, declared 26-07-2022 | NAAC xlsx (naac.gov.in, as on 14-08-2025) | 2026-11-28 | FOUND | MATCH |
| 11 | NIRF | `:3360` nirf 999 (none claimed) | nirfindia.org robots.txt returns HTTP 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | n/a |
| 12 | City | `:3357` city '' | NAAC address: Chharodi, Ahmedabad, Gujarat | NAAC xlsx row 93 | 2026-11-28 | FOUND | MISSING ON OUR SITE (Ahmedabad) |

**Counts:** MATCH 3 · DIFFERS 6 · MISSING ON OUR SITE 2 · not verifiable 1

## Notes

- Under the mode-unverified gate this hub describes a programme that does not exist in online mode. It is the same pattern as REVA, MKU and Mumbai.
- MBA course files on the page carry codes MBA03EF/EH/EM (Finance, HRM, Marketing electives), consistent with the three specialisations.

## Questions

1. DBAOU's MBA is ODL only (register and the university's own online list agree). Noindex the online-MBA hub and its spec pages, or rewrite it as a distance MBA with an ODL warning callout? Hub: https://edifyedu.in/universities/dr-babasaheb-ambedkar-open-university-online/mba
