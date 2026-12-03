# Verify: jaipur-national-university-online (Jaipur National University), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m02) · Small university.
**Site record:** `lib/data.ts:7407-7460` (MCA block `:7432-7441`); `lib/data/page-content/jaipur-national-university-online-mca.json`. No profile JSON.
**Official sources read today:** https://online.jnujaipur.ac.in/online-mca (Obscura `--obey-robots`); https://www.jnujaipur.ac.in/programmes/online-learning (toolkit polite_get, honest UA, robots allow; the headless browser got a Cloudflare challenge on the main domain, which was not bypassed). The campus admission brochure PDF is image-only.
**Regulators:** UGC-DEB register copy fetched 2026-12-03. NAAC not checked.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | Online MCA page on online.jnujaipur.ac.in | https://online.jnujaipur.ac.in/online-mca | 2026-12-03 | FOUND | no officialUrl | MISSING ON OUR SITE |
| 2 | Fee | India: ₹26,600 each for Sem 1-4; "Total (₹)" ₹1,06,400. SAARC/Africa/Other in USD | same | 2026-12-03 | FOUND | `:7434` 'Not published'; content JSON fee flag and FAQ | DIFFERS (FIX) |
| 3 | Duration | "2 Years"; "2 years (4 Semesters)" | same; online-learning page | 2026-12-03 | FOUND | `:7435` '2 Yrs' | MATCH |
| 4 | Eligibility | 3-year bachelor's any stream; "At least 40% marks... with Mathematics as a subject"; Bridge Program without Maths | both pages (same text) | 2026-12-03 | FOUND | content JSON FAQ omits 40% and the bridge; `:7424` 'Graduation with 50% marks' (wrong floor, unused on MCA) | DIFFERS (FIX) |
| 5 | Specialisations | "Specialization / Combinations / Electives: NA" | online-learning page | 2026-12-03 | FOUND | `:7433` ['General'] | MATCH |
| 6 | Curriculum | Semester I-IV course table (see JSON) | MCA page | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 7 | Project / internship | Sem 4 Industrial Training (20 credits) + Research Paper Publication (5); sem 3 Summer Training Presentation | MCA page | 2026-12-03 | FOUND | `:7439` 'Industry project and virtual internship' | DIFFERS (FIX: official wording) |
| 8 | Learning method | Not stated | MCA page | 2026-12-03 | NOT FOUND | none | MATCH (no claim) |
| 9 | Exam mode | Not stated | MCA page | 2026-12-03 | NOT FOUND | `:7418` 'Online' | NOT PUBLISHED (FIX: drop the line) |
| 10 | Career support | Not stated | MCA page | 2026-12-03 | NOT FOUND | `:7438` topCompanies | NOT PUBLISHED (FIX: drop) |
| 11 | UGC-DEB 2026-27 | Row 11486: 2026-27, July, Online(OL), MCA. Also ODL 13185 "(GENERAL)"; 2025-26 OL 239 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | approvals UGC DEB | MATCH |

**Counts:** MATCH 4 · DIFFERS 3 · MISSING ON OUR SITE 2 · NOT PUBLISHED 2 · UNCLEAR 0

## Notes
- The MCA course table also carries five OMSM-coded M.Sc. Mathematics courses after semester 4. They are excluded from the MCA curriculum.
- Generic Electives include non-computing options (e.g. "Dining etiquettes", "Basics of Baking"). Recorded verbatim.
- Content JSON prints NAAC A+; the page says only "Recognised & accredited". naac.gov.in not checked.

## Decisions (no questions for Rishi)
- Fee: print ₹1,06,400 as the university's own total, with ₹26,600 per semester.
- Content JSON: replace the fee flag and fee FAQ; correct the eligibility FAQ (40%, Maths or Bridge Program).
- Exam mode NOT PUBLISHED: drop "Online". Employer list: drop.
- No rows added to audits/QUESTIONS-FOR-RISHI.md.
