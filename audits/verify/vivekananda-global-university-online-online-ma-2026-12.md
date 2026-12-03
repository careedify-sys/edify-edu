# Verify: vivekananda-global-university-online (Vivekananda Global University), online MA

**Scope:** online MA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MA chunk c6) · **Not a MAJOR university:** fee rows may be applied from the official source.
**Site record:** `lib/data.ts:4637-4750` (programs `:4666` lists 'MA'; programDetails `:4667` has MBA, MCA, BBA, BCA, BA, MSc, NO MA block); `data/university-profiles/vivekananda-global-university-online.json:331` programmes.MA
**Official sources read today:** https://onlinevgu.com/programs/online-ma ; https://onlinevgu.com/programs/online-majmc (WebFetch refused the connection; read with agent-reach)
**Regulators:** UGC-DEB register copy fetched 2026-12-03 (https://deb.ugc.ac.in/Home/HEI_Prog_List). NAAC not checked on naac.gov.in. nirfindia.org blocked (403).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MA pages | Online MA English page and separate Online MAJMC page | https://onlinevgu.com/programs/online-ma | 2026-12-03 | FOUND | profile `:332` pageUrl online-ma | MATCH |
| 2 | Fee | ₹18,000 per semester; 'Total program cost: ₹72,000' (Indian); per year ₹32,400; one instalment ₹61,200; reg. ₹1,000; exam ₹1,500/sem. MAJMC same ₹18,000 / ₹72,000 | https://onlinevgu.com/programs/online-ma ; https://onlinevgu.com/programs/online-majmc | 2026-12-03 | FOUND | `:4655-4656` 60000-200000 (not MA) | FIX (MISSING ON OUR SITE) |
| 3 | Duration | 2 Years, 4 semesters | https://onlinevgu.com/programs/online-ma | 2026-12-03 | FOUND | profile `:345` '2 years' | MATCH |
| 4 | Eligibility | Any bachelor's degree, any discipline, recognised university; no entrance exam | https://onlinevgu.com/programs/online-ma | 2026-12-03 | FOUND | `:4660` same; profile `:341` same | MATCH |
| 5 | MA subjects | English; Journalism & Mass Communication | https://onlinevgu.com/programs/online-ma ; https://onlinevgu.com/programs/online-majmc | 2026-12-03 | FOUND | profile `:335` English + MAJMC | MATCH |
| 6 | Course lists | Semesters 1-2 for both subjects (see JSON); year 2 not readable | https://onlinevgu.com/programs/online-ma | 2026-12-03 | FOUND (partial) | profile `:340` curriculum [] | FIX (MISSING ON OUR SITE) |
| 7 | Learning method | Live evening/weekend sessions, recorded in LMS; self-paced 8-10 h/week; monthly mentor | https://onlinevgu.com/programs/online-ma | 2026-12-03 | FOUND | none | FIX (MISSING ON OUR SITE) |
| 8 | Exam mode | Online and proctored; internal 30%, end-term 70% | https://onlinevgu.com/programs/online-ma | 2026-12-03 | FOUND | profile `:349` null | FIX (MISSING ON OUR SITE) |
| 9 | Career support | Interview prep, resume workshop, soft skills, internship/placement-drive opportunity (no guarantee) | https://onlinevgu.com/programs/online-ma | 2026-12-03 | FOUND | none | FIX (MISSING ON OUR SITE) |
| 10 | UGC-DEB online MA | 2026-27 July Online(OL): 11735 English, 11940 JMC; 2025-26 rows 1251, 1483 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | `:4650` 'UGC DEB' | MATCH |

**Counts:** MATCH 5 · FIX 5 · UNCLEAR 0 · other 0

## Subjects and DEB rows

| Subject | On portal | On our site | DEB online 2025-26/2026-27 | DEB row |
|---|---|---|---|---|
| English | yes | yes | yes | row 11735, 2026-27 July Online(OL) MASTER OF ARTS (ENGLISH); 2025-26 row 1251 |
| Journalism & Mass Communication (MAJMC) | yes | yes | yes | row 11940, 2026-27 July Online(OL) MASTER OF ARTS (JOURNALISM & MASS COMMUNICATION); 2025-26 row 1483 (row 13939 is ODL, not online) |

## Notes
- University publishes its own total (₹72,000); copy it exactly. Registration (₹1,000) and exam fee (₹1,500/semester) are printed separately; do not add them in.
- Two per-year figures are printed (₹36,000/yr next to the total; ₹32,400 under 'Per year' plans). Record both as printed; do not reconcile.
- No-cost EMI 'from ₹3,000/month' is printed; scholarship percentages ignored per rules.
- Proctoring line mixes 'attending campus is not required' with 'on-campus human proctors'; recorded as printed.
- No MA block in lib/data.ts, so the placeholder-cluster ranges do not apply.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Every fact without an official source is recorded as NOT PUBLISHED and dropped; nothing is inferred.
- Fees are recorded per period as printed; totals appear only where the university prints its own total.
- No UNCLEAR rows, so nothing was added to audits/QUESTIONS-FOR-RISHI.md.
