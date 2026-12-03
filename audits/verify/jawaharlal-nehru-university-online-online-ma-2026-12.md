# Verify: jawaharlal-nehru-university-online (Jawaharlal Nehru University Online), online MA

**Scope:** online MA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MA chunk c3) · not a MAJOR university
**Site record:** `lib/data.ts:8214-8254` (MA block `:8239-8248`; top-level eligibility `:8231`); no data/university-profiles entry for MA · **Live page:** https://edifyedu.in/universities/jawaharlal-nehru-university-online/ma
**Official sources read today:** https://www.jnu.ac.in/sites/default/files/admission/e-Prospectus-PG-ADOP-2026-27.pdf, https://www.jnu.ac.in/sites/default/files/admission/eProspectus_DOP2026-27.pdf.
**Regulators:** UGC-DEB register copy read 2026-12-03 (deb-ma-2026-12-03.csv, not refetched). NAAC: not checked in this pass. nirfindia.org: blocked (HTTP 403), not needed.
**Offers an online MA:** NO (DEB-entitled, but not offered per the official site)

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MA page | No official online MA page or admission route found | n/a | 2026-12-03 | NOT PUBLISHED | none | FIX (drop the online MA) |
| 2 | Fee | No online MA fee on any jnu.ac.in page or 2026-27 prospectus read today | n/a | 2026-12-03 | NOT PUBLISHED | `:8241` '₹58K – ₹130K' (placeholder cluster) | FIX (placeholder range not backed; drop the fee line, decision: counsellor line) |
| 3 | Duration | No online MA programme page. The 2026-27 PG prospectus describes the regular M.A. Sanskrit Studies as "sixteen courses over four semesters" (regular mode, CUET-PG) | n/a | 2026-12-03 | NOT PUBLISHED | `:8242` '2 Years' | FIX (decision: drop the line) |
| 4 | Eligibility | No online MA eligibility published. (Regular M.A. Sanskrit: Bachelor's degree with at least 45% marks, via CUET-PG; not the online programme) | n/a | 2026-12-03 | NOT PUBLISHED | `:8231` '50% in graduation' (top-level) | FIX (decision: drop the line) |
| 5 | MA subjects | No online MA subject offered on the official site | n/a | 2026-12-03 | NOT PUBLISHED | `:8240` English, Political Science, Sociology, Psychology, Economics, History, Public Administration (7 templated specs) | FIX (backed: none) |
| 6 | Semester course lists | Not published in a readable form | n/a | 2026-12-03 | NOT PUBLISHED | none | MATCH (nothing to add; decision: no syllabus line) |
| 7 | Learning method | Not stated | n/a | 2026-12-03 | NOT PUBLISHED | none | MATCH (decision: drop the line) |
| 8 | Exam mode | Not stated | n/a | 2026-12-03 | NOT PUBLISHED | top-level examMode only | MATCH (decision: drop the line) |
| 9 | Student/career support | Not stated for the online MA | n/a | 2026-12-03 | NOT PUBLISHED | `:8243-8247` roles/topCompanies/careerOutcome (template) | FIX (drop template topCompanies/roles: no official source) |
| 10 | UGC-DEB, Sanskrit | row 12, 2026-27 July Online(OL) MASTER OF ARTS (SANSKRIT); 2025-26 row 3609 Online(OL); entitled every year since 2021-22 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | not on our site | MATCH (not offered; no action) |
| 11 | UGC-DEB, English | no online row in any year | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | NOT FOUND | listed `:8240` | FIX (remove spec: no online row) |
| 12 | UGC-DEB, Political Science | no online row in any year | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | NOT FOUND | listed `:8240` | FIX (remove spec: no online row) |
| 13 | UGC-DEB, Sociology | no online row in any year | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | NOT FOUND | listed `:8240` | FIX (remove spec: no online row) |
| 14 | UGC-DEB, Psychology | no online row in any year | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | NOT FOUND | listed `:8240` | FIX (remove spec: no online row) |
| 15 | UGC-DEB, Economics | no online row in any year | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | NOT FOUND | listed `:8240` | FIX (remove spec: no online row) |
| 16 | UGC-DEB, History | no online row in any year | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | NOT FOUND | listed `:8240` | FIX (remove spec: no online row) |
| 17 | UGC-DEB, Public Administration | no online row in any year | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | NOT FOUND | listed `:8240` | FIX (remove spec: no online row) |
| 18 | NAAC | naac.gov.in not checked in this pass; site shows A++ at lib/data.ts:8222 | n/a | 2026-12-03 | NOT CHECKED | `:8222` 'A++' | MATCH (not re-checked; no change) |

**Counts:** FIX 13 · MATCH 5 · UNCLEAR 0

## Notes
- DEB lists exactly one online MA for JNU: MASTER OF ARTS (SANSKRIT), row 12, 2026-27 July Online(OL). No other MA subject has an online row in any year.
- JNU 2026-27 PG/ADOP and DOP prospectuses list only regular programmes admitted through CUET-PG. "Special Centre for E-Learning" appears only as a centre name; no online programme, fee or admission route is printed. Decision: offersOnlineMa false (DEB-entitled for Sanskrit, but no official admission route found). Hub should not present an online MA as open for admission.
- All 7 site specs (English, Political Science, Sociology, Psychology, Economics, History, Public Administration) are the templated block: none has a DEB online row and none is on any JNU online page. Sanskrit, the only DEB online subject, is not on our site.
- Fee ₹58K – ₹130K (lib/data.ts:8241) is the suspected placeholder range; no official source backs any part of it. Top-level feeMin 90000 / feeMax 200000 (:8228-8229) also unbacked for MA.
- roles / topCompanies / careerOutcome at :8243-8247 are generic template lines; no official source.
- No data/university-profiles/jawaharlal-nehru-university-online.json exists.

## Blocked
- https://www.jnu.ac.in/scel: HTTP 404; no Special Centre for E-Learning programme page found on jnu.ac.in
- https://www.nirfindia.org/: returns HTTP 403 (per brief); not needed

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Fee: no official online MA fee; drop the fee line (counsellor line).
- Specs: keep only subjects that are on the official online list and have a 2025-26/2026-27 DEB online row (none here: the university does not run an online MA today).
- Anything not published: dropped, not guessed. No rows added to audits/QUESTIONS-FOR-RISHI.md (no UNCLEAR verdicts).
