# Verify: chhatrapati-shahu-ji-maharaj-university-online (Chhatrapati Shahu Ji Maharaj University, Kanpur (CDOE / D-CODE)), online BCA

**Scope:** online BCA only · **Checked:** 2026-12-02 · **Checker:** fact-checker (BCA chunk b04)
**Site record:** `lib/data.ts:9413-9515` (officialUrl `:9436`, examMode `:9425`, eligibility `:9440`, BCA block `:9468-9477`); profile `data/university-profiles/chhatrapati-shahu-ji-maharaj-university-online.json:186`.
**Page affected:** https://edifyedu.in/universities/chhatrapati-shahu-ji-maharaj-university-online/bca (live page not fetched; site values are read from the files named).
**Official sources read:** CDOE home https://csjmu.ac.in/decode/; Programme Project Report (OL) https://csjmu.ac.in/dcode/letter/pprol/PPR%20BCA%20OL.pdf; CDOE prospectus (Aug 2025) https://csjmu.ac.in/wp-content/uploads/docs/2025/08/Pospectus-CDOE.pdf; "Programme under Online Mode" list https://csjmu.ac.in/dcode/letter/Programme%20offered%20under%20OL.pdf (scanned, read as image). robots.txt allows all.
**Regulators:** UGC-DEB register deb.ugc.ac.in/Home/HEI_Prog_List (copy fetched 2026-12-02). NAAC not re-checked (site sources it from Supabase). NIRF not needed.

**Headline:** Online BCA confirmed (3 years, English). Our fee range, the 6 specialisations, the eligibility and the exam mode all differ from what CSJMU prints.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Online BCA offered | OL list Ref CSJMU/R.Comp/560/2024 (28.05.24): BCA under Online Mode, 3 Year, English | https://csjmu.ac.in/dcode/letter/Programme%20offered%20under%20OL.pdf | 2026-12-02 | FOUND | `:9446` programs includes BCA | MATCH |
| 2 | Fee | Prospectus BCA block: "Programme Fee : Rs. 17,000/- Per Year". No total printed. PPR: fee "as per the CSJM University norms" | https://csjmu.ac.in/wp-content/uploads/docs/2025/08/Pospectus-CDOE.pdf | 2026-12-02 | FOUND | `:9470` fees '₹30K – ₹72K' | FIX (our range has no source; show Rs 17,000 per year as printed, no total) |
| 3 | Fee applies to online mode? | The prospectus BCA course table carries ODL course codes (BCA-1001ODL) and lists BCA under both Online and ODL; fee is not split by mode | https://csjmu.ac.in/wp-content/uploads/docs/2025/08/Pospectus-CDOE.pdf | 2026-12-02 | FOUND | `:9470` | UNCLEAR |
| 4 | Duration | "03 years; divided into 06 semesters" (PPR); prospectus "03 Years [06 Semesters]" | https://csjmu.ac.in/dcode/letter/pprol/PPR%20BCA%20OL.pdf | 2026-12-02 | FOUND | `:9471` '3 Years' | MATCH |
| 5 | Eligibility | "Passed 10+2 with Mathematics from recognized board" (PPR); same in prospectus. No % floor | https://csjmu.ac.in/dcode/letter/pprol/PPR%20BCA%20OL.pdf | 2026-12-02 | FOUND | `:9440` '50% in graduation' (record level) | FIX (UG entry: 10+2 with Mathematics) |
| 6 | Specialisations | None. One fixed BCA course list; no tracks or electives printed | https://csjmu.ac.in/dcode/letter/pprol/PPR%20BCA%20OL.pdf | 2026-12-02 | FOUND | `:9469` Data Science, Web Development, Cloud Computing, Cybersecurity, AI & ML, Mobile Development | FIX (template list; general BCA only) |
| 7 | Structure | 6 semesters; credits per course printed; Minor Project (2 cr) and Viva-Voce on four-week summer training (1 cr) in Sem 5; Major Project (5 cr) and Seminar (1 cr) in Sem 6 | https://csjmu.ac.in/dcode/letter/pprol/PPR%20BCA%20OL.pdf | 2026-12-02 | FOUND | `:9475` internshipType 'Project-based' | MATCH (project-based) |
| 8 | Curriculum | Semester-wise paper titles Sem 1-6 printed (see JSON) | https://csjmu.ac.in/dcode/letter/pprol/PPR%20BCA%20OL.pdf | 2026-12-02 | FOUND | Not shown | FIX (missing on our site) |
| 9 | Learning method | Self-learning material in print, supplemented by audio-visual material; 1 course mentor per batch of 50 | https://csjmu.ac.in/dcode/letter/pprol/PPR%20BCA%20OL.pdf | 2026-12-02 | FOUND | Not shown | FIX (missing on our site) |
| 10 | Exam mode | CIA through projects and assignments, plus "end semester evaluation through offline examination" | https://csjmu.ac.in/dcode/letter/pprol/PPR%20BCA%20OL.pdf | 2026-12-02 | FOUND | `:9425` examMode 'Online' | FIX (offline end-semester exam) |
| 11 | Admission requirement | Applicants create a DEB ID / ABC (APAAR) ID during Samarth registration | https://csjmu.ac.in/wp-content/uploads/docs/2025/08/Pospectus-CDOE.pdf | 2026-12-02 | FOUND | Not shown | FIX (missing on our site) |
| 12 | UGC-DEB | 2026-27 July Online(OL) row 4948 and ODL row 12168; 2025-26 OL 368, ODL 1236. "BACHELOR OF COMPUTER APPLICATIONS" | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | FOUND | `:9424` approvals 'UGC DEB' | MATCH |

**Counts:** MATCH 4 · FIX 7 · UNCLEAR 1

Verdicts: MATCH = site agrees with the official source; FIX = site is wrong or missing something the source prints; UNCLEAR = no official answer reachable, listed in audits/QUESTIONS-FOR-RISHI.md.

## Notes
- The PPR (26 MB) was downloaded and converted with pdftotext; the Sem 1 table is mis-aligned in extraction, so Sem 1 titles are listed in printed order without per-course credits.
- Prospectus fees for other programmes are also per year; nothing in it is a programme total. Do not multiply Rs 17,000 by 3.
- Our profile JSON already records eligibility 10+2 with Mathematics and offline end-semester exams, so lib/data.ts and the profile disagree.

## Questions
- Q-BCA04-1: CSJMU BCA fee: the CDOE prospectus prints "Programme Fee : Rs. 17,000/- Per Year" beside ODL course codes and lists BCA in both modes; does Rs 17,000 a year apply to the online BCA? https://csjmu.ac.in/wp-content/uploads/docs/2025/08/Pospectus-CDOE.pdf

## Resolution (2 Dec)

Method: robots-obeying Playwright render or plain GET (csjmu.ac.in and the Samarth portal both allow).

| # | Fact | Resolved value (as printed; quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| R1 | Does Rs 17,000 a year apply to the online BCA? | No official source ties it to online mode. The CDOE home page links the prospectus as "Prospectus (ODL)", and its BCA block carries ODL course codes. The Admission Fee Procedure PDF is a portal how-to with no fee table. The July 2026 Admission Portal Guide gives no BCA fee. No online-specific fee page or notice exists on csjmu.ac.in | https://csjmu.ac.in/decode/ ; https://csjmu.ac.in/wp-content/uploads/docs/2025/08/Pospectus-CDOE.pdf ; https://csjmu.ac.in/dcode/letter/admission-fee-produre.pdf ; https://csjmu.ac.in/wp-content/uploads/docs/2026/07/Admission-Portal-guide-for-July2026-cycle.pdf | 2026-12-02 | NOT PUBLISHED (decision: drop the line; do not apply Rs 17,000 to the online BCA) | `lib/data.ts:9470` '₹30K – ₹72K' | FIX (drop) |
| R2 | 2026-27 online admission | The official CDOE Admission 2026-27 portal lists 13 programmes, all marked "(ODL)". It lists "Bachelor of Computer Applications(BCA) (ODL)" with eligibility "10+2 with Mathematics from a recognized board" and a window of 01-Jul-2026 to 13-Oct-2026 (Closed). No online-mode BCA is listed | https://csjmucdoeadm.samarth.edu.in/index.php/site/programme | 2026-12-02 | FOUND | `:9446` programs includes BCA (online record) | n/a (finding: no online BCA intake shown for 2026-27, although DEB row 4948 grants one) |

The Questions above (Q-BCA04-1) are closed by this resolution (Rishi rule, 2 Dec: no rows in QUESTIONS-FOR-RISHI.md).
