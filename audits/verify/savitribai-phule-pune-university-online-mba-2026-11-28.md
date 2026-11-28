# Verify: savitribai-phule-pune-university-online (SPPU CDOE), online MBA

**Scope:** online MBA only · **Checked:** 2026-11-28 · **Checker:** fact-checker (MBA batch)
**Site record:** `lib/data.ts:5860-5929` (no `officialUrl`, no `programFees`, no `feePlans`)
**Official sources read today:** https://unipune.ac.in/cdoe/admissionjuly2026.html (CDOE admissions, August 2026 session; robots allow); SPPU fee order PGS/2835 dated 04-11-2025, applicable from 2025-26, http://sppudocs.unipune.ac.in/sites/circulars/Admission%20Circulars/PGS-2835_04112025.PDF (page 4, "School of Open and Distance Learning"); and the online-programme portal linked from the admissions page, https://www.cdoe.sppuef.in/Home (JavaScript-rendered; read with Obscura `--obey-robots`).
**Regulators:** UGC-DEB register (downloaded today); NAAC xlsx "as on 14-08-2025"; NIRF 2025 University table (Obscura `--obey-robots`).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (`lib/data.ts`) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online portal | Admissions page: "Admission for Online Programmes M.B.A., M.C.A., B.B.A., B.C.A." links to cdoe.sppuef.in. That portal's Postgraduate tab shows "No Programmes Found"; its course library shows "Total Course(s): 0" | https://unipune.ac.in/cdoe/admissionjuly2026.html ; https://www.cdoe.sppuef.in/Home | 2026-11-28 | FOUND (portal lists no MBA today) | No `officialUrl` | MISSING ON OUR SITE |
| 2 | Fee as printed | Order PGS/2835, within Maharashtra: "M.B.A. (OL) Sem-I" Total Fee 40600 (Registration 1000, Tuition 32500, CIA 2000, Study Material 5000, E-Suvidha 100). "M.B.A. (OL) Part-II" Total Fee 39600 (no registration). No programme total | PGS-2835 PDF p.4 | 2026-11-28 | FOUND | `:5886` MBA.fees '₹1,60,880'; `:5873-5874` feeMin 60000, feeMax 200000 | DIFFERS (SPPU prints no programme total; ₹1,60,880 matches nothing printed) |
| 3 | Fee plan rows | Sem-I ₹40,600 and Part-II ₹39,600, each with its heads as printed | same | 2026-11-28 | FOUND | No `feePlans` | MISSING ON OUR SITE |
| 4 | EMI | None printed | same | 2026-11-28 | NOT FOUND | `:5875` emiFrom 2500 | DIFFERS |
| 5 | Duration | Not printed for the online MBA in the sources read (the admissions page lists an "M.B.A. Sem-III" admission row) | admissions page | 2026-11-28 | NOT FOUND | `:5887` '2 Years (4 Semesters)' | UNCLEAR |
| 6 | Eligibility | Not found for the online MBA | sources above | 2026-11-28 | NOT FOUND | `:5876` 50% | UNCLEAR |
| 7 | Exam mode | Not found for the online MBA | sources above | 2026-11-28 | NOT FOUND | `:5870` 'Online' | UNCLEAR |
| 8 | Specialisations | Not found for the online MBA | sources above | 2026-11-28 | NOT FOUND | `:5885` Finance, Marketing, Operations Management, Human Resource Management, Business Analytics, International Business | UNCLEAR |
| 9 | UGC-DEB 2026-27 | Row 6354: 2026-27, July, Online(OL), Savitribai Phule Pune University, MASTER OF BUSINESS ADMINISTRATION. Also ODL row 11613 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | approvals 'UGC DEB' | MATCH |
| 10 | NAAC | No SPPU university row in the valid-accreditation list as on 14-08-2025 (SPPU appears only as an affiliating university of colleges) | NAAC xlsx | 2026-11-28 | NOT FOUND | `:5867` naac 'A++'; approvals 'NAAC A++' | DIFFERS (already open as Q42 in `audits/naac-audit-2026-11-19.md`) |
| 11 | NIRF | University 2025: IR-O-U-0323, score 52.33, rank 56 (category University) | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | FOUND | `:5866` nirf 56 | MATCH |

**Counts:** DIFFERS 3 · MISSING ON OUR SITE 2 · UNCLEAR 4 · MATCH 2

## Notes
- The 2026 "Admission Prospectus" PDF on unipune.ac.in/cdoe covers the Distance Learning MBA (Sem-I Rs 18,805 within Maharashtra, Rs 20,605 outside; see `audits/verify/per-semester-fees-2026-11-27.md` row 42). That is ODL, not online. Do not use it for the online MBA.
- The order prints only a "Within Maharashtra" column for the OL MBA on page 4.
- The `tagline` claims the certificate carries no "distance" distinction. Not checked (no source read today).

## Questions
- In SPPU order PGS/2835, does "M.B.A. (OL) Part-II" mean the second semester or the second year? The engineers cannot label the ₹39,600 row without it. http://sppudocs.unipune.ac.in/sites/circulars/Admission%20Circulars/PGS-2835_04112025.PDF
- SPPU's online portal (cdoe.sppuef.in) lists no postgraduate programme today. Is the online MBA open for the 2026-27 intake? https://www.cdoe.sppuef.in/Home
