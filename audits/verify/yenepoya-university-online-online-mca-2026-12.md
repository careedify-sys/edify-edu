# Verify: yenepoya-university-online (Yenepoya, Deemed to be University), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m05) · **MAJOR: fees are Rishi's. DO NOT CHANGE, list differences only.**
**Site record:** `lib/data.ts:2277-2370` (examMode `:2288`, officialUrl `:2300`, programFees `:2302` MBA only, eligibility `:2306`, MCA block `:2325-2334`); profile `data/university-profiles/yenepoya-university-online.json:137`. No MCA hub content JSON.
**Official sources read today (JS-rendered; Obscura `--obey-robots`, headless):** https://onlineyenepoya.com/ (links), https://onlineyenepoya.com/programs/online-mca-computer-science-and-it, https://onlineyenepoya.com/programs/online-mca-cloud-computing-and-cyber-security. Brochure is behind a lead form.
**Regulators:** UGC-DEB register https://deb.ugc.ac.in/Home/HEI_Prog_List (copy fetched 2026-12-03). NAAC not checked.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MCA pages | One page per specialisation | https://onlineyenepoya.com/programs/online-mca-computer-science-and-it | 2026-12-03 | FOUND | `:2300` officialUrl onlineyenepoya.com; profile pageUrl = home | MATCH (profile could point to the programme page) |
| 2 | Fee | Both specialisations: Domestic "Yearly Fee Plan" ₹25,000; "Total Fee Plan" ₹50,000. International $417 / $833 | both programme pages | 2026-12-03 | FOUND | `:2327` '₹50K' | MATCH (MAJOR: note only, no change) |
| 3 | Other fees | "One-time registration fee: ₹1,500"; examination fee ₹3,000 per year (Indian, SAARC); $50 international | both programme pages | 2026-12-03 | FOUND | Not shown | MISSING ON OUR SITE (note: ₹50,000 is not all-in) |
| 4 | Duration | "2 Years"; maximum not stated | both programme pages | 2026-12-03 | FOUND | `:2328` '2 Yrs' | MATCH |
| 5 | Eligibility | Three-year bachelor's in any stream, minimum aggregate 50%; 5% relaxation for SC/ST; final-semester students may apply. No maths rule | both programme pages | 2026-12-03 | FOUND | `:2306` 'Graduation with 50% marks from recognized university' (no relaxation); profile null | DIFFERS (relaxation and final-semester route missing; no maths rule is what Yenepoya prints) |
| 6 | Specialisations | MCA in Computer Science and Information Technology; MCA in Cloud Computing and Cyber Security | https://onlineyenepoya.com/ | 2026-12-03 | FOUND | `:2326` same two | MATCH |
| 7 | Curriculum (CS-IT) | Sem 1-3 five subjects each, Sem 4 Project (see JSON) | CS-IT page | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 8 | Curriculum (Cloud and Cyber Security) | Course matrix on the Cloud page is identical to CS-IT, while its highlights name AWS, Azure, SIEM and ethical hacking | Cloud page | 2026-12-03 | FOUND | none | UNCLEAR on the page itself (decision: do not print a Cloud-track semester list) |
| 9 | Credits | FAQ "80 credits"; CS-IT matrix 20+20+20+24 per semester; Cloud matrix 20 each | both pages | 2026-12-03 | FOUND | none | Conflict (decision: do not print a credit total) |
| 10 | Project | Semester 4 is the project ("The final semester is entirely project-focused") | Cloud page FAQ; CS-IT matrix | 2026-12-03 | FOUND | `:2332` 'Industry project and virtual internship' | Project MATCH; internship NOT PUBLISHED (decision: drop "virtual internship") |
| 11 | Learning method | Badge "Live Online Classes"; FAQ: self-learning material and "pre-recorded lectures" on LMS | CS-IT page | 2026-12-03 | FOUND | none | Conflict (decision R8: do not print live vs recorded; LMS access may be printed) |
| 12 | Exam mode | FAQ: "Yes, online proctored examinations will be conducted." | CS-IT page | 2026-12-03 | FOUND | `:2288` 'Online' | MATCH |
| 13 | Career support | Career roles listed only; no placement service described | both pages | 2026-12-03 | FOUND | `:2331` topCompanies 8 employers | NOT PUBLISHED for employers (decision: drop) |
| 14 | UGC-DEB 2026-27 | Row 11173: 2026-27, July, Online(OL), Yenepoya, MASTER OF COMPUTER APPLICATIONS. Also 2025-26 OL 3180; 2024-25 Online (Entitled) 3141 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | approvals UGC DEB | MATCH |
| 15 | NAAC | Not checked on naac.gov.in | n/a | 2026-12-03 | NOT FOUND | `:2285` 'A+' | not checked |

**Counts:** MATCH 6 · DIFFERS 1 · MISSING ON OUR SITE 2 · NOT PUBLISHED 2 · conflicts decided 3 · UNCLEAR 0 (plus 1 not checked)

## Notes
- The Cloud page's HTML title reads "Online MCA in Computer Science and Information Technology", and its course matrix copies the CS-IT one. Treat the Cloud page matrix as a template copy.
- The CS-IT page markets "EMI starting ₹3,210/month*". Not recorded as a fee.

## Decisions (no questions for Rishi)
- Fee (MAJOR): note only. Portal ₹50,000 total plan, ₹25,000 yearly, plus ₹1,500 registration and ₹3,000 exam fee a year; we show ₹50K. No change. FIX-LOG note: ₹50K is the tuition plan, not all-in.
- Eligibility: add programDetails.MCA.eligibility with the printed rule, including the 5% SC/ST relaxation. It is a graduation-any-stream rule because Yenepoya prints exactly that.
- Specs: keep both. Curriculum in the guide: CS-IT track only. Cloud track: describe highlights as stated, no semester list.
- Credits, live vs recorded: conflicting official statements; not printed.
- Internship and topCompanies: drop. Guide ready: yes.
- No rows added to audits/QUESTIONS-FOR-RISHI.md.
