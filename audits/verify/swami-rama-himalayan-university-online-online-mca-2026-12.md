# Verify: swami-rama-himalayan-university-online (Swami Rama Himalayan University, Dehradun), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m05) · Not a major university.
**Site record:** `lib/data.ts:10933-11050` (officialUrl `:10938`, programFees `:10940` MBA only, naac `:10975`, examMode `:10979`, feeMin/feeMax `:10982-10983`, eligibility `:10985`, MCA block `:11003-11012`); profile `data/university-profiles/swami-rama-himalayan-university-online.json:126`; hub content `lib/data/page-content/swami-rama-himalayan-university-online-mca.json`.
**Official sources read today:** https://srhuonline.com/mca-ol.html ; https://srhuonline.com/fee-structure.html ; https://srhuonline.com/Assesment-&-exam-regulation.html (plain GET, robots allow).
**Regulators:** UGC-DEB register https://deb.ugc.ac.in/Home/HEI_Prog_List (copy fetched 2026-12-03). NAAC not checked.
**Headline:** SRHU prints a Total Regular Fee of Rs 69,000 on both the MCA page and the fee page. Our hub and content JSON say no fee is published, which is false. Our eligibility is the MBA rule (it even names CA, CS, ICWA).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | "Online MCA (Master of Computer Applications)" | https://srhuonline.com/mca-ol.html | 2026-12-03 | FOUND | `:10938`; profile pageUrl same | MATCH |
| 2 | Fee | Indian: per semester Enrollment ₹1,000 (Sem I), Program ₹15,000, Exam ₹2,000; semester totals ₹18,000 / ₹17,000 / ₹17,000 / ₹17,000; "Total Regular Fee ₹ 69,000" | https://srhuonline.com/fee-structure.html ; https://srhuonline.com/mca-ol.html | 2026-12-03 | FOUND | `:11005` 'Not published'; `:10982-10983` 0; JSON redFlags and fee FAQ "not published" | MISSING ON OUR SITE (FIX: print ₹69,000 total regular fee as printed) |
| 3 | Discount plans | Fee page: Yearly Payment ₹67,000; One-Time ₹65,000. Summary table: MCA yearly ₹33,000, regular ₹34,500. MCA page discount box garbled | https://srhuonline.com/fee-structure.html | 2026-12-03 | FOUND | Not shown | Conflict (decision: do not print discount plans) |
| 4 | Other fees and variants | Supplementary exam ₹1,000 per course. "MCA with Internship": Total Regular Fee ₹83,000 (adds ₹7,000 apprenticeship fee in Sem I and III). International $900 total; SAARC ₹78,600 | https://srhuonline.com/fee-structure.html ; https://srhuonline.com/mca-ol.html | 2026-12-03 | FOUND | Not shown | MISSING ON OUR SITE (optional) |
| 5 | Duration | "2 Years"; four semesters; maximum not stated | https://srhuonline.com/mca-ol.html | 2026-12-03 | FOUND | `:11006` '2 Years' | MATCH |
| 6 | Eligibility | BCA / B.Sc. CS or IT / B.E. or B.Tech. CSE or IT or equivalent; OR any graduation "preferably with Mathematics at 10+2 level or at Graduation level"; at least 50% (45% reserved). Work-experience route: 2 years' experience plus a bachelor's in any discipline, preferably with maths | https://srhuonline.com/mca-ol.html | 2026-12-03 | FOUND | `:10985` MBA rule (50%/45%, CA/CS/ICWA/CMA, 2 years' work experience); profile `:126` matches official | DIFFERS (MBA-style rule) |
| 7 | Specialisations | None; Discipline Specific Electives I-IV, two options each | https://srhuonline.com/mca-ol.html | 2026-12-03 | FOUND | `:11004` 'General'; JSON "no named specialisation" | MATCH |
| 8 | Curriculum | Sem 1-3 course codes OLMCA111-OLMCA234 with electives; each semester "TOTAL ... 20" credits; Sem 4 Project Work or Research Work, 20 credits (see JSON) | https://srhuonline.com/mca-ol.html | 2026-12-03 | FOUND | profile curriculum items | MISSING ON OUR SITE as a full list |
| 9 | Project | Sem 4 "Project Work" (OLMPW241) OR "Research Work" (OLMRD241), 20 credits | https://srhuonline.com/mca-ol.html | 2026-12-03 | FOUND | `:11010` 'Not published' | MISSING ON OUR SITE |
| 10 | Learning method | "Mode of Learning Online"; CIA conducted online | https://srhuonline.com/mca-ol.html ; exam regulation page | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 11 | Exam mode | End-semester exams under "AI-Assisted Remote Proctoring"; "All assessments are conducted online" (CIA) | https://srhuonline.com/Assesment-&-exam-regulation.html | 2026-12-03 | FOUND | `:10979` 'Online' | MATCH |
| 12 | Career support | Roles listed only; no placement service on the MCA page | https://srhuonline.com/mca-ol.html | 2026-12-03 | FOUND | topCompanies [] | MATCH |
| 13 | Intake | "Admissions open for January Intake (2027)" | https://srhuonline.com/mca-ol.html | 2026-12-03 | FOUND | Not shown | MISSING ON OUR SITE (optional) |
| 14 | UGC-DEB 2026-27 | Row 12012: 2026-27, July, Online(OL), Swami Rama Himalayan University, MCA. No earlier MCA row | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | JSON ugcDeb Aug 2026 list | MATCH |
| 15 | NAAC | Not checked on naac.gov.in | n/a | 2026-12-03 | NOT FOUND | `:10975` 'A+' | not checked |

**Counts:** MATCH 6 · DIFFERS 1 · MISSING ON OUR SITE 6 · NOT PUBLISHED 0 · conflict decided 1 · UNCLEAR 0 (plus 1 not checked)

## Notes
- ₹69,000 is printed as "Total Regular Fee" on the fee page and as "Total Fee" on the MCA page. It includes the enrolment and exam fees. Copied, not summed.
- The MCA page FAQ about "other types of B.Com" is a template leftover on the official page. Not recorded.

## Decisions (no questions for Rishi)
- Fee (small university): print ₹69,000 Total Regular Fee as printed (R2). Do not print the yearly or one-time discount plans (R8: the summary table disagrees with the detailed table). Fix JSON red flag and fee FAQ (R10).
- Eligibility: add programDetails.MCA.eligibility from the MCA page (both routes). MCA pages must not show the MBA rule naming CA/CS/ICWA.
- Exam: keep "Online"; guide may say end-semester exams use AI-assisted remote proctoring, as stated by the university.
- Guide ready: yes.
- No rows added to audits/QUESTIONS-FOR-RISHI.md.
