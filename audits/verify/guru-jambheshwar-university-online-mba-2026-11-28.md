# Verify: guru-jambheshwar-university-online (GJUS&T, Hisar), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep, 17-university batch)
**Site record:** `lib/data.ts:8733-8803` (MBA block `:8788-8797`) · **Live pages (not fetched today; file values only):** https://edifyedu.in/universities/guru-jambheshwar-university-online and https://edifyedu.in/universities/guru-jambheshwar-university-online/mba
**Official sources read today:** CDOE site ddegjust.ac.in (robots.txt 404, allow all): https://ddegjust.ac.in/Page/Index_Admission/Online%20Mode%20Admission/982 , https://ddegjust.ac.in/Page/Index_Programmes/Online%20Post%20graduate%28PG%29/909 , https://ddegjust.ac.in/Page/Index_3s/Exam%20Centre/927 , fee PDF "Fee Structure July - 2026" https://ddegjust.ac.in/Portal/Upload/Fee_Structure_page-0002_30July2026_17-23-54-47.pdf (image PDF, read by rendering page 3). The main site https://www.gjust.ac.in/ disallows ClaudeBot in robots.txt, so whether it links to ddegjust.ac.in is **BLOCKED (robots)**. The prospectus page http://ddegjust.ac.in/Page/Index_2/Prospectus/917 timed out.
**Prior work:** `audits/verify/c4-hidden-hub-fees-2026-11-28.md` row 11 (B.Com, same PDF).
**Regulators:** UGC-DEB register (fetched today; the register spells the name "Jambeshwar"); NAAC xlsx as on 14-08-2025; nirfindia.org HTTP 403.

| # | Fact | Site now (file:line) | Official source says | Source URL | Checked | Status | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online portal | No `officialUrl` | CDOE site ddegjust.ac.in ("Centre For Distance And Online Education", "Online Mode Admission"). Main-site link not checkable | https://ddegjust.ac.in/Page/Index_Admission/Online%20Mode%20Admission/982 ; https://www.gjust.ac.in/robots.txt | 2026-11-28 | FOUND (portal) / BLOCKED (main-site link) | MISSING ON OUR SITE (c4 proposes `https://www.ddegjust.ac.in`) |
| 2 | Programme name | 'MBA' | "Master of Business Administration-Human Resource (HR), Marketing (MBA)", Course-Code 81, Online. Fee PDF names it "MASTER OF BUSINESS ADMINISTRATION (General)" | https://ddegjust.ac.in/Page/Index_Programmes/Online%20Post%20graduate%28PG%29/909 ; fee PDF p.3 | 2026-11-28 | FOUND | MATCH (name variants noted) |
| 3 | Fee | `:8790` '₹60K – ₹150K'; `:8748-8749` feeMin 60000 / feeMax 150000 | "ONLINE MODE PROGRAMMES", MBA (General): 1st to 4th installment, each Tuition Fee 13500/-, Exam. Fee 1400/-, Registration/Continuation Fee 100/-, "Grand Total" 15000/-. No programme total printed | https://ddegjust.ac.in/Portal/Upload/Fee_Structure_page-0002_30July2026_17-23-54-47.pdf (p.3) | 2026-11-28 | FOUND | DIFFERS (site range far above the published 15000/- an installment) |
| 4 | Fee components | Not shown | Exam fee (1400/-) and registration/continuation (100/-) are inside each 15000/- installment | same | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 5 | EMI | `:8750` emiFrom 2500 | Not published (installments only) | same | 2026-11-28 | NOT FOUND | DIFFERS (site shows an EMI the university does not publish) |
| 6 | Duration | `:8791` '2 Years' | "2 Years" | https://ddegjust.ac.in/Page/Index_Programmes/Online%20Post%20graduate%28PG%29/909 | 2026-11-28 | FOUND | MATCH |
| 7 | Eligibility | `:8751` '50% in graduation' | "Graduation with at least 50% marks (47.5% for SC category of Haryana) from a recognized University." | same | 2026-11-28 | FOUND | MATCH (SC relaxation could be added) |
| 8 | Exam mode | `:8745` examMode 'Online' | Not stated for online programmes. The "Exam Centre" page lists centres "for conduct of Distance Education Examinations" (Feb 2024, Feb 2025) | https://ddegjust.ac.in/Page/Index_3s/Exam%20Centre/927 | 2026-11-28 | NOT FOUND (online mode not stated) | UNCLEAR |
| 9 | Specialisations | `:8789` ['Finance', 'Marketing', 'Human Resource Management', 'Operations Management', 'Data Science', 'Digital Marketing', 'International Business'] | Programme title names two: Human Resource (HR) and Marketing | https://ddegjust.ac.in/Page/Index_Programmes/Online%20Post%20graduate%28PG%29/909 | 2026-11-28 | FOUND | DIFFERS (official two: HR and Marketing; remove the other five) |
| 10 | UGC-DEB 2026-27, online | approvals 'UGC DEB' (`:8744`) | Register row 12334: 2026-27, July, Online(OL), Guru Jambeshwar University of Science and Technology, State University, Haryana, "MASTER OF BUSINESS ADMINISTRATION (GENERAL)", PG. 2025-26 Online row 3163; earlier Online (Entitled) rows title it "(HUMAN RESOURCE) (HR), (MARKETING)" | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 11 | NAAC | `:8742` 'A+' | GURU JAMBHESHWAR UNIVERSITY OF SCIENCE AND TECHNOLOGY, U-0162, cycle 4, CGPA 3.38, A+, declared 18-10-2022 | naac.gov.in xlsx as on 14-08-2025, Universities Sl 127 | 2026-11-28 | FOUND | MATCH |
| 12 | NIRF | `:8740` nirf 999; `:8741` nirfMgt 999 | nirfindia.org returned HTTP 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | n/a (site claims no rank) |

**Counts:** FOUND 9 · NOT FOUND 2 · BLOCKED 1 (plus the main-site link in row 1). Compare: MATCH 5 · DIFFERS 3 (rows 3, 5, 9) · MISSING ON OUR SITE 2 (rows 1, 4) · UNCLEAR 1 · n/a 1.

## Notes

- `forWho` (`:8755`) says "Students in Rohtak and nearby cities"; GJUS&T is in Hisar.
- A name-spelling trap: the DEB register writes "Jambeshwar", NAAC writes "Jambheshwar". A search on one spelling alone misses the other.

## Questions

1. GJUS&T prints the online MBA only as four installments of 15000/- (Grand Total each), with no programme total. Should the hub show "15000/- per installment, 4 installments" only? (https://ddegjust.ac.in/Portal/Upload/Fee_Structure_page-0002_30July2026_17-23-54-47.pdf p.3)
