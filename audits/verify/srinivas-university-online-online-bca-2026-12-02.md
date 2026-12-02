# Verify: srinivas-university-online (Srinivas University, Mangaluru (online)), online BCA

**Scope:** online BCA only · **Checked:** 2026-12-02 · **Checker:** fact-checker (BCA chunk b04)
**Site record:** `lib/data.ts:11244-11323` (no `officialUrl`; examMode `:11257`, feeMin/feeMax 0 `:11260-11261`, eligibility `:11263`, BCA block `:11301-11310`). No profile JSON; hub content `lib/data/page-content/srinivas-university-online-bca.json`.
**Page affected:** https://edifyedu.in/universities/srinivas-university-online/bca (live page not fetched; site values are read from the files named).
**Official sources read:** https://srinivasuniversity.edu.in/robots.txt contains "User-agent: ClaudeBot / Disallow: /" (re-checked 2026-12-02). **BLOCKED (robots); no page fetched.** UGC-DEB register only.
**Regulators:** UGC-DEB register deb.ugc.ac.in/Home/HEI_Prog_List (copy fetched 2026-12-02). NAAC not re-checked (site sources it from Supabase). NIRF not needed.

**Headline:** University site blocked by robots.txt. The UGC-DEB register confirms a **4-year** online BCA for 2026-27. Fee, eligibility and exam mode could not be checked.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online BCA page | robots.txt disallows ClaudeBot | https://srinivasuniversity.edu.in/robots.txt | 2026-12-02 | BLOCKED | No officialUrl | MATCH (nothing claimed) |
| 2 | Duration | DEB row 13465 "Bachelor of Computer Applications - 4 years" | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | FOUND | `:11304` '4 Years' | MATCH |
| 3 | Fee, eligibility, exam mode, curriculum | Not read (blocked) | https://srinivasuniversity.edu.in | 2026-12-02 | BLOCKED | `:11303` 'Not published'; `:11263` '10+2 for UG programmes'; `:11257` 'Online' | UNCLEAR |
| 4 | Specialisations | DEB grants a plain 4-year BCA; university list not read | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | FOUND | `:11302` 'General' | MATCH (DEB level only) |
| 5 | UGC-DEB | 2026-27 July Online(OL) row 13465; no 2025-26 BCA row | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | FOUND | `:11255` 'UGC DEB' | MATCH |
| 6 | JSON: newly recognised, Aug 2026 addendum, 5 programmes, private university in Karnataka, 4 Years, general | Register: 5 Online rows in 2026-27, none earlier; Private; "4 years" | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | FOUND | page-content JSON lines 5-6, 15, 23, 31 | MATCH |
| 7 | JSON: recognition from August 2026 to 2030-31 (upto Jan-Feb 2031) | Register row is 2026-27 July; period text comes from the DEB addendum record (audits/ugc-deb-2026-08) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | FOUND | page-content JSON lines 6, 15 | MATCH |
| 8 | JSON FAQ: 4 Years "matters for postgraduate and doctoral eligibility routes" | No official source read states this | https://srinivasuniversity.edu.in | 2026-12-02 | NOT FOUND | page-content JSON line 31 | FIX (unsourced claim: remove or cite ugc.gov.in) |
| 9 | JSON: fee "not published" | Could not check (blocked) | https://srinivasuniversity.edu.in | 2026-12-02 | BLOCKED | page-content JSON lines 5, 8, 19 | UNCLEAR |

**Counts:** MATCH 6 · UNCLEAR 2 · FIX 1

Verdicts: MATCH = site agrees with the official source; FIX = site is wrong or missing something the source prints; UNCLEAR = no official answer reachable, listed in audits/QUESTIONS-FOR-RISHI.md.

## Notes
- Nothing else was probed beyond robots.txt; earlier MBA sweep found no separate online domain.

## Questions
- Q-BCA04-14: Srinivas online BCA fee, eligibility, exam mode: srinivasuniversity.edu.in blocks our crawler; we show "Not published", "10+2 for UG programmes" and "Online". Please send the official BCA page or brochure. https://srinivasuniversity.edu.in
- Q-BCA04-15: Srinivas BCA content JSON says the fee is "not published"; we could not check (site blocked). Is a fee published? https://srinivasuniversity.edu.in

## Resolution (2 Dec)

Method: robots.txt probed on every candidate Srinivas domain (rules apply per host).

| # | Fact | Resolved value | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| R1 | Other official domains | srinivasuniversity.edu.in, www.srinivasuniversity.edu.in, srinivasgroup.com and www.srinivasgroup.com all disallow ClaudeBot. srinivasuniversity.ac.in, online.srinivasuniversity.edu.in and srinivasuniversityonline.com do not resolve. deb.ugc.ac.in gives the 4-year duration only | https://srinivasgroup.com/robots.txt | 2026-12-02 | BLOCKED | n/a | n/a |
| R2 | Fee | No readable official source | https://srinivasuniversity.edu.in | 2026-12-02 | NOT PUBLISHED (decision: drop the line) | `lib/data.ts:11303` 'Not published'; page-content JSON "not published" | MATCH (keep "not published") |
| R3 | Eligibility | No readable official source | same | 2026-12-02 | NOT PUBLISHED (decision: drop the line) | `:11263` '10+2 for UG programmes' | FIX (drop) |
| R4 | Specialisations | No readable official source; DEB grants a plain 4-year BCA | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | NOT PUBLISHED (decision: drop the line) | `:11302` 'General' | MATCH (DEB level only) |
| R5 | Exam mode | No readable official source | https://srinivasuniversity.edu.in | 2026-12-02 | NOT PUBLISHED (decision: drop the line) | `:11257` 'Online' | FIX (drop) |

The Questions above (Q-BCA04-14, -15) are closed by this resolution (Rishi rule, 2 Dec: no rows in QUESTIONS-FOR-RISHI.md).
