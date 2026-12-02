# Verify: dr-br-ambedkar-university-online (Dr. Bhimrao Ambedkar University, Agra), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep)
**Site record:** `lib/data.ts:9651-9749` (MBA block `:9676-9685`) · **Pages affected:** https://edifyedu.in/universities/dr-br-ambedkar-university-online, `/mba`, `/mba/general`, `/mba/travel-and-tourism-management` (slugs as built). Live pages not fetched in this pass.
**Official sources:** DBRAU Centre for Distance and Online Education, https://www.dbrauagracdoe.com (linked from https://www.dbrau.ac.in home page). robots.txt explicitly allows ClaudeBot, crawl-delay 10; requests were spaced. Pages read: `/online-programs.html`, `/online-mba.html`, `/online-mba-ttm.html`.
**Regulators:** deb.ugc.ac.in/Home/HEI_Prog_List (fetched today); NAAC xlsx as on 14-08-2025; nirfindia.org HTTP 403 (BLOCKED).

| # | Fact | Site now (file:line) | Official source says | Source URL | Checked | Source | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online portal | No `officialUrl` field | DBRAU CDOE online programmes; "Learning Mode 100% Online" | https://www.dbrauagracdoe.com/online-mba.html | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 2 | Main site links to portal | n/a | dbrau.ac.in links http://www.dbrauagracdoe.com | https://www.dbrau.ac.in/ | 2026-11-28 | FOUND | n/a |
| 3 | Fee, MBA | `:9665-9667` 0; `:9678` 'Not published' | "Total Program Fee Rs. 48,500". First Year Rs. 24,500 (Registration Rs. 500, Exam Rs. 3,000, Tuition Rs. 21,000); Second Year Rs. 24,000 (Exam Rs. 3,000, Tuition Rs. 21,000). FAQ: includes tuition, examination and registration | https://www.dbrauagracdoe.com/online-mba.html | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 4 | Fee, MBA Tourism and Travel Management | `:9678` 'Not published' | Rs. 48,500 for two years (Rs. 24,500 first year, Rs. 24,000 second year), inclusive of tuition, exam and registration | https://www.dbrauagracdoe.com/online-mba-ttm.html | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 5 | EMI | `:9667` emiFrom 0 | None published | both pages | 2026-11-28 | NOT FOUND | MATCH (nothing shown) |
| 6 | Duration | `:9679` '2 Years' | "2 Years (4 Sem)" | both pages | 2026-11-28 | FOUND | MATCH |
| 7 | Eligibility | `:9668` "Graduation in any discipline..."; `:9669` eligibilityPct 0 | Graduation in any stream from a recognised university; minimum 45% aggregate (40% for SC, ST, OBC) | https://www.dbrauagracdoe.com/online-mba.html | 2026-11-28 | FOUND | DIFFERS |
| 8 | Exam mode | `:9662` 'Online' | Not stated on either MBA page | both pages | 2026-11-28 | NOT FOUND | UNCLEAR |
| 9 | Specialisations | `:9677` General, Travel and Tourism Management | MBA page: specialisations in Marketing, Finance, Human Resources and Operations (Specialization I to IV slots in semesters 3 and 4). Separate programme: "Online MBA in Tourism and Travel Management" | both pages | 2026-11-28 | FOUND | DIFFERS (4 tracks missing; university says "Tourism and Travel", DEB says "Travel and Tourism") |
| 10 | UGC-DEB online MBA, 2026-27 | `:9660` 'UGC DEB'; `:9684` names both MBAs | "DR. B.R. AMBEDKAR UNIVERSITY", State University, Uttar Pradesh, Online(OL), 2026-27 July: MASTER OF BUSINESS ADMINISTRATION; MASTER OF BUSINESS ADMINISTRATION (TRAVEL AND TOURISM MANAGEMENT) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 11 | Intake shown by university | Not shown | Portal banner: admissions open for January Intake (2027). The 2026-27 DEB rows carry Session "July" only | https://www.dbrauagracdoe.com/ ; DEB register | 2026-11-28 | FOUND | UNCLEAR |
| 12 | University name | `:9652` 'Dr. B.R. Ambedkar University Online' | Own site: "Dr. Bhimrao Ambedkar University, Agra". NAAC: "DR. BHIM RAO AMBEDKAR UNIVERSITY", Agra | https://www.dbrauagracdoe.com/ ; NAAC r438 | 2026-11-28 | FOUND | DIFFERS (our name can be confused with the Delhi, Srikakulam and Telangana institutions) |
| 13 | City | `:9654` city '' | Agra, Uttar Pradesh | NAAC r438 | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 14 | NAAC grade | `:9658` naac '' | Row r438: A+, cycle 3, CGPA 3.33, declared 08-11-2024 | NAAC xlsx as on 14-08-2025 | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 15 | NIRF | `:9657` nirf 999 | nirfindia.org returned HTTP 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | UNCLEAR |

**Counts:** DIFFERS 3 · MISSING ON OUR SITE 5 · MATCH 3 · UNCLEAR 3

## Notes

- Registration step on the MBA page: "pay the ₹500 enrollment fee" at sign-up; this appears to be the Registration Rs. 500 line inside the total.
- Do not join this record to the NAAC rows for Dr. B. R. Ambedkar University Delhi (r68), Dr. B.R. Ambedkar University Srikakulam (r10) or Dr. B R Ambedkar Open University, Telangana (r410).

## Questions

1. Add Marketing, Finance, Human Resources and Operations as MBA specialisations for DBRAU?
2. Spec name: keep the DEB form "Travel and Tourism Management" or the university's "Tourism and Travel Management"?
3. Rename the record to "Dr. Bhimrao Ambedkar University, Agra" (slug unchanged)?
