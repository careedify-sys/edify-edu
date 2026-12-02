# Verify: amity-university-online (Amity University Online), online BCA

**Scope:** online BCA only · **Checked:** 2026-12-02 · **Checker:** fact-checker (BCA chunk b00) · **MAJOR: fees are Rishi's. DO NOT CHANGE, list differences only.**
**Site record:** `lib/data.ts:558-712` (BCA block `:692-699`; `programFees.bca` `:564`); `data/university-profiles/amity-university-online.json:338` programmes.BCA
**Official sources read today:** https://amityonline.com/bachelor-of-computer-applications-online (Obscura `--obey-robots`, honest UA; visible text plus the page's own JSON-LD Course/Offer/FAQ nodes). Brochure is under /pdf/brochure/, which robots.txt disallows; not fetched.
**Regulators:** UGC-DEB register copy fetched 2026-12-02. NAAC not checked.

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official BCA page | Online BCA page on amityonline.com | https://amityonline.com/bachelor-of-computer-applications-online | 2026-12-02 | FOUND | `:560` officialUrl; profile `:338` pageUrl same | MATCH |
| 2 | Fee | One-Time Payment ₹1,54,000 (struck ₹1,75,000), "Effective fee of Rs. 1,54,000"; Annual ₹55,420 (struck ₹58,333), effective ₹1,66,250; Per Semester ₹29,200, effective ₹1,75,000; 24-month no-cost EMI ₹6,927/month | same | 2026-12-02 | FOUND | `:694` '₹1.75L'; `:564` programFees.bca 175000 | MATCH on ₹1,75,000 list/semester-wise; ₹1,54,000 one-time not shown (MAJOR: note only) |
| 3 | Duration | 3 Years, six semesters; maximum not stated | same (FAQ JSON-LD) | 2026-12-02 | FOUND | `:695` '3 Years' | MATCH |
| 4 | Eligibility | 10+2 (Higher Secondary) or equivalent from a recognised board. No % floor, no maths requirement | same (FAQ JSON-LD, coursePrerequisites) | 2026-12-02 | FOUND | `:630` 'Graduation with 40% marks...' (top-level, MBA); profile `:353` 'NOT FOUND in page text' | DIFFERS |
| 5 | Specialisations | Key specialisations: Cloud and Security; Data Analytics; Fintech & AI; Data Science; Data Engineering; Software Engineering. Also "BCA with PMI Certification Pathways", "Professional Certificate in Applied Data Engineering", "BCA + MCA" | same | 2026-12-02 | FOUND | `:693` 'Computer Applications', '... – Data Science', '... – Financial Technology & AI' | DIFFERS (3 of 6+ shown, names differ) |
| 6 | Curriculum | Semester 1-6 subject lists printed (see JSON) | same | 2026-12-02 | FOUND | profile curriculum 1 line only | MISSING ON OUR SITE |
| 7 | Project / internship | Sem 6 "Major Project"; "Live Industry Projects"; curated internships via corporate network | same | 2026-12-02 | FOUND | `:697` 'Industry project and virtual internship' | MATCH (broadly; "virtual" not printed) |
| 8 | Learning method | Live classes, virtual labs, Amigo app, AI mentor "Prof. AMI"; campus classes/workshops listed under hybrid learning | same | 2026-12-02 | FOUND | none | MISSING ON OUR SITE |
| 9 | Exam mode | Not on the main BCA page. The university's own Noida BCA page: "Online proctored exams"; all six semesters via "secure remote proctoring" | https://amityonline.com/noida/bca | 2026-12-02 | FOUND | `:623` 'Online' (top-level) | MATCH |
| 10 | Career support | Placement support team, AI resume builder, mock interviews, 1-on-1 career coaching; marketed "100% Placement Assistance" and "450+ Hiring Partners" | same | 2026-12-02 | FOUND | none for BCA | MISSING ON OUR SITE |
| 11 | UGC-DEB 2026-27 | Row 11280: 2026-27, July, Online(OL), Amity University (Uttar Pradesh), BCA (GENERAL). 2025-26 Online row 4391. (Rows 12349/9985 are Amity Rajasthan, a different entity) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | FOUND | approvals UGC DEB | MATCH |

**Counts:** MATCH 5 · DIFFERS 2 · MISSING ON OUR SITE 3 · UNCLEAR 0 · (fee row partial)

## Notes
- DEB lists the Noida programme as "BCA (GENERAL)". The named tracks are marketed as industry-aligned specialisations; the register does not name them.
- The per-semester figure ₹29,200 × 6 would exceed ₹1,75,000; the page itself says the effective semester-wise fee is ₹1,75,000. Recorded as printed; not summed.
- Scholarship "up to 45% on semester fee" appears in JSON-LD as a percentage only; not recorded as a fee.

- Hiring partners are shown as logos only; no employer is named in BCA page text. Any employer list for Amity BCA is NOT PUBLISHED (decision: drop the line).
- The Noida BCA page (amityonline.com/noida/bca) repeats the same fee figures (₹1,54,000 / ₹1,75,000; ₹55,420; ₹29,200; ₹6,927/month).

## Decisions (Rishi rule, 2 Dec: no questions; resolve or decide)
- Fee (MAJOR): note only. Portal prints ₹1,54,000 effective one-time and ₹1,75,000 semester-wise; we show ₹1.75L. No change proposed.
- Exam mode: resolved from amityonline.com/noida/bca (online remote-proctored). MATCH.
- No rows were added to audits/QUESTIONS-FOR-RISHI.md.
