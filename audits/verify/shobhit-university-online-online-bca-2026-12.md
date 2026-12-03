# Verify: shobhit-university-online (Shobhit Institute of Engineering & Technology, Meerut), online BCA

**Scope:** online BCA only · **Checked:** 2026-12-02 · **Checker:** fact-checker (BCA chunk b03)
**Site record:** `lib/data.ts:5682-5755` (BCA block `:5740-5749`; no `officialUrl`). No `data/university-profiles/shobhit-university-online.json`.
**Official sources read today:** https://www.shobhituniversity.ac.in/ links "Online Education: https://shobhit.online" (read today). https://shobhit.online/ and https://shobhit.online/bca/ (WebFetch worked today; the MBA check on 28 Nov reported a block). 2026-27 DEB application https://shobhit.online/pdf/SUM_DEB_Application_2026-27_Session.pdf (text extracted).
**Regulators:** UGC-DEB register copy fetched 2026-12-02 (full deb.csv searched for "shobhit"). NAAC not checked.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official BCA page | Online BCA page on shobhit.online, which shobhituniversity.ac.in links as "Online Education" | https://shobhit.online/bca/ | 2026-12-02 | FOUND | no officialUrl | MISSING ON OUR SITE |
| 2 | Fee | "Rs. 25,000/-" per year; Rs. 75,000/- total for 3 years | https://shobhit.online/bca/ | 2026-12-02 | FOUND | `:5742` '₹90K – ₹90K' | DIFFERS |
| 3 | Other fees | Exam Rs. 3,000/- per year; admission Rs. 500/- one-time; back paper Rs. 1,000 per subject; international USD 520/yr, USD 1560 total | https://shobhit.online/bca/ | 2026-12-02 | FOUND | not shown | MISSING ON OUR SITE |
| 4 | Duration | 3 years, 6 semesters; max not stated | https://shobhit.online/bca/ | 2026-12-02 | FOUND | `:5743` '3 Years' | MATCH |
| 5 | Eligibility | 10+2 from approved board; Mathematics as a subject in 10th; CUET (UG) or SUNET score | https://shobhit.online/bca/ | 2026-12-02 | FOUND | `:5699` 'Graduation with 50% marks' | DIFFERS |
| 6 | Specialisations | BCA page: BCA General, IoT, AI & ML, Cyber Security, Data Science & Big Data Analytics. Home card: AI & ML, Cyber Security only. DEB application: Specialization "--" | https://shobhit.online/bca/ | 2026-12-02 | FOUND | `:5741` 'General Management' | DIFFERS ('General Management' is not a BCA option); official list itself UNCLEAR |
| 7 | Credits | DEB application: Credits 120, entry 10 + 2, duration 3 | https://shobhit.online/pdf/SUM_DEB_Application_2026-27_Session.pdf | 2026-12-02 | FOUND | not shown | MISSING ON OUR SITE |
| 8 | Curriculum | Sem 1 only: English, Applied Mathematics, Intro to Computer Architecture, Data Structures, Programming in C | https://shobhit.online/bca/ | 2026-12-02 | FOUND (partial) | none | MISSING ON OUR SITE |
| 9 | Learning method | Live and recorded lectures, LMS + app, 400+ hours recorded, weekend live classes | https://shobhit.online/bca/ | 2026-12-02 | FOUND | none | MISSING ON OUR SITE |
| 10 | Exam mode | Online proctored exams "monitored live through AI tools" | https://shobhit.online/bca/ | 2026-12-02 | FOUND | `:5693` 'Online' | MATCH |
| 11 | Career support | Resume reviews, interview preparation, job guidance; roles Software Developer, Data Analyst, IT Support Specialist | https://shobhit.online/bca/ | 2026-12-02 | FOUND | `:5744` Management Trainee, Business Analyst, Operations Executive; `:5746` TCS, Infosys, Wipro, HDFC Bank | DIFFERS (MBA-style roles; employers not named in text) |
| 12 | UGC-DEB 2026-27 | No Online(OL) BCA row for 2026-27. Last online BCA row: Sr No 4996, 2025-26, Online(OL), BCA, listed as "Shobit Institute of Engineering & Technology". The 2026-27 Shobhit rows are ODL only (13255, 13256, 13675, 13676 as "Shobit"; 13856 "Shobhit University", BA Yoga), none of them BCA. Corrected 2026-12-03 (MCA QA R3-F2): the first reading missed the "Shobit" spelling | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | `:5692` approvals 'UGC DEB'; `:5748` 'UGC DEB approved BCA' | DIFFERS |
| 13 | DEB application | 2026-27, Session August, "Submitted"; proposes BCA (NA) in OL mode | https://shobhit.online/pdf/SUM_DEB_Application_2026-27_Session.pdf | 2026-12-02 | FOUND | n/a | UNCLEAR (applied, not in register) |

**Counts:** MATCH 2 · DIFFERS 6 · MISSING ON OUR SITE 5 · UNCLEAR 1 (row 13; row 6's official list is also inconsistent)

## Notes
- Major finding: the DEB register fetched today has no online BCA for Shobhit. The university's own 2026-27 application shows it applied (August session). The shobhit.online page still calls the degree UGC-DEB entitled. This mirrors the MBA finding in Q-C02-5.
- The page prints "Total for 3 years Rs. 75,000/-" itself; the exam fee is a separate line and is not inside that total. Not added up.
- The BCA page shows an application deadline of 15 Nov 2024 and copy referring to an MBA and International Business: stale template text.
- The 2026-27 OL application PDF on shobhituniversity.ac.in is a scanned image and was not OCRed.

## Questions
- Shobhit BCA: DEB register has no online BCA row (only a submitted 2026-27 application), but shobhit.online calls it UGC-DEB entitled. Gate the BCA hub as mode-unverified like the MBA (Q-C02-5)? https://shobhit.online/bca/
- Shobhit BCA: specialisation lists disagree across the portal (5 on the BCA page, 2 on the home card). Which list stands? https://shobhit.online/bca/

## Resolution (2 Dec)

Method: a re-fetch was attempted. On this pass, shobhit.online robots.txt carries "User-agent: ClaudeBot / Disallow: /" (Cloudflare managed list), so the page was not re-read. shobhituniversity.ac.in allows crawling, but it carries only the campus BCA (/programmes/engineering/bca.php) and links out to shobhit.online for online study. The value below therefore comes from this sheet's earlier same-day read of the BCA programme page.

| # | Fact | Resolved value (as printed) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| R1 | Specialisations (BCA programme page) | BCA General; Internet of Things; AI & Machine Learning; Cyber Security; Data Science & Big Data Analytics. Decision: this list from the BCA page is the record. The home-page card (AI & ML, Cyber Security) and the page's "In-Demand Specializations" marketing block are not used | https://shobhit.online/bca/ | 2026-12-02 (earlier read; host now disallows ClaudeBot) | FOUND | `lib/data.ts:5741` 'General Management' | FIX (replace with the five options above) |

The Questions above are closed by this resolution (Rishi rule, 2 Dec: no rows in QUESTIONS-FOR-RISHI.md).
