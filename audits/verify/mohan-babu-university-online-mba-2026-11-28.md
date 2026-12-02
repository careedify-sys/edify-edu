# Verify: mohan-babu-university-online (Mohan Babu University, Tirupati), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep)
**Site record:** `lib/data.ts:9750-9828` (MBA block `:9775-9784`) · **Pages affected:** https://edifyedu.in/universities/mohan-babu-university-online and `/mba`. Live pages not fetched in this pass.
**Official sources:** MBU Centre for Distance and Online Education, https://mbuonline.asia (linked from https://mbu.asia; robots.txt returns 404, so no rules). Read: home, `/online-mba.html`, and brochure https://mbuonline.asia/img/mbu_online.pdf (4 image pages, read visually). `/faq.html` and `/faqs.html` return 404; FAQ answers read from the home page.
**Regulators:** deb.ugc.ac.in/Home/HEI_Prog_List (fetched today); NAAC xlsx as on 14-08-2025; nirfindia.org HTTP 403 (BLOCKED).

| # | Fact | Site now (file:line) | Official source says | Source URL | Checked | Source | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online portal | No `officialUrl` field | MBU CDOE online programmes, "Online MBA (Master of Business Administration)" | https://mbuonline.asia/online-mba.html | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 2 | Main site links to portal | n/a | mbu.asia links https://mbuonline.asia/ | https://mbu.asia/ | 2026-11-28 | FOUND | n/a |
| 3 | Fee | `:9764-9766` 0; `:9777` 'Not published' | No fee on the MBA page, home page or brochure | MBA page ; brochure PDF | 2026-11-28 | NOT FOUND | MATCH ("Not published" is accurate) |
| 4 | Duration | `:9778` '2 Years' | Brochure: "Duration: 2 Years". The FAQ says to check the programme page for MBA duration | brochure PDF page 4 | 2026-11-28 | FOUND | MATCH |
| 5 | Eligibility | `:9767` "Graduation in any discipline..." | Not printed; FAQ says to confirm eligibility on the programme page, which carries none | home page FAQ ; MBA page | 2026-11-28 | NOT FOUND | UNCLEAR |
| 6 | Exam mode | `:9761` 'Online' | Home: online examinations with "AI-powered live monitoring for proctored examinations". Location (home or centre) not stated | https://mbuonline.asia/ | 2026-11-28 | FOUND | MATCH (mode only) |
| 7 | Specialisations | `:9776` ['General'] | Syllabus: "Student shall select any two of the Electives (Finance, Marketing and HR)", one course in each. The same page's prose names Marketing, Finance, Human Resources, Entrepreneurship and Business Analytics | https://mbuonline.asia/online-mba.html | 2026-11-28 | FOUND | DIFFERS (Finance, Marketing, HR electives not shown; page prose conflicts with its own syllabus) |
| 8 | UGC-DEB online MBA, 2026-27 | `:9759` 'UGC DEB' | "Mohan Babu University", Private University, Andhra Pradesh: MASTER OF BUSINESS ADMINISTRATION, Online(OL), 2026-27 July (also 2025-26) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 9 | NAAC grade | `:9757` naac '' | No Mohan Babu University row in the 14-08-2025 list. The brochure claims "NAAC A+" with no cycle or date | NAAC xlsx ; brochure page 2 | 2026-11-28 | NOT FOUND | UNCLEAR (do not add a grade from the brochure) |
| 10 | NIRF | `:9756` nirf 999 | nirfindia.org returned HTTP 403. Brochure claims a "201–300 NIRF band" without naming the category | nirfindia.org ; brochure page 2 | 2026-11-28 | BLOCKED | UNCLEAR (category not stated; do not publish) |

**Counts:** DIFFERS 1 · MISSING ON OUR SITE 1 · MATCH 4 · UNCLEAR 3

## Notes

- City and state not checked against an official address in this pass (`:9753` city '').
- The brochure's placement figures (offers, packages) are campus figures and were not recorded.

## Questions

1. MBU's MBA page lists Finance, Marketing and HR electives (choose two) but also mentions Entrepreneurship and Business Analytics. Which list should the hub show?
2. MBU's own brochure says NAAC A+ but no NAAC row exists in the 14-08-2025 list (it may belong to a predecessor institution). Leave the grade blank?
