# Verify: jamia-hamdard-online (Jamia Hamdard, New Delhi), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m02) · Small university (not on the major list).
**Site record:** `lib/data.ts:8255-8360` (MCA block `:8340-8351`, eligibility `:8345`); profile `:207` programmes.MCA. No MCA content JSON.
**Official sources read today:** CDOE Prospectus 2026-27 https://www.jamiahamdard.ac.in/uploads/files/Prospectus_FINAL_Version_1st_September_2026_(Digital).pdf (pages rendered to images: printed pp. 21, 22, 57-60, 70); https://www.jamiahamdard.ac.in/uploads/files/Details_of_ODL_and_Online_Programmes_of_CDOE,_JH_2026.pdf; https://www.jamiahamdardonline.ac.in/eligibility-criteria; https://www.jamiahamdardonline.ac.in/programs. The MCA programme page https://www.jamiahamdardonline.ac.in/programme/master-in-computer-application-mca-online-mode returns an empty body.
**Regulators:** UGC-DEB register copy fetched 2026-12-03. NAAC not checked.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MCA listing | "Master in Computer Application (MCA) - Online mode" | https://www.jamiahamdardonline.ac.in/programs | 2026-12-03 | FOUND | officialUrl jamiahamdard.ac.in | MATCH |
| 2 | Fee | Prospectus p.21: MCA "Per Semester fees" ₹22,500 (₹500 admission, ₹2,000 exam included). Details PDF: ₹21,750 "Total Fee with Registration" | Prospectus p.21; Details PDF | 2026-12-03 | FOUND (conflicting) | `:8342` '₹87.5K' (no source) | DIFFERS (FIX: suppress; conflict, not printed) |
| 3 | Duration | Four semesters, programme code 667 | Prospectus p.21 | 2026-12-03 | FOUND | `:8343` '2 Yrs' | MATCH |
| 4 | Eligibility | Prospectus and Details PDF: "Bachelor's Degree in any Discipline". Portal: B.Tech/BCA/B.Sc with Maths at 10+2 or graduation, 50% | Prospectus p.21; https://www.jamiahamdardonline.ac.in/eligibility-criteria | 2026-12-03 | FOUND (conflicting) | `:8345` portal rule; profile same | DIFFERS (FIX: conflict, not printed) |
| 5 | Specialisations | None named; programme electives inside the structure | Prospectus pp.57-60 | 2026-12-03 | FOUND | `:8341` ['General'] | MATCH |
| 6 | Curriculum / credits | Sem 1-4 papers; credits 26/28/28/18 = "100 Credits" | Prospectus pp.57-60 | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 7 | Project / internship | Sem 4 MCA 401 "Dissertation/Industrial Project" (18 credits) | Prospectus p.60 | 2026-12-03 | FOUND | `:8349` 'Industry project and virtual internship' | DIFFERS (FIX: official wording) |
| 8 | Learning method | Not stated for online learners | Prospectus | 2026-12-03 | NOT FOUND | none | MATCH (no claim) |
| 9 | Exam mode | Online programmes: proctored exams "through the LMS on Qurio portal"; 8.30 a.m. to 8.30 p.m.; 3 hours | Prospectus p.70 | 2026-12-03 | FOUND | `:8275` 'Online' | MATCH |
| 10 | Career support | Not stated | Prospectus | 2026-12-03 | NOT FOUND | `:8348` topCompanies | NOT PUBLISHED (FIX: drop) |
| 11 | UGC-DEB 2026-27 | Row 12305: 2026-27, July, Online(OL), MCA. 2025-26 OL 2489 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | approvals UGC DEB | MATCH |

**Counts:** MATCH 5 · DIFFERS 3 · MISSING ON OUR SITE 1 · NOT PUBLISHED 1 · UNCLEAR 0 (two FOUND rows conflict and are decided below)

## Notes
- The MBA shows the same pattern (prospectus ₹26,250 vs details sheet ₹25,750), already noted in the data.ts comment at `:8258-8259`.
- The prospectus p.22 lists other fees: re-appear ₹500 per paper, degree ₹1,500, migration ₹500.

## Decisions (no questions for Rishi)
- Fee: two official figures conflict (₹22,500 per semester vs ₹21,750). Not printed. '₹87.5K' has no source: suppress through the existing path so the hub shows the counsellor line.
- Eligibility: prospectus ("any discipline") and portal (Maths, 50%) conflict. Not printed: remove the `:8345` rule from MCA display.
- Exam mode FOUND: keep "Online"; the guide may give the Qurio portal detail, sourced to the prospectus.
- No rows added to audits/QUESTIONS-FOR-RISHI.md.
