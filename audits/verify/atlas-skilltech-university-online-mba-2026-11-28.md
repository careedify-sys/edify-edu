# Verify: atlas-skilltech-university-online (ATLAS SkillTech University, Mumbai), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep)
**Site record:** `lib/data.ts:10489-10537` (MBA block `:10514-10523`) · **Pages affected:** https://edifyedu.in/universities/atlas-skilltech-university-online and `/mba`. Live pages not fetched in this pass.
**Official sources:** https://atlasonline.edu.in (linked from https://atlasuniversity.edu.in; robots disallows /admin and /sign-in). Page read: `/online-mba`. The main domain's robots.txt allows ClaudeBot but disallows `/complianceOL/`, which was not fetched.
**Regulators:** deb.ugc.ac.in/Home/HEI_Prog_List (fetched today); NAAC xlsx as on 14-08-2025; nirfindia.org HTTP 403 (BLOCKED).

| # | Fact | Site now (file:line) | Official source says | Source URL | Checked | Source | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online portal | No `officialUrl` field | ATLAS Online MBA, 87 credits, "taught fully online" | https://atlasonline.edu.in/online-mba | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 2 | Main site links to portal | n/a | atlasuniversity.edu.in links https://atlasonline.edu.in | https://atlasuniversity.edu.in/ | 2026-11-28 | FOUND | n/a |
| 3 | Fee | `:10503-10505` 0; `:10516` 'Not published' | Semester 1 to 4: ₹62,500 each; Total ₹2,50,000 | https://atlasonline.edu.in/online-mba | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 4 | Charges outside the fee | Not shown | Registration fee ₹1,000, non-refundable, "over and above the tuition fees". First-attempt exam fees included; ₹400 per paper for re-attempts. Global immersions at additional cost | same | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 5 | EMI | `:10505` emiFrom 0 | "No-Cost EMI Options Available" through finance partners; no amount printed | same | 2026-11-28 | FOUND | MATCH (no figure to show) |
| 6 | Duration | `:10517` '2 Years' | 2 years, with a completion window of up to 4 years; 4 semesters | same | 2026-11-28 | FOUND | MATCH |
| 7 | Eligibility | `:10506` "Graduation in any discipline for the MBA..."; `:10507` eligibilityPct 0 | Recognised undergraduate degree with minimum 50% aggregate | same | 2026-11-28 | FOUND | DIFFERS |
| 8 | Exam mode | `:10500` 'Online' | "online, remotely proctored term-end examinations" | same | 2026-11-28 | FOUND | MATCH |
| 9 | Specialisations | `:10515` ['General'] | "Top MBA Specialization": Business Analytics; Finance; Marketing; Business Analytics and Marketing; Business Analytics and Finance; Business Analytics and Human Resource Management; Finance and Human Resource Management; Marketing and Human Resource Management; Human Resource Management + Operations & Supply Chain Management; Finance and Operations & Supply Chain Management; Marketing and Operations & Supply Chain Management; Business Analytics and Operations & Supply Chain Management | same | 2026-11-28 | FOUND | DIFFERS |
| 10 | UGC-DEB online MBA, 2026-27 | `:10498` 'UGC DEB'; `:10522` "granted for the 2026-27 session onward" | "Atlas skilltech University", Private University, Maharashtra: Master of Business Administration, Online(OL), 2026-27 July | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 11 | NAAC grade | `:10496` naac '' | Row r250 "ATLAS SKILLTECH UNIVERSITY": A, cycle 1, CGPA 3.04, declared 08-08-2025 | NAAC xlsx as on 14-08-2025 | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 12 | City | `:10492` city '' | Kurla West, Mumbai, Maharashtra | NAAC r250 ; portal footer | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 13 | NIRF | `:10495` nirf 999 | nirfindia.org returned HTTP 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | UNCLEAR |

**Counts:** DIFFERS 2 · MISSING ON OUR SITE 5 · MATCH 4 · UNCLEAR 1

## Questions

1. ATLAS lists 3 single and 9 dual specialisations. Should spec pages be built only for the singles (Business Analytics, Finance, Marketing), given the content freeze until 9 Jan 2027?
