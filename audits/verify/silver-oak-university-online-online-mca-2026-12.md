# Verify: silver-oak-university-online (Silver Oak University, Ahmedabad), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m05) · Not a major university.
**Site record:** `lib/data.ts:11252-11340` (no officialUrl; naac `:11261`, examMode `:11265`, feeMin/feeMax `:11268-11269`, eligibility `:11271`, MCA block `:11289-11298`); profile `data/university-profiles/silver-oak-university-online.json:99`; hub content `lib/data/page-content/silver-oak-university-online-mca.json`.
**Official sources read today (Next.js, rendered headless with Obscura `--obey-robots`):** https://ol.silveroakuni.ac.in/mca and /mca/sem1 to /mca/sem4. The 2026-12-02 BCA sheet found no fee page in the portal sitemap.
**Regulators:** UGC-DEB register https://deb.ugc.ac.in/Home/HEI_Prog_List (copy fetched 2026-12-03). NAAC not checked.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | "Master of Computer Applications" on the Silver Oak online portal | https://ol.silveroakuni.ac.in/mca | 2026-12-03 | FOUND | profile `:99` pageUrl same; no officialUrl in data.ts | MATCH |
| 2 | Fee | No fee on the MCA page or semester pages | https://ol.silveroakuni.ac.in/mca | 2026-12-03 | NOT FOUND | `:11291` 'Not published' | MATCH |
| 3 | Duration | "Duration 2 Years"; maximum not stated | same | 2026-12-03 | FOUND | `:11292` '2 Years' | MATCH |
| 4 | Eligibility | Bachelor's in any discipline, preferably CS/IT; other streams "may also be considered"; minimum 50% aggregate | same | 2026-12-03 | FOUND | `:11271` 'Graduation in any discipline for PG programmes, 10+2 for UG programmes' (fallback); profile matches official | DIFFERS (50% floor missing; no maths rule is what the university prints) |
| 5 | Specialisations | None named; electives inside semesters | same + semester pages | 2026-12-03 | FOUND | `:11290` 'General'; JSON "no named specialisation" | MATCH |
| 6 | Curriculum | Sem 1-4 course lists with codes (see JSON) | https://ol.silveroakuni.ac.in/mca/sem1 (to sem4) | 2026-12-03 | FOUND | profile curriculum summary | MISSING ON OUR SITE as a full list |
| 7 | Project | Sem 2 "Software Project -I"; Sem 3 "Software Project -II"; Sem 4 "Major project /Training" | semester pages | 2026-12-03 | FOUND | `:11296` 'Not published' | MISSING ON OUR SITE |
| 8 | Learning method | "self-paced learning system"; portal access to "digital lectures and e-resources" | https://ol.silveroakuni.ac.in/mca | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 9 | Exam mode | Not stated | same | 2026-12-03 | NOT FOUND | `:11265` 'Online' | NOT PUBLISHED (decision: drop the line on MCA pages) |
| 10 | Career support | Roles only (software developer, application programmer, system analyst, database executive) | same | 2026-12-03 | FOUND | topCompanies [] | MATCH |
| 11 | UGC-DEB 2026-27 | Row 12016: 2026-27, July, Online(OL), Silver Oak University, "MASTER OF COMPUTER APPLICATIONS (GENERAL)". No earlier MCA row | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | JSON ugcDeb "addendum of August 2026 ... 2025-26, academic session beginning February" | MATCH for entitlement; session wording DIFFERS from the register row (2026-27 July) |
| 12 | NAAC | Not checked on naac.gov.in | n/a | 2026-12-03 | NOT FOUND | `:11261` 'A' | not checked |

**Counts:** MATCH 6 · DIFFERS 2 · MISSING ON OUR SITE 3 · NOT PUBLISHED 1 · UNCLEAR 0 (plus 1 not checked)

## Notes
- The MCA page carries a lorem-ipsum line ("It is a long established fact..."). Template leftover; not recorded.
- The JSON's session wording comes from the August 2026 addendum PDF. The register row today is 2026-27 July. Both are regulator sources; the guide should cite the register row.

## Decisions (no questions for Rishi)
- Fee: stays "Not published".
- Eligibility: add programDetails.MCA.eligibility with the printed rule (any discipline, CS/IT preferred, 50%).
- Exam mode: drop "Online" on MCA pages.
- Content JSON: keep entitlement; prefer the register row (2026-27, July, Online) over the addendum session sentence.
- Guide ready: yes.
- No rows added to audits/QUESTIONS-FOR-RISHI.md.

## Role list re-check (final pre-merge QA F5, 2026-12-03)
- Re-fetched https://ol.silveroakuni.ac.in/mca (raw HTML) on 2026-12-03: roles "software developer, application programmer, system analyst, database executive and IT professional". The guide prints the first four and sets careers.rolesFromUniversity.
