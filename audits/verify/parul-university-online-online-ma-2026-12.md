# Verify: parul-university-online (Parul University Online), online MA

**Scope:** online MA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MA chunk c1) · **MAJOR: fees are Rishi's. DO NOT CHANGE, list differences only.**
**Site record:** `lib/data.ts:1135-1271` (MA block `:1258-1267`; top-level eligibility `:1153`); `data/university-profiles/parul-university-online.json:461` programmes.MA · **Live page:** https://edifyedu.in/universities/parul-university-online/ma
**Official sources read today:** https://paruluniversity.online/postgraduate/online-ma-program/ (WebFetch and agent-reach), https://paruluniversity.online/ (home page card).
**Regulators:** UGC-DEB register copy read 2026-12-03 (deb-ma-2026-12-03.csv, not refetched). NAAC from the naac.gov.in xlsx (as on 14-08-2025) recorded in the 2026-11-28 MBA sheet; not refetched. nirfindia.org: blocked (HTTP 403), not needed.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MA page | Online MA Program page | https://paruluniversity.online/postgraduate/online-ma-program/ | 2026-12-03 | FOUND | profile `:461` pageUrl same | MATCH |
| 2 | Fee | "Fee (Lump Sum) 42,000", "EMI options available". Home page card says "Per Semester" with no figure | same; https://paruluniversity.online/ | 2026-12-03 | FOUND | `:1260` '₹60,000'; comment `:1257` cites "₹15,000 per semester" | FIX (MAJOR: note only, no change proposed) |
| 3 | Duration | "2 years"; maximum not stated | same | 2026-12-03 | FOUND | `:1261` '2 Yrs' | MATCH |
| 4 | Eligibility | Any bachelor degree, minimum 50% (General) and 45% (Reserve category), recognised university. No age limit | same | 2026-12-03 | FOUND | MA block none; top-level `:1153` 'Graduation with 50% marks...' (no reserve rule); profile `:461` matches portal | MATCH (profile); top-level omits 45% reserve rule |
| 5 | MA subjects | MA English Language Teaching; MA Journalism and Mass Communication (page also says "Journalism and Modern Media" once) | same | 2026-12-03 | FOUND | `:1259` ['English Language Teaching', 'Journalism & Mass Communication'] | MATCH |
| 6 | Semester course lists | Not on the MA page | same | 2026-12-03 | NOT PUBLISHED | profile curriculum is the subject list only | MATCH (nothing to add; decision: no syllabus line) |
| 7 | Learning method | Format "Live & recorded sessions"; LMS with live lectures, recorded sessions, discussion forums, digital resources | same | 2026-12-03 | FOUND | none | FIX (missing on our site) |
| 8 | Exam mode | Not stated on the MA page | same | 2026-12-03 | NOT PUBLISHED | profile examMode null | MATCH (decision: drop the line) |
| 9 | Student/career support | "dedicated placement assistance", faculty mentorship, "Sessions with Entrepreneurs", free add-on certifications (ChatGPT, Excel for Beginners). Hiring partners as a count only; no employer named | same | 2026-12-03 | FOUND | `:1264` topCompanies lists 10 employers incl. Apple, Tesla, Google; `:1265` 'Industry project and virtual internship' | FIX (drop topCompanies and internshipType: not on the official page) |
| 10 | UGC-DEB, English Language Teaching | Row 11462: 2026-27, July, Online(OL), Parul University, MASTER OF ARTS (ENGLISH LANGUAGE TEACHING). 2025-26 Online row 2609 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | approvals UGC DEB | MATCH |
| 11 | UGC-DEB, Journalism & Mass Communication | Row 11459: 2026-27, July, Online(OL), MASTER OF ARTS (JOURNALISM & MASS COMMUNICATION). 2025-26 Online row 3498 | same | 2026-12-03 | FOUND | approvals UGC DEB | MATCH |
| 12 | NAAC | PARUL UNIVERSITY: A++, cycle 1, CGPA 3.55, declared 20-02-2023 | naac.gov.in xlsx as on 14-08-2025 (via 2026-11-28 sheet) | 2026-11-28 | FOUND | `:1144` 'A++' | MATCH |

**Counts:** MATCH 9 · FIX 3 (one is a MAJOR fee: note only) · UNCLEAR 0

## Notes
- Fee: the portal prints ₹42,000 lump sum. The site's ₹60,000 and the code comment's "₹15,000 per semester" are not on the MA page today. MAJOR: listed for Rishi, not changed.
- DEB 2023-24 also listed an entitled MA (Clinical Psychology), row 815. It has no 2025-26 or 2026-27 online row and is not on the portal. Not on our site. No action.
- The portal FAQ quotes salary figures; not recorded (rule: no salary).
- The portal markets placement with a percentage; not recorded (rule: no placement %).
- "Admissions Open (January Intake)" is printed on the MA page.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Fee (MAJOR): note only.
- topCompanies `:1264` and internshipType `:1265`: no official source names any employer or a virtual internship for the MA. Decision: drop both lines when the MA block is next edited.
- No rows were added to audits/QUESTIONS-FOR-RISHI.md.
