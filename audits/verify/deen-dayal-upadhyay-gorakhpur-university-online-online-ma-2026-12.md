# Verify: deen-dayal-upadhyay-gorakhpur-university-online (DDU Gorakhpur University), online MA

**Scope:** online MA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MA chunk c1)
**Site record:** `lib/data.ts:9601-9714` (MA block `:9660-9672`; top-level eligibility `:9626`; NAAC `:9617`). No `data/university-profiles/deen-dayal-upadhyay-gorakhpur-university-online.json` exists. **Live page:** https://edifyedu.in/universities/deen-dayal-upadhyay-gorakhpur-university-online/ma
**Blocking issue:** https://ddugu.ac.in/robots.txt (re-read today) disallows `ClaudeBot`, `Claude-Web` and `anthropic-ai` site-wide. Per the brief, no ddugu.ac.in page was fetched. A web search found no separate official online-programme domain (only aggregators, not used).
**Regulators:** UGC-DEB register copy read 2026-12-03 (not refetched). NAAC from the naac.gov.in xlsx (as on 14-08-2025) via the 2026-11-28 MBA sheet. nirfindia.org blocked (403).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MA page | Not read: robots.txt disallows our agent | https://ddugu.ac.in/robots.txt | 2026-12-03 | BLOCKED (robots) | no officialUrl | n/a |
| 2 | Fee | Not read | https://ddugu.ac.in/ | 2026-12-03 | BLOCKED (robots) | `:9665` '₹30,500'; comment `:9662-9664` "founder-confirmed" | UNCLEAR |
| 3 | Duration | Not read | same | 2026-12-03 | BLOCKED (robots) | `:9666` '2 Years' | UNCLEAR |
| 4 | Eligibility | Not read | same | 2026-12-03 | BLOCKED (robots) | top-level `:9626` '50% in graduation'; MA block none | UNCLEAR |
| 5 | MA subjects on our site | DEB 2026-27 online MA rows exist only for Sociology, Political Science, Education, Economics | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | `:9661` ['English','Political Science','Sociology','Psychology','Economics','History','Public Administration'] | FIX (drop English, Psychology, History, Public Administration; add Education) |
| 6 | UGC-DEB, Sociology | Row 11493: 2026-27, July, Online(OL), Deen Dayal Upadhyay Gorakhpur University, MASTER OF ARTS (SOCIOLOGY) | same | 2026-12-03 | FOUND | listed | MATCH |
| 7 | UGC-DEB, Political Science | Row 11494, 2026-27, July, Online(OL) | same | 2026-12-03 | FOUND | listed | MATCH |
| 8 | UGC-DEB, Education | Row 11495, 2026-27, July, Online(OL) | same | 2026-12-03 | FOUND | not listed | FIX (add) |
| 9 | UGC-DEB, Economics | Row 11496, 2026-27, July, Online(OL) | same | 2026-12-03 | FOUND | listed | MATCH |
| 10 | Course lists, learning, exam mode, support | Not read | https://ddugu.ac.in/ | 2026-12-03 | BLOCKED (robots) | `:9669` topCompanies generic; `:9670` 'Research or media project' | FIX (decision: drop internshipType, no source) |
| 11 | NAAC | DEEN DAYAL UPADHYAYA GORAKHPUR UNIVERSITY: A++, cycle 2, CGPA 3.78, declared 17-01-2023 | naac.gov.in xlsx as on 14-08-2025 (via 2026-11-28 sheet) | 2026-11-28 | FOUND | `:9617` 'A++' | MATCH |

**Counts:** MATCH 4 · FIX 3 · UNCLEAR 3 · n/a 1

## Notes
- The 7-subject list at `:9661` is the same list Guru Jambheshwar carries at `:9758`, where it sits with the suspected placeholder fee '₹39K – ₹97K'. DDU's fee was replaced on 2026-08-23. Its subject list is still the template. The DEB register supports 3 of the 7 and adds Education.
- DDU has no 2025-26 online MA row in the register. Its first online MA rows are 2026-27 (July).
- `:9671` careerOutcome mentions "civil services, research and education careers". This is generic and has no source.

## Decisions
- Subjects: follow the DEB register. English, Psychology, History and Public Administration are `debOnline: false`, so drop them and add Education. No portal check was possible.
- Fee, duration and eligibility: the official site cannot be read by an agent. Each is recorded UNCLEAR and has one line in audits/QUESTIONS-FOR-RISHI.md (MA-C1-Q1 to Q3).

## Lead decisions (3 Dec 2026, Rishi's 2 Dec rule: no questions, decide and log)
- MA-C1-Q1 to Q3 were withdrawn from QUESTIONS-FOR-RISHI.md the same day.
- Fee Rs 30,500: Rishi's own founder-confirmed figure (23 Aug); no official page is readable (robots.txt bars our agent), so it stays as is, unchanged and not re-labelled.
- Duration and eligibility: no readable official source. The MA guide prints neither. MA page rules already replace the record-wide "50% in graduation" (the MBA rule) with the neutral graduation line on MA pages, so nothing unsourced renders.
- No guide file is written for DDU until an official page is readable; subjects are taken from the DEB register only (Sociology, Political Science, Education, Economics online in 2026-27).
