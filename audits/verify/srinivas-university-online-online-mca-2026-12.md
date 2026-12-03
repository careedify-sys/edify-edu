# Verify: srinivas-university-online (Srinivas University, Mangaluru), online MCA

**Scope:** online MCA only · **Checked:** 2026-12-03 · **Checker:** fact-checker (MCA chunk m05) · Not a major university.
**Site record:** `lib/data.ts:11343-11420` (no officialUrl; naac `:11351`, examMode `:11355`, feeMin/feeMax `:11358-11359`, eligibility `:11361`, MCA block `:11379-11388`); no profile JSON; hub content `lib/data/page-content/srinivas-university-online-mca.json`.
**Official sources:** https://srinivasuniversity.edu.in/robots.txt re-checked today: "User-agent: ClaudeBot / Disallow: /" (also anthropic-ai, Claude-Web). **BLOCKED (robots); no page fetched.** The 2026-11-28 MBA sheet found no separate online domain.
**Regulators:** UGC-DEB register https://deb.ugc.ac.in/Home/HEI_Prog_List (copy fetched 2026-12-03). NAAC not checked.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official MCA page | robots.txt disallows ClaudeBot on the whole domain | https://srinivasuniversity.edu.in/robots.txt | 2026-12-03 | BLOCKED | no officialUrl | MATCH (nothing claimed) |
| 2 | Fee | Not read | same | 2026-12-03 | BLOCKED | `:11381` 'Not published' | MATCH (nothing printed) |
| 3 | Duration | Not read; the register row gives no duration for the MCA (it does for the 4-year BCA) | same; register | 2026-12-03 | BLOCKED | `:11382` '2 Years'; JSON FAQ "2 Years." | NOT PUBLISHED by an official source we can read (decision below) |
| 4 | Eligibility | Not read | same | 2026-12-03 | BLOCKED | `:11361` 'Graduation in any discipline for PG programmes, 10+2 for UG programmes' (fallback) | NOT PUBLISHED (decision: suppress on MCA pages) |
| 5 | Specialisations | Register: "Master of Computer Applications" (no named specialisation) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | `:11380` 'General'; JSON "no named specialisation" | MATCH (register only) |
| 6 | Curriculum, learning, career support | Not read | robots | 2026-12-03 | BLOCKED | none | NOT PUBLISHED |
| 7 | Exam mode | Not read | robots | 2026-12-03 | BLOCKED | `:11355` 'Online' | NOT PUBLISHED (decision: drop the line on MCA pages) |
| 8 | UGC-DEB 2026-27 | Row 13468: 2026-27, July, Online(OL), Srinivas University, Master of Computer Applications. No earlier MCA row | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-03 | FOUND | JSON ugcDeb "addendum of August 2026 ... 2026-27" | MATCH |
| 9 | NAAC | Not checked | n/a | 2026-12-03 | NOT FOUND | `:11351` '' | not checked |

**Counts:** MATCH 4 · DIFFERS 0 · MISSING ON OUR SITE 0 · NOT PUBLISHED 4 · BLOCKED rows 1 · UNCLEAR 0 (plus 1 not checked)

## Notes
- robots.txt is honoured as a block. No bypass, no other user agent.

## Decisions (no questions for Rishi)
- R9: no guide for Srinivas MCA. Entitlement is confirmed by the register, so no mode gate.
- Eligibility and exam mode: unsourced; suppress on MCA pages (no fallback text, no "Online").
- Duration "2 Years": no readable official source states it. Drop the duration line from the MCA hub content JSON FAQ and hide `MCA.duration` on MCA pages through the existing unpublished-field path; if that needs a gate change, leave it and log it.
- Fee: stays "Not published".
- No rows added to audits/QUESTIONS-FOR-RISHI.md.
