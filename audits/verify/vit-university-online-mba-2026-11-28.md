# Verify: vit-university-online (VIT Online, VITOL), online MBA

**Scope:** online MBA only · **Checked:** 2026-11-28 · **Checker:** fact-checker (MBA batch)
**Site record:** `lib/data.ts:4654-4716` (no `officialUrl`, no `feePlans`)
**Official sources read today:** https://programmes.vitonline.in/master-of-business-administration (redirects to https://registration.vitonline.in/master_of_business_administration; robots allow) and https://vit.ac.in/ (links "Admissions Open Now for VITOL MBA..." to https://vitonline.in/).
**Regulators:** UGC-DEB register (downloaded today); NAAC xlsx "as on 14-08-2025"; NIRF 2025 University table (curl/WebFetch 403; read with Obscura `--obey-robots`).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (`lib/data.ts`) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online portal | vitonline.in (programme pages on registration.vitonline.in). vit.ac.in links to vitonline.in | https://vit.ac.in/ ; https://registration.vitonline.in/master_of_business_administration | 2026-11-28 | FOUND | No `officialUrl` | MISSING ON OUR SITE |
| 2 | Fee headline | Info bar: "PROGRAMME FEE ₹1,80,000" (no strike-through; CSS class "offeredPrice"), "Application Fee: ₹1,200#", "₹10,000 payable at the time of registration#" | registration.vitonline.in MBA page | 2026-11-28 | FOUND | `:4692` MBA.fees '₹160K – ₹160K'; `:4669-4670` feeMin/feeMax 160000 | DIFFERS (site ₹1,60,000 vs headline ₹1,80,000) |
| 3 | Payment plans | "Flexible Payment Options" panel: "PROGRAMME FEE ₹1,60,000"; Pay in Full ₹1,60,000; 2 instalments of ₹80,000; 4 instalments of ₹40,000. Instalment dates printed: 12 August 2025, 12 February 2026, 12 August 2026 | same | 2026-11-28 | UNCLEAR | Not shown | UNCLEAR (the dates are past, so this may be a stale plan from an earlier batch) |
| 4 | Extras | Application fee ₹1,200 ("INR 1,200"); FAQ re-examination fee "INR 1000" per course | same | 2026-11-28 | FOUND | Not shown | MISSING ON OUR SITE |
| 5 | EMI | "No-cost instalment and loan options are offered by" partners; no monthly figure printed | same | 2026-11-28 | NOT FOUND (no figure) | `:4671` emiFrom 6667 | DIFFERS (₹6,667 is not published) |
| 6 | Duration | "24 Months, Mixed Mode (Recorded + Live Sessions)" | same | 2026-11-28 | FOUND | `:4693` '2 Years' | MATCH |
| 7 | Eligibility | Three-year bachelor's "with at least 50% (45% for SC/ST candidates)" | same | 2026-11-28 | FOUND | `:4672` 50% | MATCH |
| 8 | Exam mode | End-term exam "will be conducted in centres in offline mode" | same | 2026-11-28 | FOUND | `:4666` examMode 'Exam Centre' | MATCH |
| 9 | Specialisations | Elective tracks: General Management; Marketing; Business Analytics; Operations and supply chain management; Finance; HRM. "The electives and the sequence of electives are subject to change." | same | 2026-11-28 | FOUND | `:4691` 5 specs, no Business Analytics | DIFFERS (Business Analytics missing on our site) |
| 10 | UGC-DEB 2026-27 | Row 11267: 2026-27, July, Online(OL), Vellore Institute of Technology, MASTER OF BUSINESS ADMINISTRATION. 2025-26 Online row 2584 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | approvals 'UGC DEB' | MATCH |
| 11 | NAAC | VELLORE INSTITUTE OF TECHNOLOGY (U-0490), cycle 4, CGPA 3.66, A++, declared 31-08-2021 | NAAC xlsx Sl 363 | 2026-11-28 | FOUND | `:4663` 'A++' | MATCH |
| 12 | NIRF | University 2025: IR-O-U-0490, score 64.64, rank 14 (category University) | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | FOUND | `:4661` nirf 14; `:4714` 'NIRF #14 (University 2025)' | MATCH |

**Counts:** DIFFERS 3 · MISSING ON OUR SITE 2 · UNCLEAR 1 · MATCH 6

## Notes
- Next batch: "January 2027 Batch Starts On: To Be Announced".
- NAAC: the list gives no end date. Five years from 31-08-2021 would be late August 2026. That is an inference, not a published date.
- `nirfEng` 16 was not checked (outside the MBA scope).

## Questions
- VIT shows two programme fees on one page: ₹1,80,000 in the header and ₹1,60,000 in the payment-options panel, whose instalment dates run from Aug 2025 to Aug 2026. Which one is the current fee for the January 2027 batch? URL: https://registration.vitonline.in/master_of_business_administration
