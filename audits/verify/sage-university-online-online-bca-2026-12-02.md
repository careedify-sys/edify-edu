# Verify: sage-university-online (SAGE University (online)), online BCA

**Scope:** online BCA only · **Checked:** 2026-12-02 · **Checker:** fact-checker (BCA chunk b04)
**Site record:** `lib/data.ts:10087-10173` (examMode `:10099`, feeMin/feeMax 0 `:10103-10104`, eligibility `:10106`, BCA block `:10124-10133`). No `officialUrl`, no profile JSON.
**Page affected:** https://edifyedu.in/universities/sage-university-online/bca (live page not fetched; site values are read from the files named).
**Official sources read:** https://sageuniversity.in and https://sageuniversity.edu.in (robots.txt allows ClaudeBot). Both sitemaps read (523 and 812 URLs): only campus BCA pages (e.g. /Courses/bca-specialisation-data-science); no online, CDOE or ODL page. A web search returned only aggregators (not used).
**Regulators:** UGC-DEB register deb.ugc.ac.in/Home/HEI_Prog_List (copy fetched 2026-12-02). NAAC not re-checked (site sources it from Supabase). NIRF not needed.

**Headline:** UGC-DEB lists an online BCA for "Sage University" (Madhya Pradesh), but neither SAGE domain publishes an online BCA page. Every BCA fact on our hub (fee range, 6 specs) is unsourced.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online BCA page | None found: sitemaps list campus BCA courses only, no online/CDOE section | https://sageuniversity.in/sitemap.xml | 2026-12-02 | NOT FOUND | No officialUrl | UNCLEAR |
| 2 | Fee | No online BCA fee published | https://sageuniversity.in/sitemap.xml | 2026-12-02 | NOT FOUND | `:10126` fees '₹36K – ₹90K' | UNCLEAR |
| 3 | Specialisations | No online list. Campus pages (not online) name Cloud Computing, Data Science, Process Automation & AI, Full Stack Development, AI & ML | https://sageuniversity.in/sitemap.xml | 2026-12-02 | NOT FOUND | `:10125` six template specs | UNCLEAR |
| 4 | UGC-DEB | 2026-27 July Online(OL) row 11528 and 2025-26 OL 3696: "Sage University", Private, Madhya Pradesh, BACHELOR OF COMPUTER APPLICATIONS | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | FOUND | `:10098` 'UGC DEB' | MATCH |

**Counts:** UNCLEAR 3 · MATCH 1

Verdicts: MATCH = site agrees with the official source; FIX = site is wrong or missing something the source prints; UNCLEAR = no official answer reachable, listed in audits/QUESTIONS-FOR-RISHI.md.

## Notes
- The register names "Sage University", Madhya Pradesh; SAGE Bhopal is legally a different university, so the row most likely belongs to SAGE University Indore (sageuniversity.in). Inference only.
- Campus specialisation pages were not used as online facts.
- Eligibility `:10106` "50% in graduation" cannot be a BCA entry rule.

## Questions
- Q-BCA04-5: SAGE online BCA: UGC-DEB lists it (row 11528) but neither sageuniversity.in nor sageuniversity.edu.in has an online BCA page; where is the official online page? https://sageuniversity.in
- Q-BCA04-6: SAGE online BCA fee: we show ₹36K – ₹90K with no source; what is the official fee? https://sageuniversity.in
- Q-BCA04-7: SAGE online BCA specs: we show the 6-item template; no official online list exists to check against. Keep, or show a general BCA? https://sageuniversity.in

## Resolution (2 Dec)

Method: robots-obeying Playwright render or plain GET. Both SAGE domains allow ClaudeBot.

| # | Fact | Resolved value (as printed; quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| R1 | Online BCA page | None on any SAGE domain. The sageuniversity.in home page and sitemap have no online or CDOE link. The sageuniversity.edu.in home page, sitemap and mandatory-disclosure page show no online programme. Guessed subdomains (online. and cdoe.sageuniversity.in, online.sageuniversity.edu.in, sageonline.in) do not resolve. sageuniversityonline.com is a parked domain that redirects to /lander, so it is not official | https://sageuniversity.in/ ; https://sageuniversity.edu.in/ | 2026-12-02 | NOT PUBLISHED | no officialUrl | n/a |
| R2 | SAGE Indore self-disclosure | Row "List of UGC-recognized ODL/Online programs, if any": "Link: NA" | https://sageuniversity.in/assets/pdf/Format_Public_Self_Disclosure.pdf | 2026-12-02 | FOUND | n/a | (context: SAGE's own disclosure lists no online programme, although DEB row 11528 exists) |
| R3 | Fee | No official online BCA fee | https://sageuniversity.in/ | 2026-12-02 | NOT PUBLISHED (decision: drop the line) | `lib/data.ts:10126` '₹36K – ₹90K' | FIX (drop) |
| R4 | Eligibility | No official online BCA eligibility | https://sageuniversity.in/ | 2026-12-02 | NOT PUBLISHED (decision: drop the line) | `:10106` '50% in graduation' | FIX (drop) |
| R5 | Specialisations | No official online list. Campus BCA pages were not used | https://sageuniversity.in/ | 2026-12-02 | NOT PUBLISHED (decision: drop the line) | `:10125` six template specs | FIX (drop) |

The Questions above are closed by this resolution (Rishi rule, 2 Dec: no rows in QUESTIONS-FOR-RISHI.md).
