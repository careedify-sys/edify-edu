# Verify: sgt-university-online (SGT University, Gurugram), online BCA

**Scope:** online BCA only · **Checked:** 2026-12-02 · **Checker:** fact-checker (BCA chunk b03)
**Site record:** `lib/data.ts:4991-5095` (BCA block `:5072-5081`); `data/university-profiles/sgt-university-online.json` programmes.BCA
**Official sources read today:** https://sgtonline.in/bca.html (WebFetch); brochure https://sgtonline.in/assets/files/online-bca-brochure-2026-July.pdf (linked from the page as "Download Brochure", text extracted with pdftotext). sgtonline.in is the CDOE portal that sgtuniversity.ac.in links (see lib/data.ts:4993 C01 note).
**Regulators:** UGC-DEB register copy fetched 2026-12-02 (scratchpad deb-bca-2026-12-02.csv). NAAC not checked. NIRF not used.
**Fresh check note:** SGT was known as a data clone of GLS. Everything below was read fresh from SGT's own pages.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official BCA page | Online BCA page on sgtonline.in with brochure (July 2026) | https://sgtonline.in/bca.html | 2026-12-02 | FOUND | `lib/data.ts:4997` officialUrl sgtonline.in; profile pageUrl same | MATCH |
| 2 | Fee | Brochure (India & SAARC, INR): Reg Fee one time 1000; Course Fee sem-wise 23,000; "Program Fees" 1,39,000. Page: ₹23,000 per semester | brochure PDF | 2026-12-02 | FOUND | `:5074` '₹1,39,000' | MATCH |
| 3 | Fee, international | USD: Reg 20, sem-wise 350, Program Fees 2,120 | brochure PDF | 2026-12-02 | FOUND | not shown | MISSING ON OUR SITE (minor) |
| 4 | Duration | 3 years (6 semesters); maximum not stated | https://sgtonline.in/bca.html | 2026-12-02 | FOUND | `:5075` '3 Yrs' | MATCH |
| 5 | Credits | "Total Credits = 128" | brochure PDF | 2026-12-02 | FOUND | not shown | MISSING ON OUR SITE |
| 6 | Eligibility | "12th Pass"; "No Science Background Required"; bridge courses for non-tech learners | https://sgtonline.in/bca.html | 2026-12-02 | FOUND | `:5025` top-level "Bachelor's degree in any discipline" (MBA text); profile '12th Pass' | DIFFERS (top-level field) |
| 7 | Specialisations | "SPECIALIZATION ON OFFER: 05": AI & ML, Data Science, Full Stack Web Dev., Cyber Security, Cloud Computing; chosen in Sem 4 | brochure PDF | 2026-12-02 | FOUND | `:5073` AI & ML, Cyber Security, Data Science | DIFFERS (Full Stack Web Development and Cloud Computing missing) |
| 8 | Curriculum | Sem 1-6 subject list printed (see JSON); Specialization Courses I-V in Sem 4-6 | https://sgtonline.in/bca.html | 2026-12-02 | FOUND | no syllabus block | MISSING ON OUR SITE |
| 9 | Internship / project | Internship I (Sem 3), Internship II (Sem 5); no capstone named | https://sgtonline.in/bca.html | 2026-12-02 | FOUND | `:5079` 'Industry project and virtual internship' | DIFFERS (wording; no "virtual" or capstone stated) |
| 10 | Learning method | LMS; weekend live lectures (about 4h Sat, 6h Sun); recordings; SLM; forums; 24x7 helpdesk; mentor | https://sgtonline.in/bca.html | 2026-12-02 | FOUND | profile BCA has no learning items | MISSING ON OUR SITE |
| 11 | Exam mode | "Online Exams - Secure exams from home." | brochure PDF | 2026-12-02 | FOUND | `:5017` 'Online' | MATCH |
| 12 | Career support | Center for Career Advancement, recruitment drives, mock interviews; brochure "100% Placement Assistance" (assistance, not a rate) | page + brochure | 2026-12-02 | FOUND | `:5080` careerOutcome generic | MATCH (no conflict) |
| 13 | Recruiters | Page shows logos only; brochure "275+ Recruiters" and alumni employers in success stories | page + brochure | 2026-12-02 | FOUND | `:5078` Google, Amazon, Deloitte, Adobe, Microsoft, PolicyBazaar, Accenture, Kohler, Electrolux, '500+ recruiters' | UNCLEAR (Kohler, Electrolux, "500+" not in SGT text; likely GLS clone residue) |
| 14 | UGC-DEB 2026-27 | Row 10851: 2026-27, July, Online(OL), Shree Guru Gobind Singh Tricentenary University, BCA. 2025-26 row 811 Online(OL) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | FOUND | approvals 'UGC DEB' `:5016` | MATCH |

**Counts:** MATCH 6 · DIFFERS 3 · MISSING ON OUR SITE 4 · UNCLEAR 1

## Notes
- The brochure prints a programme total (₹1,39,000), so the site figure is copied from a published total, not summed.
- The brochure prints "Highest Package: INR 36 LPA" and "10,000+ Alumni". These are not recorded as usable facts (salary/stat rule).
- The BCA page names its specialisations in a different order and once calls the career centre "CRC"; the brochure is the cleaner source for the list.
- Specialisation-to-course mapping was read from the brochure's text layout; a visual check of page 4 of the brochure would confirm it before publishing course lists per track.

## Questions
- SGT BCA topCompanies on our site include Kohler, Electrolux and "500+ recruiters", none named in SGT's BCA text (brochure says 275+). Remove or keep? https://sgtonline.in/assets/files/online-bca-brochure-2026-July.pdf
