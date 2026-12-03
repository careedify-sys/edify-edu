# Verify: sri-venkateswara-university-online (Sri Venkateswara University, Tirupati), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m05) · Not a major university.
**Site record:** `lib/data.ts:10859-10930` (officialUrl `:10863`, naac `:10871`, examMode `:10875`, feeMin/feeMax `:10878-10879`, eligibility `:10881`, MCA block `:10899-10908`); profile `data/university-profiles/sri-venkateswara-university-online.json:135`; hub content `lib/data/page-content/sri-venkateswara-university-online-mca.json`.
**Official sources read today:** https://www.svuonline.in/online-mca ; https://www.svuonline.in/online-mca/fees ; https://www.svuonline.in/online-mca/eligibility (plain GET, robots allow). svuonline.in is linked from svuniversity.edu.in (per the 2026-11-28 MBA sheet).
**Regulators:** UGC-DEB register https://deb.ugc.ac.in/Home/HEI_Prog_List (copy fetched 2026-12-03). NAAC not checked.
**Headline:** SVU prints a Rs 74,000 total for Indian students, exam fees included. Our hub and content JSON say no fee is published, which is false. Our eligibility is "Graduation in any discipline", which misses the maths rule.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | "Online MCA Master of Computer Applications" | https://www.svuonline.in/online-mca | 2026-12-03 | FOUND | `:10863`; profile pageUrl same | MATCH |
| 2 | Fee | Indian students: Semester ₹18,500; Annual ₹37,000; Total ₹74,000; "total Fee is including the exam fees" | https://www.svuonline.in/online-mca | 2026-12-03 | FOUND | `:10901` 'Not published'; `:10878-10879` 0; JSON redFlags and fee FAQ "not published" | MISSING ON OUR SITE (FIX: print ₹74,000 total as printed) |
| 3 | Other fees | Admission processing fee ₹1,000 (Indian), ₹1,500 (international), charged separately; international total ₹96,400 (₹24,100 a semester) | https://www.svuonline.in/online-mca/fees | 2026-12-03 | FOUND | Not shown | MISSING ON OUR SITE |
| 4 | Duration | "2 Years", 4 semesters; maximum not stated | https://www.svuonline.in/online-mca | 2026-12-03 | FOUND | `:10902` '2 Years' | MATCH |
| 5 | Eligibility | BCA, CSE or any 3-year bachelor's with 10+2 Mathematics; plus Computer Science or Mathematics "in all semesters" of the degree. No % printed | https://www.svuonline.in/online-mca ; /online-mca/eligibility | 2026-12-03 | FOUND | `:10881` 'Graduation in any discipline' (fallback); profile `:135` partial ("truncated") | DIFFERS (MBA-style rule, no maths) |
| 6 | Specialisations | "No specific area of specialization"; generic and open electives (AI, data science, cloud, cyber security named as elective areas) | https://www.svuonline.in/online-mca | 2026-12-03 | FOUND | `:10900` 'General'; JSON "no named specialisation" | MATCH |
| 7 | Curriculum | Sem 1-4 subject lists (see JSON); Sem 4 generic electives and Major Project Work | https://www.svuonline.in/online-mca | 2026-12-03 | FOUND | profile curriculum [] | MISSING ON OUR SITE |
| 8 | Credits | "Total credits 96" | https://www.svuonline.in/online-mca/eligibility | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 9 | Project | Sem 3 Minor Project Work and Technical Seminar; Sem 4 Major Project Work | https://www.svuonline.in/online-mca | 2026-12-03 | FOUND | `:10906` 'Not published' | MISSING ON OUR SITE |
| 10 | Learning method | Box "Mode: Live & Recorded"; interactive LMS; lab work every semester. The same page also says no source proves recorded lectures are used | https://www.svuonline.in/online-mca | 2026-12-03 | FOUND | none | Conflict (decision R8: print LMS delivery and labs only, not live vs recorded) |
| 11 | Exam mode | Internal tests and end-semester examinations "as per the regulations"; mode not stated | https://www.svuonline.in/online-mca | 2026-12-03 | NOT FOUND | `:10875` 'Online' | NOT PUBLISHED (decision: drop the line on MCA pages) |
| 12 | Career support | Roles listed; salary figures from PayScale printed | https://www.svuonline.in/online-mca | 2026-12-03 | FOUND | topCompanies [] | MATCH (salaries not recorded) |
| 13 | UGC-DEB 2026-27 | Row 12025: 2026-27, July, Online(OL), Sri Venkateswara University, MCA. No earlier MCA row | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | JSON ugcDeb Aug 2026 list | MATCH |
| 14 | NAAC | Page says A+; not checked on naac.gov.in | n/a | 2026-12-03 | NOT FOUND | `:10871` 'A+' | not checked |

**Counts:** MATCH 6 · DIFFERS 1 · MISSING ON OUR SITE 5 · NOT PUBLISHED 1 · conflict decided 1 · UNCLEAR 0 (plus 1 not checked)

## Notes
- The fee table is printed on the programme page and repeated on the fees page. ₹74,000 is SVU's own total.
- The page's "Key Highlights" table words eligibility more loosely ("Mathematics at 10+2 or graduation level"). The eligibility box and the eligibility page agree on the stricter text, so the stricter text is recorded.
- The page cites PayScale salaries. Not recorded.

## Decisions (no questions for Rishi)
- Fee (small university): print ₹74,000 total as printed (R2), noting the exam fee is included and the ₹1,000 processing fee is extra. Fix JSON red flag and fee FAQ (R10).
- Eligibility: add programDetails.MCA.eligibility with the eligibility-box text.
- Exam mode: drop "Online" on MCA pages. Live vs recorded: conflicting on the same page, not printed.
- Guide ready: yes.
- No rows added to audits/QUESTIONS-FOR-RISHI.md.
