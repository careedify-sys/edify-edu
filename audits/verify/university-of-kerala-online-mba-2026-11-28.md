# Verify: university-of-kerala-online (University of Kerala), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep, 17-university batch)
**Site record:** `lib/data.ts:7573-7642` (MBA block `:7627-7636`) · **Live pages (not fetched today; file values only):** https://edifyedu.in/universities/university-of-kerala-online and https://edifyedu.in/universities/university-of-kerala-online/mba
**Official sources read today:**
- https://www.keralauniversity.ac.in/ugc-approved-odl-program (robots.txt 404, allow all)
- CDOE site http://www.ideku.net/ (https fails the TLS handshake; http works; robots.txt 404) and its "Prospectus-2025" PDF http://www.ideku.net/resources/Prospectus2025-26.pdf
- SDE fee sheet https://sde.keralauniversity.ac.in/sdeadmission/resources/pdf/SDEFeeStructure2025.pdf (robots.txt on that host loops on redirects; the PDF itself returned 200)
**Regulators:** UGC-DEB register (fetched today); NAAC xlsx as on 14-08-2025; nirfindia.org HTTP 403.

| # | Fact | Site now (file:line) | Official source says | Source URL | Checked | Status | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online portal | No `officialUrl` | The university site links its CDOE as http://www.ideku.net ("Centre for Distance and Online Education (CDOE) School of Di..."). No separate online-MBA portal found | https://www.keralauniversity.ac.in/ugc-approved-odl-program | 2026-11-28 | FOUND | MISSING ON OUR SITE (note: ideku.net is http only today) |
| 2 | Online MBA exists | `:7595` programs include 'MBA' | "UGC approved ONLINE programmes from the academic year 2024-2025": BBA, BCom, MCom, MBA | https://www.keralauniversity.ac.in/ugc-approved-odl-program | 2026-11-28 | FOUND | MATCH |
| 3 | Fee | `:7629` MBA fees '₹90K – ₹200K'; `:7586-7587` feeMin 90000 / feeMax 200000 | No online-MBA fee published. The CDOE Prospectus 2025-26 does not mention the MBA at all; the SDE fee sheet covers ODL UG/PG (B.Lib.I.Sc., M.Sc. Computer Science and others), no MBA | http://www.ideku.net/resources/Prospectus2025-26.pdf ; https://sde.keralauniversity.ac.in/sdeadmission/resources/pdf/SDEFeeStructure2025.pdf | 2026-11-28 | NOT FOUND | UNCLEAR (site range has no source; c4 ratchet note says the ₹90K-₹200K string is a shared placeholder) |
| 4 | EMI | `:7588` emiFrom 3750 | Not published | same | 2026-11-28 | NOT FOUND | DIFFERS (site shows an EMI the university does not publish) |
| 5 | Duration | `:7630` '2 Years' | Not published for the online MBA | same | 2026-11-28 | NOT FOUND | UNCLEAR |
| 6 | Eligibility | `:7589` '50% in graduation' | Not published for the online MBA | same | 2026-11-28 | NOT FOUND | UNCLEAR |
| 7 | Exam mode | `:7583` examMode 'Online' | Not published for the online MBA. The 2025-26 prospectus speaks of ODL exams generally; nothing MBA-specific | http://www.ideku.net/resources/Prospectus2025-26.pdf | 2026-11-28 | NOT FOUND | UNCLEAR |
| 8 | Specialisations | `:7628` ['Finance', 'Marketing', 'Human Resource Management', 'Operations Management', 'Data Science', 'Digital Marketing', 'International Business'] | Not published. DEB register names the programme "MASTER OF BUSINESS ADMINISTRATION (GENERAL)" | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | NOT FOUND | UNCLEAR (7 specs have no source; DEB title says General) |
| 9 | UGC-DEB 2026-27, online | approvals 'UGC DEB' (`:7582`) | Register row 11177: 2026-27, July, Online(OL), University of Kerala, State, Kerala, "MASTER OF BUSINESS ADMINISTRATION (GENERAL)", PG. 2025-26 Online row 3582 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 10 | NAAC | `:7580` 'A++' | UNIVERSITY OF KERALA, U-0260, cycle 3, CGPA 3.67, A++, declared 21-06-2022 | naac.gov.in xlsx as on 14-08-2025, Universities Sl 206 | 2026-11-28 | FOUND | MATCH |
| 11 | NIRF University | `:7579` nirf 25; approvals 'NIRF #25 (University)' | nirfindia.org returned HTTP 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | UNCLEAR (no year on site) |
| 12 | City | `:7576` Thiruvananthapuram; `forWho` (`:7593`) says "Students in Kochi and nearby cities" | NAAC address: Senate House Campus, Palayam, Thiruvananthapuram | naac.gov.in xlsx Sl 206 | 2026-11-28 | FOUND | DIFFERS (forWho names Kochi) |

**Counts:** FOUND 5 · NOT FOUND 6 · BLOCKED 1. Compare: MATCH 3 · DIFFERS 2 (rows 4, 12) · MISSING ON OUR SITE 1 (row 1) · UNCLEAR 6.

## Notes

- Searches of official Kerala University domains turned up only on-campus MBA notices (IMK, UIM, evening MBA). Those are a different programme and were not used.
- The CDOE home page still lists MBA notices from 2018-2020 (ODL contact classes at Palayam). These are older ODL batches.

## Questions

1. University of Kerala lists an online MBA (from 2024-25) but no official page found today gives its fee, duration, eligibility, exam mode or specialisations. Should the hub stay hidden and show the counsellor form until CDOE publishes these? (https://www.keralauniversity.ac.in/ugc-approved-odl-program ; http://www.ideku.net/)
