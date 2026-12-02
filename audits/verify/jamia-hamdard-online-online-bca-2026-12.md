# Verify: jamia-hamdard-online (Jamia Hamdard, New Delhi), online BCA

**Scope:** online BCA only · **Checked:** 2026-12-02 · **Checker:** fact-checker (BCA chunk b03)
**Site record:** `lib/data.ts:8177-8278` (BCA block `:8230-8239`); `data/university-profiles/jamia-hamdard-online.json` programmes.BCA
**Official sources read today:** CDOE Prospectus 2026-27 https://www.jamiahamdard.ac.in/uploads/files/Prospectus_FINAL_Version_1st_September_2026_(Digital).pdf (pages rendered to images and read: printed pp. 21-22, 28-31, 70); https://www.jamiahamdard.ac.in/uploads/files/Details_of_ODL_and_Online_Programmes_of_CDOE,_JH_2026.pdf; https://www.jamiahamdardonline.ac.in/programs. The BCA programme page on jamiahamdardonline.ac.in returned an empty body (JS).
**Regulators:** UGC-DEB register copy fetched 2026-12-02. NAAC not checked.
**Clone check:** our Jamia BCA fee string ("₹45K – ₹108K") and 6 specs are identical to Graphic Era's (`:8620-8621`). Jamia's real BCA has no specialisations and a per-semester fee.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official BCA listing | "Bachelor of Computer Applications (BCA) - Online and ODL modes" | https://www.jamiahamdardonline.ac.in/programs | 2026-12-02 | FOUND | `:8185` officialUrl jamiahamdard.ac.in | MATCH |
| 2 | Fee | Online list: BCA, "Per Semester fees" ₹16,500; footnote: ₹500 admission (one time) and ₹2000 exam fee included. No total | Prospectus p.21 | 2026-12-02 | FOUND | `:8232` '₹45K – ₹108K' | DIFFERS |
| 3 | Other fees | Exam ₹2,000 per semester; re-appear ₹500 per paper; degree ₹1,500; migration ₹500 | Prospectus p.22 | 2026-12-02 | FOUND | not shown | MISSING ON OUR SITE |
| 4 | Duration | Six semesters | Prospectus p.21 | 2026-12-02 | FOUND | `:8233` '3 Years' | MATCH |
| 5 | Eligibility | "10+2 In any Discipline" | Prospectus p.21 | 2026-12-02 | FOUND | `:8203` "Bachelor's Degree in any Discipline" (top-level) | DIFFERS |
| 6 | Specialisations | None; one BCA course structure (code 401) | Prospectus pp.28-31 | 2026-12-02 | FOUND | `:8231` Data Science, Web Development, Cloud Computing, Cybersecurity, AI & ML, Mobile Development | DIFFERS (fabricated/clone) |
| 7 | Credits | "138 Credits" (Sem I 20, II 22, III 24, IV 24, V 26, VI 22) | Prospectus p.28 | 2026-12-02 | FOUND | not shown | MISSING ON OUR SITE |
| 8 | Curriculum | Sem 1-6 paper lists printed (see JSON) | Prospectus pp.29-31 | 2026-12-02 | FOUND | none | MISSING ON OUR SITE |
| 9 | Project | Industrial Project and Dissertation, Sem 6, 8 credits | Prospectus p.31 | 2026-12-02 | FOUND | `:8237` 'Project-based' | MATCH (vague) |
| 10 | Exam mode | Proctored online exams "through the LMS on Qurio portal"; 8.30 a.m. to 8.30 p.m. window | Prospectus p.70 | 2026-12-02 | FOUND | `:8197` 'Online' | MATCH |
| 11 | Learning method | Not stated for online learners in pages read | prospectus | 2026-12-02 | NOT FOUND | none | n/a |
| 12 | Employers | None named | prospectus | 2026-12-02 | NOT FOUND | `:8236` TCS, Wipro, HCL, Infosys, Tech Mahindra | UNCLEAR (no source) |
| 13 | UGC-DEB 2026-27 | Row 12302: 2026-27, July, Online(OL), BCA. ODL 13751; 2025-26 OL 3390, ODL 4297 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | FOUND | `:8196` 'UGC DEB' | MATCH |

**Counts:** MATCH 5 · DIFFERS 3 · MISSING ON OUR SITE 3 · UNCLEAR 1

## Notes
- The Details PDF prints the same ₹16,500 under "Total Fee with Registration" with no per-semester label; the prospectus labels it "Per Semester fees". The prospectus is the clearer source. No total was built.
- Q85 already asks whether Jamia's BCA hub may show the labelled per-semester figure.
- Learners may move between ODL and Online mode in the first 30 days (notice of 3 Oct 2025, quoted in the prospectus p.70).

## Questions
- Jamia Hamdard BCA: the official fee is ₹16,500 per semester with no total. Our "₹45K-₹108K" and 6 specs are a placeholder clone shared with Graphic Era. Replace them with the per-semester figure (Q85 template) and drop the specs? Prospectus p.21: https://www.jamiahamdard.ac.in/uploads/files/Prospectus_FINAL_Version_1st_September_2026_(Digital).pdf
