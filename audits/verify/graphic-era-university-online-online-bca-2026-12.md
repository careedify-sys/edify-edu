# Verify: graphic-era-university-online (Graphic Era, Dehradun), online BCA (MAJOR)

**Scope:** online BCA only · **Checked:** 2026-12-02 · **Checker:** fact-checker (BCA chunk b03)
**MAJOR university:** fees are Rishi's. DO NOT CHANGE: list difference only.
**Site record:** `lib/data.ts:8565-8657` (BCA block `:8619-8628`; no `officialUrl`, see `:8585`); profile `data/university-profiles/graphic-era-university-online.json` has no BCA data (portal not used then).
**Official sources read today:** https://geuonline.com/bca/ and the scheme PDF https://geuonline.com/wp-content/uploads/2025/03/BCA-Scheme-and-Syllabus-July-2024-Onwards.pdf (pdftotext).
**Portal link to GEU:** http://online.geu.ac.in/ returns 301 to https://geuonline.com/ (checked today); `lib/data.ts:8585` records that geu.ac.in/quick-links/ugc links geuonline.com. The BCA page still carries website-template filler (New York address, hello@domain.com, a "Kempbelle University" testimonial, dummy ESTU course codes in the curriculum tab). Those parts were ignored; only the fee table, eligibility, duration and the linked scheme PDF were used.
**Regulators:** UGC-DEB register copy fetched 2026-12-02. NAAC not checked.
**Clone check:** our Graphic Era BCA fee string and 6 specs are identical to Jamia Hamdard's (`:8231-8232`). GEU's real BCA has no specialisation.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official BCA page | geuonline.com/bca (reached from online.geu.ac.in) | https://geuonline.com/bca/ | 2026-12-02 | FOUND | no officialUrl | MISSING ON OUR SITE |
| 2 | Fee | Per year, Years I-III: Tuition 29000, Exam 1500, Online Course Material 2000, "Total Per Year" 32500 | same | 2026-12-02 | FOUND | `:8621` '₹45K – ₹108K' | DIFFERS (MAJOR: list only) |
| 3 | Duration | 3 years minimum, 6 years maximum | same | 2026-12-02 | FOUND | `:8622` '3 Years' | MATCH |
| 4 | Eligibility | "10+2 with mathematics or its equivalent examination in any stream" | same | 2026-12-02 | FOUND | `:8592` '10+2+3 or its equivalent' (top-level) | DIFFERS |
| 5 | Specialisations | None; Discipline-Specific Elective choices in Sem 2-6 (see JSON) | scheme PDF | 2026-12-02 | FOUND | `:8620` six specs | DIFFERS (placeholder clone) |
| 6 | Curriculum | Sem 1-6 scheme printed (see JSON); BCA (Honors) Sem 7-8 | scheme PDF | 2026-12-02 | FOUND | none | MISSING ON OUR SITE |
| 7 | Credits | Per semester: 20, 20, 21, 22, 22, 20; no programme total printed | scheme PDF | 2026-12-02 | FOUND | none | MISSING ON OUR SITE |
| 8 | Project | Mini Projects 1-3 (Sem 3-5); Capstone Project 6 credits (Sem 6) | scheme PDF | 2026-12-02 | FOUND | `:8626` 'Project-based' | MATCH (vague) |
| 9 | Learning method | Login on admission; video sessions, e-books, announcements, quizzes; counselling sessions | https://geuonline.com/bca/ | 2026-12-02 | FOUND | none | MISSING ON OUR SITE |
| 10 | Exam mode | Not stated | same | 2026-12-02 | NOT FOUND | `:8578` 'Online' | UNCLEAR |
| 11 | Employers | None named | same | 2026-12-02 | NOT FOUND | `:8624` TCS, Wipro, HCL, Infosys, Tech Mahindra | UNCLEAR (no source) |
| 12 | UGC-DEB 2026-27 | Row 11318: 2026-27, July, Online(OL), Graphic Era, BCA. 2025-26 row 3683 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | FOUND | `:8577` 'UGC DEB' | MATCH |

**Counts:** MATCH 3 · DIFFERS 3 · MISSING ON OUR SITE 4 · UNCLEAR 2

## Notes
- The fee table prints a per-year total (32500) but no programme total, and no currency symbol. Nothing was multiplied.
- The scheme PDF is the July 2024 onwards scheme; a July 2023 scheme is also linked. Not read.
- The page's own curriculum tab (communication subjects with ESTU codes, "40 total credits") is template filler and must not be used.

## Questions
- Graphic Era BCA (major, your fee): geuonline.com prints "Total Per Year 32500" (Years I-III) and no programme total. Our "₹45K-₹108K" and 6 specs are the same placeholder as Jamia Hamdard. Replace with the per-year figure and drop the specs? https://geuonline.com/bca/
- Graphic Era BCA: exam mode not stated on the BCA page; our site says Online. Confirm? https://geuonline.com/bca/
