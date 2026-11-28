# Verify: ignou-online (IGNOU Online), online MBA (MBAOL)

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep)
**Site record:** `lib/data.ts:9305-9411` (MBA block `:9338-9347`) · **Pages affected:** https://edifyedu.in/universities/ignou-online, `/mba` and the 5 `/mba/{spec}` pages (`lib/data/page-content/ignou-online-mba-*.json`). Live pages not fetched in this pass.
**Official sources:** IGNOU Online Admission Portal https://ignouiop.samarth.edu.in (robots: allow all). Pages read: `/index.php/site/programmes` (programme list) and the MBAOL detail page `/index.php/site/programme-detail?id=6f5db5772cddf0f11bd46696112243d0528652930a76fee752719eb48ba3f1661671`; `/index.php/site/faq`. https://iop.ignouonline.ac.in failed a TLS certificate check (not used). https://www.ignou.ac.in home page links both portals.
**Regulators:** deb.ugc.ac.in/Home/HEI_Prog_List (fetched today); NAAC xlsx as on 14-08-2025; nirfindia.org HTTP 403 (BLOCKED).
**Caller note:** the brief said feeMin is ₹9,600. Today `lib/data.ts:9327-9328` holds feeMin 66000 and feeMax 66000, so the ₹9,600 floor has already been replaced.

| # | Fact | Site now (file:line) | Official source says | Source URL | Checked | Source | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official online portal | `:9310` officialUrl 'https://ignouiop.samarth.edu.in' | IGNOU Online Admission Portal; programme code MBAOL, "Online Mode" | https://ignouiop.samarth.edu.in/index.php/site/programmes | 2026-11-28 | FOUND | MATCH |
| 2 | Main site links to portal | n/a | ignou.ac.in links ignouiop.samarth.edu.in and iop.ignouonline.ac.in | https://www.ignou.ac.in/ | 2026-11-28 | FOUND | MATCH |
| 3 | Fee total | `:9327-9328` feeMin/feeMax 66000; `:9340` fees '₹66,000' | No programme total is printed. The fee line reads: Rs.16,000/- per semester for 1st, 2nd and 4th semester; Rs.18,000/- for 3rd semester (8-credit project) | MBAOL detail page (URL above) | 2026-11-28 | FOUND | DIFFERS (we print a ₹66,000 total that IGNOU does not publish; show the per-semester figures as printed) |
| 4 | Charges outside the fee | Not shown | "Plus Registration Fee & Development Fee as applicable"; amounts not on the page | MBAOL detail page | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 5 | EMI | `:9329` emiFrom 400 | No EMI published | MBAOL detail page | 2026-11-28 | NOT FOUND | DIFFERS (remove; no source) |
| 6 | Duration | `:9341` '2 Yrs' | Duration: 2 Years | MBAOL detail page | 2026-11-28 | FOUND | MATCH |
| 7 | Eligibility | `:9330` "Varies by program (10+2 for UG, Graduation for PG)"; `:9331` eligibilityPct 40 | Bachelor's degree of minimum 3 years with at least 50% marks (45% reserved category) | MBAOL detail page | 2026-11-28 | FOUND | DIFFERS |
| 8 | Medium | Not shown | Medium: ENGLISH | MBAOL detail page | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 9 | Exam mode | `:9324` 'Online' | Not stated on the MBAOL page. FAQ describes assignments and a term-end examination but gives no mode | https://ignouiop.samarth.edu.in/index.php/site/faq | 2026-11-28 | NOT FOUND | UNCLEAR |
| 10 | Specialisations | `:9339` Financial Management, Marketing Management, Human Resource Management, Operations Management, Services Management (5 spec pages) | MBAOL page: Specialization "Business Administration". Semesters 3 and 4 say four, then three, courses "from any one of the specialization" but name no specialisations. DEB online row is the plain MBA; the named MBA specialisations on the register are all ODL rows, and Services Management is not on the register at all | MBAOL detail page ; https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | DIFFERS (our 5 names come from the ODL MBA, not MBAOL) |
| 11 | UGC-DEB online MBA, 2026-27 | `:9323` 'UGC DEB' | "Master of Business Administration", Online(OL), 2026-27 July (also Online 2025-26). All specialised MBA rows are ODL | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 12 | AICTE | `:9323` 'AICTE' | "AICTE recognized Post Graduate Degree programme" | MBAOL detail page | 2026-11-28 | FOUND | MATCH |
| 13 | NAAC grade | `:9320` 'A++' | Row r64: A++, cycle 1, CGPA 3.56, declared 08-01-2021 | NAAC xlsx as on 14-08-2025 | 2026-11-28 | FOUND | MATCH (declared over 5 years ago; see Q47 in QUESTIONS-FOR-RISHI) |
| 14 | NIRF | `:9319` nirf 999 | nirfindia.org returned HTTP 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | UNCLEAR |
| 15 | MBA fee check date | `:9311` feeVerifiedOn '2026-10-27'; `:9312` programFees has bca and mca only | MBAOL fee read today | MBAOL detail page | 2026-11-28 | FOUND | MISSING ON OUR SITE (no MBA entry in programFees) |

**Counts:** DIFFERS 4 · MISSING ON OUR SITE 3 · MATCH 6 · UNCLEAR 2

## Notes

- Semester courses printed on the MBAOL page: Semester 1 MMPC-001 to 007, Semester 2 MMPC-008 to 014, Semester 3 MMPC-015, 016 and MMPP-001 project, Semester 4 MMPC-017 to 020, plus specialisation courses in semesters 3 and 4.
- The page says MBAOL is delivered "in Online Mode only" and points ODL applicants to ignouadmission.samarth.edu.in.

## Questions

1. IGNOU prints semester fees but no total. Should the hub show the four semester figures and "plus registration and development fee as applicable" instead of ₹66,000?
2. Our 5 IGNOU MBA spec pages use ODL specialisation names. MBAOL names none. Should those spec pages be noindexed or reworded until IGNOU names its online electives?
