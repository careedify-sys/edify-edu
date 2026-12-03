# Verify: ignou-online (IGNOU Online), online MA

**Scope:** online MA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MA chunk c1)
**Site record:** `lib/data.ts:10301-10409` (MA block `:10386-10395`; top-level eligibility `:10327`); `data/university-profiles/ignou-online.json:342` programmes.MA · **Live page:** https://edifyedu.in/universities/ignou-online/ma
**Official sources read today:** https://ignouiop.samarth.edu.in/index.php/site/programmes and the 10 MA programme-detail pages linked from it (plain HTTP; robots.txt allows all), https://ignouiop.samarth.edu.in/index.php/site/faq. Detail-page URLs are in `audits/verify/ma/ignou-online.json`.
**Regulators:** UGC-DEB register copy read 2026-12-03 (not refetched). NAAC from the naac.gov.in xlsx (as on 14-08-2025) via the 2026-11-28 MBA sheet.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MA listing | 10 online MAs: MEGOL, MHDOL, MSKOL, MAJMCOL, MAJDMOL, MADEOL, MGPSOL, MARDOL, MASSOL, MATSOL | https://ignouiop.samarth.edu.in/index.php/site/programmes | 2026-12-03 | FOUND | profile `:342` pageUrl same | MATCH |
| 2 | Fee | Per year, "Plus Registration Fee & Development Fee as applicable". English, Hindi, Sustainability Science Rs.8200; Sanskrit, Rural Development Rs.8000; J&MC Rs.13500; Journalism and Digital Media ₹10,000; Distance Education, Gandhi and Peace Studies, Translation Studies Rs.7500 | each programme-detail page | 2026-12-03 | FOUND | `:10388` '₹18,000' | FIX (no MA prints ₹18,000; show per-year fee per subject; no total published) |
| 3 | Duration | "2 Years" on every MA page; maximum not printed | same | 2026-12-03 | FOUND | `:10389` '2 Yrs' | MATCH |
| 4 | Eligibility | Varies: most say bachelor's degree (any discipline) from a recognised university; Translation Studies also needs Hindi and English; J&MC also needs computer and internet access. No % floor | same | 2026-12-03 | FOUND | MA block none; top-level `:10327` 50% (MBAOL rule) | FIX (no % floor for MA) |
| 5 | MA subjects | The 10 named above | listing page | 2026-12-03 | FOUND | `:10387` 23 fragments (e.g. 'Open Learning', 'Media', 'Social Work', 'Rural Management') | FIX (replace with the 10 official names; add Journalism and Digital Media) |
| 6 | Course lists | Published for English, Hindi, Sanskrit, J&MC, Gandhi and Peace Studies, Translation Studies; not for the other 4 | detail pages | 2026-12-03 | FOUND (6 of 10) | profile `:342` English summary only | FIX (missing on our site) |
| 7 | Learning method | University-wide FAQ: print material, audio, video, counselling sessions, teleconference, assignments | https://ignouiop.samarth.edu.in/index.php/site/faq | 2026-12-03 | FOUND (not MA-specific) | none | FIX (missing on our site) |
| 8 | Exam mode | Assignments plus "term-end examination" per course; online or centre not stated | same | 2026-12-03 | FOUND | profile `:342` 'Assignments plus term-end examination' | MATCH |
| 9 | Student/career support | Not stated on the MA pages | detail pages | 2026-12-03 | NOT PUBLISHED | `:10393` 'Practical assignments and dissertation'; `:10392` generic employers | FIX (decision: drop internshipType; dissertation only on some MAs) |
| 10 | UGC-DEB, all 10 MAs | 2026-27 July Online(OL) rows: DE 13866, JDM 13867, J&MC 13868, RD 13869, SS 13870, TS 13871, English 13875, GPS 13965, Hindi 13966, Sanskrit 13967. All 10 also hold 2025-26 Online rows | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | approvals | MATCH |
| 11 | NAAC | A++, cycle 1, CGPA 3.56, declared 08-01-2021 | naac.gov.in xlsx as on 14-08-2025 (via 2026-11-28 sheet) | 2026-11-28 | FOUND | `:10316` 'A++' | MATCH (declared over 5 years ago; Q47 already open) |

**Counts:** MATCH 5 · FIX 6 · UNCLEAR 0

## Notes
- The 23-item spec list appears to be programme descriptions comma-split into fragments (see memory "Split spec corruption"). "Social Work" and "Community Development" come from MSWOL, which is a Master of Social Work, not an MA.
- No total fee is published. We do not add per-year fees and registration or development fees into a total.
- The Gandhi and Peace Studies page text says it runs in ODL mode, but it is listed as MGPSOL on the online portal and as Online(OL) in DEB. Recorded as printed.
- MEG allows exit with a PG Diploma in English after 32 credits.

## Decisions
- Fee: replace ₹18,000 with the per-year fee per subject, flagged "plus registration and development fees as applicable". No total.
- Subjects: replace the 23 fragments with the 10 official programme names.
- No rows were added to audits/QUESTIONS-FOR-RISHI.md.
