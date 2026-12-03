# Verify: maharishi-markandeshwar-university-online (Maharishi Markandeshwar (Deemed to be University)), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m03)
**Site record:** `lib/data.ts:4443-4555` (MCA block `:4497-4506`); no profile programmes.MCA; no MCA page-content JSON
**Official sources read today:** https://online.mmumullana.org/view-program/online-master-of-computer-application (Angular app, rendered with Obscura `--obey-robots`; robots.txt has no disallow) and the MCA brochure https://online.mmumullana.org/assets/pdf/mca.pdf (plain GET, robots checked). The slug ending "-applications" renders the portal home page, so the singular slug is the programme page.
**Regulators:** UGC-DEB register copy fetched 2026-12-03 from https://deb.ugc.ac.in/Home/HEI_Prog_List (mode column). NAAC not checked on naac.gov.in. nirfindia.org returns 403 (blocked), not used.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict | MATCH/FIX/UNCLEAR |
|---|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | Online MCA programme page on online.mmumullana.org, plus MCA brochure PDF | https://online.mmumullana.org/view-program/online-master-of-computer-application | 2026-12-03 | FOUND | `:4447` officialUrl https://online.mmumullana.org | MATCH | MATCH |
| 2 | Fee | Indian Civilian: Sem I to IV Rs. 25,000 each; "Total Fee" Rs. 1,00,000. One-time registration fee 500 INR (non-refundable). Brochure: "Annual Fees" Indian Rs. 50,000 (consistent) | https://online.mmumullana.org/view-program/online-master-of-computer-application ; https://online.mmumullana.org/assets/pdf/mca.pdf | 2026-12-03 | FOUND | `:4499` fees "₹1.0L"; no feePlans.mca, no programFees.mca | MATCH (total printed by the university; add a feePlans.mca row like the MBA one) | MATCH |
| 3 | Duration | "2 Years (4-Semester)". Maximum duration not printed for the MCA | https://online.mmumullana.org/assets/pdf/mca.pdf | 2026-12-03 | FOUND | `:4500` "2 Yrs" | MATCH | MATCH |
| 4 | Eligibility | Passed BCA / B.Sc. (CS) / B.Sc. (IT) / B.E. or B.Tech (CSE or IT) or equivalent; or any graduation "preferably with Mathematics at 10+2 level or at Graduation Level". No-maths candidates take compulsory bridge courses. No % printed | https://online.mmumullana.org/view-program/online-master-of-computer-application ; https://online.mmumullana.org/assets/pdf/mca.pdf | 2026-12-03 | FOUND | `:4477` top-level "Bachelor's degree of at least three years in any discipline ..." (MBA rule); no MCA-specific eligibility | DIFFERS → FIX (MCA pages must not use the MBA any-discipline rule) | FIX |
| 5 | Specialisations | None. Four elective slots (Elective I to IV, three options each); no named specialisation | https://online.mmumullana.org/assets/pdf/mca.pdf | 2026-12-03 | FOUND | `:4498` specs ["General"] | MATCH | MATCH |
| 6 | Curriculum | Semester 1 to 4 subject lists, electives and bridge course printed (see JSON) | https://online.mmumullana.org/assets/pdf/mca.pdf | 2026-12-03 | FOUND | none | MISSING ON OUR SITE | FIX |
| 7 | Project / internship | Sem 2 "Project-I"; Sem 3 "Industry Internship Viva-Voce"; Sem 4 "Industrial Project" OR coursework with "Project-II" | https://online.mmumullana.org/assets/pdf/mca.pdf | 2026-12-03 | FOUND | `:4504` internshipType template | MISSING ON OUR SITE (template line replaced by the printed facts) | FIX |
| 8 | Learning method | Live interactive instructor-led sessions; pre-recorded audio-video lectures; discussion forum; regular webinars and live classes; e-content; dedicated course mentor; virtual labs | https://online.mmumullana.org/assets/pdf/mca.pdf ; https://online.mmumullana.org/view-program/online-master-of-computer-application | 2026-12-03 | FOUND | none | MISSING ON OUR SITE | FIX |
| 9 | Exam mode | "AI-powered Online Proctored Examinations"; "Computer-based online proctored examinations" | https://online.mmumullana.org/assets/pdf/mca.pdf | 2026-12-03 | FOUND | `:4469` examMode "Online" | MATCH | MATCH |
| 10 | Career support | Career assistance and exclusive virtual job fairs; professional mentorship; hand-holding by student relationship managers. Page also markets placement %, recruiter count and highest package: not recorded | https://online.mmumullana.org/assets/pdf/mca.pdf | 2026-12-03 | FOUND | `:4501-4505` template roles/topCompanies/careerOutcome | NOT PUBLISHED for employers and outcome claim → FIX (hide R5 lines) | FIX |
| 11 | UGC-DEB 2026-27 | Row 12367: 2026-27, July, Online(OL), Maharishi Markandeshwar, MCA. Also 505 (2025-26 OL), 7027 (2024-25 Online Entitled) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | `:4468` approvals "UGC DEB" | MATCH | MATCH |
| 12 | NAAC | not checked (naac.gov.in not read) | - | 2026-12-03 | NOT FOUND | `:4466` "A++" | n/a | n/a |

**Counts:** MATCH 6 · DIFFERS 1 · MISSING ON OUR SITE 3 · NOT PUBLISHED 1 · UNCLEAR 0 · n/a 1

Template lines checked on every MCA block: R5 template lines (roles, topCompanies, internshipType "Industry project and virtual internship", careerOutcome "recognised for corporate hiring"). None is printed by the university; R5 hides them on MCA pages.

## Notes
- The brochure prints "NIRF 2024 71st" and the page prints "93% Over All Placement", "42 Lac Highest Package". None recorded (NIRF category not stated; placement figures are university-wide marketing).
- Bridge-course semester placement comes from a two-column PDF table; the brochure footnote is clear that the bridge course applies only to students with no maths or computer background and does not count towards marks.
- No MCA entry exists in data/university-profiles/maharishi-markandeshwar-university-online.json.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Fee (small uni): print the university's own total Rs 1,00,000 with Rs 25,000 per semester and the Rs 500 one-time registration fee as an extra, via feePlans.mca, same shape as the MBA plan at `:4451-4458`. No sum is computed by us.
- Eligibility: MCA pages print the MCA rule above, sourced. The top-level any-discipline MBA rule must not reach MCA pages.
- Specs: keep ["General"]; electives go into the guide as text only.
- Exam mode "Online" is sourced (brochure); keep.
- R5 template lines hidden on MCA pages; guide states the printed project and internship items.
- Guide-ready: yes.
- No rows were added to audits/QUESTIONS-FOR-RISHI.md (no UNCLEAR verdicts).
