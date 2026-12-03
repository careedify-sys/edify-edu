# Verify: symbiosis-university-online (SSODL, Symbiosis International), online MA

**Scope:** online MA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MA chunk c1) · **MAJOR: fees are Rishi's. DO NOT CHANGE, list differences only.**
**Site record:** `lib/data.ts:2081-2224` (MA block `:2205-2217`; top-level eligibility `:2130`); `data/university-profiles/symbiosis-university-online.json:398` programmes.MA · **Live page:** https://edifyedu.in/universities/symbiosis-university-online/ma
**Official sources read today:** https://ssodl.edu.in/master-of-arts (agent-reach and plain HTTP), https://ssodl.edu.in/master_of_arts_international_studies, https://ssodl.edu.in/ug-pg-fees, https://ssodl.edu.in/ (menu).
**Regulators:** UGC-DEB register copy read 2026-12-03 (not refetched). NAAC from the naac.gov.in xlsx (as on 14-08-2025), recorded in an earlier sheet; not refetched. nirfindia.org blocked (403), not needed.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MA pages | MA (Mass Communication) and MA (International Studies) pages | https://ssodl.edu.in/master-of-arts ; https://ssodl.edu.in/master_of_arts_international_studies | 2026-12-03 | FOUND | profile `:398` pageUrl master-of-arts | MATCH |
| 2 | Fee, Mass Communication | Indian students: Academic Fee ₹ 1,00,000; "Total ₹ 1,00,000". Fee page (EMI plan): actual programme fee 1,00,000 | https://ssodl.edu.in/master-of-arts ; https://ssodl.edu.in/ug-pg-fees | 2026-12-03 | FOUND | `:2210` '₹1L' | MATCH |
| 3 | Fee, International Studies | Indian: 1st Year ₹ 79,500, 2nd Year ₹ 74,500, "Total Programme Fee ₹ 1,54,000" (Batch 2026-28) | https://ssodl.edu.in/master_of_arts_international_studies | 2026-12-03 | FOUND | none (subject not listed) | FIX (MAJOR: list only; add subject, fee as printed) |
| 4 | Duration | "Duration (in months) :- 24 (Online)"; semester pattern, 4 semesters in Annexure A. Max not stated | both MA pages | 2026-12-03 | FOUND | `:2211` '2 Years (4 Semesters)' | MATCH |
| 5 | Eligibility, Mass Communication | Graduate, recognised University/INI, minimum 50% (45% SC/ST) | https://ssodl.edu.in/master-of-arts | 2026-12-03 | FOUND | MA block none; top-level `:2130` '50% marks'; profile `:398` matches | MATCH |
| 6 | Eligibility, International Studies | Graduate with minimum 50%; "Reservation :- NOT APPLICABLE" | https://ssodl.edu.in/master_of_arts_international_studies | 2026-12-03 | FOUND | none | FIX (missing on our site) |
| 7 | MA subjects | Mass Communication; International Studies | both MA pages; home menu | 2026-12-03 | FOUND | `:2206` ['Mass Communication'] | FIX (International Studies missing) |
| 8 | Course lists | Semester 1-4 lists printed for both (see JSON) | both MA pages | 2026-12-03 | FOUND | profile curriculum empty | FIX (missing on our site) |
| 9 | Learning method | "100% Online Programmes- No campus visit required"; recorded sessions; "Live Teacher - student lectures & interactions"; peer doubt-solving sessions; 24x7 LMS | https://ssodl.edu.in/master-of-arts | 2026-12-03 | FOUND | none | FIX (missing on our site) |
| 10 | Exam mode | "Online assessments as per UGC Guidelines"; 30% internal, 70% external University examination | same; IS page for IS | 2026-12-03 | FOUND | profile `:398` '30% internal / 70% external' | MATCH |
| 11 | Student support | Student Buddy, Student Grievance Redressal, Alumni Connect, 24x7 LMS. No career service stated for the MA | https://ssodl.edu.in/master-of-arts | 2026-12-03 | FOUND | `:2215` internshipType 'Not published by the university' | MATCH |
| 12 | UGC-DEB, Mass Communication | Row 6364: 2026-27, July, Online(OL), SYMBIOSIS International, MASTER OF ARTS (MASS COMMUNICATION). 2025-26 Online row 302 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | approvals | MATCH |
| 13 | UGC-DEB, International Studies | Row 6363: 2026-27, July, Online(OL), MASTER OF ARTS (INTERNATIONAL STUDIES). 2025-26 Online row 301 | same | 2026-12-03 | FOUND | none | FIX (subject missing on our site) |
| 14 | NAAC | Symbiosis International: A++, cycle 3, CGPA 3.56, declared 20-12-2022 | naac.gov.in xlsx as on 14-08-2025 (earlier sheet) | 2026-11-28 | FOUND | `:2115` 'A++' | MATCH |

**Counts:** MATCH 8 · FIX 6 (fee row 3 is MAJOR: note only) · UNCLEAR 0

## Notes
- The code comment `:2207-2209` says a cheaper one-time plan exists. Today's fee page shows only the EMI row for both MAs. The ₹1,00,000 figure still matches.
- The International Studies instalments are ₹5,000 at admission plus four instalments of ₹37,250, totalling ₹1,54,000 as printed. Not summed by us.
- `:2216` careerOutcome says "recognised for corporate hiring". No official MA page says this. Decision: drop the phrase.

## Decisions
- Fee (MAJOR): Mass Communication matches. International Studies is a missing subject, not a changed fee; listed for Rishi.
- No rows were added to audits/QUESTIONS-FOR-RISHI.md.
