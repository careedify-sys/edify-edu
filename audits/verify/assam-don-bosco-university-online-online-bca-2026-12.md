# Verify: assam-don-bosco-university-online (Assam Don Bosco University), online BCA

**Scope:** online BCA only · **Checked:** 2026-12-02 · **Checker:** fact-checker (BCA chunk b03)
**Site record:** `lib/data.ts:5861-5955` (BCA block `:5942-5951`); `data/university-profiles/assam-don-bosco-university-online.json` programmes.BCA
**Official sources read today:** https://dbuniversity.ac.in/dbucdoe/online-bca and https://dbuniversity.ac.in/dbucdoe/ (WebFetch). Fee, brochure and syllabus buttons are javascript placeholders.
**Regulators:** UGC-DEB register copy fetched 2026-12-02. NAAC not checked.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official BCA page | CDOE online BCA page on dbuniversity.ac.in | https://dbuniversity.ac.in/dbucdoe/online-bca | 2026-12-02 | FOUND | `:5868` officialUrl /dbucdoe; profile pageUrl same | MATCH |
| 2 | Fee | No rupee figure; "Get Fee Details" button; scholarships as percentages only | same | 2026-12-02 | NOT FOUND | `:5944` '₹60K – ₹200K' | UNCLEAR (placeholder, no official source) |
| 3 | Duration | 3 years, 6 semesters; maximum not stated | same | 2026-12-02 | FOUND | `:5945` '3 Yrs (max 5)' | UNCLEAR (max 5 unsourced) |
| 4 | Eligibility | "A pass in 10+2 or equivalent examination in any stream" | same | 2026-12-02 | FOUND | `:5901` 'A graduate in any stream' (top-level) | DIFFERS |
| 5 | Specialisations | None; topic tags only. DEB names it BCA (GENERAL) | same | 2026-12-02 | FOUND | `:5943` 'Computer Science and Information Technology' | DIFFERS |
| 6 | Curriculum | Sem 1-6 subjects printed (see JSON) | same | 2026-12-02 | FOUND | none | MISSING ON OUR SITE |
| 7 | Internship / project | Internship in Sem 5; Minor Project in Sem 6 | same | 2026-12-02 | FOUND | `:5949` 'Industry project and virtual internship' | DIFFERS (wording) |
| 8 | Learning method | LMS; live and recorded lectures; digital material; forums; self-paced | same | 2026-12-02 | FOUND | none | MISSING ON OUR SITE |
| 9 | Exam mode | Online via LMS with live video proctoring, facial recognition, AI monitoring | same | 2026-12-02 | FOUND | `:5894` 'Online' | MATCH |
| 10 | Career support | Support services and role list; no placement guarantee stated | same | 2026-12-02 | FOUND | `:5948` topCompanies 'Not mentioned' | MATCH |
| 11 | UGC-DEB 2026-27 | Row 11563: 2026-27, July, Online(OL), BCA (GENERAL). No 2025-26 BCA row | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | FOUND | `:5893` 'UGC DEB' | MATCH |

**Counts:** MATCH 4 · DIFFERS 3 · MISSING ON OUR SITE 2 · UNCLEAR 2

## Notes
- The BCA appears in the register for 2026-27 only; there is no 2025-26 online BCA row, so this is a new entitlement.
- Scholarship tiers are printed as percentages without rupee amounts and are not recorded as fees.

## Questions
- ADBU BCA: no fee printed (behind a lead form); our hub shows a ₹60K-₹200K placeholder. Can you get the official BCA fee? https://dbuniversity.ac.in/dbucdoe/online-bca
- ADBU BCA: "3 Yrs (max 5)" has no source on the BCA page. Keep max 5? https://dbuniversity.ac.in/dbucdoe/online-bca

## Resolution (2 Dec)

Method: robots-obeying Playwright render of the CDOE "Regulations & Approvals" page, then a plain GET of the linked PDFs (no lead form used).

| # | Fact | Resolved value (as printed; quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| R1 | Fee | Online BCA Programme Project Report (session 2025-26), section 6.3 Fee Structure: "INR 25,000/-" per semester on each of six rows. Rows printed as 1st, 2nd, 3rd, 4th, 3rd, 4th Semester. Most rows say "includes course and examination fee"; one row says "includes course and project fee". No total printed | https://dbuniversity.ac.in/dbucdoe/assets/pdf/documents/PPR/BCA.pdf | 2026-12-02 | FOUND | `lib/data.ts:5944` '₹60K – ₹200K' | FIX (show INR 25,000 per semester as printed; no total) |
| R2 | Maximum duration | PPR section 5.2: six semesters, "minimum duration of 3 years". No maximum is printed in the PPR, on the BCA page, or in the CDOE regulation PDFs read (Conduct of Examination, Secure online examinations, SLM guidelines) | https://dbuniversity.ac.in/dbucdoe/assets/pdf/documents/PPR/BCA.pdf | 2026-12-02 | NOT PUBLISHED (decision: drop the line) | `:5945` '3 Yrs (max 5)' | FIX (drop "max 5"; keep 3 years) |
| R3 | Exam-mode wording (note) | PPR 6.5(e): semester-end exams "conducted at designated examination centres". The CDOE exam-standards PDF describes an "Online proctored Examination centre at ADBU". The BCA page says online via LMS with proctoring | https://dbuniversity.ac.in/dbucdoe/assets/pdf/documents/PPR/BCA.pdf ; https://dbuniversity.ac.in/dbucdoe/assets/pdf/documents/Conduct-of-Examination-and-Minimum-Standards.pdf | 2026-12-02 | FOUND | `:5894` 'Online' | MATCH (online proctored; avoid "from home" wording) |
| R4 | Eligibility (PPR) | 10+2 or equivalent in any discipline from a recognised board; no entrance test | https://dbuniversity.ac.in/dbucdoe/assets/pdf/documents/PPR/BCA.pdf | 2026-12-02 | FOUND | `:5901` 'A graduate in any stream' | FIX (as row 4 above) |

The Questions above are closed by this resolution (Rishi rule, 2 Dec: no rows in QUESTIONS-FOR-RISHI.md).
