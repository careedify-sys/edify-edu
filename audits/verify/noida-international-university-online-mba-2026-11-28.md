# Verify: noida-international-university-online (NIU Online), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep, sheet 4 of 19)
**Site record:** `lib/data.ts:6222-6307` (officialUrl `:6230`, feeVerifiedOn `:6231`, programFees `:6232`, feePlans.mba `:6233-6244`, programDetails.MBA `:6271`). Live pages (not fetched today): https://edifyedu.in/universities/noida-international-university-online and https://edifyedu.in/universities/noida-international-university-online/mba
**Official sources:** https://niuonline.edu.in/programme-detail/mba and https://niuonline.edu.in/additional-fees (re-read today). https://niu.edu.in/ links "NIU Online".
**Prior work:** audits/verify/noida-international-university-online-2026-11-16.md. The fee findings from that sheet still hold today.
**Regulators:** UGC-DEB register, NAAC xlsx (both fetched today), nirfindia.org (403, BLOCKED).

| # | Fact | Site now | Official source says | Source URL | Checked | Source | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Online portal | `:6230` officialUrl 'https://niuonline.edu.in' | niuonline.edu.in, linked from niu.edu.in as "NIU Online" | https://niu.edu.in/ | 2026-11-28 | FOUND | MATCH |
| 2 | Fee (total) | `:6237` feePlans full 118000; `:6273` '₹1,18,000'; `:6259-6260` feeMin/feeMax 118000 | "Total Fee: 118000"; Fees INR 118000, Fees USD 2,200 | https://niuonline.edu.in/programme-detail/mba | 2026-11-28 | FOUND | MATCH |
| 3 | Fee plans | `:6238-6239` Annual 59000 x 2; Semester 29500 x 4 | Semester 1 to 4: 29500 each; Year 1 and 2: 59000 each | https://niuonline.edu.in/programme-detail/mba | 2026-11-28 | FOUND | MATCH |
| 4 | Extras / exclusions | `:6241` application Rs 1,100 extra; `:6242` exam fees included | "Non-Refundable Application Fees of Rs. 1100/-" at online registration. Additional fees: regular exam fees "Included in fees"; re-evaluation ₹2,500 a subject; backlog exam ₹500 a subject | https://niuonline.edu.in/programme-detail/mba ; https://niuonline.edu.in/additional-fees | 2026-11-28 | FOUND | MATCH (re-evaluation and backlog fees could be added as optional lines) |
| 5 | EMI | `:6261` emiFrom 0 | No EMI published | https://niuonline.edu.in/programme-detail/mba | 2026-11-28 | NOT FOUND | MATCH |
| 6 | Duration | `:6274` '2 Yrs' | Four semesters across 1st and 2nd Year | https://niuonline.edu.in/programme-detail/mba | 2026-11-28 | FOUND | MATCH |
| 7 | Eligibility | `:6262` 'Graduation with 50% marks from recognized university' | "Bachelor's degree (any discipline) or equivalent". No percentage | https://niuonline.edu.in/programme-detail/mba | 2026-11-28 | FOUND | DIFFERS (drop 50%) |
| 8 | Exam mode | `:6256` 'Online' | No exam-mode sentence on the MBA or additional-fees pages | https://niuonline.edu.in/programme-detail/mba | 2026-11-28 | NOT FOUND | DIFFERS (site asserts Online; not stated on pages read) |
| 9 | Specialisations | `:6272` Marketing Management, Finance, Human Resource Management, Production & Operations Management, Business Analytics, International Business, Hospital & Health Care Management, Information Technology, Agri Business, Retail Management | Finance, Information Technology, Marketing Management, Business Analytics, Production & Operations Management, Retail Management, Human Resource Management, Hospital & Health Care Management, International Business, Agri Business. Programme is "MBA – Dual Specialization" (two specialisation groups) | https://niuonline.edu.in/programme-detail/mba | 2026-11-28 | FOUND | MATCH (same ten; dual-specialisation structure not stated on our site) |
| 10 | UGC-DEB 2026-27 | `:6255` approvals 'UGC DEB' | Register 2026-27, July: MBA Online(OL). Online since 2024-25 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 11 | NAAC | `:6253` 'A+' | A+, cycle 1, CGPA 3.44, declared 14-03-2024 (r442) | NAAC xlsx | 2026-11-28 | FOUND | MATCH |
| 12 | NIRF | `:6252` nirf 999 (none claimed) | nirfindia.org 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | NOT CHECKED (no claim on site) |

**Counts:** MATCH 9 · DIFFERS 2 · MISSING ON OUR SITE 0 · NOT CHECKED 1

## Notes

- NAAC xlsx: https://www.naac.gov.in/images/docs/ACCREDITATION_STATUS/Institutions_accredited_by_NAAC_having_valid_accreditation-as_on_14082025_1.xlsx
- The portal footer links "Examination Notification"; not read today. It may state the exam mode.

## Questions

1. Can someone read NIU's Examination Notification page to confirm whether MBA exams are online proctored? Until then, `examMode: 'Online'` is unsourced.
