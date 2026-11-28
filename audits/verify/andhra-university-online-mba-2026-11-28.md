# Verify: andhra-university-online, online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA batch, 16 universities)
**Site record:** `lib/data.ts:4443-4495` (MBA block `:4468-4477`). No `officialUrl`, `feeVerifiedOn` or `feeBreakdown`/`feePlans` entry. **Hub:** https://edifyedu.in/universities/andhra-university-online/mba (not fetched today).
**Official sources read:** https://onlineausde.andhrauniversity.edu.in/programme-detail/mba and https://onlineausde.andhrauniversity.edu.in/examination-guidelines (robots allows both agents). https://onlineausde.andhrauniversity.edu.in/online-mba-fees now redirects to the portal home page. The main site https://www.andhrauniversity.edu.in/ links to the onlineausde subdomain only through "AU MOOCS | Registration"; no direct online-MBA link was found on its homepage.
**Regulators:** UGC-DEB register (fetched today); NAAC xlsx as on 14-08-2025 (re-downloaded today); NIRF BLOCKED.

| # | Fact | Site now (lib/data.ts) | Official source says | Source URL | Checked | Found | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Online portal | No `officialUrl` field | onlineausde.andhrauniversity.edu.in (subdomain of the university domain) | https://onlineausde.andhrauniversity.edu.in/programme-detail/mba | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 2 | Fee, total | `:4470` fees '₹62,200'; `:4462` tagline '...MBA at just ₹62,200 total' | "Fee Structure" (Indian Fees) row "Total": ₹62200 | same | 2026-11-28 | FOUND | MATCH |
| 3 | Fee components | No `feeBreakdown.mba` | Registration Fees ₹1000 (Sem 1 only); Program Fees ₹14300 each semester, total ₹57200; Examination Fees ₹1000 each semester, total ₹4000; semester totals ₹16300, ₹15300, ₹15300, ₹15300. Registration and exam fees are inside the ₹62,200 total | same | 2026-11-28 | FOUND | MISSING ON OUR SITE (add the semester amounts as printed) |
| 4 | EMI | `:4459` emiFrom 2500 | No EMI printed | same | 2026-11-28 | NOT FOUND | DIFFERS (site shows an EMI the portal does not publish) |
| 5 | Duration | `:4471` '2 Yrs' | "Duration 2 Year", 4 semesters, "Mode Online" | same | 2026-11-28 | FOUND | MATCH |
| 6 | Eligibility | `:4460` 'Graduation with 50% marks from recognized university' | Any bachelor's of minimum 3 years after 10+2 with "at least 50% marks (45% in case of candidates belonging to reserved category)" | same | 2026-11-28 | FOUND | MATCH (45% relaxation not shown) |
| 7 | Exam mode | `:4454` examMode 'Online' | "The University conducts online, proctored examinations." 70 MCQ questions of 1 mark each. Location not stated | https://onlineausde.andhrauniversity.edu.in/examination-guidelines | 2026-11-28 | FOUND | MATCH |
| 8 | Specialisations | `:4469` ['Marketing', 'Finance', 'Human Resource Management'] | "Choose From 9 In-demand Specialisations": Marketing Management, Finance Management, Human Resource Management, Digital Marketing, Business Analytics, Logistics and Supply Chain Management, Healthcare and Hospital Management, Project Management, Data Science and Analytics. Register names a plain MBA | same ; https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | DIFFERS (6 portal specialisations missing) |
| 9 | UGC-DEB 2026-27 | approvals 'UGC DEB' | "MASTER OF BUSINESS ADMINISTRATION", Online(OL), 2026-27, Session July; State University. Also an ODL MBA row for 2026-27 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 10 | NAAC | `:4451` 'A++' | Row 3: ANDHRA UNIVERSITY, cycle 4, CGPA 3.74, A++, declared 09-11-2023 | NAAC xlsx (naac.gov.in, as on 14-08-2025) | 2026-11-28 | FOUND | MATCH |
| 11 | NIRF | `:4450` nirf 23; approvals 'NIRF #23 (University)' | nirfindia.org robots.txt returns HTTP 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | n/a (University #23 unverified today) |
| 12 | City | `:4447` 'Visakhapatnam', state 'Andhra Pradesh' | NAAC address: Waltair, Visakhapatnam, Andhra Pradesh | NAAC xlsx row 3 | 2026-11-28 | FOUND | MATCH |

**Counts:** MATCH 7 · DIFFERS 2 · MISSING ON OUR SITE 2 · not verifiable 1

## Notes

- The portal advertises "₹58,000 Worth of Certifications" free with the MBA. That is a marketed value, not a fee. Do not publish it.
- University-level `feeMin` 60000 and `feeMax` 200000 (`:4457-4458`) match no published Andhra fee; the only published MBA figure is the ₹62,200 total.

## Questions

None.
