# Verify: dayananda-sagar-university-online (Dayananda Sagar University), online BCA

**Scope:** online BCA only · **Checked:** 2026-12-02 · **Checker:** fact-checker (BCA chunk b00) · not MAJOR
**Site record:** `lib/data.ts:863-977` (BCA block `:954-963`); `data/university-profiles/dayananda-sagar-university-online.json:276` programmes.BCA
**Official sources read today:** https://dsuonline.com/online-bca/ via Obscura `--obey-robots` with the honest UA. The page loaded in full with no challenge interstitial this time, so nothing was bypassed. Semesters II-VI load on tab click; captured with headless Playwright Chromium carrying the honest UA token (no evasion).
**Regulators:** UGC-DEB register copy fetched 2026-12-02 (the filtered BCA CSV missed DSU because the register spells it "Dayanand Sagar"; rows found in the full register). NAAC not checked.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official BCA page | DSU Online BCA page | https://dsuonline.com/online-bca/ | 2026-12-02 | FOUND | `:869` officialUrl; profile `:276` pageUrl same | MATCH |
| 2 | Fee | "₹1,30,000 Total programme fees". Semester table: Sem 1 ₹22,250 (incl. ₹500 one-time processing), Sems 2-5 ₹21,750, Sem 6 ₹20,750 (exam fee ₹1,250/sem inside). Year table: ₹44,000 / ₹43,500 / ₹42,500. Application fee ₹1,000 separate | same | 2026-12-02 | FOUND | `:956` '₹1.3L' | MATCH |
| 3 | Duration | 3 Years, 6 semesters; maximum not stated | same | 2026-12-02 | FOUND | `:957` '3 Years' | MATCH |
| 4 | Eligibility | Pass in 10+2 or equivalent with minimum 45% aggregate (40% for SC/ST and OBC) | same | 2026-12-02 | FOUND | `:912` 'Graduation with 50% marks' (top-level); profile `:286` matches official | DIFFERS (top-level) |
| 5 | Specialisations | 12 electives, dual specialisation (Major + Minor): AI, Machine Learning, Big Data Analytics, Blockchain Technologies, Full Stack Development, DevOps, Ethical Hacking, Mobile Programming, Database Administration, Advanced Database (NoSQL), IoT, Game Programming | same | 2026-12-02 | FOUND | `:955` 'General Management' | DIFFERS (wrong programme's spec) |
| 6 | Curriculum | Semesters I-VI subjects printed (see JSON). Credits: curriculum table "128 Credits" vs FAQ "102 credits" on the same page | same | 2026-12-02 | FOUND | none | MISSING ON OUR SITE (subjects); credits CONFLICTING (decision: do not print) |
| 7 | Project / internship | Sem 2 Mini Project on Web Programming; Sem 3 Term Paper; Sem 4 Mini Project; Sem 5 Project Stage I; Sem 6 Project Stage II. Internship not printed | same | 2026-12-02 | FOUND (projects) | `:961` 'Industry project and virtual internship' | Projects MATCH; internship NOT PUBLISHED (decision: drop the line) |
| 8 | Learning method | Live online sessions and recorded content; e-Tutorials, e-Content, web resources; LMS mentioned in testimonials only | same | 2026-12-02 | FOUND | none | MISSING ON OUR SITE |
| 9 | Exam mode | "Online Examination", "Convenient online examination format" | same | 2026-12-02 | FOUND | `:905` 'Online' | MATCH |
| 10 | Career support | Career path list (12 roles) with industries; no employer names or placement claims on the BCA page | same | 2026-12-02 | FOUND | `:958` roles 'Management Trainee', 'Business Analyst', 'Operations Executive'; `:960` TCS, Infosys, Wipro, HDFC Bank | DIFFERS (management roles); employers NOT PUBLISHED (decision: drop the line) |
| 11 | UGC-DEB 2026-27 | Row 11609: 2026-27, July, Online(OL), Dayanand Sagar University, BCA. 2025-26 Online row 2167 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | FOUND | approvals UGC DEB | MATCH |

**Counts:** MATCH 5 · DIFFERS 3 · MISSING ON OUR SITE 2 · CONFLICTING 1 · NOT PUBLISHED 2 · UNCLEAR 0

## Notes
- Proposed fix (not MAJOR): specs `:955` from 'General Management' to the 12 official electives; roles `:958` are management roles copied from BBA/MBA, the page lists IT roles (Technical Support Engineer, Software Developer, Web Developer, Data Analyst and others).
- Credits conflict on the same page: 128 in the curriculum table (semester tabs sum to it), 102 in the FAQ. Brochure is behind a form. CONFLICTING (decision: do not print).
- Prior note said dsuonline.com sits behind a Cloudflare bot check. Today it served the page to the honest-UA Obscura client with robots obeyed; no evasion was used.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Credits: CONFLICTING (128 vs 102 on the same page). Decision: do not print.
- Internship and employer list: NOT PUBLISHED. Decision: drop the lines.
- Proposed FIX (not MAJOR): specs `:955` 'General Management' to the 12 official electives; roles `:958` to the IT roles listed on the page.
- No rows were added to audits/QUESTIONS-FOR-RISHI.md.
