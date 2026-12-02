# Verify: yenepoya-university-online (Yenepoya Online), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep)
**Site record:** `lib/data.ts:2047-2128` (MBA block `:2073-2082`) · **Live pages:** https://edifyedu.in/universities/yenepoya-university-online and `/mba` (not re-fetched)
**Official sources:** https://onlineyenepoya.com/ and MBA pages /programs/online-mba-finance, -healthcare-management, -data-science-and-analytics, -marketing-and-finance, -public-administration, -strategic-accounting-and-taxation, -international-finance (all rendered today); https://www.yenepoya.edu.in/ (main site).
**Prior work:** `audits/verify/fees-mku-mumbai-mysore-yenepoya-amitymca-2026-11-27.md` row 4 (same fee finding; site still unchanged).
**Regulators:** DEB register (downloaded today), NAAC xlsx as on 14-08-2025, nirfindia.org (BLOCKED: 403).

| # | Fact | Site now (file:line) | Official source says | Source URL | Checked | Found | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Online portal | No officialUrl in record | yenepoya.edu.in links "ONLINE COURSES" and "Online Program" to https://onlineyenepoya.com/ | https://www.yenepoya.edu.in/ | 2026-11-28 | FOUND | MISSING ON OUR SITE (officialUrl) |
| 2 | Fee total | pd.fees '₹120K – ₹120K' (`:2075`); feeMin 60000, feeMax 200000 (`:2061-2062`) | Domestic: "Yearly Fee Plan ₹ 25,000", "Total Fee Plan ₹ 50,000" on Finance, Healthcare, Data Science and Analytics, Marketing and Finance, Public Administration, Strategic Accounting and Taxation pages | https://onlineyenepoya.com/programs/online-mba-finance | 2026-11-28 | FOUND | DIFFERS (portal total Rs 50,000; we show Rs 1,20,000 and a 60K to 2L range) |
| 3 | Fee, International Finance (ACCA) | Not on record | "₹ 25,000 + ₹ 27000*" yearly; "₹ 50,000 + ₹ 54000*" total (the * is an ACCA affiliation fee, per the 27 Nov sheet) | https://onlineyenepoya.com/programs/online-mba-international-finance | 2026-11-28 | FOUND | MISSING ON OUR SITE (copy as printed; do not add the two parts) |
| 4 | Exclusions | Not shown | "One-time registration fee: ₹1,500"; examination fee per year Rs 3,000 (Indian and SAARC), $50 (international) | https://onlineyenepoya.com/programs/online-mba-finance | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 5 | International fee | Not shown | "$ 417" yearly, "$ 833" total | same | 2026-11-28 | FOUND | MISSING ON OUR SITE (optional) |
| 6 | EMI | `:2063` emiFrom 2500 | "EMI starting ₹3,210/month*" (₹4,475/month on the ACCA page) | same | 2026-11-28 | FOUND | DIFFERS (2,500 vs 3,210) |
| 7 | Duration | `:2076` '2 Yrs' | "2 Years | 4 Semesters"; "Live Online Classes" | https://onlineyenepoya.com/ | 2026-11-28 | FOUND | MATCH |
| 8 | Eligibility | `:2064` 'Graduation with 50% marks from recognized university' | Bachelor's of at least 3 years in any stream from a UGC-recognised university, "minimum aggregate of 50%" or equivalent grade; 5% relaxation for SC/ST; final-semester students eligible | https://onlineyenepoya.com/programs/online-mba-finance | 2026-11-28 | FOUND | MATCH (relaxation and final-semester clause MISSING ON OUR SITE) |
| 9 | Exam mode | `:2058` examMode 'Online' | FAQ "Can I take the examination from anywhere?" answer: "Yes, online proctored examinations will be conducted." | same | 2026-11-28 | FOUND | MATCH (online proctored, from anywhere) |
| 10 | Specialisations | `:2074` 3: Finance, Marketing, Human Resource Management | 11 MBA pages: Finance; Marketing; Human Resource Management; Healthcare Management; Data Science and Analytics; Marketing and Finance; Marketing and Human Resource Management; Human Resource Management and Finance; Public Administration; Strategic Accounting and Taxation ("Accredited by CPA"); International Finance (ACCA) | https://onlineyenepoya.com/ (links under /programs/online-mba-*) | 2026-11-28 | FOUND | DIFFERS (8 offerings missing on our site) |
| 11 | Tagline | `:2066` 'Brand Management + Retail Management + International Marketing + IMC + Services Marketing' | None of these is an MBA specialisation on the portal | https://onlineyenepoya.com/ | 2026-11-28 | FOUND | DIFFERS (tagline describes electives we cannot source) |
| 12 | Page titles on portal | n/a | Several spec pages carry the title "Online MBA in General Management" (Finance, Data Science, ACCA) and one carries "Marketing and Human Resource Management" (Strategic Accounting) | https://onlineyenepoya.com/programs/online-mba-finance | 2026-11-28 | FOUND | UNCLEAR (portal template titles; use the H1, not the title) |
| 13 | UGC-DEB 2026-27 | `:2057` 'UGC DEB' | "Yenepoya", Deemed, Karnataka, 2026-27, July, Online(OL), MASTER OF BUSINESS ADMINISTRATION | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 14 | NAAC | `:2055` 'A+' | Yenepoya (Deemed to be University): A+, cycle 2, CGPA 3.47, declared 10-08-2022 (xlsx row 195) | NAAC xlsx as on 14-08-2025 | 2026-11-28 | FOUND | MATCH |
| 15 | NIRF | `:2054` nirf 999 | nirfindia.org 403. Portal: "Ranked 95th in NIRF 2023 Rankings" (no category) | https://www.nirfindia.org/Rankings/2023/UniversityRanking.html | 2026-11-28 | BLOCKED | UNCLEAR |
| 16 | Hirers | `:2079` Infosys, Wipro, Amazon, IBM, ... Max Healthcare | Not printed on the MBA pages read | https://onlineyenepoya.com/programs/online-mba-finance | 2026-11-28 | NOT FOUND | DIFFERS (unsourced) |

**Counts (first word of the verdict column):** MATCH 5 (rows 8 also note a gap) · DIFFERS 5 (rows 2, 6, 10, 11, 16) · MISSING ON OUR SITE 4 (rows 1, 3, 4, 5) · UNCLEAR 2 (rows 12, 15)

## Questions

- Rs 50,000 total for a two-year MBA is unusually low. It is printed identically on 7 pages, and the 27 Nov sheet found the same. Publish as printed with the verify directive, or confirm with the university first?
- The ACCA elective prints "₹ 50,000 + ₹ 54000*". Show it exactly that way (two parts, no sum)?
