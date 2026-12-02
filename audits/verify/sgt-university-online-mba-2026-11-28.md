# Verify: sgt-university-online, online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA batch, 16 universities)
**Site record:** `lib/data.ts:4496-4574` (MBA block `:4531-4540`). No `officialUrl`, `feeVerifiedOn` or `feeBreakdown`/`feePlans` entry. **Hub:** https://edifyedu.in/universities/sgt-university-online/mba (not fetched today).
**Official sources read:** https://sgtonline.in/mba, the brochure PDF https://sgtonline.in/assets/files/online-mba-brochure-2026-July.pdf (linked from that page) and https://sgtonline.in/sgt-online-scholarships-emi-support.html. Robots allows both agents. The main site https://sgtuniversity.ac.in/ links "SGT" to https://sgtonline.in/.
**Regulators:** UGC-DEB register (fetched today; listed as "Shree Guru Gobind Singh Tricentenary University"); NAAC xlsx as on 14-08-2025 (re-downloaded today); NIRF BLOCKED.

| # | Fact | Site now (lib/data.ts) | Official source says | Source URL | Checked | Found | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Online portal | No `officialUrl` field | sgtonline.in, the CDOE portal, linked from sgtuniversity.ac.in | https://sgtuniversity.ac.in/ | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 2 | Fee, total | `:4533` fees '₹0.5L – ₹3.0L' | Brochure fee table (India & SAARC, INR): MBA, 4 Sem, Reg Fee One time 1000, Course Fee Sem-wise 35,000, "Program Total Fees" 1,41,000. International (USD): 20 / 525 / 2,120. MBA page: "₹ 35,000 Per semester" | brochure p.2 ; https://sgtonline.in/mba | 2026-11-28 | FOUND | DIFFERS (publish Rs 1,41,000 as the university's own total) |
| 3 | Fee components | Not shown | One-time registration fee ₹1,000 and ₹35,000 a semester (brochure). FAQ: re-appear fee "₹500 per failed subject". Scholarships apply "only on Tuition Fees" (percentages, not to be published) | brochure ; MBA page ; scholarships page | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 4 | EMI | `:4512` emiFrom 2500 | Scholarships & EMI page offers EMI and auto-debit EMI but prints no amount | https://sgtonline.in/sgt-online-scholarships-emi-support.html | 2026-11-28 | FOUND (no amount) | DIFFERS (site shows an EMI amount the university does not publish) |
| 5 | Duration | `:4534` '2 Yrs' | "2 years (4 Semesters)", Mode "Fully Online" | https://sgtonline.in/mba | 2026-11-28 | FOUND | MATCH |
| 6 | Eligibility | `:4513` 'Graduation with 50% marks from recognized university' | "Any Graduation"; FAQ: bachelor's degree in any discipline from a recognized university. No percentage printed | same | 2026-11-28 | FOUND | DIFFERS (no 50% rule published) |
| 7 | Exam mode | `:4507` examMode 'Online' | Brochure: "Online Exams - Secure exams from home." | brochure p.4 | 2026-11-28 | FOUND | MATCH (online, from home) |
| 8 | Specialisations | `:4532` ['Finance', 'Marketing', 'Human Resource Management', 'Data Science & AI', 'International Finance & Accounting (ACCA)', 'Supply Chain & Logistics', 'Cyber Security', 'Pharmaceutical Management'] | Brochure "TOTAL SPECIALIZATIONS ON OFFER: 08": Artificial Intelligence; Marketing Management; Digital Marketing; Human Resource Management; Business Analytics; Finance Management; Health Care Management; Hospital Administration. The web page lists the same minus Artificial Intelligence. "Students can choose two specializations" | brochure p.3 ; MBA page | 2026-11-28 | FOUND | DIFFERS (ACCA, Supply Chain, Cyber Security, Pharma and Data Science & AI are not offered; Digital Marketing, Business Analytics, Health Care Management, Hospital Administration and AI are missing) |
| 9 | Tagline | `:4515` 'Minor in AI in Business (GenAI for Finance) in every MBA; EY DS track available as upgrade' | Not on the MBA page or brochure. Semester I has a core course "AI for Business" | MBA page ; brochure | 2026-11-28 | NOT FOUND | DIFFERS |
| 10 | UGC-DEB 2026-27 | approvals 'UGC DEB' | "MASTER OF BUSINESS ADMINISTRATION", Online(OL), 2026-27, Session July; Private University. Also Online 2025-26 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 11 | NAAC | `:4504` 'A+' | Row 130: SHREE GURU GOBIND SINGH TRICENTENARY UNIVERSITY, cycle 1, CGPA 3.33, A+, declared 12-10-2023 | NAAC xlsx (naac.gov.in, as on 14-08-2025) | 2026-11-28 | FOUND | MATCH |
| 12 | NIRF | `:4503` nirf 999 (none claimed) | nirfindia.org robots.txt returns HTTP 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | n/a |
| 13 | City / state | `:4500-4501` city '', state '' | NAAC address: Budhera, Gurugram-Badli Road, Gurugram, Haryana | NAAC xlsx row 130 | 2026-11-28 | FOUND | MISSING ON OUR SITE (Gurugram, Haryana) |

**Counts:** MATCH 4 · DIFFERS 5 · MISSING ON OUR SITE 3 · not verifiable 1

## Notes

- The MBA page says SGT is admitting its "first-ever Online MBA batch". Any alumni, salary or placement claim on the hub has no source. `:4535-4537` roles, salary and topCompanies are the GLS clone values.
- The brochure is the July 2026 edition.

## Questions

1. Rebuild the SGT MBA record from sgtonline.in (Rs 1,41,000 total, 8 specialisations) and retire the cloned GLS-style spec pages (ACCA, Cyber Security, Pharma, Supply Chain, Data Science & AI)? Hub: https://edifyedu.in/universities/sgt-university-online/mba
