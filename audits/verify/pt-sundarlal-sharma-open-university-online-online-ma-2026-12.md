# Verify: pt-sundarlal-sharma-open-university-online (PSSOU Bilaspur), online MA

**Scope:** online MA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MA chunk c1)
**Site record:** `lib/data.ts:10508-10591` (MA block `:10548-10557`; top-level eligibility `:10530`; NAAC `:10520`); `data/university-profiles/pt-sundarlal-sharma-open-university-online.json:156` programmes.MA · **Live page:** https://edifyedu.in/universities/pt-sundarlal-sharma-open-university-online/ma
**Official sources read today:** https://www.pssou.ac.in/academic-programs and the six OL programme pages `/program/OL_MAENG`, `OL_MAHIN`, `OL_MASAN`, `OL_MAEDU`, `OL_MAPOL`, `OL_MASOC` (plain HTTP; robots.txt has content-signal comments only, no Disallow).
**Regulators:** UGC-DEB register copy read 2026-12-03 (not refetched). NAAC from the naac.gov.in xlsx (as on 14-08-2025) via the 2026-11-28 MBA sheet.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MA pages | Six OL_ MA programme cards on Academic programs | https://www.pssou.ac.in/academic-programs | 2026-12-03 | FOUND | profile `:156` pageUrl same | MATCH |
| 2 | Fee | "Fee (OL)" per year, Previous / Final: English ₹12,820 / ₹13,720; Hindi ₹13,600 / ₹12,700; Sanskrit, Education, Political Science ₹13,720 / ₹12,820; Sociology ₹29,930 / ₹13,720 | each OL_ page | 2026-12-03 | FOUND | `:10550` 'Not published' | FIX (show per-year fee per subject; no total published) |
| 3 | Duration | Two yearly parts printed: "M.A. (PREVIOUS)" and "M.A. (FINAL)"; admission on a yearly basis. No separate duration line | each OL_ page | 2026-12-03 | FOUND | `:10551` '2 Years' | MATCH |
| 4 | Eligibility | English, Hindi: "Graduate from recognized Board/University in any stream." Education, Political Science, Sanskrit, Sociology: field blank | OL_MAENG, OL_MAHIN; others | 2026-12-03 | FOUND (2 of 6) | top-level `:10530` "Bachelor's degree with 50% marks"; profile `:156` English rule | FIX (no 50% floor printed; NOT PUBLISHED for 4 subjects, decision: drop the line) |
| 5 | MA subjects | English, Hindi, Sanskrit, Education, Political Science, Sociology | academic-programs | 2026-12-03 | FOUND | `:10549` same six | MATCH |
| 6 | Year-wise paper lists | Previous and Final papers printed for all six (see JSON) | each OL_ page | 2026-12-03 | FOUND | profile curriculum is subject list only | FIX (missing on our site) |
| 7 | Learning method | Admission "conducted through online mode"; e-SLM access; faculty guide "self-learning material, and learner counselling" | each OL_ page | 2026-12-03 | FOUND | none | FIX (missing on our site) |
| 8 | Exam mode | Assignments (TMA), Term End Examination (TEE), Project/Viva-Voce if applicable. Online or centre not stated | each OL_ page | 2026-12-03 | FOUND | profile `:156` null | FIX (add evaluation pattern) |
| 9 | Student/career support | Not stated | each OL_ page | 2026-12-03 | NOT PUBLISHED | `:10555` internshipType 'Not published' | MATCH |
| 10 | UGC-DEB | 2026-27 July Online(OL): English 11577, Sociology 11578, Hindi 11579, Sanskrit 11580, Education 11581, Political Science 13457. No 2025-26 online MA rows | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | `:10556` six subjects in the UGC grant | MATCH |
| 11 | NAAC | PANDIT SUNDARLAL SHARMA (OPEN) UNIVERSITY CHHATTISGARH: A+, cycle 1, CGPA 3.28, declared 21-04-2023 | naac.gov.in xlsx as on 14-08-2025 (via 2026-11-28 sheet) | 2026-11-28 | FOUND | `:10520` 'A+' | MATCH |

**Counts:** MATCH 6 · FIX 5 · UNCLEAR 0

## Notes
- The OL_ pages carry the heading "Open and Distance Learning" and show "Fee (ODL) ₹0.00" next to the "Fee (OL)" figure. We record only the OL figure.
- The Sociology Previous-year fee is ₹29,930, more than double every other MA year. It is recorded as printed. Treat it with care if published, and say "as printed on the university page".
- No total is published, so we do not add the two years together.
- Paper credits print as 0 and e-SLM/syllabus links say "Not Available". Only the paper titles are recorded.

## Decisions
- Fee: replace 'Not published' with the per-year OL fees per subject, flagged indicative. No total.
- Eligibility: use "graduate in any stream" for English and Hindi only. Drop the 50% floor for the MA.
- No rows were added to audits/QUESTIONS-FOR-RISHI.md.
