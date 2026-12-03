# MCA fact-check, chunk m01 (checked 2026-12-03)

Sources: official university sites only (polite_get, robots obeyed, headless), plus the UGC-DEB register copy fetched 2026-12-03 (https://deb.ugc.ac.in/Home/HEI_Prog_List). NAAC not checked on naac.gov.in for any university. No aggregator used. No site file edited, nothing committed.
Per-university sheets: audits/verify/{id}-online-mca-2026-12.md and audits/verify/mca/{id}.json.

## Per university

| University | Official page found | DEB 2026-27 Online(OL) MCA | Fee verdict | Eligibility verdict | Spec changes | Guide-ready |
|---|---|---|---|---|---|---|
| chhatrapati-shahu-ji-maharaj-university-online | Yes (PPR PDF) | Yes, row 4951 (also ODL 12241) | MATCH ("Not published"; prospectus Rs 20,000/yr is ODL-coded) | DIFFERS (needs Maths rule) | none | yes |
| christ-university-online | Yes | Yes, row 12426 | MATCH (own total Rs 2,30,000) | DIFFERS (needs Maths/CS/Business Maths rule for non-CS) | none | yes |
| datta-meghe-university-online | Yes | Yes, row 11700 | DIFFERS (Rs 70,000 is tuition per year, shown unlabelled) | DIFFERS (MBA entrance rule on MCA) | none | yes |
| dayananda-sagar-university-online | Yes | Yes, row 11612 ("Dayanand"; only in full register) | MATCH (own total Rs 1,30,000) | DIFFERS (data.ts); profile MATCH | remove 7 | yes |
| desh-bhagat-university-online | Yes | Yes, row 11380 | DIFFERS (Rs 88,000, we show 1.2L) | DIFFERS (needs Maths rule) | none (display name "Cyber Security & Forensics") | yes |
| dr-babasaheb-ambedkar-open-university-online | Yes | Yes, row 12323 (also ODL 12681) | DIFFERS (Rs 12,500/sem; our 50K is a sum) | DIFFERS (needs Maths/bridge, 45% reserved) | none | yes |
| galgotias-university-online (MAJOR) | Yes | Yes, row 11401 | MCA.fees MATCH 84,200; programFees.mca 74000 DIFFERS (note only) | MATCH ("Graduation Pass") | none | yes |
| ganpat-university-online | BLOCKED (robots Disallow: /) | Yes, row 10844 | NOT PUBLISHED (suppress 97K) | NOT PUBLISHED (drop fallback) | none | no |
| gla-university-online (MAJOR) | Yes | Yes, row 11289 | DIFFERS (note only: 86,000 tuition total vs FAQ 94,000 vs ours 94,300 sum) | DIFFERS (no 50% printed by GLA) | remove 3 | yes (no semester list) |
| gls-university-online | Yes (site has injected spam) | Yes, row 10848 ("(GENERAL)"; only in full register) | DIFFERS (Rs 40,000/sem; our 1,60,000 is a sum) | MATCH (add 45% SC/ST/OBC) | none | yes |
| graphic-era-university-online (MAJOR) | Yes | Yes, row 11320 | DIFFERS (note only: Rs 42,500 per year printed; we say Not published) | DIFFERS (needs "with mathematics") | none | yes |
| guru-ghasidas-vishwavidyalaya-online | Yes (programme card + brochure) | Yes, row 12295 | DIFFERS (1.3L unsourced; totals conflict 1,47,200 vs 1,27,200, print per-semester only) | UNCLEAR, decided (print agreed 50% only) | none | yes |

All 12 have a 2026-27 Online(OL) MCA row. No MCA hub in this chunk needs a mode-unverified gate. Note: the filtered deb-mca CSV misses DSU and GLS; use deb.csv.

## Proposed site fixes

### Fee fixes (small universities only; per-period figures never labelled Total)
- desh-bhagat-university-online: lib/data.ts:6283 "₹1.2L" -> Rs 88,000 programme fee (Rs 22,000 per semester), programme page + 2027 brochure. Exam fee not printed (Rs 1,500 vs Rs 1,000 conflict).
- dr-babasaheb-ambedkar-open-university-online: :3747 "₹50K" -> Rs 12,500 per semester (fees-structure page). Never total.
- gls-university-online: :4386 "₹1,60,000" -> Rs 40,000 per semester. Never total.
- datta-meghe-university-online: :7291 "₹70K" -> Rs 70,000 tuition per year, labelled per year. Never total.
- guru-ghasidas-vishwavidyalaya-online: :3653 "₹1.3L" -> per-semester Rs 34,700 (incl. Rs 1,000 registration) / 30,500 / 31,500 / 30,500; no total (R8).
- ganpat-university-online: :6354 "₹97K" -> suppress (no readable source).
- christ (₹2.3L), dayananda-sagar (₹1.3L), chhatrapati-shahu-ji-maharaj ("Not published"): no change.

### Spec removals (R4; 301 each to /universities/{id}/mca via redirects.json or the edge rule, never route redirect())
- dayananda-sagar-university-online: cybersecurity, full-stack-development, data-engineering, devops, digital-marketing-technology, game-development, ui-ux-design. Keep with official name in guide text: AI & ML -> "Artificial Intelligence", Cloud Computing -> "Cloud Computing Technologies", Blockchain Technology -> "Blockchain Technologies", Business Analytics -> "Business Data Analytics". Keep General (house rule) but the guide must say DSU requires two specialisations. Nine official electives we lack go in guide text only.
- gla-university-online: data-science-ai, cybersecurity, cloud-computing (GLA lists no MCA specialisations). Keep General.

### Eligibility fixes (MCA pages must not fall back to the top-level MBA-style u.eligibility)
- chhatrapati-shahu-ji-maharaj: relevant UG degree; Mathematics at 10+2 and/or graduation (PPR). Replaces "50% in graduation" (:9524).
- christ: UG 50%; non-CS applicants need Mathematics, Computer Science or Business Mathematics at PU or degree level.
- datta-meghe: BCA/CS Engg, or B.Sc./B.Com./B.A. with Maths at 10+2 or graduation (bridge); 50% (45% reserved); DMIHER-CET / MAH-MCA CET or similar. Replaces the MBA CET/CAT rule (:7270).
- dayananda-sagar: graduation (B.E./B.Tech./B.Sc./B.Com./B.A./B.Voc./BCA), Maths preferred else bridge course, 50% (45% reserved).
- desh-bhagat: BCA/CS degree, or B.Sc./B.A./B.Com/BBA with Maths at 10+2 or graduation (bridge). No % printed on the primary pages.
- dr-babasaheb-ambedkar-open: BCA/B.Sc. CS-IT/B.E.-B.Tech CSE-IT, or any graduation preferably with Maths (bridge), 50% (45% reserved).
- gla: bachelor's degree, preferably Science / CA / IT; final-year may apply. Remove the 50% (:7957).
- gls: keep 50%; add 45% SC/ST/OBC and 10+2.
- graphic-era: "10+2+3 with mathematics or equivalent" (:8676 lacks Maths).
- guru-ghasidas: bachelor's degree, min 50% (SC/ST/PwD: pass) plus a check line; subject rule and age limit conflict between page and brochure, not printed.
- ganpat: no eligibility line (blocked).

### Exam mode (R1)
- Drop "Online": dr-babasaheb-ambedkar-open (:3716), graphic-era (:8662), guru-ghasidas (:3626), ganpat (:6328).
- Change to offline end-semester exams, sourced: chhatrapati-shahu-ji-maharaj (:9509), per PPR.
- Sourced online/proctored, keep: christ, datta-meghe, dayananda-sagar, desh-bhagat, galgotias (02.01.2026 notice), gla, gls.

### Gating (mode-unverified)
- None. Every university in m01 has a 2026-27 Online(OL) MCA row.

### Hub content JSON corrections
- lib/data/page-content/chhatrapati-shahu-ji-maharaj-university-online-mca.json: "delivered fully online" (tldr, hero.sub, faqs.2) and redFlags.1 "no on-campus classes" contradict the PPR's offline end-semester exams. Reword to online classes with offline end-semester exams. faqs.1: "mathematics or computer science" -> the PPR Mathematics rule. faqs.3 generic roles: unsourced (R5).
- lib/data/page-content/graphic-era-university-online-mca.json: redFlags.0 and faqs.4 say no fee is published; GEU prints a per-year fee. Reword without a figure (per-year fee published, no programme total). faqs.1 -> "10+2+3 with mathematics". faqs.2 may add the 5-year maximum.
- No other university in m01 has an MCA content JSON. Do not add one (that flips indexing).

### Template lines (R5, all 12)
- Hide roles, topCompanies, internshipType "Industry project and virtual internship" and careerOutcome "recognised for corporate hiring" on MCA pages. Where the university states its own project or internship, the guide prints it: BAOU "Internship cum Industrial Project" (Sem 4), DMIHER "In plant Project Work and Seminar / Company Internship", GEU "Internship/Dissertation/Capstone Project", DBU "Industrial Training", GGU/GLS/DSU/CSJMU/Galgotias/CHRIST major or dissertation project.

### Major-university notes for FIX-LOG (no fee change)
- galgotias-university-online: portal "Total Course Fee 84,200" (reg 1,200 + exam 4,000/yr + tuition 37,000/yr + alumni 1,000). MCA.fees ₹84.2K matches; programFees.mca 74000 (:1883) has no source.
- gla-university-online: fee page "Total Course Fee (2 Years) ₹86,000" (tuition) plus reg ₹500, alumni ₹1,800, exam ₹6,000; FAQ prints "MCA: ₹94,000". Ours ₹94,300 (:7982, programFees.mca :7939) is a sum of parts we made. Official figures conflict.
- graphic-era-university-online: portal prints "Total Fee Per Year" Rs 42,500 (Years I and II); no programme total. Ours "Not published" (:8725).

## Other findings
- gls: the official MCA page and home page carry injected spam ("replica watches", links to replica sites); the site looks compromised. Never link it. Its FAQ also names "Amity Online" by mistake.
- dayananda-sagar: credits conflict on the same page (84 in the curriculum vs 102 in the FAQ); credits not printed.
- guru-ghasidas: MCA card header total equals the BCA total (₹147,200), likely copied; the table and brochure say 1,27,200.
- galgotias: the MCA page also shows MBA specialisation and MBA semester tables; ignored.
- No rows added to audits/QUESTIONS-FOR-RISHI.md: every UNCLEAR item is decided in its sheet (DSU credits, DBU exam fee, GGU eligibility, Ganpat blocked).
