# Verify: dayananda-sagar-university-online (Dayananda Sagar University (DSU) Online), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m01)
**Site record:** lib/data.ts:863-978 (MCA block :931-940; examMode :905; eligibility :912); data/university-profiles/dayananda-sagar-university-online.json:93 programmes.MCA. No hub content JSON.
**Official sources read today:** MCA page read with polite_get. Semester II-IV course lists and elective pools come from the page's embedded curriculum data (same page, rendered by tab). Brochure download is a form.
**Blocked / not read:** Download Brochure (select-and-download form; not fetched)
**Regulators:** UGC-DEB register https://deb.ugc.ac.in/Home/HEI_Prog_List (copy fetched 2026-12-03, mode column). NAAC not checked on naac.gov.in. nirfindia.org not used (403, blocked).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | Online MCA programme page | https://dsuonline.com/online-mca/ | 2026-12-03 | FOUND | profile :93 pageUrl same; data.ts :869 officialUrl dsuonline.com | MATCH |
| 2 | Fee | "Total fees INR 1,30,000"; semester-wise: Sem 1 INR 32,875, Sem 2-4 INR 32,375 each (processing, exam and tuition shown per row) | https://dsuonline.com/online-mca/ | 2026-12-03 | FOUND | :933 fees "₹1.3L" | MATCH |
| 3 | Duration | 2 years, 4 semesters. Maximum not printed | https://dsuonline.com/online-mca/ | 2026-12-03 | FOUND | :934 "2 Yrs" | MATCH |
| 4 | Eligibility | Graduation (B.E., B.Tech., B.Sc., B.Com., B.A., B.Voc., or BCA); Mathematics at 10+2 or degree preferable, else mandatory bridge course; 50% (45% reserved) | https://dsuonline.com/online-mca/ | 2026-12-03 | FOUND | MCA block none; top-level :912 "Graduation with 50% marks from recognized university"; profile :93 matches official | DIFFERS (data.ts); MATCH (profile) |
| 5 | Specialisations | 15 electives; dual specialisation (Major + Minor): Cloud Computing Technologies, Data Science, Blockchain Technologies, Quantum Computing, Artificial Intelligence, Deep Learning, Big Data Analytics, IoT, NLP, Mobile Application Development, Data Analytics & Visualization, Industrial IoT & Automation, Business Intelligence Technology, Business Data Analytics, Quantum Machine Learning | https://dsuonline.com/online-mca/ | 2026-12-03 | FOUND | :932 14 specs incl. Cybersecurity, Full Stack Development, Data Engineering, DevOps, Digital Marketing Technology, Game Development, UI/UX Design | DIFFERS (7 not offered) |
| 6 | Curriculum | Sem I-IV course codes, titles, credits; elective pools (see JSON). Semester credits 23 / 26 / 25 / 10, "Grand Total 84" | https://dsuonline.com/online-mca/ | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 7 | Credits | Curriculum: "Grand Total 84 Credits". FAQ on same page: "102 credits" | https://dsuonline.com/online-mca/ | 2026-12-03 | FOUND (conflicting) | none | UNCLEAR, decided: not printed (R8) |
| 8 | Project / internship | Sem III "MINI PROJECT" (4); Sem IV "PROJECT" (6). Internship not mentioned | https://dsuonline.com/online-mca/ | 2026-12-03 | FOUND | :938 "Industry project and virtual internship" | Project MATCH; internship NOT PUBLISHED |
| 9 | Learning method | "Live + Recorded" sessions; e-Tutorials, e-Content, web resources, assessment | https://dsuonline.com/online-mca/ | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 10 | Exam mode | "Online Examination"; "Convenient online examination format" | https://dsuonline.com/online-mca/ | 2026-12-03 | FOUND | :905 "Online"; profile "Online examination" | MATCH |
| 11 | Career support | Career paths listed by role and hiring industry; "Placements" page in menu. No employer list | https://dsuonline.com/online-mca/ | 2026-12-03 | FOUND | :935-939 roles, topCompanies | NOT PUBLISHED for employers |
| 12 | UGC-DEB 2026-27 | Row 11612: 2026-27, July, Online(OL), Dayanand Sagar University, MCA (spelt "Dayanand"; missing from the filtered MCA CSV, found in the full register). 2025-26 OL row 2819 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | :904 approvals "UGC DEB" | MATCH (Online(OL) 2026-27: yes) |
| 13 | NAAC | Not checked on naac.gov.in (page claims NAAC A+) | n/a | 2026-12-03 | NOT FOUND | :901 "A+" | NOT CHECKED |

**Counts:** MATCH 6 · DIFFERS 2 · MISSING ON OUR SITE 2 · NOT PUBLISHED 1 · UNCLEAR 1 · NOT CHECKED 1

## Notes
- The page also shows an EMI calculator and a scratch-card offer. Not recorded.
- The dual-specialisation text says "two management domains", a copy from the MBA page. Not used.
- Application fee Rs 1,000 one-time (admission steps).

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Fee: DSU publishes its own total INR 1,30,000 (all-in per the semester table). Keep ₹1.3L.
- Specs to remove (not offered; R4, 301 to /universities/dayananda-sagar-university-online/mca): Cybersecurity (cybersecurity), Full Stack Development (full-stack-development), Data Engineering (data-engineering), DevOps (devops), Digital Marketing Technology (digital-marketing-technology), Game Development (game-development), UI/UX Design (ui-ux-design). Cyber Security and Full Stack Development are core subjects, not electives.
- Specs kept as near matches; show the official name in guide text: Artificial Intelligence & Machine Learning -> "Artificial Intelligence"; Cloud Computing -> "Cloud Computing Technologies"; Blockchain Technology -> "Blockchain Technologies"; Business Analytics -> "Business Data Analytics"; Data Science and Internet of Things (IoT) match.
- General: DSU requires two specialisations, so a "General" MCA is not offered. House rule (feedback_general_spec) keeps General in specs arrays; keep it, but guide copy must not say a general MCA is available.
- Official specs we lack (guide text only, no new URLs): Quantum Computing, Deep Learning, Big Data Analytics, Natural Language Processing, Mobile Application Development, Data Analytics & Visualization, Industrial IoT & Automation, Business Intelligence Technology, Quantum Machine Learning.
- Credits: 84 vs 102 on the same page. Not printed.
- Eligibility: data.ts top-level rule must not reach MCA pages; print the official rule (profile already has it).
- Guide-ready: yes.
- No rows were added to audits/QUESTIONS-FOR-RISHI.md; every unclear item above is decided here.
