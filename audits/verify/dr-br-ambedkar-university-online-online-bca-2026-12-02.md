# Verify: dr-br-ambedkar-university-online (Dr. B.R. Ambedkar University, Agra (CDOE)), online BCA

**Scope:** online BCA only · **Checked:** 2026-12-02 · **Checker:** fact-checker (BCA chunk b04)
**Site record:** `lib/data.ts:10578-10687` (officialUrl `:10584`, feeMin/feeMax 0 `:10604-10605`, examMode `:10601`, eligibility `:10607`, BCA block `:10645-10654`); profile `data/university-profiles/dr-br-ambedkar-university-online.json:224`; hub content `lib/data/page-content/dr-br-ambedkar-university-online-bca.json`.
**Page affected:** https://edifyedu.in/universities/dr-br-ambedkar-university-online/bca (live page not fetched; site values are read from the files named).
**Official sources read:** https://www.dbrauagracdoe.com/online-bca.html (robots.txt allows, Crawl-delay 10; read with WebFetch and curl).
**Regulators:** UGC-DEB register deb.ugc.ac.in/Home/HEI_Prog_List (copy fetched 2026-12-02). NAAC not re-checked (site sources it from Supabase). NIRF not needed.

**Headline:** DBRAU prints a full BCA fee table with **"₹63,500 Total"**. Our hub and its content JSON both say no fee is published, which is false.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online BCA page | Online BCA, "100% online", 3 years | https://www.dbrauagracdoe.com/online-bca.html | 2026-12-02 | FOUND | `:10584` officialUrl | MATCH |
| 2 | Fee | Registration Rs. 500 (first year), Exam Rs. 3,000 a year, Tuition Rs. 18,000 a year; year totals Rs. 21,500 / 21,000 / 21,000; "₹63,500 Total"; FAQ: includes tuition, exam and registration | https://www.dbrauagracdoe.com/online-bca.html | 2026-12-02 | FOUND | `:10647` 'Not published'; `:10604-10605` 0 | FIX (missing on our site: ₹63,500 total as printed) |
| 3 | Duration | 3 years, six semesters | https://www.dbrauagracdoe.com/online-bca.html | 2026-12-02 | FOUND | `:10648` '3 Years' | MATCH |
| 4 | Eligibility | 10+2 from any recognised board, "minimum of 45% aggregate marks (40% for reserved categories)"; no maths requirement printed | https://www.dbrauagracdoe.com/online-bca.html | 2026-12-02 | FOUND | `:10607` graduation with 45% (record level, PG) | FIX (BCA: 10+2 with 45%, 40% reserved) |
| 5 | Specialisations | None printed; one course list | https://www.dbrauagracdoe.com/online-bca.html | 2026-12-02 | FOUND | `:10646` 'General' | MATCH |
| 6 | Structure | Six semesters; Mini Project (Sem IV), Internship (Sem V), Major Project (Sem VI); labs in C, Java, Python, Web Technology | https://www.dbrauagracdoe.com/online-bca.html | 2026-12-02 | FOUND | `:10652` internshipType 'Not published' | FIX (internship in Sem V is published) |
| 7 | Curriculum | Semester I-VI subject lists printed (see JSON) | https://www.dbrauagracdoe.com/online-bca.html | 2026-12-02 | FOUND | Not shown | FIX (missing on our site) |
| 8 | Learning method | LMS access after academic fee payment; "Hands-on projects and coding bootcamps"; curriculum "aligned with NEP 2020" | https://www.dbrauagracdoe.com/online-bca.html | 2026-12-02 | FOUND | Not shown | FIX (missing on our site) |
| 9 | Exam mode | Not stated on the BCA page | https://www.dbrauagracdoe.com/online-bca.html | 2026-12-02 | NOT FOUND | `:10601` 'Online' | UNCLEAR |
| 10 | Career support | Roles named (Frontend Developer, QA Engineer, IT Support Specialist, Database Admin); MCA progression; no placement service stated | https://www.dbrauagracdoe.com/online-bca.html | 2026-12-02 | FOUND | `:10649` roles; `:10653` careerOutcome | MATCH |
| 11 | UGC-DEB | 2026-27 July Online(OL) row 13777 "DR. B.R. AMBEDKAR UNIVERSITY", Uttar Pradesh, BCA; no 2025-26 BCA row | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | FOUND | `:10599` 'UGC DEB' | MATCH |
| 12 | JSON tldr / ugcDeb: newly recognised, Aug 2026 list, 8 programmes, state university in UP | Register shows 8 Online rows for 2026-27 and no earlier BCA row | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | FOUND | page-content JSON lines 5-6 | MATCH |
| 13 | JSON: general BCA, no specialisation; duration 3 Years | As printed | https://www.dbrauagracdoe.com/online-bca.html | 2026-12-02 | FOUND | page-content JSON lines 5, 23, 31 | MATCH |
| 14 | JSON: "fee ... not published", redFlag "No fee is published", FAQ "university has not published a fee we can verify" | "₹63,500 Total" printed with a year-wise table | https://www.dbrauagracdoe.com/online-bca.html | 2026-12-02 | FOUND | page-content JSON lines 5, 8, 19 | FIX (false: the fee is published) |

**Counts:** MATCH 7 · FIX 6 · UNCLEAR 1

Verdicts: MATCH = site agrees with the official source; FIX = site is wrong or missing something the source prints; UNCLEAR = no official answer reachable, listed in audits/QUESTIONS-FOR-RISHI.md.

## Notes
- The page also says "75% Seats Filled", a marketing line; not recorded as a fact.
- The year headers are explicit on the page ("Semester I" to "Semester VI" labels appear in the HTML).

## Questions
- Q-BCA04-8: DBRAU online BCA exam mode: we show "Online" but the BCA page does not state how exams are held. https://www.dbrauagracdoe.com/online-bca.html
