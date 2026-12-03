# Verify: assam-don-bosco-university-online (Assam Don Bosco University Online), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m00) · Not a major university (small-uni fee rules apply).
**Site record:** `lib/data.ts:5901-5996` (officialUrl `:5909`, examMode `:5935`, top-level eligibility `:5942`, MCA block `:5960-5969`); `lib/data/page-content/assam-don-bosco-university-online-mca.json` (hub content JSON); `lib/content.ts:4126` MCA entry; `data/university-profiles/assam-don-bosco-university-online.json:207` programmes.MCA.
**Official sources read today:** https://dbuniversity.ac.in/dbucdoe/online-mca (scraping-env polite_get, robots obeyed) and the Online MCA Programme Project Report (session 2025-26) https://dbuniversity.ac.in/dbucdoe/assets/pdf/documents/PPR/MCA.pdf. Brochure and syllabus buttons are javascript placeholders; "View Latest Fees" goes to a lead form (not used).
**Regulators:** UGC-DEB register copy fetched 2026-12-03. NAAC not checked.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | Online MCA page under DBU Online (CDOE) on the main domain | https://dbuniversity.ac.in/dbucdoe/online-mca | 2026-12-03 | FOUND | `:5909` officialUrl dbucdoe; profile `:207` pageUrl same | MATCH |
| 2 | Fee | Page: no rupee figure. PPR 6.3: "INR 26,000/-" for each of semesters 1-4 (Sem 1-3 "includes course and examination fee"; Sem 4 "includes course and project fee"). No total printed | https://dbuniversity.ac.in/dbucdoe/assets/pdf/documents/PPR/MCA.pdf | 2026-12-03 | FOUND | `:5962` 'Not published'; hub JSON tldr, redFlags[0], faqs[5] say no fee is published | FIX (print INR 26,000 per semester as printed, session 2025-26; never a total) |
| 3 | Duration | "2 Years · 4 Semesters"; PPR: "minimum duration of 2 years". Maximum not printed | page; PPR 5.2 | 2026-12-03 | FOUND | `:5963` '2 Yrs' | MATCH |
| 4 | Eligibility | Page: graduate in Computer/IT or any discipline with an IT background, IT experience/training, or "ADBU's Bridge Course". PPR 6.1 (2025-26): graduate "with Mathematics as a subject at the 10+2 or graduation level"; no entrance test | page; PPR 6.1 | 2026-12-03 | FOUND (two versions) | MCA block none; top-level `:5942` 'A graduate in any stream' (not printed on MCA hub); hub JSON faqs[1] 'bachelor's degree with mathematics or computer science' (template); profile `:207` = page text | FIX (two official rules conflict: print neither; remove the hub JSON template rule) |
| 5 | Specialisations | Two: Data Science; Artificial Intelligence & Machine Learning (AI & ML) | page | 2026-12-03 | FOUND | `:5961` 'Artificial Intelligence & Machine Learning', 'Data Science' | MATCH |
| 6 | Curriculum | Sem 1-4 theory, lab and elective slots printed (see JSON); Sem 2 mandatory Service Learning/Community Engagement; PPR: 13 core, 6 elective, 7 practical courses; 30 study hours per credit | page; PPR 5.2-5.3 | 2026-12-03 | FOUND | `lib/content.ts:4126` sem1-sem4 lists | MATCH (content.ts lists agree with the page) |
| 7 | Project / internship | Sem 4 "Major Project"; internship not mentioned | page | 2026-12-03 | FOUND | `:5967` 'Industry project and virtual internship' | FIX (Major Project yes; drop internship) |
| 8 | Learning method | "Live + Recorded Classes on LMS"; digital study materials; interactive LMS; assignments and quizzes; case studies and projects; faculty guidance; discussion forums | page | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 9 | Exam mode | Page: online examination "with live video proctoring, facial recognition, and AI-based monitoring", scheduled on the LMS. PPR 6.5(e): semester-end exams "conducted at designated centres" | page; PPR 6.5(e) | 2026-12-03 | FOUND (two versions) | `:5935` 'Online' | MATCH in substance (online proctored, as the BCA sheet R3 decided); avoid "from home" wording |
| 10 | Career support | Career opportunities section only; the page says the MCA "does not guarantee a specific job role, salary, or career outcome" | page | 2026-12-03 | FOUND | `:5966` topCompanies 8 employers; `:5968` careerOutcome template | FIX (drop employer list; no placement claims) |
| 11 | UGC-DEB 2026-27 | Row 11561: 2026-27, July, Online(OL), Assam Don Bosco University, MCA. 2025-26 OL row 3716; ODL row 8160 (2020-21) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | hub JSON ugcDeb | MATCH |
| 12 | NAAC | not checked. Internal conflict on our side: `data.ts:5931` 'A'; `lib/content.ts:4126` highlight 'NAAC A+' | - | - | NOT CHECKED | as stated | FIX (internal mismatch; content.ts highlight must not state a grade that disagrees with data.ts) |

**Counts:** MATCH 6 · FIX 6 · UNCLEAR 0

## Notes
- The fee is printed only in the 2025-26 Programme Project Report. The CDOE page hides the current fee behind a lead form.
- `lib/content.ts:4126` highlight also says "UGC & AICTE Approved Degree". The page says "NAAC Accredited & AICTE"; not used, AICTE is out of scope here.

## Decisions
- Fee (small uni, R2): show INR 26,000 per semester, labelled per semester and as the 2025-26 PPR figure. Never print a total. Hub JSON tldr, redFlags[0] and faqs[5] change from "not published" to the per-semester figure.
- Eligibility: the page and the PPR differ (IT background or bridge course vs maths at 10+2 or graduation). Two official rules conflict, so neither is printed (R8). Hub JSON faqs[1] template rule is removed; the answer points to the university for the current rule.
- Exam: online proctored (page, and BCA R3 precedent). No "from home" claim.
- Internship and employer list: drop (R5 analogue).
- No rows added to audits/QUESTIONS-FOR-RISHI.md.
