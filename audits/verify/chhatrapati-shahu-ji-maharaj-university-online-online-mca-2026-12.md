# Verify: chhatrapati-shahu-ji-maharaj-university-online (Chhatrapati Shahu Ji Maharaj University (CSJMU), Kanpur), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m01)
**Site record:** lib/data.ts:9498-9600 (MCA block :9582-9591; examMode :9509; eligibility :9524); data/university-profiles/chhatrapati-shahu-ji-maharaj-university-online.json:150 programmes.MCA; lib/data/page-content/chhatrapati-shahu-ji-maharaj-university-online-mca.json
**Official sources read today:** MCA Programme Project Report (PPR) for Online Learning, 38 pages, read with polite_get (robots allowed). CDOE prospectus (ODL-coded course table) read for the fee question only. No HTML MCA page exists for the online mode.
**Regulators:** UGC-DEB register https://deb.ugc.ac.in/Home/HEI_Prog_List (copy fetched 2026-12-03, mode column). NAAC not checked on naac.gov.in. nirfindia.org not used (403, blocked).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | Programme Project Report "MCA OL" PDF; no HTML programme page for online mode | https://csjmu.ac.in/dcode/letter/pprol/PPR%20MCA%20OL.pdf | 2026-12-03 | FOUND | profile :150 pageUrl same; data.ts :9520 officialUrl csjmu.ac.in | MATCH |
| 2 | Fee | PPR: fee "as per the CSJM University norms". Prospectus MCA block: "Rs. 20,000/- Per Year" beside ODL course codes (MCA-1001ODL); not tied to online mode | https://csjmu.ac.in/dcode/letter/pprol/PPR%20MCA%20OL.pdf ; https://csjmu.ac.in/wp-content/uploads/docs/2025/08/Pospectus-CDOE.pdf | 2026-12-03 | FOUND (no online fee) | :9584 fees "Not published" | MATCH (no online fee published) |
| 3 | Duration | "02 Years - divided into 04 semesters". Maximum not printed | https://csjmu.ac.in/dcode/letter/pprol/PPR%20MCA%20OL.pdf | 2026-12-03 | FOUND | :9585 "2 Yrs"; profile "2 years, divided into 4 semesters" | MATCH |
| 4 | Eligibility | "Relevant undergraduate program from a recognized University"; must have passed Mathematics at 10+2 and/or graduation level. No % printed | https://csjmu.ac.in/dcode/letter/pprol/PPR%20MCA%20OL.pdf | 2026-12-03 | FOUND | MCA block has no eligibility; top-level :9524 "50% in graduation" (MBA-style); hub JSON faqs.1 "mathematics or computer science" | DIFFERS |
| 5 | Specialisations | None. One MCA with five elective slots (pairs) in Sem III-IV | https://csjmu.ac.in/dcode/letter/pprol/PPR%20MCA%20OL.pdf | 2026-12-03 | FOUND | :9583 ["General"] | MATCH |
| 6 | Curriculum | Semester I-IV paper titles with credits (see JSON). Major Project MCA-4061, 15 credits | https://csjmu.ac.in/dcode/letter/pprol/PPR%20MCA%20OL.pdf | 2026-12-03 | FOUND | profile :150 highlights only; no semester list on hub | MISSING ON OUR SITE |
| 7 | Project / internship | Sem III Mini Project (AI / ISCL), 4 credits; Sem IV Major Project, 15 credits. Internship not mentioned | https://csjmu.ac.in/dcode/letter/pprol/PPR%20MCA%20OL.pdf | 2026-12-03 | FOUND | :9589 "Industry project and virtual internship" | Project MISSING ON OUR SITE; internship NOT PUBLISHED |
| 8 | Learning method | Self-learning material in print plus supporting audio-visual material; one programme coordinator, one course coordinator, one course mentor per 50 students | https://csjmu.ac.in/dcode/letter/pprol/PPR%20MCA%20OL.pdf | 2026-12-03 | FOUND | hub JSON tldr "delivered fully online" | MISSING ON OUR SITE |
| 9 | Exam mode | CIA through projects and assignments, plus "end semester evaluation through offline examination" | https://csjmu.ac.in/dcode/letter/pprol/PPR%20MCA%20OL.pdf | 2026-12-03 | FOUND | :9509 examMode "Online"; hub JSON redFlags.1 "fully online programme with no on-campus classes" | DIFFERS |
| 10 | Career support | Not published for the MCA | https://csjmu.ac.in/dcode/letter/pprol/PPR%20MCA%20OL.pdf | 2026-12-03 | NOT FOUND | :9586-9590 roles, topCompanies, careerOutcome "recognised for corporate hiring" | NOT PUBLISHED |
| 11 | UGC-DEB 2026-27 | Row 4951: 2026-27, July, Online(OL), Chatrapati Shahuji Maharaj Kanpur University, MCA. Also ODL row 12241 (2026-27). 2025-26 OL row 2355 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | :9508 approvals "UGC DEB" | MATCH (Online(OL) 2026-27: yes) |
| 12 | NAAC | Not checked on naac.gov.in | n/a | 2026-12-03 | NOT FOUND | :9506 "A++" | NOT CHECKED |

**Counts:** MATCH 5 · DIFFERS 2 · MISSING ON OUR SITE 3 · NOT PUBLISHED 1 · UNCLEAR 0 · NOT CHECKED 1

## Notes
- The CDOE prospectus is labelled ODL and its MCA course table uses ODL codes, so Rs 20,000 per year is not applied to the online MCA. This follows the BCA decision for CSJMU (Q-BCA04-1).
- The hub content JSON spells the name "CHATRAPATI SHAHUJI MAHARAJ UNIVERSITY" in capitals throughout.

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Fee: no online figure published. Keep "Not published"; do not apply the ODL prospectus Rs 20,000 per year.
- Eligibility: print the PPR rule (relevant UG degree, Mathematics at 10+2 and/or graduation). The MCA page must not fall back to "50% in graduation".
- Exam mode: print offline end-semester examination, sourced to the PPR (R1 exception, as for CSJMU BCA). Remove "Online".
- Hub content JSON: replace "delivered fully online" (tldr, hero.sub, faqs.2) and redFlags.1 "no on-campus classes" with a line saying classes are online and end-semester exams are offline; fix faqs.1 to the Mathematics rule.
- Internship, roles, employer list and "recognised for corporate hiring": NOT PUBLISHED, hide (R5).
- Guide-ready: yes (PPR curriculum, duration, eligibility, exam mode).
- No rows were added to audits/QUESTIONS-FOR-RISHI.md; every unclear item above is decided here.
