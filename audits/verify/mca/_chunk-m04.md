# MCA fact-check, chunk m04 (checked 2026-12-03)

Per-university sheets: `audits/verify/{id}-online-mca-2026-12.md` and `audits/verify/mca/{id}.json`.
DEB rows were searched in the full `deb.csv` by name fragment, not only the MCA extract. SMU ("Sikkim- Manipal") and VTU ("Visveswaraiah") rows exist only under those spellings. NAAC was not checked for any university. No rows were added to audits/QUESTIONS-FOR-RISHI.md.

| id | Official page | DEB 2026-27 OL MCA | Fee verdict | Eligibility verdict | Spec changes | Guide-ready |
|---|---|---|---|---|---|---|
| sgt-university-online | yes (page + brochure) | yes (11522) | DIFFERS (₹98,000 vs printed total ₹1,41,000) | MATCH | none | yes |
| sharda-university-online (MAJOR) | yes | yes (11575) | DIFFERS, note only (₹1,30,000 vs ₹1.2L) | DIFFERS (BCA / B.Sc. CS) | relabel 2, 3 official tracks lack pages | yes |
| shobhit-university-online | BLOCKED (robots disallows ClaudeBot) | NO (latest 2024-25 row 7334) | unsourced ₹70K | not published | none (gated) | no |
| shoolini-university-online (MAJOR) | yes | yes (10825) | DIFFERS, note only | DIFFERS (bridge rule) | remove Cybersecurity | yes |
| sikkim-manipal-university-online (MAJOR) | BLOCKED (onlinemanipal Cloudflare) | yes (12337) | not checked, note only | not published (drop MBA-style) | none | no |
| university-of-mysore-online | yes (page + brochure + syllabus) | yes (11160) | MISSING (printed total ₹72,625) | DIFFERS | none | yes |
| upes-online (MAJOR) | yes (3 spec pages + handbook) | yes (11395) | DIFFERS, note only (₹1,89,999 vs Not published) | DIFFERS | relabel Cybersecurity | yes |
| uttaranchal-university-online (MAJOR) | yes | yes (11369) | MATCH | DIFFERS (MBA-style) | none | yes |
| vignan-university-online (MAJOR) | yes (rendered headless) | yes (9898) | DIFFERS, conflicting official figures, note only | DIFFERS | remove AIML | yes (CS-IT only) |
| vit-university-online (MAJOR) | yes | yes (11266) | MATCH headline; 2nd figure on page, note only | DIFFERS (maths rule) | remove 8, relabel Cybersecurity | yes |
| vivekananda-global-university-online | portal down; OL PPR on vgu.ac.in | yes (11939) | MATCH (not published; PPR fee is 2023) | DIFFERS (bridge rule) | none | yes, limited |
| vtu-online | BLOCKED (robots.txt 500) | yes (11163, 4942, 4943) | MATCH (not published) | not published (drop) | none (DEB names match) | no |

## Proposed site fixes

### Fee fixes (small universities only)
- sgt-university-online: replace `lib/data.ts:5063` '₹98,000' with feePlans.mca like the MBA plan at `:5025`: "Program total fees" ₹1,41,000 (as printed in the July 2026 MCA brochure); course fee ₹35,000 per semester; registration ₹1,000 one-time.
- university-of-mysore-online: replace `:4068` 'Not published' with ₹72,625, "total fee for the whole programme" as stated by the university. Rewrite `lib/data/page-content/university-of-mysore-online-mca.json` red flag `:23` and fee FAQ `:59`.
- shobhit-university-online: `:5760` '₹70K' to 'Not published' (no source).
- vivekananda-global-university-online, vtu-online: keep 'Not published'.

### Spec removals (301 the spec URL to the MCA hub)
- shoolini-university-online: Cybersecurity.
- vignan-university-online: Artificial Intelligence & Machine Learning (it is an add-on certification, not an elective).
- vit-university-online: Data Science, Internet of Things (IoT), Full Stack Development, Cloud Computing, Blockchain Technology, Data Analytics, Software Engineering, Game Development. Keep AIML, Cybersecurity and General.
- Relabel only, keep URLs: sharda (AI & Generative AI; Data Science & Big Data), upes (Cyber Security and Forensics, also JSON tldr `:5`), vit (Cyber Security).
- Offered but no page. Do not add before 9 Jan 2027; mention in guide text: sharda (MLOps & AI Engineering, Full-Stack Development, Cloud Computing), shoolini (Full Stack), vignan (Computer Science and IT).

### Eligibility fixes (MCA-specific line in place of the generic or MBA-style fallback)
- sharda: "BCA / B.Sc. CS" (`:2415` fallback).
- shoolini: 50% (60% international); compulsory bridge course without Maths at +2 or UG (`:1558`).
- university-of-mysore-online: four printed routes (`:4041`; JSON `:47`).
- upes: any graduation "preferably" with maths, 50%; bridge course; 45% with 2 years' experience (`:1066`; JSON `:47` wrongly says maths/CS is needed).
- uttaranchal: computing degree or any graduation "preferably" with maths; 50% (45% reserved); bridge course (`:4888`).
- vignan: 3-year bachelor's, any stream, 50%, 5% SC/ST relaxation, final-semester may apply (`:2518`).
- vit: computing degree 50% (45% SC/ST), or any 3-year bachelor's 50% with maths at 10+2 or graduation (`:5265`).
- vivekananda-global: PPR rule, maths "preferably", bridge courses otherwise (`:4660`; JSON `:47`).
- Drop the line on MCA pages (no source): shobhit `:5740`, sikkim-manipal `:1996`, vtu `:3106`. Neutralise vtu JSON `:47`.

### Exam-mode lines to drop on MCA pages (not published or blocked)
sharda, shoolini, university-of-mysore, shobhit, sikkim-manipal, vtu. Keep: sgt, upes, uttaranchal, vignan, vivekananda-global (online proctored or online platform); vit ('Exam Centre', offline at centres).

### Employer lists and internship lines
- Drop the unsourced topCompanies lists on all 12. Vignan's is already empty.
- No official page says "virtual internship". Reword to the official item: sgt (Internship Sem III + Project Sem IV), sharda (Capstone), shoolini (Project Work), mysore (Project Work), upes (Project Dissertation), uttaranchal (Capstone Project), vignan (Project), vit (Project + Seminar), vgu (Summer Internship Sem III + Major Project Sem IV). Drop for shobhit, smu, vtu.

### Gating (mode-unverified)
- shobhit-university-online: no Online(OL) MCA row for 2025-26 or 2026-27 (latest 2024-25 "Online (Recognised)" row 7334). Gate the MCA hub and spec pages.
- No other university in this chunk needs gating.

### Hub content JSON corrections (lib/data/page-content/*-mca.json)
- university-of-mysore-online-mca.json: `:23` and `:59` fee lines (now ₹72,625); `:47` eligibility.
- upes-online-mca.json: `:47` eligibility; `:5` spec label "Cyber Security and Forensics". Fee lines `:23` and `:63` stay (MAJOR, fee is Rishi's).
- vivekananda-global-university-online-mca.json: `:47` eligibility.
- vtu-online-mca.json: `:47` drop the maths/CS claim.

### Major-university notes for FIX-LOG (no change)
- sharda: portal Total Program Fee ₹1,30,000 (₹32,500/sem, ₹65,000/yr); site ₹1,20,000.
- shoolini: regular ₹2,00,000; ₹1,25,000 after scholarship (₹31,250/sem); Pay-After-Placement ₹1,50,000 (₹1,27,500 + ₹22,500); site ₹1.3L.
- sikkim-manipal: MCA fee not re-checkable (onlinemanipal blocked); site 110000.
- upes: handbook 2026-27 ₹1,89,999 per MCA specialisation (includes optional immersion); site 'Not published'.
- uttaranchal: matches.
- vignan: CS-IT page Total Fee Plan ₹1,10,000 (₹55,000/yr, ₹22,500/sem); brochure ₹45,000/yr; site ₹90K matches neither. The official figures conflict.
- vit: headline ₹1,60,000 matches; the same page's payment table says ₹1,40,000 with 2025-26 instalment dates.
- vtu (not major): site shows NAAC B+ (below B++). Confirm on naac.gov.in and add a warning callout if it holds.
