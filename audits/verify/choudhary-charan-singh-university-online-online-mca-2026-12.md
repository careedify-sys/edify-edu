# Verify: choudhary-charan-singh-university-online (Chaudhary Charan Singh University, Meerut), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m05) · Not a major university.
**Site record:** `lib/data.ts:10410-10505` (officialUrl `:10413`, examMode `:10426`, programFees.mca `:10432`, eligibility `:10433`, MCA block `:10451-10462`, MCA eligibility `:10456`); profile `data/university-profiles/choudhary-charan-singh-university-online.json:152`. No MCA hub content JSON.
**Official sources read today:** https://www.ccsuniversitycdoe.com/masters-computer-applications-ol.html (WebFetch and scraping-env polite_get; robots obeyed).
**Regulators:** UGC-DEB register https://deb.ugc.ac.in/Home/HEI_Prog_List (copy fetched 2026-12-03). NAAC not checked.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | Online MCA page on the CCSU CDOE portal | https://www.ccsuniversitycdoe.com/masters-computer-applications-ol.html | 2026-12-03 | FOUND | `:10413` officialUrl; profile pageUrl same | MATCH |
| 2 | Fee | "Total Fees ₹ 62,200/-". Year 1: registration ₹200, exam ₹3,000, course ₹28,000 (annual ₹31,200). Year 2: exam ₹3,000, course ₹28,000 (annual ₹31,000) | same | 2026-12-03 | FOUND | `:10453` '₹62,200'; `:10432` programFees.mca 62200 | MATCH (printed total, includes registration and exam) |
| 3 | Duration | "2 Years"; maximum not stated | same | 2026-12-03 | FOUND | `:10454` '2 Years' | MATCH |
| 4 | Eligibility | Graduate in any stream with Mathematics at 10+2 or UG level, OR BCA/B.Sc. (CS/IT/CA) or equivalent, with 50% marks; 5% relaxation for SC/ST | same | 2026-12-03 | FOUND | `:10456` same rule | MATCH |
| 5 | Specialisations | None named; Sem 4 has "Elective-I from List A" and "Elective-II from List A" (list not printed) | same | 2026-12-03 | FOUND | `:10452` 'General' | MATCH |
| 6 | Curriculum | Sem 1-4 seven courses each with codes MCA-101 to MCA-407 (see JSON); credits not printed | same | 2026-12-03 | FOUND | profile `:152` curriculum (4 items) | MATCH in profile; MISSING as a full list |
| 7 | Project | Not mentioned | same | 2026-12-03 | NOT FOUND | `:10460` internshipType 'Not published' | MATCH |
| 8 | Learning method | "Mode of Learning: Online"; no live or recorded detail | same | 2026-12-03 | FOUND | none | MATCH (nothing more to print) |
| 9 | Exam mode | FAQ: exams "typically conducted online through proctored assessments" | same | 2026-12-03 | FOUND | `:10426` 'Online' | MATCH |
| 10 | Career support | Roles listed (Software Developer, System Analyst, Web & App Developer, DBA, IT Support Specialist); no placement service | same | 2026-12-03 | FOUND | `:10459` topCompanies [] | MATCH |
| 11 | UGC-DEB 2026-27 | Row 11991: 2026-27, July, Online(OL), Choudhary Charan Singh University, MCA. Also ODL 12545 (2026-27), ODL 2358 (2025-26) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | approvals UGC DEB | MATCH |
| 12 | NAAC | Not checked on naac.gov.in | n/a | 2026-12-03 | NOT FOUND | `:10422` 'A++' | not checked |

**Counts:** MATCH 11 · DIFFERS 0 · MISSING ON OUR SITE 1 (full course list) · NOT PUBLISHED 0 · UNCLEAR 0 (plus 1 not checked)

## Notes
- ₹62,200 is the university's own printed total, so it is copied, not summed. It includes the ₹200 registration and both years' exam fees.
- The register has no Online(OL) MCA row for CCSU before 2026-27; 2026-27 is the first Online(OL) MCA year (ODL rows exist for earlier years).

## Decisions (no questions for Rishi)
- No fee, eligibility or spec change. Guide adds the semester course list, "typically" proctored online exams as stated by the university, and the fee breakdown as printed. Guide ready: yes.
- No rows added to audits/QUESTIONS-FOR-RISHI.md.
