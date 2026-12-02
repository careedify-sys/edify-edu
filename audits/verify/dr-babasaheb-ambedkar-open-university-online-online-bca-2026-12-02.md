# Verify: dr-babasaheb-ambedkar-open-university-online (Dr. Babasaheb Ambedkar Open University (BAOU), online programmes portal), online BCA

**Scope:** online BCA only · **Checked:** 2026-12-02 · **Checker:** fact-checker (BCA chunk b02)
**Site record:** `lib/data.ts:3681-3773` (BCA block `:3739-3748`); `data/university-profiles/dr-babasaheb-ambedkar-open-university-online.json:135` programmes.BCA. **Hub:** https://edifyedu.in/universities/dr-babasaheb-ambedkar-open-university-online/bca (not fetched today; site values read from the files).
**Official sources read today:** https://baouonline.edu.in/index.php/bca and https://baouonline.edu.in/index.php/fees-structure (static HTML, read with curl). The portal header reads "Login for Online Programme" and its programme codes end in "OL".
**Regulator:** UGC-DEB register, full copy fetched 2026-12-02 (https://deb.ugc.ac.in/Home/HEI_Prog_List). NAAC and NIRF not checked (NAAC comes from Supabase; nirfindia.org blocked).
**Verdicts:** MATCH / DIFFERS (= FIX) / MISSING ON OUR SITE / UNCLEAR. Every UNCLEAR row is also a line in audits/QUESTIONS-FOR-RISHI.md.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online BCA page | BCA page on baouonline.edu.in (online programmes portal), code BCAOL | https://baouonline.edu.in/index.php/bca | 2026-12-02 | FOUND | `:3687` officialUrl https://baouonline.edu.in; profile pageUrl same page | MATCH |
| 2 | Fee | Fee table row 8: Bachelor of Computer Application (BCA), BCAOL, "₹ 7500/-" Per Semester. No programme total printed | https://baouonline.edu.in/index.php/fees-structure | 2026-12-02 | FOUND | `:3741` fees "₹45K – ₹45K" | DIFFERS (Rs 45,000 is not printed; it is 6 x Rs 7,500 worked out by us) |
| 3 | Other fees | Registration (one-time application processing) ₹1,000; exam ₹100 per course/subject; dissertation/project ₹1,500. International: $500 per semester | https://baouonline.edu.in/index.php/fees-structure | 2026-12-02 | FOUND | Not shown | MISSING ON OUR SITE |
| 4 | Duration | Three-year programme; "The maximum duration is of 8 years" | https://baouonline.edu.in/index.php/bca | 2026-12-02 | FOUND | `:3742` "3 Years"; profile "Three years; maximum duration 8 years" | MATCH |
| 5 | Eligibility | Sem 1: 12th or equivalent; or 10th + ITI (2+ years) + NCVT/GCVT + 12th English exam; or 10th + 3-year polytechnic diploma. No percentage | https://baouonline.edu.in/index.php/bca | 2026-12-02 | FOUND | BCA block has no `eligibility` (hub prints none); profile `:135` block matches | MISSING ON OUR SITE (hub); MATCH (profile) |
| 6 | Lateral entry | Sem 3 entry: 10+3 diploma in CE/IT/CS, or 10+2 with one-year DCA. Year 3 entry: Advance Diploma in Computer Application | https://baouonline.edu.in/index.php/bca | 2026-12-02 | FOUND | Profile highlights carry it | MATCH (profile) |
| 7 | Specialisations | None listed | https://baouonline.edu.in/index.php/bca | 2026-12-02 | FOUND | `:3740` specs ["General Management"] | DIFFERS (a BCA has no "General Management" track here) |
| 8 | Curriculum | Page lists Sem 1 to Sem 3 only (21 courses, codes BCAOL-101 to 307). Sem 4-6 not listed | https://baouonline.edu.in/index.php/bca | 2026-12-02 | FOUND (partial) | Profile curriculum has Sem 1 only | MISSING ON OUR SITE (Sem 2-3) |
| 9 | Learning method | Video lectures (Swadhyay TV) available for most Sem 1-2 courses, "Coming soon" for others; SLM and assignments downloadable; counselling sessions at the study centre | https://baouonline.edu.in/index.php/bca | 2026-12-02 | FOUND | Not shown | MISSING ON OUR SITE |
| 10 | Evaluation | Continuous evaluation (assignments) weightage 30%; term-end evaluation weightage 70%. Mode of the term-end exam not stated | https://baouonline.edu.in/index.php/bca | 2026-12-02 | FOUND | `:3698` examMode "Online" | UNCLEAR (no official statement that exams are online) |
| 11 | Employers named | None | https://baouonline.edu.in/index.php/bca | 2026-12-02 | NOT FOUND | `:3745` topCompanies TCS, Infosys, Wipro, HDFC Bank | DIFFERS (no source) |
| 12 | UGC-DEB 2026-27 | Row 12321: 2026-27, July, Online(OL), BACHELOR OF COMPUTER APPLICATIONS. Also row 12160 ODL, BCA (HONS) 4 years. 2025-26: row 190 Online(OL); row 3746 ODL BCA (Hons) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | FOUND | approvals "UGC DEB" | MATCH (online entitlement listed) |

**Counts:** DIFFERS 3 · MATCH 4 · MISSING 4 · UNCLEAR 1

## Notes
- The online BCA is entitled for 2026-27 in Online(OL) mode; the ODL row is a separate 4-year BCA (Hons).
- The BCA page text reads partly like the ODL prospectus: it says students obtain the application from headquarters, counselling happens at study centres, and the first exam comes about a year after admission. It also says students choose courses "containing 36 Credit" while the listed Sem 1-3 courses carry 66 credits.
- The associate-studentship fee on the BCA page (Rs 400 per 8 credits plus Rs 100) is stated to apply to the BDP course only.

## Questions
- BAOU online BCA fee: the official fee page prints only "₹ 7500/-" per semester plus Rs 1,000 registration and Rs 100 per course exam fee (https://baouonline.edu.in/index.php/fees-structure). Our hub shows "₹45K", a total we worked out. Show the per-semester figure instead?
- BAOU online BCA exam mode: the BCA page gives a 30/70 continuous/term-end split but never says the term-end exam is online (https://baouonline.edu.in/index.php/bca). Our hub prints "Online examinations." Keep it?
