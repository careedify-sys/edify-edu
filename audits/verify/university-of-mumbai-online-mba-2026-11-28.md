# Verify: university-of-mumbai-online (University of Mumbai, CDOE), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep, 17-university batch)
**Site record:** `lib/data.ts:7956-7995`. `programs` (`:7978`) includes 'MBA'. · **Live page (not fetched today):** https://edifyedu.in/universities/university-of-mumbai-online/mba
**Scope:** per the brief, Mumbai was already scraped (`audits/verify/conflicts-scrape-2026-11-28.md` row 13). This sheet records that finding plus today's DEB re-check, and stops.
**Headline finding:** University of Mumbai has **no online MBA** and no MBA in any mode. Its MBA-equivalent is the MMS, offered in ODL.

| # | Fact | Site now (file:line) | Official source says | Source URL | Checked | Status | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Online MBA exists (portal) | `:7978` programs include 'MBA'; uni-level feeMin 90000 / feeMax 200000 (`:7969-7970`) | CDOE "Programmes offered by CDOE 2026-27": the "Online Programme" section lists only "M.A, (Sociology)" and "PGDSM". MMS ("Equivalent to MBA") is under "Professional Programme" (ODL) | https://cdoe.uom.edu.in/sub.php?name=ADMISSION%202026-2027 (per conflicts sheet row 13, read 2026-11-28) | 2026-11-28 | NOT FOUND (no online MBA) | DIFFERS |
| 2 | Online MBA exists (DEB) | approvals 'UGC DEB' (`:7965`) | 2026-27 register: University of Mumbai's only Online(OL) row is "MASTER OF ARTS (SOCIOLOGY)". "MASTER OF MANAGEMENT STUDIES" appears under ODL. No row named Master of Business Administration in any mode | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | NOT FOUND | DIFFERS |
| 3 | NAAC | `:7963` 'A++' | UNIVERSITY OF MUMBAI, U-0318, cycle 3, CGPA 3.65, A++, declared 31-08-2021 | naac.gov.in xlsx as on 14-08-2025, Universities Sl 216 | 2026-11-28 | FOUND | MATCH |
| 4 | NIRF | `:7962` nirf 54; approvals 'NIRF #54 (University)' | nirfindia.org returned HTTP 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | UNCLEAR (conflicts sheet also notes a blog shows #61) |

**Counts:** FOUND 1 · NOT FOUND 2 · BLOCKED 1. Compare: MATCH 1 · DIFFERS 2 · UNCLEAR 1.

## Questions

1. University of Mumbai has no online MBA (portal and DEB agree), but the record lists 'MBA'. Should 'MBA' be removed from `programs` and the /mba hub redirected or noindexed? (https://edifyedu.in/universities/university-of-mumbai-online/mba)
