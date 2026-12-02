# Verify: gls-university-online, online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA batch, 16 universities)
**Site record:** `lib/data.ts:3947-4025` (MBA block `:3982-3991`). No `officialUrl`, `feeVerifiedOn` or `feeBreakdown`/`feePlans` entry. **Hub:** https://edifyedu.in/universities/gls-university-online/mba (not fetched today).
**Official sources read:** https://onlineglsuniversity.ac.in/master-of-business-administration/ and https://onlineglsuniversity.ac.in/faq/ (robots allows both agents). The main site's announcement page https://www.glsuniversity.ac.in/announcement.html links "onlineglsuniversity.ac.in"; the main homepage does not.
**Regulators:** UGC-DEB register (fetched today; GLS is listed as "G.L.S. University"); NAAC xlsx as on 14-08-2025 (re-downloaded today); NIRF BLOCKED.

| # | Fact | Site now (lib/data.ts) | Official source says | Source URL | Checked | Found | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Online portal | No `officialUrl` field | onlineglsuniversity.ac.in, linked from glsuniversity.ac.in/announcement.html | https://www.glsuniversity.ac.in/announcement.html | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 2 | Fee | `:3984` fees '₹1,90,000' | "Fees ₹ 47,500 / Sem" and "Pay the fee for semester." No total, one-time, annual or EMI plan printed | https://onlineglsuniversity.ac.in/master-of-business-administration/ | 2026-11-28 | FOUND | DIFFERS (site prints a total the portal does not; Rs 1,90,000 is 47,500 x 4, a derived figure) |
| 3 | Fee exclusions | Not shown | Not printed | same | 2026-11-28 | NOT FOUND | n/a |
| 4 | EMI | `:3963` emiFrom 2500 | No EMI printed | same | 2026-11-28 | NOT FOUND | DIFFERS (site shows an EMI the portal does not publish) |
| 5 | Duration | `:3985` '2 Yrs' | "2 Years", "Total of 4 semesters" | same | 2026-11-28 | FOUND | MATCH |
| 6 | Eligibility | `:3964` 'Graduation with 50% marks from recognized university' | 10+2; graduation from a recognised university; "Minimum 50% marks in graduation (or 45% for SC/ST/OBC" category candidates) | same | 2026-11-28 | FOUND | MATCH (45% relaxation not shown) |
| 7 | Exam mode | `:3958` examMode 'Online' | FAQ: "Exams are conducted through a remote online proctoring system and can be taken from anywhere." | https://onlineglsuniversity.ac.in/faq/ | 2026-11-28 | FOUND | MATCH (remote proctored, from anywhere) |
| 8 | Specialisations | `:3983` ['Finance', 'Marketing', 'Human Resource Management', 'Data Science & AI', 'International Finance & Accounting (ACCA)', 'Supply Chain & Logistics', 'Cyber Security', 'Pharmaceutical Management'] | Programme structure shows three elective groups only: "Elective Subjects (Finance)", "(HR)", "(Marketing)". Register: "MASTER OF BUSINESS ADMINISTRATION (GENERAL)" | MBA page ; https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | DIFFERS (5 tracks have no official source; this is the GLS/SGT clone list) |
| 9 | Tagline | `:3966` 'Minor in AI in Business (GenAI for Finance) in every MBA; EY DS track available as upgrade' | Neither claim appears on the GLS MBA page | MBA page | 2026-11-28 | NOT FOUND | DIFFERS (cloned from SGT; remove) |
| 10 | Abbreviation | `:3950` abbr 'GUDO' | Official name "GLS University" / "G.L.S. University". 'GUDO' is Gujarat University's abbreviation in our data (`:3798`) | NAAC xlsx row 108 ; DEB register | 2026-11-28 | FOUND | DIFFERS |
| 11 | UGC-DEB 2026-27 | approvals 'UGC DEB' | "MASTER OF BUSINESS ADMINISTRATION (GENERAL)", Online(OL), 2026-27, Session July. Also Online 2025-26 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 12 | NAAC | `:3955` 'A+' | Row 108: GLS UNIVERSITY, cycle 1, CGPA 3.44, A+, declared 30-01-2025 | NAAC xlsx (naac.gov.in, as on 14-08-2025) | 2026-11-28 | FOUND | MATCH |
| 13 | NIRF | `:3954` nirf 999 (none claimed) | nirfindia.org robots.txt returns HTTP 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | n/a |
| 14 | City | `:3951` city '' | NAAC address: GLS University Campus, Opp. Law Garden, Ellisbridge, Ahmedabad | NAAC xlsx row 108 | 2026-11-28 | FOUND | MISSING ON OUR SITE (Ahmedabad) |

**Counts:** MATCH 5 · DIFFERS 5 · MISSING ON OUR SITE 2 · not verifiable 2

## Notes

- The official MBA page contains injected spam text ("replica watches", "replica Rolex", "replica Omega") inside its eligibility block. The page may be compromised. Treat it with care and re-read before relying on it.
- `:3986-3988` roles, salary and the topCompanies list (Google, Amazon, Deloitte, Adobe, Microsoft...) do not appear on the GLS MBA page either. They match the SGT record (`:4535-4537`) word for word.

## Questions

1. GLS prints only Rs 47,500 a semester. Show that figure as printed and drop the Rs 1,90,000 total? Page: https://onlineglsuniversity.ac.in/master-of-business-administration/
2. Cut the GLS MBA spec list to Finance, HR and Marketing (the only elective groups on the page), and retire the five cloned spec pages?
