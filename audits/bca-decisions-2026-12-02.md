# BCA fact decisions (2 Dec 2026)

Rishi, 2 Dec: no questions for him. Get the data from the official sites with the scrapers, confirm it, and apply it.
These are the decision rules that resolve the Q-BCA rows from chunks b00-b04. Each value comes from the verify sheets in audits/verify/*-online-bca-2026-12*.md and audits/verify/bca/*.json. A resolution re-scrape on 2 Dec fills the retryable gaps.

## Standing rules
- **R1 Exam mode.** BCA pages print an exam mode only when an official source states it for the BCA (or for the university's online programmes in general), recorded in the guide. Otherwise they print the neutral examUnknownLine. "Online" stays off BCA pages where nothing backs it. This rule covers Q-BCA-B02-2/4/5/7, Q-BCA04-8/13, Q-BCA-B03-5, Q-BCA01-7/12/14/16/19. IGNOU and CSJMU hold exams offline: print that, sourced.
- **R2 Small-university fees.**
  - Print the fee the university publishes, in the form it publishes it: total, per year or per semester, never a sum we worked out. Use the existing per-period fee mechanism in lib/fee-plans.ts / lib/data.ts (the Q85 template for per-period hubs) and keep every fee gate as it is.
  - When no official figure exists, the unsourced figure must stop printing on BCA pages through an existing suppression path. Where a gate makes a fee removal impossible without weakening it, suppress the display instead of editing the gate, and note it in FIX-LOG.
- **R3 Major-university fees** (the 28 Nov list of ~33): never change them. Each portal difference is recorded in FIX-LOG as a note: Yenepoya, Sharda programFees, Vignan, KL, CU, Manav Rachna, SRMIST, GLA, Graphic Era, Uttaranchal, plus anything from b00.
- **R4 Specialisations.**
  - Any specialisation the official BCA page does not offer leaves programDetails['BCA'].specs. This applies to majors too, because specs are a non-fee fix.
  - A removed spec URL must 301 to the BCA hub (or to the matching official spec) through the existing spec-redirect mechanism, never a bare 404. Use lib/redirects.json or the middleware edge rule; a route redirect() is a meta-refresh 200 (see the soft-404 memo).
  - "General Management" on a BCA is always wrong.
  - Content freeze: no NEW spec URLs. An official spec missing from our list is shown as text in the guide only.
- **R5 Template lines with no source.** "Industry project and virtual internship", topCompanies, BCA roles, forWho, "Recognised for corporate hiring", "Live sessions on weekends..." and similar lines are hidden on BCA pages (P0 cleanup). This covers Q-BCA01-1/5/10/17 and Q-BCA-B03-3. Where the university prints its own project or internship facts, the guide states them, sourced.
- **R6 Online status (the UGC-DEB register is the authority, fetched 2 Dec, mode column).**
  - A university with no Online(OL) BCA row for 2026-27 gets the BCA hub and BCA spec pages gated, using the same per-programme DEB-doubt gate the MBA chunks used: noindex, no approval claim, plus a status line saying the register lists no online BCA for 2026-27.
  - Gated: gls-university-online (last online row 2025-26), shobhit-university-online (no row in any year, application only), madurai-kamaraj-university-online (ODL only), karnataka-state-open-university-online (ODL only).
- **R7 No BCA at all.** university-of-mumbai-online offers no BCA in any mode (CDOE lists BSc IT/CS and MCA; there is no DEB BCA row in any year). BCA comes off its programme list, and /universities/university-of-mumbai-online/bca plus its spec URLs 301 to /universities/university-of-mumbai-online through the edge redirect mechanism. Q-BCA04 Mumbai.
- **R8 Conflicting official figures.** Where two official figures conflict, the fact is not printed: credit totals for CHARUSAT (145 vs 132) and Bharati Vidyapeeth (165/120/160), Yenepoya live vs recorded classes, and the HITS exam-fee line.
- **R9 Blocked or unpublished.** When no official source can be read, the fact is not published and no guide is written for that university. The unsourced site values are handled by R2 and R4: KSOU, MATS, Mody and Srinivas, unless the resolution scrape finds another official domain.
- **R10 Hub content JSONs.** Remove false lines from lib/data/page-content/{id}-bca.json and correct them to the official fact:
  - DBRAU and Swami Rama "fee not published" lines;
  - the unsourced 4-year "postgraduate and doctoral eligibility" line (Swami Rama, Srinivas);
  - Mohan Babu "newly recognised";
  - Silver Oak "6 programmes".
  Never add JSON for a hub that has none: that flips indexing.
- **R11 Hindustan.** The online BCA exists (three 2026-27 OL rows). Its existing hub gets the printed per-year fee (Rs 39,000 a year) plus a guide, with specs shown as guide text only and no new spec URLs (content freeze).
- **R12 Mysore eligibility.** Print the programme-section and prospectus rule (a maths/CS-type elective at 12th). It appears in two places; the FAQ's "any stream" appears once. GGV age limit: use the more recent dated document.
- **R13 Manav Rachna (HONS.) register row.** Nothing is printed about Honours; the portal sells the 6-semester BCA. Note only.
- **R14 Vignan Data Science.** Keep the spec only if the brochure lists it as a BCA elective (resolution scrape item 9). Otherwise R4.

## Q-row bookkeeping
When the fixes land, delete each resolved Q-BCA row from audits/QUESTIONS-FOR-RISHI.md and record its resolution in FIX-LOG. Keep only rows that no official source can settle.
