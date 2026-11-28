# Verify: university-of-mysore-online, online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA batch, 16 universities)
**Site record:** `lib/data.ts:3631-3724` (MBA block `:3656-3665`). No `officialUrl`, `feeVerifiedOn` or `feeBreakdown`/`feePlans` entry. **Hub:** https://edifyedu.in/universities/university-of-mysore-online/mba (not fetched today).
**Official sources read:** https://www.uni-mysore.in/online-mba-degree-program (labelled "MBA (Dual Specialization)" in the menu), /online-mba-finance-management-program, /online-mba-supply-chain-management-program, /online-mba-general-management-program (robots allows both agents). The main site uni-mysore.ac.in did not respond today (connection failed for both curl and Python), so I could not check that it links uni-mysore.in. The 27 Nov fee check (`audits/verify/fees-mku-mumbai-mysore-yenepoya-amitymca-2026-11-27.md`) recorded that uni-mysore.in links "University Website" to uni-mysore.ac.in.
**Regulators:** UGC-DEB register (fetched today); NAAC xlsx as on 14-08-2025 (re-downloaded today); NIRF BLOCKED.

| # | Fact | Site now (lib/data.ts) | Official source says | Source URL | Checked | Found | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Online portal | No `officialUrl` field | www.uni-mysore.in (online programmes). Link from uni-mysore.ac.in not checked today (host unreachable) | https://www.uni-mysore.in/online-mba-degree-program | 2026-11-28 | FOUND (linkage UNCLEAR) | MISSING ON OUR SITE |
| 2 | Fee | `:3658` fees '₹160K – ₹160K' | Three figures, none labelled total, per year or per semester. Main MBA page: "Fees : INR 62,625.00". Finance and Supply Chain pages: "Fees : INR 92,625.00". General Management page: "Fees : INR 202,940.00". Every page carries the banner "fee revision is currently in process!" | the four uni-mysore.in pages above | 2026-11-28 | FOUND | DIFFERS (Rs 1,60,000 appears nowhere) |
| 3 | Fee exclusions | Not shown | FAQ: "we do not charge a registration fee separately" | https://www.uni-mysore.in/online-mba-degree-program | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 4 | EMI | `:3647` emiFrom 2500 | No EMI printed | same | 2026-11-28 | NOT FOUND | DIFFERS (site shows an EMI the portal does not publish) |
| 5 | Duration | `:3659` '2 Years' | "MBA is a 2-year degree program"; maximum 4 years to clear all semesters | same | 2026-11-28 | FOUND | MATCH |
| 6 | Eligibility | `:3648` 'Graduation with 50% marks from recognized university' | "Any graduate or postgraduate" in listed streams from this or an equivalent university. FAQ: "3 years Graduation in any stream". No minimum percentage printed | same | 2026-11-28 | FOUND | DIFFERS (no 50% rule published) |
| 7 | Exam mode | `:3642` examMode 'Online' | Online MBA: "Students give exams virtually from their location and computer system." FAQ also says there is no set exam schedule (self-paced) | same | 2026-11-28 | FOUND | MATCH |
| 8 | Specialisations | `:3657` ['Logistics & Supply Chain Management', 'Operations Management', 'Human Resource Management', 'Finance', 'Marketing Management', 'Project Management'] | Main MBA page, "Areas of Specialization" (dual-specialisation MBA, pick any two): Supply Chain Management, Operations Management, Human Resource Management, Finance Management, Marketing Management, Project Management. Portal menu: General Mgmt; MBA (Dual Specialization); Human Resource Mgmt; Marketing Mgmt; Financial Mgmt; Supply Chain Mgmt; Operations Mgmt; Data Science & Business Analytics; Information Technology Business Mgmt; Entrepreneurship; Executive Leadership; Digital Marketing; Small & Medium Business Mgmt; Hospital Administration; Strategy And Leadership. Register 2026-27 entitles only: MBA, (DUAL), (FINANCE), (HUMAN RESOURCE MANAGEMENT), (MARKETING), (OPERATION), (SUPPLY CHAIN MANAGEMENT) | portal ; https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH for the six dual-track options, Project Management included (corrected 2026-11-28 after QA re-read the page; the first pass missed this list). The register entitles "MBA (DUAL)" with no standalone Project Management row, which fits a dual-track option. General and Dual are missing on our site |
| 9 | UGC-DEB 2026-27 | approvals 'UGC DEB' | 7 Online(OL) MBA rows, 2026-27, Session July (listed in row 8). Same 7 in 2025-26 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 10 | NAAC | `:3639` 'A' | Row 162: UNIVERSITY OF MYSORE, cycle 4, CGPA 3.01, A, declared 20-09-2021 | NAAC xlsx (naac.gov.in, as on 14-08-2025) | 2026-11-28 | FOUND | MATCH (grade). Declared more than 5 years ago; see Q47 in QUESTIONS-FOR-RISHI |
| 11 | NIRF | `:3638` nirf 71; approvals 'NIRF #71 (University)' | nirfindia.org robots.txt returns HTTP 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | n/a (University #71 unverified today) |
| 12 | City | `:3635` city '' | NAAC address: Crawford Hall, Mysuru, Karnataka | NAAC xlsx row 162 | 2026-11-28 | FOUND | MISSING ON OUR SITE (Mysuru) |

**Counts:** MATCH 5 · DIFFERS 3 · MISSING ON OUR SITE 3 · not verifiable 1 (row 8 corrected from DIFFERS to MATCH on 2026-11-28)

## Notes

- 9 of the 15 portal specialisations have no DEB row (for example Data Science & Business Analytics, Digital Marketing, Hospital Administration). Spec pages for those would describe programmes outside the register.
- The figures above are unchanged from the 27 Nov check.

## Questions

1. Mysore prints three unlabelled fees (Rs 62,625, Rs 92,625, Rs 2,02,940) under a "fee revision" banner. Publish the general MBA figure as printed with a verify-on-portal note, or hold the fee until the revision posts? Page: https://www.uni-mysore.in/online-mba-degree-program
2. Should spec pages be limited to the 7 DEB-entitled MBA variants?
