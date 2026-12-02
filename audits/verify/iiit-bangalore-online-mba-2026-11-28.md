# Verify: iiit-bangalore-online (record ambiguous: IIIT Hyderabad vs IIIT Bangalore, Q44), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep, 17-university batch)
**Site record:** `lib/data.ts:8308-8347`. The id says Bangalore; `:8309` name 'International Institute of Information Technology Hyderabad Online', `:8311` city Hyderabad; `:8316` NAAC comment cites CGPA 3.37 valid to 20 Dec 2026 (that is IIIT Bangalore's NAAC row); `:8341` careerOutcome says "MBA from IIIT Hyderabad". · **Live page (not fetched today):** https://edifyedu.in/universities/iiit-bangalore-online/mba
**Official sources read today (robots allows all on both):** https://www.iiitb.ac.in/ , https://www.iiitb.ac.in/online-education ; https://www.iiit.ac.in/ , https://www.iiit.ac.in/academic-programmes/
**Headline finding:** **Neither IIIT offers an online MBA.** Neither has an MBA on the UGC-DEB register in any year.
**Regulators:** UGC-DEB register (fetched today); NAAC xlsx as on 14-08-2025; nirfindia.org HTTP 403.

| # | Fact | Site now (file:line) | Official source says | Source URL | Checked | Status | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | IIIT Bangalore online MBA | `:8331` programs ['MBA'] | IIITB "Online Education" page lists executive programmes only: Executive Diploma in Data Science & AI; Executive Diploma in Machine Learning & AI; Executive Program in Digital Public Infrastructure; Executive Post Graduate Certificate in Data Science & AI; Advanced Executive Program in Cybersecurity; Advanced Certification in UI/UX Design with Generative AI; Chief Technology & AI Officer Program; Professional Certificate Programme in Data Science with Generative AI; Executive Post Graduate Programme in Applied AI and Agentic AI. No MBA | https://www.iiitb.ac.in/online-education | 2026-11-28 | NOT FOUND | DIFFERS |
| 2 | IIIT Hyderabad online MBA | same | Academic programmes page lists no MBA in any mode. The nearest is an M.Tech area "Product Design and Management" | https://www.iiit.ac.in/academic-programmes/ | 2026-11-28 | NOT FOUND | DIFFERS |
| 3 | UGC-DEB, any year | `:8318` approvals 'UGC DEB'; `:8341` "UGC DEB approved MBA from IIIT Hyderabad" | International Institute of Information Technology (Telangana, deemed): only "MASTER OF SCIENCE (DATA SCIENCE)", Online(OL), rows 929 (2025-26) and 11487 (2026-27 July). IIIT Bangalore: no rows at all | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | NOT FOUND (MBA) | DIFFERS |
| 4 | Fee, duration, eligibility, exam mode, specialisations | `:8335` '₹60K – ₹150K'; `:8336` '2 Years'; `:8325` '50% in graduation'; `:8319` 'Online'; `:8334` ['General Management'] | No online MBA exists at either institute, so none of these facts has a source | n/a | 2026-11-28 | NOT FOUND | DIFFERS (all unsourced) |
| 5 | NAAC, IIIT Hyderabad | `:8316` 'A+' with comment "CGPA 3.37, valid to 20 Dec 2026" | INTERNATIONAL INSTITUTE OF INFORMATION TECHNOLOGY (Hyderabad, Gachibowli), U-0014, cycle 3, CGPA 3.51, A++, declared 19-05-2023 | naac.gov.in xlsx as on 14-08-2025, Universities Sl 406 | 2026-11-28 | FOUND | DIFFERS (record names Hyderabad but carries Bangalore's grade) |
| 6 | NAAC, IIIT Bangalore | same | INTERNATIONAL INSTITUTE OF INFORMATION TECHNOLOGY (Bangalore, Electronics City), U-0221, cycle 2, CGPA 3.37, A+, declared 21-12-2021 | naac.gov.in xlsx as on 14-08-2025, Universities Sl 184 | 2026-11-28 | FOUND | MATCH only if the record is IIIT Bangalore |
| 7 | NIRF Engineering | `:8315` nirfEng 38 | nirfindia.org returned HTTP 403 | https://www.nirfindia.org/Rankings/2025/EngineeringRanking.html | 2026-11-28 | BLOCKED | UNCLEAR (which IIIT, which year) |

**Counts:** FOUND 2 · NOT FOUND 4 · BLOCKED 1. Compare: MATCH 0 (row 6 conditional) · DIFFERS 5 (rows 1-5) · UNCLEAR 1.

## Questions

1. Neither IIIT Hyderabad nor IIIT Bangalore offers an online MBA (official programme pages and the UGC-DEB register agree). The record `iiit-bangalore-online` advertises a "UGC DEB approved MBA from IIIT Hyderabad". Should the record's MBA, its /mba hub and its spec pages be removed or noindexed? This also bears on Q44. (https://edifyedu.in/universities/iiit-bangalore-online/mba ; https://www.iiitb.ac.in/online-education ; https://www.iiit.ac.in/academic-programmes/)
