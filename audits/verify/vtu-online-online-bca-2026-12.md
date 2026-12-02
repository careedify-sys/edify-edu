# Verify: vtu-online (Visvesvaraya Technological University), online BCA

**Scope:** online BCA only · **Checked:** 2026-12-02 · **Checker:** fact-checker (BCA chunk b01) · not a MAJOR university
**Site record:** `lib/data.ts:3089-3160` (BCA block `:3147-3156`; no `officialUrl`); no profile JSON
**Official sources read today (Obscura `--obey-robots`):** https://onlinedegree.vtu.ac.in/online-bca-in-data-analytics.php and https://onlinedegree.vtu.ac.in/online-bca-in-data-sciences.php. Found via a domain-restricted search on vtu.ac.in.
**Robots:** onlinedegree.vtu.ac.in/robots.txt returns HTTP 500. After noticing, nothing more was fetched from that host (no fee page, no syllabus PDF).
**Regulators:** UGC-DEB register copy 2026-12-02 (rows sit under "Visveswaraiah Technological University"; the filtered BCA csv missed them).

| # | Fact | Official source says (quotes 15 words or fewer) | Source URL | Checked | Status | Site now | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | Official BCA pages | Two degrees: BCA (Data Analytics) and BCA (Data Science) | https://onlinedegree.vtu.ac.in/online-bca-in-data-analytics.php | 2026-12-02 | FOUND | no officialUrl | MISSING ON OUR SITE |
| 2 | Fee | No fee printed on either BCA page | same | 2026-12-02 | NOT FOUND | `:3149` '₹101K – ₹101K' | UNCLEAR (no official source) |
| 3 | Duration | "duration : 03 Years" | same | 2026-12-02 | FOUND | `:3150` '3 Years' | MATCH |
| 4 | Eligibility | Passed "10 + 2 / Diploma of any stream / Any Equivalent Certificate to PUC" | same | 2026-12-02 | FOUND | `:3106` record-level 'Graduation with 50% marks' | DIFFERS (record level) |
| 5 | Specialisations | Data Analytics; Data Sciences (separate degrees) | same | 2026-12-02 | FOUND | `:3148` ['Data Analytics', 'Data Science'] | MATCH |
| 6 | Curriculum | Sem 1-3 common; Sem 4-6 differ by degree; labs each semester (see JSON) | both pages | 2026-12-02 | FOUND | none | MISSING ON OUR SITE |
| 7 | Project / internship | Mini Project (Sem 5); Internship and Seminar, Project Work (Sem 6) | both pages | 2026-12-02 | FOUND | `:3154` 'Industry project and virtual internship' | MISSING ON OUR SITE (detail) |
| 8 | Learning method | Not stated | both pages | 2026-12-02 | NOT FOUND | not shown | MATCH (no claim) |
| 9 | Exam mode | Not stated | both pages | 2026-12-02 | NOT FOUND | `:3100` 'Online' | UNCLEAR |
| 10 | Career support | Not stated; no employers named | both pages | 2026-12-02 | NOT FOUND | `:3153` TCS, Infosys, Wipro, HDFC Bank; `:3151` management roles | DIFFERS (unsourced) |
| 11 | UGC-DEB 2026-27 | Sr 12498 BCA (DATA SCIENCES) and Sr 12499 BCA (DATA ANALYTICS), 2026-27, July, Online(OL). 2025-26 Sr 893/894 Online(OL) | https://deb.ugc.ac.in/Home/HEI_Prog_List | 2026-12-02 | FOUND | approvals 'UGC DEB' | MATCH |

**Counts:** MATCH 4 · DIFFERS 2 · MISSING ON OUR SITE 3 · UNCLEAR 2

## Notes
- The page says VTU is "UGC and NAAC accredited" to offer the degree; not recorded as a fact, since the DEB register is the source for entitlement.
- No fee source was found, so no FIX is proposed even though VTU is not MAJOR.

## Questions
- No fee on the BCA pages, and the portal's robots.txt returns 500 so its fee page was not read. Where does ₹101K come from? https://onlinedegree.vtu.ac.in/online-bca-in-data-analytics.php

## Resolution (2 Dec)

Method: onlinedegree.vtu.ac.in was treated as disallowed (robots.txt HTTP 500). vtu.ac.in (robots allows) was read with a plain GET. The notification PDF is a scan, so it was rendered to images and read visually.

| # | Fact | Resolved value (as printed) | Source URL | Checked | Status | Site now (file:line) | Verdict |
|---|---|---|---|---|---|---|---|
| R1 | Online fee notification | VTU Notification Ref VTU/MYS/VTU-COE/2023-24/2692, dated 26 Aug 2023, "Fee Structure for Online Degree Programmes for UG, PG and PG Diploma Online Programmes". Table "Undergraduate: BBA / BCA" | https://vtu.ac.in/en/2023/08/31042/ ; https://vtu.ac.in/wp-content/uploads/2023/08/Notification-2692.pdf | 2026-12-02 | FOUND (dated Aug 2023) | `lib/data.ts:3149` '₹101K – ₹101K' | FIX (not printed; show per-year totals as printed) |
| R2 | BCA rows | Registration Fee 450/- (I Year); Application Fee 300/- (I Year); Convocation Fee 1500/- (I Year); Academic fee 22,500/- each year; Exam Fee 1500/- each year; Marks Card Fee 1000/- each year. "Total fee Payable (Indian Students)": I Year Rs. 27,250/-; II Year Rs. 25,000/-; III Year Rs. 25,000/-. No course total printed | https://vtu.ac.in/wp-content/uploads/2023/08/Notification-2692.pdf | 2026-12-02 | FOUND | as above | FIX |
| R3 | Newer notice? | None found for online programmes. The 6 Nov 2026 notice (Ref VTU/BGM/Aca-Circulars/2026-27/4474, "Registration and other fee ... for BBA and BCA programmes") lists college admission and registration charges totalling 5,010 / 5,020. It is not an online-degree fee and was not used | https://vtu.ac.in/en/2026/11/41984/ | 2026-12-02 | FOUND (not online) | n/a | n/a |

The Questions above are closed by this resolution (Rishi rule, 2 Dec: no rows in QUESTIONS-FOR-RISHI.md). Flag the 2023 date next to any fee shown.
