# Verify: mats-university-online (MATS University, Raipur (online)), online BCA

**Scope:** online BCA only · **Checked:** 2026-12-02 · **Checker:** fact-checker (BCA chunk b04)
**Site record:** `lib/data.ts:9828-9924` (officialUrl `:9834`, programFees `:9836`, feeBreakdown.bca `:9840`, examMode `:9853`, eligibility `:9859`, BCA block `:9887-9896`). No profile JSON.
**Page affected:** https://edifyedu.in/universities/mats-university-online/bca (live page not fetched; site values are read from the files named).
**Official sources read:** matsuniversityonline.com and matsuniversity.ac.in: both robots.txt files contain "User-agent: ClaudeBot / Disallow: /" (re-checked 2026-12-02). **BLOCKED (robots); no page fetched.**
**Regulators:** UGC-DEB register deb.ugc.ac.in/Home/HEI_Prog_List (copy fetched 2026-12-02). NAAC not re-checked (site sources it from Supabase). NIRF not needed.

**Headline:** Official site blocked by robots.txt. Our BCA fee ₹90,000 is our own multiplication (₹30,000 a year × 3, per the code comment), which the fee rules forbid. The 6 specialisations are the shared template list and could not be checked.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online portal | robots.txt disallows ClaudeBot on both domains | https://matsuniversityonline.com/robots.txt | 2026-12-02 | BLOCKED | `:9834` officialUrl matsuniversityonline.com | MATCH (URL only) |
| 2 | Fee | Not read today (blocked). Code comment `:9830-9833` records the 2025-26 PDF as per-year course fee Rs 30,000 plus Rs 1,000 admission form fee, read 2026-10-30 | https://matsuniversityonline.com | 2026-12-02 | BLOCKED | `:9889` fees '₹90,000'; `:9836` programFees bca 90000; `:9840` 'course fee, ₹30,000 × 3 years' | FIX (derived total: show the per-year fee as printed, not a sum) |
| 3 | Specs, eligibility, exam mode, curriculum | Not read (blocked) | https://matsuniversityonline.com | 2026-12-02 | BLOCKED | `:9888` six template specs; `:9859` '50% in graduation'; `:9853` 'Online' | UNCLEAR |
| 4 | UGC-DEB | 2026-27 July Online(OL) 10827 and ODL 13337; 2025-26 OL 3158, ODL 1147. "BACHELOR OF COMPUTER APPLICATIONS" | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | FOUND | `:9852` 'UGC DEB' | MATCH |

**Counts:** MATCH 2 · FIX 1 · UNCLEAR 1

Verdicts: MATCH = site agrees with the official source; FIX = site is wrong or missing something the source prints; UNCLEAR = no official answer reachable, listed in audits/QUESTIONS-FOR-RISHI.md.

## Notes
- The six specs (Data Science, Web Development, Cloud Computing, Cybersecurity, AI & ML, Mobile Development) are byte-identical in CSJMU, Mody and SAGE; CSJMU's official list has none of them. Treat them as a template here too until checked.
- "50% in graduation" cannot be a BCA entry rule (BCA admits after 10+2); it is the record-level PG default.

## Questions
- Q-BCA04-2: MATS online BCA: matsuniversityonline.com blocks our crawler; please send the BCA page or 2026-27 brochure so specialisations (we show the 6-item template), eligibility (we show "50% in graduation") and exam mode can be checked. https://matsuniversityonline.com

## Resolution (2 Dec)

Method: robots.txt probed on every candidate MATS domain (rules apply per host).

| # | Fact | Resolved value | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| R1 | Other official domains | matsuniversityonline.com, matsuniversity.ac.in and www.matsuniversity.ac.in all disallow ClaudeBot. matsuniversity.in, mats.ac.in and online.matsuniversity.ac.in do not resolve. deb.ugc.ac.in holds the register rows only; ugc.gov.in has no fee or programme detail | https://matsuniversity.ac.in/robots.txt | 2026-12-02 | BLOCKED | n/a | n/a |
| R2 | Fee | No readable official source | https://matsuniversityonline.com | 2026-12-02 | NOT PUBLISHED (decision: drop the line) | `lib/data.ts:9889` '₹90,000'; `:9836`; `:9840` | FIX (drop; ₹90,000 is also a derived 3 x ₹30,000) |
| R3 | Eligibility | No readable official source | same | 2026-12-02 | NOT PUBLISHED (decision: drop the line) | `:9859` '50% in graduation' | FIX (drop) |
| R4 | Specialisations | No readable official source | same | 2026-12-02 | NOT PUBLISHED (decision: drop the line) | `:9888` six template specs | FIX (drop) |
| R5 | Exam mode | No readable official source | same | 2026-12-02 | NOT PUBLISHED (decision: drop the line) | `:9853` 'Online' | FIX (drop) |

The Questions above (Q-BCA04-2) are closed by this resolution (Rishi rule, 2 Dec: no rows in QUESTIONS-FOR-RISHI.md).
