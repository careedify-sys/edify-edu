# Verify: university-of-madras-online (University of Madras, IDE), MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep, sheet 13 of 19)
**Site record:** `lib/data.ts:6854-6891` (programDetails.MBA at `:6878`). No `officialUrl`, `programFees`, `feePlans` or `feeBreakdown`. Live pages (not fetched today): https://edifyedu.in/universities/university-of-madras-online and https://edifyedu.in/universities/university-of-madras-online/mba
**Mode:** **The University of Madras offers the MBA only in ODL (distance) mode through its Institute of Distance Education. There is no online-mode MBA on the DEB register in any year.** This sheet records the ODL MBA, as the brief asks.
**Official sources:** http://ideunom.ac.in/ (robots 404), MBA 2026-27 prospectus http://www.ideunom.ac.in/pdf/MBA_2026-2027_PROS.pdf and the 2026-27 application form http://ideunom.ac.in/pdf/MBA_MCA_2026_27_ADMI_APP.pdf. **https://www.unom.ac.in/ returns HTTP 403 (robots.txt included).**
**Regulators:** UGC-DEB register, NAAC xlsx (both fetched today), nirfindia.org (403, BLOCKED).

| # | Fact | Site now | Official source says | Source URL | Checked | Source | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Mode | `:6855` name '...Online'; `:6864` examMode 'Online'; `:6863` approvals 'UGC DEB'; `:6886` careerOutcome "UGC DEB approved MBA" | Register: MBA rows are ODL every year (2022-23 to 2026-27; 2026-27 July "Open and Distance Learning (ODL)"). No Online(OL) MBA row in any year. Prospectus: programme offered "under ODL mode as per UGC-DEB Regulations" | https://deb.ugc.ac.in/Home/HEI_Prog_List ; prospectus PDF | 2026-11-28 | FOUND | DIFFERS (we present a distance MBA as an online MBA) |
| 2 | Official portal | No `officialUrl` | ideunom.ac.in (Institute of Distance Education). Main site unom.ac.in blocks us (403) | http://ideunom.ac.in/ | 2026-11-28 | FOUND / main site BLOCKED | MISSING ON OUR SITE |
| 3 | Fee | `:6880` fees '₹20K – ₹40K'; `:6867-6868` feeMin 60000 / feeMax 200000 | Prospectus 3.2 "MBA: TOTAL FEE DETAILS". As extracted: I Year MBA 20150* (Madras graduates) / 20550* (other university graduates); I Year Online Admission** 20740 / 21140; II Year MBA 17600 / 17600; project fee 3000* with the 2nd-year fee if a project is chosen. ** includes application Rs 590 and entrance fee Rs 400. Break-up (3.1): tuition Rs 10,000 every year plus registration, admission, matriculation, study-material and other heads | prospectus PDF, pp. 11-12 | 2026-11-28 | FOUND / UNCLEAR (table layout garbled in text extraction) | DIFFERS (feeMin/feeMax are placeholders; the ₹20K-₹40K string has no source) |
| 4 | EMI | `:6869` emiFrom 2500 | None | prospectus PDF | 2026-11-28 | NOT FOUND | DIFFERS (remove) |
| 5 | Duration | `:6881` '2 Years' | "TWO years (Four Semesters)", Academic Year and Calendar Year cycles; maximum N + N = 4 years | prospectus PDF 2.1 | 2026-11-28 | FOUND | MATCH |
| 6 | Eligibility | `:6870` 'Graduation with 50% marks from recognized university' | A pass in any Bachelor's or Master's degree of Madras or a UGC/AIU-recognised university; or a professional degree (Engineering, Technology, Medicine, Architecture, Law); or a professional accountancy, cost and works, or company secretary qualification. No percentage | prospectus PDF 2.2 | 2026-11-28 | FOUND | DIFFERS (no 50% rule) |
| 7 | Exam mode | `:6864` 'Online' | "The examinations are conducted at various centres within Tamilnadu territorial jurisdiction." One centre chosen; no change allowed | prospectus PDF p. 16 | 2026-11-28 | FOUND | DIFFERS (exam-centre exams in Tamil Nadu, not online) |
| 8 | Specialisations | `:6879` Marketing, Finance, Human Resource Management, Systems, Operations Management, Logistics & Supply Chain Management | Fourth-semester elective sets: Human Resource Management, Financial Management, Hospital Management, Logistics and Supply Chain Management, Marketing Management, Systems Management and Business Data Analytics | prospectus PDF | 2026-11-28 | FOUND | DIFFERS (Operations Management is not offered; Hospital Management and Business Data Analytics missing) |
| 9 | NAAC | `:6861` 'A++' | UNIVERSITY OF MADRAS: A++, cycle 4, CGPA 3.59, declared 21-08-2023 (r358) | NAAC xlsx | 2026-11-28 | FOUND | MATCH |
| 10 | NIRF | `:6860` nirf 38; badge `:6890` 'NIRF #38 (University 2025)' | nirfindia.org 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | NOT CHECKED |

**Counts:** MATCH 2 · DIFFERS 6 · MISSING ON OUR SITE 1 · NOT CHECKED 1

## Notes

- Application cost Rs 590 including GST (prospectus, online or in person).
- Personal Contact Programme (PCP) classes are held online by Zoom, with offline practicals.
- ideunom.ac.in answers on http; https was not tried.
- NAAC xlsx: https://www.naac.gov.in/images/docs/ACCREDITATION_STATUS/Institutions_accredited_by_NAAC_having_valid_accreditation-as_on_14082025_1.xlsx

## Questions

1. Madras has no online MBA. Should this record be relabelled as a distance (ODL) MBA, moved out of the online comparison, or noindexed?
2. The fee table did not extract cleanly. Can someone read page 12 of the prospectus by eye and confirm which figure belongs to which row before anything is published?
