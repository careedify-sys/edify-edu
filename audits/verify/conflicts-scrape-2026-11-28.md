# Conflict re-scrape: Q72-Q78, Q80, Q81, Q83, OP Jindal, Mumbai (2026-11-28)

**Method**
- Every fetch went through the scraping-env toolkit: `toolkit.common.polite_get` (robots check, 3 s per-host delay, stop on 403/429) plus `toolkit.unicrawl.policy.detect_refusal`.
- Pages built in the browser were rendered with headless Playwright after a robots check (no stealth, no challenge handling).
- For DSU, I also used unicrawl's http-tier client settings (httpx, same UA and headers).
- No `--stealth`. No CAPTCHA or bot check was bypassed. Any 403 was recorded as BLOCKED and not retried by another route.
- Sources are official university domains and documents linked from them only. No aggregator was used. Search-engine results were used only to find official URLs.
- Raw captures are in the session scratchpad and are not committed.

**Status key:** FOUND / NOT FOUND / BLOCKED. Verdict: MATCH / FIX / UNCLEAR (against what the site prints).

**Earlier questions:** Q72-Q83 sit in the integration worktree's QUESTIONS-FOR-RISHI.md (branch integ/2026-11-28). The source sheet is audits/verify/per-semester-fees-2026-11-27.md on that branch.

## 1. Per-semester fee conflicts (Q72-Q78)

| # | Q | University | Official page prints today (as printed) | Source URL | Checked | Status | Site shows | Verdict |
|---|---|---|---|---|---|---|---|---|
| 1 | Q72 | LPU MBA | Fee calculator. "Fee Type" toggle has Semester and Lumpsum; **Semester is the selected button** in the served HTML. In that state: "Actual Fee: Rs. 50,000", "Applicable Fee: Rs. 40,400 per sem", "You have to pay only Rs. 40,400 / Semester". The "per sem" label sits on the Applicable Fee only. Note: includes exam fee ₹2000 per semester, excludes registration fee ₹1000 | https://www.lpuonline.com/online-mba-course | 2026-11-28 | FOUND | "₹50,000 per semester without grant" | MATCH on amount and basis: it is printed in the Semester fee-type view, not Lumpsum. "Without grant" is our wording; the page says "Actual Fee" |
| 2 | Q72 | LPU BBA | Same calculator, Semester selected: "Actual Fee: Rs. 25,000", "Applicable Fee: Rs. 20,400 per sem" | https://www.lpuonline.com/bachelor-of-business-administration-course-online | 2026-11-28 | FOUND | ₹25,000 per semester sticker | MATCH, same basis as row 1 |
| 3 | Q73 | DY Patil (Navi Mumbai) MBA | Program Fee > Indian Fees: "Semester fee ₹45,000*", "Annual Fee ₹87,500", "Total Fee ₹1,75,000". Every `disclaimer` field in the page data is null, so the asterisk is still unexplained. "Regular Exam Fees (per semester Exam)": "Included in fees". "Admission Processing Fee (Indian Student)" ₹1500. ₹43,750 and ₹42,500 do not appear anywhere in the page | https://dypatiledu.com/online-mba (served from www.dypatiledu.com) | 2026-11-28 | FOUND | Rs 43,750; Rs 42,500 + Rs 2,500 exam | FIX: both blog figures are absent from the portal. ₹45,000* is the only printed semester figure. The asterisk has no footnote, so it remains UNCLEAR |
| 4 | Q74 | Bharati Vidyapeeth MBA | "Program Fees (Tuition + Exam fees) ₹ 1,76,000". "*Registration fees ₹ 1,000", "*Admission fees ₹ 1,000", "* Non-refundable fee". No per-semester figure in the text. The only fee image (MBA-NEW-FEES, uploaded 2020/12) is headed "MBA FEE STRUCTURE - (For January 2021 Batch)" and has OTP, Annual and EMI plans, with no semester split. ₹40,000 and ₹44,000 do not appear anywhere on the page | https://bharatividyapeethonline.com/courses/mba/ ; image https://bharatividyapeethonline.com/wp-content/uploads/2020/12/MBA-NEW-FEES-scaled.jpg | 2026-11-28 | NOT FOUND (no current semester split) | ₹40,000 and ₹44,000 per semester | FIX: no official per-semester figure exists. Total ₹1,76,000 is the only current figure |
| 5 | Q75 | IMT CDL two-year PGDM | "PGDM - 2 Years Programme Fees", "Programme Fee ₹1,60,000". "EMI starting from ₹8922/month", "zero interest, zero processing fee". No semester figure. ₹2,20,000, ₹55,000 and ₹40,000 do not appear | https://www.imtcdl.ac.in/two-year-pgdm/ | 2026-11-28 | FOUND (total only) | ₹2,20,000 total; ₹55,000 and ₹40,000 per semester | FIX: the current figure is Programme Fee ₹1,60,000. No per-semester figure is published |
| 6 | Q76 | Kurukshetra MBA (online) | Fee Structure > Indian Students: "Semester ₹25,500 1st semester", "₹25,500 2nd sem onwards". "Lumpsum ₹1,02,000". "*Including non-Refundable Registration Fees of Rs. 1000/- in Semester 1". "*Re-Appear Exam Rs. 500 per Subject" | https://www.kukonline.ac.in/online-mba | 2026-11-28 | FOUND | ₹25,500 per semester, ₹1,02,000 total | MATCH. **Provenance:** KUK's CDOE site https://cdoekuk.ac.in/ links "Online Admission" to https://www.kukonline.in/, which redirects to kukonline.ac.in. The old CDOE host http://www.ddekuk.ac.in/ redirects to cdoekuk.ac.in. kuk.ac.in itself returned HTTP 403 to the toolkit (BLOCKED), so I could not confirm a direct kuk.ac.in to cdoekuk.ac.in link |
| 7 | Q77 | Jamia Hamdard MBA (online) | "Details of Online Programmes" (PDF created 2026-06-04): "Master of Business Administration (MBA)", code 666, "Four" semesters, **"Total Fee with Registration" ₹25,750**. The table has no per-semester column. The 2024 list (same CDOE folder) used fuller columns and gave MBA as Programme Fee Per Semester 17,000 + Exam 2,000 = Total Fee Per Semester 19,000; Total Fee with Registration 19,500. The undated PPR PDF (created 2019-12-30) still says Rs 20,000 per semester | https://www.jamiahamdard.ac.in/uploads/files/Details_of_ODL_and_Online_Programmes_of_CDOE,_JH_2026.pdf ; https://jamiahamdard.ac.in/CDOE/pdf/List%20of%20ODL%20and%20OL%20Programmes.pdf ; https://www.jamiahamdard.ac.in/CDOE/pdf/NEw%20PPR%20MBA%20.pdf | 2026-11-28 | FOUND | Rs 25,750 per semester (post cites aggregators) | Amount MATCH. Basis UNCLEAR: the 2026 PDF labels ₹25,750 "Total Fee with Registration", not "per semester". The post's source line must change to the official PDF |
| 8 | Q78 | SPPU MBA, Online (OL) mode | **Yes, SPPU runs a separate online MBA.** https://unipune.ac.in/cdoe/admissionjuly2026.html lists "Admission for Online Programmes: M.B.A., M.C.A., B.B.A., B.C.A.". The admission page links the OL MBA to cdoe.sppuef.in, which is operated by "SPPU EDUTECH FOUNDATION" (footer) and rendered in the browser. It prints "MBA ONLINE PROGRAMME", "Duration 24 Months", "Registration Fee ₹ 1,000/-", **"Fees Per Semester ₹ 40,220/-"**. The OL prospectus for the Jan-Feb 2025 session says "Admission Fee for per semester M.B.A. is Rs. 41,220/-" (Maharashtra) and Rs. 75,220/- (outside Maharashtra) | https://cdoe.sppuef.in/MBA-Online (linked from https://unipune.ac.in/cdoe/admission2026.html); https://unipune.ac.in/cdoe/pdf/pdf2025/MBA(OL%20Mode)%20Prospectus_22032025.pdf | 2026-11-28 | FOUND | online-mba-pune-university-2026: "online", "₹15,000 per semester" | FIX: ₹15,000 is on no official page. The current OL figure is ₹40,220 per semester plus ₹1,000 registration. The ODL Sem 1 figures (Rs 18,805 / 20,605) are a different mode |

## 2. OP Jindal MBA duration

| # | Item | Official page prints today | Source URL | Checked | Status | Site shows | Verdict |
|---|---|---|---|---|---|---|---|
| 9 | Duration | "Duration 12 months"; "One Year MBA for Ambitious Professionals"; "a one-year course. The year is divided into four terms" | https://jguonline.edu.in/program/mba-in-business-analytics (linked from https://jgu.edu.in/ as JGU's online portal) | 2026-11-28 | FOUND | lib/data.ts op-jindal-global-university-online: duration "1 Year (12 Months)", fees "₹2,00,000" | MATCH |
| 10 | Fee (context) | "Fees INR 2,00,000". Instalments: "Registration Amount INR 25,000", "Instalment 1 INR 75,000", "Instalment 2 INR 1,00,000" | same | 2026-11-28 | FOUND | ₹2,00,000 | MATCH |
| 11 | Scope note | The only MBA on jguonline.edu.in is the "MBA in Business Analytics". Two other "MBA ... OPJ Global University" links on the portal go to upgrad.com, which is not a JGU domain and was not checked. The toolkit's Python TLS could not verify jguonline.edu.in's certificate chain, which made its robots check "unreachable". robots.txt (read with curl) allows /program/, so the page was fetched with curl | jguonline.edu.in | 2026-11-28 | FOUND | n/a | Note only |

## 3. University of Mumbai online MBA

| # | Item | Official page prints today | Source URL | Checked | Status | Site shows | Verdict |
|---|---|---|---|---|---|---|---|
| 12 | NIRF rank, category, year | nirfindia.org returned HTTP 403 to the toolkit, on both www and the bare domain. I stopped as a courtesy and did not try another route | https://nirfindia.org/ ; https://www.nirfindia.org/ | 2026-11-28 | BLOCKED | Blog online-mba-maharashtra-2026 table "NIRF (Uni)" #61. lib/data.ts: nirf 54, "NIRF #54 (University)". The site's two figures disagree with each other | UNCLEAR until NIRF can be read |
| 13 | Online MBA existence and fee | Mumbai CDOE "Programmes offered by CDOE 2026-27" (4-page PDF on Google Drive, linked as "Course LIst-2026-27" from the CDOE admission page). The "Online Programme" section lists only "M.A, (Sociology)" and "PGDSM". **No online MBA.** MMS ("Equivalent to MBA", HR, Marketing & Finance) is under "Professional Programme", 2 Years (4 Semester), "F.Y. Rs. 77,663/-", "S.Y. Rs. 81,888/-". The 2025-26 list on mu.ac.in had MMS "F.Y. Rs. 70,955/-", "S.Y. Rs. 75,180/-" and the same online section | https://cdoe.uom.edu.in/sub.php?name=ADMISSION%202026-2027 -> https://drive.google.com/file/d/1g5MNX4uJZ-bydpay6zDbXaTuiSkEslAx/view (read as rendered page images; the download URL is robots-disallowed); https://mu.ac.in/old/wp-content/uploads/2025/07/Course-List.pdf | 2026-11-28 | NOT FOUND (no online MBA) | "₹90K to ₹2L*" under "MBA Fee (Total)"; data.ts feeMin 90000 / feeMax 200000 | FIX: no official page prints ₹90K to ₹2L, and Mumbai publishes no online MBA. The only MBA-equivalent is the MMS, printed as two year-wise figures with no total |

## 4. Bangalore University (Q83)

| # | Item | Official page prints today | Source URL | Checked | Status | Verdict |
|---|---|---|---|---|---|---|
| 14 | bangaloreuniversity.ac.in | The domain does not resolve (NXDOMAIN on 8.8.8.8, with and without www) | bangaloreuniversity.ac.in | 2026-11-28 | NOT FOUND | n/a |
| 15 | Official BU site links to ddebubonline.in | The navigation menu on BU's site has "Directorate of Distance Education", linked to `https://ddebubonline.in/index.html` | https://bangaloreuniversity.karnataka.gov.in/ | 2026-11-28 | FOUND | Resolves Q83: BU's own official site links ddebubonline.in as its Directorate of Distance Education. ddebubonline.in itself still carries Digivarsity app links |

## 5. DSU (Q80)

| # | Item | Result | Source URL | Checked | Status | Verdict |
|---|---|---|---|---|---|---|
| 16 | dsu.edu.in reachable by the http tier | robots.txt allows `/`. HTTP 200, 235 KB, served by Cloudflare with no `cf-mitigated` header. `detect_refusal` = none. No challenge page | https://www.dsu.edu.in/ | 2026-11-28 | FOUND | Not blocked today |
| 17 | dsuonline.com linked from dsu.edu.in | Links "Online Degree Programs (BBA, BCA & B. Com)", "Online Degree Programs", "Online Degree" and "Online Education" all point to https://dsuonline.com. The Online Degree Programs block lists BBA, BCA, B.Com and MBA (8 occurrences of dsuonline.com) | https://www.dsu.edu.in/ | 2026-11-28 | FOUND | Resolves Q80: yes, dsuonline.com is linked from DSU's own site |

## 6. ACU MBA fee (Q81)

| # | Item | Official page prints today | Source URL | Checked | Status | Site shows | Verdict |
|---|---|---|---|---|---|---|---|
| 18 | Total fee labels | The page is built in the browser (the http tier gets only a JS shell) and was rendered with Playwright. Indian Students: "Total Program Fee (2 Years)" ₹1,40,000 (CSS `line-through`) and ₹1,00,000. The one label covers both figures; neither has its own label, deadline or offer text. Semester Fee ₹35,000 (struck) / ₹25,000. Annual Fee Plan ₹70,000 (struck) / ₹50,000. "No Cost EMI Starting from ₹4,417/month". Notes: "University Registration Fee: ₹500", "Examination Fee per Year: ₹3,000" | https://acuonline.edu.in/program/mba | 2026-11-28 | FOUND (unchanged since 18 Nov) | ₹1,40,000, no checked date | UNCLEAR: the portal strikes through ₹1,40,000 and shows ₹1,00,000 under the same label, with no wording for either. The scrape cannot settle which is the payable total beyond that styling |

## Rows that stay UNCLEAR
- Row 3, DY Patil: the asterisk on ₹45,000* has no footnote. (The blog figures are a FIX either way.)
- Row 7, Jamia: ₹25,750 is labelled "Total Fee with Registration", not "per semester".
- Row 12, Mumbai NIRF: BLOCKED by HTTP 403.
- Row 18, ACU: unchanged; the struck ₹1,40,000 and the plain ₹1,00,000 share one label.
