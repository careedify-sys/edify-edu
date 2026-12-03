# Verify: guru-kashi-university-online (Guru Kashi University), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m02) · Small university (fees may be fixed).
**Site record:** `lib/data.ts:7365-7406` (MCA block `:7390-7399`); `lib/data/page-content/guru-kashi-university-online-mca.json`; profile `data/university-profiles/guru-kashi-university-online.json:100` programmes.MCA
**Official sources read today (Obscura `--obey-robots`):** https://gkuonline.in/Master-of-Computer-Application.php and its linked syllabus PDF https://gkuonline.in/assets/Syllbus/MCA.pdf.
**Regulators:** UGC-DEB register copy fetched 2026-12-03 (full deb.csv also searched). NAAC not checked.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | MCA page on the GKU Online portal | https://gkuonline.in/Master-of-Computer-Application.php | 2026-12-03 | FOUND | profile `:100` pageUrl same; no officialUrl in data.ts | MATCH |
| 2 | Fee | "Tution Fee : 22500 /- Per Semester"; "Registration + Examination Fee : 2000/- Per Semester"; "Application Fee : 500/-". No total | same | 2026-12-03 | FOUND | `:7392` 'Not published'; content JSON flag and FAQ say no fee | DIFFERS (FIX) |
| 3 | Duration | "2 Years"; PDF shows 4 semesters. No maximum | same; PDF | 2026-12-03 | FOUND | `:7393` '2 Yrs' | MATCH |
| 4 | Eligibility | 3-year bachelor's, 50% (45% reserved), "preferably with Mathematics at 10+2 level or Graduation level"; bridge course without Maths | page | 2026-12-03 | FOUND | `:7382` 'Graduation with 50% marks' (MBA-style, top-level; not printed on MCA by programmeEligibility); content JSON FAQ "with mathematics or computer science"; profile matches | DIFFERS (FIX content JSON) |
| 5 | Specialisations | None named; Discipline Elective baskets in sem 1-2 | PDF | 2026-12-03 | FOUND | `:7391` ['General'] | MATCH |
| 6 | Curriculum | Semester 1-4 lists printed (see JSON) | PDF | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 7 | Credits | Semester totals 24/22/20/21; "Grand Total" 89 (the semesters add to 87) | PDF | 2026-12-03 | FOUND (conflicting) | none | NOT PUBLISHED (decision: no programme credit total) |
| 8 | Project / internship | Semester 4 Dissertation (20 credits). No internship | PDF | 2026-12-03 | FOUND | `:7397` 'Industry project and virtual internship' | DIFFERS (FIX: drop internship wording) |
| 9 | Learning method | Not stated | page | 2026-12-03 | NOT FOUND | none | MATCH (no claim) |
| 10 | Exam mode | Only "continuous assessments and a final exam"; mode not stated | page | 2026-12-03 | NOT FOUND | `:7376` 'Online' | NOT PUBLISHED (FIX: drop the line) |
| 11 | Career support | Roles listed (software developer, system analyst, DBA, cybersecurity, AI/data, cloud). No placement support stated | page | 2026-12-03 | FOUND | `:7396` topCompanies list | NOT PUBLISHED for employers (FIX: drop) |
| 12 | UGC-DEB 2026-27 | Row 11627: 2026-27, July, Online(OL), MASTER OF COMPUTER APPLICATIONS. Also 1246 (2025-26 OL) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | approvals UGC DEB | MATCH |

**Counts:** MATCH 5 · DIFFERS 3 · MISSING ON OUR SITE 1 · NOT PUBLISHED 3 · UNCLEAR 0

## Notes
- The page still shows "Key Admission Deadlines" for January 2025 and August 2025. Not recorded.
- Content JSON (TL;DR, hero) prints NAAC A++. NAAC was not checked on naac.gov.in today.

## Decisions (no questions for Rishi)
- Fee: print ₹22,500 per semester (tuition) as a per-period fee, with the ₹2,000 per-semester registration + exam fee as a separate line. Never a total.
- Content JSON: replace the "does not publish a single confirmed fee" flag and the fee FAQ; correct the eligibility FAQ to the printed rule.
- Credit total: the PDF's 89 and its semester totals (87) disagree. Do not print a programme total.
- Exam mode, internship, employer list: NOT PUBLISHED. Drop the lines.
- No rows added to audits/QUESTIONS-FOR-RISHI.md.

## Role list re-check (final pre-merge QA F5, 2026-12-03)
- Re-fetched https://gkuonline.in/Master-of-Computer-Application.php on 2026-12-03. About Course names software developer/programmer, system analyst/IT consultant, database administrator, cybersecurity specialist, AI/data scientist and cloud & network engineer. The guide roles match; careers.rolesFromUniversity set.
