# Verify: banasthali-vidyapith-online (Banasthali Vidyapith Online), online MA

**Scope:** online MA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MA chunk c3) · not a MAJOR university
**Site record:** `lib/data.ts:9042-9128` (MA block `:9093-9102`; top-level eligibility `:9065`); `data/university-profiles/banasthali-vidyapith-online.json:93` programmes.MA · **Live page:** https://edifyedu.in/universities/banasthali-vidyapith-online/ma
**Official sources read today:** http://banasthali.org/banasthali/wcms/en/home/admissions/highereducation/Online-Education.html.
**Regulators:** UGC-DEB register copy read 2026-12-03 (deb-ma-2026-12-03.csv, not refetched). NAAC: A++ from naac.gov.in xlsx as on 14-08-2025 (via audits/verify/banasthali-vidyapith-online-mba-2026-11-28.md). nirfindia.org: blocked (HTTP 403), not needed.
**Offers an online MA:** YES

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MA page | Official online MA listing | http://banasthali.org/banasthali/wcms/en/home/admissions/highereducation/Online-Education.html | 2026-12-03 | FOUND | profile `:93` | MATCH |
| 2 | Fee | Rs. 48,000/- per annum + one-time course admission fee Rs. 2,000/- (fee cell spans the five MA rows). No total printed | http://banasthali.org/banasthali/wcms/en/home/admissions/highereducation/Online-Education.html | 2026-12-03 | FOUND | `:9095` '₹58K – ₹130K' (placeholder cluster) | FIX (placeholder range not backed; show printed per-period figures) |
| 3 | Duration | 2 Years; maximum not stated | http://banasthali.org/banasthali/wcms/en/home/admissions/highereducation/Online-Education.html | 2026-12-03 | FOUND | `:9096` '2 Years' | MATCH |
| 4 | Eligibility | Bachelor's degree from Banasthali or a university it recognises as equivalent. No % floor for MA | http://banasthali.org/banasthali/wcms/en/home/admissions/highereducation/Online-Education.html | 2026-12-03 | FOUND | `:9065` 'Women only. A Bachelor's degree recognised by Association...' (top-level); top-level `:9065` carries the MBA rule (50%, AIU); profile `:93` matches portal | FIX (add MA-specific rule) |
| 5 | MA subjects | Official list: English, Economics, History, Political Science, Sociology | http://banasthali.org/banasthali/wcms/en/home/admissions/highereducation/Online-Education.html | 2026-12-03 | FOUND | `:9094` English, Political Science, Sociology, Psychology, Economics, History, Public Administration (7 templated specs) | FIX (backed: English, Economics, History, Political Science, Sociology) |
| 6 | Semester course lists | Not published in a readable form | n/a | 2026-12-03 | NOT PUBLISHED | none | MATCH (nothing to add; decision: no syllabus line) |
| 7 | Learning method | Not stated | n/a | 2026-12-03 | NOT PUBLISHED | none | MATCH (decision: drop the line) |
| 8 | Exam mode | Not stated | n/a | 2026-12-03 | NOT PUBLISHED | top-level examMode only | MATCH (decision: drop the line) |
| 9 | Student/career support | Not stated for the online MA | n/a | 2026-12-03 | NOT PUBLISHED | `:9097-9101` roles/topCompanies/careerOutcome (template) | FIX (drop template topCompanies/roles: no official source) |
| 10 | UGC-DEB, English | row 12357, 2026-27 July Online(OL) MASTER OF ARTS (ENGLISH) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | listed `:9094` | MATCH |
| 11 | UGC-DEB, Economics | row 11308, 2026-27 July Online(OL) MASTER OF ARTS (ECONOMICS) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | listed `:9094` | MATCH |
| 12 | UGC-DEB, History | row 12358, 2026-27 July Online(OL) MASTER OF ARTS (HISTORY) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | listed `:9094` | MATCH |
| 13 | UGC-DEB, Political Science | row 12359, 2026-27 July Online(OL) MASTER OF ARTS (POLITICAL SCIENCE) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | listed `:9094` | MATCH |
| 14 | UGC-DEB, Sociology | row 11307, 2026-27 July Online(OL) MASTER OF ARTS (SOCIOLOGY) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | listed `:9094` | MATCH |
| 15 | UGC-DEB, Psychology | no online row in any year | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | NOT FOUND | listed `:9094` | FIX (remove spec: no online row) |
| 16 | UGC-DEB, Public Administration | no online row in any year | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | NOT FOUND | listed `:9094` | FIX (remove spec: no online row) |
| 17 | NAAC | A++; U-0389, cycle 3, CGPA 3.63, declared 11-03-2020; not refetched today | https://naac.gov.in | 2026-12-03 | FOUND | `:9050` 'A++' | MATCH |

**Counts:** MATCH 11 · FIX 6 · UNCLEAR 0

## Notes
- Portal lists five online MAs: English, Economics, History, Political Science, Sociology. All five have 2026-27 DEB Online(OL) rows.
- Our site: 7 templated specs. Five match the portal; Psychology and Public Administration are not offered (no DEB online row, not on the portal). Remove those two.
- Fee ₹58K – ₹130K (lib/data.ts:9095) is the suspected placeholder range. Official: Rs. 48,000 per annum plus Rs. 2,000 one-time. Do not add into a total.
- The table merges the fee and eligibility cells across rows 5-9 (M.A. English to M.A. Sociology); read as applying to all five.
- Women-only admission is recorded at lib/data.ts:9060 from the MBA check (application form "(Only for women)"); the online page read today does not restate it.
- Learning method, exam mode and support: not on the online page. Decision: drop the lines.

## Blocked
- https://www.nirfindia.org/: returns HTTP 403 (per brief); not needed

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Fee: replace the placeholder range with the printed per-period figures, verbatim; never summed.
- Specs: keep only subjects that are on the official online list and have a 2025-26/2026-27 DEB online row.
- Anything not published: dropped, not guessed. No rows added to audits/QUESTIONS-FOR-RISHI.md (no UNCLEAR verdicts).
