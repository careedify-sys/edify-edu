# Verify: university-of-mumbai-online (University of Mumbai (CDOE)), online BCA

**Scope:** online BCA only · **Checked:** 2026-12-02 · **Checker:** fact-checker (BCA chunk b04)
**Site record:** `lib/data.ts:8798-8838` (no `officialUrl`; `programs` at `:8822` lists BCA; no `programDetails.BCA` block). No university profile JSON.
**Page affected:** https://edifyedu.in/universities/university-of-mumbai-online/bca (live page not fetched; site values are read from the files named).
**Official sources read:** https://mu.ac.in/old/distance-open-learning.html (CDOE page, read with WebFetch); deb.ugc.ac.in register (scratchpad copy fetched 2026-12-02).
**Regulators:** UGC-DEB register deb.ugc.ac.in/Home/HEI_Prog_List (copy fetched 2026-12-02). NAAC not re-checked (site sources it from Supabase). NIRF not needed.

**Headline:** University of Mumbai offers **no BCA in any mode**. The CDOE page lists B.Sc (IT), B.Sc (Computer Science) and MCA, and the UGC-DEB register has no Mumbai BCA row in any year. Our record still lists BCA in `programs`.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online BCA page | CDOE programme list has B.Sc (I.T.), B.Sc (Computer Science), M.Sc and M.C.A.; no B.C.A. in any mode | https://mu.ac.in/old/distance-open-learning.html | 2026-12-02 | NOT FOUND | `:8822` programs includes 'BCA' | FIX (remove BCA; programme not offered) |
| 2 | UGC-DEB 2026-27 / 2025-26 | No BCA row for University of Mumbai in any year. 2026-27 rows: ODL B.Sc (Computer Science) 13948, ODL B.Sc (IT) 13947, ODL MCA 13110. Its only 2026-27 Online row is MA Sociology (11704) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | FOUND | `:8809` approvals 'UGC DEB' (university level) | FIX (no BCA entitlement in any mode) |
| 3 | Fee, duration, eligibility, specs, curriculum | Not applicable: no BCA offered | https://mu.ac.in/old/distance-open-learning.html | 2026-12-02 | NOT FOUND | No BCA block; university feeMin/feeMax 90000/200000 `:8813-8814` | FIX (nothing to show for BCA) |

**Counts:** FIX 3

Verdicts: MATCH = site agrees with the official source; FIX = site is wrong or missing something the source prints; UNCLEAR = no official answer reachable, listed in audits/QUESTIONS-FOR-RISHI.md.

## Notes
- The CDOE page read is the "old" mu.ac.in path; mu.ac.in/distance-open-learning returned HTTP 404 today. The page links 2025-26 prospectuses only; none lists a BCA.
- Live page https://edifyedu.in/universities/university-of-mumbai-online/bca was not fetched; whether a hub renders from `programs` alone is for the site owner to check.

## Questions
- None.
