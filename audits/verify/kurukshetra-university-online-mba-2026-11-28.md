# Verify: kurukshetra-university-online (KUK Online), online MBA

**Scope:** online MBA only · **Checked:** 2026-11-28 · **Checker:** fact-checker (MBA batch)
**Site record:** `lib/data.ts:4767-4851` (no `officialUrl`, no MBA `programFees` or `feePlans`)
**Official sources read today:** https://www.kukonline.ac.in/online-mba (robots allow; the page links back to kuk.ac.in/public-self-disclosure/). The main site https://kuk.ac.in/ returned HTTP 403 to curl today (it served a Cloudflare challenge on 27 Nov, see `audits/verify/batch18-facts-2026-11-27.md` item 4f). Not bypassed.
**Regulators:** UGC-DEB register (downloaded today); NAAC xlsx "as on 14-08-2025"; NIRF 2025 University 101-150 band page (Obscura `--obey-robots`).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (`lib/data.ts`) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online portal | kukonline.ac.in ("Kuk Online"). Main-domain link to it cannot be checked: kuk.ac.in returns 403 | https://www.kukonline.ac.in/online-mba ; https://kuk.ac.in/ | 2026-11-28 | FOUND (main-domain link BLOCKED) | No `officialUrl` | MISSING ON OUR SITE |
| 2 | Fee total and label | Fee Structure, Indian Students: "Lumpsum ₹1,02,000"; "*Including non-Refundable Registration Fees of Rs. 1000/- in Semester 1." | https://www.kukonline.ac.in/online-mba | 2026-11-28 | FOUND | `:4796` MBA.fees '₹1.02L'; `:4783-4784` feeMin/feeMax 102000 | MATCH |
| 3 | Per-semester fee | "Semester ₹25,500 1st semester" and "₹25,500 2nd sem onwards" | same | 2026-11-28 | FOUND | No per-semester figure, no `feePlans` | MISSING ON OUR SITE |
| 4 | Other fees | "*Re-Appear Exam Rs. 500 per Subject" | same | 2026-11-28 | FOUND | Not shown | MATCH (site makes no claim; optional to add) |
| 5 | EMI | No EMI figure printed | same | 2026-11-28 | NOT FOUND | `:4785` emiFrom 4250 (equals 1,02,000 / 24, our own arithmetic) | DIFFERS |
| 6 | Duration | "2 Years" | same | 2026-11-28 | FOUND | `:4797` '2 Yrs' | MATCH |
| 7 | Eligibility | "completed 10+2 and hold a bachelor's degree from a recognized university"; no percentage printed | same | 2026-11-28 | FOUND | `:4786` 'Graduation with 50% marks...' | DIFFERS (KUK prints no 50% floor) |
| 8 | Exam mode | Online MBA: "End-semester evaluations are conducted as online proctored exams." | same | 2026-11-28 | FOUND | `:4780` examMode 'Online' | MATCH |
| 9 | Specialisations | "5 Electives": Business Analytics; Finance; Human Resource Management; Information Technology Management; Marketing Management | same | 2026-11-28 | FOUND | `:4795` Marketing, Finance, Human Resource, Business Analytics, IT Management | MATCH |
| 10 | UGC-DEB 2026-27 | Row 4934: 2026-27, July, Online(OL), Kurukshetra University, MASTER OF BUSINESS ADMINISTRATION. Also ODL row 11743 and 2025-26 Online row 3396 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | approvals 'UGC DEB' | MATCH |
| 11 | NAAC | KURUKSHETRA UNIVERSITY (U-0164), cycle 4, CGPA 3.56, A++, declared 22-09-2023 | NAAC xlsx Sl 126 | 2026-11-28 | FOUND | `:4777` 'A++' | MATCH |
| 12 | NIRF | University 2025, rank band 101-150 (category University) | https://www.nirfindia.org/Rankings/2025/UniversityRanking150.html | 2026-11-28 | FOUND | `:4849` 'NIRF 101-150 (University 2025 band — no individual rank)' | MATCH |

**Counts:** DIFFERS 2 · MISSING ON OUR SITE 2 · MATCH 8

## Notes
- The page also has an International Students fee tab (not read in detail).
- The page's "comparison" block (Regular vs Distance vs Online) is generic copy; the exam-mode line is the only part used.

## Questions
- kuk.ac.in returns 403 to every allowed tool. Please confirm in a browser that kuk.ac.in links to kukonline.ac.in, so `officialUrl` can be set. https://kuk.ac.in/
