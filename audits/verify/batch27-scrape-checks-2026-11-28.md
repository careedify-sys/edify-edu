# B3 batch 27: official-site checks (2026-11-28)

Why: Rishi's rule of 28 Nov. Before a fee, EMI, rank or eligibility figure that conflicts with our data, or that we cannot back, is changed, kept or deleted, check it on the official site. Keep it as printed if the site prints it. Remove it if the site does not.

Method:
- scraping-env `toolkit.common.polite_get`. It checks robots.txt and sends an honest user agent.
- Official domains only. No stealth mode, no bot-check bypass, no form submitted.
- Raw HTML was saved in the session scratchpad and is not committed.
- Amity BBA is covered by its own sheet: audits/verify/amity-bba-emi-2026-11-28.md.
- Symbiosis BBA (row 26, ₹5,000 registration) is covered by audits/verify/per-semester-fees-2026-11-27.md.

| # | Item | Official page says (as printed) | Source URL | Checked | Status | Action on site |
|---|---|---|---|---|---|---|
| 1 | NMIMS BBA annual fee | Option 1, Annual Payment (3 years): BBA INR 47,000/-; BBA with Business Analytics electives INR 56,400/- | https://online.nmims.edu/programs/hub/bachelors-program | 2026-11-28 | FOUND | Restored ₹47,000 and ₹56,400 per year |
| 2 | NMIMS BBA semester fee | Option 2, Semester (6): INR 25,000/- and INR 30,000/- | same | 2026-11-28 | FOUND | Kept |
| 3 | NMIMS admission processing fee | "Admission Processing Fee of ₹1,200/-" | same | 2026-11-28 | FOUND | Kept, with that label |
| 4 | NMIMS BBA ₹1,41,000 / ₹1,50,000 / ₹1,69,200 / ₹1,80,000 | None of these is printed. ₹1,41,000 and ₹1,69,200 are 3 x the annual fee; ₹1,50,000 and ₹1,80,000 match nothing on the page | same | 2026-11-28 | NOT FOUND | ₹1,50,000, ₹1,80,000 and ₹1,69,200 removed from the posts this batch touched. ₹1,41,000 is lib/data.ts NMIMS BBA `fees`, so lone uses elsewhere stay until Rishi decides (QUESTIONS-FOR-RISHI) |
| 5 | JAIN MBA HR fee | HRM ₹1,60,000; HRM and Finance ₹1,75,000; Marketing and HRM ₹1,75,000; HR and Business Analytics ₹1,75,000 | https://onlinejain.com/online-mba | 2026-11-28 | FOUND | ₹49,000 removed; ₹1,60,000 / ₹1,75,000 used |
| 6 | JAIN MBA HRM payment plans | Pay Semesterly ₹40,000; Annually ₹80,000; One-Time ₹1,60,000; ₹2,500 registration; ₹3,000 exam fee per year | https://onlinejain.com/online-mba/human-resources-management | 2026-11-28 | FOUND | HR semester cell ₹40,000 |
| 7 | JAIN MBA HR dual tracks | Pay Semesterly ₹43,750; Annually ₹87,500; One-Time ₹1,75,000 | https://onlinejain.com/online-mba/hr-finance and https://onlinejain.com/online-mba/hr-marketing | 2026-11-28 | FOUND | Dual-track semester cell ₹43,750 |
| 8 | IGNOU online BBA, "~₹30,900" | The online programme list (BCOMFOL, BCA_NEWOL, BLISOL, BSWGOL, BFTTMOL ... MBAOL) has no BBA, so no BBA fee is printed | https://ignouiop.samarth.edu.in/index.php/site/programmes | 2026-11-28 | NOT FOUND | ₹30,900 removed everywhere. Other posts that claim an IGNOU online BBA are flagged, not changed |
| 9 | VTU online MBA ₹1,41,000 | robots.txt disallows the fetch | vtuonline.ac.in | 2026-11-28 | BLOCKED | Kept from lib/data.ts. Note: data.ts VTU officialUrl points to marwadiuniversity.online, which looks wrong |
| 10 | Amrita NIRF 2025 (#8 University, #26 Management) and Amity NIRF 2025 (#22 University, #49 Management) | robots.txt disallows the ranking pages | nirfindia.org | 2026-11-28 | BLOCKED | Kept from lib/data.ts and the Supabase reconciliation in FIX-LOG; category now stated |
