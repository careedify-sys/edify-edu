# Verify: gla-university-online (GLA University, Mathura), online BCA (MAJOR)

**Scope:** online BCA only · **Checked:** 2026-12-02 · **Checker:** fact-checker (BCA chunk b03)
**MAJOR university:** fees are Rishi's. DO NOT CHANGE: list difference only.
**Site record:** `lib/data.ts:7858-7948` (programFees `:7861`; BCA block `:7925-7934`); `data/university-profiles/gla-university-online.json` programmes.BCA
**Official sources read today:** https://glaonline.com/program/online-bca, https://glaonline.com/ (programme list), https://glaonline.com/faq (WebFetch).
**Regulators:** UGC-DEB register copy fetched 2026-12-02 (listed as "G.L.A. University"). NAAC not checked.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official BCA page | Online BCA page on glaonline.com | https://glaonline.com/program/online-bca | 2026-12-02 | FOUND | `:7860` officialUrl glaonline.com | MATCH |
| 2 | Fee | Three tables of parts. Total-programme table: tuition ₹88,500, exam ₹9,000, registration ₹500 and alumni ₹1,800 one-time; "benefit of ₹3000 on total program fee". No single all-in total | same | 2026-12-02 | FOUND (parts only) | `:7927` '₹99,800'; `:7861` programFees.bca 99800 (our sum, per comment) | DIFFERS (MAJOR: list only) |
| 3 | Per semester / year | Semester: tuition ₹14,750 + exam ₹1,500. Year: tuition ₹29,500 + exam ₹3,000; ₹1000 first-year benefit | same | 2026-12-02 | FOUND | not shown | MISSING ON OUR SITE |
| 4 | Duration | 3 years, 6 semesters | same | 2026-12-02 | FOUND | `:7928` '3 Years' | MATCH |
| 5 | Eligibility | 10+2 from a recognised board in any stream; "No prior coding experience is required." | same | 2026-12-02 | FOUND | `:7879` 'Graduation with 50% marks' (top-level); profile 10+2 | DIFFERS (top-level field) |
| 6 | Specialisations | None for BCA; site lists only the standard BCA | https://glaonline.com/ | 2026-12-02 | FOUND | `:7926` Computer Applications, – Data Science, – Financial Technology & AI | DIFFERS |
| 7 | Curriculum | No semester list; topics C, Java, Python, OS, DBMS, web, networking, mobile, cybersecurity, cloud, basic data science | https://glaonline.com/program/online-bca | 2026-12-02 | FOUND (topics only) | none | MISSING ON OUR SITE |
| 8 | Learning method | Weekend live sessions; recordings on the LMS (lms.glaonline.com) | https://glaonline.com/faq | 2026-12-02 | FOUND | none | MISSING ON OUR SITE |
| 9 | Exam mode | "All end-semester examinations are conducted online" on an AI-proctored platform | https://glaonline.com/faq | 2026-12-02 | FOUND | `:7873` 'Online' | MATCH |
| 10 | Career support | Resume building, mock interviews, mentorship, placement opportunities with industry partners | https://glaonline.com/program/online-bca | 2026-12-02 | FOUND | `:7933` generic | MATCH |
| 11 | Employers | Logos only (TCS, Infosys, Wipro, Accenture, Capgemini, Dell); none in text | same | 2026-12-02 | FOUND (logos) | `:7931` Google, Apple, PwC, Reliance, EY, Samsung, Qatar Airways, Tech Mahindra, SBI, HDFC | UNCLEAR (not named in BCA text) |
| 12 | UGC-DEB 2026-27 | Row 11287: 2026-27, July, Online(OL), G.L.A. University, BCA. 2025-26 row 4533 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | FOUND | `:7872` 'UGC DEB' | MATCH |

**Counts:** MATCH 5 · DIFFERS 3 · MISSING ON OUR SITE 3 · UNCLEAR 1

## Notes
- The ₹99,800 on our site is the sum of four printed parts (the data.ts comment at :7861 says so). The brief forbids building totals from parts; GLA itself prints no all-in figure. Not changed: major university.
- The ₹3,000 "benefit on total program fee" would change any all-in figure further. Not applied.

## Questions
- GLA BCA (major, your fee): GLA prints parts only (tuition ₹88,500, exam ₹9,000, one-time ₹500 + ₹1,800, plus a ₹3,000 benefit). Our ₹99,800 is our own sum. Show the parts, or keep ₹99,800? https://glaonline.com/program/online-bca
- GLA BCA: our site lists BCA variants in Data Science and Financial Technology & AI; glaonline.com lists only the standard BCA today. Remove them? https://glaonline.com/
- GLA BCA: our topCompanies (Apple, Qatar Airways, Samsung and others) are not named in GLA's BCA text. Remove? https://glaonline.com/program/online-bca
