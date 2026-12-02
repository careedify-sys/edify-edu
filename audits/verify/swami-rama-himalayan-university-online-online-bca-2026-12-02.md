# Verify: swami-rama-himalayan-university-online (Swami Rama Himalayan University (online)), online BCA

**Scope:** online BCA only · **Checked:** 2026-12-02 · **Checker:** fact-checker (BCA chunk b04)
**Site record:** `lib/data.ts:10845-10948` (officialUrl `:10851`, programFees `:10853`, examMode `:10882`, eligibility `:10888`, BCA block `:10926-10935`); profile `data/university-profiles/swami-rama-himalayan-university-online.json:170`; hub content `lib/data/page-content/swami-rama-himalayan-university-online-bca.json`.
**Page affected:** https://edifyedu.in/universities/swami-rama-himalayan-university-online/bca (live page not fetched; site values are read from the files named).
**Official sources read:** https://srhuonline.com/online-bca-hons.html; https://srhuonline.com/fee-structure.html; https://srhuonline.com/Assesment-&-exam-regulation.html. robots.txt allows (Disallow /demo only).
**Regulators:** UGC-DEB register deb.ugc.ac.in/Home/HEI_Prog_List (copy fetched 2026-12-02). NAAC not re-checked (site sources it from Supabase). NIRF not needed.

**Headline:** 4-year BCA (Hons) confirmed, with a BCA exit after 3 years (6 semesters). SRHU prints a full fee table: **Total Regular Fee ₹97,000**, yearly-payment ₹89,000, one-time ₹85,000. Our hub and content JSON say no fee is published, which is false.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online BCA page | Online BCA (Hons), mode Online; admissions open for January 2027 intake | https://srhuonline.com/online-bca-hons.html | 2026-12-02 | FOUND | `:10851` officialUrl | MATCH |
| 2 | Fee | Total Regular Fee ₹97,000; Yearly Payment ₹89,000 ("save ₹8,000"); One-Time Payment ₹85,000 ("save ₹12,000"). Per semester: Enrollment ₹1,000 (Sem I only), Program ₹10,000, Exam ₹2,000; ₹13,000 Sem I, ₹12,000 Sem II-VIII | https://srhuonline.com/fee-structure.html | 2026-12-02 | FOUND | `:10928` 'Not published'; `:10885-10886` 0 | FIX (missing on our site: ₹97,000 total as printed) |
| 3 | Other fee lines | Supplementary exam ₹1,000 per course. Separate "BCA (Hons) with Internship": ₹1,25,000 regular, ₹1,17,000 yearly, ₹1,13,000 one-time | https://srhuonline.com/fee-structure.html | 2026-12-02 | FOUND | Not shown | FIX (missing on our site) |
| 4 | Fee inconsistencies on SRHU pages | Fee page "Quick Comparison" shows BCA (Hons) yearly ₹22,000 and regular ₹24,000; BCA page payment box shows ₹7,500 / ₹14,000 / ₹13,500. Neither matches the detailed table | https://srhuonline.com/fee-structure.html | 2026-12-02 | FOUND | n/a | UNCLEAR |
| 5 | Duration | "4 Years" (8 semesters); exit after 3 years (6 semesters) with a BCA, 4 years with BCA (Hons). One body line still says "three-year" | https://srhuonline.com/online-bca-hons.html | 2026-12-02 | FOUND | `:10929` '4 Years' | MATCH (add 3-year exit) |
| 6 | Eligibility | "passed 12th or an equivalent examination from a recognised board"; no % or maths | https://srhuonline.com/online-bca-hons.html | 2026-12-02 | FOUND | `:10888` MBA eligibility (graduation 50%) at record level | FIX (BCA: 12th or equivalent) |
| 7 | Specialisations | None. Electives: DSE-I NoSQL Databases / Intro to NLP; DSE-II E-Commerce / Multimedia and Animations; DSE-III Digital Image Processing / Cyber Security Ethics and Laws; DSE-IV Applied Data Science using Python / Fundamentals of Ethical Hacking | https://srhuonline.com/online-bca-hons.html | 2026-12-02 | FOUND | `:10927` 'General' | MATCH |
| 8 | Structure | 8 semesters of 20 credits each; Internship/Skill Certification (Sem V, 2 cr); Project Work (Sem VI, 5 cr); Major Project/Research (Sem VII, 8 cr); Project Development & Dissertation (Sem VIII, 12 cr); honours-with-research track in Sem VIII | https://srhuonline.com/online-bca-hons.html | 2026-12-02 | FOUND | `:10933` internshipType 'Not published' | FIX (internship and projects are published) |
| 9 | Curriculum | Semester I-VIII course lists printed (see JSON) | https://srhuonline.com/online-bca-hons.html | 2026-12-02 | FOUND | Not shown | FIX (missing on our site) |
| 10 | Learning method | Online, "learning at their own pace"; no LMS, live-class or e-book detail on the BCA page | https://srhuonline.com/online-bca-hons.html | 2026-12-02 | FOUND | Not shown | MATCH (nothing claimed) |
| 11 | Exam mode | University regulation: AI-assisted remote proctoring; human-assisted real-time proctoring may also be used | https://srhuonline.com/Assesment-&-exam-regulation.html | 2026-12-02 | FOUND | `:10882` 'Online' | MATCH |
| 12 | Career support | Roles named (Software Developer, Web Designer, DBA, Systems Analyst, IT Support); MCA progression; no placement service stated | https://srhuonline.com/online-bca-hons.html | 2026-12-02 | FOUND | `:10930` roles | MATCH |
| 13 | UGC-DEB | 2026-27 July Online(OL) row 12011 "BACHELOR OF COMPUTER APPLICATIONS - 4 Years"; no 2025-26 BCA row | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | FOUND | `:10880` 'UGC DEB' | MATCH |
| 14 | JSON: newly recognised, Aug 2026 list, 5 programmes, private university in Uttarakhand, general BCA | Register: 5 Online rows in 2026-27, none earlier; no specialisation | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | FOUND | page-content JSON lines 5-6, 23 | MATCH |
| 15 | JSON: fee "not published"; redFlag "No fee is published"; FAQ "has not published a fee we can verify" | Total Regular Fee ₹97,000 printed | https://srhuonline.com/fee-structure.html | 2026-12-02 | FOUND | page-content JSON lines 5, 8, 19 | FIX (false: the fee is published) |
| 16 | JSON FAQ: 4 Years "matters for postgraduate and doctoral eligibility routes" | No official source read states this; SRHU pages do not | https://srhuonline.com/online-bca-hons.html | 2026-12-02 | NOT FOUND | page-content JSON line 31 | FIX (unsourced claim: remove or cite ugc.gov.in) |
| 17 | JSON duration: 4 Years, no mention of the 3-year BCA exit | Exit after 6 semesters with a BCA | https://srhuonline.com/online-bca-hons.html | 2026-12-02 | FOUND | page-content JSON lines 5, 31 | FIX (missing exit option) |

**Counts:** MATCH 8 · FIX 8 · UNCLEAR 1

Verdicts: MATCH = site agrees with the official source; FIX = site is wrong or missing something the source prints; UNCLEAR = no official answer reachable, listed in audits/QUESTIONS-FOR-RISHI.md.

## Notes
- Fee figures were read twice (WebFetch on both pages, then curl of the BCA page): ₹97,000, ₹89,000 and ₹85,000 appear in the HTML. No strikethrough tags on the fee page.
- International fees also printed (US$350 a year, US$1,400 total; SAARC ₹1,02,400); not needed for the hub.
- SRHU also advertises a separate "Work-Linked BCA(Hons)"; no detail given.

## Questions
- Q-BCA04-12: SRHU BCA fee: the detailed table prints ₹97,000 / ₹89,000 / ₹85,000, but the same site's Quick Comparison shows ₹22,000 yearly / ₹24,000 regular and the BCA page payment box shows ₹7,500 / ₹14,000 / ₹13,500. Use the detailed table? https://srhuonline.com/fee-structure.html

## Resolution (2 Dec)

Method: robots-obeying Playwright render of the fee page and the BCA page (robots disallows /demo only).

| # | Fact | Resolved value (as printed) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| R1 | Fee page, BCA (Hons) tab | Semester breakup: Enrollment ₹ 1,000 (Sem I only); Program Fee ₹ 10,000; Exam Fee ₹ 2,000; Total Semester Fee ₹ 13,000 (Sem I), ₹ 12,000 (Sem II–VIII). TOTAL REGULAR FEE ₹ 97,000 (4 years course duration); YEARLY PAYMENT ₹ 89,000; ONE-TIME PAYMENT ₹ 85,000 | https://srhuonline.com/fee-structure.html | 2026-12-02 | FOUND | `lib/data.ts:10928` 'Not published' | FIX (show Total ₹97,000 as printed; variants ₹89,000 yearly, ₹85,000 one-time) |
| R2 | BCA page fee table | Total Year Fee ₹ 25,000 / ₹ 24,000 / ₹ 24,000 / ₹ 24,000; Total Fee ₹ 97,000; supplementary exam ₹ 1,000 per course. Yearly-basis discount: ₹24,000 to ₹22,000 a year (course total ₹97,000 to ₹89,000). One-time: ₹97,000 to ₹85,000 | https://srhuonline.com/online-bca-hons.html | 2026-12-02 | FOUND | as above | FIX (same figures) |
| R3 | "Quick Comparison" row | BCA (Hons), 4 Years: Yearly Payment ₹ 22,000; Regular Fee ₹ 24,000; Savings ₹ 2,000. Worked out: these are per-year figures for the BCA (Hons) and match the per-year discount line on the BCA page (R2). They do not belong to another programme and do not conflict with the ₹97,000 total | https://srhuonline.com/fee-structure.html | 2026-12-02 | FOUND | n/a | MATCH (consistent; label any use as "a year") |
| R4 | Earlier ₹7,500 / ₹14,000 / ₹13,500 box | Not present on the BCA page on re-render. On the fee page, ₹7,500 and ₹14,000 appear in B.Com (Hons) rows (semester fee and Quick Comparison yearly payment), so they are not BCA figures | https://srhuonline.com/fee-structure.html | 2026-12-02 | FOUND | n/a | n/a (not BCA) |
| R5 | With-internship variant (separate programme) | BCA (Hons) with Internship: TOTAL REGULAR FEE ₹ 1,25,000; YEARLY ₹ 1,17,000; ONE-TIME ₹ 1,13,000 (Apprenticeship Fee ₹ 7,000 in Sem I, III, V, VII) | https://srhuonline.com/fee-structure.html | 2026-12-02 | FOUND | not shown | n/a (only if the internship variant is shown) |

The Questions above (Q-BCA04-12) are closed by this resolution (Rishi rule, 2 Dec: no rows in QUESTIONS-FOR-RISHI.md).
