# Verify: bml-munjal-university-online (BML Munjal University, Gurugram), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep)
**Site record:** `lib/data.ts:10616-10650` (MBA block `:10641-10650`) · **Pages affected:** https://edifyedu.in/universities/bml-munjal-university-online and `/mba`. Live pages not fetched in this pass.
**Official sources:** https://bmuonline.org (linked from https://www.bmu.edu.in; robots disallows only /api/). Pages read: home, `/programs`, `/applynow`, `/blog/fees` (a blog index, no fee). The fee pages on bmu.edu.in are for the campus MBA and Executive MBA and were not used.
**Regulators:** deb.ugc.ac.in/Home/HEI_Prog_List (fetched today); NAAC xlsx as on 14-08-2025; nirfindia.org HTTP 403 (BLOCKED).

| # | Fact | Site now (file:line) | Official source says | Source URL | Checked | Source | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online portal | No `officialUrl` field | "MBA Online Programme" | https://bmuonline.org/programs | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 2 | Main site links to portal | n/a | bmu.edu.in links https://bmuonline.org/ | https://www.bmu.edu.in/ | 2026-11-28 | FOUND | n/a |
| 3 | Fee | `:10630-10632` 0; `:10643` 'Not published' | No online MBA fee on the pages read | https://bmuonline.org/programs | 2026-11-28 | NOT FOUND | MATCH ("Not published" is accurate) |
| 4 | Duration | `:10644` '2 Years' | "The 2-year MBA Online Programme is divided into four semesters" | same | 2026-11-28 | FOUND | MATCH |
| 5 | Eligibility | `:10633` 'Graduation in any discipline' | Not printed on the pages read | same | 2026-11-28 | NOT FOUND | UNCLEAR |
| 6 | Exam mode | `:10627` 'Online' | FAQ: exams online through the university LMS, taken from home or office | same (FAQ block) | 2026-11-28 | FOUND | MATCH |
| 7 | Specialisations | `:10642` ['General'] | None named; Year 1 core courses printed, no electives listed | same | 2026-11-28 | FOUND | MATCH |
| 8 | UGC-DEB online MBA, 2026-27 | `:10625` 'UGC DEB' | "BML Munjal University", Private University, Haryana: MASTER OF BUSINESS ADMINISTRATION, Online(OL), 2026-27 July | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 9 | NAAC grade | `:10623` naac '' | Row r138 "BML MUNJAL UNIVERSITY": A, cycle 1, CGPA 3.2, declared 21-03-2024 | NAAC xlsx as on 14-08-2025 | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 10 | City | `:10619` city '' | 67th KM Milestone, NH-8, Sidhrawali, Gurugram, Haryana | NAAC r138 | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 11 | NIRF | `:10622` nirf 999 | nirfindia.org returned HTTP 403 | https://www.nirfindia.org/Rankings/2025/ManagementRanking.html | 2026-11-28 | BLOCKED | UNCLEAR |

**Counts:** DIFFERS 0 · MISSING ON OUR SITE 3 · MATCH 5 · UNCLEAR 2

## Questions

1. BMU Online prints no fee or eligibility. Ask the university, or keep the hub on "Not published"?
