# Verify: devi-ahilya-vishwavidyalaya-online (Devi Ahilya Vishwavidyalaya Online), online MA

**Scope:** online MA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MA chunk c3) · not a MAJOR university
**Site record:** `lib/data.ts:8742-8801` (MA block `:8777-8786`; top-level eligibility `:8769`); no data/university-profiles entry for MA · **Live page:** https://edifyedu.in/universities/devi-ahilya-vishwavidyalaya-online/ma
**Official sources read today:** https://www.cdoedavv.ac.in/programs/Online%20programs%20(OL), https://www.cdoedavv.ac.in/, https://www.dauniv.ac.in/cdoe, https://www.cdoedavv.ac.in/notices.
**Regulators:** UGC-DEB register copy read 2026-12-03 (deb-ma-2026-12-03.csv, not refetched). NAAC: A+ from naac.gov.in xlsx as on 14-08-2025 (via audits/verify/devi-ahilya-vishwavidyalaya-online-mba-2026-11-28.md). nirfindia.org: blocked (HTTP 403), not needed.
**Offers an online MA:** NO (DEB-entitled, but not offered per the official site)

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MA page | No official online MA page or admission route found | n/a | 2026-12-03 | NOT PUBLISHED | none | FIX (drop the online MA) |
| 2 | Fee | No online programme of any kind is published; Online programs (OL) page reads "New programs Coming Soon!!" | n/a | 2026-12-03 | NOT PUBLISHED | `:8779` '₹48K – ₹117K' (placeholder cluster) | FIX (placeholder range not backed; drop the fee line, decision: counsellor line) |
| 3 | Duration | NOT PUBLISHED | n/a | 2026-12-03 | NOT PUBLISHED | `:8780` '2 Years' | FIX (decision: drop the line) |
| 4 | Eligibility | NOT PUBLISHED | n/a | 2026-12-03 | NOT PUBLISHED | `:8769` '50% in graduation' (top-level) | FIX (decision: drop the line) |
| 5 | MA subjects | No online MA subject offered on the official site | n/a | 2026-12-03 | NOT PUBLISHED | `:8778` English, Political Science, Sociology, Psychology, Economics, History, Public Administration (7 templated specs) | FIX (backed: none) |
| 6 | Semester course lists | Not published in a readable form | n/a | 2026-12-03 | NOT PUBLISHED | none | MATCH (nothing to add; decision: no syllabus line) |
| 7 | Learning method | Not stated | n/a | 2026-12-03 | NOT PUBLISHED | none | MATCH (decision: drop the line) |
| 8 | Exam mode | Not stated | n/a | 2026-12-03 | NOT PUBLISHED | top-level examMode only | MATCH (decision: drop the line) |
| 9 | Student/career support | Not stated for the online MA | n/a | 2026-12-03 | NOT PUBLISHED | `:8781-8785` roles/topCompanies/careerOutcome (template) | FIX (drop template topCompanies/roles: no official source) |
| 10 | UGC-DEB, Economics | row 12476, 2026-27 July Online(OL) MASTER OF ARTS (ECONOMICS); 2025-26 row 291 Online(OL); not offered per CDOE site | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | listed `:8778` | FIX (DEB-entitled only; not on the official online list) |
| 11 | UGC-DEB, Sociology | row 12477, 2026-27 July Online(OL) MASTER OF ARTS (SOCIOLOGY); 2025-26 row 3628 Online(OL); not offered per CDOE site | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | listed `:8778` | FIX (DEB-entitled only; not on the official online list) |
| 12 | UGC-DEB, English | no online row in any year | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | NOT FOUND | listed `:8778` | FIX (remove spec: no online row) |
| 13 | UGC-DEB, Political Science | no online row in any year | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | NOT FOUND | listed `:8778` | FIX (remove spec: no online row) |
| 14 | UGC-DEB, Psychology | no online row in any year | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | NOT FOUND | listed `:8778` | FIX (remove spec: no online row) |
| 15 | UGC-DEB, History | no online row in any year | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | NOT FOUND | listed `:8778` | FIX (remove spec: no online row) |
| 16 | UGC-DEB, Public Administration | no online row in any year | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | NOT FOUND | listed `:8778` | FIX (remove spec: no online row) |
| 17 | NAAC | A+; U-0270, cycle 4, CGPA 3.3, declared 26-11-2019; not refetched today | https://naac.gov.in | 2026-12-03 | FOUND | `:8750` 'A+' | MATCH |

**Counts:** FIX 13 · MATCH 4 · UNCLEAR 0

## Notes
- dauniv.ac.in/cdoe: "At present, the Centre offers MBA ... and MCA". CDOE programme pages list only MBA and MCA under ODL; the Online programs (OL) page says new programmes are "Coming Soon". Notices (2024-2026) cover MBA/MCA only. Decision: offersOnlineMa false.
- DEB register entitles DAVV for online MA Economics (row 12476) and MA Sociology (row 12477) in 2026-27, so the entitlement exists but no programme is run or advertised.
- Our site lists 7 templated specs at :8778 and fee ₹48K – ₹117K at :8779: the placeholder cluster. Nothing is backed. Recommend noindex/remove the MA programme and its spec URLs until DAVV publishes an online MA.
- Top-level feeMin/feeMax are 0 (:8766-8767), consistent with no fee published.

## Blocked
- https://www.dauniv.ac.in/cdoe: TLS certificate not trusted (WebFetch and curl); read via agent-reach (jina)
- https://www.nirfindia.org/: returns HTTP 403 (per brief); not needed

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Fee: no official online MA fee; drop the fee line (counsellor line).
- Specs: keep only subjects that are on the official online list and have a 2025-26/2026-27 DEB online row (none here: the university does not run an online MA today).
- Anything not published: dropped, not guessed. No rows added to audits/QUESTIONS-FOR-RISHI.md (no UNCLEAR verdicts).
