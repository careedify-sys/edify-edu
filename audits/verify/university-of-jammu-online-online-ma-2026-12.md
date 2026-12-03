# Verify: university-of-jammu-online (University of Jammu Online), online MA

**Scope:** online MA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MA chunk c3) · not a MAJOR university
**Site record:** `lib/data.ts:8924-8974` (MA block `:8949-8958`; top-level eligibility `:8941`); no data/university-profiles entry for MA · **Live page:** https://edifyedu.in/universities/university-of-jammu-online/ma
**Official sources read today:** https://distanceeducationju.in/storage/recruitment_rules/Brochure_2026.pdf, https://distanceeducationju.in/.
**Regulators:** UGC-DEB register copy read 2026-12-03 (deb-ma-2026-12-03.csv, not refetched). NAAC: not checked in this pass. nirfindia.org: blocked (HTTP 403), not needed.
**Offers an online MA:** YES

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MA page | Official online MA listing | https://distanceeducationju.in/storage/recruitment_rules/Brochure_2026.pdf | 2026-12-03 | FOUND | none | MATCH |
| 2 | Fee | Annual Fee (Semester I & II): Tuition & Programme 15,000/- + Examination 5,140/-, printed "Total" 20,140/- per year (Indian). USD 350 international. Application fee Rs. 500/-. No programme total printed | https://distanceeducationju.in/storage/recruitment_rules/Brochure_2026.pdf | 2026-12-03 | FOUND | `:8951` '₹48K – ₹117K' (placeholder cluster) | FIX (placeholder range not backed; show printed per-period figures) |
| 3 | Duration | Four semesters (Semester I-IV), 104 credits; maximum not stated | https://distanceeducationju.in/storage/recruitment_rules/Brochure_2026.pdf | 2026-12-03 | FOUND | `:8952` '2 Years' | MATCH |
| 4 | Eligibility | B.A. (Hons) English, or English Literature in at least 4 semesters; OR any Bachelor's degree with 60% marks | https://distanceeducationju.in/storage/recruitment_rules/Brochure_2026.pdf | 2026-12-03 | FOUND | `:8941` '50% in graduation' (top-level) | FIX (add MA-specific rule) |
| 5 | MA subjects | Official list: English | https://distanceeducationju.in/storage/recruitment_rules/Brochure_2026.pdf | 2026-12-03 | FOUND | `:8950` English, Political Science, Sociology, Psychology, Economics, History, Public Administration (7 templated specs) | FIX (backed: English) |
| 6 | Semester course lists | Published for English, Semester 1-4 (see JSON) | https://distanceeducationju.in/storage/recruitment_rules/Brochure_2026.pdf | 2026-12-03 | FOUND | none | FIX (missing on our site) |
| 7 | Learning method | Delivered "in online mode as per the UGC-DEB Regulations, 2020"; programme operated completely in online/digital/virtual mode | https://distanceeducationju.in/storage/recruitment_rules/Brochure_2026.pdf | 2026-12-03 | FOUND | none | FIX (missing on our site) |
| 8 | Exam mode | Not stated | n/a | 2026-12-03 | NOT PUBLISHED | top-level examMode only | MATCH (decision: drop the line) |
| 9 | Student/career support | Learner Support Services for all programmes: library (37,742+ books), UGC-Infonet e-resources, OPAC, smart classrooms | https://distanceeducationju.in/storage/recruitment_rules/Brochure_2026.pdf | 2026-12-03 | FOUND | `:8953-8957` roles/topCompanies/careerOutcome (template) | FIX (drop template topCompanies/roles: no official source) |
| 10 | UGC-DEB, English | row 10133, 2026-27 July Online(OL) MASTER OF ARTS (ENGLISH); 2025-26 row 280 Online(OL) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | listed `:8950` | MATCH |
| 11 | UGC-DEB, Political Science | no online row in any year | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | NOT FOUND | listed `:8950` | FIX (remove spec: no online row) |
| 12 | UGC-DEB, Sociology | no online row in any year | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | NOT FOUND | listed `:8950` | FIX (remove spec: no online row) |
| 13 | UGC-DEB, Psychology | no online row in any year | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | NOT FOUND | listed `:8950` | FIX (remove spec: no online row) |
| 14 | UGC-DEB, Economics | no online row in any year | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | NOT FOUND | listed `:8950` | FIX (remove spec: no online row) |
| 15 | UGC-DEB, History | no online row in any year | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | NOT FOUND | listed `:8950` | FIX (remove spec: no online row) |
| 16 | UGC-DEB, Public Administration | no online row in any year | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | NOT FOUND | listed `:8950` | FIX (remove spec: no online row) |
| 17 | NAAC | naac.gov.in not checked in this pass; site shows A++ at :8932 | n/a | 2026-12-03 | NOT CHECKED | `:8932` 'A++' | MATCH (not re-checked; no change) |

**Counts:** MATCH 5 · FIX 12 · UNCLEAR 0

## Notes
- Brochure 2026-27 (section H): CDOE "has launched two Online Post Graduate Programmes": M.Com and M.A. English. Home page: "Admission Open for M.A.(English) & M.Com in Online Mode". All other MAs (History, Dogri, Economics, Hindi, Political Science, Punjabi, Urdu, Sociology, Education) are ODL.
- Our site: 7 templated specs; only English is online. Political Science, Sociology, Economics, History: ODL only (no DEB online row). Psychology and Public Administration: not offered by CDOE at all.
- Fee ₹48K – ₹117K (lib/data.ts:8951) is the suspected placeholder range. Official: ₹20,140 per year (the brochure prints this total for Semester I & II). Do not multiply into a programme total.
- Exam mode for the online MA is not stated in the brochure section read. Decision: drop the line.

## Blocked
- https://www.distanceeducationju.in/: www host certificate name mismatch; the bare host https://distanceeducationju.in/ works and was used
- https://www.nirfindia.org/: returns HTTP 403 (per brief); not needed

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Fee: replace the placeholder range with the printed per-period figures, verbatim; never summed.
- Specs: keep only subjects that are on the official online list and have a 2025-26/2026-27 DEB online row.
- Anything not published: dropped, not guessed. No rows added to audits/QUESTIONS-FOR-RISHI.md (no UNCLEAR verdicts).
