# Verify: vit-university-online (Vellore Institute of Technology), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m04) · **MAJOR: fees are Rishi's. DO NOT CHANGE, list differences only.**
**Site record:** `lib/data.ts:5243-5310` (MCA block `:5293-5301`); profile programmes.MCA (pageUrl null)
**Official sources read today:** https://programmes.vitonline.in/master-of-computer-application ; https://vitonline.in/mca/ ; https://vitonline.in/elective-baskets-mca/ ; curriculum PDF https://vitonline.in/wp-content/uploads/2026/08/AC_27.11.24_Online_MCA_One_Page_Curriculum.pdf (polite_get, robots obeyed). Brochure sits behind an OTP form, not used.
**Regulators:** UGC-DEB register fetched 2026-12-03. NAAC not checked.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | Programme page on programmes.vitonline.in; academics pages on vitonline.in | https://programmes.vitonline.in/master-of-computer-application | 2026-12-03 | FOUND | profile pageUrl null; `:5248` vitonline.in | MISSING ON OUR SITE (pageUrl) |
| 2 | Fee | "PROGRAMME FEE ₹1,60,000"; application ₹1,200. Same page's payment table: ₹1,40,000 (full / 2 / 4 instalments) | same | 2026-12-03 | FOUND (conflicting) | `:5295` '₹1.6L' | MATCH on headline (MAJOR: note only, no change) |
| 3 | Duration | "24 Months, Mixed Mode (Recorded + Live Sessions)" | same | 2026-12-03 | FOUND | `:5296` '2 Yrs' | MATCH |
| 4 | Eligibility | Computing degree with 50% (45% SC/ST), or any 3-year bachelor's with 50% and maths at 10+2/graduation | same | 2026-12-03 | FOUND | `:5265` 'Graduation with 50% marks...' | DIFFERS (maths rule missing) |
| 5 | Specialisations | AI and ML or Cyber Security by 20 credits from that basket; General basket too | curriculum PDF; elective baskets page | 2026-12-03 | FOUND | `:5294` 11 specs | DIFFERS (8 not offered) |
| 6 | Curriculum | 80 graded credits: core 40, electives 28, project 12; 2-credit maths bridge; course lists in JSON | curriculum PDF | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 7 | Project | OLMCA699 Project 12 credits; Seminar in Sem IV; internship not stated | curriculum PDF; programme page | 2026-12-03 | FOUND | `:5300` 'Industry project and virtual internship' | DIFFERS (internship not stated) |
| 8 | Learning method | Live 1 hr/week/subject plus recorded; weekday or weekend batch; V-PROPEL lab | programme page | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 9 | Exam mode | FAT "conducted in centres in offline mode"; 20 centres; 30/70 weighting | programme page | 2026-12-03 | FOUND | `:5259` 'Exam Centre' | MATCH |
| 10 | Career support | Emeritus recorded career sessions; VIT makes no job commitment; alumni network | programme page | 2026-12-03 | FOUND | `:5299` 8 employers | NOT PUBLISHED for our list (drop) |
| 11 | UGC-DEB 2026-27 | Row 11266: 2026-27, July, Online(OL), MCA. Also 2352, 10079, 9829, 794, 10610 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | approvals 'UGC DEB' | MATCH |
| 12 | NAAC | not checked | - | 2026-12-03 | NOT FOUND | `:5256` 'A++' | not checked |

**Counts:** MATCH 4 · DIFFERS 3 · MISSING ON OUR SITE 3 · NOT PUBLISHED 1 · UNCLEAR 0 (fee conflict decided; NAAC not checked)

## Notes
- The ₹1,40,000 payment table carries instalment dates from Aug 2025 to Aug 2026, so it looks stale. Both figures are official and on one page, so neither is "confirmed" here.
- The landing page's semester layout omits Computer Organization, which the Academic Council curriculum PDF lists as core.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Fee (MAJOR): FIX-LOG note (two figures on one page). No change.
- Eligibility: MCA-specific printed rule with the maths condition.
- Specs: keep AIML, Cybersecurity (relabel "Cyber Security", keep URL) and General. Remove Data Science, IoT, Full Stack Development, Cloud Computing, Blockchain Technology, Data Analytics, Software Engineering and Game Development; 301 each to the MCA hub.
- Curriculum: print the PDF's course groups, not semester placement.
- Internship: reword to "Project (12 credits) and Seminar". Employer list: drop.
- Profile pageUrl: set to the programmes.vitonline.in URL (data only, never a visible link).
- Guide-ready: yes. No rows added to audits/QUESTIONS-FOR-RISHI.md.
