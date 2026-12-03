# Verify: st-aloysius-university-online (St Aloysius, Deemed to be University, Mangaluru), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m05) · Not a major university.
**Site record:** `lib/data.ts:11423-11500` (no officialUrl; naac `:11431`, examMode `:11435`, feeMin/feeMax `:11438-11439`, eligibility `:11441`, MCA block `:11459-11468`); profile `data/university-profiles/st-aloysius-university-online.json:108` (all MCA fields null); hub content `lib/data/page-content/st-aloysius-university-online-mca.json`.
**Official sources read today (JS-rendered; Obscura `--obey-robots`, headless):** https://staloysiusonline.com/programmes/mca ; https://staloysiusonline.com/programmes/mca/mca-computer-science-it ; https://staloysiusonline.com/programmes/mca/mca-artificial-intelligence-machine-learning. staloysiusonline.com is the online portal named in the 2026-11-28 MBA sheet (launch page on staloysius.edu.in).
**Regulators:** UGC-DEB register https://deb.ugc.ac.in/Home/HEI_Prog_List (copy fetched 2026-12-03). NAAC not checked (the 2026-11-28 sheet found no university row in the NAAC list).
**Headline:** The portal sells two named MCA specialisations, each with or without an "Applied AI" layer, at printed totals of Rs 80,000 and Rs 1,20,000. Our hub says general MCA with no fee published. Eligibility is not published.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | "Online Master of Computer Applications" | https://staloysiusonline.com/programmes/mca | 2026-12-03 | FOUND | no officialUrl; profile pageUrl null | MISSING ON OUR SITE |
| 2 | Fee | Each specialisation: with Applied AI "Total Fee: ₹1,20,000", "Semester Fee: ₹33,000"; without AI "Total Fee: ₹80,000", "Semester Fee: ₹22,000" | https://staloysiusonline.com/programmes/mca/mca-computer-science-it ; .../mca-artificial-intelligence-machine-learning | 2026-12-03 | FOUND | `:11461` 'Not published'; `:11438-11439` 0; JSON redFlags and fee FAQ "not published" | MISSING ON OUR SITE (FIX: print the printed totals ₹80,000 and ₹1,20,000 by variant) |
| 3 | Duration / credits | "4 Semesters \| 92 Credits" | https://staloysiusonline.com/programmes/mca | 2026-12-03 | FOUND | `:11462` '2 Years' | MATCH (4 semesters); credits MISSING ON OUR SITE |
| 4 | Eligibility | "As per University admission criteria" | same | 2026-12-03 | NOT FOUND | `:11441` 'Graduation in any discipline' (fallback) | NOT PUBLISHED (decision: suppress on MCA pages) |
| 5 | Specialisations | "Computer Science & IT & Applied AI"; "Artificial Intelligence & Machine Learning & Applied AI"; each also offered "without AI" | same + spec pages | 2026-12-03 | FOUND | `:11460` 'General'; JSON "general programme, with no named specialisation" | DIFFERS |
| 6 | Curriculum | Key learning areas only per specialisation (see JSON); no semester list | spec pages | 2026-12-03 | FOUND | none | MISSING ON OUR SITE (areas only) |
| 7 | Project | "Final Semester: Project Work, 16 Credits" | spec pages | 2026-12-03 | FOUND | `:11466` 'Not published' | MISSING ON OUR SITE |
| 8 | Learning method | "Mode Online"; AI-integrated courses carry academic credits; Centre of Excellence in AI & Applied Learning (Applied AI variant) | https://staloysiusonline.com/programmes/mca | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 9 | Exam mode | Not stated | same | 2026-12-03 | NOT FOUND | `:11435` 'Online' | NOT PUBLISHED (decision: drop the line on MCA pages) |
| 10 | Career support | Career pathways listed only; no placement service | spec pages | 2026-12-03 | FOUND | topCompanies [] | MATCH |
| 11 | UGC-DEB 2026-27 | Row 13460: 2026-27, July, Online(OL), St. Aloysius, MASTER OF COMPUTER APPLICATIONS. No earlier MCA row | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | JSON ugcDeb Aug 2026 list | MATCH |
| 12 | NAAC | Not checked | n/a | 2026-12-03 | NOT FOUND | `:11431` '' | not checked |

**Counts:** MATCH 3 · DIFFERS 1 · MISSING ON OUR SITE 5 · NOT PUBLISHED 2 · UNCLEAR 0 (plus 1 not checked)

## Notes
- Four semester fees do not equal either printed total. The semester figure is a different payment plan; only the printed totals are recorded as totals, and nothing is summed.
- The AI tool lists (GitHub Copilot, PyTorch, Claude API and others) are marketing for the Applied AI layer. Not recorded as curriculum.

## Decisions (no questions for Rishi)
- Fee (small university): print the two printed totals by variant (₹80,000 without the Applied AI layer; ₹1,20,000 with it), never a computed figure. If the hub can hold only one fee, use the existing range form ₹80,000 to ₹1,20,000 with both printed endpoints. Per-semester figures stay labelled per semester. Fix JSON red flag and fee FAQ (R10).
- Specialisations: keep 'General' (house rule: General is never removed; no spec URL change under the content freeze). Show the two official specialisations as guide text only. Fix the JSON line saying there is no named specialisation.
- Eligibility: not published; suppress the fallback on MCA pages.
- Exam mode: drop "Online" on MCA pages.
- Add officialUrl and profile pageUrl https://staloysiusonline.com/programmes/mca.
- Guide ready: yes (fees, specialisations, credits, project, learning areas).
- No rows added to audits/QUESTIONS-FOR-RISHI.md.
