# Verify: bharathidasan-university-online (BDU CDOE Online), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep)
**Site record:** `lib/data.ts:3159-3215` (MBA block from `:3183`) · **Live pages:** https://edifyedu.in/universities/bharathidasan-university-online and `/mba` (not re-fetched)
**Official sources:** https://www.bduedu.in/online-mba (rendered today; Semester / Annual / Lumpsum tabs clicked); https://www.bdu.ac.in/ and https://www.bdu.ac.in/cde/programmes_offered.php (read with curl; robots.txt is empty, so allowed. The toolkit's Python client could not connect to bdu.ac.in, which the 19 Nov audit also saw as a certificate error).
**Regulators:** DEB register (downloaded today), NAAC xlsx as on 14-08-2025, nirfindia.org (BLOCKED: 403).

| # | Fact | Site now (file:line) | Official source says | Source URL | Checked | Found | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Online portal | No officialUrl in record | The BDU CDOE page links "Online Programs" and "Admission to Online Programs" to https://bduedu.in | https://www.bdu.ac.in/cde/programmes_offered.php | 2026-11-28 | FOUND | MISSING ON OUR SITE (officialUrl) |
| 2 | Fee total | pd.fees '₹91,000' (`:3185`); feeMin 60000, feeMax 200000 (`:3172-3173`) | Indian students, every tab: "Total fees Rs. 91,000 /-" | https://www.bduedu.in/online-mba | 2026-11-28 | FOUND | MATCH on pd.fees; feeMin/feeMax DIFFER (placeholder range) |
| 3 | Semester plan | Not on record | Semester 1 "Rs. 23,500 /-"; Semesters 2, 3, 4 "Rs. 22,500 /-" each | same | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 4 | Annual plan | Not on record | Year 1 "Rs. 46,000 /-"; Year 2 "Rs. 45,000 /-" | same | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 5 | Lump sum | Not on record | Lumpsum tab shows "Total fees Rs. 91,000 /-" (no separate lump-sum discount) | same | 2026-11-28 | FOUND | MATCH |
| 6 | Extras | Not shown | "Additional processing fee for admission: Rs 500"; exam fee PG "Rs 1000/subject"; mark statement Rs 300 per semester exam; project/dissertation Rs 2000; one-time certificate fees (Rs 500, Rs 500, Rs 1000) | same | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 7 | EMI | `:3174` emiFrom 2500 | No EMI on the page | same | 2026-11-28 | NOT FOUND | DIFFERS (placeholder) |
| 8 | Duration | `:3186` '2 Years' | "2 Years Duration", 4 semesters; "8-10 Hours Commitment/ Week" | same | 2026-11-28 | FOUND | MATCH |
| 9 | Eligibility | `:3175` 'Graduation with 50% marks from recognized university' | Any UG degree of BDU or equivalent (10+2+3) including B.E./B.Tech. "with a minimum of 50% marks in Part III" | same | 2026-11-28 | FOUND | MATCH (the "Part III" wording could be added) |
| 10 | Exam mode | `:3169` examMode 'Online' | An "Examination Guidelines" heading exists; no statement of exam mode was found | same | 2026-11-28 | NOT FOUND | UNCLEAR |
| 11 | Specialisations | `:3184` 5: Finance, Human Resource Management, Marketing, Operations Management, Systems | "offers no specialization. However, several electives are available": Marketing; Finance; Human Resource; Systems; Operations. Header: "5 Electives" | same | 2026-11-28 | FOUND | DIFFERS (same five areas, but BDU calls them electives, not specialisations; spec pages imply a named specialisation on the degree) |
| 12 | UGC-DEB 2026-27 | approvals 'UGC DEB' | Bharathidasan University, 2026-27, July, Online(OL), MASTER OF BUSINESS ADMINISTRATION (an ODL MBA row also exists) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 13 | NAAC | `:3166` 'A+' | No Bharathidasan University row in the NAAC list as on 14-08-2025. BDU's own CDOE page says "Re-Accredited with A+ Grade by NAAC" (no date) | NAAC xlsx as on 14-08-2025 ; https://www.bdu.ac.in/cde/programmes_offered.php | 2026-11-28 | NOT FOUND | UNCLEAR (open as Q42 from the 19 Nov NAAC audit) |
| 14 | NIRF | `:3165` nirf 36; approvals 'NIRF #36 (University)' | nirfindia.org 403. BDU CDOE page: "36th Rank among the Indian Universities in NIRF-2025" | https://www.bdu.ac.in/cde/programmes_offered.php (university's claim only) | 2026-11-28 | BLOCKED | UNCLEAR (consistent with the university's claim; not confirmed on nirfindia.org) |
| 15 | ODL fee (separate mode) | n/a | ODL MBA (ODL44840) first-year fees by semester (Rs 7,800 / 6,300 for BDU graduates). That is the distance programme, not the online one | https://www.bdu.ac.in/cde/programmes_offered.php | 2026-11-28 | FOUND | MATCH (we correctly do not use it) |

**Counts (first word of the verdict column):** MATCH 6 (rows 2 also note a gap) · DIFFERS 2 (rows 7, 11) · MISSING ON OUR SITE 4 (rows 1, 3, 4, 6) · UNCLEAR 3 (rows 10, 13, 14)

## Questions

- BDU says its online MBA "offers no specialization", only electives. Keep five MBA spec pages, or relabel them "MBA with Finance electives" and so on?
- NAAC A+: no row in NAAC's list; only BDU's own claim. Same question as Q42.
