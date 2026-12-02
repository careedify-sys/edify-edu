# Verify: choudhary-charan-singh-university-online (CCSU Meerut), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep)
**Site record:** `lib/data.ts:9412-9502` (MBA block `:9438-9447`) · **Pages affected:** https://edifyedu.in/universities/choudhary-charan-singh-university-online, `/mba` and `/mba/{general, marketing, human-resource-management, finance, hospital-administration}`. Live pages not fetched in this pass.
**Official sources:** https://www.ccsuniversitycdoe.com (CCSU Centre for Distance and Online Education). ccsuniversity.ac.in is a script-rendered app; its site bundle links this domain from a home-page card. robots.txt allows all except /demo. Pages read: `/mba-ol.html` (MBA Marketing/HR/Finance, online), `/mba-hospital-administration-ol.html`, `/faqs.html`. The "Student Help Desk" link ccsuwebonline.in serves a Cloudflare challenge (BLOCKED, not bypassed).
**Regulators:** deb.ugc.ac.in/Home/HEI_Prog_List (fetched today); NAAC xlsx as on 14-08-2025; nirfindia.org HTTP 403 (BLOCKED).

| # | Fact | Site now (file:line) | Official source says | Source URL | Checked | Source | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online portal | No `officialUrl` field | Online MBA pages on ccsuniversitycdoe.com, "Mode of Learning: Online" | https://www.ccsuniversitycdoe.com/mba-ol.html | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 2 | Main site links to portal | n/a | ccsuniversity.ac.in links https://www.ccsuniversitycdoe.com/ (card in its app bundle) | https://www.ccsuniversity.ac.in/ | 2026-11-28 | FOUND | n/a |
| 3 | Fee, MBA Marketing/HR/Finance | `:9429` programFees.mba 54200; `:9440` '₹54,200 – ₹66,200'; `:9446` "₹54,200 total" | "Total Fees ₹ 54,200/-" | https://www.ccsuniversitycdoe.com/mba-ol.html | 2026-11-28 | FOUND | MATCH |
| 4 | Fee, MBA Hospital Administration | `:9440` upper end ₹66,200; `:9446` "₹66,200 for Hospital Administration" | "Total Fees ₹ 66,200/-" | https://www.ccsuniversitycdoe.com/mba-hospital-administration-ol.html | 2026-11-28 | FOUND | MATCH |
| 5 | Year-wise plan and components | Not shown (only `:9446` says totals include registration, exam and course fees) | Mkt/HR/Fin: Registration ₹200 (year 1); Exam ₹3,000 each year; Course ₹24,000 each year; Annual Fee ₹27,200 (1st year), ₹27,000 (2nd year). Hospital Admin: Registration ₹200; Exam ₹3,000 each year; Course ₹30,000 each year; Annual Fee ₹33,200 and ₹33,000 | both MBA pages | 2026-11-28 | FOUND | MISSING ON OUR SITE (annual figures as printed) |
| 6 | EMI | `:9428` emiFrom 1175 | No EMI published | both MBA pages | 2026-11-28 | NOT FOUND | DIFFERS (remove; no source) |
| 7 | Duration | `:9441` '2 Years' | Duration: 2 Years | both MBA pages | 2026-11-28 | FOUND | MATCH |
| 8 | Eligibility | `:9430` "Graduation in any discipline for PG programmes..."; `:9431` eligibilityPct 0 | Bachelor/Master degree in any discipline with 45% aggregate; 5% relaxation for SC/ST (same on both pages) | both MBA pages | 2026-11-28 | FOUND | DIFFERS |
| 9 | Exam mode | `:9423` 'Online' | Online MBA pages do not state exam mode. The FAQ says ODL exams are offline at designated centres (ODL only) | https://www.ccsuniversitycdoe.com/faqs.html | 2026-11-28 | NOT FOUND | UNCLEAR |
| 10 | Specialisations | `:9439` General, Marketing, Human Resource Management, Finance, Hospital Administration | Programme titled "MBA (Marketing/HR/Finance)". Elective groups: Human Resource Management, Marketing Management, Financial Management, International Business (two groups chosen). Separate programme: MBA in Hospital Administration | both MBA pages | 2026-11-28 | FOUND | DIFFERS (International Business missing; "General" is not a published track) |
| 11 | UGC-DEB online MBA, 2026-27 | `:9421` 'UGC DEB' | Online(OL), 2026-27 July: MASTER OF BUSINESS ADMINISTRATION and MASTER OF BUSINESS ADMINISTRATION (HOSPITAL ADMINISTRATION). Matching ODL rows also exist | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 12 | NAAC grade | `:9419` naac '' (none shown) | Row r431 "Chaudhary Charan Singh University", Meerut: A++, cycle 3, CGPA 3.66, declared 10-03-2023 | NAAC xlsx as on 14-08-2025 | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 13 | Name spelling | `:9413` 'Choudhary Charan Singh University Online' | University site and NAAC: "Chaudhary". DEB register: "Choudhary" | ccsuniversitycdoe.com footer ; NAAC r431 ; DEB | 2026-11-28 | FOUND | DIFFERS (university's own spelling is Chaudhary) |
| 14 | NIRF | `:9418` nirf 999 | nirfindia.org returned HTTP 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | UNCLEAR |

**Counts:** DIFFERS 4 · MISSING ON OUR SITE 3 · MATCH 4 · UNCLEAR 2

## Notes

- The published totals are the university's own figures, so they are used as printed. The annual figures in row 5 are also printed by the university, not computed here.
- Online syllabus printed: Semester 1 MBA 101 to 108, Semester 2 MBA 201 to 208, Semester 3 MBA 301 to 303 plus four electives and MBA 308, Semester 4 MBA 401 to 404 plus electives.

## Questions

1. Should the `/mba/general` spec page stay? CCSU sells the MBA as "Marketing/HR/Finance" with an International Business elective group and no general track. (Memory rule: General is a valid spec, so this needs Rishi's call, not a removal.)
2. Should International Business be added as a CCSU MBA specialisation?
3. Is a spelling switch to "Chaudhary" acceptable given the slug uses "choudhary" (slug would stay)?
