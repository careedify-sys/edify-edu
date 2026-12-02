# Verify: pt-sundarlal-sharma-open-university-online (PSSOU, Bilaspur), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep)
**Site record:** `lib/data.ts:9503-9581` (MBA block `:9528-9537`) · **Pages affected:** https://edifyedu.in/universities/pt-sundarlal-sharma-open-university-online and `/mba`. Live pages not fetched in this pass.
**Official sources:** https://www.pssou.ac.in (robots.txt carries only content-signal comments, no disallow rules). Pages read: `/mba_program` (MBA overview, both modes) and `/program/OL_MBA` (online MBA: semester fees and courses).
**Regulators:** deb.ugc.ac.in/Home/HEI_Prog_List (fetched today); NAAC xlsx as on 14-08-2025; nirfindia.org HTTP 403 (BLOCKED).

| # | Fact | Site now (file:line) | Official source says | Source URL | Checked | Source | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online portal | No `officialUrl` field | Online MBA page on the university's own domain, "Online Learning" | https://www.pssou.ac.in/program/OL_MBA | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 2 | Main site links to it | n/a | /mba_program links "View Online Program Details" to /program/OL_MBA; home links /mba_program | https://www.pssou.ac.in/mba_program | 2026-11-28 | FOUND | n/a |
| 3 | Fee | `:9517-9519` feeMin/feeMax/emiFrom 0; `:9530` 'Not published' | No total printed. "Fee (OL)" per semester: Sem I ₹29,030.00; Sem II ₹29,030.00; Sem III ₹13,420.00; Sem IV ₹29,030.00. "Fee (ODL)" shows ₹0.00 on this page | https://www.pssou.ac.in/program/OL_MBA | 2026-11-28 | FOUND | MISSING ON OUR SITE (show the four semester figures as printed; do not total) |
| 4 | Charges outside the fee | Not shown | Not stated | same | 2026-11-28 | NOT FOUND | UNCLEAR |
| 5 | Duration | `:9531` '2 Years' | "2 Years", "Duration (4 Semesters)" | https://www.pssou.ac.in/mba_program | 2026-11-28 | FOUND | MATCH |
| 6 | Eligibility | `:9520` "Graduation in any discipline for PG programmes..."; `:9521` eligibilityPct 0 | "Bachelor's", "Eligibility (50% Marks)". The OL_MBA "Minimum Qualification" section is empty in the page HTML | https://www.pssou.ac.in/mba_program | 2026-11-28 | FOUND | DIFFERS (50% not shown) |
| 7 | Exam mode | `:9514` 'Online' | Online mode includes "online proctored examinations" | https://www.pssou.ac.in/mba_program | 2026-11-28 | FOUND | MATCH ("from home" not stated) |
| 8 | Specialisations | `:9529` ['General'] | No named specialisation. Semester III electives "Any 2 from group 1": Advertising and Sales Promotion; Consumer Behaviour; Human Resource Planning; Organisational Changes and Development; Indian Financial System; Project Finance. Semester IV "3 from group 0": International Marketing; Rural Marketing; Sales and Distribution Management; Industrial Relations; Compensation Management; Management of Training and Development; Security Analysis and Portfolio Management; International Finance; Micro Finance | https://www.pssou.ac.in/program/OL_MBA | 2026-11-28 | FOUND | MATCH (no named tracks; electives could be listed) |
| 9 | UGC-DEB online MBA, 2026-27 | `:9512` 'UGC DEB' | "Pt. Sundarlal Sharma (Open) University Chhattisgarh, Bilaspur", State Open University: MASTER OF BUSINESS ADMINISTRATION, Online(OL), 2026-27 July (ODL row also listed) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 10 | NAAC grade | `:9510` naac '' | Row r49 "PANDIT SUNDARLAL SHARMA (OPEN) UNIVERSITY CHHATTISGARH": A+, cycle 1, CGPA 3.28, declared 21-04-2023 | NAAC xlsx as on 14-08-2025 | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 11 | City | `:9506` city '' | Bilaspur, Chhattisgarh | NAAC r49 ; DEB register | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 12 | NIRF | `:9509` nirf 999 | nirfindia.org returned HTTP 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | UNCLEAR |

**Counts:** DIFFERS 1 · MISSING ON OUR SITE 4 · MATCH 4 · UNCLEAR 2

## Notes

- Core courses printed: Sem I Principles of Management, Accounting for Managers, Managerial Economics, Organisational Behaviour, Marketing Management; Sem II Human Resource Management, Financial Management, Research Methodology, Business Environment, IT and MIS; Sem III Business Policy and Strategic Management, Entrepreneurship Development, Business Ethics and Corporate Governance; Sem IV Project Viva Voce.

## Questions

1. The OL_MBA "Overview" paragraph describes the M.Lib.I.Sc, a copy error on the university page. Is the per-semester fee table on that page reliable enough to publish, or should we wait for a fee notice?
2. Semester III is priced at ₹13,420.00 against ₹29,030.00 for the others. Publish as printed?
