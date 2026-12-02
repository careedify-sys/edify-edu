# Verify: lovely-professional-university-online (Lovely Professional University), online BCA

**Scope:** online BCA only · **Checked:** 2026-12-02 · **Checker:** fact-checker (BCA chunk b00) · **MAJOR: fees are Rishi's. DO NOT CHANGE, list differences only.**
**Site record:** `lib/data.ts:714-861` (BCA block `:817-826`; fee comment `:722-724`; `programFees.bca` `:729`; `feePlans.bca` `:741`); `data/university-profiles/lovely-professional-university-online.json:291` programmes.BCA
**Official sources read today:** https://www.lpuonline.com/bachelor-of-computer-application-course-online (Obscura `--obey-robots`, honest UA; visible text plus the page's embedded programme JSON and FAQ JSON-LD).
**Regulators:** UGC-DEB register copy fetched 2026-12-02. NAAC not checked.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official BCA page | Online BCA page on lpuonline.com | https://www.lpuonline.com/bachelor-of-computer-application-course-online | 2026-12-02 | FOUND | profile `:291` pageUrl same; `:716` officialUrl | MATCH |
| 2 | Fee | "Actual Fee: Rs. 25,000"; "Applicable Fee: Rs. 20,400 per sem" with 20% Student Grant "valid until 5th Dec '26". Includes ₹2,000/sem exam fee; excludes ₹1,000 one-time registration. Lump-sum figure not rendered (toggle only) | same | 2026-12-02 | FOUND (per sem) | `:819` '₹1,11,360–₹1,22,400'; `:741` modes lump sum 111360 / semester-wise 20,400 × 6 | MATCH on ₹20,400/sem; lump sum ₹1,11,360 NOT FOUND today (MAJOR: note only) |
| 3 | Duration | 3 Years, total of 6 semesters; batches start every 6 months | same | 2026-12-02 | FOUND | `:820` '3 Years (6 Semesters)' | MATCH |
| 4 | Eligibility | "10+2 in any stream or equivalent." No % or maths requirement printed | same (FAQ) | 2026-12-02 | FOUND | `:763` MBA graduation text (top-level); profile `:300` '10+2 in any stream or equivalent' | DIFFERS (top-level) / MATCH (profile) |
| 5 | Specialisations | Programme data has an empty Specialization list; structure uses Discipline Specific, Generic and Skill Enhancement electives. No named BCA specialisation | same (embedded programme JSON) | 2026-12-02 | FOUND | `:818` 'Cyber Security', 'Data Science', 'Full Stack Web Development' | DIFFERS |
| 6 | Curriculum | Terms 1-6 printed with DSE/GE/SEC slots (see JSON); credits 124 in programme data | same | 2026-12-02 | FOUND | profile 1 line (Sem 1) | MISSING ON OUR SITE |
| 7 | Project / internship | Term 5 Field Project (or 2 GE courses); Term 6 Term Paper (or 1 GE course); "Project work and Summer Training" | same | 2026-12-02 | FOUND | `:824` 'Industry project and virtual internship' | DIFFERS (wording) |
| 8 | Learning method | Weekend LIVE lectures, LIVE + recorded video lectures, Master Classes, LMS with mobile app, 8-10 hours/week; LinkedIn Learning access | same | 2026-12-02 | FOUND | none | MISSING ON OUR SITE |
| 9 | Exam mode | End Term exams online via LMS "My Class", "proctored Examination methodology" | same (FAQ JSON-LD) | 2026-12-02 | FOUND | `:755` 'Online' | MATCH |
| 10 | Career support | Placement assistance, virtual placement drives, career support (page tab "Placement") | same | 2026-12-02 | FOUND | `:823` topCompanies 10 employers | Recruiters shown as logos only; none of the 10 names appears in page text. NOT PUBLISHED (decision: drop the line) |
| 11 | UGC-DEB 2026-27 | Row 11375: 2026-27, July, Online(OL), Lovely Professional University, BCA. 2025-26 Online row 1178. ODL rows 13662, 3196 also exist | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | FOUND | approvals UGC DEB | MATCH |

**Counts:** MATCH 5 · DIFFERS 3 · MISSING ON OUR SITE 2 · NOT PUBLISHED 1 · UNCLEAR 0

## Notes
- The ₹20,400 price carries a dated grant ("valid until 5th Dec '26"); the deadline is three days away and has been renewed before (`:722-728` comment).
- Lump-sum ₹1,11,360 rests on Rishi's 2026-10-28 confirmation; the lump-sum toggle value did not render in today's read.
- The page offers a free degree for verifiable national/international achievements (sports, R&D, cultural); conditions apply.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Fee (MAJOR): note only. ₹20,400/sem matches; lump sum ₹1,11,360 (Rishi, 28 Oct) did not render today. No change proposed.
- Specialisations: the official programme data has an empty specialisation list. Our three named specs have no official source: NOT PUBLISHED (decision: drop the line; describe DSE/GE electives instead).
- Employer list: NOT PUBLISHED in text (decision: drop the line).
- No rows were added to audits/QUESTIONS-FOR-RISHI.md.
