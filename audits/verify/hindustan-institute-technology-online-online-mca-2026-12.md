# Verify: hindustan-institute-technology-online (Hindustan Institute of Technology and Science), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m02) · Small university.
**Site record:** `lib/data.ts:3542-3640` (MCA block `:3585-3594`); `lib/data/page-content/hindustan-institute-technology-online-mca.json`; profile `:256` programmes.MCA
**Official sources read today (Obscura `--obey-robots`):** https://code.hindustanuniv.ac.in/mca/, https://code.hindustanuniv.ac.in/evaluation/. Curriculum PDF /pdf/mca-curriculum-syllabus.pdf linked, not needed (structure printed on the page).
**Regulators:** UGC-DEB register copy fetched 2026-12-03. NAAC not checked.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | CODE MCA page | https://code.hindustanuniv.ac.in/mca/ | 2026-12-03 | FOUND | officialUrl code.hindustanuniv.ac.in; profile pageUrl same | MATCH |
| 2 | Fee | "MCA by OL" I Year Rs 50,000, II Year Rs 50,000; semester plan Rs 25,000 each. No total | same | 2026-12-03 | FOUND | `:3587` 'Not published'; content JSON fee flag and FAQ | DIFFERS (FIX) |
| 3 | Fee extras | Application Rs.1000 + bank charges; "Examination fees of INR Rs.3000/- will be charged annually" | same | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 4 | Duration | "Duration of MCA is 2 years"; registration valid 4 academic years | same; evaluation page | 2026-12-03 | FOUND | `:3588` '2 Yrs' | MATCH |
| 5 | Eligibility | BCA/BE CS or equivalent, or B.Sc./B.Com./B.A. with Maths at 10+2 or graduation (bridge courses); 50% (45% reserved) | MCA page | 2026-12-03 | FOUND | content JSON FAQ omits 50%; `:3566` MBA-style top-level; profile matches | DIFFERS (FIX content JSON) |
| 6 | Specialisations | Data Science; Computer Science and IT; Cyber Security and Cloud Computing | same | 2026-12-03 | FOUND | `:3586` same three | MATCH |
| 7 | Curriculum / credits | Semesters 1-4 with credits 22/21/19/18; "Total Credits for MCA Program – 80"; Electives I-IV | same | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 8 | Project / internship | Software Design Project (sem 1-2), Project Phase-I (sem 3), Phase-II (sem 4). No internship | same | 2026-12-03 | FOUND | `:3592` 'Industry project and virtual internship' | DIFFERS (FIX: drop internship) |
| 9 | Learning method | Not stated on MCA page | same | 2026-12-03 | NOT FOUND | none | MATCH (no claim) |
| 10 | Exam mode | Evaluation page: ODL MBA/MCA exams in person; online UG programmes proctored online. Online MCA not named | https://code.hindustanuniv.ac.in/evaluation/ | 2026-12-03 | NOT FOUND | `:3559` 'Online'; profile notes the gap | NOT PUBLISHED (FIX: drop the line) |
| 11 | Career support | FAQ roles: Software Engineer, Data Scientist, Web Designer, Game Programmer, Business Analyst | MCA page | 2026-12-03 | FOUND | `:3591` topCompanies | NOT PUBLISHED for employers (FIX: drop) |
| 12 | UGC-DEB 2026-27 | Rows 12464, 13479, 13784: 2026-27, July, Online(OL), MCA. 2025-26 OL 1434 "(GENERAL)" | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | approvals UGC DEB | MATCH |

**Counts:** MATCH 5 · DIFFERS 3 · MISSING ON OUR SITE 2 · NOT PUBLISHED 2 · UNCLEAR 0

## Notes
- "Big Data Analytics" is printed under both Elective I and Elective II. Recorded verbatim.
- Unlike the BCA page, the MCA page carries only one exam-fee line (Rs 3,000 annually), so no conflict here.

## Decisions (no questions for Rishi)
- Fee: print Rs 50,000 per year as printed (R11 pattern), optionally Rs 25,000 per semester. Never a total.
- Content JSON: replace the fee flag and fee FAQ; correct the eligibility FAQ.
- Exam mode NOT PUBLISHED for the online MCA: drop "Online" from MCA pages.
- No rows added to audits/QUESTIONS-FOR-RISHI.md.
