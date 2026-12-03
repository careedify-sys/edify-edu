# Verify: sri-siddhartha-academy-online (Sri Siddhartha Academy of Higher Education, Tumakuru), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m05) · Not a major university.
**Site record:** `lib/data.ts:11657-11697` (naac `:11665`, examMode `:11669`, feeMin/feeMax `:11672-11673`, eligibility `:11675`, description `:11678`, MCA block `:11683-11694`, MCA eligibility `:11685`); profile `data/university-profiles/sri-siddhartha-academy-online.json:78`; hub content `lib/data/page-content/sri-siddhartha-academy-online-mca.json`.
**Official sources read today:** https://www.ssaheonline.com/mca.html (plain GET, robots obeyed). ssaheonline.com is the onlinePortal in the profile; officialSite https://ssahe.edu.in.
**Regulators:** UGC-DEB register https://deb.ugc.ac.in/Home/HEI_Prog_List (copy fetched 2026-12-03): **no row for this university in any year or mode** (searched "Siddhartha", "SSAHE", "Academy of Higher", "Tumakuru/Tumkur"). The UGC August 2026 recognition list (audits/ugc-deb-2026-08/main.raw.txt, row 38) lists it as a Karnataka deemed university with one programme, MCA. NAAC not checked.
**Headline:** The university prints a Rs 60,000 total. Our hub says no fee is published. The current register has no row for this university at all.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | Online MCA page on the SSAHE online portal | https://www.ssaheonline.com/mca.html | 2026-12-03 | FOUND | profile pageUrl same; no officialUrl in data.ts | MATCH |
| 2 | Fee | Year 1 ₹30,000; Year 2 ₹30,000 "Total (per Year)"; "Total Fee ₹ 60,000" | same | 2026-12-03 | FOUND | `:11687` 'Not published'; `:11672-11673` 0; JSON redFlags and fee FAQ "not published" | MISSING ON OUR SITE (decision below) |
| 3 | Duration | Two years, 4 semesters (course structure Sem 1-4); maximum not stated | same | 2026-12-03 | FOUND | `:11688` '2 Years' | MATCH |
| 4 | Eligibility | BCA / BE CSE or equivalent, OR B.Sc./B.Com/B.A. with Mathematics at 10+2 or graduation (bridge courses as per norms); minimum 50% aggregate; 45% for SC, ST and Category I | same | 2026-12-03 | FOUND | `:11675` and `:11685` 'Bachelor degree with mathematics at 10+2 or graduation level, as required for MCA admission'; profile `:78` matches official | DIFFERS (50%/45% floor and BCA/BE route missing) |
| 5 | Specialisations | None; Professional Electives I-IV with options (see JSON) | same | 2026-12-03 | FOUND | `:11686` 'General' | MATCH |
| 6 | Curriculum | Sem 1-4 course codes 25MCA11-25MCA44 with credits (see JSON) | same | 2026-12-03 | FOUND | profile curriculum summary | MISSING ON OUR SITE as a full list |
| 7 | Project / internship | Sem 4: Industry Internship 2 credits; Project Work 15 credits; Sem 3 Technical Seminar | same | 2026-12-03 | FOUND | `:11692` internshipType 'Not published' | MISSING ON OUR SITE |
| 8 | Learning method | "100% online learning, complete flexibility" | same | 2026-12-03 | FOUND | none | MISSING ON OUR SITE |
| 9 | Exam mode | Not stated | same | 2026-12-03 | NOT FOUND | `:11669` 'Online' | NOT PUBLISHED (decision: drop the line on MCA pages) |
| 10 | Career support | Roles listed only (Software Developer, DBA, System Analyst, IT Project Manager, Data Scientist, Cloud Solutions Architect) | same | 2026-12-03 | FOUND | topCompanies [] | MATCH |
| 11 | UGC-DEB 2026-27 | No row in the register in any year or mode. UGC August 2026 list row 38 names SSAHE with "MASTER OF COMPUTER APPLICATIONS" | https://deb.ugc.ac.in/Home/HEI_Prog_List ; audits/ugc-deb-2026-08/main.raw.txt | 2026-12-03 | NOT FOUND (register) | `:11667` approvals 'UGC DEB'; `:11678` description and JSON tldr/ugcDeb "listed in the UGC Distance Education Bureau recognition list of August 2026" | DIFFERS from the register (the August 2026 list sentence itself is true) |
| 12 | NAAC | Page claims NAAC A+; not checked on naac.gov.in | n/a | 2026-12-03 | NOT FOUND | `:11665` '' | not checked |

**Counts:** MATCH 4 · DIFFERS 2 · MISSING ON OUR SITE 5 · NOT PUBLISHED 1 · UNCLEAR 0 (plus 1 not checked)

## Notes
- ₹60,000 is printed by the university as "Total Fee". Copied, not summed.
- Elective tables print duplicate codes (25MCA252 and 25MCA262 appear twice). Recorded as printed.
- Coordinator re-check (2026-12-03): the full deb.csv was searched by name fragments (sidd, SSAHE, tumak, tumk, agalakote) and every Karnataka "COMPUTER APPLICATION" row was listed. No row matches SSAHE; the only "sidd" hits are University of Madras "Saiva Siddhantha" rows.
- The register copy has 14,036 data rows and lists every other university in this chunk, so the absence is not a parsing gap.

## Decisions (no questions for Rishi)
- DEB status (non-major): the register is the authority (R6 analogue) and shows no Online(OL) MCA row for 2026-27. Gate the MCA hub and spec pages as mode-unverified: add `sri-siddhartha-academy-online|MCA` to lib/data/mode-unverified-programmes.json with a status line saying the UGC-DEB register lists no online MCA for this university for 2026-27, although the UGC August 2026 recognition list names it. Since MCA is its only programme, also stop printing "UGC DEB" as an approval on its pages. Re-check at the next register fetch; un-gate only with a sheet showing an Online(OL) row.
- Fee (small university): ₹60,000 total is official. Record it in data (MCA.fees '₹60,000', programFees.mca 60000) so it prints on the gated page with the status note; fix JSON red flag and fee FAQ (R10).
- Eligibility: replace `:11675` and `:11685` with the printed rule (50%, 45% for SC/ST/Category I).
- Exam mode: drop "Online" on MCA pages.
- Guide ready: yes, but it renders on a noindexed, gated hub until the register lists the programme.
- No rows added to audits/QUESTIONS-FOR-RISHI.md.
