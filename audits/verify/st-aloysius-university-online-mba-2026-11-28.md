# Verify: st-aloysius-university-online (St Aloysius (Deemed to be University), Mangaluru), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep)
**Site record:** `lib/data.ts:10332-10390` (MBA block `:10357-10366`) · **Pages affected:** https://edifyedu.in/universities/st-aloysius-university-online and `/mba`. Live pages not fetched in this pass.
**Official sources:** https://staloysiusonline.com (robots.txt returns 404, so no rules). Pages read: `/programmes/mba` and the 7 elective pages `/programmes/mba/mba-{general-management, marketing, finance, human-resource-management, data-science-analytics, healthcare-management, logistics-supply-chain}`. The footer reads "© 2026 St Aloysius (Deemed to be University), Mangaluru". The university site https://staloysius.edu.in announces the launch of "St. Aloysius Online, Powered by Future First" (event page read) but neither that page nor the home page links the domain, so the domain's official status rests on its name and footer.
**Regulators:** deb.ugc.ac.in/Home/HEI_Prog_List (fetched today); NAAC xlsx as on 14-08-2025; nirfindia.org HTTP 403 (BLOCKED).

| # | Fact | Site now (file:line) | Official source says | Source URL | Checked | Source | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online portal | No `officialUrl` field | St Aloysius Online MBA, Mode: Online | https://staloysiusonline.com/programmes/mba | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 2 | Main site links to portal | n/a | Launch announced on staloysius.edu.in; no hyperlink to staloysiusonline.com found | https://staloysius.edu.in/events/st-aloysius-goes-online-powered-by-future-first | 2026-11-28 | NOT FOUND | UNCLEAR |
| 3 | Fee | `:10346-10348` 0; `:10359` 'Not published' | Every elective page prints two options. "& Applied AI": Total Fee ₹1,20,000; Semester Fee ₹33,000. "without AI": Total Fee ₹80,000; Semester Fee ₹22,000. Identical on all 7 electives | elective pages (e.g. https://staloysiusonline.com/programmes/mba/mba-finance) | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 4 | Charges outside the fee | Not shown | Not stated | same | 2026-11-28 | NOT FOUND | UNCLEAR |
| 5 | Duration | `:10360` '2 Years' | "4 Semesters, 88 Credits"; years not printed | https://staloysiusonline.com/programmes/mba | 2026-11-28 | FOUND | UNCLEAR (semesters printed, years not) |
| 6 | Eligibility | `:10349` 'Graduation in any discipline' | "Bachelor's degree in any discipline"; no percentage printed | same | 2026-11-28 | FOUND | MATCH |
| 7 | Exam mode | `:10343` 'Online' | Not stated on the pages read | same | 2026-11-28 | NOT FOUND | UNCLEAR |
| 8 | Specialisations | `:10358` ['General'] | Seven electives, each offered "& Applied AI" or "without AI": General Management; Marketing; Finance; Human Resource Management; Data Science & Analytics; Healthcare Management; Logistics & Supply Chain Management | same | 2026-11-28 | FOUND | DIFFERS |
| 9 | UGC-DEB online MBA, 2026-27 | `:10341` 'UGC DEB' | "St. Aloysius", Deemed University, Karnataka: MASTER OF BUSINESS ADMINISTRATION, Online(OL), 2026-27 July | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 10 | NAAC grade | `:10339` naac '' | No university row in the 14-08-2025 list. The launch page says "NAAC A++"; the only A++ St Aloysius row is St Aloysius College (Autonomous) in the Colleges sheet (per audits/naac-audit-2026-11-19.md) | NAAC xlsx ; event page | 2026-11-28 | NOT FOUND | UNCLEAR (do not add A++) |
| 11 | City | `:10335` city '' | Lighthouse Hill, Kodialbail, Mangaluru 575003 (portal footer) | https://staloysiusonline.com/programmes/mba | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 12 | NIRF | `:10338` nirf 999 | nirfindia.org returned HTTP 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | UNCLEAR |

**Counts:** DIFFERS 1 · MISSING ON OUR SITE 3 · MATCH 2 · UNCLEAR 6

## Questions

1. Is staloysiusonline.com the university's portal? It carries the university's name and address but staloysius.edu.in does not link it.
2. The semester fee and total do not line up on either option (₹22,000 a semester against an ₹80,000 total; ₹33,000 against ₹1,20,000). Is part of the total paid differently, or is one figure out of date? Publish both as printed?
3. Should we list the 7 electives once, with the two price options, or as 14 tracks?
