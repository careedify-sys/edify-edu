# Verify: vivekananda-global-university-online (Vivekananda Global University), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m04) · Not a major university.
**Site record:** `lib/data.ts:4637-4740` (MCA block `:4685-4693`); `lib/data/page-content/vivekananda-global-university-online-mca.json`; profile programmes.MCA
**Official sources:** onlinevgu.com unreachable (HTTP 000; robots.txt unreachable, treated as disallow). Used instead: the OL MCA Programme Project Report https://vgu.ac.in/assets/documents/resources/mandatory-disclosure/disclosure-ol/PPR%20MCA.pdf , linked from https://vgu.ac.in/resources/mandatory-disclosure-for-cdoe/ (polite_get, robots obeyed).
**Regulators:** UGC-DEB register fetched 2026-12-03. NAAC not checked.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | onlinevgu.com unreachable; OL MCA PPR on vgu.ac.in | PPR URL above | 2026-12-03 | BLOCKED (portal) / FOUND (PPR) | profile pageUrl onlinevgu.com | MATCH (URL on record; host down) |
| 2 | Fee | PPR: MCA "65,000" per year, for "Academic Session beginning July 2023" | PPR 6.3 | 2026-12-03 | FOUND (stale) | `:4687` 'Not published'; JSON `:23`, `:63` | MATCH (no current fee published) |
| 3 | Duration | 2 years (4 semesters); maximum 4 years; 90 credits | PPR 5.3 | 2026-12-03 | FOUND | `:4688` '2 Yrs'; JSON `:51` | MATCH |
| 4 | Eligibility | Any graduation "preferably with Mathematics"; non-maths learners must complete bridge courses | PPR 6.2 | 2026-12-03 | FOUND | `:4660` "Any bachelor's degree..."; JSON `:47` maths or CS needed | DIFFERS |
| 5 | Specialisations | AI; CTIS (Cloud Technology & Information Security) | PPR 5.2 | 2026-12-03 | FOUND | `:4686` same two; JSON `:5` | MATCH |
| 6 | Curriculum | Semester I-IV with elective options per track (see JSON) | PPR 5.2 | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 7 | Project / internship | Sem III "Summer Internship" (2 credits); Sem IV major project (16 credits) | PPR 5.2 | 2026-12-03 | FOUND | `:4692` 'Industry project and virtual internship' | DIFFERS ("virtual" not stated) |
| 8 | Learning method | Not reachable | - | 2026-12-03 | BLOCKED | none | NOT PUBLISHED |
| 9 | Exam mode | End-term exam with "proctored examination tool technology"; online slot booking | PPR 6.5 | 2026-12-03 | FOUND | `:4651` 'Online' | MATCH |
| 10 | Career support | Not reachable | - | 2026-12-03 | BLOCKED | `:4691` 8 employers | NOT PUBLISHED (drop) |
| 11 | UGC-DEB 2026-27 | Row 11939: 2026-27, July, Online(OL), MCA. Also ODL 12579 (2026-27); OL 2376 (2025-26) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | approvals 'UGC DEB' | MATCH |
| 12 | NAAC | not checked | - | 2026-12-03 | NOT FOUND | `:4648` 'A+'; JSON `:5`, `:9`, `:43` | not checked |

**Counts:** MATCH 6 · DIFFERS 2 · MISSING ON OUR SITE 1 · NOT PUBLISHED 2 · UNCLEAR 0 (NAAC not checked)

## Notes
- VGU holds both Online(OL) and ODL MCA rows for 2026-27. The online row is 11939.
- The PPR is the disclosed document today, but its fee section is for July 2023.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Use the PPR for curriculum, structure, eligibility and exam mode ("as stated by the university").
- Fee: keep 'Not published'. The 2023 figure is not printed as current.
- Eligibility: replace u.eligibility fallback and JSON `:47` with the PPR rule ("preferably" maths, bridge courses otherwise).
- Internship: reword to "Summer internship (Semester III) and major project (Semester IV)". Employer list: drop.
- Guide-ready: yes, limited (no learning-method or career items). No rows added to audits/QUESTIONS-FOR-RISHI.md.
