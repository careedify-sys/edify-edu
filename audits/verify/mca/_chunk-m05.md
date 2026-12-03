# MCA fact-check, chunk m05 (checked 2026-12-03)

Sheets: audits/verify/{id}-online-mca-2026-12.md and audits/verify/mca/{id}.json. Register: https://deb.ugc.ac.in/Home/HEI_Prog_List (copy fetched 2026-12-03). NAAC not checked for any university. No rows added to audits/QUESTIONS-FOR-RISHI.md (every unclear item decided in the sheets). All DEB rows were re-checked against the full deb.csv by university-name fragments and "COMPUTER APPLICATION"; no extra rows were found, and Sri Siddhartha still has none.

| id | Official page | DEB 2026-27 OL | Fee verdict | Eligibility verdict | Spec changes | Guide-ready |
|---|---|---|---|---|---|---|
| ignou-online | yes (ignou.ac.in MCAOL + Samarth) | yes (13873) | DIFFERS: ₹12,700 vs ₹13,000/sem conflict; our ₹50,800 = 4 x 12,700 | DIFFERS (MBA rule; maths required) | remove Software Development, IT Management | yes |
| yenepoya-university-online (MAJOR) | yes | yes (11173) | MATCH ₹50,000 total plan (note: +₹1,500 reg, ₹3,000/yr exam) | DIFFERS (5% SC/ST relaxation missing) | none | yes |
| srm-institute-science-technology-online (MAJOR) | yes | yes (10833) | DIFFERS: ₹1,50,000 + GST; ₹1,60,000 semester plan; exam fee extra | DIFFERS (maths preferred + bridge course) | none (Cyber Security and Forensics as guide text) | yes |
| choudhary-charan-singh-university-online | yes | yes (11991) | MATCH ₹62,200 printed total | MATCH | none | yes |
| dr-br-ambedkar-university-online | yes | yes (13780) | MISSING: ₹54,500 printed total | DIFFERS (45% any stream + 1 yr IT exposure) | none | yes |
| mohan-babu-university-online | yes | yes (11595; also 2025-26 2613) | MATCH (not published) | NOT PUBLISHED (suppress fallback) | none | yes |
| sri-venkateswara-university-online | yes | yes (12025) | MISSING: ₹74,000 printed total incl. exam | DIFFERS (maths at 10+2 + CS/maths every semester) | none | yes |
| swami-rama-himalayan-university-online | yes | yes (12012) | MISSING: ₹69,000 Total Regular Fee | DIFFERS (MBA rule incl. CA/CS/ICWA) | none | yes |
| silver-oak-university-online | yes | yes (12016) | MATCH (not published) | DIFFERS (50% floor missing) | none | yes |
| srinivas-university-online | BLOCKED (robots.txt ClaudeBot) | yes (13468) | MATCH (not published) | NOT PUBLISHED (suppress fallback) | none | no (R9) |
| st-aloysius-university-online | yes (staloysiusonline.com) | yes (13460) | MISSING: ₹80,000 / ₹1,20,000 printed totals by variant | NOT PUBLISHED ("as per University admission criteria") | keep General; 2 official specs as guide text | yes |
| sri-siddhartha-academy-online | yes (ssaheonline.com) | NO (no register row in any year; UGC Aug 2026 list names it) | MISSING: ₹60,000 printed total | DIFFERS (50%/45% floor missing) | none | yes (gated hub) |

## Proposed site fixes

### Fee fixes (small universities only)
- ignou-online: remove programFees.mca 50800 and MCA.fees '₹50,800' (`lib/data.ts:10308`, `:10347`); print no MCA fee (two official per-semester figures conflict). Suppress via existing path; never edit a gate.
- dr-br-ambedkar-university-online: MCA.fees and programFees.mca = ₹54,500 printed total (`:10714`).
- sri-venkateswara-university-online: ₹74,000 printed total, exam fee included; ₹1,000 processing fee extra (`:10901`).
- swami-rama-himalayan-university-online: ₹69,000 Total Regular Fee (`:11005`); no yearly/one-time discount plans (conflict).
- st-aloysius-university-online: printed totals ₹80,000 (without AI) and ₹1,20,000 (with Applied AI) (`:11461`); range form if one field; semester fees stay per-semester.
- sri-siddhartha-academy-online: ₹60,000 printed total (`:11687`).

### Spec removals
- ignou-online: remove 'Software Development' and 'IT Management' (`:10346`); 301 /universities/ignou-online/mca/software-development and /mca/it-management to /universities/ignou-online/mca via lib/redirects.json or the edge rule.

### Eligibility fixes (add programDetails.MCA.eligibility; stop MBA fallback)
- ignou-online (BCA/BE CSE, or B.Sc./B.Com./B.A. with maths at 10+2 or graduation plus bridge courses; no maths not eligible).
- yenepoya-university-online (any stream 50%, 5% SC/ST relaxation, final-semester route).
- srm-institute-science-technology-online (maths/stats preferred, 50%, bridge course without maths).
- dr-br-ambedkar-university-online (any stream 45%; 1 year IT exposure without maths/CS); also fix profile `:176`.
- sri-venkateswara-university-online (BCA/CSE/3-yr bachelor's with 10+2 maths; CS or maths in all semesters).
- swami-rama-himalayan-university-online (CS/IT degrees or any graduation preferably with maths; 50%/45%; 2-yr work-experience route).
- silver-oak-university-online (any discipline, CS/IT preferred, 50%).
- sri-siddhartha-academy-online (replace `:11675` and `:11685`: 50%, 45% SC/ST/Category I, BCA/BE route).
- Suppress (not published): mohan-babu-university-online, srinivas-university-online, st-aloysius-university-online.

### Exam mode (drop "Online" on MCA pages; not stated officially)
- ignou-online, srm-institute-science-technology-online, dr-br-ambedkar-university-online, sri-venkateswara-university-online, silver-oak-university-online, srinivas-university-online, st-aloysius-university-online, sri-siddhartha-academy-online. Keep: yenepoya, CCSU, Mohan Babu, Swami Rama (official statements found).

### Gating (mode-unverified)
- sri-siddhartha-academy-online|MCA: add to lib/data/mode-unverified-programmes.json (no register row in any year or mode; UGC August 2026 list names it). Stop printing 'UGC DEB' approval for this university. Re-check at next register fetch.

### Hub content JSON corrections (lib/data/page-content/{id}-mca.json)
- dr-br-ambedkar, sri-venkateswara, swami-rama-himalayan, st-aloysius, sri-siddhartha: redFlags[0] and fee FAQ "no fee published" are false; replace with the printed total.
- mohan-babu: remove "Newly recognised" (register has 2025-26 OL row 2613).
- st-aloysius: "general programme, with no named specialisation" is false (two named specialisations).
- silver-oak: cite the register row (2026-27, July, Online) instead of the addendum's "2025-26, session beginning February" sentence.
- srinivas: drop the "2 Years." duration FAQ (no readable official source).
- Template lines with no source to hide on MCA pages: topCompanies and "Industry project and virtual internship" (ignou, yenepoya, srm); DBRAU profile bridge-course highlight.

### Major-university notes for FIX-LOG (no change)
- yenepoya-university-online: portal ₹50,000 total plan / ₹25,000 yearly; plus ₹1,500 one-time registration and ₹3,000/year exam fee. Site '₹50K' matches the plan figure but is not all-in.
- srm-institute-science-technology-online: portal "₹ 1,50,000 + GST" (full payment) and ₹1,60,000 on semester-wise payment (₹40,000 x 4 printed); exam fee not included. Site '₹1.5L' omits GST, the exam fee and the semester-plan price.
