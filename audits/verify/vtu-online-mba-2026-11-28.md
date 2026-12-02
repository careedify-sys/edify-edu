# Verify: vtu-online (Visvesvaraya Technological University, online degrees), online MBA

**Checked:** 2026-11-28 · **Checker:** fact-checker (MBA sweep)
**Site record:** `lib/data.ts:2803-2874` (MBA block `:2828-2836`) · **Live pages:** https://edifyedu.in/universities/vtu-online and `/mba` (not re-fetched)
**Official sources:** https://vtu.ac.in/ (main site, rendered; links "ONLINE DEGREE" to https://onlinedegree.vtu.ac.in/). The online-degree portal is **BLOCKED (robots)**: https://onlinedegree.vtu.ac.in/robots.txt returned HTTP 500 twice today (about 20 minutes apart). Under RFC 9309 and the toolkit rule, a 5xx robots.txt means disallow all, so no portal page was fetched. https://vtu.ac.in/onlinefaq/ was read but covers examination-section documents only.
**Regulators:** DEB register (downloaded today), NAAC xlsx as on 14-08-2025, nirfindia.org (BLOCKED: 403).

| # | Fact | Site now (file:line) | Official source says | Source URL | Checked | Found | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Online portal | No officialUrl in record | vtu.ac.in links "ONLINE DEGREE" (and the Kannada equivalent) to https://onlinedegree.vtu.ac.in/ | https://vtu.ac.in/ | 2026-11-28 | FOUND | MISSING ON OUR SITE (officialUrl) |
| 2 | Fee | pd.fees '₹141K – ₹141K' (`:2830`); feeMin 60000, feeMax 200000 (`:2817-2818`) | Portal not fetched | https://onlinedegree.vtu.ac.in/ | 2026-11-28 | BLOCKED | UNCLEAR (and the 60K to 2L range is a placeholder) |
| 3 | EMI | emiFrom 2500 (`:2819`) | Portal not fetched | same | 2026-11-28 | BLOCKED | UNCLEAR (2,500 is the placeholder value shared by many records) |
| 4 | Duration | `:2831` '2 Years' | Portal not fetched | same | 2026-11-28 | BLOCKED | UNCLEAR |
| 5 | Eligibility | `:2820` 'Graduation with 50% marks from recognized university' | Portal not fetched | same | 2026-11-28 | BLOCKED | UNCLEAR |
| 6 | Exam mode | `:2814` examMode 'Online' | Portal not fetched | same | 2026-11-28 | BLOCKED | UNCLEAR |
| 7 | Specialisations | `:2829` 5: Digital Marketing, Human Resource Management, Marketing Management, Financial Management, Business Analytics | DEB register names three online MBA programmes: MBA (BUSINESS ANALYTICS), MBA (HR/MM/FM), MBA (DIGITAL MARKETING). Portal names not fetched | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH against the register (HR/MM/FM read as HR, Marketing, Finance); exact portal names UNCLEAR |
| 8 | UGC-DEB 2026-27 | approvals 'UGC DEB' | "Visveswaraiah Technological University", State University, Karnataka, 2026-27, July, Online(OL): MBA (BUSINESS ANALYTICS), MBA (HR/MM/FM), MBA (DIGITAL MARKETING) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-11-28 | FOUND | MATCH |
| 9 | NAAC | `:2811` 'B+'; approvals 'NAAC B+' | VISVESVARAYA TECHNOLOGICAL UNIVERSITY: B+, cycle 1, CGPA 2.73, declared 29-03-2022 (xlsx row 181) | NAAC xlsx as on 14-08-2025 | 2026-11-28 | FOUND | MATCH (B+ is below B++: CLAUDE.md requires a warning callout on the page) |
| 10 | NIRF | nirf 999 | nirfindia.org 403 | https://www.nirfindia.org/Rankings/2025/UniversityRanking.html | 2026-11-28 | BLOCKED | UNCLEAR |
| 11 | City | `:2807` city '' | NAAC address: Jnana Sangama, Machhe, Belagavi, Karnataka 590018 | NAAC xlsx row 181 | 2026-11-28 | FOUND | MISSING ON OUR SITE |
| 12 | Salary / hirers | '₹4L – ₹12L per annum'; TCS, Infosys, Wipro, HDFC Bank | Portal not fetched; this is the shared template list | n/a | 2026-11-28 | BLOCKED | UNCLEAR (template values) |

**Counts (first word of the verdict column):** MATCH 3 · DIFFERS 0 · MISSING ON OUR SITE 2 (rows 1, 11) · UNCLEAR 7 (rows 2, 3, 4, 5, 6, 10, 12)

## Questions

- onlinedegree.vtu.ac.in serves HTTP 500 for robots.txt, which blocks any polite crawl. Can Rishi save the MBA fee page (or the prospectus PDF) for a `unicrawl import`, or try again in a few days?
- Does the MBA hub show a NAAC B+ warning callout, as CLAUDE.md requires for grades below B++?
