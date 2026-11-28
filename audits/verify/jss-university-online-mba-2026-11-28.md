# Verify: jss-university-online (JSS AHER, Online Education Programmes), online MBA

**Scope:** online MBA only · **Checked:** 2026-11-28 · **Checker:** fact-checker (MBA batch)
**Site record:** `lib/data.ts:5376-5433` (`officialUrl` https://jssuni.edu.in; `feeBreakdown` covers BBA only; no MBA fee plan)
**Official sources read today (robots 404 = allow):** course finder pages https://jssuni.edu.in/jssaher/course-finder/CourseDetail.aspx?COLLC=JSS&COURC=OMBAH (MBA in Hospital Administration (OEP)) and https://jssuni.edu.in/jssaher/course-finder/CourseDetail.aspx?COLLC=JSS&COURC=OMBPA (MBA in Pharmacy Administration (OEP)), the OEP FAQ https://jssuni.edu.in/jssaher/jssaher-oep-org/faq.html, and the proctored-exam instructions PDF https://jssuni.edu.in/jssaher/jssaher-oep-org/pdf/proctored-examinations-instructions.pdf.
**Regulators:** UGC-DEB register (downloaded today); NAAC xlsx "as on 14-08-2025"; NIRF 2025 University table (Obscura `--obey-robots`).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (`lib/data.ts`) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online portal | jssuni.edu.in (OEP pages and course finder on the main domain) | course finder URLs above | 2026-11-28 | FOUND | `:5380` officialUrl 'https://jssuni.edu.in' | MATCH |
| 2 | Fee as printed | Both MBAs: "INR 1,00,000 per year for Indian Nationals"; international USD 1500 per year. No total printed | OMBAH and OMBPA pages | 2026-11-28 | FOUND (per year only) | `:5411` MBA.fees '₹100K – ₹200K'; `:5398-5399` feeMin 60000, feeMax 200000 | DIFFERS (site range vs JSS INR 1,00,000 per year) |
| 3 | Exclusions | FAQ: "No, tuition fee does not include examination fee." Application fee payable (amount not given) | FAQ | 2026-11-28 | FOUND | Not shown | MISSING ON OUR SITE |
| 4 | EMI / instalments | FAQ: "Yes, you can pay in installment." No EMI figure; no bank loan tie-ups | FAQ | 2026-11-28 | FOUND (no figure) | `:5400` emiFrom 2500 | DIFFERS (₹2,500 is not published) |
| 5 | Duration | Hospital Administration: "2 Years"; Pharmacy Administration: "2 Years (4 Semester)"; mode "Online" | OMBAH and OMBPA pages | 2026-11-28 | FOUND | `:5412` '2 Years' | MATCH |
| 6 | Eligibility | Hospital Admin: health professional graduates, or graduates with 3 years' hospital or health care work. Pharmacy Admin: pharmacy and health professional graduates, or graduates with 2 years' pharmaceutical industry work | same | 2026-11-28 | FOUND | `:5401` 'Graduation with 50% marks from recognized university' | DIFFERS |
| 7 | Exam mode | Proctored test on own laptop/desktop with webcam via the JSS AHER LMS; "Please be alone in the room during the examination" | proctored-exam PDF | 2026-11-28 | FOUND | `:5395` 'Online' | MATCH |
| 8 | Specialisations | Two separate MBAs: Hospital Administration and Pharmacy Administration | course finder | 2026-11-28 | FOUND | `:5410` specs Hospital Administration, Pharmacy Administration | MATCH |
| 9 | UGC-DEB 2026-27 | Rows 12428 and 12429: 2026-27, July, Online(OL), JSS Academy of Higher Education & Research, MBA (HOSPITAL ADMINISTRATION) and MBA (PHARMACY ADMINISTRATION) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | approvals 'UGC DEB' | MATCH |
| 10 | NAAC | JSS ACADEMY OF HIGHER EDUCATION & RESEARCH (U-0222), cycle 3, CGPA 3.61, A++, declared 18-10-2024 | NAAC xlsx Sl 183 | 2026-11-28 | FOUND | `:5392` 'A++' | MATCH |
| 11 | NIRF | University 2025: IR-O-U-0222, score 60.00, rank 21 (category University) | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | FOUND | `:5391` nirf 21; `:5431` 'NIRF #21 (University)' | MATCH (badge could add the year, 2025) |

**Counts:** DIFFERS 3 · MISSING ON OUR SITE 1 · MATCH 7

## Notes
- Intake printed: 180 (Hospital Administration), 120 (Pharmacy Administration).
- FAQ: JSS AHER gives no scholarships to online learners.
- NAAC also lists JSS SCIENCE AND TECHNOLOGY UNIVERSITY (B++), a different HEI. Do not mix them.

## Questions
- None blocking. The eligibility is profession-specific, so the generic 50% line on the MBA hub should be replaced with JSS's own wording.
