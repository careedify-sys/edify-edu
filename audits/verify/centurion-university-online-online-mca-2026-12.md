# Verify: centurion-university-online (Centurion University of Technology and Management Online), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m00) · Not a major university.
**Site record:** `lib/data.ts:7306-7364` (officialUrl `:7309`, naac `:7317`, examMode `:7320`, programFees mba only `:7326`, feeMin/feeMax `:7328-7329`, top-level eligibility `:7331`, MCA block `:7350-7359`); `lib/data/page-content/centurion-university-online-mca.json` (hub content JSON); `lib/content.ts:4148` MCA entry; `data/university-profiles/centurion-university-online.json:159` programmes.MCA.
**Official sources read today:** https://cutmonline.in/programme-detail/centurion-university/mca.html , https://cutmonline.in/assessment.html , https://cutmonline.in/online-conduction.html , https://cutmonline.in/admission-policy.html (scraping-env polite_get, robots obeyed).
**Regulators:** UGC-DEB register copy fetched 2026-12-03. NAAC not checked.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | Online MCA page on CUOL | https://cutmonline.in/programme-detail/centurion-university/mca.html | 2026-12-03 | FOUND | `:7309` officialUrl cutmonline.in; profile `:159` same | MATCH |
| 2 | Fee | "The total course fee including registration is Rs. 1,01,000/-". Registration Rs. 1,000 (non-refundable); tuition Rs. 25,000 per semester; semester-wise Rs. 26,000 / 25,000 / 25,000 / 25,000; table Total Rs. 1,01,000 | same | 2026-12-03 | FOUND | `:7352` 'Not published'; hub JSON tldr, redFlags[0], faqs[4] say no fee published; `lib/content.ts:4148` metaDesc 'Rs. 120K total' | FIX (print the university's own total Rs. 1,01,000) |
| 3 | Duration | Four semesters printed; header elsewhere "2 years" | same; https://cutmonline.in/ | 2026-12-03 | FOUND | `:7353` '2 Yrs' | MATCH |
| 4 | Eligibility | Not printed on the MCA page; admission policy says eligibility norms are on the website but gives none for MCA | same; https://cutmonline.in/admission-policy.html | 2026-12-03 | NOT FOUND | hub JSON faqs[1] template "bachelor's degree with mathematics or computer science"; top-level `:7331` 'Graduation with 50% marks' | FIX (NOT PUBLISHED: remove template rule; no line) |
| 5 | Specialisations | None named | MCA page | 2026-12-03 | FOUND | `:7351` ['General'] | MATCH |
| 6 | Curriculum | Sem I-IV subjects, type and credits printed; semester totals 27, 26, 18, 12 (no programme total printed) | MCA page | 2026-12-03 | FOUND | `lib/content.ts:4149-4152` sem1-sem4 | MATCH (content.ts agrees) |
| 7 | Project / internship | Sem IV "Project" (6 credits); "coding assignments, mini-projects, and a major project". Internship not mentioned | MCA page | 2026-12-03 | FOUND | `:7357` 'Industry project and virtual internship' | FIX (drop internship) |
| 8 | Learning method | LMS; live interactive online sessions; recorded tutorial videos; Quick Learning Book; web resources; discussion forums; practice assignments | https://cutmonline.in/online-conduction.html ; MCA page | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 9 | Exam mode | CIA online (two 15-question MCQ assignments, 30%); "TEEs are conducted online via a secure proctored examination platform"; January and July cycles; student-booked slots | https://cutmonline.in/assessment.html | 2026-12-03 | FOUND | `:7320` 'Online' | MATCH |
| 10 | Career support | Soft skills training, resume workshops and reviews, interview preparation, placement assistance | MCA page | 2026-12-03 | FOUND | `:7356` topCompanies 8 employers; `:7358` careerOutcome template | FIX (drop employers; use stated items) |
| 11 | UGC-DEB 2026-27 | Row 12390: 2026-27, July, Online(OL), Centurion University of Technology and Management, MCA. 2025-26 OL row 653 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | hub JSON ugcDeb | MATCH |
| 12 | NAAC | not checked | - | - | NOT CHECKED | `:7317` 'A+' | - |

**Counts:** MATCH 6 · FIX 5 · MISSING ON OUR SITE 1 · UNCLEAR 0

## Notes
- The MCA page banner: "Admissions are now closed. Admissions for the Feb '27 session open soon."
- `feeMin/feeMax` 101000 (`:7328-7329`) and `programFees.mba` 101000 are the MBA figure; the MCA total happens to be the same rupee amount (Rs. 1,01,000) on the MCA page.

## Decisions
- Fee (small uni, R2): print Rs. 1,01,000 as the university's own total including registration, with the per-semester split as printed. Hub JSON fee lines change from "not published" to this figure. `lib/content.ts:4148` metaDesc "Rs. 120K total" is wrong and must change or stop printing.
- Eligibility: NOT PUBLISHED. Remove the hub JSON template rule; the answer points to the university.
- Internship and employer list: drop.
- No rows added to audits/QUESTIONS-FOR-RISHI.md.
