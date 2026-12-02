# Verify: madurai-kamaraj-university-online (Madurai Kamaraj University), online BCA

**Scope:** online BCA only · **Checked:** 2026-12-02 · **Checker:** fact-checker (BCA chunk b03)
**Site record:** `lib/data.ts:8718-8798` (programs `:8741` lists 'BCA'; no BCA programDetails block; no `officialUrl`). No `data/university-profiles/madurai-kamaraj-university-online.json`.
**Official sources read today:** https://mkuniversity.ac.in/dde/ (www.mkudde.org 301s here; WebFetch socket closed, read through Agent Reach: notices only); https://mkuniversityadmission.samarth.edu.in/index.php/site/programme (CDOE admission listing, WebFetch).
**Regulators:** UGC-DEB register copy fetched 2026-12-02 (all MKU rows checked, 2022-23 to 2026-27). NAAC not checked.

**Major finding: no online BCA exists for MKU on official sources.** The register lists MKU's BCA in ODL mode only. Our site lists BCA among MKU's online programmes.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Online BCA page | None found. CDOE site is a distance-education site; Samarth portal lists BCA with no mode | https://mkuniversity.ac.in/dde/ | 2026-12-02 | NOT FOUND | `:8741` programs includes 'BCA' | DIFFERS |
| 2 | UGC-DEB 2026-27 BCA | Row 11979: 2026-27, July, ODL, BCA. 2025-26 row 2777 ODL. No Online BCA row in any year | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | FOUND (ODL only) | `:8728` approvals 'UGC DEB' | DIFFERS (online BCA not entitled) |
| 3 | MKU online programmes 2026-27 | Online(OL): B.Com, BBA, BA Political Science, MA English, MA Gandhian Thoughts, M.Sc Mathematics, MA Political Science, MA JMC, M.Com | same | 2026-12-02 | FOUND | `:8741` also lists BCA, MBA, MCA | DIFFERS (BCA; MBA/MCA outside scope) |
| 4 | Fee | None for an online BCA | Samarth listing | 2026-12-02 | NOT FOUND | no BCA fee; top-level 75000-180000 | n/a |
| 5 | Eligibility (CDOE BCA, mode not stated) | +2 pass with Mathematics or Computer Science at +2 level | https://mkuniversityadmission.samarth.edu.in/index.php/site/programme | 2026-12-02 | FOUND | `:8735` '50% in graduation' (top-level) | n/a (not an online BCA) |
| 6 | Exam mode | Not applicable | n/a | 2026-12-02 | NOT FOUND | `:8729` 'Online' | n/a |

**Counts:** DIFFERS 3 · NOT FOUND 2 · n/a 3

## Notes
- An ODL-only DEB row does not make an online BCA entitled (brief rule). MKU has never held an Online BCA entitlement in the register copy (2022-23 to 2026-27).
- MBA and MCA are also absent from MKU's Online rows in every year. Outside this BCA check; flagged for the MBA/MCA owners.

## Questions
- MKU: the DEB register lists its BCA as ODL only (2025-26 and 2026-27), but lib/data.ts:8741 lists BCA as an online programme. Remove BCA from MKU's online programmes, and check MBA and MCA, which are also absent from the Online rows? https://deb.ugc.ac.in/Home/HEI_Prog_List
