# Verify: iift-online (Indian Institute of Foreign Trade, CDOE), online MBA (IB)

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep, sheet 5 of 19)
**Site record:** `lib/data.ts:6309-6349` (programDetails.MBA at `:6335`). No `officialUrl`, `programFees`, `feePlans` or `feeBreakdown`. Live pages (not fetched today): https://edifyedu.in/universities/iift-online and https://edifyedu.in/universities/iift-online/mba
**Official sources:** https://www.iift.ac.in/programme/mba-international-business-online (linked from the iift.ac.in home menu as "MBA in International Business (Online)") and its prospectus PDF https://www.iift.ac.in/uploads/manage-files/2025/11/mbaibonline2025-2027-final-04112025.pdf ("Prospectus 2025 - 27", text extracted). robots.txt returns 404 (allow all).
**Regulators:** UGC-DEB register, NAAC xlsx (both fetched today), nirfindia.org (403, BLOCKED).

| # | Fact | Site now | Official source says | Source URL | Checked | Source | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Online portal | No `officialUrl` | Programme page on iift.ac.in, run by the Centre for Distance and Online Education (CDOE) | https://www.iift.ac.in/programme/mba-international-business-online | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 2 | Fee (total) | `:6337` fees '₹60K – ₹200K'; `:6324-6325` feeMin 60000 / feeMax 200000 | Prospectus 2025-27: "The cumulative fee for the Programme is Rs. 10,50,000/-", which includes a one-time alumni fee of Rs. 10,000/- | prospectus PDF (header) | 2026-11-28 | FOUND | DIFFERS (official total Rs 10,50,000; our range is a placeholder) |
| 3 | Fee plan | None | Six instalments: Rs. 2,25,000 / 2,10,000 / 1,15,000 / 2,25,000 / 1,50,000 / 1,25,000. Library deposit Rs 5,000 (refundable) at admission. SC, ST and PWD: 50% concession on tuition fee only | prospectus PDF | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 4 | EMI | `:6326` emiFrom 2500 | No EMI in the prospectus or on the programme page | prospectus PDF | 2026-11-28 | NOT FOUND | DIFFERS (remove) |
| 5 | Duration | `:6338` '2 Years' | Duration "Two Year"; four semesters | https://www.iift.ac.in/programme/mba-international-business-online | 2026-11-28 | FOUND | MATCH |
| 6 | Eligibility | `:6327` 'Graduation with 50% marks from recognized university' | Recognised bachelor's of at least 3 years with minimum 50% (45% SC, ST, PWD); "Minimum one year of work experience"; no age limit; NOC from employer only for sponsored candidates. Faculty committee shortlists on qualifications and work experience | prospectus PDF | 2026-11-28 | FOUND | DIFFERS (one-year work experience requirement missing) |
| 7 | Exam mode | `:6321` 'Online' | Not stated in the prospectus or programme page. Classes run online on weekends, 09:00 to 18:00 IST | prospectus PDF | 2026-11-28 | NOT FOUND | DIFFERS (site asserts Online; not stated) |
| 8 | Specialisations | `:6336` [International Business] | Degree is MBA (International Business). Second-year specialisations: Finance, Trade, Marketing, Strategy, Human Resources Management, Information Technology and Economics; 10 electives chosen from the list | https://www.iift.ac.in/programme/mba-international-business-online ; prospectus PDF | 2026-11-28 | FOUND | DIFFERS (International Business is the degree title, not a specialisation; list the seven areas) |
| 9 | Intake | Not shown | Programme page: "Enrolment 2025-2027" with "Registrations Open"; site header offers a form-gated "Prospectus 2027-29" (OTP, not opened) | https://www.iift.ac.in/programme/mba-international-business-online | 2026-11-28 | UNCLEAR | UNCLEAR (the current batch's fee may differ from the 2025-27 prospectus) |
| 10 | UGC-DEB 2026-27 | `:6320` approvals 'UGC DEB' | Register 2026-27, July: MASTER OF BUSINESS ADMINISTRATION (INTERNATIONAL BUSINESS), Online(OL). Online since 2024-25 | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 11 | NAAC | `:6317` 'A+' | A+, cycle 3, CGPA 3.27, declared 15-12-2023 (r60) | NAAC xlsx | 2026-11-28 | FOUND | MATCH |
| 12 | NIRF | `:6316` nirfMgt 17; badge `:6347` 'NIRF #17 (Management)' | nirfindia.org 403 | https://www.nirfindia.org/Rankings/2025/ManagementRanking.html | 2026-11-28 | BLOCKED | NOT CHECKED |

**Counts:** MATCH 3 · DIFFERS 5 · MISSING ON OUR SITE 2 · UNCLEAR 1 · NOT CHECKED 1

## Notes

- The prospectus also lists a separate "Executive Post Graduate Diploma in Management (Online)". Keep it apart from the MBA.
- The record's `forWho`/`notFor` and the generic 50% eligibility were written for a fresher audience. The official programme is for working professionals and self-employed people only.
- Prospectus elective lists exist for each area (for example Marketing: Consumer Behavior, Sales and Distribution Management, B2B Marketing, Brand Management and others).
- NAAC xlsx: https://www.naac.gov.in/images/docs/ACCREDITATION_STATUS/Institutions_accredited_by_NAAC_having_valid_accreditation-as_on_14082025_1.xlsx

## Questions

1. The only fee document is the 2025-27 prospectus. The 2027-29 prospectus is behind an email OTP form. Should we publish Rs 10,50,000 labelled "2025-27 batch", or wait for the newer figure?
2. Should this hub carry the seven second-year specialisations as spec pages, or stay a single MBA (IB) page?
