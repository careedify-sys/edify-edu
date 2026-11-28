# Verify: jamia-millia-islamia-online (JMI, CDOE), online MBA

**Scope:** online MBA only · **Checked:** 2026-11-28 · **Checker:** fact-checker (MBA batch)
**Site record:** `lib/data.ts:4948-4988` (no `officialUrl`, no `programFees`, no `feePlans`)
**Official source read today:** CDOE Prospectus 2026-27 (July), https://admission.jmi.ac.in/application/assets/pdfFile/prospectus/CDOEProspectus/Prospectus_2026_27_July.pdf (robots 404 = allow), section 4.3.1 "Master of Business Administration (MBA) Online" (p. 17 of the prospectus) and section 2.12.1 (examinations). JMI has no separate online portal; CDOE sits on jmi.ac.in. Prior read: `audits/verify/batch18-facts-2026-11-27.md` item 2 (same figures).
**Regulators:** UGC-DEB register (downloaded today); NAAC xlsx "as on 14-08-2025"; NIRF 2025 University and Management tables (Obscura `--obey-robots`).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (`lib/data.ts`) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online source | CDOE, Jamia Millia Islamia; admissions and prospectus on admission.jmi.ac.in. No dedicated online portal | prospectus URL above | 2026-11-28 | FOUND | No `officialUrl` | MISSING ON OUR SITE |
| 2 | Fee as printed | 4.3.1 table: "Registration Fee (one time)" Rs 1,500; "Programme Fee (Annually)" Rs 35,000. No programme total printed | prospectus p.17 | 2026-11-28 | FOUND | `:4976` MBA.fees '₹50K – ₹50K'; `:4963-4964` feeMin 60000, feeMax 200000 | DIFFERS (site ₹50,000 vs JMI Rs 35,000 a year plus Rs 1,500 one-time) |
| 3 | Fee plan rows | Annual programme fee Rs 35,000; one-time registration Rs 1,500 | prospectus p.17 | 2026-11-28 | FOUND | No `feePlans` | MISSING ON OUR SITE |
| 4 | EMI | No EMI printed for Indian learners | prospectus | 2026-11-28 | NOT FOUND | `:4965` emiFrom 2500 | DIFFERS |
| 5 | Duration | "4 Semesters" | prospectus p.17 | 2026-11-28 | FOUND | `:4977` '2 Years' | MATCH |
| 6 | Eligibility | "Bachelor's degree with at least 50% marks in any discipline"; 5% relaxation for SC/ST/OBC (NCL)/PwD | prospectus p.17 | 2026-11-28 | FOUND | `:4966` 50% | MATCH |
| 7 | Admission mode | Selection on qualifying-exam marks (70) plus an online personal interview (30) | prospectus p.17 | 2026-11-28 | FOUND | Not shown | MISSING ON OUR SITE |
| 8 | Exam mode | Online programmes: "examinations are conducted through Proctored Online Mode as per the UGC guidelines" | prospectus 2.12.1 | 2026-11-28 | FOUND | `:4960` 'Online' | MATCH |
| 9 | Specialisations | Section 4.3.1 lists none | prospectus p.17 | 2026-11-28 | NOT FOUND | `:4975` Financial Management, Marketing Management, Human Resource Management, Operations Management | DIFFERS (JMI publishes no specialisations) |
| 10 | UGC-DEB 2026-27 | Row 13499: 2026-27, July, Online(OL), Jamia Millia Islamia, Central University, MASTER OF BUSINESS ADMINISTRATION. Earlier JMI MBA rows are ODL only (2026-27 ODL row 13041) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | approvals 'UGC DEB' | MATCH (online from 2026-27 July only) |
| 11 | NAAC | JAMIA MILLIA ISLAMIA (U-0108), cycle 2, CGPA 3.61, A++, declared 14-12-2021 | NAAC xlsx Sl 66 | 2026-11-28 | FOUND | `:4957` 'A++' | MATCH |
| 12 | NIRF University | University 2025: IR-O-U-0108, score 69.10, rank 4 (category University) | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | FOUND | `:4954` nirf 4 | MATCH |
| 13 | NIRF Management | Management 2025: IR-M-U-0108, score 60.06, rank 28 (category Management) | https://www.nirfindia.org/Rankings/2025/ManagementRanking.html | 2026-11-28 | FOUND | `:4955` nirfMgt 28; `:4986` 'NIRF #28 (Management 2025)' | MATCH |

**Counts:** DIFFERS 3 · MISSING ON OUR SITE 3 · MATCH 7

## Notes
- The ODL MBA (section 4.2.2) is a different programme (entrance test, Rs 30,000 a year). Do not use it for the online MBA.
- NAAC: five years from 14-12-2021 would be mid-December 2026. That is an inference, not a published date.
- `nirfEng` 24 not checked (outside MBA scope).
- `city` is empty in the record (`:4951`); not an MBA fact.

## Questions
- JMI publishes a per-year fee and a one-time registration fee but no total. Should the hub show the two printed figures only (no total), per the never-add-up rule?
