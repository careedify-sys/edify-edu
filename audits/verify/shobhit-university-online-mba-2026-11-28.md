# Verify: shobhit-university-online (Shobhit Institute of Engineering & Technology, Meerut), online MBA

**Scope:** online MBA only · **Checked:** 2026-11-28 · **Checker:** fact-checker (MBA batch)
**Site record:** `lib/data.ts:5056-5128` (no `officialUrl`, no `programFees`, no `feePlans`)
**Portal status: BLOCKED (robots).** https://www.shobhituniversity.ac.in/ links "Online Education" to https://shobhit.online. That site's robots.txt (Cloudflare managed list) disallows ClaudeBot, so nothing was fetched from it. The distance site https://shobhitodl.in is ODL, not online, and was not used.
**Regulators:** UGC-DEB register (downloaded today); NAAC xlsx "as on 14-08-2025"; NIRF 2025 tables (Obscura `--obey-robots`).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (`lib/data.ts`) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online portal | shobhit.online, linked from the main site as "Online Education" | https://www.shobhituniversity.ac.in/ | 2026-11-28 | FOUND (content BLOCKED by robots) | No `officialUrl` | UNCLEAR (linked, but the portal could not be read) |
| 2 | Fee, plans, exclusions | Not read | https://shobhit.online | 2026-11-28 | BLOCKED (robots) | `:5083` MBA.fees '₹120K – ₹120K'; `:5070-5072` feeMin 60000, feeMax 200000, emiFrom 2500 | UNCLEAR |
| 3 | Duration | Not read | same | 2026-11-28 | BLOCKED (robots) | `:5084` '2 Years' | UNCLEAR |
| 4 | Eligibility | Not read | same | 2026-11-28 | BLOCKED (robots) | `:5073` 50% | UNCLEAR |
| 5 | Exam mode | Not read | same | 2026-11-28 | BLOCKED (robots) | `:5067` 'Online' | UNCLEAR |
| 6 | Specialisations | Not read | same | 2026-11-28 | BLOCKED (robots) | `:5082` Marketing Management, Financial Management, Human Resource Management | UNCLEAR |
| 7 | UGC-DEB online MBA | No Online(OL) MBA row for 2026-27. Last online MBA row: Sr No 6409, 2025-26, Online(OL), MBA, listed as "Shobit Institute of Engineering & Technology". The 2026-27 Shobhit rows are ODL only (13255, 13256, 13675, 13676 as "Shobit", including ODL MBA 13676; 13856 "Shobhit University", BA Yoga). Corrected 2026-12-03 (MCA QA R3-F2): the first reading missed the "Shobit" spelling and gave row 5500, 2024-25 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | approvals 'UGC DEB'; MBA listed in `programs` | DIFFERS (no 2026-27 online MBA entitlement on the register) |
| 8 | NAAC | SHOBHIT INSTITUTE OF ENGINEERING AND TECHNOLOGY (U-0542), cycle 2, CGPA 3.12, A, declared 20-12-2022 | NAAC xlsx Sl 474 | 2026-11-28 | FOUND | `:5064` 'A' | MATCH |
| 9 | NIRF | Not in the 2025 University list (top 100 or the 101-150 and 151-200 bands) or Management list | NIRF 2025 University and Management pages | 2026-11-28 | NOT FOUND | `:5063` nirf 999; badge 'NAAC A accredited' | MATCH (no NIRF claim) |

**Counts:** DIFFERS 1 · MISSING ON OUR SITE 0 · UNCLEAR 6 · MATCH 2

## Notes
- NAAC lists a separate HEI, SHOBHIT UNIVERSITY, Gangoh (U-0731), B++, 20-06-2025. Do not mix the two.
- Per the memory note on DEB absence, a missing row can mean several things (not applied, not yet published, lapsed). Treat row 7 as a mode doubt for the mode-unverified review, not as proof that the programme is closed.

## Questions
- Shobhit (Meerut) has no online MBA row on the UGC-DEB register for 2025-26 or 2026-27 (last: 2024-25). Should the MBA hub be noindexed or carry a warning until Shobhit shows a current entitlement? https://edifyedu.in/universities/shobhit-university-online/mba
- shobhit.online blocks ClaudeBot in robots.txt. Please read its MBA fee, duration, eligibility, exam mode and specialisations in a browser if the page is to stay.
