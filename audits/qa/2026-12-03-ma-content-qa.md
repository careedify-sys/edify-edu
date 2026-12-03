# QA: MA content, commit 53a889de (branch claude/ma-enrichment-525406)

**Checked:** 2026-12-03 by qa-checker (independent; did not author the work). Pre-merge, read-only. No build, no server: a `npm run build` was running in the worktree.
**Verdict: FAIL.** Three must-fix items (F1 to F3). Items 1 to 5 pass. Item 6 (heads) and item 7 (FIX-LOG) fail.

## Method

- Guides compared field by field with `audits/verify/ma/{id}.json` and `audits/verify/{id}-online-ma-2026-12.md`, using scratch scripts in the session scratchpad `qa/`:
  - subjects, deb.online, deb rows and every syllabus course title;
  - every number and number-word in prose. An injection test confirmed the number check catches a planted "97 credits".
- All 25 guides were checked structurally. These 12 were also read in full by hand: ignou, symbiosis, andhra, parul, calicut, braou, kiit, mody, bangalore, mdu, jamia-hamdard and jammu.
- Heads: `git archive` trees of 7f33ed04 and 53a889de were extracted to the scratchpad. `generateMetadata` was called with tsx for every MA hub and subject page: 207 paths and 0 errors in each tree.
- Gates: `npx tsx scripts/check-ma-guides.mjs` reported 25 files clean and gate lists consistent.

## Item 1: Facts. PASS

- Every guide source URL appears in its sheet. Every number in guide prose is also in the sheet.
- No guide adds a subject that is missing from its sheet. IGNOU's 14 fragment rows are logged absences.
- Every deb.online flag matches the sheet. No figure in a guide is summed.
- Hosts are official university domains, deb.ugc.ac.in, or university-hosted PDFs.
  - One exception sits in lib/data.ts, not in a guide: the MAHER fee source is on drive.google.com. The sheet records it as a circular linked from online.maher.ac.in.
- Live checks (WebFetch, official pages only). All 5 match the sheet and the guide:
  1. Mody course page: 80 credits; 2+2+1 years; any-stream graduate; Sem 4 groups A/B.
  2. ssodl.edu.in/master-of-arts: 24 months; 50% (45% SC/ST); 30/70 split.
  3. cdoe.uoc.ac.in/ma-history: Digital History "in lieu of project"; 50%; OBC/OEC 5%.
  4. ddebubonline.in/faq: 2 years; Friday to Sunday; recordings; online MCQ, case-study and descriptive exams.
  5. paruluniversity.online MA: ELT and JMC; 2 years; 50/45%; no age limit; exam format not stated.
- Editorial edits to printed course titles (nits, not invention):
  - CCSU History drops "A.D.".
  - CCSU Education Sem 2 drops the printed "Business Environment (BBA-205)".
  - Calicut drops "Comprehensive" before Viva Voce for Political Science, Economics and Sociology.
  - MDU "Pubic Economics" is corrected to "Public Economics".
- PSSOU leaves out the sheet's syllabus lists. This is an omission, not an error.

## Item 2: lib/data.ts fees. PASS

- The 38 changed lines map to 24 small universities. No major university is touched.
- DDU Gorakhpur still reads ₹30,500 (:9668, :9705).
- Every figure equals the sheet's printed figure with its period: Jammu 20,140/yr; Banasthali 48,000/yr plus a one-time fee; Bangalore 17,800 and 17,200/yr; MDU 28,451/yr; MJPRU 10,000/yr; MAHER 12,000/yr; IGNOU 8,200/yr (English); PSSOU 12,820 and 13,720/yr; Calicut 8,400 and 5,250/sem (Scheme B).
- These are totals, as printed: Mody 70,000; DBRAU 24,500; SVU 46,000; CUTN 56,406; BRAOU 30,300.
- `isPerPeriodFee` is true for all 9 per-period records, and the short form carries "per year" or "per semester".
- `getDisplayFee` is not ok for any of the 9 except IGNOU. IGNOU's string is unparsed, so it cannot be summed or sorted.

## Item 3: ma-deb-subjects.ts and valid-urls. PASS

- 92 non-IGNOU entries: each has debOnline false in its sheet.
- The 3 universities with no online MA all have offersOnlineMa false.
- No major university is listed. Note: MUJ International Relations is on our site with no DEB row and is left ungated, which is correct for a major.
- valid-urls: 2060 down to 2010. All 50 removed URLs are gated paths, nothing was added, the order is preserved, and no gated URL remains.

## Item 4: Profiles. PASS

- 38 files: the only key path that changed is programmes.MA, plus Gujarat `.learning`, which is logged.
- The named fixes are present: CCSU has six subjects, PP Savani English and French, Mizoram four subjects, MUJ JMC and Economics, Assam Don Bosco exam, course list and learning, and Gujarat drops "completely online".
- Every MA URL and number is in its sheet, with two minor exceptions:
  - Gujarat cites /Home/Programs, where the sheet row cites the home page.
  - Bharathidasan keeps "proctored" from /examination-guidelines, a decision recorded in the sheet.

## Item 5: Copy quality. PASS (nits)

- No em or en dashes, no filler words or banned openers, no "Edify", no URLs in prose, no fees in guide or profile prose.
- Cross-guide repetition is low: no sentence repeats in more than 3 of the 25 guides. No guide reads templated.
- The roles list carries the template label "Roles are general MA roles, not taken from the university".
- Nits: see F4.

## Item 6: Heads. FAIL

- Exactly 21 titles changed, all IGNOU. Every other title is unchanged and robots changed on exactly the 50 gated URLs. The MA pins carry titles only; there are no description pins.
- **F1:** 5 of the 21 new IGNOU titles now say "UGC-DEB Approved", on subject pages this commit gates as having no online DEB row:
  - /ma/open-learning, /ma/peace-studies, /ma/media, /ma/social-work, /ma/social-welfare.
  - Example: "IGNOU MA Social Work 2026: UGC-DEB Approved". The fallback is app/universities/[id]/[program]/[spec]/page.tsx:59 `const fees = feeExact ?? 'UGC-DEB Approved'`.
  - This is a new false claim, not a frozen one. Other gated titles that say "UGC-DEB Approved" (JNU, GGSIPU, KIIT, MDU, MJPRU, MAHER) predate this commit and sit under the freeze.
- **F2:** the head descriptions put a one-subject fee on subjects the university does not run online:
  - Jammu: ₹20,140, labelled "MA English" in the data, appears on 6 gated pages.
  - MAHER: ₹12,000, English only, appears on 6 gated pages.
  - MDU English (ODL only) gets the online ₹28,451.
  - Banasthali Psychology and Public Administration get ₹48,000.
  - Mody (Journalism only) was kept out of the head for exactly this reason (lib/seo/c05-head-freeze.ts:107-109). Jammu and MAHER were not.

## Item 7: FIX-LOG. FAIL

- Entries with a WHY exist for: the lead decisions, QA F1/F2, data fact fixes, profiles, and the module.
- **F3:** there is no entry for the 25 data/ma-guides files: which 25, the humanizer pass, the edits to course titles, the PSSOU syllabus omission, and the MAHER Drive source.

## Must-fix

- **F1** `lib/seo/ma-factfix-head-pins.ts` (or `app/universities/[id]/[program]/[spec]/page.tsx:59`): give the 5 IGNOU gated subject pages a title with no DEB claim, for example "IGNOU MA Social Work 2026 | edifyedu.in".
- **F2** `lib/seo/c05-head-freeze.ts:107-109`: add university-of-jammu-online and meenakshi-academy-higher-education-online to MA_HEAD_SUBJECT_FEE, or drop the fee token from the head on any gated MA subject page. That also covers MDU English and Banasthali.
- **F3** `audits/FIX-LOG.md`: add an entry for the 25 guide files with the WHY and the editorial decisions above.
- **F4 (minor)** copy:
  - data/ma-guides/university-of-calicut-online.json:96: missing space in "50%.Economics".
  - data/ma-guides/bangalore-university-online.json:7: "at weekends", where the source says Friday to Sunday.
  - data/ma-guides/jamia-hamdard-online.json:146: "few online lists carry" is an unsourced comparison.

## Re-verify of a53693ce (F1 to F4). PASS

- **Method:** generateMetadata was called for every university and programme hub plus every spec path: 2,171 paths, 7f33ed04 against a53693ce. Each tree had 11 errors, and they were identical in both. A second run of 7f33ed04 gave 0 diffs, so the output is deterministic.
- **F1: PASS.** MA titles differ on exactly 21 paths, all of them IGNOU. 111 gated MA paths were checked and none gained "UGC-DEB Approved". The 5 IGNOU gated pages now read "IGNOU MA {Subject} 2026 | edifyedu.in".
  - The 16 gated titles that still say "UGC-DEB Approved" (JNU, KIIT, GGSIPU, MDU, MJPRU and MAHER subject pages) are unchanged from 7f33ed04. They are frozen pre-existing titles, not new claims.
- **F2: PASS.** Across the 111 gated MA hub and subject paths, 0 descriptions contain a ₹ figure. Robots changed on exactly 50 paths.
- **Non-MA heads: PASS.** The generic [program] route shows 5 non-MA diffs: arka-jain /mba plus 3 specs, and CSJMU /mba. These are artefacts of the harness, not changes on the site. Production serves /mba, /bba, /bca and /mca from their own routes (app/universities/[id]/mba etc.), and at 7f33ed04 those routes already applied the C04 description pins that now show through the generic route. No BBA, MCA, B.Com, M.Com, BA, MSc or BSc head changed.
- **F3: PASS.** The guides entry sits at the top of audits/FIX-LOG.md. It gives the WHY and the editorial choices: CCSU BBA-205 and "A.D.", Calicut, the PSSOU syllabus, and the MAHER source.
- **F4: PASS.** Three changes are in: Calicut spacing, Bangalore now says "from Friday to Sunday", and the Jamia comparison is removed. check-ma-guides: 25 files clean.
- **Overall: PASS** for merge, subject to the build and pre-commit gates.
