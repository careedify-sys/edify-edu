# MCA fact-check chunk m03 (checked 2026-12-03)

Sheets: `audits/verify/{id}-online-mca-2026-12.md`; machine-readable: `audits/verify/mca/{id}.json`. UGC-DEB register copy of 2026-12-03 (https://deb.ugc.ac.in/Home/HEI_Prog_List). NAAC not checked. No UNCLEAR rows, so nothing was added to audits/QUESTIONS-FOR-RISHI.md.

| University | Official MCA page | DEB 2026-27 OL | Fee | Eligibility | Spec changes | Guide-ready |
|---|---|---|---|---|---|---|
| maharishi-markandeshwar-university-online | yes | yes (12367) | MATCH | FIX (MBA rule) | none | yes |
| manav-rachna-online (MAJOR) | yes | yes (12370) | DIFFERS (MAJOR, note) | FIX (no maths rule) | none (keep 5) | yes, no semester lists |
| mangalayatan-university-online | yes | yes (11343) | MATCH | FIX (BCA or equivalent) | none | yes |
| manipal-academy-higher-education-online (MAJOR) | yes | yes (12124) | MATCH (MAJOR) | FIX (add CS/maths rule) | -Data Science (301); +Cloud, +Full Stack (existing URLs) | yes |
| manipal-university-jaipur-online (MAJOR) | yes | yes (11945) | MATCH (MAJOR) | FIX (MBA rule) | none | yes |
| marwadi-university-online | yes | yes (11477) | MATCH | MATCH (+45% reserved) | 301 manifest-only software-engineering, web-and-mobile | yes |
| mats-university-online | BLOCKED (robots) | yes (10829) | MATCH (none claimed) | FIX (drop) | none | no |
| mody-university-online | BLOCKED (bot check, robots) | yes (11315) | MATCH (none claimed) | FIX (drop) | none (unverifiable) | no |
| noida-international-university-online | yes | yes (11569) | MATCH | MATCH | rename Data Science → AI & Data Science (slug kept) | yes |
| parul-university-online (MAJOR) | yes | yes (11464) | DIFFERS (MAJOR, note) | MATCH (maths conflict not printed; +45%) | none | yes |
| sastra-university-online | BLOCKED (portal down) | yes (11264) | n/a (no MCA on site) | n/a | none (no MCA live) | no |
| savitribai-phule-pune-university-online | yes (thin) | yes (6355) | FIX (conflict: suppress ₹1.6L) | FIX (drop) | none | no |

## Proposed site fixes
### Fee fixes (small universities only)
- maharishi-markandeshwar-university-online: add `feePlans.mca` (Total fee 1,00,000; per semester 25,000; extra: one-time registration 500), source online.mmumullana.org MCA page, read 2026-12-03. `pd.fees` "₹1.0L" already matches.
- savitribai-phule-pune-university-online: suppress MCA `pd.fees` "₹1.6L" (`lib/data.ts:6640`) through the existing suppression path. Portal ₹39,720/semester conflicts with fee order PGS/2835 (Rs 40,100 Sem-I, Rs 39,100 Part-II): print no fee (R8).
- mangalayatan (₹67,000 all-inclusive), marwadi (₹89,000 one-time incl. exam fees), noida-international (₹1,18,000 total): MATCH, label as the university's own total. mats, mody: stay "Not published".
### Spec removals and renames
- manipal-academy-higher-education-online: remove "Data Science" (not offered); 301 `/universities/manipal-academy-higher-education-online/mca/data-science` to the MCA hub via the edge/redirects.json mechanism. Add "Cloud Computing" and "Full Stack Development" to `programDetails.MCA.specs` (URLs already in valid-urls via the manifest; no new URL). Keep "General" (standing rule).
- noida-international-university-online: display "Data Science" as "AI & Data Science", slug kept (`{ slug: 'data-science', name: 'AI & Data Science' }`).
- marwadi-university-online: manifest-only specs `software-engineering`, `web-and-mobile` are not offered; 301 both to the MCA hub (currently noindexed at spec-noindex-urls.json:462-463).
- No spec changes: MMU, Manav Rachna (keep all five; Cloud & IoT has a live official page), Mangalayatan, MUJ, Parul, MATS and Mody (blocked: keep), SPPU.
### Eligibility fixes (MCA pages must not fall back to the MBA rule)
- maharishi-markandeshwar: BCA/B.Sc. CS-IT/B.E.-B.Tech CSE-IT or equivalent, or any graduation preferably with maths at 10+2 or graduation; no-maths candidates take bridge courses. No %.
- manav-rachna: BCA/CSE or equivalent, or B.Sc./B.Com./B.A. with maths at 10+2 or graduation plus bridge courses. No %.
- mangalayatan: 10+2 and a BCA or equivalent graduation degree.
- manipal-academy-higher-education: CS/CA/IT bachelor's, or another discipline with maths at 10+2 or bachelor's plus bridge courses; 50% aggregate; work experience or SOP video.
- manipal-university-jaipur: CA/CS/IT bachelor's, 50% (45% reserved); other streams with a compulsory computer/IT bridge course; no maths means a maths bridge course.
- marwadi: matches; add "45% for reserved categories". parul: print 50% (45% reserved) only; the maths condition conflicts between two official statements and is not printed (profile :244 wording to drop the maths part).
- savitribai-phule-pune, mats, mody: not published or blocked; drop the top-level 50% rule from MCA pages.
### Exam mode
- Sourced "Online", keep: MMU, Manav Rachna, Mangalayatan (university brochure), MAHE, MUJ, Marwadi (portal home), NIU, Parul (FAQ).
- Drop on MCA pages (neutral line): savitribai-phule-pune, mats, mody.
### Gating (mode-unverified)
- None. Re-checked against the full deb.csv by name fragment (not only the filtered MCA file). Every university in m03 has a 2026-27 Online(OL) MCA row. Manav Rachna's row is spelled "ManavRachna" (12370). SASTRA has row 11264 but no MCA on our site.
### Hub content JSON corrections
- lib/data/page-content/mody-university-online-mca.json: replace the all-caps "MODY UNIVERSITY OF SCIENCE AND TECHNOLOGY" with "Mody University of Science and Technology" (style). Spec sentences stay (blocked, hedged).
- lib/data/page-content/mats-university-online-mca.json and mody: the "four semesters" duration line has no readable source; keep only what the writer can source, otherwise reword to "a postgraduate MCA". Eligibility FAQ is hedged; keep. Never add JSON for a hub that has none.
### All MCA blocks
- Hide R5 template lines (roles, topCompanies, "Industry project and virtual internship", "recognised for corporate hiring") on every MCA page in this chunk; guides state each university's printed project/internship facts instead.
### SASTRA
- No MCA is live: programs ["MBA"], hub /mca 301s to the university page (next.config.js:149, 308 live today), the three manifest spec URLs 404. Portal online.sastra.edu unreachable. No change, no guide (content freeze; no readable fact).
### Major-university notes for FIX-LOG (fees: no change)
- manav-rachna-online MCA: portal lump sum ₹1,20,000 (also ₹35,000/semester, ₹65,000/year); we show ₹1.1L.
- parul-university-online MCA: portal lump sum printed as 80,000 (table) and 90,000 (tile); annual 1,00,000; semester plan 1,20,000; we show ₹1,20,000 (equals the semester-plan figure, not the lump sum).
- manipal-academy-higher-education-online MCA: ₹2,20,000 (₹2,09,000 with 5% discount): matches.
- manipal-university-jaipur-online MCA: ₹1,64,000 / ₹1,47,600 after 10%: matches.
- SPPU NAAC: portal prints "A+", our record "A++" (`lib/data.ts:6602`): cross-check in Supabase (outside this MCA check).
