# DSU official portal and MBA re-read (2026-11-28)

**University:** dayananda-sagar-university-online
**Why:** Q80 is answered. www.dsu.edu.in answered HTTP 200 with no challenge, and its "Online Degree Programs" links go to https://dsuonline.com (audits/verify/conflicts-scrape-2026-11-28.md, rows 16-17). This sheet re-reads the MBA page on that portal so the fee, eligibility and exam mode can carry a dated check.

**Method:** scraping-env `toolkit.unicrawl run` (robots checked, honest UA, 3 s per-host delay, http tier then headless Playwright, no stealth), one page, 2026-11-28T06:07 UTC. The run reported 0 restrictions. Verbatim text was read from the run's HTTP cache. The raw capture stays in the session scratchpad and is not committed.

**Source URL for every row:** https://dsuonline.com/online-mba (HTTP 200)

| # | Field | Portal prints today (verbatim) | Site shows | Checked | Verdict |
|---|---|---|---|---|---|
| 1 | Official portal | www.dsu.edu.in links "Online Degree Programs", "Online Degree" and "Online Education" to https://dsuonline.com (conflict sheet row 17) | `lib/data.ts` officialUrl https://dsuonline.com (set 18 Nov, B3) | 2026-11-28 | MATCH. officialUrl unchanged; profile sameAs already emitted |
| 2 | Total fee (M5) | "Total Fees INR 1,30,000/-" in the header block. The semester-wise and annual tables both end "Total Fees INR 1,30,000" | ₹1,30,000, labelled Total Fees | 2026-11-28 | MATCH (amount and label) |
| 3 | Semester-wise table | Sem 1: Processing 500, Exam 1,875, Tuition 30,500, Total 32,875. Sems 2-4: Exam 1,875, Tuition 30,500, Total 32,375 | feePlans rows Semester 1 ₹32,875; Semesters 2, 3 and 4 ₹32,375; tuition ₹30,500; exam ₹1,875; processing ₹500 | 2026-11-28 | MATCH |
| 4 | Annual table | Year 1: 500, 3,750, 61,000, 65,250. Year 2: 3,750, 61,000, 64,750 | Year 1 ₹65,250; Year 2 ₹64,750 | 2026-11-28 | MATCH |
| 5 | Application fee | "one-time non-refundable application fee of ₹1,000/-" | extras: Application fee ₹1,000 one-time | 2026-11-28 | MATCH |
| 6 | EMI | No "EMI" or "instalment" text on the page | notes: DSU publishes no EMI figure | 2026-11-28 | MATCH |
| 7 | UGC-DEB / online mode line | "UGC & DEB Approved Yes"; "UGC-Entitled 2 Year Course"; "Learning Mode Completely Online at Flexible Pace" | approvals UGC DEB; DEB register row 2026-27 Online (18 Nov sheet) | 2026-11-28 | MATCH (portal line). The register read stays the 18 Nov one |
| 8 | Eligibility (M3) | Bachelor's degree "of minimum three years duration"; "not less than 50% aggregate marks in all years of the qualifying degree examination"; SC / ST / OBC "relaxation up to 45%" | B4 block: Bachelor's degree of at least 3 years with not less than 50% aggregate in all years (relaxation up to 45% for SC/ST/OBC); stat grid Grad + 50% | 2026-11-28 | MATCH |
| 9 | Exam mode (M6) | "Online Examination" in the programme highlights; "End-term examinations aligned with online MBA degree programs" | examMode Online, tier 'online': "Online" / "Exams are online." No from-home claim | 2026-11-28 | MATCH |
| 10 | Duration | "Duration 2 Years (4 Semesters)"; header block "1st Semester Fees INR 32,875/-", "2nd-4th Semester Fees INR 32,375/- per sem" | 2 Years | 2026-11-28 | MATCH |
