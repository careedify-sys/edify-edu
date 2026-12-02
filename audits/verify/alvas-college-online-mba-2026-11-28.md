# Verify: alvas-college-online (Alva's College, Moodbidri), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep, sheet 8 of 19)
**Site record:** `lib/data.ts:6433-6469` (programDetails.MBA at `:6457`). No `officialUrl`, `programFees`, `feePlans` or `feeBreakdown`. Live pages (not fetched today): https://edifyedu.in/universities/alvas-college-online and https://edifyedu.in/universities/alvas-college-online/mba
**Official sources:** **BLOCKED (robots).** http://www.alvascollege.com/robots.txt reads `User-agent: *` / `Disallow: /`; https does not connect. The trust site https://alvas.org/ (robots allows) carries no online-programme link.
**Regulators:** UGC-DEB register, NAAC xlsx (both fetched today), nirfindia.org (403, BLOCKED).

| # | Fact | Site now | Official source says | Source URL | Checked | Source | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Online portal | No `officialUrl` | alvascollege.com disallows all crawlers | http://www.alvascollege.com/robots.txt | 2026-11-28 | BLOCKED (robots) | NOT CHECKED |
| 2 | Fee | `:6459` '₹1,40,000'; `:6446-6447` feeMin 60000 / feeMax 200000; `:6448` emiFrom 2500 | Not readable | n/a | 2026-11-28 | BLOCKED (robots) | NOT CHECKED (no source for any figure) |
| 3 | Duration / eligibility / exam mode | `:6460` '2 Years'; `:6449` 50%; `:6443` 'Online' | Not readable | n/a | 2026-11-28 | BLOCKED (robots) | NOT CHECKED |
| 4 | Specialisations | `:6458` ['Business Analytics Pathway'] | Not readable | n/a | 2026-11-28 | BLOCKED (robots) | NOT CHECKED |
| 5 | UGC-DEB 2026-27 | `:6442` approvals 'UGC DEB'; `:6441` ugc true | The register has no row for Alva's in any year (2020-21 to 2026-27), any mode, any programme. Searched "Alva", "Moodbidri", "Mangalore" | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND (absence) | DIFFERS (no DEB entitlement on the register) |
| 6 | NAAC | `:6440` naac 'A+'; approvals 'NAAC A+' | No row in the Universities or Colleges sheets. "Alva's College, Vidyagiri, Moodbidri" appears only in the "Transition Autonomous Colleges" sheet, with "Extended validity upto" 31-12-2029 and no grade. Alva's Institute of Engineering and Technology (Colleges sheet) is a different institution | NAAC xlsx | 2026-11-28 | FOUND | DIFFERS (no grade is published for Alva's College) |
| 7 | Location | `:6436-6437` city '' / state ''; region 'Central' | Vidyagiri, Moodbidri, Dakshina Kannada, Karnataka | NAAC xlsx (Transition sheet r68) | 2026-11-28 | FOUND | DIFFERS (city Moodbidri, state Karnataka, region South) |
| 8 | NIRF | `:6439` nirf 999 (none claimed) | nirfindia.org 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | NOT CHECKED (no claim) |

**Counts:** MATCH 0 · DIFFERS 3 · MISSING ON OUR SITE 0 · NOT CHECKED 5

## Notes

- An autonomous college cannot award its own degree; under UGC rules the degree comes from the affiliating university. Our record presents an "ACU Online" MBA with UGC-DEB and NAAC A+ badges, and none of those is supported by a regulator today. Same open item as Q42 in audits/naac-audit-2026-11-19.md.
- NAAC xlsx: https://www.naac.gov.in/images/docs/ACCREDITATION_STATUS/Institutions_accredited_by_NAAC_having_valid_accreditation-as_on_14082025_1.xlsx

## Questions

1. Which institution actually awards the "ACU Online" MBA, and where is its entitlement? With no DEB row and no NAAC grade, should this record be noindexed or removed (with a redirect) until that is known?
2. Where did ₹1,40,000 and "Business Analytics Pathway" come from? Nothing official we can read supports them.
