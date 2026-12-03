# Verify: amrita-vishwa-vidyapeetham-online (Amrita Vishwa Vidyapeetham Online), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m00) · **MAJOR: fees are Rishi's. DO NOT CHANGE, list differences only.**
**Site record:** `lib/data.ts:1272-1388` (no officialUrl; examMode `:1286`; top-level eligibility `:1313`; MCA block `:1330-1339`); `data/university-profiles/amrita-vishwa-vidyapeetham-online.json:292` programmes.MCA. No MCA hub content JSON, no MCA spec JSONs.
**Official source read today:** https://onlineamrita.com/program/master-of-computer-applications/ (scraping-env polite_get, robots obeyed; WebFetch cross-check). Brochure button has no URL.
**Regulators:** UGC-DEB register copy fetched 2026-12-03. NAAC not checked. nirfindia.org not used (403, blocked).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | Online MCA programme page on onlineamrita.com | https://onlineamrita.com/program/master-of-computer-applications/ | 2026-12-03 | FOUND | profile `:292` pageUrl same; no officialUrl in `data.ts` | MATCH (officialUrl gap already logged in the MBA sheet) |
| 2 | Fee | Indian students: Rs. 35,000 semester fee; Rs. 66,500 one-year fee; Rs. 1,40,000 "Total Tuition Fee"; EMI Rs. 6,292 per month (FAQ says Rs. 6,250). Registration fee Rs. 700; examination fee Rs. 2,750 per semester (separate) | same | 2026-12-03 | FOUND | `:1332` '₹1.4L' | MATCH (₹1,40,000 printed as total tuition). MAJOR: note only, no change |
| 3 | Duration | Minimum 2 years, maximum 4 years | same | 2026-12-03 | FOUND | `:1333` '2 Yrs'; profile '2 years (extendable to four)' | MATCH |
| 4 | Eligibility | 10+2 passed; any UG degree with Mathematics at 10+2 or graduation level; "aggregate minimum of 50% marks in UG"; final-year students may apply | same | 2026-12-03 | FOUND | MCA block has none; top-level `:1313` 'Graduation with 50% marks' (MBA-style, no maths; not printed on MCA hub per `display-guards.ts:89`); profile `:292` matches official | MATCH on profile; FIX for any MCA copy using `:1313` |
| 5 | Specialisations | Artificial Intelligence; Cybersecurity & Artificial Intelligence; General (streams: Regular, AI and ML, Cyber Security) | same | 2026-12-03 | FOUND | `:1331` 'Artificial Intelligence and Machine Learning', 'Cybersecurity', 'General' | MATCH in substance (labels differ; slugs kept) |
| 6 | Curriculum | Sem 1-4 course lists, stream cores and elective pools printed (see JSON). Credits not printed | same | 2026-12-03 | FOUND | profile curriculum [] | MISSING ON OUR SITE |
| 7 | Project / internship | Sem 3 Case Study; Sem 4 Capstone Project. Internship not mentioned | same | 2026-12-03 | FOUND | `:1337` 'Industry project and virtual internship' | FIX (state case study and capstone; drop internship) |
| 8 | Learning method | Videos and reading on an LMS; weekly live faculty session, recorded and posted; discussion forum; weekly practice quizzes; virtual labs | same (FAQ) | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 9 | Exam mode | Exams "conducted entirely online using remote proctoring"; no campus visit | same (FAQ) | 2026-12-03 | FOUND | `:1286` 'Online' | MATCH |
| 10 | Career support | Placement assistance; soft-skills, aptitude and interview training; resume building and mock interviews; industry mentorship | same | 2026-12-03 | FOUND | `:1336` topCompanies 8 employers; `:1338` careerOutcome template | FIX (drop employer list; use stated services) |
| 11 | UGC-DEB 2026-27 | Row 12423: 2026-27, July, Online(OL), Amrita Vishwa Vidyapeetham, MCA. 2025-26 OL row 1430 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | approvals UGC DEB | MATCH |
| 12 | NAAC | not checked | - | - | NOT CHECKED | `:1283` 'A++' | - |

**Counts:** MATCH 7 · FIX 3 · MISSING ON OUR SITE 2 · UNCLEAR 0

## Notes
- The EMI figure differs inside the page (Rs. 6,292 in the fee block, Rs. 6,250 in the FAQ). Two official figures conflict, so no EMI is printed.
- Foreign-national fees (Rs. 1,64,000 total) are recorded in JSON only.

## Decisions
- Fee (MAJOR): note only. Our ₹1.4L matches the printed total tuition.
- EMI: conflicting figures, not printed (R8).
- Specs: keep the three slugs. Guide text uses the official labels.
- Employer list (`:1336`) and internship line: NOT PUBLISHED, drop on MCA pages (R5 analogue).
- No rows added to audits/QUESTIONS-FOR-RISHI.md.

## Addendum: lib/content.ts MCA entry (`lib/content.ts:4103-4125`)
| # | Fact | Official source says | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 13 | Sem 1-2 syllabus | As in JSON | https://onlineamrita.com/program/master-of-computer-applications/ | 2026-12-03 | FOUND | `:4104-4105` | MATCH |
| 14 | Sem 3-4 by stream | Sem 3: Software Project Management, Research Methodology, Stream Core 5-6, Professional Electives 2-3, Case Study; Sem 4: Capstone, Professional Electives 4-5; stream cores and elective pools as in JSON | same | 2026-12-03 | FOUND | `:4113` Cybersecurity Sem 4 lists 'Essentials of Cyber Security', 'Cyber Security Law', 'Zero Trust Architecture' (page: "Trust Architecture"; the first two are not printed); `:4117` General Sem 4 mixes stream cores into Sem 4 | FIX (rebuild from the JSON lists) |
| 15 | metaDesc fee | Rs. 1,40,000 total tuition | same | 2026-12-03 | FOUND | `:4123` 'Rs. 140K total' | MATCH |
