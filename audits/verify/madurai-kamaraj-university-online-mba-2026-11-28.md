# Verify: madurai-kamaraj-university-online (Madurai Kamaraj University), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep, 17-university batch)
**Site record:** `lib/data.ts:7876-7955`. `programs` (`:7898`) includes 'MBA', but `programDetails` has **no MBA block** (blocks exist for BA, B.Com, BBA, MA, M.Com and others). · **Live pages (not fetched today):** https://edifyedu.in/universities/madurai-kamaraj-university-online/mba
**Official sources:** mkuniversity.ac.in failed the TLS handshake again today (`UNEXPECTED_EOF_WHILE_READING` on https://mkuniversity.ac.in/dde/pg_fee_2026.php). Portal facts below come from yesterday's read in `audits/verify/fees-mku-mumbai-mysore-yenepoya-amitymca-2026-11-27.md` row 1 and are marked as such.
**Headline finding:** MKU offers **no online MBA**. Its MBA is distance (ODL) only, on both the portal and the UGC-DEB register.
**Regulators:** UGC-DEB register (fetched today); NAAC xlsx as on 14-08-2025; nirfindia.org HTTP 403.

| # | Fact | Site now (file:line) | Official source says | Source URL | Checked | Status | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Online MBA exists | `:7898` programs include 'MBA'; `:7886` examMode 'Online' | UGC-DEB 2026-27: MKU's MBA appears only as row 12006, Open and Distance Learning (ODL). MKU's 2026-27 Online(OL) business row is BBA only (row 4962). 2025-26: MBA ODL only (row 543) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | NOT FOUND (online) | DIFFERS (site lists an online MBA that does not exist) |
| 2 | Fee (ODL MBA, for reference) | No MBA fee in the record; uni-level feeMin 75000 / feeMax 180000 (`:7889-7890`) | Read 2026-11-27: distance MBA "25200 \| 200 \| 25400", columns "Fee (Per year - From 26AY Onwards) Rs." / "Postal Charge (Per year)" / "Total (per year) Rs." Several MBA specialisations marked "(Not offered in this session)" | https://mkuniversity.ac.in/dde/pg_fee_2026.php (read 2026-11-27; TLS failure 2026-11-28) | 2026-11-28 | BLOCKED today (FOUND 2026-11-27) | n/a (ODL; no online fee exists) |
| 3 | Duration, eligibility, exam mode, specialisations | No MBA block | No online MBA to describe | n/a | 2026-11-28 | NOT FOUND | n/a |
| 4 | NAAC | `:7883` 'A++' | MADURAI KAMARAJ UNIVERSITY, U-0463, cycle 4, CGPA 3.54, A++, declared 16-03-2021 | naac.gov.in xlsx as on 14-08-2025, Universities Sl 355 | 2026-11-28 | FOUND | MATCH |
| 5 | NIRF University | `:7882` nirf 85; approvals 'NIRF #85 (University)' | nirfindia.org returned HTTP 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | UNCLEAR (no year on site) |

**Counts:** FOUND 1 · NOT FOUND 2 · BLOCKED 2. Compare: MATCH 1 · DIFFERS 1 · UNCLEAR 1 · n/a 2.

## Notes

- `forWho` (`:7896`) says "Students in Chennai and nearby cities"; MKU is in Madurai.

## Questions

1. Madurai Kamaraj University has no online MBA (DEB 2026-27 lists its MBA as ODL only), yet `lib/data.ts` lists 'MBA' under an online record. Should 'MBA' be removed from `programs` and the /mba hub redirected or noindexed? (https://deb.ugc.ac.in/Home/HEI_Prog_List ; https://edifyedu.in/universities/madurai-kamaraj-university-online/mba)
