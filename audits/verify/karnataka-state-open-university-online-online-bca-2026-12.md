# Verify: karnataka-state-open-university-online (Karnataka State Open University, Mysuru), online BCA

**Scope:** online BCA only · **Checked:** 2026-12-02 · **Checker:** fact-checker (BCA chunk b01) · not a MAJOR university
**Site record:** `lib/data.ts:3356-3446` (BCA block `:3402-3411`; no `officialUrl`); no profile JSON
**Official sources:** BLOCKED. robots.txt on www.ksoumysuru.ac.in, onlineprogramme.ksoumysuru.ac.in and app.ksoumysuru.ac.in each carries "User-agent: ClaudeBot / Disallow: /". Nothing was fetched from KSOU.
**Regulators:** UGC-DEB register copy 2026-12-02.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | UGC-DEB 2026-27, mode | Sr 13214: 2026-27, July, "Open and Distance Learning (ODL)", BACHELOR OF COMPUTER APPLICATIONS. No Online(OL) BCA row | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | FOUND | `:3379` programs includes 'BCA' on the online record; `:3410` 'UGC DEB approved BCA' | DIFFERS (no online entitlement) |
| 2 | UGC-DEB 2025-26, mode | Sr 1549: 2025-26, ODL, BCA. Earlier years also ODL only | same | 2026-12-02 | FOUND | as above | DIFFERS |
| 3 | KSOU online entitlements 2026-27 | Online(OL): BA (Hist/Eco/Pol Sci), B.Com, MA (5 subjects), MSc Maths, M.Com, MBA. BCA absent | same | 2026-12-02 | FOUND | n/a | (context) |
| 4 | Official BCA page | robots.txt disallows ClaudeBot | https://www.ksoumysuru.ac.in/index.php/bca/ | 2026-12-02 | BLOCKED | no officialUrl | UNCLEAR |
| 5 | Fee | Not read (blocked) | https://app.ksoumysuru.ac.in/ | 2026-12-02 | BLOCKED | `:3404` '₹52K – ₹52K' | UNCLEAR |
| 6 | Duration | Not read (blocked) | same | 2026-12-02 | BLOCKED | `:3405` '3 Years' | UNCLEAR |
| 7 | Eligibility | Not read (blocked) | same | 2026-12-02 | BLOCKED | `:3373` record-level 'Graduation with 50% marks' | UNCLEAR |
| 8 | Specialisations | Not read (blocked) | same | 2026-12-02 | BLOCKED | `:3403` ['Computer Applications'] | UNCLEAR |
| 9 | Exam mode | Not read (blocked) | same | 2026-12-02 | BLOCKED | `:3367` 'Online' | UNCLEAR |

**Counts:** DIFFERS 2 · UNCLEAR 6

## Notes
- Major finding: KSOU's BCA is not entitled in online mode for 2026-27 (or any year in the copy). An ODL row does not make an online BCA entitled, so the BCA block on this online record has no DEB backing.
- Same pattern, outside BCA scope: the record's programs list includes BBA and MCA, which also appear only as ODL rows for KSOU. Not checked further.
- A domain-restricted web search surfaced KSOU BCA prospectus PDFs (including a 2026-27 July edition) on app.ksoumysuru.ac.in. They were not opened because of the robots rule, so no fee or eligibility figure is recorded.

## Questions
- KSOU BCA is ODL-only in the DEB register; should it come off the online record (`lib/data.ts:3379`, `:3402-3411`)? https://deb.ugc.ac.in/Home/HEI_Prog_List
- All KSOU hosts block ClaudeBot; can Rishi supply prospectus figures if the page stays? https://www.ksoumysuru.ac.in/index.php/bca/

## Resolution (2 Dec)

Method: robots.txt probed on every candidate KSOU domain (rules apply per host). Plain GET and Playwright render where allowed.

| # | Fact | Resolved value (as printed) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| R1 | Other official KSOU domains | ksouportal.com is KSOU's "Admission And Examination Portal" (footer "© 2020 KSOU"; it links to ksoumysuru.ac.in). Its robots.txt returns 404, so it is allowed. ksou.ac.in, www.ksou.ac.in and online.ksoumysuru.ac.in do not resolve. ksoumysuru.ac.in and www. disallow ClaudeBot | https://ksouportal.com/views/Index.aspx | 2026-12-02 | FOUND | n/a | n/a |
| R2 | What ksouportal.com covers | The admission page is headed "ADMISSION PORTAL (ODL/OFFLINE PROGRAMMES)". The 2026-27 July cycle fee notification (in Kannada, dated 20.06.2026) sets fees for distance-mode admissions. No online-mode BCA appears anywhere on the portal | https://ksouportal.com/views/StudentHome.aspx ; https://ksouportal.com/attachment_help/2026-27%20July%20Cycle%20Fee%20Structure.pdf | 2026-12-02 | FOUND | `:3379` BCA on the online record | FIX (as rows 1-2 above) |
| R3 | Conclusion | Only the UGC-DEB register is available: KSOU's BCA is ODL only (2026-27 Sr 13214; 2025-26 Sr 1549). KSOU holds 20 Online(OL) rows in the register, none for BCA. No online BCA fee, eligibility, specialisation or exam mode exists to publish | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | NOT PUBLISHED (online BCA) (decision: drop the line) | `:3402-3411` BCA block | FIX (drop the online BCA block) |

The Questions above are closed by this resolution (Rishi rule, 2 Dec: no rows in QUESTIONS-FOR-RISHI.md).
