# Verify: kurukshetra-university-online (Kurukshetra University), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m02) · Small university.
**Site record:** `lib/data.ts:5366-5470` (MCA block `:5422-5431`; no MCA feePlans). No profile JSON, no MCA content JSON.
**Official sources read today (Obscura `--obey-robots`):** https://www.kukonline.ac.in/online-mca. Semester 2-4 tabs load client-side and were not readable; brochure behind a form. kuk.ac.in not retried (403 / Cloudflare on 27-28 Nov; not bypassed).
**Regulators:** UGC-DEB register copy fetched 2026-12-03. NAAC not checked.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | Online MCA page on kukonline.ac.in | https://www.kukonline.ac.in/online-mca | 2026-12-03 | FOUND | no officialUrl | MISSING ON OUR SITE |
| 2 | Fee | "Lumpsum ₹76,647"; Semester ₹19,947 (1st), ₹18,900 (2nd onwards); ₹1,000 registration in sem 1 included | same | 2026-12-03 | FOUND | `:5424` '₹76.6K' | MATCH (rounded) |
| 3 | Duration | "2 Years" (FAQ "24 to 36 months" depending on pace; not a stated maximum) | same | 2026-12-03 | FOUND | `:5425` '2 Yrs' | MATCH |
| 4 | Eligibility | "Graduation with at least 50% marks (47.5% for SC/ST/Differently abled)" | same | 2026-12-03 | FOUND | none on MCA; `:5404` top-level says no minimum % | MISSING ON OUR SITE (FIX) |
| 5 | Specialisations | None (career tracks only) | same | 2026-12-03 | FOUND | `:5423` ['General'] | MATCH |
| 6 | Curriculum | Semester 1 list only (see JSON) | same | 2026-12-03 | FOUND (partial) | none | MISSING ON OUR SITE |
| 7 | Project / internship | Projects and case-based learning mentioned; sem 1 Seminar. No internship | same | 2026-12-03 | FOUND | `:5429` 'Industry project and virtual internship' | DIFFERS (FIX: drop internship) |
| 8 | Learning method | Live & recorded lectures; LMS; 100+ live lectures; 10+ masterclasses; forums; mentorship | same | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 9 | Exam mode | "conducted online through the LMS platform" | same (FAQ) | 2026-12-03 | FOUND | `:5397` 'Online' | MATCH |
| 10 | Career support | Resume, interview prep, job portal, placement drives "wherever offered"; no guarantee | same | 2026-12-03 | FOUND | `:5428` topCompanies | NOT PUBLISHED for employers (FIX: drop) |
| 11 | UGC-DEB 2026-27 | Row 4935: 2026-27, July, Online(OL), MCA. Also ODL 12551; 2025-26 OL 3165 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | approvals UGC DEB | MATCH |

**Counts:** MATCH 5 · DIFFERS 1 · MISSING ON OUR SITE 4 · NOT PUBLISHED 1 · UNCLEAR 0

## Notes
- The FAQ quotes "approximately ₹10 LPA, according to PayScale". Not recorded.

## Decisions (no questions for Rishi)
- Fee: keep. Optionally add an MCA feePlans entry like the MBA one (Lumpsum ₹76,647; Semester ₹19,947 then ₹18,900; ₹1,000 registration note). Never add the semester figures.
- Eligibility: add programDetails.MCA.eligibility as printed.
- Syllabus: guide prints semester 1 only.
- No rows added to audits/QUESTIONS-FOR-RISHI.md.
