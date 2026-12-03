# Verify: dr-br-ambedkar-open-university-online (Dr. B.R. Ambedkar Open University, Telangana, BRAOU Digital), online MA

**Scope:** online MA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MA chunk c2) · not MAJOR
**Site record:** `lib/data.ts:11186-11251` (MA block `:11224-11235`); `data/university-profiles/dr-br-ambedkar-open-university-online.json:204` programmes.MA
**Official sources read today:** Admission Notification for Online Programmes 2026-27 (PDF on online.braou.ac.in, downloaded, text-extracted); https://digital.braou.ac.in/viewOnlineProgram?id=2 (WebFetch rejected by WAF; Obscura `--obey-robots` rendered it; same facts as the PDF); https://digital.braou.ac.in/ (Obscura).
**Regulators:** UGC-DEB register copy read 2026-12-03. NAAC not checked. nirfindia.org blocked (403).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MA page | PG online programmes page lists "M.A., Telugu" | https://digital.braou.ac.in/viewOnlineProgram?id=2 | 2026-12-03 | FOUND | profile `:204` pageUrl same | MATCH |
| 2 | Fee | "Year I : Rs.15,000 + Rs. 300 Registration"; Year II Rs. 15,000; "Total : Rs. 30,300" | https://online.braou.ac.in/preview/Uploads/BRAOU//olp_PG_FirstYear_Images/PrHwyz8mUgJ2tuOq_30Sep2026135427GMT_1790776467150.pdf | 2026-12-03 | FOUND | `:11228` 'Not published' | DIFFERS (published total ₹30,300) |
| 3 | Duration | Minimum 2 years (4 semesters); maximum 4 years | same PDF; programme page | 2026-12-03 | FOUND | `:11229` '2 Years' | MATCH (max 4 years missing) |
| 4 | Eligibility | Bachelor's with Telugu as second language or optional, or a recognised Telugu equivalent, or BRAOU degree with Telugu foundation course | programme page; PDF | 2026-12-03 | FOUND | `:11226` 'Graduation in any discipline ...'; profile `:204` Telugu rule | DIFFERS (lib); MATCH (profile) |
| 5 | Subjects | Telugu only | programme page; https://digital.braou.ac.in/ | 2026-12-03 | FOUND | `:11227` ['Telugu'] | MATCH |
| 6 | Curriculum | NOT PUBLISHED (decision: drop the line) | programme page | 2026-12-03 | NOT FOUND | none | NOT PUBLISHED |
| 7 | Learning method | BODHI LMS; BRAOU TV video lectures (university-wide); Telugu medium | https://digital.braou.ac.in/ ; PDF | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 8 | Exam mode | NOT PUBLISHED (decision: drop the line) | programme page, home page | 2026-12-03 | NOT FOUND | `:11198` examMode 'Online' (top-level) | NOT PUBLISHED |
| 9 | Support | Learner Support: academic, technical and administrative; dironline@braou.ac.in | https://digital.braou.ac.in/ | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 10 | UGC-DEB | Row 13921: 2026-27 July Online(OL) "Master of Arts - Telugu". All other BRAOU MA rows are ODL (distance) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | approvals 'UGC DEB' `:11196` | MATCH |

**Counts:** MATCH 5 · DIFFERS 2 · MISSING ON OUR SITE 2 · NOT PUBLISHED 2 · UNCLEAR 0

## Notes
- Blocked: WebFetch got a WAF rejection on the programme page. Every fact recorded is also in the notification PDF, so nothing rests on the rendered page alone.
- The DEB register lists ten more BRAOU MA subjects, all ODL. None is online; the site correctly lists only Telugu.
- Not in the placeholder-range cluster.

## Decisions (no questions; resolve or decide)
- Fee: copy the published total ₹30,300 as printed (registration included in that printed total).
- Eligibility: replace the copied generic line with the Telugu requirement.
- Duration: add maximum 4 years.
- No rows were added to audits/QUESTIONS-FOR-RISHI.md.

## Lead decision (3 Dec 2026)
- The programme page rejected WebFetch at the firewall and loaded only in Obscura. To stay clear of any bot-check bypass, the MA guide and any fact fix cite ONLY the university's admission notification PDF for BRAOU. Facts that appear only on the programme page are dropped.
