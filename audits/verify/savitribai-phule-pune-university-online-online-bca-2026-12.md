# Verify: savitribai-phule-pune-university-online (SPPU), online BCA

**Scope:** online BCA only · **Checked:** 2026-12-02 · **Checker:** fact-checker (BCA chunk b03)
**Site record:** `lib/data.ts:6545-6624` (BCA block `:6611-6620`; no `officialUrl`, see `:6552-6553`); `data/university-profiles/savitribai-phule-pune-university-online.json` programmes.BCA
**Official sources read today:** https://www.cdoe.sppuef.in/Home (WebFetch: title only; Agent Reach: "No Programmes Found."), https://www.cdoe.sppuef.in/course-libary (Obscura `--obey-robots`, 90 s: "Total Course(s): 0"). The programme API (api.sppuef.in) was not called. One search for an SPPU fee order for the online BCA found none on unipune.ac.in.
**Regulators:** UGC-DEB register copy fetched 2026-12-02. NAAC not checked.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official BCA page | No BCA page visible; course library shows "Total Course(s): 0"; enquiry form lists "BCA ONLINE PROGRAMME" | https://www.cdoe.sppuef.in/course-libary | 2026-12-02 | BLOCKED (empty SPA listing) | no officialUrl | UNCLEAR |
| 2 | Fee | Not visible | same | 2026-12-02 | NOT FOUND | `:6613` '₹1,31,160' (UNVERIFIED in fee-display-unify-2026-10-28.csv:308); `:6567-6568` feeMin/feeMax 0 | UNCLEAR |
| 3 | Duration | Not visible today | same | 2026-12-02 | NOT FOUND | `:6614` '3 Yrs' | UNCLEAR |
| 4 | Eligibility | Not visible | same | 2026-12-02 | NOT FOUND | `:6570` 'Graduation with 50% marks' (top-level) | DIFFERS (graduation cannot be the BCA entry rule) |
| 5 | Specialisations | Not printed; DEB row has no specialisation | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | FOUND (DEB) | `:6612` 'General' | MATCH |
| 6 | Curriculum | Not visible | portal | 2026-12-02 | NOT FOUND | none | n/a |
| 7 | Learning method | Portal-wide: recorded lectures, doubt-solving, live sessions, forums, self-assessments, study material | https://www.cdoe.sppuef.in/Home | 2026-12-02 | FOUND (portal-wide) | none | MISSING ON OUR SITE |
| 8 | Exam mode | Not stated | portal | 2026-12-02 | NOT FOUND | `:6564` 'Online' | UNCLEAR |
| 9 | Career / employers | None named | portal | 2026-12-02 | NOT FOUND | `:6617` ten named employers | UNCLEAR (no source) |
| 10 | UGC-DEB 2026-27 | Row 12270: 2026-27, July, Online(OL), BCA. ODL 11615; 2025-26 OL 2897 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | FOUND | `:6563` 'UGC DEB' | MATCH |

**Counts:** MATCH 2 · DIFFERS 1 · MISSING ON OUR SITE 1 · UNCLEAR 5

## Notes
- The online BCA is DEB-entitled for 2026-27 and the portal's enquiry form offers it, but the portal publishes no programme details today. The MBA check on 28 Nov found the same empty listing for PG programmes.
- ₹1,31,160 has been flagged UNVERIFIED since 28 Oct; it appears in the blog online-bca-fees-india-2026-compared table (audits/blog-fee-crossref-2026-08-07.csv:301).

## Questions
- SPPU BCA: cdoe.sppuef.in shows 0 courses today, so the ₹1,31,160 BCA fee has no readable source. Can you read the fee in a browser, or is there an SPPU fee order for the online BCA? https://www.cdoe.sppuef.in/course-libary
- SPPU BCA: our site names ten employers (TCS to Persistent) with no SPPU source. Remove? https://www.cdoe.sppuef.in/Home

## Resolution (2 Dec)

Method: robots-obeying Playwright render. The course library rendered in full on retry. Clicking "View Programme" on the BCA card opens https://www.cdoe.sppuef.in/BCA-Online. robots.txt on this host returns the app HTML with no rules, so it is treated as allow-all. unipune.ac.in was not needed because the CDOE programme page prints the fee.

| # | Fact | Resolved value (as printed; quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| R1 | Official BCA page | "BCA ONLINE PROGRAMME", Undergraduate Programme, Duration 36 Months, Flexible Schedule | https://www.cdoe.sppuef.in/BCA-Online | 2026-12-02 | FOUND | no officialUrl | FIX (add page URL) |
| R2 | Fee | Admission Fee table: Registration Fee ₹ 1,000/-; Tuition Fees Per Year ₹ 43,720/-; Exam Fees Per Year ₹ 3940/-. No total printed | https://www.cdoe.sppuef.in/BCA-Online | 2026-12-02 | FOUND | `lib/data.ts:6613` '₹1,31,160' (equals 3 x ₹43,720, a derived sum) | FIX (show the components as printed; no total) |
| R3 | Duration | 3-year (6 semesters) programme; "36 Months" | https://www.cdoe.sppuef.in/BCA-Online | 2026-12-02 | FOUND | `:6614` '3 Yrs' | MATCH |
| R4 | Eligibility | Passed XII in the Science stream (Maharashtra State Board or equivalent), OR a three-year diploma approved by DTE Maharashtra or equivalent. Medium: English | https://www.cdoe.sppuef.in/BCA-Online | 2026-12-02 | FOUND | `:6570` 'Graduation with 50% marks' | FIX |
| R5 | Specialisations | None listed on the page; the library card shows no specialisation count for BCA | https://www.cdoe.sppuef.in/course-libary | 2026-12-02 | FOUND | `:6612` 'General' | MATCH |
| R6 | Curriculum | Sem 1-6 course tables printed (11, 11, 10, 10, 14, 13 courses; see JSON). Sem 6 includes On-Job Training/Internship | https://www.cdoe.sppuef.in/BCA-Online | 2026-12-02 | FOUND | none | FIX (missing on our site) |
| R7 | Learning method | Online classes, recorded lectures, discussion forum, web resources, audio and PDF notes, assessments or quizzes | https://www.cdoe.sppuef.in/BCA-Online | 2026-12-02 | FOUND | none | FIX (missing on our site) |
| R8 | Exam mode | Not stated on the BCA page | https://www.cdoe.sppuef.in/BCA-Online | 2026-12-02 | NOT PUBLISHED (decision: drop the line) | `:6564` 'Online' | FIX (drop) |
| R9 | Employers | None named | https://www.cdoe.sppuef.in/BCA-Online | 2026-12-02 | NOT PUBLISHED (decision: drop the line) | `:6617` ten employers | FIX (drop) |

The Questions above are closed by this resolution (Rishi rule, 2 Dec: no rows in QUESTIONS-FOR-RISHI.md).
