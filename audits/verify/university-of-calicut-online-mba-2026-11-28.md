# Verify: university-of-calicut-online (University of Calicut), online MBA (HRM)

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep)
**Site record:** `lib/data.ts:9582-9650` (MBA block `:9607-9616`) · **Pages affected:** https://edifyedu.in/universities/university-of-calicut-online and `/mba`. Live pages not fetched in this pass.
**Official sources:** Centre for Distance and Online Education (CDOE), https://cdoe.uoc.ac.in (linked from https://uoc.ac.in; robots disallows only /wp-admin/). Read: home, `/programmes/`, `/faq/`, MBA prospectus PDF https://cdoe.uoc.ac.in/wp-content/uploads/2026/09/MBAProspectusfinal.pdf, and fee structure PDF https://cdoe.uoc.ac.in/wp-content/uploads/2026/09/Fee_Structure-August2026.pdf.
**Regulators:** deb.ugc.ac.in/Home/HEI_Prog_List (fetched today); NAAC xlsx as on 14-08-2025; nirfindia.org HTTP 403 (BLOCKED).

| # | Fact | Site now (file:line) | Official source says | Source URL | Checked | Source | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online portal | No `officialUrl` field | CDOE site, programme "MBA (Human Resource Management)"; prospectus calls it the "Online MBA (HRM) Programme" | https://cdoe.uoc.ac.in/programmes/ | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 2 | Main site links to portal | n/a | uoc.ac.in links https://cdoe.uoc.ac.in/ | https://uoc.ac.in/ | 2026-11-28 | FOUND | n/a |
| 3 | Fee | `:9596-9598` 0; `:9609` 'Not published' | No programme total. Prospectus, Indian students: Registration Fee Rs.630 (Rs.265 SC/ST) at admission. First semester: Admission Fee 1050, SLM Fee 6000, Tuition Fee 16000, Caution Deposit 5000. "II Semester onwards": SLM 6000, Tuition 16000, Total 22000. Exam fee 525 per course/paper, paid at exam registration | MBA prospectus PDF, section 5 | 2026-11-28 | FOUND | MISSING ON OUR SITE (print as published, per semester; do not total) |
| 4 | Charges outside the fee, fee rise | Not shown | "Any additional examination-related fees" notified at exam registration. Fee PDF: "All fees are subject to a 5% annual increase" | MBA prospectus ; Fee_Structure-August2026.pdf | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 5 | Duration | `:9610` '2 Years' | Four semesters spread over two years | MBA prospectus 2.4 | 2026-11-28 | FOUND | MATCH |
| 6 | Eligibility | `:9599` "Graduation in any discipline..."; `:9600` eligibilityPct 0 | Bachelor's degree with not less than 50% aggregate (49.9999% not eligible); relaxation for SC/ST, OBC and others per university rules. Rank list on 75 marks: degree 50, MBA entrance score (CAT/CMAT/KMAT or equivalent) 25; applicants without a score ranked on degree marks only. Intake up to 500 | MBA prospectus 3.1 to 3.3 | 2026-11-28 | FOUND | DIFFERS |
| 7 | Exam mode | `:9593` 'Online' | Scheme B, fully online: classes, continuous evaluation and end-semester exams all online. Exam needs a smartphone with front and rear cameras. FAQ: Scheme B examinations conducted online | MBA prospectus 4 ; https://cdoe.uoc.ac.in/faq/ | 2026-11-28 | FOUND | MATCH |
| 8 | Specialisations | `:9608` ['Human Resource Management'] | MBA (Human Resource Management) only | MBA prospectus ; /programmes/ | 2026-11-28 | FOUND | MATCH |
| 9 | UGC-DEB online MBA, 2026-27 | `:9591` 'UGC DEB' | "University of Calicut", State University: MASTER OF BUSINESS ADMINISTRATION (HUMAN RESOURCE MANAGEMENT), Online(OL), 2026-27 July | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 10 | NAAC grade | `:9589` naac '' | Row r206: A+, cycle 4, CGPA 3.45, declared 21-09-2022. CDOE home also states validity 21 Sep 2022 to 20 Sep 2027 (university's own statement) | NAAC xlsx as on 14-08-2025 ; https://cdoe.uoc.ac.in/ | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 11 | City | `:9585` city '' | Calicut University P.O., Malappuram district, Kerala | NAAC r206 | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 12 | NIRF | `:9588` nirf 999 | nirfindia.org returned HTTP 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | UNCLEAR |

**Counts:** DIFFERS 1 · MISSING ON OUR SITE 5 · MATCH 4 · UNCLEAR 1

## Notes

- The prospectus says admission is not available to blind candidates and no scribe is provided, because exams are fully online. This affects who the hub should address.
- Foreign students: $55 admission, $500 SLM, $1200 tuition, $400 caution deposit, $45 exam fee per paper.

## Questions

1. Calicut publishes semester components, not a programme total. Show the first-semester line items and the "II Semester onwards Total 22000" exactly as printed?
2. The 5% annual fee increase clause: should the hub carry it next to the fee?
