# Verify: sri-venkateswara-university-online (Sri Venkateswara University, Tirupati), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep)
**Site record:** `lib/data.ts:9829-9897` (MBA block `:9854-9863`) · **Pages affected:** https://edifyedu.in/universities/sri-venkateswara-university-online and `/mba`. Live pages not fetched in this pass.
**Official sources:** https://www.svuonline.in (robots: allow all but /admin). It is linked from https://svuniversity.edu.in (home page banner for 2026-27 online admissions) and from the SVU CDOE site https://www.svucdoe.ac.in, whose "Online Programmes > M.B.A" menu points to svuonline.in. Pages read: `/online-mba`, `/online-mba/fees`, `/online-mba/eligibility`; svucdoe.ac.in `/feestuctures`.
**Regulators:** deb.ugc.ac.in/Home/HEI_Prog_List (fetched today); NAAC xlsx as on 14-08-2025; nirfindia.org HTTP 403 (BLOCKED).

| # | Fact | Site now (file:line) | Official source says | Source URL | Checked | Source | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online portal | No `officialUrl` field | SVU Online MBA, "100% online" | https://www.svuonline.in/online-mba | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 2 | Main site links to portal | n/a | svuniversity.edu.in links www.svuonline.in; svucdoe.ac.in Online Programmes menu links it too | https://svuniversity.edu.in/ ; https://www.svucdoe.ac.in/ | 2026-11-28 | FOUND | n/a |
| 3 | Fee | `:9843-9845` 0; `:9856` 'Not published' | Fee table: Semester Fee ₹15,500; Annual Fee ₹31,000; Total Fee ₹62,000; label "total Fee is including the exam fees". Fees page: international total ₹80,800 (₹20,200 a semester, ₹40,400 a year) | https://www.svuonline.in/online-mba ; https://www.svuonline.in/online-mba/fees | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 4 | Charges outside the fee | Not shown | Fees page: ₹1,000 admission processing fee for Indian students, stated separately | https://www.svuonline.in/online-mba/fees | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 5 | Conflicting fee sentence | n/a | Same MBA page body says tuition is "₹62,000 per year for Indians", against the table's ₹62,000 total | https://www.svuonline.in/online-mba | 2026-11-28 | FOUND | UNCLEAR |
| 6 | Duration | `:9857` '2 Years' | 2 Years, 4 semesters | https://www.svuonline.in/online-mba | 2026-11-28 | FOUND | MATCH |
| 7 | Eligibility | `:9846` 'Graduation in any discipline' | Any Bachelor's degree of minimum 3 years with 10+2, or equivalent. Eligibility page: no minimum percentage stated; no work experience required | https://www.svuonline.in/online-mba ; /online-mba/eligibility | 2026-11-28 | FOUND | MATCH (3-year rule could be added) |
| 8 | Exam mode | `:9840` 'Online' | Page comparison table says "Confirm examination mode with SVU" | https://www.svuonline.in/online-mba | 2026-11-28 | NOT FOUND | UNCLEAR |
| 9 | Specialisations | `:9855` ['General'] | Marketing, Finance, Human Resource Management (separate pages /online-mba/marketing, /finance, /human-resource-management) | https://www.svuonline.in/online-mba | 2026-11-28 | FOUND | DIFFERS |
| 10 | UGC-DEB online MBA, 2026-27 | `:9838` 'UGC DEB' | "Sri Venkateswara University", State University: MASTER OF BUSINESS ADMINISTRATION, Online(OL), 2026-27 July (ODL row also) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 11 | NAAC grade | `:9836` naac '' | Row r4 "SRI VENKATESWARA UNIVERSITY", Tirupati: A+, cycle 4, CGPA 3.31, declared 14-03-2023 | NAAC xlsx as on 14-08-2025 | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 12 | City | `:9832` city '' | Tirupati, Andhra Pradesh | NAAC r4 | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 13 | NIRF | `:9835` nirf 999 | nirfindia.org returned HTTP 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | UNCLEAR |

**Counts:** DIFFERS 1 · MISSING ON OUR SITE 5 · MATCH 3 · UNCLEAR 3

## Notes

- svucdoe.ac.in `/feestuctures` lists "MBA - Master of Business Administration, 2 Years (4 Semester)" at 12000 (first year) and 11000 (second year). The table sits beside the ODL UG fees and carries no mode label, so it was not used for the online MBA.
- svuonline.in is written in an admissions-marketing style (phone number, "Join 10k+ alumni") and its fees page uses phrases like "according to the fee structure provided". It is the online portal the university links, but it is not a fee notice.

## Questions

1. svuonline.in says both "₹62,000 for the entire program" and "₹62,000 per year". Which is right? Is there a signed SVU fee notice for the online MBA?
2. Use svuonline.in (linked from svuniversity.edu.in) as the official source for SVU, or wait for a fee notice on svuniversity.edu.in or svucdoe.ac.in?
