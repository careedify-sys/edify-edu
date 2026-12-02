# Verify: silver-oak-university-online (Silver Oak University, Ahmedabad (online)), online BCA

**Scope:** online BCA only · **Checked:** 2026-12-02 · **Checker:** fact-checker (BCA chunk b04)
**Site record:** `lib/data.ts:11154-11243` (no `officialUrl`; examMode `:11167`, feeMin/feeMax 0 `:11170-11171`, eligibility `:11173`, BCA block `:11211-11220`); profile `data/university-profiles/silver-oak-university-online.json:159`; hub content `lib/data/page-content/silver-oak-university-online-bca.json`.
**Page affected:** https://edifyedu.in/universities/silver-oak-university-online/bca (live page not fetched; site values are read from the files named).
**Official sources read:** https://ol.silveroakuni.ac.in/bca and /bca/sem1 to /bca/sem6 (Next.js, rendered with Playwright; robots.txt "Allow: /"); sitemap https://ol.silveroakuni.ac.in/sitemap.xml (23 URLs, no fee page). Obscura timed out at 30 s on the same page.
**Regulators:** UGC-DEB register deb.ugc.ac.in/Home/HEI_Prog_List (copy fetched 2026-12-02). NAAC not re-checked (site sources it from Supabase). NIRF not needed.

**Headline:** Online BCA confirmed: 3 years, 10+2 entry, general programme, semester course lists published. No fee is printed anywhere on the portal, so "Not published" is correct. Exam mode not stated.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online BCA page | Online BCA page with eligibility, duration, learning mode and semester links | https://ol.silveroakuni.ac.in/bca | 2026-12-02 | FOUND | No officialUrl | FIX (missing on our site: add ol.silveroakuni.ac.in) |
| 2 | Fee | No fee on the BCA page, semester pages, home page or any sitemap URL | https://ol.silveroakuni.ac.in/bca | 2026-12-02 | NOT FOUND | `:11213` 'Not published' | MATCH |
| 3 | Duration | "3 Years"; Learning Mode Online | https://ol.silveroakuni.ac.in/bca | 2026-12-02 | FOUND | `:11214` '3 Years' | MATCH |
| 4 | Eligibility | "10+2 from a recognized board or equivalent." | https://ol.silveroakuni.ac.in/bca | 2026-12-02 | FOUND | `:11173` '... 10+2 for UG programmes' | MATCH |
| 5 | Specialisations | None; DEB row reads "BACHELOR OF COMPUTER APPLICATIONS (GENERAL)" | https://ol.silveroakuni.ac.in/bca | 2026-12-02 | FOUND | `:11212` 'General' | MATCH |
| 6 | Curriculum | Course titles printed for Sem 1-4 and 6; the Sem 5 page renders no courses (see JSON) | https://ol.silveroakuni.ac.in/bca/sem1 | 2026-12-02 | FOUND | Not shown | FIX (missing on our site) |
| 7 | Internship / OJT | Sem 4: OJT1 and Internship Training; Sem 6: OJT-III | https://ol.silveroakuni.ac.in/bca/sem4 | 2026-12-02 | FOUND | `:11218` internshipType 'Not published' | FIX (internship is published) |
| 8 | Learning method | Practical learning "through projects, assignments and hands-on programming tasks" | https://ol.silveroakuni.ac.in/bca | 2026-12-02 | FOUND | Not shown | FIX (missing on our site) |
| 9 | Exam mode | Not stated on any portal page read | https://ol.silveroakuni.ac.in/bca | 2026-12-02 | NOT FOUND | `:11167` 'Online' | UNCLEAR |
| 10 | Career claims | Entry-level roles (junior software developer, web developer, IT support executive, system assistant); MCA progression | https://ol.silveroakuni.ac.in/bca | 2026-12-02 | FOUND | `:11215` roles | MATCH |
| 11 | UGC-DEB | 2026-27 July Online(OL) row 12015 "BACHELOR OF COMPUTER APPLICATIONS (GENERAL)"; no 2025-26 BCA row | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | FOUND | `:11165` 'UGC DEB' | MATCH |
| 12 | JSON: addendum Aug 2026; recognition period "2025-26, academic session beginning February, 2026 to 2030-31" | Same period text recorded from the DEB addendum (audits/ugc-deb-2026-08/addendum.json); register row 12015 confirms 2026-27 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | FOUND | page-content JSON lines 5-6, 15 | MATCH |
| 13 | JSON: "grants it 6 programmes for online delivery" | Register now lists 12 Online rows for Silver Oak in 2026-27 (12014-12019 and 13992-13997) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | FOUND | page-content JSON line 6 | FIX (count outdated) |
| 14 | JSON: general BCA, 3 Years, fee not published, private university in Gujarat | As printed / register | https://ol.silveroakuni.ac.in/bca | 2026-12-02 | FOUND | page-content JSON lines 5, 19, 23, 31 | MATCH |

**Counts:** FIX 5 · MATCH 8 · UNCLEAR 1

Verdicts: MATCH = site agrees with the official source; FIX = site is wrong or missing something the source prints; UNCLEAR = no official answer reachable, listed in audits/QUESTIONS-FOR-RISHI.md.

## Notes
- The portal is client-rendered; a plain fetch returns only navigation. Playwright (honest UA, robots allow) rendered the content.
- Program Outcomes (PO/PSO/PEO) text is generic and not recorded.

## Questions
- Q-BCA04-13: Silver Oak online BCA exam mode: we show "Online" but no portal page states how exams are held. https://ol.silveroakuni.ac.in/bca
