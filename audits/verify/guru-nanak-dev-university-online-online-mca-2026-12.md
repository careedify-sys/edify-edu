# Verify: guru-nanak-dev-university-online (Guru Nanak Dev University), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m02) · Small university.
**Site record:** `lib/data.ts:6446-6510` (MCA block `:6484-6493`); `lib/data/page-content/guru-nanak-dev-university-online-mca.json`; profile `:170` programmes.MCA
**Official sources read today (Obscura `--obey-robots`):** https://gndu-online.in/online-mca-degree-program. Prospectus/eProspectus buttons are "#" anchors.
**Regulators:** UGC-DEB register copy fetched 2026-12-03 (full deb.csv also searched). NAAC not checked.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | Online MCA Degree Program page | https://gndu-online.in/online-mca-degree-program | 2026-12-03 | FOUND | `:6450` officialUrl gndu-online.in; profile pageUrl same | MATCH |
| 2 | Fee | No amount. "Annual & Full Payment", "Easy EMI Options" only | same | 2026-12-03 | NOT FOUND | `:6486` 'Not published'; content JSON fee flag | MATCH |
| 3 | Duration | "2 Years"; 4 semesters | same | 2026-12-03 | FOUND | `:6487` '2 Yrs' | MATCH |
| 4 | Eligibility | Route 1: graduate with Maths/Stats/CS/IT/QT-type elective, 50% (45% SC/ST). Route 2: any bachelor's, 50%, "Mathematics as an elective subject at +2 level" | same | 2026-12-03 | FOUND | content JSON FAQ omits 50%; `:6466` MBA-style top-level (not printed on MCA); profile matches | DIFFERS (FIX content JSON) |
| 5 | Specialisations | None | same | 2026-12-03 | FOUND | `:6485` ['General'] | MATCH |
| 6 | Curriculum / credits | Semester 1-4 lists; "Total Credit 96" | same | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 7 | Project / internship | Sem 4 "Major Project/Industrial Training/Dissertation" | same | 2026-12-03 | FOUND | `:6491` 'Industry project and virtual internship' | DIFFERS (FIX: use official wording) |
| 8 | Learning method | eVo LMS: live video classes, recorded lectures, study material, forums, progress tracking | same | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 9 | Exam mode | End-term exams 70% "AI-proctored online examinations"; internal 30%. Re-fetched 2026-12-03 (final QA F4): the page FAQ also says exams run "via online proctored mode or at designated centers" | same | 2026-12-03 | FOUND | `:6460` 'Online'; profile same | MATCH |
| 10 | Career support | Roles only (software developer, system analyst, IT manager). "85% Placement Rate" counter not recorded | same | 2026-12-03 | FOUND | `:6490` topCompanies list | NOT PUBLISHED for employers (FIX: drop) |
| 11 | UGC-DEB 2026-27 | Row 11374: 2026-27, July, Online(OL), MCA. Also ODL 11756; 2025-26 OL 3433 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | approvals UGC DEB | MATCH |

**Counts:** MATCH 6 · DIFFERS 2 · MISSING ON OUR SITE 2 · NOT PUBLISHED 1 · UNCLEAR 0

## Notes
- The page and our content JSON both carry NAAC A++. naac.gov.in not checked.
- Marketing counters (85% placement, 9.5K+ students, 200+ faculty) are not recorded.

## Decisions (no questions for Rishi)
- Fee NOT PUBLISHED: keep "Not published" and the counsellor line.
- Exam mode FOUND: keep "Online"; the guide can say end-term exams are AI-proctored online (as stated by the university).
- Employer list: drop. Internship line: replace with the semester-4 official wording.
- No rows added to audits/QUESTIONS-FOR-RISHI.md.
