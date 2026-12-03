# Verify: dr-br-ambedkar-university-online (Dr. Bhimrao Ambedkar University, Agra), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m05) · Not a major university.
**Site record:** `lib/data.ts:10665-10775` (officialUrl `:10670`, programFees `:10672` MBA only, examMode `:10688`, feeMin/feeMax `:10691-10692`, eligibility `:10694`, MCA block `:10712-10721`); profile `data/university-profiles/dr-br-ambedkar-university-online.json:176`; hub content `lib/data/page-content/dr-br-ambedkar-university-online-mca.json`.
**Official sources read today:** https://www.dbrauagracdoe.com/online-mca.html (scraping-env polite_get, robots obeyed). Brochure behind a lead form.
**Regulators:** UGC-DEB register https://deb.ugc.ac.in/Home/HEI_Prog_List (copy fetched 2026-12-03). NAAC not checked.
**Headline:** DBRAU prints a programme total of Rs 54,500. Our hub and content JSON say no fee is published, which is false. Our eligibility (45%, 40% reserved) is the MBA rule, and the profile carries an older maths rule the page no longer prints.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | "Master of Computer Applications (MCA)" on the CDOE portal | https://www.dbrauagracdoe.com/online-mca.html | 2026-12-03 | FOUND | `:10670` officialUrl; profile pageUrl same | MATCH |
| 2 | Fee | "Total Program Fee Rs. 54,500". Year 1: registration Rs 500, exam Rs 3,000, tuition Rs 24,000 (Rs 27,500). Year 2: exam Rs 3,000, tuition Rs 24,000 (Rs 27,000). FAQ repeats "total Rs. 54,500" | same | 2026-12-03 | FOUND | `:10714` 'Not published'; `:10691-10692` 0; JSON redFlags[0] and FAQ "not published" | MISSING ON OUR SITE (FIX: print ₹54,500 total as printed) |
| 3 | Duration | "2 Years (4 Sem)"; maximum not stated | same | 2026-12-03 | FOUND | `:10715` '2 Years'; JSON FAQ "2 Years." | MATCH |
| 4 | Eligibility | Any graduation stream with minimum 45% aggregate; without a Mathematics or CS background, "at least one year of prior exposure" to IT skills. No reserved-category relaxation printed | same | 2026-12-03 | FOUND | `:10694` '...45% aggregate (40% for SC, ST and OBC)' (top-level MBA rule); profile `:176` 'BCA or B.Sc. (CS/IT) or graduation with Mathematics, minimum 50% aggregate (45% reserved categories)' | DIFFERS (both) |
| 5 | Specialisations | None; Open Electives 1-5 (unnamed) | same | 2026-12-03 | FOUND | `:10713` 'General'; JSON "no named specialisation" | MATCH |
| 6 | Curriculum | Sem 1-4 course lists (see JSON) | same | 2026-12-03 | FOUND | profile curriculum [] | MISSING ON OUR SITE |
| 7 | Project | Sem 2 "Project (Summer Training)"; Sem 3 "Mini Project"; Sem 4 "Project" | same | 2026-12-03 | FOUND | `:10719` internshipType 'Not published' | MISSING ON OUR SITE |
| 8 | Learning method | "Learning Mode 100% Online"; LMS access after fee payment | same | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 9 | Exam mode | Not stated | same | 2026-12-03 | NOT FOUND | `:10688` 'Online' | NOT PUBLISHED (decision: drop the line on MCA pages) |
| 10 | Bridge courses | Not on today's page | same | 2026-12-03 | NOT FOUND | profile highlight "Bridge courses are available for graduates from non-IT backgrounds" | NOT PUBLISHED (decision: remove the profile highlight) |
| 11 | Career support | Roles listed only (Software Engineer, DevOps Specialist, Data Scientist, Systems Analyst) | same | 2026-12-03 | FOUND | topCompanies [] | MATCH |
| 12 | UGC-DEB 2026-27 | Row 13780: 2026-27, July, Online(OL), DR. B.R. AMBEDKAR UNIVERSITY, MCA. No earlier MCA row | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | JSON ugcDeb "recognition list of August 2026" | MATCH |
| 13 | NAAC | Not checked on naac.gov.in | n/a | 2026-12-03 | NOT FOUND | `:10684` 'A+' | not checked |

**Counts:** MATCH 5 · DIFFERS 1 · MISSING ON OUR SITE 4 · NOT PUBLISHED 2 · UNCLEAR 0 (plus 1 not checked)

## Notes
- Rs 54,500 is printed by the university as the total and covers tuition, exam and registration (FAQ says so). It is copied, not summed.
- The page also shows a "75% Seats Filled" banner and markets MERN, AWS/Azure/GCP skills. Not recorded as facts.
- Register row 13834 (Dr. B.R. Ambedkar Open University, Telangana, ODL) is a different university.

## Decisions (no questions for Rishi)
- Fee (small university): print ₹54,500 as the printed programme total (R2), using the existing per-programme fee path (programFees.mca and MCA.fees). Fix the content JSON red flag and fee FAQ that say no fee is published (R10).
- Eligibility: add programDetails.MCA.eligibility with today's printed rule (any stream, 45%, one year of IT exposure without maths/CS). Replace the profile's 50%/45% maths rule. Do not print the 40% reserved relaxation for MCA.
- Exam mode: drop "Online" on MCA pages. Bridge-course highlight: remove.
- Guide ready: yes.
- No rows added to audits/QUESTIONS-FOR-RISHI.md.
