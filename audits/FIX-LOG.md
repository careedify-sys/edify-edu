# Fix log

## 2026-12-02 · BCA fact fixes A+B+C: fees, specialisations, online status (branch claude/bca-enrichment-8ae5aa, local only, not pushed)

- **Why:** the 2 Dec BCA verify sheets (audits/verify/<id>-online-bca-2026-12*.md, audits/verify/bca/<id>.json, their
  "Resolution (2 Dec)" tables) and audits/bca-decisions-2026-12-02.md (R2, R4, R6, R7) found BCA pages printing fees
  the universities never publish (placeholder ranges, our own 3 x yearly sums, an ODL prospectus fee), specialisations
  no university offers ("General Management" on 13 BCAs, a 6-item template cloned across Jamia, Graphic Era, CSJMU,
  Mody and SAGE), and four BCAs with no online entry in the UGC-DEB register for 2026-27.
- **A. Fees (small universities only, printed as published, never summed)** in lib/data.ts feeBreakdown.bca:
  - Totals: Mangalayatan ₹70,000 all inclusive (:1425, https://www.muonline.ac.in/courses/bca); Dr B.R. Ambedkar
    ₹63,500 (:10629, https://www.dbrauagracdoe.com/online-bca.html); Swami Rama ₹97,000 regular, ₹89,000 yearly,
    ₹85,000 one-time (:10906, https://srhuonline.com/fee-structure.html); Mysore ₹52,875 whole programme (:4031,
    https://www.uni-mysore.in/online-bca-degree-program); GGV ₹1,47,200 (:3627, https://www.ggu.ac.in/cdoe-programs);
    SRM Sikkim ₹1,17,000 total, ₹19,500 per semester (:6678, https://degree.onlinesrm.in/srmus-online-bca); Shobhit
    ₹75,000 for 3 years, with exam ₹3,000 a year and admission ₹500 as feeExtras.bca (:5717, https://shobhit.online/bca/).
  - Per period, no total: DBAOU ₹7,500 per semester (:3717, https://baouonline.edu.in/index.php/fees-structure);
    Gujarat ₹13,125 first year and ₹12,000 a year after, duration '4 Years' (:4205, :4220,
    https://online.gujaratuniversity.ac.in/pdf/National_Fees%20Structure_GU.pdf); CHARUSAT ₹50,000 per year (:4285,
    https://charusat.online/programs/bca.html); VGU ₹44,000 per year (:4648,
    https://vgu.ac.in/centers-and-cells/centre-for-distance-and-online-education); Jamia ₹16,500 per semester,
    admission and exam included (:8240, Prospectus 2026 p.21); SPPU tuition ₹43,720 per year, with exam ₹3,940 a year
    and registration ₹1,000 as feeExtras.bca (:6597, https://www.cdoe.sppuef.in/BCA-Online); ADBU ₹25,000 per
    semester, duration '3 Yrs' without "max 5" (:5901, :5975,
    https://dbuniversity.ac.in/dbucdoe/assets/pdf/documents/PPR/BCA.pdf); Hindustan ₹39,000 per year and ₹19,500 per
    semester (:3560, https://code.hindustanuniv.ac.in/bca/) plus a new programDetails.BCA block with no specs (:3593).
    Its exam fee is self-contradictory on the page and is not printed.
  - getFeeExtras (lib/fees.ts) and the feeExtras type now take a bca key.
  - Suppressed (no official figure): GLS, Mody, SAGE, MATS (₹90,000 was our 3 x ₹30,000; its feeBreakdown.bca line
    is deleted), CSJMU (₹17,000 is the ODL prospectus), VTU (2023 notification only), KSOU. Mechanism: the existing
    DRIFT_PAIRS suppression in lib/fees.ts getExactFee. pd.fees strings are unchanged, so check-fee-baseline and hub
    indexing (feeOk) do not move.
  - components/FeeBreakdown.tsx: NO_UNSOURCED_BCA_FEE_COMPONENTS and noUnsourcedFeeComponents(id, program). None of
    the new-fee universities' BCA pages names a lending partner or says study material is included, so those template
    lines stay off their BCA pages only. DBRAU and SRHU were already in NO_UNSOURCED_FEE_COMPONENTS.
  - SRM Sikkim feeMin ₹1,10,000 is the MBA total (onlinesrm.in/mba), not a BCA figure, so it stays.
- **Majors: no fee changed. Portal differences for Rishi (sources in each sheet):** Amity one-time ₹1,54,000 vs our
  ₹1.75L; Amrita tuition ₹1,41,000 vs ₹165K; CU ₹1,86,000 / ₹1,39,500 early bird (3 certificates ₹1,99,998 /
  ₹1,49,999) vs ₹1,77,000; GLA prints parts only (tuition ₹88,500, exam ₹9,000, one-time ₹500 and ₹1,800) vs our sum
  ₹99,800; Graphic Era ₹32,500 a year vs ₹45K-₹108K; JAIN ₹1,20,000 / ₹1,50,000 vs ₹135K; KL ₹91,500 (₹52,500 at 50%
  concession) vs ₹79K; LPU lump sum ₹1,11,360 not rendered; Manav Rachna lump sum ₹1,51,400 vs ₹150K; Parul ₹80,000
  lump sum vs ₹1,10,000; Shoolini ₹1,35,000 regular / ₹96,000 offer vs ₹90K-₹110K; SRMIST ₹1,29,000 tuition (exam
  extra) vs ₹1.50L; UPES handbook ₹1,69,999 vs ₹1,50,000; Vignan ₹36,000 a year (brochure) and Data Science page
  ₹1,10,000 vs ₹1,21,000; Yenepoya ₹66,000 total (₹22,000 a year) vs ₹105K-₹120K; Sharda programFees.bca 120000 vs
  printed ₹1,35,000, registration ₹500 and exam ₹3,500 a year extra; Bharati Vidyapeeth Honours ₹1,72,000 not shown;
  Uttaranchal's other payment plans not shown.
- **B. Specialisations (R4), lib/data.ts programDetails.BCA.specs:** removed "General Management" from DSU (:955),
  Galgotias (:1946, 'Elective-based' kept), Symbiosis (:2169), Sharda (:2460), CU (:3065), Integral (:3201), DBAOU
  (:3757), Mysore (:4085), CHARUSAT (:4331), MMU (:4515), Shobhit (:5771) and SRM Sikkim (:6743); LPU all three
  (:818); Shoolini Web Development and Cloud Technology & Information Security (:1602); Vignan Data Science (:2550);
  GGV 'Computer Science and IT' (:3663); GLS all three (:4414); VGU UX Design and Data Science (:4702, current CDOE
  card "AI, Cloud, Blockchain"); ADBU 'Computer Science and Information Technology' (:5973); SRMIST Data Analytics
  (:7587); GLA the '– Data Science' and '– Financial Technology & AI' tracks (:7966); the cloned 6-item template on
  Jamia (:8272), Graphic Era (:8661), CSJMU (:9510), Mody (:10072) and SAGE (:10165); IGNOU 'Computing & Information
  Technology Foundation' (:10323). No spec added (content freeze), no slug renamed.
  - Kept and noted: MUJ (Rishi's chart), UPES (sources conflict), Yenepoya 'Animation and Graphic Design' (portal says
    Multimedia and Animation, wording only), JAIN and Amity wording differences, Amity 'Computer Applications' (JSON
    general:false), Galgotias 'Elective-based', KSOU and Srinivas (unreadable). MATS keeps its six specs as the brief
    says (site unreadable), although they are the same clone as Mody and SAGE; flagged for Rishi.
  - Retirement, as C01: every removed slug is in lib/data/spec-slug-consolidation.json "retired" (27 pairs), so
    manifest rows and aliases no longer resolve. lib/data/redirects.json (the C00 mechanism, loaded by next.config.js): 187 permanent
    redirects (permanent: true, so 308, the same status C01 uses) to the BCA hub, one per URL that served a page or a 308 before (old vs new lib/data/spec-allowlist.json).
    Shoolini /bca/web-development would otherwise 308 to full-stack-development through a rescue rule; the redirect
    sends it to the hub. valid-urls.json, the programme allowlists and the spec allowlist were regenerated by the
    prebuild chain and scripts/build-spec-allowlist.mts only. programs-manifest.json loses exactly the 52 bca rows of the removed specs
    (backfill-manifest-from-data); EOL-only rewrites of other generated files were reverted.
- **C. Online status (R6, R7):**
  - GLS and Shobhit BCA: MODE_UNVERIFIED_PROGRAMMES in lib/seo/mode-unverified.ts (the C02 Shobhit-MBA mechanism),
    with a register sentence (GLS last Online BCA row 2025-26; Shobhit none in any year).
  - Madurai Kamaraj and KSOU BCA: lib/data/mode-unverified-programmes.json (C04), status "The UGC-DEB register lists no
    online BCA for 2026-27; it lists the BCA under Open and Distance Learning only."
  - bca/[spec] robots now use shouldIndexProgramme(u.id, 'BCA') (was shouldIndexUniversity), so gated BCAs take their
    spec pages out with the hub. BCAProgramSchema is emitted only when shouldIndexProgramme is true, as MBA C02 does,
    and no longer prints "0+ specialisations".
  - University of Mumbai: 'BCA' out of programs in lib/data.ts (:8863), lib/data-slim.ts and data/fees-hub-data.json;
    next.config.js permanently redirects (308) /universities/university-of-mumbai-online/bca and /bca/:spec* to the profile.
- **Heads unchanged:** lib/seo/bca-factfix-head-pins.ts pins the 840bb450 title and description of 71 paths (BCA hubs,
  BCA spec pages, and profiles whose spec count or programme list moved), applied through applyHeadPin, which the BCA
  hub and spec routes now call. headView (lib/seo/c05-head-freeze.ts) drops the new feeBreakdown.bca for the 15
  new-fee universities, so the BCA fee token and the /fees head count read the record as before. Robots read the real
  record.
- **Intended head changes:** noindex on the GLS, Shobhit and KSOU BCA hubs and KSOU's spec page; the Hindustan BCA hub
  now renders (noindex, it was a not-found shell) because the brief adds its programme block. Its derived description said "4+ specialisations"
  (a template fallback, false), so the pin file gives it a description with sourced facts only; title unchanged.
- **Checked on a local build (next start):** Mumbai /bca and /bca/general, jamia/bca/data-science, LPU
  full-stack-web-development, Shoolini web-development, CU general-management and VGU ux-design return 308 to the
  hub or profile; GLS, Shobhit and KSOU BCA hubs carry noindex with the register sentence; MKU BCA stays 404 as before;
  fee rows read as published on Mangalayatan, DBRAU, SRHU, Mysore, Gujarat, Jamia and SPPU, with no lender or study
  material line; MATS prints no fee row.
- **Gate:** check-sitemap-lastmod blocked the first commit attempt because the GLS BCA hub left the sitemap. Rebuilt
  data/sitemap-lastmod.json with scripts/build-sitemap-lastmod.mjs (one row removed); no gate changed.
  check-spec-rescue then blocked the second attempt: 8 retired spec URLs were still in valid-urls.json because the
  Excel Programs sheet carries them and build-valid-urls.js drops only redirect sources listed in
  lib/data/redirects.json. The 186 redirects moved there from a next.config.js block (same rules, same 308); the
  prebuild chain then dropped the 8 URLs, 2 /programs/bca spec URLs no university offers any more, and their
  Excel manifest rows. No gate changed.
- **LPU /bca/ai:** found on the local build as an indexable spec page from an Excel manifest row, although LPU's
  programme data lists no BCA specialisation. Retired and redirected to the hub like the other three LPU slugs (187
  redirects in all).
- **data/fee-mismatch-baseline.json:** the hook lowered it (totalSuppressed 197 to 196, rule4b 38 to 36) because the
  fixes removed suppressed placeholder rows. It only went down.
- **Gate:** check-url-canonical-map blocked the third attempt (map stale). Rebuilt lib/data/url-canonical-map.json
  with scripts/build-url-canonical-map.mts: 77 BCA entries for the retired slugs removed, nothing added or changed.

## 2026-12-02 · BCA P0 cleanup: unsourced hirers, MBA roles and copy, exam mode and eligibility on BCA pages (branch claude/bca-enrichment-8ae5aa, local only, not pushed)

- **Why:** audits/bca-inventory-2026-12-02.md (sections 2-4, P0 list) found every BCA hub and spec page printing
  unsourced or wrong-programme text: "Top Hiring Companies" with an alumni/placement line on 45 records, MBA roles on
  16, MBA-written u.forWho lists, MBA/MCA spec copy with unsourced statistics (150,000+ cloud deficit, cyber-attack
  ranking, McKinsey/BCG hiring through the 'data analytics' alias), weekend live sessions in the FAQ and its FAQPage,
  "recognised for corporate hiring" on 40 hero lines, and a legacy syllabus that dropped semesters 5-6. No BCA page
  printed eligibility, although 31 profiles hold a sourced value. Rishi's sources-only rule (R1 in
  audits/bca-decisions-2026-12-02.md): a BCA page prints an exam mode only from a guide with a source; the
  fact-checkers found "Online" unbacked or wrong for most BCA universities (IGNOU and CSJMU hold exams offline).
- **What (BCA only; every change branches on program === 'BCA'):**
  - TopHirers and BeyondAdmissionSection no longer render on BCA hubs (UniProgramBody) or BCA spec pages (UniSpecBody).
  - SectionPlacements: no roles list and no "roles across management, operations, finance" fallback on BCA.
  - SectionWhoCanApply gets hideLists on BCA, so u.forWho/u.notFor never render; with no programme eligibility the
    card drops out and BcaEligibilityBlock takes its place.
  - Eligibility: new BcaEligibilityBlock (components/BcaGuideSections.tsx) in the admission slot of every BCA hub and
    spec page: the guide's eligibility, else the profile's programmes.BCA.eligibility with a SourcesNote, else a
    neutral line ("sets the Class 12 (10+2) requirement ... confirm the stream, subject and minimum-marks rule"), no
    percentage. The hub FAQ eligibility answer follows the same order (bcaEligibilityAnswer). u.eligibility and the
    "Any Bachelor's degree with minimum 50%" fallback stay MBA-only. Profile values are checked by
    validateBcaProfileEligibility: placeholders ("NOT FOUND") and reviewer notes are refused, source must be an
    official domain. Result: 30 profiles print, 3 refused (Amity and Mohan Babu "NOT FOUND", UPES "(asterisked)").
  - Exam mode: optional guide section examMode {value, source} (lib/bca-guides.ts, validated like the others, max
    one sentence and 120 characters). bcaExamLine prints it, else examUnknownLine(u). Used by the hub FAQ, the spec
    FAQs, SectionClasses, SectionExams, QuickFactsCard (no Exams row without a guide value), ComparisonTable (no
    "Online Exam" tick on BCA) and SectionAbout (no exam clause on BCA). u.examMode never prints on a BCA page.
  - Spec copy: lib/content.ts getBcaSpecContent, used by UniSpecBody for BCA instead of getSpecContent/getSpecFallback.
    Only data science, cloud computing, cybersecurity and artificial intelligence; an alias counts only when the
    page's spec name carries the subject word (no Full Stack, Software Engineering, Information Systems, Data
    Analytics or General Management match); keeps the topic list and an overview with no programme name, figure or
    superlative; drops whyChoose, careers, certifications, companies and salaries; no fallback. MBA entries unchanged.
    The "Skills You'll Build" heading reads "Topics in {spec}" on BCA.
  - Hidden template lines on BCA: "Live sessions on weekends, recordings available 24/7" (spec FAQ and FAQPage, now
    the counsellor line), "recognised for corporate hiring" (UniHero strips the clause), the capstone exam item and
    the capstone clause in SectionAbout, "Mobile apps available for on-the-go learning", "live sessions start within
    7 days" (AdmissionSteps uses the existing neutral step). The spec syllabus FAQ no longer lists generic skills as
    the university's syllabus.
  - lib/syllabus.ts: BCA legacy MASTER_SYLLABUS rows keep sem5/sem6, rejoin "&amp |" splits, drop "standard ...
    subjects" filler, and a row with a "Not Mentioned" cell is withheld whole (MMU now shows the request card).
  - lib/university-profiles.ts: the comment that said the hub prints eligibility from lib/data.ts is corrected.
  - scripts/check-bca-guides.mjs: 5 injected examMode defects, 6 refused profile eligibility values, 3 accepted
    controls, exam-line and eligibility-answer helper checks; the plain run reports which profile values print.
- **Proof:** self-test "71 injected defects caught, 2 warnings raised, 10 reader-safe controls accepted, fee leak
  blocked, page helpers OK, 6 bad profile eligibility values refused". Build exit 0. Baseline diff (scratchpad
  diffpages-joined.mjs, which also joins the RSC script-push boundaries that split a chunk hash): 16 of 16 files
  IDENTICAL for Amity MBA, MUJ MBA, Amity MBA business-analytics, JAIN MBA, JAIN BBA, Amity BBA, MUJ MCA, LPU MCA
  (html and rsc). The plain normaliser differed only on the Amity and MUJ MBA html, at a page-chunk hash split across
  two pushes (UniHero is a client component, so its bundle hash changed). A scan of all 199 prerendered BCA pages
  (visible HTML plus JSON-LD) finds none of the 24 banned strings; the same scan on the 8 pre-change baseline BCA
  pages hits 17 of them. Eligibility block on 196 of 199 (the other 3 are the mode-unverified Hindustan, Madurai
  Kamaraj and Mumbai hubs, which render no admission section).
- **Not done / for Rishi:** H1 wording unchanged by rule: hubs "Online BCA {year}: Fees, Placement, Syllabus &
  Reviews" (UniHero), spec pages "Online BCA in {spec}: Syllabus, Fees & Career Outcomes {year}"; neither page holds
  placement data or reviews. Schema unchanged: hubs carry 2 BreadcrumbList plus EducationalOccupationalProgram
  (bca/page.tsx) and Course (SchemaBlock). Still on BCA pages: the other careerOutcome strings ("builds IT
  fundamentals for entry-level software careers", "accepted for MCA admission and IT entry-level roles", SRMIST
  "with a focus on Data Science modules"), the 7 hub content-JSON FAQs (R10), RedFlags/HonestVerdict templates,
  "No entrance exam required for most programs", the spec FAQ "identical to an on-campus degree", SectionAbout "live
  and recorded sessions", and the MBA roles/careerOutcome strings inside the UniHero client props in the RSC payload
  (not visible text; trimming the props would change every MBA page). The topCompanies and roles data in lib/data.ts
  are untouched; only rendering stopped.

## 2026-12-02 · BCA guide pipeline: data/bca-guides, BcaGuideSections, check-bca-guides gate (branch claude/bca-enrichment-8ae5aa, local only, not pushed)

- **Why:** the BCA inventory (audits/bca-inventory-2026-12-02.md) found 57 BCA hubs and 142 spec pages that hold
  no eligibility, no syllabus and no specialisation detail, with 72-85% of their text shared word for word. The
  fact-checkers are writing official-source verify sheets per university (audits/verify/<id>-online-bca-2026-12.md,
  audits/verify/bca/<id>.json). This adds the place those facts go and the gate that keeps them honest, without
  touching any page that has no guide file.
- **What:**
  - lib/bca-guides.ts: loader and validator for data/bca-guides/<id>.json (sections overview, structure, syllabus,
    learning, specialisations, eligibility, fit, careers, faqs; each optional). Lossy at runtime, blocking in the gate.
    Text rules reuse every lib/university-profiles.ts rule through a new export, sharedProfileTextProblem (no NAAC
    grade and no MATCH-backed body on record, so any NAAC/AICTE/NBA mention fails), plus package/CTC/LPA/per annum
    figures, placement percentages, job promises, the old brand name, Furthermore-style starters and paragraph length
    (4 sentences; spec text and FAQ answers 3). Sources must sit on the university's own domains (profile
    officialSite/onlinePortal/programmes.*.pageUrl, lib/data.ts officialUrl, or an officialDomains entry that the
    verify sheet names) or on deb.ugc.ac.in, ugc.gov.in, naac.gov.in. Specialisations must be in lib/data.ts
    programDetails.BCA.specs unless flagged notOnSite (text only, no link, listed by the gate). Duration must agree with
    lib/data.ts. Fit bullets must name a section the file has.
  - components/BcaGuideSections.tsx: one block per section, each ending with the profile SourcesNote (date and plain
    domains, no links). Learning and career support carry "As stated by the university".
  - UniProgramBody (BCA hubs) and UniSpecBody (BCA spec pages, generic branch only): every block rides in a
    commented "[BCA guide slot]" through withBca(), the same no-extra-children contract as withProfile(). The guide
    syllabus renders only when the hub has no manifest syllabus. Guide FAQs append to the FAQ list (deduped on question
    text) and so reach the one FAQPage that FAQBlock emits. Hidden where the content JSON is hidden: mode-unverified
    university, programme doubt, delivery unconfirmed.
  - Duplicate rule: on a BCA hub with a guide, the profile's "curriculum notes" give way to the guide's learning
    section and the profile's career list gives way to careers.support (foldProfileForBcaGuide). Suppressing rather than
    folding means one fact never shows twice, and the profile sources note is recomputed from what is left.
  - scripts/check-bca-guides.mjs with an in-memory self-test (66 injected defects, 2 warnings, 10 controls), wired into
    .husky/pre-commit after check-university-profiles. Fixture: scripts/fixtures/bca-guides/jain-university-online.json
    ("fixture": true, which the gate refuses under data/).
- **Proof:** a baseline build before the change and a build after it, with no guide files, gave identical HTML and RSC
  for 3 non-BCA hubs, 3 BCA hubs and 3 BCA spec pages once the buildId and asset hashes were normalised.
- **Not done here:** no real data/bca-guides files (the writers make them from the verify sheets). No titles, metas,
  robots or canonicals changed.

## 2026-12-02 · Integ final QA fixes: unsourced fee template lines, Hindustan internal notes (branch fix/integ-final-qa, local only, not pushed)

- **Why:** the final integ QA (audits/qa/2026-12-02-integ-final.md) failed F1. C05 gave CUTN, Dr BR Ambedkar,
  SRHU and Atlas their first MBA fee, so FeeBreakdown's template lines started rendering on 9 pages:
  "Payment is accepted semester-wise or in full. EMI available through lending partners." and a
  "Study Material: Included (digital)" row. No source backs them. CUTN names no EMI or lender and charges study
  material at Rs 2,000 a semester with no format; the Dr BR Ambedkar sheet says EMI "None published", so the line
  contradicted our own sheet; SRHU and Atlas sheets say nothing on study material.
- **What:** the four ids (checked against lib/data.ts) join NO_UNSOURCED_FEE_COMPONENTS in components/FeeBreakdown.tsx.
  The fee rows still render; the lede now says to confirm the payment schedule with the counsellor. No new sourced
  line was added (Atlas's sourced no-cost EMI stays out for now). Side effect, intended: CUTN and Dr BR Ambedkar have
  a feeBreakdown with no modes, so hasNoPublishedPaymentPlan is now true and the admission step says "Pay the fee as
  listed by the university" instead of a semester-wise/EMI claim. SRHU (modes) and Atlas (perSemester) keep the
  generic step.
- **Why (advisory):** the Hindustan profile faculty table printed internal research notes as copy:
  "Assistant Professor not stated" (area: "not stated" for Mr. Zubin Simon Jacob) and "Executive Director (CODE
  director message)". Removed the area field and the parenthetical. No designation invented.
- **Not touched:** GLA 7 vs 8 specialisations, Shiv Nadar tick, major-uni figures, DBAOU/Devi Ahilya meta. These
  went to Rishi as Q-IF1 to Q-IF4. No fees, no titles.

## 2026-12-02 · Student voices round 6: comma after a year, batch year ranges (branch feat/student-voices, local only, not pushed)

- **Why:** QA rerun 4 (audits/qa/2026-12-02-student-voices-premerge-rerun4.md) failed ordinary writing.
  - "Joined in 2024, exams were fair." failed as a fee. hasAmount read numbers with `\d[\d,]*`, so the comma after
    the year was captured, "2024," stopped looking like a year, and it counted as an amount. INBOX.md promises
    that a year is fine, so people will paste exactly this.
  - "Paid for the 2023-2025 batch" and "2024-26 batch" also failed, because the batch exemption only knew single
    years.
- **What (scripts/check-student-voices.mjs):**
  - hasAmount reads `\d+(?:,\d+)*`, so a comma counts only between digits. "1,50,000" and "150,000" still fail,
    including with a trailing comma.
  - A year range written as one unit (2023-2025, 2024-26, 2023/25) beside "batch" is a cohort, and both years are
    skipped. The same rule as single years applies: a currency or amount word directly beside the range still
    fails it ("paid 2024-26 per month", "Rs 2024-26", "2024-26 rupees").
  - The first year of a range is never exempted on its own, so "batch of 2023-25 per month" cannot pass on the
    2023 alone.
- **INBOX.md:** the year line now says that in a comment about paying or fees, only a batch year passes.
- **Not changed (outside the ruling):** "Paid fees in 2024, joined the batch late" still fails. The year is not
  beside "batch" and the quote has fee words. Passing it would need a new exemption for "in <year>", which nobody
  has decided.
- **Proof:** self-test 167 of 167 injected defects caught, and 39 of 39 must-pass quotes pass. The QA probe results
  are in the hand-off.

## 2026-12-02 · Student voices round 5: Quora subdomains, mobile hosts, batch years (branch feat/student-voices, local only, not pushed)

- **Why:** QA rerun 3 (audits/qa/2026-12-02-student-voices-premerge-rerun3.md) found nothing harmful getting through,
  but legitimate quotes were lost:
  - a Quora Space post or a hi.quora.com question has no www.quora.com address, so no trimming could ever make it
    pass;
  - "Paid for the 2024 batch and I regret it" failed as a fee, because a year next to a fee word counted as an amount.

  The coordinator decided all three items.
- **What (scripts/check-student-voices.mjs):**
  - `<space>.quora.com` and `hi.quora.com` (any single-label subdomain of quora.com) are Quora, under the same path and
    query rules: a single slug, no /profile/, no /answer/, and only share=1;
  - qr.ae stays off the list, and a lookalike such as hi.quora.com.example.net still fails;
  - m.reddit.com and m.youtube.com get the same rules as www;
  - a bare year from 1990 to 2039 next to "batch" ("2024 batch", "batch of 2024", "for the 2024 batch", "Jan 2025
    batch") is not an amount, even with a fee word in the quote;
  - a currency or amount word directly beside the year still fails it: "paid 2024", "Rs 2024", "2024 rupees", "2024
    per month". A 5-digit number beside "batch" still fails.
- **INBOX.md:** a year is fine; m. mobile links and Quora Space and Hindi links are fine. Two short additions only.
- **Proof:** self-test 160 of 160 injected defects caught, and 32 of 32 must-pass quotes pass. Each new allowance has
  must-pass and must-fail cases at its edge. The QA probe results are in the hand-off.

## 2026-12-02 · Student voices round 4: structural normalisation, fees in words, share links (branch feat/student-voices, local only, not pushed)

- **Why:** QA rerun 2 (audits/qa/2026-12-02-student-voices-premerge-rerun2.md) found 30 misses and 2 over-blocks.
  Three are what ordinary pasting produces, not tricks:
  - "Paid 50 thousand per semester";
  - Reddit app Share links (`/r/<sub>/s/<code>`, a redirect tied to the sharer);
  - YouTube Share links with `?si=`, a token tied to the sharer.

  The rest showed that growing lookalike lists one character at a time would never end. The coordinator asked for
  this last round to be structural.
- **Structural rules (scripts/check-student-voices.mjs):**
  - any digit outside 0-9 after normalising fails (Bengali, Gujarati, Tamil, Arabic-Indic and every other p{Nd}
    block);
  - any word mixing Latin letters with another script fails, in the text and the community;
  - the competitor match applies NFKD and strips combining marks before folding, and the map now also covers
    dotless i and Armenian o;
  - one slash class covers / \ | ／ ∕ ⁄.
- **Realistic cases:**
  - fees in words: a digit or number word (English or romanised Hindi) before thousand or k, and any
    hazar/hazaar/hajar;
  - crore/karod beside lakh;
  - rupees/rupaye/rupaiye/rs anywhere with a number or number word;
  - "user: x" and "username x" fail;
  - "redditor" needs a name token (with _ or a digit) after it, so "One redditor said..." passes.
- **URLs:**
  - any # fragment fails, and path rules read the percent-decoded path (/%40name, /user%2Fname);
  - Reddit /s/ share paths fail;
  - query values are checked as well as keys: YouTube v and lc are ids, t must be 42, 42s or 1m30s form, and
    Quora share must be 1;
  - YouTube si is removed from the allowlist and lc is added (a comment permalink is the most exact source).
  - Text links: [.], (.) and the ideographic and halfwidth stops count as dots. A degree name is stripped only when
    no letter or slash follows its final dot, so "B.A.com" fails.
- **INBOX.md:**
  - shorter, with one skip list that matches what the gate catches, and one numbered link list;
  - copy links from the browser address bar, not the app Share button;
  - si removed, and only t and lc may stay on a YouTube link.
- **Kept failing on purpose:** the coordinator's 7 accepted over-blocks (fine.it, 1000 students, 4K, doorasth
  shiksha, online universities, @ home, u/s). Encodings beyond this round are advisory.
- **Proof:** self-test 148 of 148 injected defects caught, and 23 of 23 must-pass quotes pass. The QA probe results
  are in the hand-off.

## 2026-12-02 · Student voices round 3: normalised text, query allowlist, two over-blocks fixed (branch feat/student-voices, local only, not pushed)

- **Why:** QA round 2 (audits/qa/2026-12-02-student-voices-premerge-rerun.md) got 14 defects past the gate:
  - usernames written `u
ame`, with a fullwidth slash, or as "reddit user name";
  - a link hidden by a zero-width space, and "bit dot ly";
  - fees in Devanagari or fullwidth digits, or with लाख;
  - competitor names with a Cyrillic letter or a zero for o;
  - `&ab_channel=<name>` on a YouTube link, which browsers add on copy, so it will happen;
  - a Reddit query with a name, a Quora `?target_type=answer&oid=` query, and userinfo.

  The gate also blocked "B.Com" and "M.Com" as domains, and "2024-2026" as a phone number. Quotes about two
  programmes we list could never have passed.
- **Gate (scripts/check-student-voices.mjs):**
  - Every text rule now runs on normalised text: NFKC (fullwidth digits and slash), p{Cf} and soft hyphen
    stripped (zero-width space, joiners, word joiner, BOM), and Devanagari digits mapped to 0-9. Community is
    normalised too.
  - The competitor match also folds Cyrillic and Greek lookalikes to Latin, and 0 to o and 1 to l or i. Both
    sides are folded, so careers360 still matches itself.
  - Handles accept `\` and the fullwidth slash. "reddit user <token>" and "redditor <token>" always fail;
    "user <token>" fails when the token holds _ or a digit, so "as a user it was fine" passes.
  - "word dot tld" counts as a link.
  - Hindi fee words count: लाख, करोड़, हज़ार/हजार and रुपये.
  - URLs: userinfo is rejected. Query keys come from an allowlist per platform (YouTube v, t, si; Reddit none;
    Quora share), and every other key fails. Path rules are unchanged.
- **Over-blocks fixed narrowly:**
  - Degree abbreviations (B.Com, M.Com, B.Sc, M.Sc, B.Tech, M.Tech, B.Ed, M.Ed, B.A, M.A, B.Des, B.Arch, B.Pharm,
    Ph.D, M.Phil, LL.B, LL.M) are removed for the URL test only, and never when a slash follows ("b.com/abc" still
    fails).
  - A phone-shaped match that is exactly a year range (2024-2026, 2024 - 26) is not a phone number. Every other
    phone pattern still fails, including "2024-202-6123".
- **Kept failing on purpose (7 of QA's 55 defects3 expectations):**
  - "fine.it" fails the domain rule (redd.it);
  - "1000 students" fails the 4+ digit amount rule;
  - "4K" fails the k-figure rule;
  - "doorasth shiksha" and "online universities" fail the competitor rule;
  - "@ home" fails the handle rule;
  - "u/s" fails the handle rule.

  QA's report itself rated these tolerable or accepted. Round 2's brief requires every k figure, every 4+ digit
  amount and every spaced competitor name to fail, so passing them would loosen a rule. The cost is choosing
  another quote, and INBOX.md says so.
- **INBOX.md:** trim YouTube links to the video id (`&ab_channel=` named), and cut Reddit and Quora links at the
  `?` (Quora `?share=1` only). No `name@` before the host. New skip rules: user mentions in any form, spelled-out
  links, Hindi money words and digits.
- **Proof:**
  - self-test: 109 of 109 injected defects caught, and 13 of 13 must-pass quotes pass;
  - defects3.mjs: 7 of 55 outcomes differ from its expectations, all of them the intentional cases above. 0 misses;
  - defects.mjs: 0 problems;
  - defects2.mjs: 11 of 11 caught.

## 2026-12-02 · Student voices round 2: gate tightened after QA (branch feat/student-voices, local only, not pushed)

- **Why:** QA (audits/qa/2026-12-02-student-voices-premerge.md) failed round 1 on gate strength. The gate let through
  12 defects that the rules Rishi approved forbid: a username with a space in it ("u /name", "u/ name",
  "/u /name", "@ name"), bit.ly inside the quote, fees in plain digits ("1,50,000", "150000", "1.5lac"), a competitor
  named in the text, and Quora /profile/ and YouTube /channel/ and /c/ URLs. Nothing had rendered (there was no data),
  but the first real quote would have gone through a gate that looked strict and was not.
- **Gate (scripts/check-student-voices.mjs), stricter only, nothing loosened:**
  - handles and emails tolerate whitespace around u, the slash and @;
  - text rejects any scheme, www, any host.tld followed by a path, any common or shortener TLD (bit.ly, t.co, goo.gl,
    rb.gy, wa.me, redd.it, youtu.be) and shortener names;
  - fees: any k, L, lakh or lac figure (fee word or not, "1.5lac" included), any grouped amount, any amount of 4+
    digits. A bare year from 1990 to 2039 passes only when the text has no fee word;
  - every CLAUDE.md blacklist name is checked in the text and the community, ignoring case, spaces and punctuation
    ("College Vidya", "Careers 360"). Plain phrases such as "online universities" therefore fail too. Accepted:
    the cost is choosing another quote;
  - profile paths on any allowed host: Reddit /user/ and /u/, Quora /profile/, YouTube /channel/, /c/, /user/, /@.
- **Decision (coordinator): Quora is the question URL only.** An /answer/<name> permalink puts the writer's name in the
  rendered href, so "no usernames" was true on screen and false in the HTML. Any Quora path other than one
  /<question-slug> segment fails.
- **Sentiment stays private:** the profile passes quotes to a client component, so round 1 serialised sentiment,
  programme and addedOn into every profile's RSC payload, making our own positive/negative labels public in the page
  source. getStudentVoicesFor now returns only text, platform, community, url and posted. The gate fails if the
  component file references sentiment.
- **INBOX.md:** a required "Tone: positive / negative / mixed" field, since the balance rule depends on it. New skip
  rules cover dashes, money in any form, websites, links and brands (with the 14 blacklisted names listed), plus
  which link to use per platform.
- **Proof:** self-test 79 of 79 injected defects caught (33 before) and the clean fixture passes. QA's two defect
  scripts (scratchpad/qa-sv/defects.mjs, defects2.mjs) now report every defect caught, and QA's clean base still
  passes. A fixture build's Amity profile RSC payload holds the quotes with no sentiment, programme or addedOn.

## 2026-12-02 · "What students say online" pipeline, renders nothing yet (branch feat/student-voices, local only, not pushed)

- **Why:** Rishi approved showing what students say about a university on Reddit and similar platforms. Reddit and
  Quora disallow bots in robots.txt, so nothing is scraped: Rishi or his team paste threads by hand into
  audits/reviews/INBOX.md. Forum comments are opinions, can name people, can quote fees we have not verified, and
  can come from agencies. Each of those is a reputational or legal problem the moment it is live, and a reviewer
  reading JSON will not count words or spot a handle, so every rule Rishi approved is enforced in a gate rather than
  left to care.
- **What:** data/student-voices/<universityId>.json (none yet), lib/student-voices.ts (fs loader at build time,
  returns null with no file, throws on a file that does not parse so a broken file never looks like "no data"),
  components/StudentVoices.tsx (quote in quotation marks, then "Platform, community, Month Year" linking the thread
  with rel="nofollow ugc noopener noreferrer" target="_blank", then the fixed not-verified note; no usernames,
  avatars, stars, scores or structured data). The profile shows every quote; a programme hub shows only the quotes
  tagged with that programme.
- **Gate:** scripts/check-student-voices.mjs in .husky/pre-commit, with --self-test (clean fixture passes, 33
  injected defects each caught). Rules: 15 words max; no u/ or @ handles, emails, phones, URLs, fee figures or em/en
  dashes in the text; https thread URL on the reddit/quora/youtube allowlist, never a competitor from the CLAUDE.md
  blacklist, never a user profile, platform matching the host; monthYear and addedOn present and not in the future;
  university id exists and programme is one it offers or "general"; balance per rendered view (profile and each
  hub): 3+ quotes need a negative or mixed one, 4+ allow at most 70% positive; no duplicate url+text; the fixture
  marker never in data/; no Review, AggregateRating or ratingValue in the component or loader.
- **Decision:** balance is checked per hub view as well as per university. The rule as written is per university,
  but a hub shows only the quotes for its programme, so a university could pass with its criticism tagged "general"
  while its MBA hub showed praise only. Stricter than the brief, never looser.
- **Fixture:** scripts/fixtures/student-voices/amity-university-online.json, invented text and thread ids, marked
  _selfTestFixture. scripts/ is excluded from tsconfig and the loader only reads data/, so it never ships.
- **Proof:** with no data files, origin/main and the branch build to identical visible text, head and JSON-LD on every
  /universities page. With the fixture copied in as Amity, the section rendered and the HTML held no Review or
  AggregateRating; the fixture was then removed.
- **Unchanged:** titles, meta, schema, lib/data.ts. Nothing pushed.

## 2026-12-02 · Profile enrichment QA rerun 7 follow-up: dotless "no1" + institution noun (branch feat/profile-enrichment, not pushed)

- **Why:** rerun 7 made a lower-case "no 1" without a dot legal, so "the English word no" stops failing. That also let
  through realistic claims such as "no1 university" and "no 1 online university". The coordinator accepted decisions
  1 to 3 and asked for this rule.
- **Gate:** no1Claim() now also runs the case-insensitive rule
  `nos?1s+(?:onlines+)?(?:university|universities|institute|college|choice|brand|mba|programme|program|b-school)`.
  The same numbering-noun exemption applies, so "module no 1 online university systems" passes. "no 1-year exit" and
  "no 1:1 mentoring" still pass, because no noun follows the 1.
- **Tests:** must fail: "no1 university", "no 1 online university", "the no1 choice", "NO1 MBA". Must pass: "no 1-year
  exit", "no 1:1 mentoring", the lower-case module title. Self-test: 300 defects, 124 controls. 103 files clean. inj3 to
  inj8 all 0 wrong.

## 2026-12-02 · Profile enrichment QA rerun 7: "no" + number is not "No. 1"; score wording (branch feat/profile-enrichment, not pushed)

- **Why:** QA rerun 7 (audits/qa/2026-12-02-profile-enrichment-premerge-rerun7.md, sweep scratchpad/qape8/inj8.mts) failed
  on (c) only. The case-insensitive RANK_CI_RE branch `no.?[s-]*1` read the English word "no" before a number as
  "No. 1", so "no 1-year exit option", "no 1:1 mentoring" and "no 1st-year internship" failed. Profiles often say what a
  programme does not offer, so this blocks realistic copy.
- **Gate (lib/university-profiles.ts), gate only, no data change:**
  - The "no 1" branch moved out of RANK_CI_RE into no1Claim(). It uses `(?:No.?|no.)s?1(?:st)?(?![-:/])`
    (case-sensitive). The numbering-noun exemption is kept, as a case-insensitive check on the text before.
  - "form" is added to the numbering nouns, for "Form no. 1 of the admission kit".
  - NO1_POSSESSIVE_RE is unchanged.
  - NO1_CLAIM_RE now needs a capital "No". A lower-case "no" after a numbering noun is exempt ("module no 1 online
    university systems"). Capital "No" plus a lower-case institution noun still fails ("Term No 1 online university",
    inj6). Title Case syllabus titles pass.
  - scoreClaim:
    - Rewritten to test every score, not only the one nearest the rating word.
    - "scale" and "range" added to the exempt nouns. Either end of a range ("from 1/5 to 5/5") is exempt.
    - satisfaction, feedback and score added to the rating words. So are the review sites Trustpilot, Google,
      Glassdoor, MouthShut and Justdial, which inj8 needs ("4.6/5 on Trustpilot").
  - A lower-case "no" with no dot ("no1", "no 1") is no longer a claim, by this design.
- **Tests:**
  - Every inj8 row and every rerun-7 row is in the self-test, plus the coordinator's list. Must pass: "no 1-year",
    "no 1:1", "no 1st-year", "Form no. 1", "rating scale from 1/5 to 5/5", the lower-case module title. Must fail:
    "No. 1 online university", "no.1 university", "India's No. 1", "the No 1 choice", satisfaction 4.5/5, feedback
    4.6/5.
  - Self-test: 296 defects, 121 controls. 103 files clean.
  - inj3 100/0, inj4 85/0, inj5 87/0, inj6 70/0, inj7 34/0 and inj8 34/0 wrong.
  - End to end on silver-oak: the three "no 1" sentences exit 0, and "Learner satisfaction is 4.5/5" and "No. 1 online
    university in Gujarat" exit 1. The file was restored.

## 2026-12-02 · Profile enrichment QA rerun 6: score, No. 1 and record rules narrowed (branch feat/profile-enrichment, not pushed)

- **Why:** QA rerun 6 (audits/qa/2026-12-02-profile-enrichment-premerge-rerun6.md, sweep scratchpad/qape7/inj7.mts)
  failed on (c) only. Three rules from rerun 5 blocked ordinary grading and syllabus copy:
  - SCORE_RE failed any "N/5" or "N out of 10", so "minimum CGPA of 5.0/10" and "3 out of 5 electives" failed.
    Dayalbagh's real eligibility line ("CGPA 5.5/10") would have failed if moved into a highlight.
  - NO1_CLAIM_RE overrode the numbering exemption, so "Unit No. 1 Online University Systems" failed.
  - The singular "record for" rule failed "a record for each learner".
- **Gate (lib/university-profiles.ts), gate only, no data change (coordinator's decisions):**
  - A score fails only near rating or review wording (rate/rates/rated/rating, review/reviews/reviewed, star/stars,
    "scored by"), in either order, within 30 characters and with no sentence break. The bare "N out of 5" branch is
    dropped. A score is exempt when CGPA, GPA, grade point, marks, credits, electives, modules, courses, papers,
    attempts or weeks sits within two words of it. "Learners rate the MBA 4.5/5" and "a 4.2 out of 5 rating" still fail.
  - "No. 1" after a possessive or article ("India's No. 1", "the No 1", "a No. 1") always fails, and the numbering
    exemption is unchanged.
    - Deviation from "drop NO1_CLAIM_RE", to keep inj6 and inj7 at 0 wrong: the institution-noun override is kept but
      made case-sensitive, so it fails lower-case running prose only. "Term No 1 online university in the state"
      still fails. Title Case syllabus titles ("Paper No 1 School Management") pass.
  - Records: the bare "record for" is dropped. "Record(s) for (the) most" stays, with Book of Records, Limca, Guinness,
    world record and record-breaking/holder/setting.
- **Tests:**
  - Every rerun-6 table row and inj7 row is in the self-test, with extra rating cases ("4.6/5 stars",
    "Reviewed by alumni ... 9/10", "a No. 1 pick").
  - Three earlier cases were reworded to the narrowed rules: "record for the most online enrolments", "national record
    for most webinars" and "4.2/5 in reviews".
  - Self-test: 284 defects, 97 controls. 103 files clean.
  - inj3 100/0, inj4 85/0, inj5 87/0, inj6 70/0 and inj7 34/0 wrong.
  - End to end on silver-oak: "CGPA of 5.0/10" exits 0, "record for each learner" exits 0 and "rate the MBA 4.5/5"
    exits 1. The file was restored.

## 2026-12-02 · Profile enrichment QA rerun 5: gate tuning (branch feat/profile-enrichment, not pushed)

- **Why:** QA rerun 5 (audits/qa/2026-12-02-profile-enrichment-premerge-rerun5.md) failed on the gate alone. The data was
  clean and nothing false rendered. Several rules from rounds 6 and 7 rejected ordinary copy:
  - bare "highest" ("highest qualification");
  - case-insensitive "rated [A-D]" with no closing boundary ("rated by learners");
  - bare "most ... completed" ("Most learners completed the MBA");
  - the squashed "shiksha" ("Rayat Shikshan Sanstha", "Uchch Shiksha Vibhag");
  - "samarthedu" (IGNOU's Samarth platform);
  - "records for" ("records for exams");
  - a squash that crossed a full stop ("careers. 360-degree").
  Some claims also passed: "Secured 5th position", "Rated 4.5 stars", "world record holder", "record-breaking".
- **Gate (lib/university-profiles.ts), gate only, no data change:**
  - "highest" fails only before rated, ranked, number, placement or package.
  - Letter grades are now case-sensitive with a closing boundary. A lower-case grade fails only with a plus ("rated a+"),
    so the earlier self-test case still holds.
  - New rules: "rated 4.5 stars", "out of" and "/" ratings; a score such as 4.5 out of 5 or 4.2/5, whoever gives it;
    secured, bagged, achieved or got plus an ordinal position.
  - Records: the bare "most ... completed" form is dropped. "(for) the most ... completed" and "most ... completed in a
    day" still fail. Added world record, record-breaking, record holder and record-setting. "Record for" is now singular
    only.
  - Shiksha: the brand is matched as the whole word "shiksha" (or shiksha.com) on the unsquashed text, and "uchch" is
    added to the carve-out. "samarthedu" now fails only when joined, like the three generic names. The squash runs per
    sentence.
  - The "No. 1" exemption covers assignment, lab and case study. "No. 1" followed by an institution or choice noun
    ("Term No 1 online university") fails regardless.
  - "award-winning" fails as a superlative. Christ's award item does not use that phrase and still passes.
- **Tests:** every rerun-5 and inj6 row was added to the self-test, both must-fail and must-pass, and the SamarthEdu
  spaced form became samarth-edu. Self-test: 273 defects, 68 controls. 103 files clean. inj3 100/0, inj4 85/0,
  inj5 87/0 and inj6 70/0 wrong. End-to-end on silver-oak: "Rayat Shikshan Sanstha" exits 0 and "Secured 5th position"
  exits 1; the file was restored.

## 2026-12-02 · Profile enrichment QA round 7: record claims (branch feat/profile-enrichment, not pushed)

- **Why:** the Hindustan profile carried "University holds an International Book of Records entry for most online
  lessons completed", repeated in copy.usps. A record claim is a superlative even when attributed to the portal, and
  the brief bans superlatives. No rule caught "Book of Records", Limca, Guinness, "record for" or "most ... completed".
- **Data:** hindustan-institute-technology-online usps[3] dropped, and the matching copy.usps sentence removed. copy.usps
  now reads "HITS holds a NAAC A+ grade and worked with Coursera to build Honours, Minors and value-added certificates.",
  backed by usps[2] (NAAC A+, equal to lib/data.ts) and usps[1] (Coursera). Logged in edit-log.tsv.
- **Gate:** new RECORD_CLAIM_RE in lib/university-profiles.ts, run after SUPERLATIVE_RE on the normalised text: "book of
  record(s)", Limca, Guinness, "record(s) for", and "most" plus one to four words plus "completed". "Record" alone stays
  legal so "recorded lectures", "pre-recorded videos" and "a record of attendance" still pass.
- **Tests:** 10 new self-test defects and 4 controls (225 defects, 35 controls). 103 files clean; inj3 100/0, inj4 85/0,
  inj5 87/0 wrong. No rule loosened.

## 2026-12-02 · Profile enrichment QA round 6: plain-ASCII superlatives, placement claims, competitor names (branch feat/profile-enrichment, not pushed)

- **Why:** QA rerun 4 (audits/qa/2026-12-02-profile-enrichment-premerge-rerun4.md) failed on rules (b) and (c) only. Five
  realistic plain-ASCII claims exited 0 end to end ("The biggest online university", "highest-rated", "most trusted",
  "Placed 12th among private universities", "Rated AAA by Careers360"). Careers360 is on the CLAUDE.md competitor
  blacklist, which no gate enforced. Two legitimate phrasings were rejected: "Paper No. 1 is Management Concepts" and
  "Learners can top up credits". Both false positives dated from round 2 (05753b7).
- **Gate (lib/university-profiles.ts):**
  - Superlatives: biggest, greatest, highest (which covers highest-rated and highest number of), most trusted /
    most-trusted, unrivalled / unrivaled, second to none.
  - Rankings: `\b(?:placed|positioned|ranked)\s+\d+(?:st|nd|rd|th)\b` and `\brated\s+[A-D]{1,3}\+*`, any case.
    "positioned for working professionals" (MAHE MCA) has no ordinal and still passes.
  - Competitor blacklist: all 14 CLAUDE.md names fail in rendered text, in any case, with or without spaces, hyphens or
    dots, matched on a squashed copy of the text.
    - Two narrow carve-outs, both with self-test controls:
      - "Shiksha" is also a Hindi word. Banasthali's own usp "'Panchmukhi Shiksha' (five-fold education)" would have
        failed, so named Hindi phrases (Panchmukhi, Samagra, Rashtriya, Uchchatar ... Shiksha; Shiksha Mantralaya,
        Abhiyan, Niti) are removed before the squash. The bare brand still fails, even in the same sentence.
      - OnlineUniversities, DistanceEducationSchool and MBADistanceEducation are ordinary English when spaced ("like
        other online universities"). Squashing their spaces would block legitimate copy under rule (c). They fail only
        when joined, or joined by a hyphen, dot or underscore (the brand and domain forms).
  - False positives: "No. 1" / "No 1" is exempt after Paper, Module, Unit, Course, Semester, Sem, Term, Part, Section,
    Block or Volume. "India's No. 1" and "The No 1 choice" still fail. "top up" and "top-up" are exempt from the
    top/best rule; "top 10" still fails.
- **Hindustan excerpt check:** "HIGHEST NUMBER OF ONLINE LESSONS COMPLETED" is only the excerpt of usps[3]. Excerpts are
  never rendered, and the gate runs the full text rules on claim text; excerpts get only the fee test. The built
  hindustan-institute-technology-online.html has 0 matches for "HIGHEST NUMBER". What renders is the attributed claim
  "University holds an International Book of Records entry for most online lessons completed." plus the matching
  copy.usps sentence. This is flagged for the coordinator, not changed: "most ... lessons" is a record claim in other
  words, and the brief for this round was gate-only.
- **Self-test:** 215 injected defects and 31 reader-safe controls, up from 152 and 19. Every inj5 MISS and control is
  included, plus each competitor in joined, spaced and upper-case form.
- **Results:** inj3 100, inj4 85 and inj5 87 cases, all with 0 not as expected; 103 files clean.
  - End to end on silver-oak, the 5 E2E claims each exit 1.
  - "Paper No. 1 ..." and "top up credits" each exit 0.
  - The file was restored (`git status data/` empty).
- **No data change.**

## 2026-12-02 · Profile enrichment QA round 5: structural gate hardening (branch feat/profile-enrichment, not pushed)

- **Why:** QA rerun 3 (audits/qa/2026-12-02-profile-enrichment-premerge-rerun3.md) showed that four rounds of added
  regexes still left whole classes of evasion open. 51 of 85 cases in scratchpad/qape4/inj4.mts passed: homoglyphs
  (Cyrillic/Greek A, C, T, E, omicron), fullwidth letters and "#1", zero-width characters and soft hyphens inside words,
  "I-o-E", NAAC comma chains ("Accredited by NAAC, AMDISA and ABET"), "and from AMDISA", "#1st" and "No.1st". Seven of
  them exited 0 end to end. A fullwidth or homoglyph NAAC also skipped the NAAC-equals-lib/data.ts check, so a wrong
  grade could render. The round-4 NAAC rule also rejected three legitimate sentences (Karnataka, "the University
  Grants Commission lists it", the full NAAC name). This round fixes the input before any rule reads it, instead of
  adding more patterns.
- **Structural changes (lib/university-profiles.ts):**
  - `norm()` runs once at the top of textProblem, and every rule reads its output, naacProblem included. It applies
    NFKC (so fullwidth letters and digits fold to ASCII), removes `\p{Cf}` (U+00AD, U+200B to U+200F, U+2060, U+FEFF),
    and folds "National Assessment and Accreditation Council" to NAAC.
  - `clean()` drops U+FEFF before collapsing whitespace. JS `\s` includes the BOM, so "Ind<BOM>ia" had become
    "Ind ia" and slipped past norm(). That was the cause of the last two inj4 misses on the first run.
  - Any Cyrillic or Greek letter fails, since homoglyphs survive NFKC. Devanagari and curly quotes pass; 0 of 103
    files contain Cyrillic or Greek.
  - Ranking patterns, case-insensitive: `(?:#|\bno\.?|\bnumber)[\s-]*1(?:st)?\b` and `\bI[\s.-]?o[\s.-]?E\b`, plus
    India Today, Institution(s) of Eminence and any leftover "eminence". The case-sensitive `No.1` and `IoE` entries left
    RANK_RE. "numero uno" and "1st/first choice" joined the superlatives; "1st semester" still passes.
  - Shiv Nadar mask: tied to the shiv-nadar-university-online file id, which the check script and the page loader both
    pass. It applies only when EVERY sentence of the item ends "alumni status of Shiv Nadar Institution of Eminence."
    (case-sensitive). Any other sentence in the same item ("That Status came from the MoE in 2022.", "status.") leaves
    the whole item unmasked, so it fails. The same sentence in any other university's file fails.
  - NAAC chains: in a sentence that names NAAC and says accredited, a second body fails when it follows "accredited
    by/from", "NAAC ... and/plus/also", a comma list (", AMDISA and ABET", ", AMDISA too"), or "and by"/"and from"
    (any token, any case: "and by amdisa"). A captured token counts as a body only when its first word is an all-caps
    acronym that is not a programme name (MBA, MCA, BBA ...), or the phrase carries a body noun (Board, Council,
    Agency, Service, Association ...). So Karnataka, "JAIN runs" and "the University Grants Commission lists it" pass,
    and so does Assam Don Bosco's real intro ("NAAC 'A' accreditation, and UGC-DEB has approved its online MBA, MCA,
    BBA, BCA and MA"). That sentence was a false hit on the first draft, which is why programme names are excluded.
- **Self-test (scripts/check-university-profiles.mjs):** 152 injected defects and 19 reader-safe controls. Every inj4
  MISS and every inj4 control was added, run against the fixture with NAAC A+, with no NAAC record, and under the
  shiv-nadar id. The legal-name control moved out of the generic fixture, where it now correctly fails, into the
  shiv-nadar-id cases.
- **Results:** inj3.mts 100 cases and inj4.mts 85 cases, 0 not as expected; all 103 files clean. Eight end-to-end
  injections through the real gate each exited 1, and every file was restored: Cyrillic AICTE, fullwidth AICTE,
  India+ZWSP+Today, I+ZWSP+oE, "Accredited by NAAC, AMDISA and ABET" and "accreditation from NAAC (A++) and from AMDISA"
  on jain, "#1st", and the Shiv Nadar sentence in silver-oak. The page loader still renders the Shiv Nadar item.
- **Build note:** the first build failed with "This regular expression flag is only available when targeting 'es6' or
  later": the app tsconfig rejects a `u` flag on a regex literal. The two Unicode regexes (`\p{Cf}`, the script test)
  are now built with `new RegExp(..., 'u')`, and the build passes. tsx had not caught it, so the self-test alone is
  not proof the app compiles.
- **No data change.**

## 2026-12-02 · Profile enrichment QA round 4: gate regex gaps (branch feat/profile-enrichment, not pushed)

- **Why:** QA rerun 2 (audits/qa/2026-12-02-profile-enrichment-premerge-rerun2.md) found the round-3 gate weaker than its
  comments. 21 of 100 injections in scratchpad/qape3/inj3.mts passed. Among them: "Shiv Nadar Institution of Eminence
  Status" (the mask lookahead was case-sensitive and needed whitespace), "INDIA TODAY", "India-Today", "IOE", "I.o.E.",
  "Institutions of Eminence", "ACCA-recognised", "A.I.C.T.E.", the spelled-out SAQS, "#1", "largest" and "pioneer".
  A NAAC sentence also let a second accreditor through ("Accredited by NAAC and AMDISA"). No live file used these, but
  a gate that admits them will admit them the next time a writer does.
- **Gate (stricter only):**
  - New RANK_CI_RE, case-insensitive and hyphen-aware: `india[\s-]*today`, `institutions?[\s-]+of[\s-]+eminence`,
    `\bI\.?o\.?E\b`, and any leftover `eminence`. India Today and Institution of Eminence left the case-sensitive RANK_RE.
  - The Shiv Nadar mask now covers only the restored sentence form, case-sensitive: "alumni status of Shiv Nadar
    Institution of Eminence" followed by a full stop that ends the sentence. Anything else ("Status", "designation",
    "-status", "STATUS", lowercase, "was granted eminence" in the next sentence) is unmasked and fails.
  - ACCA: recognised, recognized, recognition, endorsed, endorsement after ACCA (space or hyphen), and "endorsed by ACCA".
    ACCA papers, exemptions, the ACCA qualification and ACCA partner rows still pass.
  - SAQS also matches "South Asian Quality Assurance"; AICTE also matches "A.I.C.T.E.".
  - NAAC loophole: a sentence that names NAAC and says accredited now fails if it says accredit twice, credits a body
    "by"/"from" other than NAAC, joins NAAC "and" another body within 25 characters, or puts an acronym other than NAAC
    before "accredited". UGC, DEB and MATCH-backed bodies pass. Kerala's intro ("re-accredited by NAAC ..., lists BBA,
    BCom, MCom and MBA") was a false hit on the first draft; the comma-free 25-character window fixed it.
  - Superlatives add #1, number one, no. 1 (any case), largest, pioneer, pioneers, pioneering.
  - Self-test 65 to 96 cases: every inj3 MISS row, plus extra mask probes and the NAAC-loophole cases. The reader-safe
    control now also holds ACCA exemptions and qualification, an ACCA partner row, "leading to the MBA", three NAAC
    accredited phrasings and a NAAC-plus-UGC-plus-programme-list sentence. inj3.mts now reports 100 cases, 0 not as
    expected. End to end on silver-oak, "Shiv Nadar Institution of Eminence Status", "INDIA TODAY", "ACCA-recognised" and
    "Accredited by NAAC and AMDISA" each exit 1, and the file was restored.
- **Data the new superlative rule caught (103 files must stay clean):**
  - ARKA JAIN usps[1] "regional pioneer": dropped, nothing else in the excerpt.
  - Calicut usps[0]: now "The university has 25 departments, per its brief history." The excerpt still backs it.
  - Kerala usps[1] "pioneering centres" dropped; copy.usps cut to the stated SDE aims, backed by usps[0].
- **QA advisories applied:**
  - Jamia Hamdard: copy.usps says the programmes run under the UGC (ODL and Online Programmes) Regulations 2020, and no
    item backed it after round 3. New usps[1] from prospectus p12, with the 13-word excerpt "University Grants Commission
    (Open and Distance Learning Programmes and Online Programmes) Regulations, 2020". Read from QA's downloaded copy of
    the same prospectus URL (scratchpad/qape3/dl/jh.pdf, page 12).
  - NMIMS: the bootcamp item dropped the portal's asterisk, so readers could take immersion as part of every programme.
    It now reads "The FAQ says the on-campus immersion for the MBA (WX) is held in Term 6." The excerpt "Immersion
    program for MBA Working Executive will be conducted in Term 6" is from online.nmims.edu/faq. The FAQ is
    script-rendered, so WebFetch saw no answers; the text is in the page's embedded FAQ JSON (QA copy
    scratchpad/qape3/dl/nfaq.html, og:url online.nmims.edu/faq).
  - scratchpad/pefix/edit-log.tsv row 3 (Christ MCA) said DROP. It now says REWORD with the new excerpt, which is what
    the commit did. Round-4 rows were appended.
- **Out of scope, unchanged:** lib/fee-plans.ts "SCDL ... PGDBA ... AICTE-approved" (Symbiosis). No profile gate covers it.

## 2026-12-02 · Profile enrichment QA round 3: accreditor claims, superlatives, MGU backing, false-positive restores (branch feat/profile-enrichment, not pushed)

- **Why:** the QA rerun (audits/qa/2026-12-02-profile-enrichment-premerge-rerun.md) failed 05753b7 narrowly. 16 AICTE
  approval claims at 13 universities still rendered with regulatorCheck NOT CHECKED, and NBA (Graphic Era), SAQS (ICFAI)
  and ACCA-as-accreditor (JAIN, MAHE x3) claims had no check at all. The profile-copy brief removes these even when
  attributed. An injected AICTE, NBA, India Today or "leading" claim passed the gate, so nothing stopped them coming back.
- **Gate (stricter only, lib/university-profiles.ts + scripts/check-university-profiles.mjs):**
  - AICTE (and its full name), NBA (and its full name), SAQS, and ACCA as an accreditor ("ACCA-accredited", "accredited
    by ACCA") fail in any rendered text unless a recognition NAMED for that body has regulatorCheck MATCH. A MATCH UGC-DEB
    row whose value mentions AICTE does not count. None of the 37 AICTE rows is MATCH, so today nothing is backed.
  - "accredited" / "accreditation" fails in any sentence that does not name NAAC (or a MATCH-backed body). Confirmed
    recognition rows are exempt so a body name like "National Board of Accreditation" can still render once MATCH.
  - India Today went into the ranking rule, not the backed list: it is a magazine ranking, so no recognition can back it
    (same treatment as a MATCH QS row).
  - Superlatives fail: leading (not "leading to"), renowned, eminent, prestigious, reputed, premier, world-class, finest,
    foremost, acclaimed, esteemed, elite, unparalleled, unmatched, coveted.
  - One narrow mask: the exact proper noun "Shiv Nadar Institution of Eminence" (the name ace.snu.edu.in uses, checked
    2026-12-02). "...of Eminence status", "an Institution of Eminence" and "IoE" still fail; self-test proves it.
  - ACCA as a qualification or partner ("prepares for ACCA papers", "International Finance (ACCA)") is not an accreditor
    claim and still passes, as do "leading to an MCA" and "Re-accredited by NAAC".
  - Self-test: 44 to 65 injected defects, plus two new false-positive checks (qualification/route/NAAC/legal-name text,
    and a MATCH NBA recognition backing an NBA claim). Real-data injections into silver-oak (AICTE, NBA, India Today x2,
    "leading", ACCA-accredited, SAQS, "renowned") each exit 1; the file was restored byte for byte.
- **Data (the 20 QA items plus 6 superlatives the new rule found):**
  - Dropped, because nothing true and sourced remains without the accreditor: Christ MCA highlight (then re-added, see
    below), Hindustan usps[0], JAIN usps[1] and usps[4], LPU, Mangalayatan, Marwadi, Shivaji learning[3], Graphic Era
    (the 37,000 students figure was not in the excerpt), ICFAI (AMDISA/ACU/AIU membership stays out with the other
    membership rows), MAHE usps[2] and B.Com highlight (its "ACCA trainers" clause had no excerpt), AMET "world class".
  - Reworded to the part the excerpt still supports: BSAR (UGC entitled), Chitkara (UGC approved), Dr MGR (industry
    relevant curriculum), Hindustan MBA highlight (OL mode) and both "reputed companies" items, IGNOU x2 (pan-India and
    abroad; fresh graduates and working people), Jamia Hamdard (approved by the UGC Distance Education Bureau, per the
    prospectus), Shivaji usps[0] (run by a state university), SRM IST (UGC-entitled degree), MAHE copy.usps (ACCA clause
    cut), Parul (qualified management professors, "leading" cut), Bangalore (industry experts with 10+ years, "eminent"
    cut), Shiv Nadar usps (40 faculty, "prestigious" cut).
  - The scan for those words used a node dump of every rendered field (3,918 strings), not a grep of the raw JSON, so
    claims, copy, people, partners and programme blocks were all covered.
- **Backing items re-added (official pages fetched 2026-12-02, excerpts 15 words or fewer, no em dash):**
  - MGU MBA curriculum: "Semester 4 includes problem-centred project work and a viva voce." Excerpt "Problem-Centred
    Project Work and Comprehensive viva voce", cdoe.mgu.ac.in/programmes/master-of-business-administration/. This backs
    the intro's "project work in the final semester".
  - Christ MCA highlight, without AICTE: "Two-year, four-semester MCA with hands-on projects in software development
    and system design." Excerpt "projects that emphasize software development, system design, and problem-solving".
    Dropping the AICTE item had left the MCA copy's hands-on-projects clause unbacked.
- **QA false positives restored** (each has an official excerpt, is not a ranking, and passes the stricter gate):
  - Shiv Nadar careerSupport: alumni status of Shiv Nadar Institution of Eminence, as the name only.
  - Jaypee careerSupport: "The university states that placement assurance support is limited to 100 learners selected
    on performance." An attributed eligibility condition, no "top", no guarantee.
  - NMIMS learning: "The portal lists an on-campus immersion programme and bootcamp." The asterisk note stays out.
  - JSS usps and copy.usps: "Admission does not consider entrance exam results", without the word "ranking".
- **Not restored:** CUTN "NAAC A+" and SRHU "NAAC A+". Both equal integ 27693c02 (A+), but this branch's lib/data.ts has
  no grade for either, so the NAAC rule fails them here. Re-add them on the integ merge, from the 5b7d44c text (CUTN
  usps[0] and intro clause; SRHU usps[0] and copy.usps clause). Silver Oak stays out until lib/data.ts holds its grade.
  Membership and legal-status rows (AIU, ACU, UP Act, NCMEI, SIRO, NBA) stay dropped.
- **Advisory, not changed:** UGC Category-I and graded-autonomy statements (QA list) and the Mangalayatan copy intro's
  "UP Act No. 32 of 2006" are UGC/legal facts outside this round's rule.

## 2026-12-02 · Profile enrichment QA round 2: rankings, style, NAAC and grounding (branch feat/profile-enrichment, not pushed)

- **Why:** QA failed 5b7d44c (audits/qa/2026-12-02-profile-enrichment-premerge.md). Profiles rendered QS, THE, AACSB, WES,
  IoE, NIRF and Outlook-ICARE claims that no regulator check confirmed, every rendered recognition row was NOT CHECKED,
  six universities stated a NAAC grade that lib/data.ts does not hold (so the page contradicted its own badge block),
  and reviewer notes such as "(per the prior verify sheet)" reached readers. The gate let all of it through.
- **Scope correction:** the earlier entry said 296 pages. The real footprint is **395 pages**: 296 prerendered
  (103 profiles, 81 MBA, 45 BBA, 39 MCA, 28 BCA hubs) plus 99 ISR hubs under app/universities/[id]/[program]
  (dynamicParams = true) that render on first request and never appear in a static diff.
- **Gate (stricter only, lib/university-profiles.ts + scripts/check-university-profiles.mjs):**
  - recognitions render only when regulatorCheck is MATCH; AICTE/NAAC/NIRF/UGC-DEB rows never render from a profile.
  - any rendered text fails on QS, THE, Times Higher, AACSB, WASC, AMBA, EQUIS, NIRF, IoE / Institution of Eminence,
    ICARE, Outlook, I-Gauge, ACBSP, IACBE, WES, rank/ranked/ranking, No. 1. Acronyms are case-sensitive so "the",
    "outlook" and "Ambala" pass; run on all 103 files with no false hits.
  - top/best, salary/hike, internal reviewer notes, and en dashes as well as em dashes.
  - a NAAC grade in profile text must equal lib/data.ts; with no grade on record, profile text may not mention NAAC.
  - a marketing count in copy prose ("450+", "over 1,700") needs an attribution in the same sentence.
  - self-test grew to 44 injected defects plus a false-positive check; QA's silver-oak injections (fee, unsourced,
    QS claim, NOT CHECKED QS recognition, NIRF rank claim) now each exit 1.
- **Data (176 changes):** 124 removed (77 NOT CHECKED recognitions across 43 universities, 36 ranking/accreditor items,
  5 top/best, 1 salary, 1 reviewer note, 3 NAAC items, 1 Lucknow exam item); 45 rewritten, each only deleting the
  offending clause or adding "the university states" (19 reviewer notes, 9 copy counts, 6 NAAC copy, 4 grounding,
  2 top/best, 2 en dashes, 1 salary, 1 ranking, 1 Lucknow copy); 7 backing items re-added with QA-fetched excerpts of
  15 words or fewer and no em dash (Amity, BML Munjal, CCSU, MGU, NorthCap, OPJGU, Subharti).
- **Lucknow:** lib/data.ts (and integ 907e984) says examMode Online; the portal says one campus visit per semester for a
  pen-and-paper exam. lib/data.ts untouched; the exam claim is out of the profile until C02 merges, then re-add it from
  audits/verify/profiles-final/university-of-lucknow-online.json.
- **NAAC:** ATLAS A, Bennett A+, BML Munjal A, CU Tamil Nadu A+, Silver Oak A and SRHU A+ are out of profile text until
  lib/data.ts carries them (QUESTIONS Q87). The recognitions note "Approvals and the NAAC grade are shown from our records
  at the top of this page" now renders only when a NAAC badge renders; the career footnote only when an item is marked.
- **Changes other than the 77 recognition rows:**
  - amity-university-online | careerSupport[4] | rewritten | top/best | "University states 450+ top hiring partners." -> "University states 450+ hiring partners."
  - amrita-vishwa-vidyapeetham-online | usps[3] | removed | top/best | "Access to a startup incubator that received the National Award for Best Startup Incubator (2017)."
  - central-university-tamil-nadu-online | usps[0] | removed | NAAC not on record | "One of India's youngest central universities, with NAAC A+."
  - centurion-university-online | usps[3] | removed | top/best | "University cites NITI Aayog naming Centurion-Gram Tarang a best-practice reference for Odisha (2016)."
  - gla-university-online | usps[3] | removed | ranking/accreditor | "The portal lists WES recognition for GLA Online degrees, membership of IAU and IACBE accreditation fo...
  - graphic-era-university-online | usps[0] | removed | ranking/accreditor | "The university says it placed among the top 50 universities in India in NIRF 2025."
  - icfai-university-online | programmes.MBA.careerSupport[0] | rewritten | top/best | "Resume, interview and networking workshops plus access to IFHE's industry network (...
  - iift-online | usps[1] | removed | ranking/accreditor | "AACSB accreditation granted on 17 November 2021 (institution-level)."
  - jain-university-online | usps[2] | removed | ranking/accreditor | "Accredited by WES and recognised in the USA and Canada."
  - jamia-millia-islamia-online | usps[0] | removed | ranking/accreditor | "Ranked 4th among universities in NIRF 2025."
  - jaypee-university-online | careerSupport[0] | removed | top/best | "Placement assurance support for the top 100 learners, based on performance criteria."
  - jss-university-online | usps[1] | removed | ranking/accreditor | "No entrance exam ranking is used for admission."
  - kalinga-institute-industrial-technology-online | usps[3] | removed | ranking/accreditor | "Ranked 184th in THE Asia University Rankings 2025."
  - kalinga-institute-industrial-technology-online | usps[2] | removed | ranking/accreditor | "In the 501-550 band of Times Higher Education World University Ranking 2027."
  - kalinga-institute-industrial-technology-online | usps[1] | removed | ranking/accreditor | "Placed at rank 294 in QS World University Rankings: Asia 2026 (Asia ranking,...
  - kalinga-institute-industrial-technology-online | usps[0] | removed | ranking/accreditor | "Ranked 17th among Indian universities in NIRF 2025 (University category), pe...
  - kl-university-online | usps[2] | removed | ranking/accreditor | "Portal says it was rated Diamond under QS I-Gauge in 2021."
  - kl-university-online | usps[0] | removed | ranking/accreditor | "Portal cites NIRF 2025 rank 26 in the University category."
  - lovely-professional-university-online | usps[4] | removed | ranking/accreditor | "THE World University Rankings 2027: 4th among Indian universities (portal claim)."
  - lovely-professional-university-online | usps[2] | removed | ranking/accreditor | "Portal says online-mode degrees are recognised by WES for higher studies in Canada an...
  - lovely-professional-university-online | usps[1] | removed | ranking/accreditor | "NIRF 2025: 31st among all universities in India."
  - manav-rachna-online | usps[2] | removed | ranking/accreditor | "Portal lists WES recognition."
  - manav-rachna-online | usps[1] | removed | ranking/accreditor | "Portal says MRIIRS ranks 96 in NIRF 2025 University rankings."
  - manipal-academy-higher-education-online | usps[3] | removed | ranking/accreditor | "Degrees evaluated by WES, ICAS of Canada and IQAS."
  - manipal-academy-higher-education-online | usps[0] | removed | ranking/accreditor | "MAHE holds Institution of Eminence status and NAAC A++."
  - manipal-university-jaipur-online | usps[3] | removed | ranking/accreditor | "Degrees evaluated by WES, ICAS of Canada and IQAS; member of ACU."
  - manipal-university-jaipur-online | usps[1] | removed | ranking/accreditor | "Portal says MUJ is rated 5-Star for online learning by QS Stars."
  - mizoram-university-online | usps[2] | removed | ranking/accreditor | "University states NIRF rank 82 in the University category, 2025."
  - mohan-babu-university-online | usps[0] | removed | ranking/accreditor | "Main site lists QS-IGauge Diamond band and QS I-GAUGE IOH certification 2025-26."
  - nmims-online | programmes.MBA.highlights[0] | rewritten | reviewer note | "Specialisations shown on the hub: Marketing, Business Management, Operations and Data Scienc...
  - nmims-online | usps[4] | removed | top/best | "Awards listed include 'Best University Giving Online Degree' (Entrepreneur India, Jan 2022)."
  - nmims-online | learning[4] | removed | reviewer note | "On-campus immersion programme and bootcamp (marked with an asterisk on the portal)."
  - noida-international-university-online | usps[1] | removed | ranking/accreditor | "Memberships and recognitions listed: United Nations Academic Impact, WES, NAAC, AACSB...
  - op-jindal-global-university-online | usps[2] | removed | ranking/accreditor | "JGU states it holds AACSB International accreditation."
  - op-jindal-global-university-online | usps[1] | removed | ranking/accreditor | "JGU states it ranked first private university in India in OUTLOOK-ICARE 2024, fourth yea...
  - op-jindal-global-university-online | usps[0] | removed | ranking/accreditor | "JGU states it is an Institution of Eminence, one of only four private institutions with ...
  - parul-university-online | faculty[1] | rewritten | en/em dash | designation "Program Coordinator (MBA – Online) & Assistant Professor" -> "Program Coordinator (MBA Onl...
  - parul-university-online | faculty[3] | rewritten | en/em dash | designation "Program Coordinator (BBA – Online) & Assistant Professor" -> "Program Coordinator (BBA Onl...
  - parul-university-online | usps[3] | removed | ranking/accreditor | "Top 50 in NIRF Innovation Rankings 2023 (formerly ARIIA), per the university."
  - parul-university-online | usps[2] | removed | ranking/accreditor | "QS I-GAUGE overall rating DIAMOND, per the university."
  - shiv-nadar-university-online | usps[3] | removed | ranking/accreditor | "Shiv Nadar states it became the youngest university recognised as an Institution of Eminence (...
  - shiv-nadar-university-online | careerSupport[0] | removed | ranking/accreditor | "Graduates gain alumni status of Shiv Nadar Institution of Eminence."
  - shoolini-university-online | usps[0] | removed | ranking/accreditor | "The university says QS and THE World University Rankings 2023-24 ranked it No.1 private universi...
  - sikkim-manipal-university-online | usps[3] | removed | ranking/accreditor | "Degrees evaluated by World Education Services (WES)."
  - silver-oak-university-online | usps[0] | removed | NAAC not on record | "Holds NAAC Grade 'A' accreditation (university statement)."
  - srm-institute-science-technology-online | usps[1] | removed | ranking/accreditor | "The university describes the MBA as WES-recognised."
  - subharti-university-online | usps[1] | removed | ranking/accreditor | "The university says it ranks among the top 10% of universities in THE Impact Rankings 2026."
  - swami-rama-himalayan-university-online | usps[0] | removed | NAAC not on record | "NAAC 'A+' grade, as stated by the university."
  - university-of-calicut-online | programmes.MBA.highlights[1] | rewritten | reviewer note | "Intake up to 500 (prospectus, per the prior verify sheet)." -> "Intake up to...
  - university-of-lucknow-online | programmes.MBA.highlights[0] | rewritten | reviewer note | "2026-27 structure has three specialisation groups (Financial Management, Mar...
  - upes-online | faculty[0] | rewritten | reviewer note | qualification "Dr. (title only; degree not stated)" -> null
  - upes-online | faculty[1] | rewritten | reviewer note | qualification "Dr. (title only; degree not stated)" -> null
  - upes-online | faculty[2] | rewritten | reviewer note | qualification "Dr. (title only; degree not stated)" -> null
  - upes-online | programmes.MBA.highlights[1] | rewritten | reviewer note | "January and July intakes (from the exam-cycle table, per the prior verify sheet)." -> "Januar...
  - upes-online | careerSupport[3] | removed | salary/hike | "45% average salary hike, per an alumni survey (asterisked)."
  - upes-online | usps[1] | removed | top/best | "46 faculty recognised among the world's top 2% researchers by Stanford."
  - upes-online | usps[0] | removed | ranking/accreditor | "The portal says UPES is ranked the No. 1 private university in India in academic reputation."
  - uttaranchal-university-online | faculty[0] | rewritten | reviewer note | qualification "Dr. (degree not stated)" -> null
  - uttaranchal-university-online | faculty[1] | rewritten | reviewer note | qualification "Dr. (degree not stated)" -> null
  - uttaranchal-university-online | faculty[2] | rewritten | reviewer note | qualification "Dr. (degree not stated)" -> null
  - uttaranchal-university-online | faculty[3] | rewritten | reviewer note | qualification "Dr. (degree not stated)" -> null
  - uttaranchal-university-online | faculty[4] | rewritten | reviewer note | qualification "Dr. (degree not stated)" -> null
  - uttaranchal-university-online | faculty[5] | rewritten | reviewer note | qualification "Dr. (degree not stated)" -> null
  - uttaranchal-university-online | faculty[6] | rewritten | reviewer note | qualification "Dr. (degree not stated)" -> null
  - uttaranchal-university-online | faculty[7] | rewritten | reviewer note | qualification "Dr. (degree not stated)" -> null
  - vels-university-online | careerSupport[1] | rewritten | salary/hike | "Access to a job portal. The page states this does not guarantee a job, salary or promotion." -> ...
  - vignan-university-online | learning[4] | rewritten | reviewer note | "Pre-recorded video lectures, live interactive sessions and weekend mentoring sessions (per the 18...
  - vit-university-online | faculty[0] | rewritten | reviewer note | qualification "Dr. (degree not stated)" -> null
  - vit-university-online | faculty[1] | rewritten | reviewer note | qualification "Dr. (degree not stated)" -> null
  - vivekananda-global-university-online | programmes.MBA.highlights[0] | rewritten | reviewer note | "Choose from 12 specialisations, including MBA-DFAA (Digital Finance ...
  - atlas-skilltech-university-online | copy.intro | rewritten | NAAC not on record | ", and a NAAC 'A' grade." -> "."
  - bennett-university-online | copy.intro | rewritten | NAAC not on record | "It holds NAAC A+ and UGC entitlement, and its" -> "It holds UGC entitlement, and its"
  - bml-munjal-university-online | copy.intro | rewritten | NAAC not on record | "It holds a NAAC A grade, and its online MBA" -> "Its online MBA"
  - central-university-tamil-nadu-online | copy.intro | rewritten | NAAC not on record | " central universities and holds NAAC A+." -> " central universities."
  - silver-oak-university-online | copy.usps | rewritten | NAAC not on record | "Silver Oak states it holds NAAC Grade 'A' accreditation, and its online portal cites" -> "...
  - swami-rama-himalayan-university-online | copy.usps | rewritten | NAAC not on record | "SRHU holds a NAAC A+ grade and offers" -> "SRHU offers"
  - jss-university-online | copy.usps | rewritten | ranking/accreditor | "Admission does not use entrance exam rankings. " -> ""
  - bharathidasan-university-online | programmes.BBA.copy | rewritten | count without attribution | "It adds 10+ industry masterclasses" -> "The university states it adds ...
  - choudhary-charan-singh-university-online | copy.usps | rewritten | count without attribution | "CCSU leans on a legacy of over 55 years and on its UGC-entitled program...
  - dr-babasaheb-ambedkar-open-university-online | copy.usps | rewritten | count without attribution | "Its network spans 7 regional centres" -> "The university states its...
  - guru-kashi-university-online | copy.usps | rewritten | count without attribution | "The campus covers 100+ acres" -> "The university states its campus covers 100+ acres"
  - ignou-online | copy.usps | rewritten | count without attribution | "Scale is IGNOU's headline: over 69 regional centres" -> "Scale is IGNOU's headline: the university ...
  - manipal-academy-higher-education-online | copy.career | rewritten | count without attribution | "Learners also get over 1,700 self-paced skill modules." -> "The univer...
  - marwadi-university-online | copy.intro | rewritten | count without attribution | "taught by university faculty and get 400+ hours" -> "taught by university faculty, an...
  - mohan-babu-university-online | copy.intro | rewritten | count without attribution | "Its online programmes combine weekend live sessions with more than 400 hours" -> "...
  - northcap-university-online | copy.intro | rewritten | count without attribution | "Online learners get 300+ video lectures" -> "The university states online learners g...
  - amity-university-online | copy.usps | rewritten | grounding (QA section 6) | "AI and industry certifications are built into the degree, and live industry projects earn...
  - guru-kashi-university-online | copy.intro | rewritten | grounding (QA section 6): LMS claim unbacked | "Online learners use an e-learning LMS and the GKU Online mobile...
  - symbiosis-university-online | copy.faculty | rewritten | grounding (QA section 6): Kanade not in faculty list | " such as Dr. Sneha Kumari and Dr. Shantanu Kanade run"...
  - symbiosis-university-online | copy.intro | rewritten | grounding (QA section 6): intro repeated the learning bullets | "Its online school, SSODL, runs programmes 100% ...
  - university-of-lucknow-online | learning | removed | exam mode conflicts with lib/data.ts (re-add after C02) | "Students visit the campus once per six-month semester fo...
  - university-of-lucknow-online | copy.learning | rewritten | exam mode conflicts with lib/data.ts (re-add after C02) | " at six subjects per semester, with one campus vi...
  - amity-university-online | usps | re-added | grounding (QA section 6) | "An AI certification is embedded in the degree." excerpt "Boost your skills with Certification i...
  - bml-munjal-university-online | programmes.MBA.curriculum | re-added | grounding (QA section 6) | "Year 1 includes Business Statistics and Spreadsheets, Managerial Econ...
  - choudhary-charan-singh-university-online | programmes.MBA.highlights | re-added | grounding (QA section 6) | "Includes a summer training report with viva-voce (Sem III...
  - mahatma-gandhi-university-online | programmes.MBA.careerSupport | re-added | grounding (QA section 6) | "Semester 2 includes an internship with a viva voce." excerpt "...
  - northcap-university-online | programmes.B.Com.curriculum | re-added | grounding (QA section 6) | "Includes Financial Accounting, Income Tax, Banking, Cost Accounting, ...
  - op-jindal-global-university-online | programmes.MBA.highlights | re-added | grounding (QA section 6) | "Curriculum runs on two verticals, business management and analy...
  - subharti-university-online | learning | re-added | grounding (QA section 6) | "The portal links its own LMS." excerpt "lms.subhartidde.com"

## 2026-12-02 · Profile data load: 103 final profiles into data/university-profiles (branch feat/profile-enrichment, not pushed)

- **Why:** the profile pages and hubs are thin (audits/profile-enrichment-plan-2026-11-28.md). The 103 reviewed profiles in
  audits/verify/profiles-final/ are copied unchanged into data/university-profiles/<id>.json, except for the items
  check-university-profiles blocked. Those items were removed from the data. The gate and validator were not changed.
- **Removals (127):** 101 faculty rows over the 10-person limit (leadership plus faculty; leadership and
  the first faculty rows kept) across 28 universities, plus these 26 items:
  - bits-pilani-work-integrated-online | learning[4] | removed | contains a house-style filler word | 'Continuous assessment through graded assignments, quizzes, mid-semester and comprehensive exams.'
  - bml-munjal-university-online | learning[4] | removed | contains a house-style filler word | 'Modules on self-awareness, emotional intelligence, mindfulness and leadership (Personal Journey of Excellence)'
  - bml-munjal-university-online | programmes.MBA.curriculum[0] | removed | contains a house-style filler word | 'Year 1 includes Business Statistics and Spreadsheets, Managerial Economics, Managerial and Financial Accountin'
  - choudhary-charan-singh-university-online | programmes.MBA.curriculum[2] | removed | contains a house-style filler word | 'Sem III: Business Policy & Strategic Analysis, Entrepreneurship and Small Business Management, Organizational '
  - choudhary-charan-singh-university-online | programmes.MBA.highlights[1] | removed | contains a house-style filler word | 'Includes a summer training report with viva-voce (Sem III), a research report and a comprehensive viva (Sem IV'
  - dr-babasaheb-ambedkar-open-university-online | recognitions[2] | removed | regulatorCheck is DIFFERS | 'UGC-DEB'
  - dr-br-ambedkar-open-university-online | programmes.MBA | removed whole programme | dr-br-ambedkar-open-university-online has no MBA in lib/data.ts programs
  - dr-br-ambedkar-university-online | careerSupport[1] | removed | looks like a fee (₹/Rs/INR/lakh amount or fee/EMI/instalment wording) | 'The portal claims more than 5 lakh alumni across India.'
  - gujarat-university-online | programmes.BCA.copy | set to null | contains a URL or domain | 'The online BCA carries 132 credits over 4 years, including an internship and a system development project. Cou'
  - gujarat-university-online | programmes.BCA.curriculum[0] | removed | contains a URL or domain | 'Covers C, data structures, web technologies, MySQL, Java, operating systems, software engineering, SQL, ASP.NE'
  - guru-kashi-university-online | learning[3] | removed | contains a URL or domain | 'Learners use an e-learning LMS at elearn.gkuonline.in; the portal lists e-learning material details there.'
  - mahatma-gandhi-university-online | programmes.MBA.curriculum[3] | removed | contains a house-style filler word | 'Sem 4: Strategic Management, elective, problem-centred project work and comprehensive viva voce.'
  - mahatma-gandhi-university-online | programmes.MBA.curriculum[1] | removed | contains a house-style filler word | 'Sem 2: HRM, Financial Management, Marketing Management, Operations Management, MIS, Organisational Behaviour, '
  - mahatma-gandhi-university-online | programmes.MBA.careerSupport[0] | removed | contains a house-style filler word | 'Semester 2 includes an internship with comprehensive viva voce; placement assistance listed as a service.'
  - noida-international-university-online | partners[0] | removed | looks like a fee (₹/Rs/INR/lakh amount or fee/EMI/instalment wording) | 'D2L (Brightspace) LMS at studyonline.niuonline.edu.in'
  - northcap-university-online | programmes.B.Com.curriculum[0] | removed | contains a house-style filler word | 'Includes Financial Accounting, Income Tax, Banking, Cost Accounting, Auditing, Microfinance, electives, compre'
  - sharda-university-online | recognitions[1] | removed | regulatorCheck is DIFFERS | 'NAAC'
  - shiv-nadar-university-online | recognitions[1] | removed | regulatorCheck is DIFFERS | 'UGC-DEB'
  - sri-siddhartha-academy-online | recognitions[0] | removed | regulatorCheck is DIFFERS | 'UGC-DEB'
  - srm-institute-science-technology-online | copy.learning | set to null | looks like a fee (₹/Rs/INR/lakh amount or fee/EMI/instalment wording) | 'Students watch recorded lectures through the week and join live expert sessions at weekends. Assessment uses e'
  - srm-institute-science-technology-online | learning[5] | removed | looks like a fee (₹/Rs/INR/lakh amount or fee/EMI/instalment wording) | 'The portal links a D2L learning platform.'
  - srm-institute-science-technology-online | partners[0] | removed | looks like a fee (₹/Rs/INR/lakh amount or fee/EMI/instalment wording) | 'D2L (Brightspace LMS)'
  - subharti-university-online | learning[3] | removed | contains a URL or domain | 'The portal links an LMS at lms.subhartidde.com.'
  - vignan-university-online | recognitions[2] | removed | regulatorCheck is DIFFERS | 'NAAC'
  - amity-university-online | usps[2] | removed | excerpt contains an em dash (check-em-dash gate) | 'AI and industry certifications embedded into the degree.'
  - op-jindal-global-university-online | programmes.MBA.highlights[1] | removed | excerpt contains an em dash (check-em-dash gate) | 'Curriculum runs on two verticals, business management and analytics, with core and elective courses.'
  The last two: the excerpts are verbatim quotes and are never rendered, but check-em-dash blocks any staged em dash, and
  editing a quote would falsify it, so the whole item went.
- **False positives worth a look (not loosened):** "D2L" (an LMS name) matches the lakh shorthand rule, so the NIU and SRM
  D2L partner rows and an SRM learning item were dropped; "5 lakh alumni" (Dr BR Ambedkar) is not a fee but contains lakh;
  "comprehensive viva" and "Personal Journey of Excellence" are programme names caught by the filler rule. Any change to
  the rules is a decision for Rishi, not a data-load fix.
- **Checks:** the gate exits 0 on 103 files and its self-test still catches 24 injected defects. In a local build, 103 profile
  pages and 193 hubs carry new sections, and no spec page does. On every page with new sections: no rupee or lakh text, no
  href, no Edify brand, no NAAC/NIRF/UGC-DEB row and no excerpt field. Every excerpt in the data is 15 words or fewer, and
  267 appear only because the paraphrased claim or copy contains them. Head tags (title, meta, canonical, robots, JSON-LD)
  show 0 diffs from the previous tip across 1,786 /universities pages. Visible text changes on exactly 296 pages, once the
  build-date "last verified" month is masked.

## 2026-11-28 · Profile enrichment: rendering side for official-site profiles (branch feat/profile-enrichment, not pushed)

- **Why:** Rishi reports the university profile pages and programme hubs are thin (audits/profile-enrichment-plan-2026-11-28.md).
  Ten scraper agents are writing official-site facts to audits/verify/profiles/<id>.json. Reviewed copies will be dropped into
  data/university-profiles/<id>.json, and the pages need somewhere to render them that cannot leak a fee, a link to an
  official site, or an unsourced claim.
- **What:** lib/university-profiles.ts reads data/university-profiles/<id>.json at build time with fs (the
  lib/data/page-content.ts pattern) and returns null with no file. Its validator drops any item with no source URL and any
  item whose text looks like a fee (a ₹, Rs, INR or lakh amount, or fee, EMI, instalment or payment-plan wording), plus
  URLs or domains in text, em dashes and house-style filler words. components/UniversityProfileSections.tsx renders "Why
  students choose {name}", "Learning experience", "Career and placement support" (numbers and kind=university-claim items
  carry "As stated by the university"), "Faculty and leadership" (name, designation, qualification; plain text), "Recognitions
  and partners" and a "Sources checked on {date}" note that lists source domains as plain text. The hubs (UniProgramBody,
  so MBA, BBA, MCA, BCA and [program]) render programmes[KEY] highlights after the approvals, curriculum notes after the
  syllabus and programme career support after the placements block. Spec pages are untouched.
- **Decisions:** NAAC, NIRF and UGC-DEB recognitions are never rendered from the profile: ApprovalBadges already prints them
  from lib/data.ts (the Supabase-checked record) and a second scraped copy on the same page can only disagree. A recognition
  with regulatorCheck DIFFERS is dropped. Eligibility, duration and exam mode in programmes[KEY] are not rendered for the same
  two-sources reason. Excerpts are never rendered (they may be verbatim), only the paraphrased claim. The profile prop is
  passed only when it has something to render, so a university without a file gets byte-identical props.
- **Gate:** scripts/check-university-profiles.mjs (pre-commit, after check-page-content-json) runs the same validator and
  BLOCKS any file with a problem, because the loader's silent drop would otherwise hide a bad file. It also checks the id is
  a lib/data.ts university, every programmes key is in its programs, and the file is not the dev fixture. It runs an
  in-process self-test first: 22 injected defects (fees in claim, excerpt and copy; missing and non-URL sources; URL and
  domain; em dash; filler; bad date; id mismatch; DIFFERS; unoffered programme; unknown copy field; over-length list; a fee
  leaking into the rendered profile; B.Com not read as a domain) against scripts/fixtures/university-profile-sample.json.
- **Zero visible change without data:** no data/university-profiles/ files are committed. The built HTML of profile and hub
  pages was diffed against an origin/main build (see the hand-off).
- **Programme intro (coordinator addition):** `programmes.<KEY>.copy`, a 2-3 sentence writer intro, is the lead paragraph of
  "Programme highlights" on the matching hub, and that section renders with the intro alone. It passes the same text rules
  (no fee, URL, em dash or filler). Every field may be null: top-level copy and each of its keys, programmes.<KEY>.copy,
  each list, and a whole programmes entry. The self-test covers the nulls and two programme-copy defects (24 in all).
- **RSC payload:** round 1 added the hub blocks as extra JSX children, which put null entries in every hub's flight payload
  with no data. Each block now rides in the slot of the section it follows, so a hub without a profile has the same tree.
- **Unchanged:** titles, metas, canonicals, robots, JSON-LD, lib/data.ts, spec pages.
## 2026-12-02 · Integ follow-ups: Kurukshetra MBA sitemap date restored; Shobhit MBA red flag (branch fix/integ-followups, not pushed)

- **Why (F1):** the merge commit d10cf781 staged lib/data/page-content/kurukshetra-university-online-mba.json because
  the file differed between the two merge parents (C02 had changed it). check-sitemap-lastmod dates every staged
  page-content JSON to today, so /universities/kurukshetra-university-online/mba moved from 2026-11-28 to 2026-12-02
  although the page did not change in the merge. An inaccurate lastmod is what the check exists to prevent.
- **What (F1):** data/sitemap-lastmod.json entry set back to 2026-11-28 (the value at 09a07cc9). This commit does not
  stage the Kurukshetra JSON, so the hook leaves the date alone. The check is unchanged. The same merge also moved
  the DBU and Mahatma Gandhi MBA dates and dropped the Shobhit MBA entry, but those changes came in from C02 and
  match 09a07cc9, so they stay.
- **Why (F2):** the Shobhit MBA hub and 3 spec pages carry C02's entitlement doubt ("UGC DEB entitlement
  unconfirmed" in the hero), yet RedFlagsBlock still said "an online UGC-DEB approved MBA is valid".
- **What (F2):** RedFlagsBlock applies its existing mbaDebGap rewrite when `programmeModeDoubt(u.id, program)` is set,
  so the line reads "an online MBA listed on the UGC-DEB register is valid". Delivery doubt (DBAOU, Devi Ahilya) still
  takes precedence with its own flags.
- **Proof:** fresh `npm run build` of the branch and of d10cf781 (scratchpad integ-d10-base), both exit 0. Prerender
  diff 2265/2265 pages: only the 4 Shobhit MBA pages change, text only, 0 head changes, 0 pages added or removed.
  sitemap.xml differs in one line: Kurukshetra MBA lastmod 2026-12-02 back to 2026-11-28.

## 2026-12-02 · Merge integ 09a07cc9 (C02) into fix/integ-mode-gate-copy (branch not pushed)

- **Why:** QA passed items 1 to 5 on 21f4164f and failed item 6: the branch did not merge cleanly with integ/2026-11-28
  at 09a07cc9, which carries C02 (Shobhit MBA entitlement doubt, DBU spec floor, C01 partial counts). Nine files
  conflicted. QA set how each conflict resolves; this entry records it.
- **What:** lib/seo/mode-unverified.ts keeps both lists with a comment: C02 `MODE_UNVERIFIED_PROGRAMMES` is an
  entitlement doubt (Shobhit, "UGC DEB entitlement unconfirmed"), the C04 JSON is a delivery doubt (DBAOU, Devi
  Ahilya, "Delivery mode unconfirmed"). When both apply, delivery wins. UniHero, QuickFactsCard and ApprovalBadges keep
  both gates in that order; ApprovalBadges keeps C02's `debUnconfirmed` pill, an optional `program` prop and the "!"
  mark. Spec counts keep C02 precedence: DBU floor, then C01 partial, then C00 Sharda freeze, then the live list. The
  UniProgramBody FAQ runs C02 floor, Sharda floor, then C02 singular/plural. C02's schema descriptions are wrapped in
  `closeSchemaSentence` so none ends in "..". SectionAbout imports the union. FIX-LOG and QUESTIONS are unions with no
  colliding ids; Q-IG4 (Sharda track names, 4 of 5 DIFFER on sheet row 12) and Q-IG5 (Sharda "6 specialisations" vs
  portal 7) added, copy unchanged.
- **Proof:** fresh `npm run build` of the merge and of 09a07cc9 (scratchpad integ-c02-base), both exit 0. Prerender
  diff 2265/2265 pages: 12 change (the lpu-vs-chandigarh blog; Devi Ahilya and DBAOU MBA hubs and 3 spec pages each;
  SGT, VGU and Sharda MBA hubs), 0 head changes, 0 pages added or removed. Live diff of 2,996 URLs: 0 status changes,
  same 12 pages. The 8 gated pages are noindex,follow with no approval or online-delivery claim and no tick. Shobhit
  MBA hub and 3 specs unchanged vs 09a07cc9, no DEB approval claim. DBU 6 (LD "6+"), SGT and VGU no count, Sharda 6 /
  "At least 6", all as at 09a07cc9. /fees shows 125 and 61.
- **Left open:** Shobhit's red flags still carry the generic line "an online UGC-DEB approved MBA is valid", as at
  09a07cc9. It is not a claim about Shobhit; changing it is outside this merge.

## 2026-12-02 · Mode gate round 2: red flags, placements, ABC block, badge mark, Sharda FAQ count; C00 verify sheets (branch fix/integ-mode-gate-copy, not pushed)

- **Why:** QA on e24154e0 (audits/qa/2026-12-02-integ-mode-gate-copy.md) failed item 1. The 8 gated MBA pages (DBAOU and
  Devi Ahilya hubs and their 3 spec pages each) had lost the approval and "Classes Online" claims, but three components
  the first round did not reach still described an online programme: RedFlagsBlock ("An online MBA from ...", "career
  services it offers online learners", "LMS forums", "an online UGC-DEB approved MBA is valid"), SectionPlacements
  ("Placement support for online learners", "on the online MBA") and Devi Ahilya's content JSON ABC block ("mandatory
  for online programme enrolment").
- **What:** all three read the same flag, `bodyDebBasis(...)?.deliveryUnconfirmed`. RedFlagsBlock swaps in three
  mode-neutral flags: the mode is not confirmed so do not plan around live sessions, placement is not a guarantee, and the
  brand-equity caveat without "online". SectionPlacements drops "online" from its two sentences, keeping the old JSX for
  every other page so their text does not move. UniProgramBody skips the ABC block, as it already skips the TL;DR,
  UGC-DEB section and JSON FAQs. ApprovalBadges prints a red "!" instead of the green tick for that status only.
- **Sharda (QA item 2):** the template FAQ "What specialisations ... in MBA?" (and its FAQPage JSON-LD) still said "5
  specialisations" beside the 6+ head freeze. It now reads frozenMbaSpecCount like q5: "At least 6. edifyedu.in holds
  these: ...". No number was typed.
- **Provenance (QA P1):** the 20 C00 MBA verify sheets of 2026-11-28 that lib/data.ts and this log cite were never
  committed (they sat untracked in the mba-c00 worktree). They are now in audits/verify/, copied byte-for-byte and not
  edited (commit 5c9c67bf).
- **Proof:** a fresh base worktree at 2efbd3fa (the old one was gone) and this tip, both built, both under next start.
  The whole-site prerender diff and a 2,996-URL live diff give 0 status changes and 0 head changes. Only these changed:
  the 8 gated pages, the SGT and VGU hub JSON-LD (full stop), the lpu-vs-chandigarh post text, and the Sharda hub (text,
  plus JSON-LD for the count only). On the 8 pages the approval, "Classes Online", LMS, "online learners", "on the online
  MBA", "An online MBA from", ABC-enrolment and green-tick strings are all 0. The only "live sessions" hit is the new flag
  that tells readers not to assume them. /fees still reads 125 and 59.

## 2026-12-02 · C00 post-merge R3/N1/N2: CU specialisation counts in lpu-vs-chandigarh, Sharda Q5 count (branch fix/integ-mode-gate-copy, not pushed)

- **Why:** audits/qa/2026-12-02-mba-facts-c00-postmerge.md R3 found lib/blog.ts lpu-vs-chandigarh-university-online-mba-2026
  still printing CU as 26 (table cell, "The 26 or 12 count") and listing FinTech as a CU specialisation, while its own meta,
  H2 and body say 25. audits/verify/chandigarh-university-online-mba-2026-11-28.md row 10: onlinecu.in lists 25, and
  "MBA FinTech (Grant Thornton Bharat)" is a separate programme. N2: "All the LPU tracks plus" listed 15 names but said
  "the extra 13".
- **What:** table cell and "26 or 12" now 25. Against row 10 and the post's own LPU list, 10 of LPU's 12 have a
  same-named or close CU match and CU's other 15 are exactly the 15 names the post already listed, so the intro now says
  that and "These 15". The "do not appear on LPU's list" paragraph drops FinTech and adds the two sheet names it had left
  out (Entrepreneurship; Data Science and Artificial Intelligence, flagged like Banking and Insurance as a different
  framing of an LPU track), so it says Fifteen. Thirteen, as first briefed, would have contradicted the 15 two sections up
  and undercounted CU's own list. FinTech is gone from the three "choose CU for" lines, because it is not an elective.
  No fee sentence was touched; updatedAt was already 2026-12-02.
- **Sharda (N1):** the Q5 answer said "offers 5 specialisations ... on the programme list edifyedu.in holds" beside the
  frozen "6" in the hero, JSON-LD and heads (portal prints 7). q5 now reads frozenMbaSpecCount: when the freeze is above
  the held list it says "at least 6" and shows the held tracks without a second count. No number was typed by hand; only
  Sharda has a freeze entry.
- **Proof:** in the next start build, the post has 0 "26", 0 "Fourteen" and 0 "FinTech" in text and JSON-LD; its head is
  unchanged. Whole-site diff against 2efbd3fa: this commit changes only the post's text and the Sharda MBA hub's text.

## 2026-12-02 · Programme mode gate reaches the MBA body copy (branch fix/integ-mode-gate-copy, off integ 2efbd3fa, not pushed)

- **Why:** the C01 post-merge QA (audits/qa/2026-12-02-mba-facts-c01-postmerge.md, item 2) failed the DBAOU MBA hub. C04's
  programme-level gate (lib/data/mode-unverified-programmes.json) noindexed the hub and printed a note saying the MBA is
  not confirmed online, but the hero eyebrow ("UGC DEB Approved"), hero sub line, approval badge, overview ("recognised
  by UGC DEB", "live and recorded sessions"), Quick Facts ("Classes Online", "Approval UGC DEB") and the validity FAQ
  ("Yes ... is UGC-DEB approved") still asserted both claims on the same page. Devi Ahilya's MBA hub had the same
  contradiction. Every one of those surfaces read the university-level shouldIndexUniversity or the C03 MBA DEB gate,
  and neither knows about a programme-level entry.
- **One mechanism, not four:** lib/seo/deb-basis.ts gains programmeModeBasis, which turns a JSON entry into the same
  DebBasis shape the C03 gate uses (sentence = the entry's own status text, so no new fact), plus a
  deliveryUnconfirmed flag. bodyDebBasis now returns it, so the badge, Quick Facts approval row, validity FAQ (and its
  FAQPage JSON-LD), sample-certificate copy and schema prose follow without new code. Only the surfaces that claim
  online delivery read the flag: UniHero (eyebrow "Delivery mode unconfirmed", the wording the REVA gate already uses,
  and a neutral sub line), QuickFactsCard (no Classes row), SectionAbout (a "What We Can Confirm" section, the REVA
  pattern), SectionWhoCanApply (drops the "UGC DEB approved degree" fit line), AdmissionSteps (no LMS/live-session
  promise), the spec FAQ "Can I work while doing ...", and UniProgramBody, which skips the content JSON TL;DR, UGC-DEB
  section and FAQs (Devi Ahilya's JSON was written as an approved online MBA).
- **Kept as is on purpose:** titles, H1s and meta descriptions (frozen; C04 kept H1s with titles, and C03 keeps metas
  on debBasis). The indexed university profiles: profileDebBasis is the old bodyDebBasis and UniversityPageClient and
  the profile's ApprovalBadges (no program prop) use it, so neither profile moves (Q-IG2). Madurai Kamaraj and Mumbai
  have entries too, but their MBA hubs already 404.
- **"accredited..":** SchemaBlock and the MBA hub's EducationalOccupationalProgram closed their prose with a literal "."
  after the NAAC fragment's own "." when C01's partial-list guard dropped the count clause. New closeSchemaSentence in
  lib/seo/program-schema.ts adds the full stop only when missing. At 2efbd3fa it fired on SGT and VGU (4 blocks); MMU and
  SAGE no longer carried it after the C00 merge.
- **Proof (base 2efbd3fa against this branch, both built, next start):** 2,996 URLs (sitemap plus every /universities
  link in the build) fetched from both, 0 status changes, 0 title/description/robots/canonical/og/twitter changes. JSON-LD
  or text changed only on the DBAOU and Devi Ahilya MBA hubs and their 6 spec pages, the SGT and VGU MBA hubs (full stop
  only), plus the second commit's post and Sharda hub. On the 8 gated pages: 0 "UGC DEB Approved", 0 "Classes Online", 0
  "recognised by UGC DEB", 0 "is UGC-DEB approved", 0 live-session lines; status note present once; titles identical.
  /fees still "125 Universities Compared" and "published total fee for 59".

## 2026-12-02 · MBA C02 QA R1 and merge onto integ 2efbd3fa (branch fix/mba-facts-c02, not pushed)

- **R1 (audits/qa/2026-12-02-mba-facts-c02-premerge-rerun.md):** the DBU MBA hub QuickAnswers said "It offers 1
  specialisations" (q2 lead, also in the FAQPage JSON-LD) and "Against: 1 specialisations, a narrow choice". dbuonline.in
  lists 7. DBU now sits in C01's META_MBA_SPEC_COUNT (lib/seo/meta-freeze.ts) at 2, the count main printed, so
  isPartialSpecList drops the count and the con from q2 and switches q5 to the partial-list wording. Built HTML: 0 hits
  for "1 specialisation" or "narrow choice" in text or JSON-LD. The hub head ("2+") and profile head ("6+") match integ.
- **Why the floor file stays:** step 3 allowed retiring lib/seo/spec-count-floor.ts only if C01's helpers gave identical
  output apart from R1. They do not. C01 drops the count from the Program/Course JSON-LD, where main prints "2+", and
  prints "Partial list" labels where C02 prints "n/a" or no count. So every line two chunks share checks in this order:
  the C02 floor (DBU), then the C01 partial list (SGT, VGU), then the C00 head freeze (Sharda), then the live list. The
  shared lines are the hub Program JSON-LD, SchemaBlock, UniHero, the UniProgramBody FAQ, CompareClient,
  ProgramPageClient and ProgrammeComparisonTable. The built pages show DBU's /programs/mba row as "n/a" and VGU's as
  "Partial list". Heads match integ on all 20 SGT, VGU, Sharda and DBU profile, hub and spec pages. Sharda's text and
  JSON-LD counts also match integ.
- **Merges:** integ 7058a96 (C01, C03), 27693c02 (city-state ratchet, nothing new) and 2efbd3fa (C00). They follow the
  QA notes:
  - One programme gate. shouldIndexUniversity(id, program) carries the C02 Shobhit doubt. shouldIndexProgramme adds the
    C04 JSON. The hub decision and robots lines add C03's isMbaDebGated.
  - app/sitemap.ts keeps the Shobhit exclusion beside C04's and C03's.
  - The Shobhit hub keeps its breadcrumb JSON-LD and drops only the programme schema.
  - /fees uses C05's pricedHead/publishedHead with TITLE_COUNT = max(pricedHead, 125).
  - Fee tokens apply MBA_HEAD_FROZEN_FEELESS first, then mbaHeadFeeToken.
  - redirects.json keeps both sides, with no duplicate sources.
- **Bharathidasan MBA dropped out of the sitemap in the merge, and that is fixed.** C00 redirects every Bharathidasan
  MBA spec URL. C02's redirect-source skip in scripts/build-valid-urls.js then left the pair with no manifest row.
  backfill-manifest-from-data.js rebuilds valid-urls.json from the manifest, so the indexable hub vanished. The skip now
  keeps one hub-only row (spec_slug '', the same shape the multi-name-cell repair writes) for a pair it would otherwise
  empty. valid-urls.json now equals integ's. The sitemap differs from integ only by Shobhit MBA (2,258 vs 2,259).
- **/fees:** the title is "125 Universities Compared". The meta says "published total fee for 61". That is integ's
  frozen 59 plus MGU (Rs 1,00,000) and ADBU (Rs 96,000), which C02 gives printed totals; both read "On request" on integ.
  The body says 62: C05's head view freezes one row, the same gap QA saw.
- **21 posts dated 2026-12-02:** check-blog-updated-at compares with HEAD only. Integ had edited these posts on 28 Nov,
  when they were already dated 2026-11-28. Accepted by the coordinator; the gate is unchanged.
- **Gates:** fee-baseline 197, blog-fees 1672, em-dash 224, city-state 26. None rose. `npm run build` exits 0.

- **QA fixes (2026-12-02, audits/qa/2026-11-28-mba-facts-c02-premerge.md):**
  - F1, DBU spec counts. dbuonline.in lists 7 MBA specialisations; removing General Management left 1 in our data, and the
    other six wait for Q-C02-7 (content freeze). New lib/seo/spec-count-floor.ts holds the heads at their old counts,
    which stay true (hub "2+", profile "6+", program JSON-LD "2+"), like SPEC_TITLE_COUNT_FLOOR. Body copy prints no
    count below the official one for a floored programme: the hero eyebrow and fallback sub, the hub FAQ (now "Specialisations
    with a page on edifyedu.in ... lists more"), the profile stat tile, the programme comparison table, the /programs list
    and /compare. The eyebrow and FAQ now say "1 Specialisation" in the singular for every university. Remove the entry when
    Q-C02-7 adds the specs.
  - F2, MGU and ADBU JSONs still said "talk to our counsellor for the current fee" / "does not yet hold a verified fee"
    beside a shown fee. tldr, about, fees.body, red flags and the fee FAQs now state the printed totals with the indicative
    note; ADBU describes its three printed options and sums nothing; MGU FAQ 9 says both list 3 specialisations (it said
    MGU offers more), its admission step says 3 tracks (said 5), and its tldr/about say NAAC A++ as lib/data.ts and the
    hero do (said A). Gated fields carry only figures getExactFee returns. A sweep of all 60 MBA hub JSONs for fee-less
    wording beside a shown fee (detector proven on the old MGU file, 2 hits) finds only DY Patil and NIU, which state
    their fee and then say to confirm it, so they are left.
  - F3, integ C4 counts a labelled fee with only list + listLabel as "not a total". MGU, ADBU and KUK print a programme
    total, so each breakdown now carries that total as its single mode. Display and head tokens are unchanged.
  - N1, the Tamil Nadu post no longer credits Vels with an unsourced range ("Vels lists ₹35K to ₹1.4L" removed).
- **Five fees held (Q-C02-8, coordinator decision, same as C01 and C03):** setting AMET, JMI, JSS, Karunya and Lucknow
  MBA to "Not published" took check-fee-baseline from 205 to 208 (MGU and ADBU leave rule 4a, -2; the five enter rule 4c,
  +5). The gate forbids a rise and the baseline may not be raised, so their feeMin/feeMax, MBA pd.fees and mirrors are
  restored byte-identical to main, with a comment saying the portal prints only per-period figures (or nothing, or a
  conflicting header). Holding is the status quo, not a new publication; removal waits for Rishi. Their hubs keep their
  main index state. The baseline falls 205 to 203 (MGU and ADBU).
- **Why:** the 19 fact-checker sheets audits/verify/{id}-mba-2026-11-28.md found online MBA facts on our pages that the
  universities do not print: totals that are our own sums or placeholders, eligibility percentages no portal states,
  specialisations not offered, a wrong exam mode, and one MBA with no current UGC-DEB row. Only rows with status FOUND
  and verdict DIFFERS or MISSING were applied. Rishi's 28 Nov majors rule (VIT, Bharati Vidyapeeth, Alliance in this
  chunk) overrides the brief for their fees.
- **Fees set (published totals, with feeBreakdown source and feePlans rows as printed):**
  - MGU: Rs 1,00,000 total fee, Rs 25,000 per semester (cdoe.mgu.ac.in), application and exam extras.
  - ADBU: Rs 96,000 total programme fee, full payment. The Rs 48,850 per year and Rs 25,275 per semester figures are
    instalment plans, so they sit in feePlans only, not feeBreakdown modes (modes feed ranges as totals).
  - Kurukshetra: Rs 1,02,000 lumpsum label and Rs 25,500 per semester (no total on the semester row), re-appear fee.
  - DBU: feePlans Rs 1,20,000 and the Rs 30,000 x 4 semester row DBU prints, plus Rs 1,500 exam fee per semester.
- **Fees with no portal total, HELD (see the first bullet):** Karunya Rs 1,40,000 (prints Rs 35,000 per semester
  only), JMI Rs 50K (prints Rs 35,000 a year plus Rs 1,500), Lucknow Rs 80K (prints Rs 25,000 per semester), JSS
  Rs 1L-2L (prints INR 1,00,000 per year), AMET Rs 2L (prints no fee). Q-C02-1. The 60000/200000 placeholder pair is removed
  from DBU and SPPU (feeMin/feeMax 0), which changes no suppression count and no index state.
- **SPPU held:** its Rs 1,60,880 matches nothing in order PGS/2835 (Sem-I Rs 40,600, Part-II Rs 39,600), but
  sppu-online-mba-review says Rishi confirmed Rs 40,220 per semester on 24 Aug and its seoTitle quotes Rs 1.61L.
  Removing it would either change a title or leave the review contradicting the data. pd.fees kept; Q-C02-3.
- **Index state (hub diff):** MGU and ADBU now show an exact fee. Shobhit MBA went NOINDEX through the new programme
  gate (below). No other hub of the 537 changed.
- **Head freeze:** the MBA hub and MBA spec heads are fee-led, so the fee fixes would have rewritten 2 heads.
  lib/seo/mba-fee-title-freeze.ts keeps the old token (MGU and ADBU fee-less) until Rishi answers Q-C02-2,
  mirroring the BBA freeze. The same token feeds the university profile head. Two count-led titles are held too: /fees keeps "125 Universities Compared"
  (Math.max with priced.length, which fell to 123; the table compares every row) and
  /programs/mba/specializations/business-analytics keeps "31+" (a floor; VIT offers it per its sheet, Q-C02-7).
- **Meta changes left in (truthful counts, listed for QA):** MGU hub and profile spec count (5+ to 3+, and the
  profile drops "5+ specialisations"), DBU hub and profile (2+ to 1+, 6+ to 5+), /fees "published total fee for"
  61 to 63. Freezing them would keep a false count. Shobhit MBA hub and spec pages get the "cannot confirm" meta
  (noindex now).
- **Manifest regeneration:** prebuild rebuilds programs-manifest.json from the Excel, which still lists MGU MBA
  Business Analytics and Operations. scripts/build-valid-urls.js now skips any spec row whose URL is an exact source in
  lib/data/redirects.json, so a withdrawn spec stays out after every build (only those 2 rows matched today).
- **Eligibility as printed:** DBU 45%, JIIT 40% aggregate with all subjects cleared, JSS profession-specific, AMET
  as printed, and Kurukshetra and ADBU with no minimum percentage published (pct 0, the Galgotias pattern). The ADBU, JIIT and
  Kurukshetra hub JSONs said 50% and were corrected.
- **Exam mode:** Lucknow examMode 'Exam Centre' and added to CONFIRMED_EXAM_MODE (campus, pen and paper), so it takes
  the centre tier. Tagline and forWho no longer say "dual specialisation".
- **Specialisations:** MGU keeps HRM, Marketing and Finance (Business Analytics and Operations Management removed);
  DBU drops General Management. The MGU hub JSON said 5 specialisations in 9 places; now 3. Manifest rows removed, spec
  allowlist and canonical map rebuilt, and the 12 spec URLs that left the allowlist (10 MGU incl. aliases, 2 DBU)
  301 to their MBA hub in lib/data/redirects.json, as MUJ/MAHE MSc did. No URL was deleted without a redirect.
  Missing specs listed in Q-C02-7 (VIT, Karunya, DBU, GNDU); no pages created (content freeze).
- **Shobhit MBA:** the DEB register has no Online MBA row for 2025-26 or 2026-27. lib/seo/mode-unverified.ts gains
  MODE_UNVERIFIED_PROGRAMMES ('shobhit-university-online|MBA'): shouldIndexUniversity(id, program) is false for that
  programme only. Call sites that state entitlement pass the programme (hub and spec robots and description,
  programme JSON-LD, Course JSON-LD, hero eyebrow and sub and DEB line, About section, FAQs, class and exam sections,
  the UGC DEB badge ("Entitlement unconfirmed"), the Quick Facts approval row, the sample-certificate equivalence line,
  sitemap). Title and onlinePrefix sites do not, so no title changes and the university profile is untouched. The
  wording says "cannot confirm", not "closed", because a missing DEB row has several meanings. Q-C02-5.
- **officialUrl:** MGU cdoe.mgu.ac.in, VIT vitonline.in, Karunya kcode.karunya.edu, JMI admission.jmi.ac.in, ADBU
  dbuniversity.ac.in/dbucdoe, Lucknow luonlineeducation.in, AMET ametuniv.ac.in/odl-programs, GNDU gndu-online.in
  (each linked from or on the university's own domain). Not set: SPPU (sppuef.in lists no PG programme), SRM Sikkim
  (srmus.ac.in does not link onlinesrm.in, Q-C02-6), Kurukshetra (no MBA-specific portal row FOUND).
- **NAAC:** SRM Sikkim A+ added to data/naac-verified.json with validTill null (NAAC Sl 353, U-0764, "SHRI RAMASAMY
  MEMORIAL UNIVERSITY SIKKIM", cycle 1, CGPA 3.26, declared 22-09-2023). It was wrongly NOT LISTED in
  audits/naac-audit-2026-11-19.md because that search used "SRM University Sikkim"; removed from Q42 there and in
  QUESTIONS. No end date computed.
- **Blogs:** the blog fee ratchet showed 5 posts gaining unverified figures once those fees left lib/data.ts. The
  false figures were removed, not allowlisted: online-mba-uttar-pradesh-2026 (Lucknow Rs 80K, "dual specialisation"),
  online-mba-tamil-nadu-2026 (Karunya, AMET), online-mba-karnataka-2026 (JSS), online-mba-northeast-india-2026 (ADBU
  placeholder replaced by Rs 96,000). updatedAt bumped. Baseline went down 1771 to 1762.
- **Mirrors:** lib/data-slim.ts and data/fees-hub-data.json updated for the 9 changed feeMin/feeMax; llms.txt checked.
- **Deferred:** SASTRA, Ganpat (BLOCKED sheets) and Shobhit beyond the DEB point: no change. VIT fee, EMI and
  Business Analytics; BVP Rs 1,76,000 and backlog fee: majors rule, not applied. GNDU fee (sheet NOT FOUND) unchanged.
  JMI specialisations (row NOT FOUND) unchanged. SRM Sikkim EMI Rs 4,584 not set (emiFrom is 0, no sourced field).
  NIRF: no changes. The UP blog still says all 14 UP universities are UGC-DEB entitled, which includes Shobhit; listed
  for the Shobhit answer (Q-C02-5) rather than rewritten here.

### Major-university fee differences (not applied)

| University | Field | lib/data.ts | Portal | URL |
|---|---|---|---|---|
| VIT | MBA programme fee | Rs 1,60,000 | "PROGRAMME FEE ₹1,80,000"; application fee Rs 1,200; Rs 10,000 at registration | https://registration.vitonline.in/master_of_business_administration |
| VIT | Re-examination fee | not shown | INR 1,000 per course (FAQ) | same |
| VIT | EMI | emiFrom unchanged | no monthly figure printed | same |
| Bharati Vidyapeeth | MBA fee | Rs 1,78,000 (Rishi-confirmed 13 Nov) | "Program Fees (Tuition + Exam fees)" Rs 1,76,000 | https://bharatividyapeethonline.com/courses/mba/ |
| Bharati Vidyapeeth | Backlog exam fee | not shown | Rs 400 per subject, charged separately | same |
| Bharati Vidyapeeth | EMI | emiFrom unchanged | no EMI figure printed | same |
| Alliance | none | | no fee difference in the sheet | |

A Rs 400 BVP backlog row added to feePlans earlier in this branch was reverted under the rule.
## 2026-12-02 · Merge C01 (f90272d) into integ/2026-11-28 (local, not pushed)

- **Why one mode gate:** C01 shipped its own programme gate (MODE_UNVERIFIED_PROGRAMMES in lib/seo/mode-unverified.ts) for
  DBAOU's ODL-only MBA, and C04 shipped lib/data/mode-unverified-programmes.json for the same job. Two lists for one rule
  drift. DBAOU|MBA is now an entry in the C04 JSON (status from
  audits/verify/dr-babasaheb-ambedkar-open-university-online-mba-2026-11-28.md), and the C01 set,
  shouldIndexUniversityProgramme and its prune-script parser were dropped in the merge.
- **What moves with the fold:** robots and sitemap output are the same as keeping both gates (DBAOU MBA hub and every
  MBA spec page noindex,follow and out of the sitemap). The C04 gate also prints its status note on the DBAOU MBA hub
  and drops the MBA Course JSON-LD there, which the narrower C01 gate did not do. Titles and metas do not move.
- **Conflicts resolved:** the mode gates in app/sitemap.ts, lib/seo/should-index.ts and the MBA spec page take integ's
  C04 and C03 gates (shouldIndexProgramme, isMbaDebGated). The MBA hub keeps MBA_HEAD_FROZEN_FEELESS for feeTok, then
  the C01 META_MBA_SPEC_COUNT specCount and specClause. The schemas keep integ's body DEB basis plus the C01
  partial-list guard. resolveSpec keeps integ's retired-result check (the same rule as C01's). next.config.js and
  spec-slug-consolidation are the union. spec-allowlist, url-canonical-map, valid-urls and placeholder-fee-ranges were
  rebuilt by their builders. sitemap-lastmod is a three-way key merge with no true conflicts. Baselines take the lower
  value and the hook recomputes them. QUESTIONS is the union by id; Q86 keeps integ's text because C01 did not edit it.

## 2026-11-28 · Schema duration parse on the bca, mba, mca and [program] hubs (branch fix/schema-duration-parse, not pushed)

- **Why:** the hub pages built Course `timeToComplete` with `pd.duration.replace(/[^0-9]/g, '')`, which strips every
  non-digit and joins the numbers that are left. "2 Years (4 Semesters)" became P24Y, "3 Years (6 Semesters)" P36Y,
  "3 Yrs (max 5)" P35Y and "1 Year (12 Months)" P112Y. The same page's `timeRequired` and `courseWorkload` (SchemaBlock)
  already said P2Y or P3Y, so each affected page contradicted itself in its own JSON-LD. 911d45c fixed the BBA hub and
  SchemaBlock inline; the other four hub files still had the old parse.
- **What:** new lib/seo/duration.ts `durationYears(duration, fallback)` reads the first number, the rule 911d45c used.
  The bca, mba, mca and [program] hub pages, the BBA hub and SchemaBlock now all call it, so the six copies are one.
  Fallbacks are unchanged (3 for BBA/BCA, 2 elsewhere).
- **Proof (next start, base 911d45c against head, all 2,150 valid-urls plus 1,014 other university x programme hub
  URLs):** 0 status changes and 0 changes to title, meta description, robots, og/twitter title and description or
  canonical. 39 `timeToComplete` values changed and each now equals the page's own `timeRequired` and `courseWorkload`:
  P24Y to P2Y (20), P36Y to P3Y (13), P244Y to P2Y (3), P34Y to P3Y (1, MMU BCA), P35Y to P3Y (1, ADBU BCA, a hub not
  in valid-urls), P112Y to P1Y (1, OP Jindal MBA, "1 Year (12 Months)"). No `timeRequired` or `courseWorkload` value
  moved. QA had counted 20; the full crawl found 39.
- **Not touched:** CompareClient's display-only duration sort, which is not schema.

## 2026-11-28 · DSU: Q80 answered, fee dated, back in the answer-first block (branch fix/dsu-official, not pushed)

- **Why:** Q80 held three things back for DSU: B1 fee provenance, B4's answer-first block and a dated exam row, all
  because dsuonline.com was not proven to be DSU's own portal. The fact-checker read www.dsu.edu.in today (HTTP 200, no
  challenge) and its "Online Degree Programs" links go to https://dsuonline.com (audits/verify/conflicts-scrape-2026-11-28.md
  rows 16-17). With the portal confirmed, the 18 Nov figures could be re-read and dated.
- **B2:** no change needed. lib/data.ts already had officialUrl https://dsuonline.com (B3, 18 Nov) and the profile
  already emits sameAs for it, so check-official-urls holds its count rather than rising.
- **B1:** dsuonline.com/online-mba re-read today with unicrawl (audits/verify/dsu-official-2026-11-28.md). "Total Fees
  INR 1,30,000" matches the page's ₹1,30,000 and its label, and every feePlans row matches. New UNIVERSITY_PROVENANCE
  entry: fee dated 2026-11-28; deb and naac from the 18 Nov regulator reads, which never depended on the portal; no nirf
  entry (DSU holds no NIRF rank). feeVerifiedOn and feePlans.checkedOn moved to 2026-11-28 so the fee tile, the fee table
  and the block all show one date. DSU left check-fee-provenance's ALLOWED_GAP_IDS and KNOWN_GAPS (both only shrink),
  leaving ACU as the one gap.
- **B4:** DSU is back in ANSWER_FIRST_IDS (9 hubs). Total fee ₹1,30,000, eligibility from row 8 (3-year bachelor's,
  not less than 50% aggregate in all years, relaxation up to 45% for SC/ST/OBC), exam mode "Online" from "Online
  Examination", each "Checked 28 Nov 2026". These are the stat grid's figures, so the block no longer contradicts it.
- **Q80** marked resolved in QUESTIONS-FOR-RISHI.md.

## 2026-11-28 · C4 QA round 3 rerun fix: payment step scoped to a no-payment-plan rule (branch fix/c4-shivaji-mba, not pushed)

- **Why:** QA (audits/qa/2026-11-28-c4-shivaji-mba-premerge-rerun2.md) found the B2 swap ("Pay the fee as listed by
  the university") on all 11 ids in NO_UNSOURCED_FEE_COMPONENTS, 116 pages. That set means "no lender or study
  material named", not "no payment plan": LPU, Amrita and Vignan print payment modes on their own sites, so those
  pages lost a true claim.
- **F1:** the swap now follows hasNoPublishedPaymentPlan (components/FeeBreakdown.tsx): the id is in the set AND its
  sourced feeBreakdown for that programme has no payment modes, no list/net pair, no per-semester figure, and there
  is no feePlans table. On 2026-11-28 that is Shivaji MBA only. LPU, Amrita, Vignan and the other set members keep
  "Semester-wise, EMI or one-shot payment" as on main.
- **Low 1 (GGSIPU BBA and B.Com):** listLabel '₹15,000 × 6 semesters; ₹400 one-time charges extra', and
  joinListLabel keeps a "; " tail outside the brackets: "₹90,000 (₹15,000 × 6 semesters); ₹400 one-time charges
  extra". The ₹400 no longer reads as part of the ₹90,000. Same prospectus facts (₹200 alumni plus ₹200
  registration, one-time), wording only.
- **Low 2 (MATS):** a one-price label that states arithmetic ("×") now reads "For the MATS University online MBA,
  edifyedu.in's figure is ₹1,50,000 (course fee, ₹75,000 × 2 years, 2025-26 fee structure)", so the total is not
  credited to MATS. Shivaji keeps "lists a fee of". Answers diff: MATS Q1 only. The derived totals themselves are
  Q87, with Rishi.

## 2026-11-28 · C4 QA round 2 fixes: no "total" for a labelled fee on listings, no unsourced payment step, neutral one-fee wording (branch fix/c4-shivaji-mba, not pushed)

- **Why:** QA round 2 (audits/qa/2026-11-28-c4-shivaji-mba-premerge-rerun.md) found Shivaji's fee printed as an
  all-inclusive total on two indexed listing pages, an unsourced "Semester-wise, EMI or one-shot payment" step on
  its hub, and a new sentence calling MATS's ₹1,50,000 "published" when MATS prints ₹75,000 a year and the total is
  our own multiplication.
- **Merged origin/main 5ccbe37 first.** Conflict in data/blog-fee-baseline.json only, resolved to the per-slug
  minimum of both sides (1771); the gate then lowered it to 1770.
- **B1, /universities and homepage cards (lib/card-fees.ts, UniversityCard):** CardFee carries `labelled` from
  isLabelledFee, and a labelled fee's card heading reads "MBA fee" instead of "MBA total fees". Applies to every
  labelled fee (CU, LPU, MUJ, UU, Bharati, Shivaji, MATS, GGSIPU and the BBA ones), figures unchanged.
- **B1, /fees:** a labelled fee prints its label (formatExactFeeDetail) under the figure in the "Total Fee" column,
  desktop and mobile. The "published total fee" count no longer counts a list-only labelled fee (one figure whose
  label says what it covers: Shivaji's exam and eligibility fees extra, MATS's and GGSIPU's per-period arithmetic),
  so the meta reads 59, not 62. Fees with payment modes or a list and net pair are each full published totals and
  stay counted. Holding 61 exactly was not possible with a general rule: every rule that gives 61 singles out
  Shivaji. The lede now says "and a labelled fee (not a total) for 3 more".
- **B2 (AdmissionSteps):** for ids in NO_UNSOURCED_FEE_COMPONENTS (now exported from FeeBreakdown.tsx) the "Pay
  Fees" step reads "Pay the fee as listed by the university", on hubs and spec pages. Other universities unchanged.
- **B3:** the one-price lead now reads "lists a fee of ₹X, <label>", never "published". Chosen over scoping by
  source because feeBreakdown.source is free text, so no field says whether the university prints the total; the
  neutral verb is true either way, and MATS's label already states the arithmetic. Answers diff over every MBA
  record: only Shivaji and MATS Q1 and Q2 changed.
- **L1:** joinListLabel (lib/fees.ts) puts a label that opens with a figure in brackets: "₹90,000 (₹15,000 × 6
  semesters, plus ₹400 one-time charges)". Used by formatExactFeeListLabelled and formatLabelledFee.
- **L2:** the worth-it answer joins the label with a comma, so MATS no longer nests brackets.
- **Not fixed, for Rishi:** M1, the MATS (× 2, × 3), GGSIPU (× 6) and JSS (× 3) list totals from 30 Oct are our own
  multiplications of per-year or per-semester fees. L3, the MATS labels omit the ₹1,000 a year admission form fee.
  Low: the frozen Shivaji hub meta says "Fee structure verified by our counsellor" although the fee came from the
  university's PDF; it predates this branch and stays frozen. MATS's site disallows ClaudeBot, so nothing was
  fetched from it.

## 2026-11-28 · C4 QA round 1 fixes: Shivaji MBA fee labelled everywhere, heads frozen (branch fix/c4-shivaji-mba, not pushed)

- **Why:** QA (audits/qa/2026-11-28-c4-shivaji-mba-premerge.md) failed 94c33d6. The hub FAQ, FAQPage schema and fee
  table called ₹1,24,640 a total with no label, although the exam and eligibility fees are charged on top, and the
  unlock rewrote the titles of the profile (182 impressions), the hub (380) and the finance spec page.
- **F1:** merged origin/main 911d45c (feeAnswerSentences, the "Programme fee" labels). The hub FAQ and FAQPage now read
  "The fee is ₹1,24,640 (Actual fee, Part I & II (2026-27), exam and eligibility fees extra) across 2 Years." No
  "Total programme fee" or "Total Program Fee" is left on the page. Merge conflicts: blog-fee-baseline.json (took
  main's file, the gate then lowered it 1848 to 1847) and this log (both entries kept).
- **F2, F7 (online-mba-maharashtra-2026):** the table cell under "MBA Fee (Total)" reads "₹1,24,640 (Part I and II;
  exam and eligibility fees extra)". Shivaji's NIRF cell "#65" was wrong: #65 on the NIRF 2025 University list is
  Bangalore University, and Shivaji sits in the 151-200 band (QA read nirfindia.org). It now reads "151-200
  (University)", matching the post's own prose. Mumbai's "#61" and "₹90K to ₹2L*" cells are left for batch 27.
- **F3 (lib/answers/university-answers.ts q1):** "has more than one published price" printed for every labelled fee.
  It now prints only when there is more than one price (payment modes, list vs net, or a published per-semester
  figure). A list-only labelled fee reads "has one published fee: X, <label>", and its FAQ answer carries the label.
  Answers diff over every MBA record (872 sections): only Shivaji and MATS Q1 and Q2 changed. LPU, MUJ, CU, UU and
  Bharati keep the multi-price wording. BBA pages do not use q1.
- **F4:** shivaji-university-online added to NO_UNSOURCED_FEE_COMPONENTS. The EMI, semester-wise and study-material
  lines are gone. The PDF names none of them.
- **F5 (decision, coordinator):** no title changes. MBA_HEAD_FROZEN_FEELESS (lib/seo/bba-fee-title-freeze.ts, same
  pattern as the BBA freeze) keeps the fee out of the profile title and meta, the MBA hub title and meta, and the
  MBA spec titles, plus the metas of the 3 indexed spec pages (digital-marketing, hr-management, operations;
  QA had taken all 7 as noindexed). Metas on the 4 noindexed spec pages may carry the fee. Head-tag diff against a main build
  (2,335 pages): hub robots noindex to index; /fees description and og:description 61 to 62; description and
  og:description on the 4 noindexed Shivaji MBA spec pages. No title, canonical or h1 changed.
- **F6:** a list-only labelled fee keeps its label in the comparison table and the spec cards (new
  formatExactFeeListLabelled in lib/fees.ts) and in the worth-it answer. The Course schema description already
  carried it after the merge. This also labels other list-only fees in those two places (MATS, JSS BBA, GGSIPU
  BBA/B.Com): the labels come from their own sourced feeBreakdown entries. check-hub-fee-text stays at 0.

## 2026-11-28 · C4: Shivaji University online MBA hub unlocked on the university's own published total (branch fix/c4-shivaji-mba, not pushed)

- **Why:** /universities/shivaji-university-online/mba (380 impressions, 3 months to 10 Nov) was noindexed by fees rule
  4d: its pd.fees "₹90K – ₹200K" was the placeholder range shared with Kerala MBA and Banasthali MBA, not a price.
  The C4 sheet (audits/verify/c4-hidden-hub-fees-2026-11-28.md, row 10) found the university's 2026-27 fee PDF on
  online.unishivaji.ac.in, which prints its own "Actual Fee" total for Part I & II: 124640. It is the only one of the
  12 hidden hubs checked whose university publishes a total, so it is the only one unlocked; the other 7 FOUND rows
  are per semester, per year or per instalment and wait on Q-C4-3.
- **Changes (lib/data.ts, Shivaji record):** programDetails.MBA.fees '₹1,24,640'; feeBreakdown.mba { list 124640,
  listLabel 'Actual fee, Part I & II (2026-27), exam and eligibility fees extra', source: the PDF }; officialUrl
  https://online.unishivaji.ac.in; feeVerifiedOn 2026-11-28; programFees.mba { fee: 124640 }; and a fee-only
  UNIVERSITY_PROVENANCE entry (value '₹1,24,640', checkedOn 2026-11-28, sheet committed alongside), so the MBA page
  prints "Fee checked 28 Nov 2026 on the university portal" and check-fee-provenance holds the value to the page.
- **Why programFees.mba too:** with only pd.fees changed, getDisplayFee compared 124640 against the university-level
  feeMin/feeMax 90000/200000 (itself the shared placeholder) and suppressed it by rule 4b (38% off the floor). The
  sheet says leave feeMin/feeMax alone, so programFees.mba carries the same published figure as the reference.
  Not a derived number.
- **Why the label says exams are extra:** the hub FAQ template prints "Total programme fee is X", and the PDF charges
  the exam fee and the eligibility fee (Rs 300 / 500 / 1,000) on top. The label (stat tile, fee detail) keeps the
  figure from reading as all-inclusive. Same pattern as JSS BBA ("examination fees extra").
- **Held back:** the 20% concession column (100640, Part I & II) is not published; who it applies to is Rishi's
  decision (Q84 / Q-C4-2). The M.Com hub stays hidden: the 2026-27 online table lists only the MBA and M.Sc. (Maths).
- **Placeholder ranges:** regenerated with npx tsx. "₹90K – ₹200K" now lists Kerala and Banasthali only and stays in
  the file (ratchet), so both MBA hubs stay suppressed by 4d. Leak check against the origin/main ranges file: 0
  fee-only indexed hubs carry an old shared range (9 content-JSON hubs carry one, unchanged, and their fee is still
  suppressed).
- **Index state:** shouldIndexProgrammeHub over every u.programs entry, before 118 hidden, after 117. The only change
  is shivaji-university-online|MBA leaving the hidden set.
- **Blog correction (lib/blog.ts, online-mba-maharashtra-2026):** the post printed Shivaji at the placeholder
  "₹90K to ₹2L" (table) and "Fee range: ₹90,000 to ₹2,00,000" (Shivaji section). Once the hub showed the real fee,
  check-blog-fees caught the table cell as a MISMATCH (13 -> 14). Both now carry ₹1,24,640 from the same PDF, the
  section sentence says exam and eligibility fees are separate, and updatedAt moved to 2026-11-28. The line about
  University of Mumbai's "₹90,000 to ₹2,00,000" range was not touched. Not fixed and out of scope: the same table gives
  Shivaji "#65" in the NIRF column while the section text says the 151-200 band.
- **Side effect to note:** the MBA hub's template title and description now carry the fee ("... MBA Fees 2026:
  ₹1,24,640 ..."), as every fee-unlocked hub does. No title string was edited by hand.

## 2026-11-28 B3 batch 27 round 5: NMIMS BBA cells use the lib/data.ts fee

**Why.** Rishi has a new rule: blog text that quotes a major university's fee must match lib/data.ts, which he hard-codes himself. lib/data.ts gives NMIMS BBA as ₹1,41,000 (Q-B27-1 keeps it). The three F1 cells from round 4 (best-online-bba-colleges-india-2026 Tier 1 row, symbiosis-online-bba-review-2026, mahe-online-bba-review-2026) now read "₹1,41,000 (₹47,000 per year)". The ₹47,000 per-year figure stays only as a secondary note. The ₹56,400 BA-electives note is dropped from these cells, because lib/data.ts has no figure for it. Other posts are unchanged. Q-B27-5 is reworded to match.

**Gates.** check-blog-fees 1686, unchanged, so the note passes the gate. check-blog-updated-at: 3 posts, all dated 2026-11-28.

## 2026-11-28 B3 batch 27 round 4: QA F1-F6 (audits/qa/2026-11-28-b3-batch-27-premerge.md)

Same branch, on top of c9beeae. Text-only edits in lib/blog.ts, 10 posts, all at updatedAt 2026-11-28. No title, h1, seoTitle or meta changed.

**Why.** QA found that round 2 and 3 had removed some of the derived or unsourced figures, but not every copy of them, and that two new sentences made claims nobody had checked. The rule is unchanged: a figure the official page prints stays, printed and labelled as printed. A figure we derived (a product, a sum or a ranking across universities) goes. A figure whose basis is unclear is shown with its label only, and nothing is compared against it.

- **F1 NMIMS BBA.** The derived ₹1,50,000 / ₹1,80,000 pair (from an old 3 x 50,000 and 3 x 60,000) was still in three peer tables: best-online-bba-colleges-india-2026 (Tier 1 row), symbiosis-online-bba-review-2026 and mahe-online-bba-review-2026. They now show the printed per-year figures, ₹47,000 per year / BA electives ₹56,400 per year, in the wording amrita-online-bba-review-2026 already uses. Nothing is multiplied into a total. The frozen nmims-online-bba-review-2026 meta still carries the pair, so it gets a question row (Q-B27-5) and the meta is not touched.
- **F2 Jamia Hamdard (jamia-hamdard-mba-2026).** Round 3 removed the Rs 500 application fee from the FAQ only. The admission step still said it, so it is now gone from the steps too. "Four payments total over 2 years" asserted a per-semester schedule that no source prints, so the step now says to pay any remaining fees on the schedule our counsellor confirms. Three passages treated Rs 25,750 as the whole programme cost: "undercuts most alternatives", "is hard to beat", and the table row against the campus MBA's "Approximately Rs 5.20 lakh". The sheet (conflicts-scrape row 7) shows the same heading meant one semester plus registration in 2024, so those comparisons rested on a guess. The FAQ now says the list does not say what the figure covers and points to the counsellor. The government-job item keeps only NIRF, NAAC and UGC-DEB. The table row is removed. "At Rs 1 lakh-ish budget", a leftover of the 1.03 lakh figure, is removed as well. The neutral fee FAQ and the body paragraph that print Rs 25,750 with its label are unchanged. Q-B27-6 asks Rishi for the basis.
- **F3 Maharashtra (online-mba-maharashtra-2026).** University of Mumbai has no online MBA in its 2026-27 CDOE list, but the body still counted it. The counts now come from the rows in the post's own table: 8 rows, of which 7 offer an online MBA. NAAC on those 7: A++ 5 (Symbiosis, NMIMS, DPU, Datta Meghe, Shivaji), A+ 1 (Bharati), A 1 (DY Patil Navi Mumbai). The short answer, the table H2, the NAAC sentence and list, and the final-word line are changed to match. "...above Datta Meghe and the two state universities" compared a fee against Mumbai, so it now reads "above Datta Meghe". The Shivaji and Mumbai table rows are untouched, so the C4 conflict resolution QA described still applies. The frozen h1 and meta stay under Q-B27-4.
- **F4 VTU (online-mba-karnataka-2026).** "VTU lists the online MBA fee as ₹1,41,000" claimed that VTU's site prints the figure. vtuonline.ac.in is robots-blocked and nobody has checked it (Q-B27-3). The sentence now says to confirm VTU's current online MBA fee with our counsellor, and makes no source claim.
- **F5 IMT (imt-ghaziabad-online-mba-review-2026).** "It costs less than Symbiosis SSODL, NMIMS, MAHE and Amity Online" was our own cross-university ranking. It now reads "IMT CDL lists a ₹1,60,000 Programme Fee.", which QA re-fetched on imtcdl.ac.in. I scanned the batch diff for any other new "cheaper / lowest / less than / hard to beat / undercut" sentence. The two Jamia ones are fixed above. The rest compare one university's own printed options (Amity one-time against semester-wise) or place a printed fee in a tier (JAIN HR, which QA passed), and stay.
- **F6 Rs 1.03 lakh (4 x 25,750).** This figure is removed from online-mba-delhi-ncr-2026 (the FAQ and the fee bullet, which now keep the data.ts range and point to the counsellor for the MBA fee) and from best-online-mba-colleges-india-2026 (the ilink). It was also in a fourth place: distance-mba-meaning-what-is-it-2026 showed "(₹1.03L)" in a link label and ₹1,03,000 in a fee cell. Because it is the same derived figure, it goes too: the cell now reads "Ask our counsellor". A search of lib/, app/, components/ and data/ finds no ₹1.03L, 1.03 lakh or 1,03,000.

**Gates.** check-blog-fees 1693 -> 1686 (delhi-ncr 19->17, best-online-mba 40->39, mahe-bba 5->3, symbiosis-bba 8->6). No slug rose, and the baseline was lowered by the hook. Salaries 1543 / ext 47, unchanged. Em dash OK.

## 2026-11-28 B3 batch 27 round 3: online MBA conflicts from the official-site re-scrape

Same branch, on top of ac1b5a1. Source: audits/verify/conflicts-scrape-2026-11-28.md (fact-checker, copied in), plus two polite_get reads of mine on 28 Nov: imtcdl.ac.in/two-year-pgdm (no application fee or scholarship amount printed) and jamiahamdard.ac.in (its home page links CDOE, not jamiahamdardonline.in). No title, seoTitle, h1Title or metaDescription edited. No allowlist entry. updatedAt 2026-11-28 on all 7 edited posts. Not pushed.

**Scope.** Rishi narrowed batch 27 to online MBA on 28 Nov. BBA items are parked. The BBA work already committed (1deb194, ac1b5a1: Amity BBA EMI restore, Amrita and NMIMS BBA cells, Symbiosis BBA, best-online-bba) stays on the branch unreverted. DY Patil (Q73) is left alone entirely.

**Why.** Under Rishi's rule, a figure the official page prints stays as printed and labelled. A figure it does not print goes.

- **IMT CDL (imt-ghaziabad-online-mba-review-2026, online-mba-for-working-professionals-india).** The page prints "Programme Fee ₹1,60,000" for the two-year PGDM and No-Cost EMI from ₹8,922/month. ₹2,20,000, ₹55,000 and ₹40,000 per semester, the "older sources" table, the ₹1,500 / ₹1,100 application fee and the ₹4,400 merit scholarship are on no official page, so they are gone. Each fee mention now uses the labelled ₹1,60,000. The outbound imtcdl.ac.in link in the warning callout was removed under the no-official-links rule. lib/data.ts has no IMT record, so nothing in data disagrees.
- **BVP (online-mba-event-management-india-2026).** The only printed figure is "Program Fees (Tuition + Exam fees) ₹1,76,000". The ₹44,000 per semester (₹1,76,000 / 4) and the "₹41,250 to ₹44,000" range are removed, and the table cell now reads "Not published". Rishi's ₹1,78,000 decision is untouched where it is used.
- **SPPU (online-mba-pune-university-2026).** cdoe.sppuef.in/MBA-Online, linked from unipune.ac.in, prints "Fees Per Semester ₹40,220" and "Registration Fee ₹1,000". ₹15,000 per semester, ~₹60,000 total and "₹70,000 to ₹80,000 including exams" are on no official page. The fee table now lists the two printed lines, and the figures are not added up. The payback paragraph had nothing behind it and is deleted.
- **Jamia Hamdard MBA (jamia-hamdard-mba-2026).**
  - The 2026 CDOE PDF prints ₹25,750 under "Total Fee with Registration" and has no per-semester column. Every "per semester" claim is gone.
  - "Rs 1.03 lakh" was 4 x 25,750 from aggregators, so it is removed. The "Real ROI Math" section went with it: it was built on that figure, and its salary and breakeven numbers had no source.
  - The source line now names the CDOE PDF on jamiahamdard.ac.in. The "aggregator sites" sentence is gone.
  - jamiahamdardonline.in was called "the official online portal", but the university's site does not link to it. Those mentions now point to our counsellor.
  - The ₹500 application fee had no source and is removed.
- **University of Mumbai (online-mba-maharashtra-2026).**
  - Its 2026-27 CDOE list has no online MBA. The online section lists only M.A. (Sociology) and PGDSM. MMS is a professional programme, not online.
  - "₹90K to ₹2L*", "#61", the "general fee range ₹90,000 to ₹2,00,000" sentence and the brand paragraph are removed. The row, the footnote, the section and the two city mentions now say the list shows no online MBA, so check with our counsellor.
  - The FAQ no longer says all 8 are UGC-DEB entitled, or calls Mumbai a state option in that answer.
  - The Shivaji cells are not touched (C4). The FAQ sentence that named both universities now names Shivaji alone, with no other change to it.
  - The h1Title and metaDescription still say "8 universities" (Q-B27-4).
- **LPU MBA (online-mba-lpu-review-2026).** The portal's label is "Actual Fee" (₹50,000 per semester, Semester view). "₹2,00,000 total without grant" now reads "₹2,00,000 total at actual fee". ₹2,00,000 is the lib/data.ts feeBreakdown list fee that Rishi reconfirmed on 28 Oct.
- **Kurukshetra (Q76).** MATCH, so no change.

check-blog-fees 1705 -> 1693.

## 2026-11-28 B3 batch 27 round 2: Amity EMI restored, official-site checks, NMIMS per-year figures

Same branch, on top of 1deb194. No title, seoTitle, h1Title or metaDescription edited. No allowlist entry. No frozen post touched. updatedAt 2026-11-28 on every edited post. Not pushed: Rishi's 28 Nov rule is that nothing goes live until everything is fixed.

**Why.** Rishi's other 28 Nov rule: before changing, keeping or deleting a figure that conflicts with our data, check it on the official site. Keep it as printed if the site prints it; remove it if not. Round 1 deleted Amity figures the portal does print, and wrote NMIMS as "listed at ₹1,41,000", which NMIMS does not print. Both are corrected here. Each check is in audits/verify/batch27-scrape-checks-2026-11-28.md and audits/verify/amity-bba-emi-2026-11-28.md (copied from the fact-checker run).

**1. Amity BBA, restored (amity-online-bba-fees-2026, amity-online-bba-review-2026, best-online-bba-colleges-india-2026).**
- The BBA page prints "24 Months No-Cost EMI", ₹7,877/month, "0% Interest", an Annual Fee of ₹63,020, and an effective fee of ₹1,89,050 for both plans (Amity sheet rows 1-13). These come back, as printed and labelled.
- Wording is "Amity lists an effective fee of ₹1,89,050". No "₹63,020 x 3" or "₹7,877 x 24": that would be our arithmetic again.
- The EMI FAQ answer is now only "Amity's BBA page lists the EMI as 0% interest; confirm lender terms with our counsellor."
- The "processing fee (typically 1-2%)" sentence is deleted. The lender and processing fee sit behind an enquiry form (Amity sheet row 14), so nothing official backs it.
- ₹23,880 stays removed: it is our subtraction.

**2. Gate data for the restored figures: `feeVariants`, gate-only.**
- Added an optional `feeVariants` field to `ProgramDetail` in lib/data.ts. Amity BBA carries three: Annual Fee ₹63,020, 24 Months No-Cost EMI ₹7,877, effective fee ₹1,89,050. Each has sourceUrl https://amityonline.com/bachelor-of-business-administration-online and checkedOn 2026-11-28.
- Why this field: scripts/lib/blog-fee-scan.mjs already reads `pd.feeVariants`, and no template does. `feePlans` is typed MBA-only and `feeBreakdown` modes print on the hub, so either would put new text on the Amity BBA hub. This one changes the gate and nothing a visitor sees.
- Today the scanner reads these sentences as non-fee (per year, per month, "effective fee"). They do not add to the count either way; the variants make them MATCH if the classifier ever counts them.

**3. NMIMS BBA, per-year figures restored.**
- NMIMS prints Annual Payment (3 years) INR 47,000 / 56,400 with Business Analytics electives, Semester INR 25,000 / 30,000, and an Admission Processing Fee of ₹1,200. It prints no programme total.
- Round 1 removed ₹47,000 and ₹56,400 and wrote "listed at ₹1,41,000". That was wrong: ₹1,41,000 is 3 x 47,000. The NMIMS review now uses the printed per-year and per-semester figures and says NMIMS does not print a programme total.
- ₹1,50,000 / ₹1,80,000 (best-online-bba-colleges-india-2026) and ₹1,69,200 (3 x 56,400) match nothing on the page. They are replaced with the per-year figures in amity-online-bba-fees-2026, amity-online-bba-review-2026, amrita-online-bba-review-2026, online-bba-degree-india-validity-2026, online-bba-programs-india-2026 and best-online-bba-colleges-india-2026, and in compare/symbiosis-vs-nmims-bba (pairs.ts). The "Save ₹5,920-₹34,120 versus Amity" sentence and the best-bba "Tier 1 Premium fee range ₹1,41,000 to ₹2,40,000" sentence are deleted: both are our arithmetic.
- Lone ₹1,41,000 elsewhere is lib/data.ts NMIMS BBA `fees` and stays until Rishi answers Q-B27-1.

**4. JAIN HR semester figures sourced.** onlinejain.com prints HRM Pay Semesterly ₹40,000 and the HR dual tracks ₹43,750. The mba-hr JAIN semester cell now reads "₹40,000 (HR Management) / ₹43,750 (dual tracks)", which matches the per-semester table.

**5. IGNOU.** The online programme list has no BBA, so the removed "~₹30,900" had nothing behind it. The best-bba IGNOU paragraph now says IGNOU's online programme list shows no BBA. The domain name was dropped from that sentence, under the no-official-links rule. Other posts that still describe an IGNOU online BBA are Q-B27-2.

**6. Blocked, so kept from lib/data.ts.** vtuonline.ac.in and the nirfindia.org ranking pages disallow the fetch in robots.txt. VTU ₹1,41,000 and the Amrita/Amity NIRF ranks stay as lib/data.ts and the Supabase reconciliation give them. data.ts VTU officialUrl points to marwadiuniversity.online (Q-B27-3).

**Left as they are, flagged.**
- metaDescriptions, per the brief: nmims-online-bba-review-2026 still says "₹1,50,000 standard or ₹1,80,000 BA electives". Amity BBA metas match the portal.
- Item 10 of round 1 (Maharashtra, University of Mumbai cells) waits for fix/c4-shivaji-mba.
- amity-online-bba-fees-2026: "approximately ₹500-800 per subject" re-attempt fee and the "₹1,20,000-₹2,00,000" budget range have no source. Both are out of this batch's scope.

check-blog-fees 1729 -> 1705.

## 2026-11-28 B3 batch 27: deferred fee items from batches 25 and 26

Branch fix/b3-batch-27 from origin/main 2ed4d8e. No title, seoTitle, h1Title or metaDescription edited. No allowlist entry. No frozen post touched. updatedAt 2026-11-28 on all 12 edited posts. One non-blog file is edited: app/compare/[pair]/pairs.ts, FAQ text only.

**Why.** Each figure below is our own arithmetic, a placeholder, or a label that does not match the source. Facts used come from three places: lib/data.ts, audits/verify/per-semester-fees-2026-11-27.md (sheet), and earlier entries in this log.

**1. Amity BBA ₹23,880 (amity-online-bba-fees-2026, amity-online-bba-review-2026).**
- ₹1,99,000 minus ₹1,75,120 is our subtraction (sheet section B). All 6 instances are deleted: the quick answer, two "saves ₹23,880" bullets, the sticker table note, the self-pay FAQ, and the "difference between cheapest and most expensive" line.
- lib/data.ts records the two figures as "payment modes, not a discount". So the three "sticker ₹1,99,000 reduced to ₹1,75,120 with the self-pay benefit" sentences are deleted too, and the bullets now say "semester-wise is ₹1,99,000".
- The FAQ "Why is the Amity BBA semester-wise option more expensive than one-time?" is deleted. It said Annual and EMI receive the same reduction, which no source backs.

**2. IGNOU "~₹30,900".**
- lib/data.ts lists no IGNOU BBA, and no sheet row gives one. Batch 26 already sent the matching ₹10,300 per year to the counsellor.
- All 19 instances are removed, across 7 posts: amity-bba-fees, online-bba-degree-india-validity, online-bba-programs, amrita-bba, lpu-bba, nmims-bba and best-online-bba-colleges.
- The ranges anchored on it are deleted too:
  - "Tier 3 Affordable fee range ₹30,900 to ₹1,20,000"
  - the "Fee range" bullet
  - the Step 1 tier ranges
  - "₹30,900 to ₹1,99,000 vs ₹3,00,000 to ₹15,00,000"
- online-bba-programs no longer calls IGNOU the lower-fee option.

**3. JAIN HR (sheet note J1), mba-hr-management-online-india-2026.**
- lib/data.ts JAIN MBA feePlans lists Human Resource Management at ₹1,60,000 and the dual tracks at ₹1,75,000. The post printed ₹1,96,000 and ₹49,000 for all three HR tracks; ₹49,000 is the ₹1,96,000-tier semester fee (sheet row 18).
- Table: "₹1,60,000 (HR Management) / ₹1,75,000 (dual tracks)", with the semester cell sent to the counsellor.
- Both fee lists now give JAIN its own figures. JAIN is taken out of the "Upper-mid tier (₹1,89,400 to ₹2,00,000)" list, with a sentence placing it below that tier. The HR & Finance pick now reads ₹1,75,000.

**4. NMIMS BBA (nmims-online-bba-review-2026, and its cell in amrita-online-bba-review-2026).**
- ₹1,80,000 is ₹30,000 × 6, and ₹1,50,000 is ₹25,000 × 6. Both are our products; lib/data.ts lists the NMIMS BBA at ₹1,41,000. The per-semester figures ₹25,000 and ₹30,000 are sheet rows 22 and 23.
- So the post now gives:
  - Standard: "listed at ₹1,41,000 (₹25,000 per semester on the semester plan)"
  - BA electives: ₹30,000 per semester, with the total from the counsellor
- Deleted:
  - every ₹30,000 "premium" claim
  - the annual ₹47,000 and ₹56,400 (no source)
  - the summed ₹1,51,200 and ₹1,81,200
  - the "saves ₹15,000 / ₹30,000" pros item
  - the Amrita, Symbiosis and MAHE "saves ₹9,000 / ₹15,000 premium / ₹30,000 premium" sentences
  - "matches MAHE fee tier"
- ₹1,200 is relabelled "admission processing fee", per sheet row 22. The Symbiosis peer cell reads "application fee".
- The amrita-bba NMIMS cell becomes "₹1,41,000 listed / BA electives ₹30,000 per semester".

**5. Supply chain superlative.** "If you need lowest semester fee" became "If you want to pay semester by semester". We hold no per-semester figure for every university in that guide, so "lowest" cannot be checked. The UU and SMU figures are unchanged.

**6. Symbiosis BBA extras (symbiosis-online-bba-review-2026, and compare/symbiosis-vs-nmims-bba).**
- Sheet row 26 lists the ₹1,000 application fee and a ₹5,000 "Registration Fees" column. The post now says both, and asks the reader to confirm with the counsellor how the ₹5,000 applies to the ₹1,65,000. Whether it sits inside or on top is still open (F7).
- The compare pair's FAQs (pairs.ts) said "Rs 1,000 registration". They now say "application fee" and mention the ₹5,000 column.

**7. Amrita NIRF category (amrita-online-bba-review-2026).**
- lib/data.ts holds nirf 8 and nirfMgt 26. This log's Supabase reconciliation confirms both: University #8, Management #26.
- The NIRF FAQ and Fact 2 said "top tier (top 10 university category typically)". They now state both ranks with their categories.
- No year is added, because the Amrita record carries no nirfYear.

**8. Amity NIRF (best-online-bba-colleges-india-2026).** "NIRF University rank #22 nationally" now reads "NIRF 2025 rank #22 in the University category and #49 in Management". That is lib/data.ts nirf, nirfMgt and nirfYear 2025 (verify sheet 2026-11-18). The review's "#49 management" was the Management rank, not a conflict.

**9. Out-of-scope flags.**
- amity-online-bba-review-2026: NMIMS ₹1,69,200 "Business Analytics" has no source and is removed (x3). The comparison row "Total Fee (cheapest path)" is now "Listed fee (cheapest path)", and the NMIMS cell reads "₹1,41,000 listed".
- online-mba-karnataka-2026: the "Total fee: ₹1,41,000" paragraph is VTU. lib/data.ts carries VTU MBA fees "₹141K – ₹141K" with no total label, so the text now reads "VTU lists the online MBA fee as ₹1,41,000".
- compare/symbiosis-vs-nmims-bba: this is FAQ text in app/compare/[pair]/pairs.ts, not a template. NMIMS now reads "lists its BBA fee as Rs 1,41,000", per the record.

**10. online-mba-maharashtra-2026, University of Mumbai row: NOT DONE.** fix/c4-shivaji-mba edits the Shivaji row on the line directly above it, so any edit here conflicts with C4. Per instruction, it waits until C4 lands.

**Counts.** check-blog-fees 1771 -> 1729. No slug rose.

**Left over (frozen metadata, for Rishi).**
- nmims-online-bba-review-2026: the metaDescription still says "₹1,50,000 standard or ₹1,80,000 BA electives".
- Both Amity BBA metaDescriptions still say "₹7,877 0% EMI".
- best-online-bba-colleges-india-2026: the Amrita "EMI ₹4,375 per month" still has no verify row.
- amity-online-bba-review-2026: the comparison table gives NMIMS NAAC "A+", while other posts give A++. Not checked here.

## 2026-11-28 · c05: MBA facts for 17 universities from the 28 Nov fact-checker sheets (branch fix/mba-facts-c05, not pushed)

- **Why:** the 28 Nov sheets (audits/verify/<id>-mba-2026-11-28.md, committed here) read each university's own MBA page and the UGC-DEB and NAAC lists. Where the page and the sheet disagreed, the site was printing either nothing (fee, officialUrl, NAAC, city, eligibility were blank on most of the August 2026 DEB records) or something no official source supports (Sage's fee range, specs and hirers; "granted as a general programme, with no named specialisation" on universities whose own MBA page names specialisations). Only FOUND rows were applied; MATCH rows were left; BLOCKED and UNCLEAR rows changed nothing.
- **Rules applied:** a fee is set only when the portal prints one programme total, with its exact label and the source URL in feeBreakdown and UNIVERSITY_PROVENANCE; per-semester or per-year parts are never summed (those go to C05-Q3 / Q85). officialUrl only where the university's main domain links the portal or the portal is on its own domain (check-official-urls green). NAAC only where the grade is on naac.gov.in's list, stored as the verified grades are (lib/data.ts naac plus the 'NAAC X' badge, data/naac-verified.json with validTill null, the data-slim and fees-hub mirrors); no end dates computed (Q46). Exam-mode tiers moved only where the sheet confirms. Eligibility wording as printed. No NIRF change. No title change.
- **Major-university rule (Rishi, 28 Nov):** Bennett is the only major in c05. Its fee, feeBreakdown, programFees, feeExtras, provenance entry and fee wording in the hub JSON were reverted to origin/main. Its NAAC A+ is on the NAAC list (r469) but Supabase has no Bennett record, so the NAAC list, lib/data and Supabase do not all agree, and it was held. The DEB/mode noindex gate was not touched for it.

### Per university

- **Sage (sage-university-online):** removed our MBA fee range (Rs 60K to Rs 150K; feeMin/feeMax 0, fees "Not published"), all 7 MBA specialisations, the hirer list and the internship type. No official source supports any of them, and the 60,000 to 150,000 range was shared with other universities (placeholder fingerprint). The 7 spec URLs now 301 to /universities/sage-university-online/mba (next.config.js, one wildcard rule), and the names are in WITHDRAWN_SPEC_NAMES so the hub shows no spec tiles. data/placeholder-fee-ranges.json regenerated (77 rows), spec-allowlist regenerated, /mba/data-science removed from valid-urls.json. NAAC A+ belongs to SAGE University Indore, our record is Bhopal: not added (C05-Q1). Hub was hidden and stays hidden.
- **IGNOU:** eligibility as printed ("Bachelor's degree of minimum 3 years with at least 50% marks (45% for reserved category)"), hirer list removed. Rs 66,000 is our own sum (Q70): left as it is. Spec names question C05-Q2.
- **CCSU (choudhary-charan-singh):** officialUrl www.ccsuniversitycdoe.com, NAAC A++, eligibility as printed. Fee MATCH, unchanged. Spec and spelling questions C05-Q7.
- **PSSOU:** officialUrl www.pssou.ac.in, city Bilaspur, NAAC A+, eligibility, exam mode Online. Per-semester fees only: no total set (C05-Q3).
- **Calicut:** officialUrl cdoe.uoc.ac.in, NAAC A+, eligibility as printed (with the CAT/CMAT/KMAT rank-list sentence), exam mode Online. Per-semester fees only (C05-Q3). City left blank (C05-Q11).
- **DBRAU (dr-br-ambedkar):** officialUrl www.dbrauagracdoe.com, MBA fee Rs 48,500 labelled "total programme fee, tuition, examination and registration included", city Agra, NAAC A+, eligibility. Spec and name questions C05-Q8.
- **MBU (mohan-babu):** officialUrl mbuonline.asia, exam mode Online, spec FAQ names the 3 electives, the "no named specialisation" notFor removed. NAAC blank (brochure claim not on the NAAC list, C05-Q9).
- **SVU (sri-venkateswara):** officialUrl www.svuonline.in, city Tirupati, NAAC A+, spec FAQ. Fee held: the portal says both "for the entire program" and "per year" (C05-Q4).
- **SRHU (swami-rama-himalayan):** officialUrl srhuonline.com, fee Rs 75,000 "total regular fee, Indian students" with the published yearly (Rs 71,000) and one-go (Rs 69,000) routes and the Rs 1,000 supplementary exam fee as a separate charge, city Dehradun, NAAC A+, eligibility, spec FAQ. Yearly figures conflict (C05-Q6).
- **CUTN (central-university-tamil-nadu):** officialUrl www.cutnonline.in, fee Rs 81,454 "total programme fee, Indian students; the exam fee is announced at registration", city Tiruvarur, NAAC A+, eligibility, spec FAQ.
- **Bennett (major):** officialUrl www.bennettonline.com, city Greater Noida, eligibility "Graduate with minimum 50%" as printed (QA A2, re-fetched 28 Nov: the page prints no "marks"), spec FAQ and description now say the university names specialisations, the "named MBA specialisation" notFor removed. Fee and NAAC not applied (see below and C05-Q12).
- **Atlas (atlas-skilltech):** officialUrl atlasonline.edu.in, fee Rs 2,50,000 "total tuition fee, first-attempt exams included" with Rs 62,500 per semester as printed, Rs 1,000 registration and Rs 400 per paper re-attempt as separate charges, city Mumbai, NAAC A, eligibility, exam mode Online, spec FAQ (C05-Q13).
- **BMU (bml-munjal):** officialUrl bmuonline.org, city Gurugram, NAAC A, exam mode Online and from home. No fee or eligibility printed on the portal.
- **St Aloysius:** nothing changed. The portal is not linked from staloysius.edu.in and its fees do not reconcile (C05-Q5).
- **Silver Oak, Srinivas, Sandip:** BLOCKED (no readable portal). Nothing changed, including their NAAC and DEB rows (C05-Q10).

### Specialisation differences (listed, not built: content freeze to 9 Jan 2027)

- CUTN: Marketing, Finance, Operations Management, Human Resource Management.
- SRHU: 9 specialisations with single, dual and capstone options.
- SVU: Marketing, Finance, Human Resource Management.
- Bennett: Sales and Marketing, Finance, Logistics and Supply Chain Management, Human Resource Management, Media Management, Business Analytics.
- Atlas: Business Analytics, Finance, Marketing as singles, plus 9 duals.
- MBU: Finance, Marketing, HR electives (choose two); also mentions Entrepreneurship and Business Analytics.
- CCSU: no general track; International Business elective group. DBRAU: Marketing, Finance, Human Resources, Operations not on our record. IGNOU: our 5 spec pages use ODL names, MBAOL names none. Sage: all 7 removed (see above).

### Major-university fee differences (not applied)

| University | lib/data.ts (unchanged) | Portal | Source |
|---|---|---|---|
| Bennett University Online, MBA | "Not published" (no programFees, no feeBreakdown) | Programme fee Rs 2,10,000; Rs 52,500 a semester; Rs 1,05,000 a year; Rs 1,500 application fee; Rs 800 exam fee per attempt per course; "EMI Starting Rs 8,334" | https://www.bennettonline.com/program/mba/ (read 2026-11-28) |

### Redirects added

- `/universities/sage-university-online/mba/:spec` -> `/universities/sage-university-online/mba` (301, next.config.js).

### Baselines (ratchets went down only)

- data/fee-mismatch-baseline.json totalSuppressed 205 -> 201 (DBRAU, SRHU, CUTN and Atlas MBA now publish a total; auto-lowered by the hook).
- data/city-state-baseline.json noCity 42 -> 34.

### Head freeze (lib/seo/c05-head-freeze.ts)

- **Why:** the head templates print the NAAC grade, the MBA fee, the city (keywords, profile description) and the MBA spec count. With the real record, 58 titles and about 114 descriptions changed across the profiles, every programme hub and spec page of the ten universities, /fees ("125 Universities Compared" would become 124) and /programs/mba/specializations/hr-management ("65+" would become "64+", Sage's HR spec went). Titles may not change and indexed metas stay as they are.
- **What:** `headView(u)` returns the record with the pre-c05 naac, city, MBA fee fields and Sage's fee range and spec list; every `generateMetadata` under app/universities/[id] reads it. Hub robots read the real record (`shouldIndexProgrammeHub(uReal, ...)`); spec and profile robots read only the id. /fees counts its title, H1 and head descriptions with `headFeeMin` and `headView`; its lede and schema keep the live counts. The programme spec page counts with `headMbaSpecs`. Remove an id from BEFORE_C05 once Rishi allows the head change (C05-Q15).
- **QA F2 (28 Nov): frozen heads that still print a figure c05 removed as unsourced.** Listed in C05-Q15 so Rishi answers them in one row; heads not changed. Sage MBA hub meta/og/twitter "7+ specialisations" (live 0); Sage profile meta "31+ specialisations" (live 24+); /fees title, og title and H1 "125 Universities Compared" (live 124, through headFeeMin); /programs/mba/specializations/hr-management title/meta/og/twitter "65+" (live 64+, through headMbaSpecs). Why: the freeze keeps titles still, but it means these heads carry counts we no longer stand behind, and only Rishi can trade the title freeze against that.
- **QA F1, merge into integ/2026-11-28 (28 Nov):** C4 made `published` skip list-only labelled fees (notTotal). `publishedHead` now uses the same rule (one shared `isListOnlyLabelled` in app/fees/page.tsx), applied to `headView(u)`, so the /fees meta, og and twitter keep "59" on integ. Why: without it the head counted the 3 labelled rows already on integ and said 62 while the lede and schema said 60. lib/data.ts: no record was changed by both sides (Shivaji fee and provenance from C4 kept as-is, c05 records as-is); placeholder-fee-ranges.json, spec-allowlist and url-canonical-map regenerated with their builders; fee-mismatch baseline left to the hook; QUESTIONS union (Q86 kept with integ's 28 Nov answer, no id collisions).
- **Sage values in the module** are the old head inputs only, held so the head does not move; they are not shown anywhere and are not facts.
- data/placeholder-fee-ranges.json regenerated: affectedRows 78 -> 77 (Sage MBA left the 60,000 to 150,000 range).
- lib/data/spec-allowlist.json and lib/data/url-canonical-map.json regenerated for Sage (builders, no hand edits).

### Checks

- Full .husky/pre-commit: pass (run on the commit). check-gsc-404s needed a local copy of audit-data/Pages.csv (gitignored, not committed).
- `npm run build`: exit 0, 2,363 static pages.
- Head tags (every title, meta, canonical and alternate in .next/server/app) against origin/main 5ccbe37: 0 changed on 2,328 pages; 7 pages gone, the Sage MBA spec pages, which now 301 to the hub.
- Hidden-hub set (shouldIndexProgrammeHub over 537 hubs): 118 hidden before and after, no change. feeOk flips false -> true for the DBRAU, SRHU, CUTN and Atlas MBA hubs, which were already indexed through their content JSON.

## 2026-11-28 · C04: MBA facts for 17 universities from the 28 Nov verify sheets (branch fix/mba-facts-c04, not pushed)

- **Why:** the 17 sheets at audits/verify/<id>-mba-2026-11-28.md read each university's own MBA page and the UGC-DEB
  register. The site carried a shared 7-spec template, placeholder fee ranges and template eligibility on most of these
  records, none of it printed by the university. Only rows marked FOUND were applied. Under Rishi's 28 Nov rule, the
  majors in this chunk (OP Jindal, IIIT Bangalore, Graphic Era) keep every fee field as it is.
- **Fees (small universities only):** a placeholder or our own sum was removed and the hub shows the counsellor line
  (feeMin/feeMax 0, MBA fees 'Not published', the existing convention) where the portal prints no programme total:
  DAVV, Banasthali, GJUST. Their rows were already suppressed by rule 4d, so check-fee-baseline stays at 205.
  Jamia Hamdard (portal prints Rs 26,250 per semester only, Q85) and Kerala keep their placeholder fields: rule 4d
  already suppresses both on the hub (counsellor line, unchanged), and clearing the fields made check-blog-fees
  fail on 7 posts that quote Jamia's Rs 75K to Rs 1.80L (jamia-hamdard-mba-2026 +10, six others +1 or +2). The
  blog ratchet is not raised and the posts are not reworded here (C04-Q6).
  NOT removed, STOP-CASE (b): Subharti (Rs 80,000, portal prints Rs 30,000 per semester only) and CSJMU (Rs 50K to
  Rs 1.20L, portal prints no online MBA fee). Their rows pass rule 1 today, so clearing them takes check-fee-baseline
  from 205 to 207 and the hook blocked the first commit. The baseline is not raised (same call as Mysore, 205 to
  206); both fee fields are back as on main and C04-Q6 asks Rishi.
  ARKA JAIN now carries the printed totals: Rs 1,00,000 (MBA) and Rs 1,16,500 (dual MBA) in feePlans, with
  registration Rs 2,500 one-time and exam Rs 3,000 a year as separate extras. The old Rs 1,08,500 was our own sum of
  those parts and is printed nowhere. Shivaji fees were not touched (branch fix/c4-shivaji-mba owns them).
  The 3 ARKA content JSONs (hub, finance, marketing) said Rs 1,08,500 in 15 places and "all-inclusive"; they now
  say Rs 1,00,000 and that registration and exam fees are listed separately (check-hub-fee-text caught the hub).
  The frozen review post and its internal-links label still say Rs 1,08,500 (C04-Q2).
  QA round (2 Dec): the hub JSON's unbacked "EMI through partner NBFCs" claims (EMI section, FAQs 2 and 10) now say
  the MBA page publishes no EMI plan, and "seeking a NIRF-ranked online MBA" lost "NIRF-ranked" (the same tldr says
  not listed in NIRF 2025). Neither sat in a frozen head.
- **officialUrl (https, confirmed portal only):** Subharti, ARKA, Jamia Hamdard, DAVV, CSJMU, OP Jindal. Not set for
  Kerala (CDOE is http only), Banasthali (http only), GJUST (main-site link blocked), GEU (not set
  here; QA on 2 Dec found geuonline.com linked from geu.ac.in/quick-links/ugc, so it can be set as a follow-up), DDU
  and Mody (robots or bot check, sheet not readable).
- **Eligibility as printed:** Subharti, Jamia Hamdard, GEU, Banasthali (women only, 50%).
- **Specs the portal does not offer:** removed from lib/data.ts, retired in spec-slug-consolidation.json, and every
  old URL plus its aliases 301s to the MBA hub (next.config.js, one regex-group entry per university). GEU, DAVV and
  CSJMU keep Finance, Marketing, HRM; GJUST keeps Marketing, HRM; Shivaji keeps Finance, Marketing, HRM, Operations,
  International Business. Specs the portal offers that have no page (GEU AI and LSCM, DAVV LSCM, Business Analytics,
  Energy Management, Subharti IT Management, ARKA's extra tracks) were NOT created (content freeze). Jamia,
  Banasthali, Kerala, DDU, Mody and MATS keep their specs: the sheet row is NOT FOUND or BLOCKED, not DIFFERS.
- **Programme-level mode gate (new, lib/data/mode-unverified-programmes.json):** MKU (MBA is ODL only), DAVV (own
  site says online is "coming soon"), Mumbai (no MBA; MMS is ODL). DAVV's hub and spec pages render with a red
  callout-warning, emit noindex,follow, leave the sitemap and lose Course JSON-LD. No URL is deleted. MKU and Mumbai
  have no MBA programDetails, so their /mba hubs already 404 (before C04 too) and no callout renders there; their
  entries are defensive. Their profile pages still list MBA (C04-Q7).
  scripts/prune-noindex-hub-urls.js now reads the file (invariant d), proven by its --check failing on the three hub
  URLs before the prune. OP Jindal is NOT in the file: it is a major, so its DEB doubt goes to Rishi instead.
- **Exam mode:** Jamia Hamdard and CSJMU move to CONFIRMED_EXAM_MODE 'Online' (sheet rows FOUND).
- **forWho cities from lib/data.ts city:** Kerala, DAVV, MKU, Mumbai, DDU, Shivaji, CSJMU, GJUST.
- **Head pins (lib/seo/c04-head-pins.ts):** the fee and spec fixes feed fee-led titles and spec-count metas. The
  head diff against an origin/main build showed 1 title change (ARKA university page, after the CSJMU revert) and
  11 meta changes on indexed pages, which the no-title/no-meta rule forbids, so those 11 paths keep their exact
  main title and meta through
  applyHeadPin in the university, MBA hub and MBA spec generateMetadata. Same pattern as bba-fee-title-freeze.ts.
  The heads keep the old figures until Rishi answers C04-Q2 (ARKA) and C04-Q5.
- **/fees title count (found at the integ merge head diff):** /fees counts universities with feeMin > 0 in its
  title and H1. Setting DAVV, Banasthali and GJUST feeMin to 0 moved that frozen count (125 to 122 on integ), and
  the 17-university head diff did not cover /fees. c04HeadFeeMin in lib/seo/c04-head-pins.ts feeds their pre-C04
  feeMin to that count only; the table and body use the corrected data (C04-Q5).
- **Unchanged on purpose:** IIIT Bangalore (Q44), OP Jindal NAAC (Q42), MATS (Q87), DDU and Mody beyond forWho (sheets
  BLOCKED), NIRF everywhere, NAAC end dates, titles, metas on indexed pages.

### Major-university fee differences (not applied)

| University | Site (lib/data.ts) | Portal | URL | Read |
|---|---|---|---|---|
| Graphic Era | MBA Rs 75K to Rs 180K (feeMin 75000, feeMax 180000) | Rs 40,000 per year, no programme total printed | https://geuonline.com/mba/ | 2026-11-28 |
| OP Jindal | MBA fees as on main | Business Analytics MBA Rs 2,00,000 matches; the 7-spec MBA fee is printed only on upgrad.com, not on a JGU page; no EMI amount printed | https://jguonline.edu.in | 2026-11-28 |
| IIIT Bangalore | MBA Rs 60K to Rs 150K | No online MBA at IIIT Hyderabad or IIIT Bangalore (Q44) | sheet iiit-bangalore-online-mba-2026-11-28.md | 2026-11-28 |

OP Jindal DEB doubt (gate not applied, major): no UGC-DEB programme register row after 2022-23. Listed for Rishi.

## 2026-12-02 · C03 QA fixes: DEB gate reaches valid-urls, gated pages stop claiming approval (branch fix/mba-facts-c03, not pushed)

- **Why:** QA (audits/qa/2026-11-28-mba-facts-c03-premerge.md) failed C03 on two findings. F1: the 10 MBA URLs the DEB gate noindexes were still in lib/data/valid-urls.json, shouldIndexProgrammeHub still returned true for the 4 hubs, and check-sitemap-noindex-drift printed OK because it could not see the gate. F2: the same pages that print the entitlement warning told readers, in body copy and JSON-LD, that the MBA is UGC-DEB approved.
- **F1, valid-urls:** scripts/prune-noindex-hub-urls.js has an invariant (d). It reads the ids in MBA_NOT_DEB_ENTITLED from lib/seo/mba-deb-gate.ts as text and treats /universities/{id}/mba and every /universities/{id}/mba/{spec} as noindex, in both the prune and --check modes. It fails loudly if the block cannot be found. Proof: on the 134b4fd valid-urls.json the --check now prints "FAIL: 10 URL(s) are in valid-urls.json AND would emit robots noindex" and exits 1. After the prebuild it passes. valid-urls.json lost exactly those 10 URLs (2140 to 2130) and nothing else.
- **F1, should-index:** shouldIndexProgrammeHub now returns false for a gated university's MBA. Callers that ask whether a hub is indexable (/programs/mba lists, hub answers, internal links) now get the same answer as the robots tag. The robots lines keep their own isMbaDebGated term, so the merge note about the spec robots line still applies.
- **F2:** lib/seo/deb-basis.ts has body-only helpers: bodyDebBasis, isOnDebRegisterBody and bodyDebApprovedSentence. They return the BITS-style basis, or the MBA gap built by mbaDebBasis in lib/seo/mba-deb-gate.ts. The gap uses the gate's own warning plus a new neutral schemaSentence for each university. These templates now use the helpers: UniHero, ApprovalBadges, QuickFactsCard, SectionAbout, UniProgramBody (the FAQ, the verify link, the DEB ID block), UniSpecBody (the FAQ and the generic "UGC DEB-approved degree" bullet), UniversityPageClient (FAQs, Course schema, the hero line), SchemaBlock (Course descriptions), SampleCertificate, RequestSampleCertCard, RedFlagsBlock, the MBA hub programme schema and the profile organisation schema. lib/answers/university-answers.ts drops the verdict "For: UGC-DEB entitled" line and the Q4 equivalence block, and rewrites the Q2 lead and the Q9 approvals answer for a gated university. The Madras and Shiv Nadar MBA content JSONs, and the tagline, description and MBA careerOutcome of the 4 records in lib/data.ts, no longer claim approval. They say what the register shows, as the gate's sheets record it. generateMetadata is untouched: no title or meta changed (head diff against 134b4fd: 0 changes on 2,325 pages). The frozen metas that still say "UGC-DEB approved" are Q-C03-5.
- **Follow-up (coordinator, 2 Dec):** whoCanApply in the Madras and Shiv Nadar MBA content JSONs said "graduation with 50% marks", which contradicts the C03 eligibility. Madras now prints the prospectus rule that lib/data.ts carries (any bachelor's or master's, a professional degree, or an accountancy, cost and works or company secretary qualification, with no minimum percentage published). Shiv Nadar now prints the rule its sheet records as printed (row 6, MATCH with lib/data.ts): a bachelor's degree or equivalent with at least 50% or an equivalent CGPA, or an ICAI, ICSI or ICWAI qualification. Its work-experience FAQ was updated to match. The Madras hero sentence "The fee is among the lowest for any NAAC A++ online MBA in India" is removed: it was a fee superlative with nothing behind it, and it is body copy only, not a title or meta. Still in the copy, not changed: "at a very low fee" (Madras TL;DR) and "NAAC A++ at a low fee" (Madras verdict).
- **Follow-up (re-QA, 2 Dec):** removed the unsourced fee comparisons from the Madras and Shiv Nadar MBA content JSONs. Madras: "at a very low fee" (TL;DR), "broader functional range than most public universities at this fee point" (about), "a notable differentiator at this fee point" (specialisations), "NAAC A++ at a low fee" and "a rare differentiator at this fee level" (verdict), and the comparison with Anna in the comparisons block and FAQ 8. That comparison read "~Rs 1,50,000 fee ... much higher fee" and "much lower fee", but Anna's Rs 1,50,000 is the figure C03 found unsourced (Q-C03-2). Shiv Nadar: "at a mid-to-premium fee range" (TL;DR), "Premium fee is acceptable" (verdict) and "among the higher fee points for online MBAs" (fee FAQ). Body copy only. No title or meta changed.
- **Minor:** the SRM emiFrom figure above is corrected (the record holds 0, not 6250). /universities/vels-university-online/mba/human-re is gone from lib/data/spec-noindex-urls.json (count 685). It is a redirect source now, and the file has no builder. The 3 GLA alias slugs banking-finance, banking-and-financial-services and bfsi-banking-financial-services-and-insurance now 308 in one hop to /universities/gla-university-online/mba/banking-financial-services, a 200 indexed page with a self-canonical, and no longer to the hub. The TMU exam-mode comment and sheet row 7 now cite the tmuonline.ac.in home page. The Q-C03-1 wording now says the title freeze is on integ and covers Shivaji only.

## 2026-11-28 · MBA facts sweep, chunk 03: 19 universities (branch fix/mba-facts-c03, not pushed)

- **Why:** the 28 Nov fact-checker sheets (audits/verify/{id}-mba-2026-11-28.md, committed here) found DIFFERS or MISSING rows for 19 online MBAs: no official portal recorded, a generic "Graduation with 50% marks" eligibility that most portals do not print, wrong exam tiers, GLA spec pages for tracks GLA does not run, a truncated Vels spec ("Human Re"), and four MBAs with no 2026-27 online entitlement on deb.ugc.ac.in/Home/HEI_Prog_List. Only FOUND rows were applied. BLOCKED and UNCLEAR rows were left alone.
- **officialUrl (schema sameAs only, never visible copy):** Anna (onlinecde.annauniv.edu), Vels (vistasonlineedu.in), IIFT (iift.ac.in programme page), BIT Mesra (bitmesra.ac.in/edudepartment/1/559), Centurion (cutmonline.in), Abdur Rahman (online.crescent-institute.edu.in), ICFAI (online.ifheindia.org), Shiv Nadar (ace.snu.edu.in), GLA (glaonline.com). Not set: Sathyabama (spam, below), Datta Meghe and TMU (main-site link not confirmed), SRM (srmist.edu.in returns 403, sheet Q1), Madras (http only, main site 403), GTU, Alva's, Kalasalingam, Jagannath (blocked).
- **Eligibility as printed:** Anna, Vels, NIU, IIFT, Datta Meghe, Madras. NIU's 50% is gone (the portal prints no percentage). eligibilityPct is 0 where no minimum is published, 50 for IIFT and Datta Meghe. Not changed: GLA (Eligibility tab not read), Centurion (UNCLEAR).
- **Exam tier (lib/exam-mode.ts):** Madras moves to centre (prospectus: exams at centres in Tamil Nadu; examMode in lib/data.ts is now 'Exam Centre'). TMU moves to confirmed from home. Vels, NIU, IIFT, SRM and Shiv Nadar move to unverified, so they print the counsellor line. Sathyabama was already unverified. Anna, BIT, Datta Meghe, Centurion, Abdur Rahman and ICFAI are online on their sheets but were MATCH rows, so they were not promoted.
- **Specs:**
  - Vels: 'Human Re' is now 'Human Resource Management'. The page stays at /mba/hr-management, and /mba/human-re now 308s to it through next.config.js. The resolver no longer serves human-re once the manifest row is regenerated, so the redirect cannot live in the allowlist alias table.
  - GLA: glaonline.com lists 8 MBA tracks. Nine tracks it does not run were removed from lib/data.ts and retired for GLA in spec-slug-consolidation.json: Banking & Insurance, Entrepreneurship, Retail, Project, Advertising & Brand, Aviation, Oil & Gas, Media, Healthcare.
  - resolveSpec in lib/data/programs.ts now returns null for a slug retired for that university and programme. Without that, a generic alias such as "aviation" still resolved to the manifest row, which prebuild regenerates from the workbook.
  - The 10 retired URLs (plus retail-management) and the 19 alias slugs that used to 308 to them now 308 to /universities/gla-university-online/mba (next.config.js). None 404.
  - General Management is kept under the standing rule even though it is not on the portal list (Q-C03-3). No spec page was created.
  - /programs/mba/media-management had only GLA behind it. It now 308s to /programs/mba through the route's existing no-spec fallback. It was not in PROGRAMS_INDEX_ALLOWLIST and is not linked.
- **DEB gate (new, lib/seo/mba-deb-gate.ts):** applies to Madras (ODL rows only), GTU (last online MBA row is 2024-25), Alva's (never on the register 2020-21 to 2026-27) and Shiv Nadar (listed to 2025-26, programme page gone).
  - The MBA hub and its spec pages emit noindex, follow. The sitemap drops them. UniHero and the university page show a red callout-warning.
  - No URL is deleted or redirected, and no title or meta changes.
  - The REVA mode-unverified gate was not reused, because it rewrites titles and metas.
  - None of the four is a major.
- **Sathyabama spam:** sist.sathyabama.ac.in/odl/general.html carries hidden gambling links ("togel"/"slot", 13 matches). We never link it, and officialUrl is not set, so schema does not point at the site.
- **Fees: nothing changed on any record.** Why:
  - **Title effect:** IIFT ₹10,50,000, BIT "approx" ₹2,09,000, Centurion ₹1,01,000 and ICFAI ₹2,00,000 (exam fee extra) would each rewrite an indexed hub title through the fee-led template. The MBA title freeze is only on fix/c4-shivaji-mba. See Q-C03-1.
  - **Fee baseline:** removing the unsourced figures (Sathyabama, Datta Meghe, Abdur Rahman, TMU's own sum ₹87,800, Anna, Madras) takes check-fee-baseline from 205 to 211 in a simulation. That gate may only go down, so this is stop-case (b). TMU's figure is also in its title. See Q-C03-2.
  - **/fees title:** the shared feeMin 60000 / feeMax 200000 placeholder cannot be zeroed, because /fees counts rows with feeMin > 0 in its title. A first attempt was reverted for that reason and because verify-fees needs data/fees-hub-data.json to agree. See Q-C03-2.
  - **Already zero:** emiFrom was 0 on all 19 records.
  - **Vels and Shiv Nadar:** Vels is unchanged per the brief (₹1,21,400 and ₹1,23,000 are both printed, Q-C03-4). Shiv Nadar has no fee set.
- **Major-university fee differences (not applied):** Rishi's 28 Nov rule means these were not touched. Both are listed for Rishi.
  - SRM IST: ours is feeMin 150000 / feeMax 189000, label "₹1.89L total (₹47,250/sem)", emiFrom 0 (corrected 2 Dec from "6250", which the record never held; C03 QA). The portal prints "The Course Fee is ₹ 1,89,000 + GST". The semester plan is ₹52,500 x 4 = ₹2,10,000. EMI is from ₹7,042 a month. ₹47,250 a semester and the 150000 floor appear nowhere. Source: https://degrees.srmonline.in/online-mba-srm (2026-11-28).
  - GLA: ours is feeMin 140000 / feeMax 220000, label "₹1.76L – ₹2.2L". The portal prints components only: registration ₹500, alumni ₹1,800, tuition ₹97,000, exam ₹6,000, with "a benefit of ₹4000", no grand total, and "Per Semester Fee: ₹24,250". EMI is no-cost with no amount printed. Source: https://glaonline.com/program/online-mba (2026-11-28).
  - Neither major was DEB-gated.
- **Not done (deferred):**
  - Missing specs were listed, not created: Anna Business Analytics, SRM, TMU, BIT IT and Operations, ICFAI IT and Operations, Shiv Nadar HR.
  - Vels manifest-only pages production-management and systems-management are not on the official list.
  - Alva's NAAC is pending in Q42.
  - Kalasalingam and Jagannath: nothing changed. GTU: DEB gate only.
  - NIRF was not checked (nirfindia.org returned 403).
- **Head diff vs origin/main build (2,335 base pages, 2,325 branch pages; 10 removed are the GLA retired pages and Vels human-re, now redirects):**
  - 0 title changes.
  - 10 pages newly noindex: Madras /mba, /mba/hr-management, /mba/operations, /mba/supply-chain-management; GTU /mba, /mba/international-business; Alva's /mba, /mba/business-analytics-pathway; Shiv Nadar /mba, /mba/data-science-and-analytics. The other gated spec pages were already noindex.
  - Derived meta changes on indexed pages, flagged for the coordinator:
    - GLA profile: "29+ specialisations" becomes "20+".
    - GLA MBA hub: "16+ specialisations" becomes "7+".
    - Vels /mba/hr-management: "HR Management" becomes "Human Resource Management".
    - Each also appears in the og and twitter copies. They follow the data, and pinning them would keep a false count.
- **Hidden hubs and sitemap:** sitemap goes from 2,301 to 2,282 URLs. The 19 removed are 10 DEB-gated pages and 9 GLA retired pages. Nothing was added. Noindex pages go from 442 to 451.

## 2026-11-28 · C01: MBA fact-check sheets for 16 universities (branch fix/mba-facts-c01, not pushed)

- **Why:** the 28 Nov fact-checker sheets (audits/verify/{id}-mba-2026-11-28.md, copied into this branch) compared each
  MBA record with the official portal, the DEB register and the NAAC list. They found:
  - fees that were our own sums;
  - GLS carrying a copy of SGT's MBA block;
  - specialisations no portal offers, and a truncated "Human Re";
  - eligibility rules no university prints;
  - one MBA (DBAOU) that is distance-only.
  Pages were publishing all of these.
- **Fees set from a published total** (feePlans, so no title moves; pd.fees written in K form for the same reason):
  - SGT: Rs 1,41,000 "Program Total Fees", Rs 35,000 per semester. Source: July 2026 brochure.
  - Mizoram: two tracks. Rs 54,050 (Marketing, Finance, Entrepreneurship) and Rs 56,690 (Big Data Analytics,
    Logistics and SCM), with the printed semester split.
  - Marwadi: Rs 99,000 one-time, Rs 30,000 per semester.
  - PP Savani: Rs 1,20,000 one-time, Rs 32,500 per semester.
  - MMU: Rs 1,40,000 total, Rs 35,000 per semester, plus Rs 500 registration.
  - Not summed or multiplied anywhere.
- **Fees NOT removed: STOP-CASE (b).**
  - Six figures have no published source:
    - GLS Rs 1,90,000 (our 4 x 47,500);
    - VGU Rs 1,50,000 (our sum of Rs 37,500 per semester);
    - DR MGR Rs 1,36,000 to Rs 1,41,000 (no fee printed);
    - Mysore Rs 1,60,000;
    - CUHP Rs 38,000;
    - DBAOU Rs 30,000.
  - Setting them to "Not published" adds six rule 4c suppressions, and check-fee-baseline went from 205 to 210.
  - The ratchet may not rise, so all six are back at their origin/main values, with comments in lib/data.ts.
  - Same precedent as Mysore on 27 Nov. Q-C01a asks Rishi; Q68 and Q85 also cover parts of this.
  - The baseline now falls to 204 because SGT's fee is real.
  - Consequence: the GLS hub and profile titles still carry the derived Rs 1,90,000.
  - CUHP's Rs 96,800 was not set, because the table labels it "only for July 2025 session".
  - DR MGR feeMin/feeMax and the fees-hub row are unchanged for the same reason.
- **Major-university fee differences (not applied):** Rishi's 28 Nov rule.
  - Andhra University is on the major list, so its fee fields stay as he set them. The feePlans edit made earlier in
    this batch was reverted.
  - Portal (https://onlineausde.andhrauniversity.edu.in/programme-detail/mba, read 2026-11-28, Indian fees):
    - Total Rs 62,200.
    - Semester 1 Rs 16,300; semesters 2 to 4 Rs 15,300 each.
    - Each semester includes a programme fee of Rs 14,300 and an exam fee of Rs 1,000. Semester 1 adds Rs 1,000
      registration.
  - lib/data.ts: pd.fees '₹62,200', which matches the total. feeMin/feeMax 60000/200000 is the shared placeholder
    range. No semester breakdown is shown.
  - Only officialUrl was added for Andhra. That is not a fee field.
  - No other university in this chunk is on the major list.
- **Mode (DBAOU):**
  - The DEB register entitles the MBA in ODL mode only, and baouonline.edu.in lists no online MBA.
  - New per-programme gate MODE_UNVERIFIED_PROGRAMMES in lib/seo/mode-unverified.ts. It covers the noindex half of
    the university gate only, so titles and metas are untouched. It feeds:
    - shouldIndexProgrammeHub;
    - the spec page robots;
    - app/sitemap.ts;
    - scripts/prune-noindex-hub-urls.js, which parses the set from the TS file.
  - The DBAOU MBA hub and mba/hr-management are now noindex, follow. No URL was deleted.
  - DBAOU's MCA, M.Com and other online programmes are unaffected. Q-C01b asks whether to rewrite the page as ODL.
- **Fabricated specs removed. Every URL that served 200 or 308 now 301s to the university's MBA hub:**
  - 83 next.config.js redirects, in the "C01 MBA fact-check retirements" block (85 before QA round 2; the 2 Mysore ones were removed):
    - GLS 26;
    - SGT 26;
    - Marwadi 13;
    - MMU 11;
    - VGU 7.
  - The slugs are retired in lib/data/spec-slug-consolidation.json.
  - Per university:
    - GLS: Data Science and AI, ACCA, Supply Chain and Logistics, Cyber Security and Pharmaceutical Management were
      SGT's. GLS keeps Finance, Marketing and HR. The roles and recruiter list (SGT's) were dropped. The "GUDO" abbr
      became "GLS", and the tagline was made generic.
    - SGT: the same five are not in its July 2026 brochure.
    - Marwadi and MMU: neither publishes an MBA specialisation list, so specs are []. MMU's truncated "Human Re"
      went with them.
    - VGU: General Management, Retail Management and Fintech are not on its 12-track page.
    - Mysore: nothing retired. The first pass said Project Management was not on the portal; that was wrong. See QA round 2 below.
  - lib/data/programs.ts resolveSpec now also returns null when an ALIAS resolves onto a retired slug. Without that,
    data-science, cybersecurity and similar slugs were accepted and then 308'd into a 404.
  - The allowlist diff touches only these six (university, MBA) pairs.
  - backfill-manifest-from-data dropped the 17 matching programs-manifest rows.
- **Zero-spec guards** (only Marwadi and MMU have an empty MBA list):
  - The MBA hub meta drops the "N+ specialisations" clause instead of the old `|| 5` fallback.
  - The Course schema in the hub and SchemaBlock drops the "0+ specialisations" text.
  - UniversityPageClient shows "Not published" in the spec tile.
  - Its FAQ says no list was verified, instead of the stock "General, Finance, Marketing, HR".
  - That stock fallback still fires for programmes whose specs field is absent. Logged as follow-up, not changed here.
- **Eligibility and duration as printed:**
  - The "no minimum percentage published" form, with eligibilityPct 0, on Mysore, MMU, VGU, DR MGR, SGT and CUHP.
    MMU's 50% rule was unpublished and is removed.
  - The DR MGR MBA content JSON dropped its 50% sentences.
  - DR MGR duration is "2 Years (4 Semesters)". The "extendable up to 4 years" wording had no source.
  - VGU exam mode is left alone because its pages contradict each other.
- **Records:**
  - officialUrl added for Hindustan, DBAOU, GLS, MMU, Mizoram (no trailing slash, per check-official-urls), VGU,
    DR MGR, Andhra, SGT and CUHP. Mysore's was not added, because the portal linkage is unverified.
  - city from the NAAC address for DBAOU, Marwadi, PPSU, Mysore, GLS, MMU, SGT and CUHP.
  - SGT region moved from Central to North (Haryana).
  - PPSU MBA roles drop a truncated "Supply".
  - lib/data-slim.ts and data/fees-hub-data.json were synced. check-city-state lowered its own baseline to 34 / 1.
- **GLS official site spam:**
  - The onlineglsuniversity.ac.in MBA page carries injected "replica watches" spam text. Nothing from it was copied.
  - Rishi may want to tell GLS (Q-C01c).
- **Not changed:**
  - Hindustan fee and specs. Three conflicting official fee figures (Q-C01d).
  - NAAC and NIRF on every record.
  - DR MGR tagline, description, internshipType and topCompanies. The "8-week project" and "Strategic HRM" claims
    are NOT FOUND rows; a follow-up should remove them.
  - Missing official specialisations, which the content freeze to 9 Jan 2027 rules out: SGT 5, VGU 9, Andhra 6,
    Mizoram HRM, DBAOU HRM, PPSU LSCM and General, DR MGR 2 (the sheet conflicts, 6 vs 8).
  - MMU "maximum 4 years" duration.
  - Mysore's data-science-and-business-analytics spec URL, which comes from a manifest row and is not on its sheet.
  - vels-university-online (lib/data.ts) carries the same truncated "Human Re" MBA list. It is out of scope; flagged.
- **BLOCKED, untouched:** Guru Ghasidas, AMU and CHARUSAT. Their sheets are BLOCKED rows.
- **Head diff, base origin/main against the tip build:**
  - 0 titles changed. 20 removed spec pages are now 308s (21 before QA round 2).
  - robots:
    - DBAOU mba and mba/hr-management went to noindex;
    - SGT mba went to index.
  - Meta descriptions changed on 9 indexed pages after QA round 2 (15 before). Each follows a corrected fact:
    - the specialisation count dropped: GLS 8 to 3 and its profile total (SGT, VGU and Mysore were reverted in QA round 2);
    - the zero-spec clause was dropped for Marwadi and MMU;
    - "Based in {city}" was added from the filled city.
  - Keywords changed on 60 pages, from city and spec data.
- **Hidden-hub diff (shouldIndexProgrammeHub, 537 rows):**
  - DBAOU MBA went to noindex (mode gate). SGT MBA went to index (fee now real).
  - 419 indexed before and after.

- **QA round 2 (audits/qa/2026-11-28-mba-facts-c01-premerge.md, FAIL F1 to F3 plus a zero-spec template):**
  - F1, Mysore Project Management restored exactly as origin/main had it. The first pass was wrong: the main MBA page
    (https://www.uni-mysore.in/online-mba-degree-program, robots allows it, re-read 2026-11-28) lists six
    "Areas of Specialization" for the dual-specialisation MBA, Project Management included. The first pass read only
    the portal menu and the DEB register, which entitles "MBA (DUAL)" with no standalone Project Management row; a
    dual-track option fits that. Removed: the spec-slug-consolidation retirement, the 2 next.config.js redirects
    (project-management, project-management-and-leadership) and the false wording in lib/data.ts, next.config.js, the
    sheet row 8 (now MATCH) and this entry. The manifest row, valid-urls line, spec allowlist and canonical map for
    Mysore MBA are back to origin/main (decoded allowlist and canonical map compared key by key).
  - F2, the SGT and VGU hub and profile metas and the Mysore hub and profile metas are byte-identical to origin/main
    (description, og and twitter, compared against the origin/main build). The old counts were true against the
    official sources (SGT brochure 8, VGU 12 tracks, Mysore 6) and our lists are shorter only because the content
    freeze stops us adding the missing tracks. lib/seo/meta-freeze.ts holds META_MBA_SPEC_COUNT (SGT 8, VGU 6) for
    the hub count and the MBA share of the profile total, and META_CITY_FROZEN (SGT, Mysore) so their profile
    metas do not gain "Based in". The other 9 meta changes stand.
  - F3, the worth-it block no longer says "no fee edifyedu.in can publish" when the hub renders a fee plan.
    The check is getFeePlans(u, MBA), the same source FeePlanTable renders. Hubs with a fee-plan table and that
    line: origin/main 0, 4490c78 3 (SGT, MMU, Mizoram), now 0. Mysore keeps the line because it has no plan.
  - Zero-spec: with an empty spec list the worth-it block drops the "N specialisations" con and the "offers N
    specialisations" sentence (Marwadi now reads "Its published fee is Rs 99,000.", MMU drops the sentence). The
    profile FAQ reads "an MBA".
- **QA round 3 (coordinator follow-up):** the SGT and VGU MBA hubs still said "It offers 3 specialisations",
  "Against: 3 specialisations", "offers 3 specialisations ... on the programme list edifyedu.in holds" and the FAQ
  "3 specialisations: ...". The official counts are 8 (SGT brochure) and 12 (onlinevgu.com), so to a reader 3 is
  false. Where META_MBA_SPEC_COUNT has an override, the worth-it block now drops the count clause and its pro/con,
  Q5 says the university offers more than edifyedu.in lists and shows the tracks we hold, and the UniProgramBody
  MBA FAQ lists them "among others". The frozen number is not printed in body copy, because those tracks are not
  listed. Metas are unchanged (still byte-identical to origin/main).
  The same guard drops "3+ specialisations" from the hub Course schema and SchemaBlock, and the profile
  Specialisations tile, for the SGT and VGU MBA.
- **QA round 4 (audits/qa/2026-12-02-mba-facts-c01-premerge-rerun.md):** the hub eyebrow (UniHero) still read
  "POSTGRADUATE · 3 Specialisations · 2 Yrs" on SGT and VGU, and the /programs listing (ProgramPageClient) and
  /compare card (CompareClient) printed "3 Specialisations" for them and "0 Specialisations" for Marwadi and MMU.
  isPartialMbaSpecList (lib/seo/meta-freeze.ts) now drops the count there, and a zero list drops it too. The /compare
  card keeps the track chips under "Specialisations (partial list)". The /programs/mba comparison table (components/ProgrammeComparisonTable.tsx, round 4b; the ProgramPageClient table is not the one that renders there) reads "Partial list" for them. The UniHero fallback subline no longer says
  "Choose from N+" for a partial or empty list. Head tags unchanged against 7006b75.

## 2026-11-28 · C00: MBA facts from the 28 Nov verify sheets, 20 universities (branch fix/mba-facts-c00, not pushed)

- **Why:** the 28 Nov MBA verify sheets (audits/verify/<id>-mba-2026-11-28.md) found eligibility rules, specialisations,
  a ranking badge and two non-major fees that the official portals do not print. Only DIFFERS or MISSING rows backed by
  a FOUND reading were applied. Nothing was derived, summed or multiplied.
- **Rishi's major-university rule (28 Nov) applies:** for LPU, UPES, Parul, Amrita, MUJ, SMU, Chitkara, Sharda, NMIMS,
  MAHE, KL, CU, Yenepoya and Manav Rachna no fee, EMI, feePlans, feeBreakdown, programFees, feeMin/feeMax or fee label
  changed. Each difference is listed below under "Major-university fee differences (not applied)". Manav Rachna is not
  noindexed for its missing DEB row; the doubt is Q-C00-1.
- **Eligibility, as printed (lib/data.ts, eligibilityPct 0 where no percentage is published):** LPU (any discipline or
  CS from ICSI), Mangalayatan, Chitkara (AIU equivalence for foreign degrees), Sharda, KL, CU (CA/ICWA graduates also
  eligible), Integral, Manav Rachna (3-year degree). MAHE keeps 50% and now states that work experience is required and
  that fresh graduates submit an SOP video. The page-content JSONs for Sharda, Chitkara, CU and MAHE and the LPU and
  MAHE blog FAQ answers were brought into line, because they repeated the old 50% rule, and CU and Sharda carried a
  "below 50%, ask about relaxation" sentence that the new rule makes meaningless.
- **MAHE ranking badge removed:** rankingBadge 'NIRF #39 (Management)' is TAPMI's rank, not MAHE Online's. No NIRF
  value was changed anywhere else. Q-C00-2.
- **Specialisations removed (portal does not offer them), each retired URL 308s to the MBA hub:**
  - Mangalayatan: the portal lists Marketing, Finance, HRM and Operations only. Analytics, Digital Marketing,
    International Business and Supply Chain went (18 retired slugs incl. aliases).
  - Sharda: Strategic Human Resource Management is not on the portal (1 slug). Blog lines that called Sharda "the
    only one with Strategic HRM" were removed.
  - Bharathidasan: the online MBA names no specialisation; Finance, HRM, Marketing, Operations and Systems are electives
    in one MBA. specs is now [] (20 retired slugs). The blog line now says so and prints the portal total.
  - CU: FinTech is a separate programme, not an MBA specialisation (2 slugs). CU's count went 26 to 25 in body copy
    (blog.ts 5 places, pairs.ts 2 FAQ answers, mba-seo-overrides intro, Sharda JSON comparison line).
  - Mechanism: lib/data/spec-slug-consolidation.json gains a "retired" map; getAllSpecsForProgram skips retired
    manifest rows; lib/data/redirects.json gains 41 permanent redirects; spec-allowlist and valid-urls regenerated
    (-7 sitemap URLs). Plain renames (MAHE, UPES, Sharda, Mangalayatan names) were NOT applied because they change spec
    titles.
- **Non-major fees applied (portal figures, verbatim, with feeVerifiedOn 2026-11-28):**
  - Mangalayatan: Rs 67,000 total (all inclusive), annual instalment Rs 33,000, course fee Rs 15,000 and exam fee
    Rs 1,500 per semester, Rs 1,000 registration. Source https://muonline.ac.in/courses/mba (Fee Structure tab).
    Replaces the 60,000-2,00,000 placeholder. The hub title does not carry a fee (checked in the head diff).
  - Bharathidasan: Rs 91,000 lump sum, Year 1 Rs 46,000, Year 2 Rs 45,000, semester rows, plus admission processing,
    exam, mark statement and project fees as printed. Source https://www.bduedu.in/online-mba. Replaces the placeholder.
  - Mirrors updated: lib/data-slim.ts and data/fees-hub-data.json.
- **Non-major fees NOT applied:** Integral (portal Rs 67,500 total, Rs 17,000 per semester, https://iulonline.in/mba)
  because the indexed hub and profile titles print Rs 1,10,000 and would change; MSU (portal Rs 42,500 year 1 and
  Rs 40,000 year 2, no total, https://www.msuonline.in/mba-listing) because removing the Rs 80K raises the fee-baseline
  gate and a per-year label would make the title fee-led. Q-C00-4.
- **Exam mode:** Yenepoya added to CONFIRMED_EXAM_MODE ('Online') and CONFIRMED_FROM_HOME; Integral added to
  CONFIRMED_EXAM_MODE ('Online'), both from their sheet's exam row.
- **NAAC:** no grade changed. Sharda: the NAAC list prints A (CGPA 3.27), the site says A+; this is Q45, unchanged.
  VTU holds B+: components/NaacGradeWarning.tsx now renders a callout-warning on MBA hub and spec pages for any
  grade below B++ (only VTU today).
- **Blocked:** VTU and KSOU portals are blocked by robots, so nothing else changed for them.
- **Zero-specialisation copy:** with Bharathidasan at specs [] the hub said "It offers 0 specialisations", "Against: 0 specialisations, a narrow choice" and "0+ specialisations" in two JSON-LD descriptions, and the sticky nav linked a section that is not rendered. lib/answers/university-answers.ts now says edifyedu.in holds no named specialisation and skips the Against line at 0; components/SchemaBlock.tsx and app/universities/[id]/mba/page.tsx print "No named specialisations" at 0; components/UniProgramBody.tsx drops the nav item when no spec link renders. This touches any programme page with an empty specs list.
- **Regenerated by the gates' own fix commands:** data/sitemap-lastmod.json (-2 retired URLs), lib/data/url-canonical-map.json (16 retired-slug entries), lib/data/valid-urls.json (-8 URLs incl. /programs/mba/strategic-human-resource-management, which now 308s to /programs/mba because no university lists it; it was noindex and not in the sitemap). updatedAt set to 2026-12-02 (commit date; check-blog-updated-at) on the 7 posts whose body changed: online-mba-hr-executives-india-2026, mahe-online-mba-review-2026, online-mba-lpu-review-2026, chandigarh-university-online-mba-review, mba-hr-management-online-india-2026, online-mba-tamil-nadu-2026, lpu-vs-chandigarh-university-online-mba-2026.
- **Head diff (tip vs origin/main, 2,335 prerendered pages and 710 fetched URLs):** 0 title changes, 0 robots changes on pages that still return 200. Meta description changes (og and twitter follow), all spec counts: CU MBA hub 26+ to 25+, CU profile 33+ to 32+, Sharda MBA hub 6+ to 5+, Sharda profile 15+ to 14+, Mangalayatan MBA hub 8+ to 4+, Mangalayatan profile 18+ to 14+, Bharathidasan profile "7+ specialisations." to "Based in Tiruchirappalli.". Indexed pages now 308 to their MBA hub: CU fintech, Sharda strategic-human-resource-management, Mangalayatan business-analytics, digital-marketing, international-business and supply-chain-management, Bharathidasan hr-management; the other retired slugs were noindex or already redirects. Sitemap: 2,294 URLs, none retired. Hidden hubs: no robots change on any hub.

### QA round 1 (2026-12-02, audits/qa/2026-11-28-mba-facts-c00-premerge.md)

- **F1 Sharda Strategic HRM:** removed from mba-hr-management-online-india-2026 (table cell, the Strategic HR title clause, the track sentence, the "Sharda has HR Management and Strategic HR" clause and the "If you want a Strategic HR title" paragraph) and from online-mba-hr-executives-india-2026 (table row; the H2, sentence, Amity line and pull quote now say one label, Amity's HR Analytics). The Sharda HR spec JSON loses its "vs Strategic HRM" comparison, its FAQ and the "Choose Strategic HRM for CHRO-track roles" line in its overview. The retired SHRM URL now 308s in one hop to /universities/sharda-university-online/mba/hr-management, a live indexed 200, because the portal places Strategic HRM inside the HR track. Generic mentions of Strategic HR as a subject or a market track type stay.
- **F2 Sharda heads:** lib/seo/spec-count-head-freeze.ts holds the hub at 6+ and the profile at 15+, byte-identical to origin/main. The portal prints 7 specialisations, so 6+ is true; 5+ went below the official count. A frozen count must never exceed the printed one.
- **F3 no invented count:** the MBA hub head no longer defaults to `|| 5`; a hub with no specialisation list prints no count. The profile drops its Specialisations tile at 0, the profile FAQ no longer falls back to "General, Finance, Marketing, HR" when no list is held, and "Each program has multiple specialisations" prints only when every listed programme has two or more. These apply to every university, not only Bharathidasan; the head diff lists the hubs affected.
- **F4 CU 25:** pairs.ts verdicts (3), MBAHubClient tip, jaypee marketing JSON, CU finance JSON (FinTech dropped from "separate specialisations"), CU MBA JSON overview (25, FinTech dropped), lpu-vs-cu meta and H2 ("12 vs 25", a now-false fact). onlinecu.in's FAQ still says 26 while its list names 25 (QA N4).
- **F5/F6:** online-mba-uttar-pradesh-2026 drops Mangalayatan's ₹67K to ₹2.41L range, "eight specialisations" and the fee-range sentence, and names the 4 the portal lists. online-mba-tamil-nadu-2026 drops Bharathidasan's ₹60K-₹2L placeholder band and the "more specialisation choice" clause. Fee sentences were deleted, not reworded.
- **F7:** the Sharda peer line in the jaypee, uttaranchal and vignan MBA JSONs drops its "6 specialisations" count.
- **MAHE meta:** "NIRF #39 Management" removed from the hub override description (TAPMI's rank); the title is review-owned and never held it.
- **LPU eligibility:** adds the CA (ICAI) or CMA (Institute of Cost Accountants of India) route, as printed in lpuonline.com/online-mba-course Eligibility tab and FAQ, read 2026-12-02, in lib/data.ts and the blog FAQ.
- **Not changed:** lib/data/spec-noindex-urls.json still lists 4 retired Bharathidasan URLs (harmless, QA N6); the orphaned CU fintech and Sharda SHRM page-content JSONs are left for a cleanup pass (N7).

### QA rerun (2026-12-02, audits/qa/2026-12-02-mba-facts-c00-premerge-rerun.md)

- **R1:** the lpu-vs-chandigarh body under the "12 vs 25" H2 now says Chandigarh offers 25 online MBA specialisations (it said 26).
- **R2:** the online-mba-uttar-pradesh-2026 table row for Mangalayatan now prints ₹67,000 and "4 (Marketing, Finance, HR, Operations)", as the portal lists them (it printed ₹67K to ₹2.41L and 8 specs).
- **N1:** the two generic "Strategic HR" track mentions in mba-hr-management-online-india-2026 are gone, since no university in the index now holds that track.
- **N2:** the Sharda profile Specialisations tile follows the head freeze (6+) so the page no longer shows 5+ against a 15+ and 6+ head; the portal prints 7. The Sharda hub follows it too: the hero badge, the worth-it answer and both JSON-LD descriptions print 6, and the hub page-content JSON drops its "5 specialisations" counts (introduced in C00 round 0) for count-free wording. The Q5 list answer still says 5 "on the programme list edifyedu.in holds", which is true of our list.

### Major-university fee differences (not applied)

All read 2026-11-28. Left as they are under Rishi's 28 Nov rule.

| University | Our record | Portal prints | URL |
|---|---|---|---|
| LPU | emiFrom 6,708; 1,61,600 as semester-plan total | No-cost EMI from Rs 6,733; Rs 50,000 per sem, Rs 40,400 with grant, no Rs 1,61,600 printed; Rs 2,000 exam per sem included, Rs 1,000 registration excluded | https://www.lpuonline.com/online-mba-course |
| UPES | emiFrom 7,292 | EMI from Rs 8,864 (most specs), Rs 9,773 (LSCM), Rs 10,909 (Oil and Gas, Power); no public total | https://upesonline.ac.in/online-mba-finance-management |
| Parul | programFees 1,50,000; feeMin 40,000; emiFrom 1,667 | Lump sum Rs 1,25,000; EMI available, no figure | https://paruluniversity.online/postgraduate/online-mba-program/ |
| Amrita | emiFrom 7,333 | Zero-cost EMI Rs 7,792; Rs 700 registration and Rs 2,750 exam per sem outside tuition; spec tiers Rs 1,96,000 to Rs 2,60,000 | https://onlineamrita.com/program/online-mba/ |
| MUJ | feePlans EMI row 7,667 | EMI from Rs 6,517 only; Rs 7,667 not printed; annual Rs 92,000 or Rs 78,200 after 15% | https://www.onlinemanipal.com/online-mba-manipal-university-jaipur |
| SMU | emiFrom 5,000; tagline "LOWEST FEES ... Rs 1.1L" | EMI from Rs 4,500; full Rs 1,20,000 or Rs 1,08,000 after 10%; annual Rs 60,000/54,000; semester Rs 30,000/27,000; Rs 500 application | https://www.onlinemanipal.com/online-mba-degree-dual-specialization-smu |
| Chitkara | feeMax 2,00,000; emiFrom 8,333 | ACCA major Rs 3,00,000 (Rs 75,000 per sem); others Rs 2,00,000 (Rs 50,000 per sem); EMI from Rs 6,999 | https://www.chitkara.edu.in/online/online-mba-in-international-finance-accounting-with-acca/ |
| Yenepoya | pd.fees 120K; feeMin/feeMax placeholder; emiFrom 2,500 | Total Rs 50,000 (Rs 25,000 a year); ACCA "Rs 50,000 + Rs 54000*"; Rs 1,500 registration; Rs 3,000 exam a year; EMI from Rs 3,210 | https://onlineyenepoya.com/programs/online-mba-finance |
| NMIMS | feePlans totals 2,10,000 and 2,20,000; emiFrom 8,167 | Rs 1,05,000 a year or Rs 55,000 a semester, no totals printed; no EMI figure | https://online.nmims.edu/programs/hub/mba-online |
| MAHE | full payment 2,92,000 only | Full Rs 2,92,000 or Rs 2,77,400 after 5%; annual Rs 1,46,000; semester Rs 73,000; Rs 1,500 application | https://www.onlinemanipal.com/online-mba-degree-working-professionals-mahe |
| KL | 73,500 for every spec; emiFrom 3,063 | Data Science Rs 93,500; LSCM Rs 65,500; no EMI printed | https://kluonline.edu.in/online-mba-data-science ; https://kluonline.edu.in/online-mba-logistics-supply-chain-management |
| CU | emiFrom 7,297 | No-cost EMI from Rs 8,167; Rs 1,000 registration; Rs 10,000 seat booking | https://www.cuonlineedu.in/mba ; https://www.onlinecu.in/online-mba.php |
| Manav Rachna | pd.fees 160K; feeMin/feeMax placeholder; emiFrom 2,500 | Lump sum Rs 1,35,000; Rs 40,000 per sem; Rs 75,000 per year; EMI from Rs 7,500 | https://manavrachnaonline.com/online-mba/ |
| Sharda | no foreign-national fee shown | Foreign nationals: total USD 2,400, USD 600 per sem, USD 1,200 per year | https://shardaonline.ai/programs/sharda/mba/ |

### Merge into integ/2026-11-28 (2026-12-02)

- **Spec-count freezes combined:** C01's META_MBA_SPEC_COUNT (SGT, VGU partial lists, no count shown in body or JSON-LD) takes precedence over C00's frozenMbaSpecCount (Sharda MBA 6, profile 15). No university is in both maps. Why: each freeze keeps a meta that was true on origin/main, and neither may print a count that our list cannot back.
- **Fee-less MBA description:** C00's `feelessLead` wording ("MBA 2026: NAAC A++" when no count prints) was dropped in the merge and integ's wording kept ("MBA 2026, NAAC A++"). Why: it changed only the MM University hub meta (a C01 page), and none of C00's intended description changes used it. Metas stay byte-identical unless a false fact is replaced.
- **Specialisation FAQ:** a listed spec array prints the list; an empty array keeps C01's "does not publish ... could verify" answer; a missing list keeps C00's "edifyedu.in holds no named specialisation" answer. No stock list in either case.

## 2026-11-28 · B4: answer-first block on 8 of the 10 queue MBA hubs (branch fix/b4-answer-first, not pushed)

- **Why:** OPERATING-PLAN B4 asks for total fee, eligibility and exam mode, each with its date, above the fold on the top 10
  hubs (audits/queue-ranking-2026-11-16.md). Those three answers were spread over the stat grid and the FAQ further down,
  and the eligibility line on the hub came from lib/data.ts strings that predate the 18 Nov sheets.
- **What:** lib/answer-first.ts builds three rows; components/UniHero.tsx renders them as a `<dl id="answer-first">` right
  after the H1, only on the MBA hub (no spec) of the 8 ids. No heading element, no link, small "Checked {date} by
  edifyedu.in" text under each sourced value.
- **Sources:** fee = University.provenance.fee value and checkedOn (B1). Eligibility = row M3 of
  audits/verify/{id}-2026-11-18.md, reworded only for length; every number and condition kept. Exam mode = examTier
  (B7/B7b), dated by the sheet's M6 row; centre and from-home and online tiers print a mode, unverified and unrecorded
  print the existing counsellor or neutral line with no date.
- **Round 2 (QA 2026-11-28-b4-answer-first-premerge.md, coordinator decision F2 option a):**
  - DSU and ACU are out of the block, which now covers 8 hubs. Their fee had no dated source (Q80, Q81), so the block
    said "Ask our counsellor" about 250px above the stat grid's ₹1,30,000 and ₹1,40,000 on the same screen. DSU's
    sheet is also read from dsuonline.com, which is not confirmed as DSU's official site, so its dated "Online" exam
    row broke the block's own rule (F3). They return when Q80 and Q81 are answered.
  - BITS eligibility now carries sheet M3 verbatim. Round 1 dropped "Integrated First Degree" and the Maths or
    Statistics at school level requirement for 3-year degree holders (F1).
  - JAIN's row is labelled "Programme fee" with "plus registration and exam fees", because sheet M5 says registration
    and the yearly exam fee sit outside the programme fee (F4). Not summed into a total.
  - The assert script now checks the full value of every cell and was shown to fail on an injected defect.
- **Gaps:** B4 is partly blocked on Q80 (DSU) and Q81 (ACU). Shoolini exam mode prints the counsellor line
  (unverified tier, sheet M6 UNCLEAR, Q29).
- **FAQPage:** not extended. The hub FAQ already asks the fee, eligibility and exam-mode questions, so a copy would
  duplicate them.
- **Unchanged:** titles, seoTitle, meta, the stat grid, the FAQ, lib/data.ts.

## 2026-11-28 · MAHE and Amrita BBA fees, round 2: QA F1 and F2 (branch fix/bba-fees-mahe-amrita)

- **Why:** QA (audits/qa/2026-11-28-bba-fees-mahe-amrita-premerge.md) failed round 1 on two problems. F1: Amrita's ₹1,41,000 is tuition only, but the hub FAQ ("Total programme fee is ₹1,41,000 across 3 Years"), 4 spec FAQs ("Total fee is ₹1,41,000"), the FeeBreakdown row "Total Program Fee" and the bare Offer price all presented it as a total. F2: MAHE's FAQ and the Course description spliced the labelled route string into the template ("Total programme fee is ₹1,80,000 BBA, 6 semesters, ...; ₹2,40,000 BBA (Honours), 8 semesters across 3 Years (Hons) / ...").
- **General fix, not Amrita-specific (lib/fees.ts):** `isLabelledFee` is true for any breakdown with modes, a net or a listLabel. `feeAnswerSentences` writes the FAQ answer. An unlabelled fee keeps the old "Total programme fee is X across D." / "Total fee is X.". A labelled fee never says "total": each payment route is its own sentence ("The fee is ₹X (label). It is ₹Y (label)."), with no duration clause, and a list-only fee keeps its label ("The fee is ₹1,41,000 (total tuition, Indian students) across 3 Years."). Separately charged `feeExtras` are named by label only, never summed and with no rupees ("Registration fee and examination fee are charged separately."). `formatLabelledFee` does the same for the fee row and the schema. `getFeeExtras` replaces the inline MBA/BBA switch.
- **Where:** hub FAQ and FAQPage (UniProgramBody; the question drops "total" for a labelled fee), spec FAQ and FAQPage (UniSpecBody; the Amity own-track plan answer is unchanged), the FeeBreakdown row ("Programme fee" with the label for a labelled fee), the Offer (a single labelled price now carries a description; SchemaBlock keeps that label ahead of the coupon line instead of overwriting it), and the Course/Program schema fee fragment. This changes the FAQ wording on every labelled-fee hub (LPU, Amity BBA, CU, MUJ, Uttaranchal, Marwadi, PP Savani, Bharati Vidyapeeth, JSS, Alliance, GGSIPU, MATS); figures are unchanged.
- **MAHE duration:** `programDetails.BBA.duration` is now "3 Years (BBA, 6 semesters) / 4 Years (BBA Honours, 8 semesters)" (verify sheet rows 1-4: 6 semesters for the BBA, 8 semesters, 4 years for the Honours). The 3 years was the existing lib/data.ts value; only the "Hons" label on it was wrong. The mode label is now "BBA Honours, 8 semesters" so the parenthesised route does not nest brackets.
- **Schema duration:** SchemaBlock and the BBA hub read the first number of `duration`. Before this, stripping every non-digit made MAHE's "3 Years (Hons) / 4 Years ..." read P34Y. The other hub templates (bca, mba, mca, [program]) still use the old parse. Listed for a follow-up, not changed here.
- **Hero tile (after the merge of origin/main 09a30c1):** UniHero's "Total Fees" tile reads "Programme fee" for a labelled fee, with the label still underneath. Without this, Amrita's hero said "Total Fees ₹1,41,000" above "total tuition, Indian students".
- **Heads:** no title or meta source changed. The head-tag diff is in the hand-off.

## 2026-11-28 · MAHE and Amrita online BBA fees from the portals (branch fix/bba-fees-mahe-amrita)

- **Why:** both BBA records carried placeholder strings that matched no published figure: MAHE `'₹168K – ₹224K'` and Amrita `'₹165K – ₹165K'` (the same string Amrita's BCA carries). getExactFee returned none for both, so the hubs showed the counsellor block while getDisplayFee still fed ₹1.68L-₹2.24L and ₹1.65L into the schema description and /fees-style tables. Source: audits/verify/bba-fees-mahe-amrita-2026-11-28.md, read on onlinemanipal.com and onlineamrita.com that day.
- **MAHE:** `feeBreakdown.bba`, list ₹1,80,000 ("6 semesters, inclusive of all taxes"), modes ₹1,80,000 (6 semesters) and ₹2,40,000 (Honours, 8 semesters), perSemester ₹30,000. The ₹1,71,000 "full fee payment" price is left out: the page prints it under the Honours heading against the 6-semester figure, so its route is ambiguous. ₹1,500 application fee as a `feeExtras.bba` row, "charged separately", never in a total. `programDetails.BBA.fees` is now `'₹1,80,000 – ₹2,40,000'`.
- **Amrita:** `feeBreakdown.bba`, list ₹1,41,000 labelled "total tuition, Indian students", perSemester ₹23,500. Registration ₹700 (one-time) and examination ₹2,750 per semester as `feeExtras.bba` rows, "charged separately", never added in. The foreign-national ₹1,68,000 is not used. `programDetails.BBA.fees` is now `'₹1,41,000'`.
- **Template:** `feeExtras` gained a `bba` key and FeeBreakdown reads the extras for the page's own programme (MBA charges still print only on MBA). MAHE joins NO_UNSOURCED_FEE_COMPONENTS: its portal names no lending partner and no study-material inclusion, so those two generic lines no longer print on MAHE's fee blocks (BBA and MCA).
- **Title and meta held:** the BBA hub and BBA specialisation templates are fee-led whenever getExactFee returns a fee, so this fix alone rewrote the head of 7 pages (2 hubs, MAHE general-management, 4 Amrita specs: "fees on request" became the figure). Found by diffing the built head tags before and after. Both ids are in `BBA_HEAD_FROZEN_FEELESS` (lib/seo/bba-fee-title-freeze.ts), read by both BBA templates, and keep the live fee-less title and description until Rishi signs off on a title change. The cost: the hub description still says "Fee structure verified by our counsellor" and the spec metas "fees on request" while the body shows the fee.
- **Blog fee ratchet fell:** data/blog-fee-baseline.json total 1,861 to 1,848 (auto-lowered by the hook): blog figures that quoted the real portal fees now MATCH (mahe-online-bba-review 11 to 6, amrita-online-bba-review 19 to 15, and four other BBA posts).
- **Sweep:** no non-blog page-content JSON or template carried the old MAHE or Amrita BBA figures in any notation (the ₹2,24,000 in amrita-...-mba-operations.json is the MBA Operations tuition, and pairs.ts's ₹1,65,000 is Symbiosis). lib/blog.ts was not edited; its hits are listed for the blog owner in the hand-off.
- **Not touched:** Amrita BCA `'₹165K – ₹165K'` (BCA was not read; same placeholder string, needs its own portal read). MAHE BBA `duration` "3 Years (Hons) / 4 Years (Hons with Research)" does not match the portal's "6 semesters / 8 semesters Honours" wording; left for a verify row.

## 2026-11-28 B3 batch 26 round 3: QA rerun F1 to F6 (audits/qa/2026-11-28-b3-batch-25r3-26-premerge-rerun.md)

Branch fix/b3-batch-26. No title, seoTitle, h1Title or metaDescription edited. No allowlist entry. No frozen post touched. updatedAt 2026-11-28 on all 3 edited posts: amity-online-bba-fees-2026, amity-online-bba-review-2026 and best-online-bba-colleges-india-2026.

**Why.** lib/data.ts backs only two Amity BBA figures: ₹1,75,120 one-time and ₹1,99,000 semester-wise. Section A row 15 adds ₹33,200 per semester. No verify row backs any of the following for the BBA:
- a 0%, no-cost or zero-cost EMI. The batch20 row 1a "No-Cost EMI" is the MBA fee card.
- the EMI and annual figures ₹7,877, ₹8,292, ₹63,020, ₹66,333 and ₹1,89,050.
- the ₹1,100 application and ₹2,500 registration fees. Row 15 says the page lists no registration fee.

Round 2 called these unverified on one page while two sibling posts in the same batch printed them as fact. Wherever they appeared, readers are now pointed to the counsellor, and no figure replaces them.

**F1. amity-online-bba-fees-2026.**
- The table label "24-Month No-Cost EMI" is now "24-Month EMI".
- The credit-score-700 eligibility line and the international 0% EMI line become "Ask our counsellor about EMI eligibility, including for international applicants".
- The international FAQ now says to ask the counsellor which EMI options apply.
- The self-pay FAQ says "24-month EMI" without "0%".
- The question "Is the Amity Online BBA EMI really 0% interest?" is now "Does the Amity Online BBA EMI charge interest?".

**F2. BVP ₹1,78,000 in mba-hr-management-online-india-2026.** Kept, by coordinator decision: ₹1,78,000 per Rishi's 28 Oct confirmation; BVP page lists ₹1,76,000 plus ₹1,000 registration and ₹1,000 admission. The 28 Oct entry in this log records that confirmation, and Rishi's decisions are final. The post is not changed in this round.

**F3. Sibling posts.**
- **amity-online-bba-review-2026.** Every ₹7,877, ₹8,292, ₹63,020, ₹66,333, ₹1,89,050 and ₹13,930 figure is gone from:
  - the fee FAQ, the cheapest FAQ and the EMI FAQ ("Is the 0% EMI ... really interest-free? Yes" becomes "Does the Amity Online BBA EMI charge interest?" with a counsellor answer);
  - the quick answer, the quick-facts bullet and the key-facts table;
  - Options 2 to 4, the additional-fees paragraph and the verdict.
  The two "0% EMI" claims in the verdict and cheapest FAQ are gone too. In the two rewritten sentences, the ₹23,880 savings figure was replaced by "costs less than Semester-wise at ₹1,99,000".
- **best-online-bba-colleges-india-2026.** The Amity ₹1,89,050 / ₹63,020 annual figures and all three ₹7,877 "no-cost" / "zero-cost" EMI mentions are removed. The Amrita EMI lines lose the "zero-cost" claim. The ₹4,375 figure is untouched and is queued for batch 27.

**F5.** "₹33,200/sem × 6 = ₹1,99,000" was false arithmetic (6 × 33,200 is 1,99,200). Every form of it, in both Amity posts, is now printed as Amity prints it: "₹33,200 per semester; Amity lists the effective fee as ₹1,99,000". The semester-wise FAQ no longer compares against the unbacked annual plan.

**F6.** The ₹1,100 application and ₹2,500 registration figures are removed from both Amity posts, and readers are pointed to the counsellor. The refund FAQ now asks readers to confirm the fees and their refundability.

**Counts.** check-blog-fees 1784 -> 1783 (amity-online-bba-review-2026 7 to 6).

**Left for batch 27.**
- **F4.** ₹23,880 in amity-online-bba-fees-2026 (4 places: two callouts, the sticker table note, the self-pay FAQ) and in amity-online-bba-review-2026 (the quick-facts bullet and the "difference between cheapest and most expensive" line).
- **Frozen metaDescriptions.** amity-online-bba-fees-2026 ("₹7,877/mo 0% EMI") and amity-online-bba-review-2026 ("0% EMI ₹7,877 monthly") now contradict their bodies, so they are a priority.
- **F7.** Symbiosis BBA: does the ₹5,000 registration column sit inside ₹1,65,000? This is a verify question.
- **F8.** Amrita BBA "NIRF top tier rank (top 10 university category typically)" gives no category rank.
- **best-online-bba-colleges-india-2026:**
  - Amrita "EMI ₹4,375 per month" has no verify row.
  - Amity is "NIRF University rank #22" here but "NIRF #49 management" in the review.

## 2026-11-28 B3 batch 26 round 2: QA N1 to N4 (audits/qa/2026-11-28-b3-batch-25r3-26-premerge.md)

Branch fix/b3-batch-26. No title, seoTitle, h1Title or metaDescription edited. No allowlist entry. No frozen post touched. updatedAt 2026-11-28 on all 5 edited posts.

**N1. amrita-online-bba-review-2026.**
- **Why.** Section A row 29 records ₹1,41,000 as the Total Tuition Fee for Indian students, with registration and examination fees charged on top. The post called it "Total fee" and "Total programme fee", so the page claimed a total that nobody publishes.
- **Labels.** The quick facts, the fee table, the fee FAQ and the fee sentence now say "total tuition for Indian students", and add that registration and exam fees are charged on top. The parts are never added together. The peer table column is now "Listed Fee", and the Amrita cell says "tuition (Indian students)".
- **Ordering claims deleted.** MAHE's ₹1,80,000 includes taxes and NMIMS lists the same ₹1,41,000, so a lower or higher fee ordering is not like-for-like. Deleted:
  - "Peer Tier 1 Premium programmes list higher fees (MAHE ..., Symbiosis ...)".
  - "Amrita differentiates through a lower fee".
  - "Despite the lower fee tier" and "The accessible fee does not reflect lower brand quality ...".
  - "structurally lower fee" (pros list) and "without a higher Tier 1 fee commitment".
- **Derived savings deleted.** Part B missed two of these: "saves ₹39,000 versus MAHE Online BBA and ₹24,000 versus Symbiosis SSODL BBA" (fee FAQ) and the "Saves ₹39,000 versus MAHE" pros item. Both are our own subtractions.
- **FIX-LOG correction.** The part B entry below calls ₹1,41,000 "the Amrita BBA total" and keeps the "list higher fees" sentence as backed. Both are wrong. The figure is tuition, and that sentence is now deleted.

**N2. amity-online-bba-fees-2026.**
- **Why.** lib/data.ts holds two Amity BBA modes: ₹1,75,120 one-time and ₹1,99,000 semester-wise. ₹33,200 per semester is section A row 15. No source backs the Annual and EMI figures (₹1,89,050, ₹63,020, ₹66,333, ₹7,877, ₹8,292), the "0% interest" claim, or the gaps built from them (₹13,930, ₹9,950). The row arithmetic does not reproduce either.
- **Removed.** Every one of those figures in the FAQs, the quick answer, the fee table, the comparison table, the EMI section and the recommendation. Each now points to the counsellor. The comparison table keeps One-Time ("Baseline") and Semester-wise ("Costs more"), and "Higher" and "Highest" are gone. The ₹23,880 figures inside the rewritten sentences went with them.
- **Not edited.** The metaDescription still carries "₹7,877/mo 0% EMI", because metadata is frozen; this needs Rishi or a later title batch. Four other ₹23,880 figures stay for batch 27: the self-pay reduction FAQ (which also still names a "24-month 0% EMI"), the two "saves ₹23,880" callouts and the sticker table note.

**N3. lpu-online-bba-review-2026.** "saving ₹27,600" is our own subtraction (1,50,000 minus 1,22,400), so all 4 instances are deleted, including the "Total saving" table row.

**N4.**
- **symbiosis-online-bba-review-2026.** The sheet's excludes list names the ₹1,000 as the application fee (registration is ₹5,000, in its own column). So all 7 "registration ₹1,000" mentions now say "application fee". The summed "₹1,65,000 + ₹1,000 registration = ₹1,66,000" is gone too. The amrita-bba peer line uses the same label.
- **mba-hr-management-online-india-2026.** The BVP table cell ₹1,76,000 becomes ₹1,78,000. That matches lib/data.ts (Standard ₹1,76,000 + ₹2,000, total 178000) and the prose.

**Counts.** check-blog-fees 1785 -> 1784 (amrita-online-bba-review-2026 13 to 12).

**Left for batch 27.**
- amity-bba: the remaining ₹23,880 figures and the metaDescription EMI figure.
- IGNOU "~₹30,900".
- JAIN ₹49,000 in the HR note (J1).
- amrita-bba: the NMIMS "₹1,50,000 / ₹1,80,000" cell.
- nmims-bba: ₹1,80,000.
- supply-chain: the "lowest semester fee" superlative.

## 2026-11-28 B3 batch 26 part B: Amrita BBA fee in two posts, derived peer gaps

Branch fix/b3-batch-26. No title, seoTitle, h1Title or metaDescription edited. No allowlist entry. No frozen post touched. updatedAt 2026-11-28 on both posts.

**Why.** The coordinator flagged these figures ahead of fix/bba-fees-mahe-amrita, which corrects MAHE and Amrita BBA in lib/data.ts. The figures used here already have a source with a URL and a date: audits/verify/per-semester-fees-2026-11-27.md section A row 29 (Amrita BBA, Total Tuition Fee Rs. 1,41,000; tuition only, registration and exam fees on top. Correction (round 2): this entry first called it the total) and row 9 (MAHE BBA course fee INR 1,80,000; INR 2,40,000 for Honours). Symbiosis BBA ₹1,65,000 and NMIMS BBA ₹1,41,000 are lib/data.ts exact fees.
- online-bba-fees-india-2026-compared: Amrita "Rs 1,65,000" (table and link text) becomes Rs 1,41,000.
- amrita-online-bba-review-2026:
  - "Tier 1 fee commitment of ₹1,65,000-2,40,000" loses the range.
  - The derived premiums "₹9,000", "₹24,000" and "₹39,000 over Amrita" and "Amrita saves ₹9,000 to ₹39,000" are deleted (our subtractions). The peer sentences keep each university's own fee and reason.
  - NMIMS "₹1,50,000 standard" was wrong twice; lib/data.ts gives ₹1,41,000. The NMIMS sentence no longer claims a premium over Amrita, since the two fees are equal.
  - "the highest value-to-fee ratio" (x2) and "structurally strongest pick" superlatives are deleted. "Peer Tier 1 Premium programmes list higher fees (MAHE ₹1,80,000, Symbiosis ₹1,65,000)" stays, backed by the sources above. Correction (round 2): that sentence compares tuition with a tax-inclusive fee and is now deleted.
- Left for batch 27: the NMIMS "₹1,50,000 / ₹1,80,000 (BA electives)" table cell in amrita-online-bba-review-2026 and Amrita BCA figures elsewhere (BCA fee unverified).

**Counts.** check-blog-fees 1789 -> 1785 (amrita-online-bba-review-2026 17 to 13).

## 2026-11-28 B3 batch 26: per-semester fee table in the blog fee gate, section C misattributions, exposed mismatches

Branch fix/b3-batch-26, stacked on batch 25 round 2 (10ffd3c). Source: audits/verify/per-semester-fees-2026-11-27.md, sections A, B, C and E. No title, seoTitle, h1Title or metaDescription edited. No allowlist entry. No frozen post touched. updatedAt 2026-11-28 on all 13 edited posts.

**Why.** Every figure marked "per semester" was NON_FEE, so a wrong semester fee was never checked. The verify sheet now holds semester amounts the universities print themselves, so the gate can check those figures for the universities it covers.

**Data (data/per-semester-fees.json).** Section E array 1, 40 rows, copied as written, with a sheetRef to the section A row added to each. Nothing is computed. One row is added from array 2: Shoolini Offer 1 (Pay After Placement) ₹33,575, section A row 39. Why: the coordinator's 28 Nov note on Rishi's confirmed Shoolini fees says Shoolini prints ₹33,575 itself, and round 2 had already written it into the pharma post. Without the row, every correct ₹33,575 in four posts reads as a MISMATCH against Shoolini's ₹32,500 row; the row can only turn those into MATCH, never clear a wrong figure. The other 10 array 2 rows are left out, as instructed. The scanner refuses to load a row with an unknown university id, a non-integer amount, or no sourceUrl, checkedOn or sheetRef.

**Scanner v5 (scripts/lib/blog-fee-scan.mjs).**
- Only a figure that is NON_FEE today can enter, and only when a per-semester marker sits right beside it in the same table cell ("per semester", "/sem", "each semester", a "Per Semester" or "Semester fee" column or row label). "Semester-wise" is not a marker: it names a payment plan whose figure is a total (it first flagged the Amity and NMIMS semester-wise totals in the fees guide).
- A figure that is NON_FEE for another reason (exam fee, registration, EMI, salary, a discount amount) stays NON_FEE.
- With a row for its university and programme, the figure is MATCH when it equals a printed amount (both ends, for a range) and MISMATCH otherwise. With no row it stays NON_FEE, as today. Narrowing that exemption is batch 27+.
- So a figure can only move NON_FEE to MATCH or NON_FEE to MISMATCH, and the gate checks no figure less than before. Held (frozen) posts are skipped.
- The text beside a figure is read as visible text with tags removed, so inline styles do not hide a label.

**Proof (old vs new scanner, figure by figure).** On the unchanged 10ffd3c content: 7019 figures, 136 NON_FEE to MATCH, 21 NON_FEE to MISMATCH, 0 other differences (class, university or programme). On the final content: 146 NON_FEE to MATCH, 0 MISMATCH, 0 other differences.

**Self-test (check-blog-fees).** LPU Rs 40,400 per semester is MATCH; Rs 50,000 per semester is MISMATCH; NMIMS Rs 49,000 under a "Per Semester" column is MISMATCH; Galgotias (no row) stays NON_FEE; an LPU exam fee per semester stays NON_FEE. Proved: changing the LPU row to 40,401 fails the self-test.

**Section C misattributions.**
- online-mba-supply-chain-management-india-2026: UU's ₹25,900 read as SMU or MAHE because "UU Doon" alone names no university. Both sentences now say "Uttaranchal University (UU Doon)". The figures are unchanged and now MATCH UU's row (section A row 40).
- mba-hr-management-online-india-2026: the ARKA JAIN row linked to /universities/jain-university-online with the text "JAIN University". It now links to /universities/arka-jain-university-online as "ARKA JAIN University". ₹1,08,500 is ARKA JAIN's lib/data.ts fee and ₹25,000 is section A row 36, so both now MATCH.
- online-mba-hospital-healthcare-management-india-2026: ₹40,400 now classifies as the LPU MBA (MATCH, section A row 2). The text was already right, so it is not edited.
- dy-patil-online-mba-review: the summary card's per-semester label is now "DPU Pune Per Semester", so "Rs. 44,400 to 50,000" reads as DPU Pune (MATCH, section A row 31), not Navi Mumbai.
- amity-online-bba-fees-2026: IGNOU "Annual ₹10,300/yr" sat in the per-semester column. It is not a semester figure and is not verified, so it goes to the counsellor.

**Exposed MISMATCHes (21), each fixed on its merits.**
- LPU MBA ₹50,000 per semester (online-mba-lpu-review x4, is-lpu fake-or-legit, lpu-vs-chandigarh range) and LPU BBA ₹25,000 per semester (lpu-bba x2, amity-bba-fees): section A rows 3 and 5 say LPU never labels the "Actual Fee" as per semester, so the semester figure is deleted and the ₹2,00,000 / ₹1,50,000 totals stay. The lpu-review table cell becomes "Not published per semester".
- DSU ₹32,500 avg (fees guide, mba-hr, analytics) and ₹30,000 (entrepreneurship): corrected to "₹32,375 to ₹32,875", section A row 35.
- JAIN BBA "(Yearly ₹45,000)" (amity-bba-fees): a yearly figure in the per-semester column, deleted. ₹22,500 stays (row 21).
- Symbiosis BBA first semester ₹35,000 (x5 in symbiosis-bba): section B, our sum of ₹30,000 and the ₹5,000 registration. Deleted; the first-semester amount goes to the counsellor and ₹26,000 per semester for semesters 2 to 6 (row 26) stays. "total ₹1,66,000" was our sum too and is deleted.
- NMIMS ₹49,000 per semester (nmims-vs-symbiosis x3): section B, ₹1.96L / 4. The two FAQ mentions are deleted; the table cell becomes ₹55,000 (section A row 24) and its total the lib/data.ts range ₹1,96,000 to ₹2,20,000.

**Section B deletions in posts already being edited.**
- amity-bba-fees: CU ₹21,875 (Annual ₹43,750) to the counsellor; Sharda ₹1,20,000 / ₹20,000 (Annual ₹40,000) corrected to ₹1,35,000 (lib/data.ts) and ₹22,500 (section A row 25), in the table and in one sentence; the "+₹23,880" and "+₹13,930" difference cells become "Highest" and "Higher".
- mba-hr and analytics: Galgotias "~₹20,050 avg", Kurukshetra ₹25,500, Bharati Vidyapeeth ₹40,000, MGR ₹34,000 to ₹40,000 (section A row 41 conflict) and Amrita ₹42,500 go to the counsellor.
- lpu-bba FAQ: "saving ₹27,600 total" and "saving ₹4,600 per semester" deleted (our subtractions; round 2 missed this FAQ copy of ₹27,600).
- fees guide: D.Y. Patil Navi Mumbai Rs 43,750 per semester to the counsellor; the unsourced "Rs 2,000 to Rs 7,000" exam fee range deleted.
- dy-patil review: Navi Mumbai "Rs. 42,500/sem" to the counsellor and "Rs. 2,500/semester extra" exam fee to "Included in fees" (section A row 32).

**Left for later.** amity-bba-fees still carries derived savings (₹23,880 and ₹13,930 in prose) and IGNOU ~₹30,900; mba-hr still prints JAIN ₹49,000 for HR electives (note J1). Both are batch 27 scope.

**Counts.** check-blog-fees 1792 -> 1790. No slug above its baseline.

## 2026-11-28 B3 batch 25 round 3: QA rerun R1-R5, origin/main brand rename merged

Branch fix/b3-batch-25. First a merge of origin/main 7c867dd (it contains the brand rename 615c7d2 and 5b67ad9) as ba5e73b, then this commit. No title, seoTitle, h1Title or metaDescription edited. No allowlist entry. No frozen post touched. updatedAt 2026-11-28 on the 5 edited posts.

**Merge (R3).** lib/blog.ts had 10 conflicts, all in posts batch 25 edited, and in each one main's only change was the brand name. Resolution: the batch side, then main's rule on those lines (EdifyEdu, Edify Education and Edify become edifyedu.in, 21 strings). lib/blog.ts now has no "Edify" string, the same as main. data/blog-fee-allowlist.json is main's, unchanged. check-blog-fees stayed at 1792 after the merge.

**R1, the "off" exemption (scripts/lib/blog-fee-scan.mjs).** Why: round 2's AMOUNT_AFTER_RE accepted "off" with nothing after it, so "Rs 9,99,000 off-campus", "off the bat" and "Rs 10,000 off the online MBA" became exempt, though the old rule checked them (its "off" needs punctuation right after it). A figure is now exempt as a discount amount only when the label test passes AND one of the old rule's 10 discount patterns is in the same 80-character window (DISCOUNT_PATTERNS). So the exemption is a strict subset of the old one. Self-test: the Amity "off the online MBA" case now must be checked, "off-campus" and "off the bat" are added as must-check cases, and "Rs 10,000 off," (with punctuation) stays exempt.

**R1, the MAHE coupon figure.** mahe-online-mba-review-2026 went from 7 to 8: "up to Rs 5,000 off MAHE Online MBA" is now checked. Its only source is lib/coupon-pages.ts (maxSavings), which is not lib/data.ts or a verify sheet, so the figure is deleted from the callout. The callout still links to the MAHE coupon page, which carries the amount. No baseline rise, no allowlist entry.

**R2, unbacked comparisons.** MAHE and Amrita BBA have no exact fee in lib/data.ts, so nothing backs an ordering against them:
- symbiosis-online-bba-review-2026: "Symbiosis sits structurally in the middle of the fee range. MAHE costs more than Symbiosis" is deleted. The NIRF and IoE reason stays.
- amrita-online-bba-review-2026: "Its fee tier sits alongside MAHE Online BBA and Symbiosis SSODL (₹1,65,000)" is deleted, and so is "structurally the most accessible among Tier 1 Premium", the same kind of claim in the same sentence. ₹1,41,000 stays; it is the Amrita BBA total in audits/verify/per-semester-fees-2026-11-27.md section A row 29.

**Low items.**
- dy-patil-online-mba-review: MUJ "Rs 1.56-1.84 lakh" (body and table) now reads "Rs 1.84 lakh list, Rs 1.56 lakh after 15%", the lib/data.ts labels (₹1,84,000 list, ₹1,56,400 after 15%).
- online-manipal-mba-review-2026: "and so is the higher fee than MUJ and SMU" now reads "and MAHE charges more than MUJ and SMU". No new fact: the getExactFee values back it (QA checked them).
- check-blog-fees (R5): FREEZE_SLUGS and EXEMPTION_HOLD_SLUGS must each be exactly the 8 frozen posts, so adding a slug to both files fails. Proved: one slug added to both lists gave FAIL on both checks; restored.
- The round 2 FIX-LOG sentence "only when the old rule would also exempt it" is corrected in place, and so is the matching scanner comment.

**Counts.** check-blog-fees 1792 after the merge, 1791 after this commit (amrita-online-bba-review-2026 18 to 17; MAHE back to 7). No slug above its baseline.

## 2026-11-28 B3 batch 25 round 2: QA F1-F8 (scanner exemptions, BVP revert, wrong and derived fees)

Branch fix/b3-batch-25, on top of the origin/main merge 3efb19b. No title, seoTitle, h1Title or metaDescription edited. No allowlist entry. No frozen post touched. data-science-salary-india-2026-scope-jobs not touched. updatedAt 2026-11-28 on all 22 edited posts.

**F1, scanner (scripts/lib/blog-fee-scan.mjs).** Why: v4 let figures through that the old rule would never have exempted ("fee difference of Rs X", "Rs X higher", "Rs X less"), because AMOUNT_BEFORE_RE and AMOUNT_AFTER_RE accepted label words outside the 10 discount words, and a table row could borrow a discount word from the next cell. Now:
- Both patterns accept only the 10 DISCOUNT_SOURCES words (gap, save, saving, discount, off, cashback, scholarship, waiver, cheaper, lower). Correction (round 3): this sentence first said that a figure was exempt only when the old rule would also exempt it. That was false for "off": the AFTER pattern took "off" with nothing after it, so "Rs X off-campus" and "Rs X off the bat" became exempt although the old rule (which needs punctuation right after "off") checked them. Round 3 closes this.
- The look-behind and look-ahead stop at the nearest td/th edge, so a cell cannot borrow a word from its neighbour.
- Self-test: QA's injected cases are added (fee difference, higher, more expensive, less, concession, and two table rows with "Higher rate" and "Discount" in the next cell must be checked; "Rs 10,000 off the online MBA" stays exempt). The gate fails before scanning if any case flips.

**F1, figures the fixed scanner exposed (8).** Each one is a derived gap or an unsourced total, so it is deleted, not reworded around:
- online-manipal-mba-review-2026: "fee difference of Rs 1.17 lakh over MUJ and Rs 1.82 lakh over SMU" deleted (a subtraction of our own).
- du-online-mba-delhi-university-2026: "Total (approx 2 years) Rs 20,000-25,000" goes to the counsellor. DU SOL has no exact fee in lib/data.ts.
- dy-patil-online-mba-review: "Rs 1.89 lakh higher than JAIN (Rs 1.50 lakh)" was wrong twice (DPU is Rs 1,89,400 total, not a gap; JAIN is not Rs 1.50 lakh). Now "DPU (Rs 1.89 lakh) costs more than MUJ".
- amity-online-bba-fees-2026: "₹55,120 less" and "saves ₹40,120" deleted. Sharda was also wrong at ₹1,20,000; lib/data.ts gives ₹1,35,000.
- amity-online-bba-review-2026: "₹31,120 less" deleted.
- online-bba-programs-india-2026: "a difference of ₹23,880" deleted. "NMIMS Standard ₹1,50,000 sem-wise" was unsourced; NMIMS lists ₹1,41,000.
- muj-online-bba-review-2026: "₹36,000 less than MAHE" (MAHE BBA has no exact fee), "saves ₹21,600" and "₹31,120 premium" deleted. MUJ ₹1,44,000, LPU ₹1,22,400 and Amity ₹1,75,120 kept; each is in lib/data.ts.
- why-online-mba-fees-differ-india-2026: "a Rs 55,000 concession" deleted from that sentence.

**F2, Bharati Vidyapeeth.** Why: round 1 reworded "Backlog exams cost Rs 400" to "The backlog exam fee is Rs 400" and that wording happened to change the figure's class. A reword made to change a gate result is gaming, so it is reverted to the original wording. The figures are then handled on their merits: ₹400 has no source in lib/data.ts or a verify sheet, so both mentions go to the counsellor; "listing sites quote Rs 1,60,000" goes to "a lower figure", because repeating an unsourced number to rebut it still prints it. Rs 1,68,000 stays (feePlans one-time figure).

**F3, wrong fees beside round 1 edits.**
- Shoolini (pharma, analytics FAQ): "standard ₹1,50,000" was wrong. Rishi confirmed Rs 1,58,000 / Rs 1,30,000 in chat, 28 Nov, matching lib/data.ts feePlans and the 18 Nov verify sheet. Both posts now name each figure: ₹1,30,000 without Pay-After-Placement and ₹1,58,000 with it, after scholarship, and ₹2,00,000 where the sentence is about the regular fee. No new "standard" figure. The pharma per-semester line "₹30,000 to ₹32,500" had an unsourced floor; it now gives Shoolini's own printed ₹32,500 (without PAP) and ₹33,575 (with PAP), and the one-time charge is called the ₹500 application fee. lib/data.ts and its checkedOn are unchanged (checkedOn stays the 18 Nov portal read).
- mba-hr: "BVP (₹1,60,000)" x2 becomes "Bharati Vidyapeeth (₹1,78,000)", the lib/data.ts total. The ₹43,781 CU column stays (verify sheet per-semester-fees-2026-11-27, section A row 11).
- CU rows in fintech, hospitality, logistics, real-estate: "₹1,16,250 net / ₹29,063 net" did not match the prose or lib/data.ts. Now ₹1,75,125 net (after up to 25% Early Bird) and ₹43,781 (section A row 11). ₹29,063 was our own division (section B).
- jain-vs-amity: the ₹8,500 add-on (no source), the sums ₹2,04,500 and ₹1,83,500, and the gaps ₹20,500 and ₹29,000 are deleted; the add-on cells and totals go to the counsellor. ₹1.96L stays because the metaDescription quotes it; added to Q71 as item 7.

**F4, derived figures.** lpu-bba "saves ₹27,600" x2, muj-bba "saves ₹21,600" and symbiosis-bba "MAHE at ₹1,80,000 commands ₹15,000 premium" deleted. Each was our own subtraction, and MAHE BBA has no exact fee.

**F5, unbacked comparisons.** amrita-bba (4 places) and symbiosis-bba claimed Amrita costs less than MAHE and Symbiosis. Amrita BBA has no exact fee in lib/data.ts, so nothing backs the ordering; all five lose the comparison. The pharma H3 "lowest fee after scholarship" superlative is deleted.

**F6, MATCH moves reviewed.** The 4 wrong moves are gone (Shoolini ₹1,50,000 x2 deleted, JAIN ₹2,04,500 and ₹1,83,500 deleted). integral-university-online-review: the "semester fee x semesters" products (₹33,000, ₹39,000, ₹76,800, ₹68,000, ₹36,000) and the "₹1,500 / ₹500 lower" differences were our own arithmetic, so they are deleted; the table now shows only the portal's semester fee, semester count and stated total. The other round 1 MATCH moves are figures for universities whose lib/data.ts record has a range, not an exact fee; they match the range and are left as they are.

**F7, hold tied to the freeze.** check-blog-fees now fails unless EXEMPTION_HOLD_UNTIL equals FREEZE_UNTIL in check-protected-pages.mjs, the date is on or before 2026-12-05, and every held slug is in FREEZE_SLUGS. check-protected-pages runs its gate on import, so the constants are read from its file text. Proved: FREEZE_UNTIL set to 2026-12-04 gave FAIL; one frozen slug renamed gave FAIL "held slug smu-online-mba-review is not in FREEZE_SLUGS"; both restored.

**F8.** The round 1 entry now names its base as 341f986 and lists the three missing moves. 1-year-mba "IIM Executive programmes (Rs 25 lakh-plus)" figure deleted (no source).

**Counts.** check-blog-fees 1800 -> 1792 with the fixed scanner (it first rose to 1808 from the 8 exposed figures). No slug above its baseline; the gate lowered and staged the baseline.

## 2026-11-28 B3 batch 25: discount-word narrowing in check-blog-fees, exposed figures fixed

Branch fix/b3-batch-25, on top of batch 24 round 4 (341f986; corrected in round 2, this line first said b34594c). Option (a) as chosen by the coordinator. No title, seoTitle, h1Title or metaDescription edited. No allowlist entry. No frozen post touched. data-science-salary-india-2026-scope-jobs not touched. updatedAt 2026-11-28 on all 64 edited posts.

**Why.** The old scanner treated any figure within reach of a discount word (scholarship, discount, saves, off, waiver, grant and four more) as NON_FEE. That exempted real fees that only sat near the word: "MUJ costs Rs 1,56,400 after the 15% discount" was never checked against lib/data.ts. The narrowing makes the gate check every fee and exempt only the discount amount itself.

**Scanner v4 (scripts/lib/blog-fee-scan.mjs).**
- The ten discount sources leave the proximity list. A figure is exempt as a discount only when it is the amount of the discount ("save Rs X", "Rs X off", "Rs X scholarship", "Rs X cheaper", "gap of Rs X"), via AMOUNT_BEFORE_RE and AMOUNT_AFTER_RE. The row-header rule is narrowed the same way.
- Every other proximity pattern is unchanged, including the per-semester rule (kept as it is today, by decision).
- Table hits are de-duplicated (uniqueByUid), and a table caption now feeds programme detection.
- feePlans: a plan's list fee is accepted as its own exact interval, and a row interval is built only when the row has a numeric total. Why: Shoolini's MBA plan has a row with an instalment and no total, so the plan span was NaN and the published Rs 2,00,000 list fee failed. The plan span itself is unchanged. Dropping the NaN instead would have widened the span to Rs 23,700 to Rs 2,00,000 and accepted wrong figures.
- Hold list: the 8 posts under the 5 Dec title freeze keep the pre-v4 exemption until EXEMPTION_HOLD_UNTIL = 2026-12-05, because their bodies cannot be edited before then. Measured now, the hold covers a net 9 figures (chandigarh-mba +2, amity-mba +5, bits +3, symbiosis -1; the first estimate was about 28 gross).

**Gate (scripts/check-blog-fees.mjs).**
- Fails after 2026-12-05 while any post is still on the hold list. The date is never moved forward. I proved this with the clock set to 2026-12-06: FAIL, listing the 8 posts.
- Self-test before the scan: six discount-rule cases (a fee near a discount word must be checked; a discount amount must stay exempt) and two feePlans cases (the Shoolini list fee is MATCH; Rs 2,45,000 for the same plan is MISMATCH).

**Counts.**
- Unverified total: 1861 at 341f986 (old rule) to 1800 (new rule). Every slug is at or below its baseline, and the gate lowered the baseline itself.
- On the same tree, the old rule gives 1843 and the new rule 1800. Moves: 236 NON_FEE to MATCH, 38 UNRESOLVED to MATCH, 15 NON_FEE to MISMATCH, 5 NON_FEE to UNRESOLVED, 3 MISMATCH to NON_FEE, 8 UNRESOLVED to NON_FEE, 7 UNRESOLVED to MISMATCH, 1 UNRESOLVED to ORPHAN, 1 MISMATCH to MATCH (the last three added in round 2; QA found them missing).

**Content fixes (64 posts), by the batch rules.**
- MATCH figures kept verbatim.
- A figure in a sentence about a named online programme is now attributed: a multi-university sentence "Uni at Rs X" became "Uni (Rs X)", or the university name went into the sentence or the table's first cell. Wrong values were corrected to the labelled getExactFee value. Examples: Sharda BBA Rs 1,20,000 is now Rs 1,35,000; NMIMS BBA Rs 1,50,000 is now Rs 1,41,000; CU BBA Rs 1,40,000 is now Rs 1,31,250, and the CU BBA "sticker Rs 1,75,000" is gone; CU Triple plan Rs 1,80,400 "after 18%" is now Rs 1,90,400 after up to 20% Early Bird; BVP Rs 1,60,000 is now Rs 1,78,000; CU MBA Rs 1,16,250 and Rs 1.65 lakh / Rs 2.20 lakh are now Rs 1,75,125 / Rs 2,33,500.
- Derived figures deleted, never recomputed: "saves Rs X versus", "commands Rs X premium", price gaps, net differences, scholarship savings, effective-fee bands, per-year and per-semester splits of the CU plans, and MAHE BBA first-semester scholarship maths. MAHE BBA and Amrita BBA have no exact fee in lib/data.ts, so their comparison figures went and the sentences now compare without numbers.
- Campus, state and generic figures with no data behind them (AMU, TMU, MGR, Madras, MZU, Sathyabama, campus MBA and BCA ranges, budget brackets) deleted, or the sentence now points to our counsellor.

**Plan for the next batches.**
- Batch 26 (option b): a gate-only data file, data/per-semester-fees.json. It is seeded only from audits/verify/per-semester-fees-2026-11-27.md section E, array 1: the 40 rows where the blog figure matches the portal, each with its source URL and date. Array 2 is left out. Only check-blog-fees reads the file.
- Before the gate's university matching changes, fix the section C misattributions: UU fees shown as SMU or MAHE, ARKA JAIN fees shown as JAIN, the LPU MBA tagged "MA", DPU Pune tagged Navi Mumbai, and IGNOU's annual Rs 10,300 shown per semester.
- Batches 27 and later: turn on the per-semester rule post by post, with a flat ratchet. Delete the derived per-semester columns, the "x 6" lines and the 22 section B figures that are our own divisions.
- 5 Dec: when the title freeze lifts, fix the 8 held posts and empty EXEMPTION_HOLD_SLUGS. The gate fails from 6 Dec until that is done.

## 2026-11-28 · B7b: no exam mode without a confirmed record; "from home" only for the 11 (branch fix/b7b-default-exam-mode, stacked on fix/b7-exam-mode b677143, not pushed)

- **Why:** B7 deferred item (4). 111 records (143 minus 25 confirmed minus B7's 7) carry the importer default examMode 'Online' that nobody has
  checked, and every template turned that default into "Online proctored examinations from home. No exam centre visit
  required.", "No campus visits required", "via webcam from home or office", a green tick in the compare table's Online
  Exam column and "edifyedu.in records X exams as Online". The same text also printed for confirmed universities whose
  source says online but not from home (CHRIST, CU, Galgotias, GLA, JAIN, KL, Manav Rachna, UPES, VGU, Symbiosis,
  Kurukshetra, DSU). VIT showed this wording while holding exams at centres, so the default is not safe to print.
- **Rule (lib/exam-mode.ts examTier):** 'centre' (VIT, BITS) unchanged; 'fromHome' (CONFIRMED_FROM_HOME, the 11) keeps
  the from-home wording; 'online' (confirmed, location not stated) gets "Exams are online." and no from-home, webcam or
  campus-visit claim; 'unverified' (B7's 7) keeps the counsellor line; 'unrecorded' (everyone else) gets "Check the exam
  format with our counsellor before you enrol.", a neutral dash in the compare table and "Ask our counsellor" in the stat
  cells. examMode in lib/data.ts is unchanged for every record.
- **Templates:** SectionExams, SectionClasses, SectionAbout ("no mandatory campus visits" now only for the 11),
  UniProgramBody FAQ, UniSpecBody two FAQs, UniversityPageClient FAQ and both stat cells, ComparisonTable,
  compare-answers row and FAQ, university-answers Q7 ("edifyedu.in has not confirmed how and where X holds its online
  MBA exams."). The Galgotias BCA custom intro lost "with no mandatory campus visits" (Galgotias source: online
  proctored, location not stated).
- **Page-content JSON (28 files, 60 strings):** for unrecorded universities, sentences claiming online, proctored,
  webcam, photo-ID-for-proctoring, "no mandatory campus visits" or exam centres were deleted, and exam sections and
  exam FAQs that lost a sentence start or end with the neutral line. "Proctored" was dropped from the weighting
  sentences, whose 30-40 / 60-70 splits stay (deferred item 1 applies to them too). For confirmed 'online'
  universities, webcam, Aadhaar and "no mandatory campus visit" sentences were deleted; "proctored" stays where the
  source says proctored and was removed for Kurukshetra and Symbiosis, whose sources do not. JAIN's and UPES's sources
  do mention a webcam, but the webcam lines went too, per the tier rule; they can come back from those sources. One
  Jaypee red flag ("Proctoring software has reported rejecting Voter ID ...") was removed: nothing sources it.
  IGNOU's "TEE are held twice a year at 800+ exam centres" and "Online TEE options" went too: no sheet sources them.
- **Kept on purpose:** "No campus visit is required for admission" (admission, not exams), "study from anywhere"
  (study, not exams), DSU's optional networking visits, Shoolini's methodology-PDF sentence (sourced in B7).
- **Not touched:** lib/blog.ts (out of bounds), lib/content.ts programme `format` strings (not rendered),
  components/LearningExperience.tsx (not imported).
- **Proof (next start on the build, all 2,150 valid-urls fetched, 0 failures; JSON-LD kept, RSC payload ignored):**
  "from home" is on 285 pages: 278 belong to the 11 CONFIRMED_FROM_HOME universities, and 7 are /programs/mba/{spec}
  hubs that list only universities from the 11 (agribusiness, analytics-and-data-science, digital-entrepreneurship,
  environmental-social-and-governance-esg, global-finance-market, hospitality-management,
  international-finance-and-accounting). "No exam centre visit required": 268 pages, all the 11. "via webcam": 11
  pages, all the 11. Page checks: noida-international-university-online/mba shows the neutral line and no mode;
  its profile stat cell reads "Ask our counsellor"; lovely-professional-university-online/mba keeps the from-home line;
  upes-online/mba and its profile read "Exams are online." with no from-home, webcam or campus-visit claim. On the 41
  compare pages, every "edifyedu.in records X exams as Online" names a confirmed university.

## 2026-11-28 · B7 round 2: QA F1, F5 and F15 (branch fix/b7-exam-mode, not pushed)

QA report: audits/qa/2026-11-28-b7-exam-mode-premerge.md. Merged origin/main (0a8999e) first: FIX-LOG kept both
sides; lib/specFaqs.ts kept main's IGNOU "Rs 16,000 per semester" line and this branch's exam sentence.
- **F1, why:** examSentenceForUniversities added "Exam format differs by university." whenever an unconfirmed
  university was listed. That is false on its face on the 12 single-university spec hubs, and nothing on record shows
  the formats differ on the others. **What:** the sentence is gone. "Each university sets its own exam format." is used
  only where 2 or more universities are listed, before the counsellor or neutral line. A single confirmed-Online hub
  now reads "Exams are online." instead of "at every university listed here".
- **F5, why:** the earlier entry said DSU's wording was unchanged. It is corrected in place below, with the Q80
  dependency.
- **F15, why:** the /programs/mba FAQ (components/MBAHubClient.tsx) defined online MBA as having "AI-proctored online
  exams", false for VIT and BITS. **What:** it now says "exam format varies by university, so ask our counsellor". That
  holds on this page, which lists VIT and BITS (exam centres) beside confirmed online-proctored universities.
- **Q29:** the "what stays" column now records that the Shoolini hub shows the counsellor line and its exams body
  follows the methodology PDF.

## 2026-11-28 · B7 follow-up: spec-hub FAQ exam sentence from lib/exam-mode.ts (branch fix/b7-exam-mode, not pushed)

- **Why:** lib/specFaqs.ts answered "Can I do online MBA in X while working full-time?" with "Exams are online and
  AI-proctored from home" on every /programs/mba/{spec} hub, for every university listed. VIT and BITS hold end-semester
  exams at centres (CONFIRMED_EXAM_MODE 'Exam Centre'), 7 universities have no sourced mode, and about 111 records have
  no exam-mode record at all, so the sentence was false or a guess on every hub that listed them.
- **What:** getSpecFAQs takes the listed universities (server page and MBASpecHubClient pass the same uniIds set) and
  the sentence comes from examSentenceForUniversities in lib/exam-mode.ts. It may only claim what holds for every
  university on the page: "from home" when all are in the new CONFIRMED_FROM_HOME set (the audit's 11 "from home or
  anywhere" rows), "online" when all are confirmed 'Online'. Otherwise it names the confirmed Exam Centre universities
  ("... hold end-semester exams in person at designated exam centres.") and ends with the counsellor line when an
  UNVERIFIED_EXAM_MODE university is listed, or "Check the exam format with our counsellor before you enrol." when only
  unrecorded ones are. No mode is invented. The "AI-proctored" claim is dropped: no sheet sources it for all.
- **Other shared templates checked:** no other live template hard-codes "from home" for every university.
  components/LearningExperience.tsx does ("from the absolute comfort of your home") but nothing imports it. The
  per-university templates (SectionExams, UniversityPageClient FAQ) branch on examMode and are deferred item 4 below.
- **Deferred, logged for later (coordinator, 28 Nov):** (1) the 30-40% / 60-70% weighting sentences in the DY Patil,
  Sharda and Shoolini exams bodies, likely templated; (3) the NMIMS tagline "slot-based online exams" in lib/data.ts,
  not rendered; (4) about 111 records with no exam-mode record still get the default "from home" wording in
  SectionExams and the profile FAQ.

## 2026-11-28 · B7 exam mode: counsellor line for 7 universities with no sourced mode (branch fix/b7-exam-mode, not pushed)

- **Why:** every hub, spec page, profile FAQ and AI-answer block printed "Online proctored examinations from home. No
  exam centre visit required." (or "Online examinations", "No campus visits required") for every record carrying the
  importer default examMode 'Online'. For these universities nobody had read the mode on the university's own pages
  (audits/exam-mode-verified-2026-11-16.md, "Not stated or conflicting", plus Shoolini as ambiguous), so the line was a
  guess presented as fact. VIT showed the same error and was in person; Graphic Era's old guidelines and Shoolini's
  methodology PDF both mention exam centres or campus invigilation. Date-locked to after the 28 Nov guard (passed today).
- **Who gets the counsellor line (UNVERIFIED_EXAM_MODE, lib/exam-mode.ts):** dy-patil-university-online,
  graphic-era-university-online, nmims-online, sharda-university-online, mody-university-online,
  sathyabama-university-online (6 still unverified) and shoolini-university-online (ambiguous; Q29 still open).
  Line: "Talk to our counsellor for how and where exams are held." No mode is invented; examMode in lib/data.ts is unchanged.
- **DSU is not in that set.** The 16 Nov audit listed it as unverified, but audits/verify/dayananda-sagar-university-online-2026-11-18.md
  row M6 is a MATCH ("Online Examination" on dsuonline.com/online-mba/, plus a "Remote Proctored Online Examination"
  disclosure). DSU was added to CONFIRMED_EXAM_MODE as 'Online' with that citation, so 6 + DSU = the brief's 7.
  Corrected in round 2 (QA F5): this is not wording-neutral. Confirming DSU adds two rendered facts, both backed by
  M6: "Exams: Online" in the DSU hub Quick Facts, and "Online classes; Online exams" on the DSU profile. The
  confirmation depends on Q80: B2 (audits/verify/b2-official-urls-2026-11-28.md) still holds dsuonline.com UNVERIFIED as
  DSU's official site. If Q80 comes back "no", remove DSU from CONFIRMED_EXAM_MODE. DSU's older "from home" and
  "via webcam from home or office" lines, which M6 does not support, belong to deferred item (4).
- **VIT:** already 'Exam Centre' since 3.4C1 (live 16 Nov, a6d3771), sourced to registration.vitonline.in in the audit
  CSV. Nothing to change. The 22 confirmed rows are untouched.
- **Where it renders, what changed:** SectionExams "Exam Mode", SectionClasses "Assessments", SectionAbout intro (the
  "with no mandatory campus visits" clause is dropped for the set), UniProgramBody FAQ, UniSpecBody two FAQs,
  UniversityPageClient FAQ "How are exams conducted" and both "Exam Mode" stat cells ("Ask our counsellor"),
  ComparisonTable "Online Exam" (neutral dash, not a green tick), compare-answers row and FAQ, university-answers Q7.
- **Page-content JSON:** mode, proctoring, webcam and ID-for-proctoring sentences removed from the exams sections of
  dy-patil, nmims, sharda and shoolini MBA hubs, the DY Patil work-while-studying FAQ, the NMIMS hero ("runs entirely
  online with proctored exams") and the Shoolini classes body ("no mandatory campus visit"). Shoolini's exams body now
  states what its methodology PDF says (both modes described). Graphic Era, Mody and Sathyabama JSON had no exam claim.
- **Left alone, flagged:** the 30-40% / 60-70% weighting sentences in the DY Patil, Sharda and Shoolini exams bodies
  look templated (B3 batch 2 called the same split typed, not sourced); out of B7 scope. lib/specFaqs.ts says "Exams are
  online and AI-proctored from home" for all universities on /programs and MBA spec hubs; generic, also false for VIT and
  BITS. The NMIMS tagline "slot-based online exams" in lib/data.ts is not rendered by any page. The other ~111 records
  with no examModeSource still print the default wording, as the audit's draft notes; that widening is a separate decision.

## 2026-11-28 · B1 round 2: QA F1 and F2, Amity and Symbiosis fee dates, JAIN NIRF source (branch fix/b1-provenance)

QA report: audits/qa/2026-11-28-b1-provenance-premerge.md (FAIL, two blockers). Merged origin/main (0a8999e) first; QUESTIONS conflict resolved as Q80 then Q81.
- **F1, DEB line on non-MBA pages.** Why: every `deb` entry rests on the register's MBA row, but `debSessionLine(u)` had no programme, so the line claimed a 2026-27 Online entitlement on 92 BBA/BCA/MCA pages that no sheet checked. Now `debSessionLine(u, program, named)` returns null unless program is MBA. The hub passes its programme. The profile names it: "Online MBA: UGC-DEB entitled, Online mode, 2026-27 session. Register checked 18 Nov 2026".
- **F2, KNOWN_GAPS could grow.** Why: QA swapped BITS's dated fee for a "Q999" gap and the gate passed. Now `ALLOWED_GAP_IDS` is a frozen set (DSU, ACU) that may only lose entries, any gap outside it fails, each gap must start with a Q number that is a row in audits/QUESTIONS-FOR-RISHI.md, and an allowed id that gains fee provenance fails until removed. Self-test went from 8 to 11 cases (new gap added, missing question row, no question number); all caught.
- **Advisory 7, two fee dates on Amity and Symbiosis.** Why: the payment-mode table said "Fees checked on 13 November 2026" beside the new 18 Nov line. Both 18 Nov sheets re-read the same figures on the portal (Amity standard rows MATCH, premium one-time/annual MATCH and the batch-2/17 corrected semester and EMI totals equal the published ones; Symbiosis both totals MATCH). `feePlans.checkedOn` is now 2026-11-18 on Amity's two tracks and Symbiosis's one, with the sheet named in `source`. `feeVerifiedOn` is left at 2026-11-13: it is not rendered, and it describes the whole record's fees, which the MBA-only sheets did not re-read. The Symbiosis "Registration" label question (Q16) is unchanged.
- **Advisory 4, JAIN NIRF.** Why: the value names Management #73 but cited only the University table. Added `alsoSourceUrls: ['https://www.nirfindia.org/Rankings/2025/ManagementRanking.html']` (the sheet's Management row source); the gate checks every extra URL is on nirfindia.org.

## 2026-11-28 · B1: fee, DEB, NAAC and NIRF provenance; fee date and DEB session rendered; check-fee-provenance gate (branch fix/b1-provenance)

- **Why:** Phase B's exit gate is "checkedOn present on every fee for those 10". Before this, 26 records carried a `feeVerifiedOn` that no page rendered, and nothing tied a date to a figure: JAIN's 30 Oct date was a BBA/MCA read, and a fee could change while keeping its old date. A reader (or a model) had no way to see when a fee was last true.
- **What:** `UNIVERSITY_PROVENANCE` in `lib/data.ts` with `{ value, sourceUrl, checkedOn, session, sheet }` for fee, DEB, NAAC and NIRF, attached to records as the optional `provenance` field. getExactFee, titles and metas never read it. Every value comes from the 18 Nov verify sheets, which record a portal (or register) read of that exact figure that day. Rendered: "Fee checked 18 Nov 2026 on the university portal" under the fee tile on the MBA hub and under the Quick Stats on the profile (MBA tab only); "UGC-DEB entitled, Online mode, 2026-27 session. Register checked 18 Nov 2026" under the hub eyebrow and in the profile's Approvals card. Small muted text, no link; sourceUrl stays in data.
- **Covered (8):** BITS WILP, Galgotias, JAIN, Symbiosis, Dr. D.Y. Patil Vidyapeeth, Amity, Uttaranchal, Shoolini. Left out on purpose: Amity NAAC (AUUP absent from NAAC's valid list, Q24); BITS DEB (no register rows); DSU and Uttaranchal NIRF (not ranked, nothing to source).
- **Gaps (2):** dayananda-sagar-university-online (Q80: B2 could not confirm dsuonline.com is DSU's own domain, so the fee source fails rule 5) and adichunchanagiri-university-online (Q81: payable MBA total unclear since Q31). Neither got a date.
- **Gate:** `scripts/check-fee-provenance.mts`, run after check-fee-baseline with `--self-test`. Scope is the 10 queue universities plus any record with provenance. Fails on a missing or future `checkedOn`, a missing value, sourceUrl or sheet, a fee source off the record's officialUrl host, DEB/NAAC/NIRF sources off deb.ugc.ac.in / naac.gov.in / nirfindia.org, a DEB entry without a session, NAAC or NIRF disagreeing with the record, and a fee value that is not what the page prints (so a changed fee cannot keep an old date). KNOWN_GAPS only shrinks: a gap that gains provenance fails until it is removed. Acceptance: deleting Galgotias' `checkedOn` in lib/data.ts printed `galgotias-university-online.fee: missing checkedOn` and exit 1; restored, exit 0. Self-test injects 8 defects and catches all 8.
- **Known wrinkle:** Amity and Symbiosis also show the older "Fees checked on 13 November 2026" line in their payment-mode tables (`feePlans.checkedOn`, Rishi's 13 Nov confirmation). Both dates are true, but a page now shows two. Not changed here, because B1 was scoped to add lines only; bringing those two `feePlans.checkedOn` to 18 Nov (the sheet re-read them, MATCH) is a one-line follow-up each.

## 2026-11-28 · B2: Adichunchanagiri officialUrl for schema sameAs (branch fix/b1-provenance)

- **What:** `officialUrl: 'https://acuonline.edu.in'` on adichunchanagiri-university-online, from `audits/verify/b2-official-urls-2026-11-28.md` (CONFIRMED: acu.edu.in links its "Online Programmes" to the portal). No `feeVerifiedOn`: B2 checked the domain, not the fee, and Q31 still holds the fee open.
- **Why:** the profile's CollegeOrUniversity JSON-LD emits `sameAs` only from `officialUrl` (A2), so ACU had no entity link. The value is used by schema only; no template renders `University.officialUrl` as visible copy.
- **Sheet was stale on 3 of 4:** B2 marked BITS WILP, Dr. D.Y. Patil Vidyapeeth and Shoolini "absent", but origin/main already carries the same three URLs (BITS in B3 batch 1, 0703326, 18 Nov; Shoolini in B3 batch 2, 0a33af4, 19 Nov; all from the 18 Nov verify sheets). They were left unchanged. check-official-urls moves 29 to 30 portals, not 23 to 27: the sheet's 23 predates those additions.
- **DSU left as is:** B2 marks dsuonline.com UNVERIFIED (Cloudflare blocked the main-domain check). The record already carries it from the 18 Nov sheet; not removed here, filed by the coordinator as Q80.

## 2026-11-28 · A6: 28 Nov guard check, clicks half PASS

- **What:** weekly Search Console clicks on pages not containing /tools (Windsor, ISO weeks): W45 144, W46 187, W47 308, W48 partial 165 (23-25 Nov).
- **Why it passes:** the tracker rule fails only on two weeks running more than 15% under baseline. Against 350 (floor 297.5) only W46 is under; against Q7's proposed 183 (floor 156) nothing is. Same outcome under either baseline, so Q7 is no longer blocking this check; stop case (a) not triggered.
- **Not checked:** the noindexed-count half. Windsor has no Indexing report; asked as Q79.
- **Caveat:** W46 is 187 with this page filter vs 151 in Q7; W45 agrees (144). Recorded both, not reconciled.

## 2026-11-28 B3 batch 23 round 4: merge of origin/main, updatedAt on 20 posts, MAHE NIRF category, mba-scope leftovers

Branch fix/b3-batch-23r3: a merge commit of origin/main (f0c1fda: WA Phase 4, university logos, Q72-Q78) into 2a8e9df. Fixes F1 and F2 in audits/qa/2026-11-27-b3-batch-23-premerge-rerun2.md plus advisory 5. No title, seoTitle, h1Title or metaDescription edited. No allowlist entry.

**Merge conflicts.**
- audits/QUESTIONS-FOR-RISHI.md: both sides kept, in number order Q69, Q70, Q71, Q72 to Q78. Git put main's block first; keeping that order would have put Q70 and Q71 after Q78. Each of Q69 to Q78 has 6 cells (counted by unescaped pipes).
- audits/FIX-LOG.md: all entries kept, the three batch 23 entries first, then main's university-logos entry, each separated by a blank line.

**F1. updatedAt "2026-11-28" on the 20 posts batch 23 touched.**
- Why: check-blog-updated-at accepts an unchanged updatedAt only if it is today (IST). Round 3 passed on 27 Nov and fails on 28 Nov. Against main, 20 posts changed rendered content while keeping main's 2026-11-27 date. The list comes from the gate's own rule (contentText from scripts/lib/blog-content-text.mjs) run with origin/main as the base. It matches the QA list.
- Posts: online-mba-for-working-professionals-india, mahe-online-mba-review-2026, mba-fees-india-complete-guide-2026, career-after-12th-arts-courses-jobs-2026, best-mba-specialization-india-2026, online-mba-salary-india-2026, online-mba-pune-university-2026, mba-after-engineering-india-2026, mba-data-science-analytics-career-2026, online-mba-for-freshers-india-2026, mba-scope-india-2026, distance-mba-meaning-what-is-it-2026, online-mba-courses-chennai-2026, top-correspondence-mba-colleges-india-2026, online-mba-fee-comparison-india-2026, best-computer-courses-after-12th-india-2026, courses-after-12th-science-complete-list-2026, best-online-mba-colleges-india-2026, amity-vs-manipal-online-mba-2026, nmims-vs-symbiosis-online-mba-2026.
- The other 29 posts batch 23 changed carry a date that differs from main's, so the gate already accepts them.

**F2. MAHE review body: "India overall" was the wrong NIRF category.**
- Why: lib/data.ts nirf 3 is the University category, and the FIX-LOG 2026-10-27 entry confirms NIRF 2025 University MAHE 3. "Overall" is a different NIRF table. No verify sheet or FIX-LOG entry holds a 2024 MAHE rank or a "14th across all institutions" figure.
- What changed (mahe-online-mba-review-2026): "NIRF ranked it third in India overall." and "NIRF ranked it 3rd in India overall in 2024 and 14th across all institutions." both now read "It holds rank 3 in the NIRF 2025 University category." The 2024 year and the 14th claim are deleted.
- Left: online-manipal-mba-review-2026 has the same pill ("NIRF #3 / India overall 2024"). That post is not part of batch 23, so it goes to a later NIRF sweep.

**Advisory 5. mba-scope leftovers.**
- Why: two sentences survived the round 3 statistic deletions. "Employers accept an online MBA from a NAAC A or A+ university most readily for promotion. Campus MBA is still preferred mostly for fresher hiring." was a qualitative restatement of the deleted Naukri survey, so it still leaned on that survey. "Growth: very new, from a small base." read awkwardly once its figure was gone.
- What changed: both sentences are deleted, with nothing added in their place.

**Logged, not fixed (QA item 13; pre-existing unsourced percentages in the batch 23 posts, for a later batch):**
- mba-after-engineering: "Real data from hiring platforms" with a 60-80% salary increase, "40 to 80 percent", and the FAQ "40-80% more".
- online-mba-salary: 20-40%, 25-40%, 30-50% and 25-35%, and the 25/40/15% ROI split. "Use Glassdoor, Naukri, AmbitionBox" is advice only.
- mba-scope: "8 to 10 percent" and "8 to 12 percent annually".
- mahe: "25-40 percent upgrade".
- working-professionals: "20-40 percent salary upgrade".
- fintech: the Fintech Foundation, NASSCOM and RBI pointer (no figure).

Gates on the merge commit: fee 205, blog-fees 1889 (main 1945), em-dash 227, salary 1902 (main 1913), salary-ext 65 (main has no ext baseline yet), check-blog-updated-at ok, check-nirf-category OK. The merge adds no figure above main's own levels.

## 2026-11-27 B3 batch 23 round 3: IGNOU cells beside a ₹66,000 meta, Q70 cells and scope, Q71, mba-scope hiring statistics, NIRF categories

Branch fix/b3-batch-23r3, one commit on 24663a8 (fix/b3-batch-23 was checked out in another worktree, so the fallback branch name was used). Fixes F1 and F2 in audits/qa/2026-11-27-b3-batch-23-premerge-rerun.md plus the round 3 brief. No title, seoTitle, h1Title or metaDescription edited. No allowlist entry. No frozen post touched. updatedAt was already 2026-11-27 on all 12 edited posts.

**F1. IGNOU "No total published" on pages whose meta prints ₹66,000 (lib/blog.ts).**
- Why: the fintech, hospitality and real-estate metaDescriptions print "fee ranges ₹66,000 to ₹2,25,000" in the head, the Article JSON-LD and the visible dek, so a table cell on the same page saying IGNOU publishes no total contradicts the page. The meta stays (metas are Rishi's call, see Q70).
- What changed: the IGNOU "Total Fee (2-year)" cell in online-mba-fintech-india-2026, online-mba-hospitality-management-india-2026 and online-mba-real-estate-management-india-2026 now reads "₹16,000 per semester (₹18,000 for the 3rd)" (audits/verify/batch20-facts-2026-11-27.md, D6), the same wording as the IGNOU hub. online-mba-logistics-management-india-2026 has the same table template and got the same cell for consistency (QA's optional item); its page does not print ₹66,000 today.
- Built-page check (scan script in the session scratchpad, b23tools/scan66.cjs): every .html and .rsc file under .next/server/app, with the shared navbar fee map (ignou-online MBA "₹66,000", on every page) taken out first. 57 pages print 66,000 outside the navbar map. 0 of them also carry "no total", "not a programme total", "No total published", "publishes no total", "does not publish a total", "without a total" or "not a total". Control: 3 pages carry such a claim without 66,000 (distance-mba-kolkata "No total published: ₹16,000 per semester", the working-professionals "template, not a total" line, JMI's own fee note). Proof the detector fires: putting "No total published" back into a copy of the built fintech page makes it report 1 page with both.
- Left: distance-mba-kolkata and is-distance-mba-worth-it keep "No total published"; neither page prints ₹66,000 (QA advisory: they become contradictions if those pages ever gain the figure).

**F2. Q70 row (audits/QUESTIONS-FOR-RISHI.md).**
- Why: four bare "|" (three page-title separators and 'ignou-online|mba') split the row into 10 cells, which broke the table Rishi answers in. The scope also missed the hand-written blog metas.
- What changed: each literal pipe is now "\|"; the row renders as 6 cells. The page count now reads 49 built pages printing 66,000, 15 of them in JSON-LD (the QA count; the earlier estimate was about 42 and 8). New sentence: five hand-written blog metaDescriptions (distance-mba-meaning-what-is-it-2026, online-mba-fintech-india-2026, online-mba-hospitality-management-india-2026, online-mba-real-estate-management-india-2026, is-ignou-fake-or-legit-2026) also print 66,000, the lib/data.ts fix would not change them, and they need a separate meta decision. The "What stays" cell says the same. My own scan counts 57 pages because it also counts the RSC payload and the bare 66000 form; the row quotes QA's method.
- FIX-LOG: a blank line now separates the batch 23 entry from the batch 22 round 3 heading.

**D1. Q71 filed, accepted, pending Rishi.**
- Why: titles and metas are Rishi's call, and these heads now promise content the cleanup removed: mba-scope-india-2026 seoTitle "... Brand x Spec Salary Map" and meta "brand x specialisation salary matrix" (plus "actual FY26 sector hiring numbers", whose percentages this round removes); commerce-jobs-list-salary-india-2026 seoTitle "10-Year Career Curve"; online-mba-for-freshers-india-2026 seoTitle "Real ROI vs Work-Ex Wait" and meta "ROI math vs waiting"; data-science-salary-india-2026-scope-jobs meta "25-40% GenAI/LLM premium, 2-3x product company gap, city multiplier" (its body still carries those figures; it is not a batch 22 post); bsc-career-options-scope-salary-india-2026 meta "stream-by-stream salary curve" (B3 batch 24, on its own branch, removes that curve from the body; on this branch the table is still there); llm-course-duration-fees-scope-india-2026 meta "corporate law Rs 12L+ start", which rests on one unsourced body bullet ("Year-1 post-LLM CTC Rs 12-20 LPA at top law firms") kept only so the meta has something behind it. The last two were added at the coordinator's request. Q71 is the next free number: Q70 was the highest on this branch, origin/main, every local branch and the main checkout's working copy. Row checked at 6 cells.

**courses-after-12th-science-complete-list-2026: broken sentence and NASSCOM.**
- Why: "MBA after engineering in India work in roles ..." had lost its subject (a statistic was cut earlier), and NASSCOM is not an approved source.
- What changed: "many engineering graduates in India move into roles that do not require engineering skills, and an MBA after engineering is one common route." The internal link stays; no figure, no attribution.

**mba-scope-india-2026: hiring statistics credited to NASSCOM, LinkedIn and Naukri.**
- Why: none of these is an approved source (university portals, deb.ugc.ac.in, naac.gov.in, nirfindia.org, ugc.gov.in), and no verify sheet holds any of these figures, so each statistic is deleted, not re-attributed.
- FAQ: "28 percent YoY" and "15 percent YoY" with the NASSCOM/LinkedIn lead-in; the Naukri "78 percent ... remaining 22 percent" sentence (now: online MBA from a NAAC A or A+ university is most readily accepted for promotion, campus still preferred for fresher hiring); "down 18 percent YoY according to NASSCOM 2025 Q4 data" (now "is shrinking"); "shrunk 25 percent over 3 years" (now "have shrunk"); "growing 40 percent YoY".
- Body: the sector table loses its "YoY hiring growth" column and keeps the direction column ("Fastest growing" is now "Growing", because the ranking came from the deleted numbers); the caption, the H2 ("Sector-by-Sector Hiring Direction in 2026") and the intro line now say it is a direction, not a measured rate; ESG "Growth: 40 percent YoY" and AI Ops "80 percent YoY" deleted; the Naukri "survey of 1,200 hiring managers" line and its 78/63/41/22 percent list deleted (the practical-implication paragraph after it stays); "growing 6-8 percent YoY" and "28 percent vs 3 percent according to LinkedIn data" deleted; the Honest Gaps line about "FY25-Q4 to FY26-Q1" sector data now says the table gives a direction only.
- Left: the salary figures (LPA) in this post belong to the salary chunks, and the NIRF method pointer ("NIRF placement reports are the closest thing to a national source") names an approved source.

**NIRF categories in the 20 batch 22 posts.**
- Scope: the 20 slugs batch 22 (3bc34bc) touched in lib/blog.ts. Detector: bare "NIRF n" / "NIRF #n" with no category within the cell, plus a column check on every table with a NIRF header. It found 10; 8 were bare ranks, 1 was a "NIRF 2025" header over cells that name their category, and 1 was the mba-scope NIRF 2024 placement line removed above.
- What changed (lib/data.ts: JAIN nirfMgt 73, NMIMS nirfMgt 24, MAHE nirf 3; all NIRF 2025 per FIX-LOG 2026-10-27): JAIN "NIRF 73" -> "NIRF 2025 Management 73" (working-professionals, online-mba-pune, online-mba-salary); NMIMS "NIRF 24" -> "NIRF 2025 Management 24" (mba-after-engineering, best-mba-specialization, online-mba-salary); MAHE review accreditation pill "NIRF #3 / India overall" -> "NIRF #3 / University category, 2025" (the old label named the wrong category) and persona card "NIRF #3" -> "NIRF 2025 University #3".
- Left: the career-after-12th-arts NLU table, whose header names the Law category.

**best-mba-specialization-india-2026 heading.** "MBA Specialisations Ranked by Demand 2026" -> "MBA Specialisations and Demand Levels 2026": the table is not sorted by demand (Very High rows sit below High). H2 only, no fragment links to it.

Gates: fee 205, blog-fees 1889 (unchanged), em-dash 227, salary 1902, salary-ext 65, check-nirf-category OK.

## 2026-11-28 B3 batch 24 round 3: mba-fees campus FAQs, three leftover multipliers, wider sweep

Branch fix/b3-batch-24, on top of round 2 (84e09b0). QA findings R1-R2 and advisories A1-A2 (audits/qa/2026-11-27-b3-batch-24-premerge-rerun.md). No title, seoTitle, h1Title or metaDescription edited. No allowlist entry. No frozen post touched. data-science-salary-india-2026-scope-jobs not touched. updatedAt 2026-11-28 on every edited post (the date rolled over during the round).

**R1. mba-fees FAQs against the body.** Why: the body reports FMS, JBIMS, IIT DMS and state campus fees as "Not tracked (campus programme)", the meta does not promise them, and "highest ROI" is the claim round 2 removed from the FMS heading. The FAQPage JSON-LD is built from the same faqs array, so it changes with them.
- Government-colleges FAQ: the FMS "Rs 2.32 lakh ... the highest ROI MBA in India", JBIMS "Rs 7 to 9 lakh", IIT DMS "Rs 8 to 11 lakh" and state university "Rs 50K to Rs 2 lakh" figures now read "not tracked (campus programme)". The IIM and IGNOU figures stay (IIM is meta-promised).
- Fee-range FAQ: "(FMS Rs 2.32 lakh is the lowest)" and "State government MBA: Rs 50K to Rs 2 lakh" deleted. "Tier-1 private (XLRI, MDI, FMS): Rs 2 to 25 lakh" is now "Tier-1 private (XLRI, MDI): up to Rs 25 lakh": FMS is not private, and the Rs 2 lakh floor was the FMS fee. The top of the range is the meta's "private Rs 8-25L" ceiling.
- Byline: "Fee data sourced from official IIM, ISB, IIT, FMS Delhi admissions pages 2026-27" claimed a sourcing the body no longer carries. It now says online MBA fees come from edifyedu.in university profiles and campus figures are indicative, mostly not tracked.
- Same post, same class: "Net difference often Rs 35 to 55 lakh" (a derived sum) and the "opportunity cost of Rs 10 to 25 lakh" beside it deleted; the category-table label "Tier-1 govt (low fee high ROI)" is now "Tier-1 govt"; "Lumpsum one-time payment typically offers 8 to 15 percent savings" and both "4 to 8 percent processing fee" lines (body and FAQ) reworded without the unsourced percentages.

**R2. Leftover multipliers and payback.** Why: same classes round 1 and 2 removed elsewhere in these posts.
- ias: "(which typically double salaries)" deleted.
- mba-after-bsc FAQ: "Work experience 2-3 years between BSc and MBA improves outcomes 30 to 50 percent." deleted.
- bba Scenario 1: "You recover the full investment within 2-3 years." deleted.

**Advisories, done now.** Why: unsourced generalisations stated as figures.
- iim: the "Rs 30 lakh investment makes sense only if you can reach Rs 50 LPA-plus within 3 years" bullet deleted (a payback threshold). Same post: "Most MNCs (six named) sponsor 50 to 100 percent fees" is now "Some employers sponsor part or all of the fee"; "5 to 15 percent reduction" is now "reductions".
- career-after-bcom: "typically 8-12% per year. That means you'll be at ₹5L-₹6L after 5 years." deleted (a growth rate and a figure derived from it).
- best-computer: "Soft skills compound salary 20 to 40 percent at mid-senior" is now "Soft skills matter at mid-senior level".
- mba-digital-marketing: "25 to 40 percent of revenue", "digital teams of 200 to 400 people" and "35 to 50 percent of acquisition budget" reworded without the figures.

**Wider sweep (QA's ratio.out and src2.out patterns, all 29 posts).** Fixed in the same class:
- btech: "Placement rates at unaccredited colleges can be below 30%" is now "Placement support at unaccredited colleges is often weak".
- amity-mca: "Several students report being surprised by additional costs after admission." deleted (an unsourced report).
- online-mba-lpu: "Students report that the platform is easy to use ..." deleted (an unsourced report).
- bba: "after advising hundreds of students" deleted (an unbacked first-hand claim).
- chennai: "India's largest engineering alumni network" is now "a large engineering alumni network".
- Left as they are, on purpose: eligibility percentages, DA and HRA rates (ias), loan interest ranges and the per-university EMI interest table (mba-fees, iim), qualitative "ROI" wording with no figure, salary figures (the salary gate owns them), mba-marketing "20 percent digital premium" (the meta promises "20%", so it waits for Q71 with the other meta decisions), and every hit in data-science (byte-identical to 24663a8 by decision).

**bsc-career.** The round 2 H2 rename stays. Its meta goes into Q71 with data-science; the coordinator adds it there, so this commit does not edit QUESTIONS-FOR-RISHI.md.

## 2026-11-27 B3 batch 24 round 2: source claims, derived ROI, data-science out of the chunk

Branch fix/b3-batch-24, on top of batch 24 (5432876). QA findings F1-F4 and A1-A3 (audits/qa/2026-11-27-b3-batch-24-premerge.md). No title, seoTitle, h1Title or metaDescription edited. No allowlist entry. No frozen post touched. updatedAt 2026-11-27 on every edited post.

**F1. Source claims.** Why: none of these attributions is an approved source, and none is backed by lib/data.ts, the fix log or a verify sheet.
- mba-fees: "Median placement Rs 32 to 38 LPA (FT 2024 reports)" deleted.
- cyber: "Top Indian bug bounty hunters on HackerOne plus Bugcrowd report Rs 40 lakh to 2 crore annual earnings" now reads "Bug bounty earnings are uneven, and a small group of top hunters takes most of the payouts." The next bullet's label "Top 1 percent of hunters earn this" became "Large payouts go to a small group", because "this" pointed at the deleted figure.
- bsc-career: "Stream-by-stream salary ranges shown are medians" deleted (it claimed a median basis for a table batch 24 removed). FAQ "The UPSC 2024-25 topper analysis shows roughly 16 percent ..." deleted (unsourced).

**F2. Derived ROI and ratios.** Why: a breakeven or payback period divides one unsourced figure by another; a percent lag is a ratio of two unsourced salaries.
- bsc-career: "lag CS and Mathematics by 30 to 40 percent" now "tend to trail CS and Mathematics"; "A Rs 30K AWS certification adds Rs 2 to 4 LPA. The ROI math always favours certification spend." replaced with a sentence without figures; the "Net 5-year gain ... Rs 25 to 40 lakh" and "ROI breakeven 10 to 18 months" bullets deleted, and the H2 "The B.Sc + Online MBA ROI Math" renamed "B.Sc Plus Online MBA: The Career Trajectory" to match what is left.
- mba-fees: the three IIM breakevens, the ISB "ROI breakeven" bullet (now a "Format" bullet with no figure), the FMS "breakeven within 9 to 14 months" and "Strongest fee-to-placement ratio" bullets, and "4 to 6 years just to break even" deleted. The four worked lines under "The Payback Period Calculator" (8, 60, 36 and 27 months) were deleted too, and the FAQ "What is the MBA fee payback period in 2026?" now gives the formula without figures. The batch 24 entry had parked those for a fee batch; QA's re-run test is "no breakeven figure remains in mba-fees", so they go now. The formula paragraph stays, so the meta's "ROI math, payback timelines" still has a body to point at.
- llm: the "LLM ROI Analysis 2026" section (three breakevens) deleted, and ", breakeven 4 to 6 years" removed from the "LLM payback at smaller firms" bullet.
- Same class found by the re-run sweep in this batch's posts: mba-marketing "15 to 25 percent better placement outcomes per recent cohort data" and the "10 to 15 hours per week" claim beside it, and chennai's "Calculating ROI for Chennai MBA Aspirants" section (three break-even lines built on fee figures, one of them a wrong Amity MBA fee). All deleted.

**F3. Salary metas.**
- data-science-salary-india-2026-scope-jobs is out of the chunk. Its metaDescription promises a GenAI premium, a product-company gap and a city multiplier, and metas are out of bounds, so the body cannot lose those figures until Rishi decides the meta. The post is byte-identical to 24663a8 and its salary baseline line is back to 62. Listed for after 5 Dec / Rishi (Q71 in the batch 23 round 3 commit).
- llm: the meta says "corporate law Rs 12L+ start". The only body figure behind it sat in the deleted ROI section, so that one figure is restored as a Career Tracks bullet: "Top law firm associate after a premium NLU LLM: year-1 CTC Rs 12-20 LPA." Decision: llm stays in the chunk with that figure kept.
- Meta-against-body check over the 28 edited posts (.b8tmp/metachk24.cjs). Disagreements, none caused by this round:
  - bsc-career meta "stream-by-stream salary curve": the stream table went in batch 24; the FAQ still gives stream-by-stream starting salaries, but no curve. Caused by batch 24.
  - mba-marketing "Rs 12.2 LPA median"; mba-or-mca "Rs 6-25 LPA vs Rs 4-30 LPA salary curve"; arts-stream "BA average Rs 4.5L, corporate law Rs 8-25L, digital marketing Rs 3-15L"; ias "DA 38%". None of these figures is in the body at 24663a8 either, so they predate batch 24.
  - mba-fees meta "IIM Rs 27L, ISB Rs 45L, private Rs 8-25L": the FAQs keep those figures (see A2).

**F4.** bsc-career H2 "The 6 B.Sc Streams and Their Realistic Salary Curves" is now "B.Sc Career Outcomes Depend on the Stream", which is what its two sentences say.

**A1-A3.**
- mba-after-bsc H2: "(edifyedu.in Cohort Data)" removed.
- mba-digital-marketing: "a 2025 to 2026 snapshot from edifyedu.in counsellor interviews" now "indicative".
- mba-or-mca: "78 percent ... per NIRF 2024 placement data", "Growing 6 to 8 percent YoY", "7.7 percent annual growth per NASSCOM Tech Hiring Report" and "2,05,000 new tech jobs annually" deleted. The demand bullets keep their sector lists.
- A2, mba-fees prose against the "Not tracked" table: the campus fee figures in the prose sections are gone. IIM Old and New tier fee ranges deleted; the ISB tuition, living and total bullets became one "Fees: Not tracked (campus programme)" bullet, and its H2 "ISB MBA Fees Deep Dive: Rs 38 to 45 Lakh Real Cost" is now "ISB MBA: What to Check"; FMS "Rs 2.32 lakh" (twice) and Mumbai/Anna "Rs 50K to 2 lakh" now "not tracked (campus programme)"; the FMS H2 "The Highest-ROI MBA in India" is now "A Government Campus MBA"; the tier-2 "Rs 8 to 15 lakh tuition (Rs 16 to 25 lakh real total)", "above Rs 8 lakh", the "Rs 15 lakh campus MBA ... Rs 28 to 35 lakh" sentence and the "Worth Rs 2 to 8 lakh waiver" clause deleted. Kept: the intro's "Rs 45 lakh-plus (ISB plus living costs)" and the FAQ fee answers, because the frozen meta "IIM Rs 27L, ISB Rs 45L, private Rs 8-25L" promises them. Removing them needs a meta change, which is Rishi's call.
- A3: the mba-hr FAQ bullet "Approximately 50-55 percent women in MBA HR cohorts vs 25-30 percent in MBA Finance" deleted (unsourced).

Gates: fee 205, blog-fees 1878 -> 1868 (deletions only: mba-fees 54 -> 47, chennai 11 -> 9, llm 19 -> 18), em-dash 227, salary 1530 -> 1550 (data-science back to its base 62, then 3 posts lowered by 10; base 1902), salary-ext 47.

## 2026-11-27 B3 batch 24: salary chunk 20d, multipliers, best-computer MCA fees, non-IGNOU 66,000

Branch fix/b3-batch-24, on top of batch 23 round 2 (24663a8). No title, seoTitle, h1Title or metaDescription edited. No allowlist entry. No frozen post (FREEZE_SLUGS) touched. updatedAt 2026-11-27 on every edited post.

**1. Salary chunk 20d (posts #21-40 of the 49 role-table posts).**
- Why: the salary figures in these role tables carry no source in lib/data.ts, the fix log or a verify sheet, so the batch 22 rule applies: keep the roles, employers and paths, drop the pay columns, and remove tables that are pay and nothing else. QA lessons from batches 22 and 23 applied in the same pass: no orphaned heading, any heading or caption that named a removed table is renamed, no "table below" pointer to removed content, unsourced multipliers and ratios in the same posts deleted, "sourced salary data" claims removed, bare-number LPA tables removed.
- Tables: lpu (salary column), career-after-mca (2 tables, pay columns), data-science (salary rows, CTC columns, the city-multiplier table and its heading, the salary-impact column), chennai (1 table removed), btech (salary column; 2 pay tables and their H3s removed), mba-fees (median column; the ROI table, its heading and paragraphs removed), bba (3 tables trimmed or removed), cyber (roles only), mba-for-commerce (3 tables), mba-hr (2 tables), amity-mca (recruiters only), bsc-career (INR table removed, INR column dropped; NHS bands kept with the NHS Employers 2025-26 byline), du (pay column), iim (1 table removed), mba-operations (pay columns), mca-after-bca (1 table removed), best-online-mba (uplift table and the "Salary Growth by Specialisation" section removed), mba-after-bca (2 tables trimmed, 1 removed), llm (CTC columns; a duplicate table and its heading removed), bsc-full (salary row; 1 table removed).
- Exposed fees, never allowlisted: removing an LPA column took the LPA exemption off nearby fee figures. MATCH figures stay verbatim; others now read "Contact our counsellor" (online rows, mba-fees tier table) or "Not tracked (campus programme)" (campus rows, mba-fees and bsc-full). Two figures were deleted instead: best-online-mba "Rs 3.12L" in the BITS row (UNRESOLVED) and the mba-fees H2 "Worth the Rs 26 to 30 Lakh Investment?" (now "IIM Fees: Worth the Investment?").
- Prose: the mba-fees "3-Year ROI Calculator" section (Net ROI 500 percent and peers), the data-science equity "30 to 50 percent" and the cyber "25 to 40 percent year-on-year" lines (the latter with its DSCI attribution) are gone or reworded without the ratio.
- Source-claim sweep (NIRF, NASSCOM, AICTE, LinkedIn, Naukri, survey, placement reports, "medians from"), each claim removed because no approved source backs it: mba-hr "16 to 22 percent YoY ... per Naukri Hiring Index"; bsc-career FAQ "Indian Staffing Federation 2026 report ... Rs 3.4 LPA" and "Certification ROI estimates are based on industry hiring patterns"; bsc-full "after reviewing placement data ... across dozens of universities"; mba-operations H2 "(real numbers, named sources)" and the "Rs 8.7 LPA (ProductLeadership 2026)" lines in body and FAQ; cyber "realistic based on 2025-2026 market data"; career-after-mca callout, FAQs and disclaimer (commission-free wording kept word for word). data-science "Salary by Role and Experience (Detailed)" now "Analyst or Scientist: Where the Gap Opens" (its table is gone).
- Per post, salary gate counts before -> after:
  - online-mba-lpu-review-2026: main 11 -> 1, ext 1 -> 1
  - career-after-mca-india-2026: main 41 -> 16, ext 0 -> 0
  - data-science-salary-india-2026-scope-jobs: main 62 -> 32, ext 0 -> 0
  - online-mba-courses-chennai-2026: main 22 -> 8, ext 0 -> 0
  - btech-full-form-course-details-eligibility-fees-2026: main 41 -> 8, ext 0 -> 0
  - mba-fees-india-complete-guide-2026: main 45 -> 16, ext 0 -> 0
  - bba-full-form-course-details-eligibility-fees-2026: main 15 -> 11, ext 18 -> 0
  - cyber-security-salary-india-2026-career-guide: main 57 -> 26, ext 0 -> 0
  - mba-for-commerce-students-india-2026: main 53 -> 28, ext 0 -> 0
  - mba-hr-career-salary-scope-2026: main 46 -> 33, ext 0 -> 0
  - amity-online-mca-fees-review: main 17 -> 5, ext 0 -> 0
  - bsc-career-options-scope-salary-india-2026: main 85 -> 56, ext 0 -> 0
  - du-online-mba-delhi-university-2026: main 5 -> 0, ext 0 -> 0
  - iim-online-mba-india-2026: main 20 -> 8, ext 0 -> 0
  - mba-operations-management-career-2026: main 20 -> 10, ext 0 -> 0
  - mca-after-bca-is-it-good-2026: main 18 -> 12, ext 0 -> 0
  - best-online-mba-colleges-india-2026: main 9 -> 1, ext 0 -> 0
  - mba-after-bca-is-it-good-career-2026: main 54 -> 23, ext 0 -> 0
  - llm-course-duration-fees-scope-india-2026: main 40 -> 17, ext 0 -> 0
  - bsc-full-form-course-details-eligibility-fees-2026: main 38 -> 16, ext 0 -> 0
  - Total: main 699 -> 327, ext 19 -> 1.

**2. Multipliers and ratios (none of these posts is frozen).**
- Why: an "Nx" pay multiple or a percent premium is a derived ratio of two unsourced salary figures.
- career-after-bcom "2-3x salary increase" sentence deleted. mba-after-bsc: the 2x-3x / 1.5x-2x takeaway paragraph, "8-12x salary uplift", "(3x jump)", five "Nx to Mx salary lift" phrases (H2 now "BSc Streams That Pair Best With an MBA 2026") and "30 to 40 percent lower" removed. mba-marketing: takeaway now says tier-1 "pays more", "15 to 25 percent premium" removed. mba-or-mca FAQ "8x to 15x higher cost" -> "a much higher cost" (a fee ratio we never derive). mba-digital-marketing: "1.5 to 2x", "1 to 5x" and "15 to 25 percent on top" reworded without ratios; its H2 drops "(real numbers, named sources)". ias-officer: "(which typically increase basic pay by 2x to 2.5x)" and "(almost 2x current Rs 56,100)" removed. arts-stream: the "Salary uplift" multiple column dropped (caption renamed), the caveat no longer claims "counsellor alumni interactions", and "30 to 40 percent lower" reworded.

**3. best-computer-courses MCA table.**
- Why: the table headed "Top online MCA programmes" printed MBA fee ranges (QA batch 23 advisory). Each cell now prints the getExactFee MCA value and label: MUJ "₹1,64,000 list; ₹1,47,600 after 10% discount", Amity "₹1,99,000", JAIN "From ₹1,30,000", CU "₹1,55,000", LPU "₹1,17,440 one-time; ₹1,30,000 semester-wise (₹32,500 × 4 semesters)", SMU "₹1,10,000", IGNOU "Contact our counsellor" (ignou-online|mca is a drift pair, kind none).

**4. Non-IGNOU 66,000.**
- mba-digital-marketing KL "Rs 0.66 L" -> "₹73,500" (getExactFee KL MBA, exact).
- why-online-mba-fees-differ "short by Rs 66,000" was our own arithmetic on the Symbiosis rows (3,70,000 plus 10,000 plus 1,000, minus 3,15,000); deleted with the "entire fee of some other accredited online MBAs" comparison that leaned on it.
- lib/content.ts KL MCA "around Rs. 66,000": getExactFee KL MCA is none, so the sentence now points to our counsellor.

- Left, advisory: mba-fees "The Payback Period Calculator" months and its FAQ payback answer (derived breakeven, a fee batch); mba-international-business H2 "(real numbers, named sources)" (not in this chunk); data-science metaDescription "2-3x" and "city multiplier" (meta is out of bounds); cyber SVG figures (blog10_cyber_*.svg) carry salary numbers the text gate cannot see; mba-hr callout "Rs 12 to 30 LPA" prose. The discount-word and per-semester exemption fix stays parked for batch 25.

Gates: fee 205, blog-fees 1889 -> 1878, em-dash 227, salary 1902 -> 1530, salary-ext 65 -> 47.

## 2026-11-27 B3 batch 23 round 2: no "no total" claim beside ₹66,000, Q70, F3 split, NIRF years, IGNOU table

Branch fix/b3-batch-23, on top of the rebased batch 23 commit (4d7bec8). QA round 1 findings F1-F3 and A1-A6. No title, seoTitle, h1Title or metaDescription edited. No allowlist entry. No frozen post touched. updatedAt 2026-11-27 on every edited post (already set by batch 23).

**F1. "No total" beside a printed ₹66,000.**
- Why: getExactFee still prints ₹66,000 on the IGNOU MBA hub (hero, fee card), so a hub sentence saying IGNOU publishes no total contradicts the same page. Until Q70 is decided, the copy keeps the neutral per-semester fact and makes no claim about a total.
- lib/data/page-content/ignou-online-mba.json: FAQ answer now "IGNOU publishes the MBA fee per semester and charges registration and development fees on top." (no figure, because check-hub-fee-text allows only the hub's top fee in FAQ fields). Comparison table Total Fees cell "No total published (Rs 16,000 per semester)" -> "Rs 16,000 per semester (Rs 18,000 for the 3rd)".
- app/compare/[pair]/pairs.ts: the ignou-vs-lpu "What is the fee difference?" answer is back to its pre-batch-23 text. app/compare/[pair]/page.tsx (lines 117-120) replaces any fee-question answer that contains Rs with the getExactFee answer, so the batch 23 edit never rendered; reverting keeps the source honest about what ships. FAQ1 and the verdict edit stay (they render).
- Sweep of lib, app and components for "no total", "not as a (programme) total" and "no programme total", each hit checked against the QA list of pages that render ₹66,000 (qa23/left66.out, 149 lines): the 6 blog cells (distance-mba-kolkata, is-distance-mba-worth-it, and the fintech, hospitality, logistics and real-estate posts) and the LPU MBA hub table cell are on pages that do not render ₹66,000, so they stay. JMI's "publishes no programme total" is about JMI. The 5 IGNOU spec JSONs carry no such claim.

**F2. Q29 renumbered Q70 (audits/QUESTIONS-FOR-RISHI.md).**
- Why: Q29 was already the Shoolini proctoring question. The row now states the real scope: ₹66,000 renders on about 42 pages and in JSON-LD on 8, by class: the IGNOU profile (Total Fees, FAQ and Course JSON-LD); the IGNOU MBA hub and 5 spec pages (hero, fee card, peer table, spec FAQ JSON-LD on finance, marketing, operations); /compare/ignou-vs-lpu and /compare/ignou-vs-amity (body, table, fee tiers, FAQ); /fees (2) and /universities (1); the "Universities offering MBA" cards on the andhra, dy-patil, srm-sikkim, ganpat, vignan and madras profiles; peer MBA hub and spec tables (andhra hub plus 3 specs, srm-sikkim hub plus 7, madras 7 pages); frozen posts and related-post cards. Plus the 6 titles, their metas and 2 /compare descriptions. It asks Rishi to approve treating the IGNOU MBA fee as per-semester in lib/data.ts, which changes those titles.

**F3. The 1945 -> 1889 drop, split.** Recorded in the batch 23 entry below. The 31 figures that went NON_FEE by proximity to "per semester", with the university each belongs to (from the post text; "-" means a generic range, not one university):
- is-ignou-fake-or-legit-2026: Rs 14,400, Rs 9,600 (x2), Rs 18,000 (IGNOU components)
- ignou-online-admission-guide: Rs 18,000 (IGNOU)
- how-to-choose-online-mba-university-india-2026: ₹1.25 lakh (SMU)
- affordable-online-mba-india-2026: ₹1 Lakh (an H2 budget label, -)
- mba-fees-india-complete-guide-2026: Rs 45 lakh (x2, ISB campus), Rs 80,200 (Galgotias), Rs 50K to Rs 2 lakh (-), Rs 1.56L to 2.25L (-)
- distance-mba-kolkata-top-programs-2026: ₹20,000-₹30,000 (NSOU)
- distance-mba-kerala-programs-2026: Rs 25-40K (Calicut)
- distance-mba-meaning-what-is-it-2026: ₹2.20 lakh (NMIMS)
- online-mba-courses-chennai-2026: Rs 15-40K and Rs 15,000-30,000 (Madras), Rs 20,000-40,000 and Rs 30,000 (Annamalai), Rs 30K (Annamalai)
- best-online-mba-colleges-india-2026: ₹3.15 lakh (Symbiosis), ₹1,20,000 (SMU)
- online-mba-fintech-india-2026: ₹2,25,000 (Amity), ₹1,30,600 (LPU)
- online-mba-hospitality-management-india-2026: ₹2,25,000 (x2, Amity), ₹1,30,600 (LPU)
- online-mba-logistics-management-india-2026: ₹2,25,000 (x2, Amity), ₹1,30,600 (LPU)
- online-mba-real-estate-management-india-2026: ₹2,25,000 (Amity)
- Added to the batch 25 exemption scope (.b8tmp/batch24-discount-gap.md, local working notes): the per-semester proximity exemption hides these exactly as the discount-word exemption hides others, so the narrowing must cover "per semester" too and these rows must be worked first.

**A1. BITS.** The batch 23 reason was wrong and is corrected below: "NIRF #16 Overall 2025" was true (NIRF 2025 Overall #16); the edit changed the category to University #7, which is also true. The BITS review's "#16 Overall" is not a defect.

**A2. NIRF years.** Where the source gives the 2025 edition, the batch 23 cells now name it: JAIN "NIRF 2025 Management 73" (mahe review, mba-after-engineering, mba-hr-career, mba-data-science-analytics, mba-for-commerce, dy-patil review), JAIN "NIRF 2025 University 62" (career-after-12th-arts, best-computer-courses x2), and MAHE "NIRF 2025 University category rank 3." (6 profession posts). Source: FIX-LOG 2026-10-27 NIRF 2025 confirmation and audits/verify/jain-university-online-2026-11-18.md. The 2 VIT "NIRF University 14" cells in distance-mba-chennai-2026 stay without a year: lib/data.ts has nirf 14 but no nirfYear, and no sheet in the repo dates it.

**A3. IGNOU spec JSON.** ignou-online-mba-financial-management.json: "SMU at ₹1,20,000 total is nearly double IGNOU's cost." -> "SMU lists ₹1,20,000 in total." (the "nearly double" compared SMU with our own sum). Note: ignou-online-mba-financial-management.json, -marketing-management.json and -operations-management.json are never loaded; getSpecPageContent (lib/data/page-content.ts) reads ignou-online-mba-{specSlug}.json and the live spec slugs are finance, marketing and operations, so no file matches and those pages render from the template. Batch 23 and this edit to those three files change no page; hr-management and services-management do load.

**A4. Labels and mixed ranges (lib/blog.ts).**
- is-distance-mba-worth-it-india-2026: "Budget-constrained credential seeker (under Rs 1 lakh)" -> "Budget-constrained credential seeker" (the threshold leaned on the sum).
- Ranges that ran a per-semester figure into a programme total are split: mba-fees-india-complete-guide-2026 "Rs 16,000 per semester (IGNOU) up to Rs 1.61L" -> "IGNOU Rs 16,000 per semester; others up to Rs 1.61L"; fintech, hospitality, logistics and real-estate posts "₹16,000 per semester (IGNOU) to ₹2,25,000 total (Amity)" -> "IGNOU ₹16,000 per semester; Amity up to ₹2,25,000 total".
- Not changed: lib/specFaqs.ts "Galgotias (Rs 80,200)" (optional in the QA note; it is a separate fee check).

**A6. IGNOU MBA hub comparison table.** NMIMS now reads NAAC A++ and NIRF Management #24 (FIX-LOG 2026-10-27, NIRF 2025 Management 24), not A+ and #15.

Gates: fee 205, blog-fees 1889 (unchanged), em-dash 227, salary 1902, salary-ext 65.

## 2026-11-27 B3 batch 23: IGNOU own-sum total, NIRF categories, CU Early Bird labels, salary gate gaps

Branch fix/b3-batch-23, rebased onto the batch 22 round 2 commit (7efc2cc), then onto batch 22 round 3 (21d475a). No title, seoTitle, h1Title or metaDescription edited by hand; the CU label change moves 3 /compare meta descriptions (item 3). No allowlist entry added. No frozen post (FREEZE_SLUGS) touched. updatedAt is 2026-11-27 on every edited post (ignou-online-admission-guide had no updatedAt; one was added).

**1. A3, IGNOU "Rs 66,000" (lib/blog.ts, page-content JSON, lib/*.ts, pairs.ts).**
- Why: Rs 66,000 is our own sum. IGNOU publishes Rs 16,000 per semester for the 1st, 2nd and 4th semesters and Rs 18,000 for the 3rd, plus registration and development fees, with no total (audits/verify/batch20-facts-2026-11-27.md, D6). FIX-LOG 26 Nov (B3 batch 12) made /fees show "₹66,000" from lib/data.ts, which is where the sum entered the tables. No verify sheet or FIX-LOG entry cites an IGNOU document that states a total.
- What changed:
  - lib/blog.ts, 89 edits in 28 posts. Totals now read "Rs 16,000 per semester (Rs 18,000 for the 3rd)" (or the ₹ form), with "plus registration and development fees" in prose. Where a table has both a total and a per-semester column, the total cell reads "No total published".
  - Deleted, because each compares or derives from the sum: "68% cheaper", "roughly 3x gap", "more than 3x apart", "one-fourth of NMIMS", the Chennai break-even line "IGNOU (Rs 66,000 fee) → break-even in just over 3 months", "lowest UGC-DEB cost", and the "under Rs 1 lakh" budget labels (now "Lowest fees", "Tight budget", "If budget constrained"). "From ₹66,000 to ₹2,25,000" ranges now say "up to ₹2,25,000" or "from ₹16,000 per semester at IGNOU to ₹2,25,000". ignou-online-admission-guide: both "That is / That totals Rs 66,000 in programme fee" sentences are gone; the per-semester list above them stays.
  - Page-content JSON, 77 replacements in 22 files (5 IGNOU MBA hubs and specs, plus Galgotias, Uttaranchal, IIFT, LPU and Vignan peer sections). "Total tuition: ₹66,000" lines and "The total programme fee is ₹66,000" sentences are deleted; the published per-semester list stays. Derived "one-third of LPU / Amity" and "nearly double IGNOU's cost" claims are deleted. Comparison tables read "No total published (Rs 16,000 per semester)". In the IGNOU MBA hub tldr and FAQ answer, check-hub-fee-text allows only the hub's top fee, so the per-semester figures were deleted there instead ("fees charged per semester"; "publishes the MBA fee per semester"). Round 2 removed the "not as a programme total" clause and the "No total published" hub table cell, because the same page prints ₹66,000 from getExactFee.
  - lib/blog-quick-facts.ts (ignou-online-admission-guide card), lib/specFaqs.ts, lib/internal-links.ts (anchor label "IGNOU Online MBA Fees 2026 and Review"; it is anchor text, not the post title), app/compare/[pair]/pairs.ts (ignou-vs-lpu FAQs and verdict). lib/coupon-pages.ts totalFeeNum 66000 -> 0: nothing reads the field and the type is a number.
- Gates: check-blog-fees 1945 -> 1889. Split of the 56 (measured in round 2 with .b8tmp/f3.mts, the scanner run on the base tree and on this commit, rows keyed by post and figure): 30 unverified figures deleted, 1 now MATCH (is-ignou-fake-or-legit-2026 "Rs 50,800"), and 31 now NON_FEE only because new "per semester" wording sits within the scanner's 80-character window. The 56 is net of rows the edits moved between classes. Those 31 are not verified; they are listed in the round 2 entry above and added to the batch 25 exemption scope.
- **Left as is, needs a decision (audits/QUESTIONS-FOR-RISHI.md Q70; first filed as Q29, a number already used by the Shoolini proctoring question):**
  - lib/data.ts feeMin/feeMax 66000 and programDetails.MBA.fees "₹66,000" feed getExactFee, so the navbar fee map still prints ₹66,000. Measured: returning kind none for ignou-online|mba (a SUMMED_TOTAL_PAIRS set in lib/fees.ts) changes 6 titles (the IGNOU profile and 5 IGNOU MBA spec pages), their metas and 2 /compare descriptions. Titles are out of bounds, so the change was reverted.
  - Frozen to 5 Dec: ignou-online-mba-review-2026 (13 hits including title, seoTitle, h1Title and meta, plus its quick-facts "Total Fee ₹66,000"), is-manipal-university-jaipur-fake-or-legit-2026 (1), amity-online-mba-review-2026 (2). lib/mba-seo-overrides.ts IGNOU hub title, description and intro.
  - metaDescription hits: distance-mba-meaning-what-is-it-2026, best-online-mba-colleges-india-2026, online-mba-fintech-india-2026, online-mba-hospitality-management-india-2026, online-mba-real-estate-management-india-2026.
  - components/MBAHubClient.tsx and components/MBASpecHubClient.tsx print "IGNOU at Rs 66,000" inside the commission-free paragraph, which stays word for word; data/fees-hub-data.json mirrors data.ts.
  - Not IGNOU, untouched: KL University "Rs 0.66 L" (mba-digital-marketing), "short by Rs 66,000" (why-online-mba-fees-differ), KL MCA "around Rs. 66,000" (lib/content.ts).

**2. NIRF category mismatches (lib/blog.ts).**
- Why: lib/data.ts holds JAIN at nirf 62 (University) and nirfMgt 73 (Management), so "NIRF University 73" names the wrong category.
- What changed, JAIN: 8 rows. MBA tables now read "NIRF Management 73" (mahe review, mba-after-engineering, mba-hr-career, mba-data-science-analytics, mba-for-commerce, plus dy-patil-online-mba-review "NIRF Uni 73"). University-level tables read "NIRF University 62": career-after-12th-arts (BA/BBA/BCA/B.Com) and best-computer-courses (BCA and MCA tables).
- Sweep (.b8tmp/nirf23.mts: 508 "NIRF <category> <n>" matches attributed to the nearest university and compared with nirf / nirfMgt; it flagged the known frozen IGNOU-review row, so it detects). Fixed:
  - distance-mba-chennai-2026: VIT "NIRF University 11" (x2) -> 14 (data nirf 14); Sri Ramachandra "NIRF Management 46" deleted (no nirfMgt in data).
  - online-mba-ahmedabad-gujarat-2026: GTU "(NIRF Management 97)" deleted (GTU is unranked in data).
  - 6 profession posts (supply-chain-logistics, doctors-mbbs, business-analysts, medical-representatives, hr-executives, nurses): MAHE "NIRF Management category rank 39" -> "NIRF University category rank 3". Management #39 is TAPMI's, a constituent school, and these cells did not say so.
  - online-mba-for-working-professionals-india and best-online-mba-colleges-india-2026: BITS "NIRF #16 Overall 2025" -> "NIRF #7 University 2025". Corrected in round 2: this was a category change, not an error fix. BITS Pilani holds NIRF 2025 Overall #16 and University #7 (lib/data.ts nirf 7), so both forms were true; the cells now name the University table like the other rows.
- Checked and correct: every Symbiosis "Management #11" and MAHE "Management #39" mention outside the 6 rows above names SIBM Pune or TAPMI; CU #19, LPU #31/#44, DPU #41, Vignan #70, Bharati Vidyapeeth #59, SRM #56, MUJ #81, UPES #36, Amrita #26, Jamia Hamdard #47/#87 match data.
- Left (frozen or meta): ignou-online-mba-review-2026 JAIN "NIRF University 73"; chandigarh-university-online-mba-review JAIN "NIRF Uni 73"; mahe-online-mba-review-2026 meta "NIRF Management rank 39" (check-nirf-category already NOTEs it); bits-pilani-online-mba-review-2026 "NIRF #16 Overall" is correct as written (NIRF 2025 Overall #16) and is not a defect; it also sits in a frozen post.
- Advisory: best-computer-courses MCA table gives JAIN and MUJ their MBA fee ranges ("Rs 1.60-2.98 lakh", "Rs 1.56 to 1.84 lakh"); untouched, for a fee batch.

**3. A2, CU Early Bird labels (lib/data.ts).**
- Why: the scholarship is "up to" 25% / 20%, not a fixed rate. The amounts are unchanged.
- What changed: feeBreakdown.mba modes "MBA plan after up to 25% Early Bird" and "Triple Industry Certified MBA plan after up to 20% Early Bird". The tagline already reads "taught by PwC India experts" on this branch (batch 21).
- Heads: rendered before and after for every CU route (profile, layout, 4 programme hubs, 26 MBA spec pages) and every CU /compare pair. No title changed. 3 meta descriptions (and og:description) change wording only: /compare/chandigarh-vs-lpu, /compare/amity-vs-chandigarh, /compare/manipal-jaipur-vs-chandigarh. None is in FREEZE_SLUGS or data/protected-ai-pages.csv.

**4. A1, salary gate gaps (scripts/check-blog-salaries.mjs, new data/blog-salary-ext-baseline.json).**
- Why: the gate counted only LPA / "lakh per annum" forms, so "lakh CTC", "CTC of Rs X lakh", "lakh/annum", "lakh yearly", "lacs", "L per year", full-rupee "per annum" figures and bare numbers under an LPA/salary table header (QA batch 22 A4) were never counted. Separately, "p.a." matched inside words, so "lakh package" and "lakh payable" counted as "lakh pa".
- What changed:
  - "p.a." / "pa" now match only as a whole token. That lowered the original baseline by 9 (nmims review "Rs 1.96L pa...", career-after-mba "₹25 lakh pa...", six "2.25L Pa..." / "lakh Pa..." fee lines); the ratchet lowered it, nothing was reseeded.
  - SALARY_FIGURE_EXT and countHeaderUnitCells form a second counter, run on the text with every SALARY_FIGURE match blanked, so no figure counts twice. It has its own baseline, data/blog-salary-ext-baseline.json, seeded once (--seed-ext) at 66 and ratchet-down only (65 after "lakh/year" was dropped from the pattern, because it is also fee wording: an MA fee line matched). data/blog-salary-baseline.json keeps its own ratchet.
  - Header comment: 122 posts -> 112. Self-test grows from 7 to 23 cases, covering each new pattern, both false positives and three table cases.
- Proof: one example of each of the 7 notations plus the old mba-full-form table (2 bare cells) injected into online-mba-salary-india-2026 made the gate FAIL with "0 -> 9 (+9)" on the new counter while the original counter stayed unchanged; lib/blog.ts and both baselines were restored byte for byte.
- Known residue in the new count: online-mba-lpu-review-2026 "₹4.5L per year" is an LPU campus fee, counted by the "L per year" form the brief asked for. Counting it can only block growth, never pass a figure.
- Salary baseline: 1915 -> 1904 (9 from the token fix, 2 from item 5), and 1902 after the rebase onto batch 22 round 3 (that commit removed the mba-scope FAQ medians). New counter: 65 across 8 posts.

**5. online-mba-salary-india-2026 city medians.**
- Why: "Rs 12 LPA median in Mumbai versus Rs 8 LPA in Hyderabad" has no source (QA batch 22 A6).
- What changed: the sentence now reads "The same Finance MBA can pay differently in Mumbai and Hyderabad at the same experience level."

**6. Gate gap logged, not fixed: check-blog-fees discount-word exemption.**
- Evidence (audits/qa/2026-11-27-b3-batch-21-premerge-rerun.md, C1): scripts/lib/blog-fee-scan.mjs classes any ₹ figure NON_FEE, never compared with lib/data.ts, when discount(ed), save(s/d), saving(s), scholarship, waiver, cheaper, lower, gap, "off," or cashback sits within 80 characters. QA injected "the Manipal University Jaipur online MBA costs Rs 9,99,000" (5.4 times the real fee) into four posts and it passed wherever "after the 15% discount" was nearby. 496 figures are exempt only by these words, 400 of them fee-sized.
- Not fixed here: narrowing it exposes figures. Read-only scope in .b8tmp/batch24-discount-gap.md: keeping the exemption only for "save Rs X" / "Rs X off" moves 458 figures out of NON_FEE (180 MATCH, 64 MISMATCH, 213 UNRESOLVED, 1 ORPHAN; 41 already allowlisted), raising check-blog-fees by 258 across 73 posts (14 in frozen posts). Many MISMATCH rows are deliberate debunks of circulating figures or per-semester arithmetic, so those need their own NON_FEE patterns first.

Also corrected: the batch 21 round 2 gates line said "salary 2344 or lower"; the committed figure was 2336.

Gates: fee 205, blog-fees 1889, em-dash 227, salary 1902 (after the round 3 rebase), salary-ext 65.

## 2026-11-27 · University logos (138 of 143) and campus covers on 105 profiles (branch feat/university-logos-covers, shipped to main on Rishi's "Yes, ship it")

- **Why logos:** 75 records showed no logo, and the 66 existing ones had defects. jawaharlal-nehru-university-online
  showed the Jaipur National University logo (jnu-logo-final.webp was the wrong file). Several were white-on-transparent,
  which is invisible on the white logo box. The DY Patil Navi Mumbai slim card showed the DPU Pune logo. The three logo
  sources (lib/data.ts logo, lib/data/logos-manifest.json, lib/data-slim.ts) disagreed on 4 records.
- **What:** 72 logos added, 12 replaced (sage, mats, guru-jambheshwar, graphic-era, jawaharlal-nehru, guru-nanak-dev,
  desh-bhagat, bharati-vidyapeeth, vtu, galgotias, manipal-university-jaipur, dayananda-sagar), and OP Jindal's
  `logo: undefined` removed. All three sources now agree on all 143 ids. Manifest keys went from 54 to 141, with
  none removed. Every SVG passed the script/foreignObject/handler/external-href check and the 300 KB cap. Three unsafe or
  heavy sources (Hindustan 2.1 MB SVG, MUJ SVG with foreignObject, Subharti PNG unreadable by PIL) were rendered to WebP
  in a browser instead. Only logo lines changed in data.ts and data-slim.ts.
- **Why covers:** a campus photo at the top of /universities/[id]. Only photos under a verified free licence
  (Wikimedia Commons, CC BY / BY-SA / CC0 / PD) went in, with the credit, licence link and cropped that CC BY-SA
  requires. 74 photos from university websites are held out until rights are confirmed (Q-LC1). 4 were excluded because
  they showed the wrong institution: Lucknow (Maharishi Univ), Mysore (CAVA), Graphic Era (Graphic Era Hill), and
  iiit-bangalore (record identity, Q-LC2).
- **Code:** lib/data/university-covers.json, lib/university-covers.ts, components/UniversityCover.tsx, a cover prop in
  UniversityPageClient, and getUniversityCover in app/universities/[id]/page.tsx. The box reserves space with
  aspect-ratio 2.2/1 and is capped at 360px. It needs width:100%, because max-height transfers through aspect-ratio
  to width and shrank the cover to about 750px on desktop in the first build. The image uses srcset 800w/1600w, eager,
  fetchpriority high, and is the LCP element.
- **Checks:** tsc 0; npm run build 0 (2367 pages); all 46 pre-commit gates pass (audit-data/ copied into the worktree).
  Local prod on 5 pages, desktop and mobile: 200, no console errors, CLS at most 0.03, no horizontal overflow, mobile
  serves the 800w file. qa-checker report: audits/qa/2026-11-27-logos-covers-premerge.md.
- **Open:** 5 records without a logo (Q-LC3). The VIT cover may be a render and is flagged in the dashboard. Deploy
  waits on Rishi (Q-LC4).
- **27 Nov, later: official-site covers added (Rishi in chat: "upload the 74 held covers too").** 70 of the 74 added
  with origin "official" and the caption "Photo: <University> website", linking the university homepage. No written
  permission is on file, and the code comment says to remove an entry if a university objects. 4 left out: Silver Oak
  and Maharishi Markandeshwar are text/ad banners, Jammu is 350x200, and Alliance's file is named ChatGPT-Image (an AI
  image, not the campus). Ganpat letterbox bars trimmed; the burned-in caption on Uttaranchal cropped off. Photos taller than
  2.2:1 were pre-cropped. Campus notes: Amity Noida, NMIMS Chandigarh, Crescent Madurai. Atlas flagged for review
  (website hero PNG). Covers live: 106 of 143.
- **QA fixes (qa-checker 27 Nov; its blocker 1 predates Rishi's instruction to add the website photos):** the CSJMU PD
  photo lives on en.wikipedia.org, so the caption now names the real host instead of always saying "Wikimedia Commons".
  Caption text went from slate-500 to slate-400, about 3.9:1 to about 7:1 on the navy hero. 34 covers at 1600px over 200 KB were
  re-encoded (average 172 to 147 KB, max 577 to 425 KB). Rebuild 0, 46 gates 0, all 212 cover files 200 on local prod.
- **27 Nov, Rishi's review:** VIT cover removed (the photo shows nothing useful); 105 covers live. Captions dropped
  ("just put the photo, no credits"): official-site, CC0 and public-domain covers now render no figcaption and no link to
  the university site. The 29 CC BY / CC BY-SA covers keep a one-line credit, because those licences permit use only with
  author, licence and source shown; dropping it would breach the licence. Rishi can instead drop those 29 covers.
- **27 Nov, Rishi follow-up ("remove the credits, not the logo or the cover image"):** all captions removed, the 29
  CC BY / CC BY-SA covers included; every photo stays. WHY recorded: Rishi's call after being told the licence terms.
  Risk accepted: those 29 are used without the credit their licence asks for. Author and licence remain in
  university-covers.json and COVER-LICENSING.md, so a credit can be restored per photo if an author objects.
## 2026-11-27 B3 batch 22 round 3: stale salary-source callouts, source-claim sweep, ICAI figures, headings that name removed salary content

Branch fix/b3-batch-22, new commit on 7efc2cc. This fixes F2 and the advisories in audits/qa/2026-11-27-b3-batch-22-premerge-rerun.md. No title, seoTitle, h1Title or metaDescription changed, and no allowlist entry was added. updatedAt was already 2026-11-27 on every edited post.

**F2. Three callouts credited a source for salary figures that batch 22 removed.**
- Why: each sat under a table whose salary column is gone. Each also named NIRF, NASSCOM, AICTE or "tier-1 MBA placements" as the source, and none of those is a sheet we hold.
- courses-after-12th-science and mba-after-engineering: the source clause is deleted. The callout now keeps only "Verify before applying: Actual outcomes depend on ...".
- best-computer-courses: the salary-source half is replaced with the fee line "Talk to our counsellor for your intake’s fee."

**Source-claim sweep across the 20 batch 22 posts.** Detector: .b8tmp/src24.cjs. It looks for NIRF, NASSCOM, AICTE, LinkedIn, Naukri, survey, "placement reports/data/disclosures", "hiring data", "medians from", ICAI and "sourced" next to a salary word.
- Why: same rule as A3. A post may not credit a source for salary figures unless the source is an approved one we hold.
- online-mba-salary: "Salary ranges indicative based on placement data plus Naukri analytics" now reads "Salary ranges are indicative."
- distance-mba-meaning: "These figures are from university career services data and LinkedIn salary reports" now reads "These figures are indicative, not guaranteed outcomes." The lead-in "Here is what the data shows" now reads "Here are indicative ranges".
- online-mba-for-working-professionals: the byline sentence crediting university placement reports, Naukri Job Speak and alumni data is deleted.
- mba-scope:
  - The byline sentence crediting NIRF, NASSCOM, LinkedIn and Naukri is deleted.
  - The FAQ sentences "NIRF 2024 placement data ... median salary of Rs 16.5 LPA ... Rs 6.5 LPA" and "NIRF data showing 35 percent year-on-year growth" are deleted.
  - "with sourced 2026 hiring data" is deleted from the intro.
  - The intro also pointed at "the brand-versus-specialisation matrix", which round 1 removed. It now asks "does brand or specialisation matter more".
- Left on purpose:
  - Method pointers with no figure: "NIRF publishes a median graduate salary for each ranked institute", "NIRF placement reports apply mostly to campus PGP cohorts", and "Use Glassdoor, Naukri, AmbitionBox" as advice.
  - Fee "indicative" lines.
  - The MAHE learner survey line (satisfaction, not salary).
  - mba-scope's hiring statistics credited in the body to NASSCOM, the LinkedIn index and a Naukri HR survey (18 percent YoY, 28 vs 3 percent, 78 percent acceptance). These are hiring claims, not salary claims, and are listed in the hand-back as an advisory.

**career-after-12th-commerce ICAI figures and medians claim.**
- Why: ICAI is not an approved source, and the repo has no ICAI verify sheet. Batch 22 round 2 removed the same figures from commerce-jobs (A3).
- The FAQ's "roughly 10 to 15 percent per attempt", "4.5 to 5 years" and "About 60 percent ... drop out" now read "CA takes several years to qualify and many students drop out before Final."
- The coaching reality-check list of CA, CS and CMA pass and conversion rates is deleted. Its intro now tells the reader to check the latest pass rates on the institute's own results page.
- In Honest Gaps:
  - The "ICAI 2025 Final pass rate was approximately 12 percent" and "8 to 18 percent" sentences are gone.
  - "Salary ranges shown are medians from 2024-25 data" now reads "Salary ranges are indicative, and individual pay varies widely."

**Headings that name removed salary content.**
- Why: the batch 22 tables under these headings lost their salary column, so each heading named something no longer on the page.
- commerce-jobs: "MBA Finance: The Brand Multiplier" is now "MBA Finance: Why the Brand Matters". "The City Multiplier Nobody Models" is now "How Your City Changes the Picture".
- best-computer-courses: "Detailed Salary Map" is now "Duration and Fees".
- mahe: "Specialisation Salary Map" is now "Specialisations and Recruiters".
- online-mba-salary:
  - "Salary by City" is now "Hiring Sectors by City".
  - "10-Year ... Salary Trajectory" is now "Role Trajectory".
- distance-mba-bangalore: "Realistic Salary Uplift" is now "Realistic Role Moves".
- mba-entrance-exams: "Career Outcome Map" is now "Exam to College Tier Map".
- online-mba-pune: "Sector-Wise Salary Map" is now "Sector-Wise Employer Map".
- best-mba-specialization: "Ranked by Average Salary" is now "Ranked by Demand".
- Checked: no FAQ question repeats these headings, and nothing in lib/, app/, components/, data/ or scripts/ links to their fragments.

Gates: check-blog-fees 1945 (unchanged). Salary 1915 -> 1913 (the mba-scope FAQ medians). Em-dash 227. Fee 205.

## 2026-11-27 B3 batch 22 round 2: orphaned headings, renamed H2s, unsourced multipliers, commerce-jobs source claim, mba-full-form table

Branch fix/b3-batch-22, new commit on 3bc34bc. Fixes from audits/qa/2026-11-27-b3-batch-22-premerge.md (F1, C1, A1, A3, A4). A6, the online-mba-salary Mumbai/Hyderabad medians, stays in batch 23 item 5. No title, seoTitle, h1Title or metaDescription changed. updatedAt was already 2026-11-27 on every edited post.

**F1. Three orphaned H2s deleted with their line.**
- Why: the removed table was the whole section, so each heading promised a calculation or data set that no longer exists, followed only by the neutral line.
- What changed: the heading and the neutral line are gone in online-mba-for-working-professionals-india ("Working Professional Online MBA ROI Calculation 2026"), distance-mba-bangalore-2026 ("Bengaluru Specific Salary Uplift Data Across Industries") and distance-mba-meaning-what-is-it-2026 ("Distance MBA Salary Outcomes by University Tier 2026").

**C1. Six H2s renamed to describe what is left.**
- Why: each named an object the batch removed (a matrix, a salary map, a curve, ROI maths, a tier table). H2 text is not title or meta.
- What changed: mba-scope "Brand or Specialisation: Which Matters More"; online-mba-salary "Why Pay Differs by City and Employer"; courses-after-12th-science "Top Engineering Branches and Recruiters India 2026 (PCM)"; commerce-jobs "Chartered Accountant: The Path and the Trade-offs"; freshers "Fresher MBA vs Wait for Tier-1: The Cost Trade-off"; cmat "Making CMAT Count for Your Career 2026".
- Checked: none is a FAQ question, and no internal link in lib/, app/, components/ or data/ points at a #fragment on any of these posts, so no anchor needed updating.

**A1. Unsourced multipliers deleted in the batch 22 posts.**
- Why: a multiplier is a statistic, and none of these names an approved source (house rule 7).
- What changed: mba-scope "brand is a 2-3x multiplier. Specialisation is a 1.3-1.5x multiplier" (now: brand usually moves pay more than specialisation), FAQ "2.5-3x the starting CTC" (deleted) and FAQ "2-4x more ... the gap halves" (now: earn more, gap narrows); freshers "15x to 25x higher" (now "far higher"); commerce-jobs "5x at year 1 and 8x by year 5", "4x more accessible" and the four-row city multiplier list (1.4x/1.5x and so on, attributed to an ISF report); mba-after-engineering "2x to 3x gap"; career-after-12th-commerce FAQ "adds 2x to 3x to the year-10 salary". The sweep script found further multipliers in posts outside batch 22; those are left for their own chunk.

**A3. commerce-jobs source claims removed.**
- Why: the byline credited the salary ranges to the Indian Staffing Federation 2026 report, NIRF 2024 placement disclosures, IBPS/RBI 2025 notifications and an ICAI 2025 survey, and the intro promised "sourced salary data". Batch 22 removed those tables because they did not match any such source, so the claim was unsupported.
- What changed: the source list in the byline, "with sourced salary data" in the intro, the FAQ sentence "The Indian Staffing Federation 2026 report shows the median fresher B.Com salary at Rs 3.6 LPA", the ISF attribution in the city section and in the Honest Gaps list ("20 percent more than the Indian Staffing Federation median"), and the "median of 4.5 years according to ICAI 2024 pass rate data" and "About 60 percent ... drop out" statistics. Each sentence was reworded without a figure.

**A4. mba-full-form "Salary by Specialization" table removed.**
- Why: its two data columns were "Entry Level (LPA)" and "Mid-Career (LPA)" with 10 bare figures and no source. With both salary columns dropped only the specialisation names were left, and the prose below already discusses each one, so the H3 and the table went together. The salary gate never counted these bare cells (unit only in the header); batch 23 item 4 extends the detector.

Gates: check-blog-fees 1945 (unchanged). Salary baseline 1916 -> 1915 (the ISF FAQ sentence). Em-dash and fee baselines unchanged.

## 2026-11-27 B3 batch 22: salary chunk 20c, generic role-salary tables in 20 posts

Branch fix/b3-batch-22, from b90b5e9, rebased onto the batch 21 round 2 tip (33bae44). Scope: the 20 posts in the 20c chunk (the 8 frozen posts and 14 salary-meta posts excluded, re-checked against the refreshed scope file), ordered by GSC impressions. No title, seoTitle, h1Title or metaDescription changed. No allowlist entry added. updatedAt is 2026-11-27 on all 20.

- **Why:** these tables printed generic salary ranges (Year 1 CTC, Year 5 CTC, 10-year potential, sector medians, tier ladders) that name no source a reader can check. No approved source (UGC, UGC-DEB, NAAC, NIRF, a university portal) publishes figures in this form, so they cannot be verified and are removed, not reworded.
- **Unit of work:** a table was in scope when the salary scope file put at least one of its rows in the role-table class. The salary column was then removed from the whole table, so a few university or campus rows in the same table lost their (equally unsourced) figure too. That is why the drop is 420, not the 365 role-table figures in the chunk.
- **What changed, by treatment:**
  - Salary columns dropped, role, skills, employer, duration and entrance columns kept: 23 tables. Captions that named salary or CTC were reworded to what the table now shows (for example "B.Tech branches and top recruiters India 2026 (tier-1 college)").
  - Salary rows dropped where the table compares factors, not roles: the fresher vs experienced MBA table and the exam path vs degree path table (2 rows each).
  - Replaced with a short role list: the Bengaluru target-role table (7 roles).
  - Removed, because nothing meaningful is left without the figures: 10 tables (pure salary ladders, tier matrices and ROI tables). Where the section needed a line, it carries "Salaries vary by employer, city and experience; check current postings and the employer's own pay data." (at most once per post). The commerce-jobs CA curve and MBA Finance tier tables went without the line: their intro sentences claimed an ICAI 2025 survey and NIRF reports as the source, which the tables did not match, so those sentences were rewritten instead ("NIRF publishes a median graduate salary for each ranked institute, so compare those figures for the institutes on your list.").
  - Prose that pointed at a removed table was trimmed: "These are broad ranges pulled from publicly available placement data and job portals" (online-mba-salary), the tier-1 year-10 parenthetical (freshers), "of this matrix" (mba-scope).
- **Left alone on purpose:**
  - Government pay: the banking exam table in career-after-12th-commerce (SBI PO, IBPS, RBI, SEBI and NABARD Grade A) is the 20e class. The salary scope file classes the SEBI and NABARD rows role-table, but they are regulator pay scales, so the table stays whole.
  - The arts career-goal table keeps its "Starting Salary" column because it carries the IAS pay figure; its 7 generic LPA cells read "Varies by employer".
  - Tables with no role-table row (for example the online-MBA university outcome table and the fresher "Should you do" table) and all prose figures belong to other chunks and were not touched.
- **Fee figures exposed:** dropping a salary cell removes the LPA context the fee scanner uses to exempt a row, so 44 fee cells in 5 tables became countable (check-blog-fees rose to 1993 before this fix). None resolves MATCH. Following the batch 21 rule, campus programmes (NLUs, IIM/XLRI/MDI/SP Jain/SPJIMR, IIT/NIT and private B.Tech, MBBS and other campus courses) now read "Not tracked (campus programme)"; the two online rows (Online BCA, Coursera plus bootcamp) read "Contact our counsellor". The commerce-jobs "Rs 25 to 30 lakh fees ... total investment is Rs 40 to 50 lakh" clause (unsourced campus fee plus a derived sum) became "its fees plus 2 years of foregone income make it a far larger investment". check-blog-fees 1948 -> 1945.
- **Gates:** salary 2336 -> 1916 (-420); blog-fees 1945; fee 205; em-dash 227; check-blog-updated-at 20 posts dated; protected pages unchanged.

## 2026-11-27 B3 batch 21 round 2: QA fixes (audits/qa/2026-11-27-b3-batch-21-premerge.md)

Branch fix/b3-batch-21, new commit on b90b5e9. No title, seoTitle, h1Title or metaDescription changed. No allowlist entry added.

- **F1, bba-full-form scenario 4.** Why: "Neither publishes a BBA-only placement figure" claimed more than the batch20a sheet shows. Row B7 (S13, S14) only shows that NIRF 2025 gives NMIMS and Symbiosis International a university-wide UG 3-year median, not a BBA-only figure. What changed: the sentence is now the coordinator's wording, "NIRF does not report a BBA-only figure for either: their NIRF medians cover all three-year undergraduate programmes together." updatedAt already 2026-11-27.
- **C1, mba-vs-pgdm MUJ fee cell.** Why: a bare "Rs 1.56-1.84 lakh" under "Total Fees" had no label, and its floor is the discounted net: 1.84 lakh is the list fee and 1.56 lakh is the price after MUJ's 15% discount (FIX-LOG MUJ Jan 2027 entry). What changed: the cell reads "Rs 1.84 lakh list (Rs 1.56 lakh after 15% discount)". check-blog-fees stays 1948 with the first wording, so MUJ was not named in the cell. Note for QA: the scanner now classes both figures NON_FEE (discount context), not MATCH, so the gate no longer checks this cell against getExactFee.
- **JAIN rank, same table.** Why: "NIRF University 73" is wrong. lib/data.ts (jain-university-online) holds nirf: 62 (University) and nirfMgt: 73 (Management). What changed: "NIRF Management 73". The same wrong "NIRF University 73" string sits in 10 rows on 8 other posts; those are outside this fix and are listed in the hand-back for a later batch.
- **Campus rows.** Why: Edify does not track NMIMS Mumbai campus, Symbiosis Pune campus or SCMHRD fees, so "Contact our counsellor" implied a service Edify does not offer. What changed: those three fee cells read "Not tracked (campus programme)".
- **S1, mba-vs-pgdm one-line frame.** Why: "Online MBA from NMIMS plus JAIN plus Amity is widely accepted at Rs 6-15 LPA lateral" is a university-attributed online outcome with no source row. What changed: the range is gone; the sentence ends "is widely accepted for lateral moves."
- **FIX-LOG.** The batch 21 CU tagline line overstated the truncation gate; corrected in place.
- Gates: fee 205, blog-fees 1948, em-dash 227, salary 2336 (corrected in batch 23; the line first said "2344 or lower").

## 2026-11-27 B3 batch 21: batch 20 stop-case resolved, MCA Payscale source, CU tagline

Branch fix/b3-batch-21, from b7c902c, rebased onto the batch 20 round 2 tip (bc888b8). Coordinator decision on the batch 20 stop-case: deleting unverified figures does not weaken check-blog-fees, so delete, never allowlist. No title, seoTitle, h1Title or metaDescription changed. No allowlist entry added.

**1. mba-vs-pgdm-online-india-2026 table and bba-full-form scenario 4 (lib/blog.ts).**
- Why: the "Year 1 CTC (online)" column mixed unsourced online ranges with NMIMS Mumbai and Symbiosis Pune campus rows under an online header (salary sheet B5, X1-X6), and the BBA "INR 6-8 LPA" conflicted with NIRF UG medians (B7). Deleting them in batch 20 exposed fee figures the scanner had treated as salary context.
- What changed:
  - The CTC column is gone (header and all 8 cells).
  - Each Total Fees cell was then checked against getExactFee through the check-blog-fees scanner. JAIN Online "Rs 1.60-2.98 lakh" and MUJ Online "Rs 1.56-1.84 lakh" resolve MATCH and stay verbatim.
  - Not MATCH, now "Contact our counsellor": NMIMS Online "Rs 2.10-2.40 lakh" (unresolved), Amity "Rs 1.99 lakh" (MISMATCH), Symbiosis SCDL "Rs 1.65 lakh" (MISMATCH). Campus fees with no approved source, same treatment: NMIMS Mumbai campus "Rs 8-12 lakh", Symbiosis Pune campus "Rs 16-18 lakh", SCMHRD "Rs 18-22 lakh".
  - bba-full-form: "You spend INR 10-15 lakh on BBA" (campus BBA fee, no source) and "INR 6-8 LPA" are deleted; the sentence now says neither publishes a BBA-only placement figure and NIRF reports campus medians for all undergraduate programmes together. updatedAt 2026-11-25 to 2026-11-27 (mba-vs-pgdm was already 27 Nov).
- Gates: check-blog-fees 1948, unchanged (both posts back at their baseline counts). Salary baseline 2353 -> 2344 on b7c902c; 2346 -> 2337 after the rebase onto batch 20 round 2.

**2. amity-online-mca-fees-review sources line (lib/blog.ts).**
- Why: Payscale is not an approved source (salary sheet section D).
- What changed: "Payscale India (2026)" removed from the sources line. No figure in the post names Payscale. The post's "Amity Online MCA salary outcomes by specialisation" table and year-by-year pay ladder are university-attributed and unsourced; they are left for the next salary chunk. updatedAt was already 2026-11-27.

**3. CU tagline (lib/data.ts, data/string-truncation-allowlist.json).**
- Why: "India's ONLY online MBA with Triple Industry Certification" has no source, "2 subjects co-taught" overstates CU's "taught by PwC India experts" (batch20 sheet 3f), the string was cut at 120 characters ("PMI ("), and it carried an em dash.
- Checked first: no title, meta or OG reads tagline. Nothing in app/ or components/ reads it outside app/admin; it reaches the RSC payload and /api/universities with the whole record. So it was rewritten rather than filed for Rishi.
- What changed: tagline is now "Triple Industry Certified MBA plan: two subjects taught by PwC India experts, plus PMI and Harvard certificates" (111 characters, CU plan name and wording, no superlative, no em dash). The string-truncation allowlist entry for the old text was removed as a tidy-up. (Corrected in round 2: check-string-truncation only notes stale entries, it does not require removing them.) check-string-truncation, check-duplicate-tagline, check-llms-txt and check-data-slim-drift pass.

**4. Salary chunk 20c scope.** Read-only; written to .b8tmp/batch21-20c-chunk.md (not committed).

## 2026-11-27 B3 batch 20 round 2: QA fixes (audits/qa/2026-11-27-b3-batch-20-premerge.md)

Branch fix/b3-batch-20, new commit on b7c902c. Source for every salary figure kept or added: audits/verify/batch20a-salary-facts-2026-11-27.md (S2, S3, S7). No title, seoTitle, h1Title or metaDescription changed. No allowlist entry added.

- **F1, same-page table leftovers.** Why: batch 20 said in prose that these universities publish no online-MBA salary range, but comparison tables on the same pages still printed the old unsourced ranges, so each page contradicted itself.
  - amity-vs-manipal: the "Avg Salary Range" row (₹5L – ₹12L / ₹4L – ₹15L, sheet A7/A8 CONFLICT) is now "Published salary figure": Amity "Highest package Rs 18 LPA (all programmes, no year given)" (S3), Manipal "About 5.5 LPA MBA average, group-wide across Online Manipal universities (no year given)" (S2).
  - jain-vs-amity: the row (₹5L - ₹18L / ₹5L - ₹12L, A11/A12) is now JAIN "Not published", Amity "Highest package Rs 18 LPA (all programmes, no year given)".
  - nmims-vs-symbiosis: the NMIMS "₹5L - ₹10L" (A14) is now "Not published", matching the Symbiosis cell.
  - online-mba-pune: the "NMIMS Online MBA" column is gone from the Pune sector table (header and 5 cells). The SPPU column is left for the generic-salary chunk.
  - mba-vs-pgdm: handled in batch 21 (column removed, NMIMS online range deleted from the one-line frame in round 2).
  - Sweep: .b8tmp/sweep20.cjs takes every post batch 20 touched, finds each "does not publish / publishes no / not published" sentence, and lists any other segment or table cell on the page that pairs the named university with an LPA or lakh p.a. figure. Table cells are attributed through their column header and row label; the first version matched sentences only and missed all four known rows, so it was fixed and re-run until it caught them. After the edits the only hits are the two labelled sheet figures above and mba-vs-pgdm, which batch 21 removes.
  - check-blog-fees stays 1948: no fee figure was exposed.
- **F2, IGNOU coupon page (app/coupons/[slug]/page.tsx).** Why: IGNOU runs no coupon (couponCode 'N/A'), but the EMI section printed "The N/A coupon is applied at enrollment". Checking every other couponCode sentence found the same defect throughout: the intro said "The verified IGNOU online MBA discount coupon for 2026 is N/A" with a Rs amount, and the "Why the coupon matters", "at a Glance", "How to Apply" (and its HowTo JSON-LD), buyer's guide, EMI, "Best Time to Apply" sections, the peer-table first row ("via N/A"), the Course schema description and the disclaimer's amount line all described a coupon that does not exist. What changed: one hasCoupon flag (couponCode !== 'N/A'), the same test the hero, countdown and Offer schema already used, now gates all of those. The peer-table row shows page.couponDiscount ("No coupon on this programme") instead, and the scholarships sentence drops its "works with the N/A coupon" clause. Only the IGNOU page is affected; the other 23 render as before. check-coupon-claims passes (24 pages).
- **F3, UPES.** Why: "UPES does not publish online-MBA salary outcomes" overstated sheet S7/A18: UPES Online prints an "Average Salary Hike" percentage from an alumni survey, just no rupee figure. What changed: FAQ answer (which feeds the FAQPage JSON-LD) and body now say "UPES publishes no rupee salary figure for its online MBA (it reports an alumni-survey salary-hike percentage)". The percentage itself is not quoted.
- **A4 wording.**
  - best-online-mba-colleges FAQ: "Amity does not publish online-MBA salary outcomes" now reads "Amity Online publishes only a highest package (Rs 18 LPA, no year given)", consistent with the other posts (S3). This added one LPA figure to a post the salary ratchet counts, so one unsourced generic figure in the same post was removed to pay for it: the fresher row of the career-goal table, "Rs 4 to 7 LPA at junior management", is now "Junior management role". Salary baseline 2353 -> 2346 (this swap plus the deleted table cells).
  - mba-vs-bba: the sentence no longer starts lowercase ("Edify counsellor interviews (2025 to 2026) give the following pattern."). QA's point that this attributes the whole table to counsellor interviews is not addressed here; that table belongs to a later salary chunk.
- updatedAt: all 7 edited posts already carry 2026-11-27.

## 2026-11-27 B3 batch 20: coupon EMI claims, CU plan names and PwC claims, salary ratchet gate, university salary figures

Branch fix/b3-batch-20, rebased onto the batch 19 round 2 tip (674fb42). Sources: audits/verify/batch20-facts-2026-11-27.md (EMI, CU plans) and audits/verify/batch20a-salary-facts-2026-11-27.md (salaries), both fact-checker 27 Nov and committed with this batch. Nothing is summed. No title, seoTitle, h1Title or metaDescription source field changed, and none of the 5 frozen review posts was edited.

**Part A. EMI and coupon claims (lib/coupon-pages.ts, app/coupons/[slug]/page.tsx).**
- Why: no university portal says how an Edify coupon interacts with its EMI plan (sheet 4n), so every "coupon applied first" / "on the reduced fee" line was our claim, not theirs. Several EMI lines also misstated the portal.
- What changed:
  - NMIMS: the "3, 6, 9, and 12-month no-cost EMI through education lending partners" claim is gone (sheet 2a UNVERIFIABLE, 2b CONFLICT: NMIMS disclaims any lender). It now says what NMIMS publishes: annual or semester-wise payment, a full-fee option and "Finance options available", and that NMIMS does not recommend or endorse a loan provider. No total.
  - Amity: keeps the sourced 24-month no-cost EMI from Rs 8,906/month (1a, 1b); the coupon-first sequencing is deleted (1c).
  - SMU: adds the official condition, zero-cost EMI only on payment of the annual fee (4d).
  - Symbiosis: EMI described as a four-instalment semester plan, not a monthly EMI (4g, 4h).
  - MAHE: "Coursera-integrated EMI" becomes no-cost EMI, with Coursera named as a separate benefit (4e).
  - Galgotias: the implied instalment plan is gone; Galgotias has not published one (4l).
  - IGNOU: "no formal EMI" removed (4i, portal silent). Rs 66,000 was our own sum of the semester fees, so totalFee, finalFee, the discounts row, emiCompatible and both "IGNOU (Rs 66,000)" peer cells now read "Rs 16,000 per semester (Rs 18,000 for the 3rd) plus registration and development fees", as IGNOU publishes it. totalFee renders through CouponPageCTA, so it was changed too. totalFeeNum 66000 is not rendered anywhere and is left; lib/data.ts IGNOU feeMin/fees are unchanged.
  - MUJ, LPU, CU, JAIN, Amrita: sourced EMI kept, sequencing removed. DPU unchanged (no sequencing).
  - Coupon template: "The coupon discount works with EMI payment plans ... the resulting balance can then be split into monthly EMI instalments" printed on every coupon page, including Galgotias and IGNOU. It now says only that the coupon is applied at enrollment; the existing "whether ... is set by the university" sentence stays.
- Gates: coupon-claims OK, fee 205, blog-fees unchanged by Part A.
- Not set: MAHE emiFrom 12,167 and SMU emiFrom 4,500. The sheet records them as "EMI from" / "EMI starts at" figures without saying monthly, and SMU's applies only on the annual fee, so neither meets the "monthly EMI starting figure" bar. Listed in the batch report.
- Note: emiCompatible, stackExample and discounts are not rendered by any page today (FAQs, peerComparisons and totalFee are). Fixed at source anyway.

**Part B. CU certificate plans (26 CU MBA spec JSONs, hub JSON).**
- Why: CU names its plans "MBA" and "Triple Industry Certified MBA"; "Tier" never appears (sheet 3a). It offers "Upto" 25% / 20% (3c), says PwC India experts teach two MBA subjects with PwC India-branded certificates (3f, 3j), and says PwC-led courses do not lead to jobs (3k). The JSONs said "full MBA modules co-created and co-taught", "unmatched among Indian online MBAs", "identical curriculum", attached a PwC sector practice to each spec, and framed PwC content as a route to Big 4 roles.
- What changed: "Tier 1" is "MBA plan"; "Tier 2", "premium tier" and "higher tier" are "Triple Industry Certified MBA plan"; "applies a 25%/20%" and every flat "25% early-bird" are "up to 25%/20%". The PwC FAQ now says two subjects taught by PwC India experts with PwC India-branded certificates, plus CU's own no-job-guarantee line. Deleted: "unmatched", "identical curriculum" / "subject list does not change", every PwC sector-practice name, every PwC-to-Big-4 career sentence, and comparison clauses built on PwC co-teaching. The it-management CAPM FAQ is relabelled. Hub honestVerdict: the triple certifications are tied to the Triple Industry Certified MBA plan.
- Fees are verbatim (1,75,125 / 1,90,400 / 2,33,500 / 2,38,000), matching feeBreakdown. All 26 spec JSONs carry metadata.factSweep, so their fees.body is not rendered (FeeBreakdown is); every other edited section renders.
- Checks: 0 "Tier 1/Tier 2", "premium tier", "co-taught", "co-created", "unmatched", "identical" left in CU spec JSONs; remaining "tier" hits are "top-tier" / "Tier 1 brand universities (IIM, ISB)", not CU plans. JSON round-trip 431 ok.

**Part C. Salary ratchet gate (scripts/check-blog-salaries.mjs, data/blog-salary-baseline.json, .husky/pre-commit).**
- Why: check-blog-fees exempts LPA / CTC / per-annum text, so nothing counted salary claims. The batch 20 scope found 2,388 LPA figures across 112 posts, and the ones checked had no official source.
- What: per-post count of LPA / lakh-per-annum figures (content, FAQs, title, seoTitle, h1Title, metaDescription). A rise fails; a drop lowers and stages the baseline; a slug not in the baseline must be 0; a missing baseline fails (seeding is a manual --seed that refuses to overwrite). A --self-test of 7 cases runs first in the hook. This adds a gate and weakens none.
- Proof it catches something: injected "<p>Graduates report Rs 9-15 LPA.</p>" into lib/blog.ts; the gate printed "srm-online-mba-2026: 0 -> 1 (+1) (not in baseline, must be 0)" and exited 1. lib/blog.ts was restored with git checkout.
- Note: core.hooksPath points at the main checkout's .husky, so the gate runs on commits only after this file reaches main.

**Part D. University-attributed and aggregator salary figures (lib/blog.ts, 18 posts plus one label fix).**
- Why: not one online-programme salary range in scope is published by its university (salary sheet summary). "As reported by the university" ranges were CONFLICTs, and aggregator figures (Kraftshala, 6figr, PayScale, Levels.fyi, Glassdoor) are not approved sources.
- What changed:
  - Pune and Mumbai Year 1 / Year 5 ladders deleted (A1-A6). Pune now says Symbiosis, NMIMS and JAIN publish none and Amity Online states only a highest of Rs 18 LPA (no year given). Mumbai lists DY Patil Online's 5.5 to 20 LPA across all online programmes and Amity's Rs 18 LPA, both labelled, and NMIMS publishes none. The SPPU, Welingkar and IDOL rungs went with their ladders: same unsourced pattern, no source.
  - amity-vs-manipal (A7-A10): Amity Rs 18 LPA highest; MUJ has no MUJ-only figure, Online Manipal's about 5.5 LPA MBA average is labelled group-wide. FAQ and body say neither publishes a range.
  - jain-vs-amity (A11-A13): JAIN's ₹8-25 LPA is a target, not an outcome, so nothing is quoted; Amity Rs 18 LPA; the false "per official data" median line is gone.
  - nmims-vs-symbiosis (A14-A15): NMIMS range deleted; the orphan "Symbiosis's floor is ₹1L higher" paragraph and the two blank lines before it deleted.
  - best-online-mba (A17), UPES review (A18-A19), MAT (A28): figures deleted, standard "does not publish" sentence where one is needed. UPES also loses "pays off over 5-10 years through PSU promotions" (unsourced).
  - mba-scope (A29): NMIMS removed from the "Rs 12 to 18 LPA" tier list (NIRF median is Rs 20,00,000).
  - LPU review (B3): the "on-campus cohort" inference is gone; "LPU states packages of up to ₹49.4 LPA for its MBA class of 2025" and does not say it covers online. LPA form kept so check-blog-fees reads it as salary, not fee.
  - mba-vs-pgdm (B4, B6, X7): NMIMS Mumbai "Rs 18-30 LPA" cell becomes "not published as a range"; the NMIMS campus and online list items lose their ranges.
  - Aggregators (D1, D3-D15): every figure attributed to an aggregator deleted; caveats and source lines no longer name aggregators (the remaining generic ranges are now described as indicative or from counsellor interviews). D11's Kraftshala market size and growth figures deleted too.
  - Batch 19 QA A2 leftover: lpu-vs-chandigarh "3-certificate list price" is now "Triple Industry Certified MBA plan list price".
- updatedAt bumped to 2026-11-27 on every edited post (several were already 27 Nov). check-blog-updated-at: 19 posts changed, all dated.
- STOP-CASE, not applied: the mba-vs-pgdm "Year 1 CTC (online)" table (B5, X1-X6) and the bba-full-form "INR 6-8 LPA" sentence (B7). Deleting those salary figures exposed fee figures in the same row or sentence that the scanner had treated as salary context: check-blog-fees rose 5 -> 11 for mba-vs-pgdm and 9 -> 10 for bba-full-form. Both edits were reverted (the bba post keeps updatedAt 2026-11-25). Reported to the coordinator.
- Left for after 5 Dec (frozen posts and metas): Amity review A16 and B1-B2 (add the ABS Noida class of 2022-24 label/source), BITS A20-A21, JAIN A22-A23, IGNOU A24-A25, CU review A26-A27, and the mba-marketing metaDescription (D2).
- Gates: fee 205 unchanged; blog-fees ratcheted down 1950 -> 1948; em-dash 227 unchanged; salary baseline ratcheted down 2388 -> 2353.

## 2026-11-27 B3 batch 19 round 2: Christ FeeBreakdown lines, Q60 row, rendered head changes, CU plan names

Branch fix/b3-batch-19, on e857e46. Answers QA pre-merge audits/qa/2026-11-27-b3-batch-19-premerge.md (FAIL on F1 and F2, C1 for the coordinator, advisory A2).

**F1. Christ BBA FeeBreakdown printed three unsourced lines (components/FeeBreakdown.tsx).**
- Why: once getExactFee returned Christ's ₹3,00,000, FeeBreakdown rendered its generic block on the BBA hub and /bba/general-management: "Payment is accepted semester-wise or in full", "EMI available through lending partners" and "Study Material / Included (digital)". Christ prints the BBA fee per year (sheet row 1c), its EMI line names no lending partner (row 1f), and no row covers study material.
- What changed: christ-university-online joins NO_UNSOURCED_FEE_COMPONENTS, the B3 batch 4 list for exactly this case. Those pages now print "Confirm the payment schedule with our counsellor before you pay." and no Study Material row. The ₹3,00,000 total is unchanged.

**F2. Q60 row had 7 cells (audits/QUESTIONS-FOR-RISHI.md).**
- Why: a stray "||" put the note in an extra cell, which GFM drops, so the "Rishi's answer" column rendered empty.
- What changed: the note is now the 6th cell, starting "RESOLVED 27 Nov (answered from the source, not by Rishi)", following the Q6 convention. The row has 6 cells like the header.

**C1. Six rendered titles and metas changed through templates (accepted by the coordinator, 27 Nov).**
- Why it happened: the templates print a sourced fee and the feeBreakdown labels once they exist, the same treatment every hub with a published fee gets. No source title, seoTitle, h1Title or metaDescription field was edited in batch 19; its entry now says so.
- The six:
  - /universities/christ-university-online/bba: title "Christ University Online BBA 2026 | edifyedu.in" became "Christ Online BBA Fees 2026: ₹3,00,000 | edifyedu.in".
  - The same hub's description, og and twitter tags now carry the fee.
  - /universities/christ-university-online/bba/general-management: description "fees on request" became "₹3,00,000 fees". Title unchanged.
  - /compare/chandigarh-vs-lpu, /compare/amity-vs-chandigarh and /compare/manipal-jaipur-vs-chandigarh: description and og:description read "MBA plan ... Triple Industry Certified MBA plan" instead of "with 1 certificate ... with 3 certificates", from the feeBreakdown labels.
  - /fees: description "published total fee for 60" became "61".
- Checked against scripts/check-protected-pages.mjs: none of these paths is in FREEZE_SLUGS (8 review posts) or in data/protected-ai-pages.csv. The gate passes.

**A2. Leftover CU certificate wording (lib/blog.ts, lib/coupon-pages.ts).**
- Why: CU names its plans "MBA" and "Triple Industry Certified MBA" (batch19 sheet 2a and 2e; batch20 sheet item 3). Rows 1-2 of the fake-or-legit table already used the plan names, rows 3-4 and the coupon did not, so one table used two vocabularies.
- What changed:
  - is-chandigarh-university-online-fake-or-legit-2026: table rows 3-4 and the two paragraphs below ("1-certificate MBA", "3-certificate MBA") now use "MBA plan" / "Triple Industry Certified MBA plan". updatedAt was already 2026-11-27.
  - online-mba-entrepreneurship-india-2026 and online-mba-event-management-india-2026 FAQs: "standard tier" / "Premium 3-certificate tier (Harvard, PwC, PMI CAPM)" become the two plan names, with "PwC India" as CU prints it (batch20 sheet 3e). updatedAt 2026-11-25 to 2026-11-27.
  - CU coupon: the certifications row, the exclusion and the FAQ use the plan names. The FAQ says what each plan carries (Harvard; Harvard plus PwC India and PMI), per batch20 sheet 3d-3e.
- Fee figures and fee sentences are otherwise verbatim. Gates: fee 205, blog-fees 1950, em-dash 227, all unchanged.
- Left: lpu-vs-chandigarh-university-online-mba-2026 still says "₹2.38L (3-certificate list price)" in one table cell. Outside this list; batch 20 can pick it up.

## 2026-11-27 B3 batch 19: Christ BBA fee, CU plan labels and annual fee, Amrita per-specialisation tuition, Mysore MBA (stop-case)

Branch fix/b3-batch-19, on the batch 18 round 2 tip (02552a9). Source: audits/verify/batch19-facts-2026-11-27.md (fact-checker, 27 Nov), committed with this batch. It reads online.christuniversity.in, www.cuonlineedu.in/mba, www.uni-mysore.in, onlineamrita.com and the deb.ugc.ac.in register. Nothing is summed: separate registration, admission and exam fees stay separate lines. No title, seoTitle or metaDescription source field changed. Six rendered heads changed through templates; round 2 (above) lists them.

**1. Christ online BBA fee (lib/data.ts, lib/blog.ts).**
- Why: the site showed ₹175K / Rs 1,75,000. Christ's BBA fee tab prints "For Indian Students ... Total- Rs.3,00,000" (Rs 1,00,000 a year for 3 years, as printed). Sheet row 1c is a CONFLICT. Application (INR 1,500 + GST), admission (INR 5,000) and exam (INR 3,000 a year) fees are listed separately and are not added in.
- What changed:
  - lib/data.ts Christ programDetails.BBA.fees: '₹175K – ₹175K' becomes '₹3,00,000', with a source comment. getExactFee goes from none to exact 3,00,000, so the BBA hub can print Christ's own total.
  - lib/blog.ts online-bba-fees-india-2026-compared (status redirected, 8 edits): the Christ row is now Rs 3,00,000 and moves to the bottom of the cheapest-first table. The four "most expensive" lines (intro, at-a-glance callout, FAQ and SVG footnote) and the FAQ range now name Christ at Rs 3,00,000. Christ is NAAC A+, so the "graded A+, one band lower" point still holds. updatedAt 2026-11-27.
- Left:
  - Christ MCA ₹2.3L matches the portal's "Total- Rs.2,30,000" (row 1a).
  - data/fees-hub-data.json, lib/content.ts and lib/data-slim.ts carry no Christ BBA figure. data/blog-fee-allowlist.json has no Christ BBA entry; its Christ entry is MCA 230000, which is correct.
  - Uni-level feeMin 60000 / feeMax 200000 (lib/data.ts, data-slim, fees-hub "₹60K – ₹2L") is a placeholder that the BBA total now exceeds. Not changed: no source gives a uni-level range, and changing it touches the fee gates.
- Post-5-Dec item (frozen meta): the metaDescription of online-bba-fees-india-2026-compared says "Rs 39,000 to Rs 1,99,000", and the top is now Rs 3,00,000. The post is status redirected, so the meta is not served, but change it when the freeze lifts.

**2. Mysore online MBA ₹160K: STOP-CASE (b), left.**
- Why it should go: no official Mysore page states ₹1,60,000 (sheet item 3). The portal prints 62,625 / 92,625 / 2,02,940 "Fees" with no stated basis, under a revision banner.
- What happened: setting lib/data.ts programDetails.MBA.fees to 'Not published' makes check-fee-baseline fail at 205 -> 206. Per the coordinator, the baseline is not raised and the change is reverted. getExactFee is already none for this row, so no hub, profile or EMI card prints it.
- Already done on the branch: lib/blog.ts online-mba-karnataka-2026 shows "Under revision" and does not quote a Mysore fee. The sheet's lines 43219 and 43277 came from the main checkout, which is behind the branch. Sweep: 0 Mysore lines with 1,60,000, 1.6L, 160K or 6,667 in lib/blog.ts, lib/content.ts, page-content or the coupon and fees-hub data.
- Q68 asks Rishi.

**3. Amrita per-specialisation fees (4 spec JSONs).**
- 3a, derived "Total cost of programme" sums (1,87,700 / 2,31,700 / 2,35,700 / 2,55,700): already 0 on the branch. B3 batch 17 replaced them with the programme range (see Q60). The sheet read the main checkout, which still has them.
- 3b, why: Amrita publishes a Total Tuition Fee (Indian students) for HR, Operations, ESG and IFA, but those four pages printed no fee (rows 4h-4k).
- 3b, what changed: each fees.body now opens with the published figure, then says registration Rs 700 and examination Rs 2,750 per semester are listed separately and not included:
  - HR Rs 2,20,000;
  - Operations Rs 2,24,000;
  - ESG Rs 1,96,000;
  - IFA (ACCA) Rs 2,60,000.
- The source is named in text ("Amrita Online programme page, read 27 November 2026"), with no link to the university site.
- Q60 is marked ANSWERED, with a pointer to the sheet.
- Latent, found in the post-commit build:
  - The four bodies do not render. All Amrita spec JSONs carry metadata.factSweep, so components/UniSpecBody.tsx renders FeeBreakdown from lib/data.ts instead of fees.body. 0 of the 4 built pages contain "Total Tuition Fee".
  - Showing the figures needs Amrita feePlans in lib/data.ts with a specs list per plan (lib/fee-plans.ts getFeePlans picks a plan by spec). That also puts a plan table on the hub and the other spec pages, so it is left for a decision, not done here.

**4. Chandigarh University MBA plan labels and annual fee.**
- Why: CU's MBA page labels the Rs 1,75,125 / 43,781 a semester / 87,562 a year plan "MBA" and the Rs 1,90,400 / 47,600 / 95,200 plan "Triple Industry Certified MBA" (rows 2a, 2c, 2e). The site called them "with 1 certificate" and "with 3 certificates", and printed 87,563 where CU prints 87,562 (row 2d).
- What changed (18 edits):
  - lib/data.ts feeBreakdown.mba mode and perSemester labels are now "MBA plan ..." and "Triple Industry Certified MBA plan ...", and the comment says annual 87,562.
  - lib/blog.ts: chandigarh-university-online-mba-review (FAQ and 3 table cells) and is-chandigarh-university-online-fake-or-legit-2026 (FAQ, 2 paragraphs, 2 table labels, 87,563 -> 87,562). updatedAt is 2026-11-27 on both.
  - lib/mba-seo-overrides.ts CU intro (not title or description): the plan names are used and 87,563 becomes 87,562.
  - lib/coupon-pages.ts CU stackExample and the variants FAQ.
  - app/compare/[pair]/pairs.ts: 3 FAQ answers.
  - The CU business-analytics JSON budget line now reads "Rs 1,75,125 (CU's MBA plan, after the 25% Early Bird Scholarship)".
- getExactFee for CU still returns the same four amounts with the new labels.
- emiFrom stays 0. The plan card says "Starts at Just RS 7,512/-" with no per-month label in the sheet. The 7,297 the sheet cites was already zeroed in B3 batch 12.
- 87,563 count: 3 -> 0. The sheet's "about 27 places" came from the main checkout; the branch spec JSONs already carried none.
- Left, for a later batch:
  - 24 CU spec JSONs still use the site's own "Tier 1" / "Tier 2" names for the two plans (about 45 segments).
  - Several of them say Tier 2 carries "PwC" content. The sheet lists CAPM/PMI and Harvard certificates for the Triple plan and does not mention PwC, so the PwC claims need a source check before any rename.
  - data/blog-fee-allowlist.json notes still say "1 value-added certificate". They are notes, not rendered, and pin only figures.

**5. Questions.**
- Q66: Christ February 2027 intake against the July-only DEB rows (draft D2).
- Q67: CU officialUrl confirmation rule (D4).
- Q68: Mysore fee basis and the baseline stop (D5).
- Q69: Amrita "General Management" page name (D7).
- Not filed:
  - D1 and D3: decided by the coordinator and applied above.
  - D6: same as Q60, now answered.

Baselines: fee 205, blog-fees 1950, em-dash 227, all unchanged.

## 2026-11-27 B3 batch 18 round 2: Christ MBA JSON leftovers, JMI peer sentences, facts sheet, QA advisories

Branch fix/b3-batch-18, new commit on a5d0268. Trigger: audits/qa/2026-11-27-b3-batch-18-premerge.md (FAIL on F1 and F2, condition C1, six advisories). App results from that QA stand; the only app edits here are the advisories below.

**F1. Christ MBA JSON (lib/data/page-content/christ-university-online-mba.json, 5 ops).**
- Why: the facts sheet (rows 3j, 3k, 3n) found no Christ online MBA, so exam mode, intake and certificate are UNVERIFIABLE. The classes, exams and admission sections still described how the programme runs, and admission step 6 ("confirm admission by paying the first semester fee") contradicted redFlags[0] ("Do not pay any fee ...").
- What changed:
  - classes, exams and admission now carry the same "Christ has not published ... for an online MBA" line used in whoCanApply and sampleCert. Admission also repeats the do-not-pay warning.
  - abcId no longer says ABC is mandatory for a Christ MBA enrolment; it says there is no MBA enrolment to link one to yet.
  - The FAQ "Does Christ University Online MBA require an ABC ID?" (answer "Yes") is deleted, because it presumed the programme. 3 FAQs remain.
- Not rendered: MBA stays in comingSoon and the hub 307s to the profile.

**F2. JMI in peer JSONs (3 edits).**
- Why: sheet row 2e has JMI at NAAC A++ (naac.gov.in xlsx, Sl 66), and row 2h finds no specialisations in the CDOE prospectus 2026-27. The JMI JSON itself now says the prospectus lists none.
- What changed:
  - jamia-hamdard-online-mba.json comparisons: "NAAC A+" becomes "NAAC A++", and ", 4 specialisations" is removed.
  - jamia-hamdard-online-mba.json FAQ: ", 4 specialisations" is removed.
  - srm-institute-science-technology-online-mba.json comparisons: ", 4 specialisations" is removed.
- Sweep: .b8tmp/jmiseg.cjs (clause-level: a JMI mention followed by a specialisation count or a non-A++ NAAC grade) over lib/blog.ts, every page-content JSON, lib/*.ts, lib/data/*.json, components/*.tsx and data/fees-hub-data.json. It found exactly these 3 before the fix and 0 after.

**C1.** audits/verify/batch18-facts-2026-11-27.md is copied from the main checkout and committed, because part A and part B cite it.

**Advisories.**
- Coupon EMI copy (app/coupons/[slug]/page.tsx). Why: the shared paragraph said "Whether the no-cost EMI window applies to the reduced balance ..." on all 24 coupon pages, including Symbiosis, whose fee table names no no-cost plan (Q64). Now the sentence names a no-cost window only when lib/data.ts carries a sourced MBA feePlan whose rows or notes say "No-cost EMI". Elsewhere it reads "Whether an EMI plan applies ...". It still prints for 1 of 24: Manipal University Jaipur (feePlans note "No-cost EMI from ₹6,517 a month ...", source "Online Manipal MUJ MBA page, checked 2026-11-13; Rishi, confirmed 2026-11-13"). Left: the per-page emiCompatible strings and FAQs in lib/coupon-pages.ts for Amity ("24-month no-cost EMI") and NMIMS ("3, 6, 9, and 12-month no-cost EMI through education lending partners") have no source on file; they need a fee-sheet check in a later batch.
- Grammar (components/CompareClient.tsx). Why: "publish an {program} fee" read "an BBA", "an BCA", "an B.Com" and "an BSc". The article is now "an" for M-programmes (MBA, MCA, MA, M.Com, MSc) and "a" for the rest.
- Navbar payload. Why: the root layout sent the whole fee map (143 universities, 5,083 bytes) on every page, but the mega menu reads feeShort only for the 35 TRAFFIC_ORDER universities. TRAFFIC_ORDER moved unchanged to lib/nav-traffic-order.ts, a plain module, so the server layout can use it. The layout now passes pickFeeShortMap(TRAFFIC_ORDER): 31 universities (4 have no published fee), 2,654 bytes. Check (.b8tmp/navchk18.ts): all 148 menu cards across the 10 programme tabs resolve the same fee from the picked map as from the full map, 0 differences.
- QA advisory 6: the batch 18 sheet's draft Q61 (onlinesmu.com) is moot, because part B set the SMU coupon host to www.onlinemanipal.com, the lib/data.ts officialUrl host. Not filed.

**JMI hub "4 specialisations": BLOCKED (Q65).**
- The indexed hub /universities/jamia-millia-islamia-online/mba prints "4 Specialisations" in the hero badge, "offers 4 specialisations" in QuickAnswers and "Against: 4 specialisations". All three come from lib/data.ts programDetails.MBA.specs. That field also drives the spec URLs (finance, hr-management and marketing are indexed), so it is not changed here.
- Q65 asks Rishi whether the specs list and the '₹50K – ₹50K' fee field should change, citing the prospectus.

Baselines: fee 205, blog-fees 1950, em-dash 227, all unchanged.

## 2026-11-27 B3 batch 18 part B: Symbiosis EMI wording, JMI fee and specialisations, Christ MBA JSON, coupon officialUrl

Branch fix/b3-batch-18, rebased onto origin/main (a1b5368) after part A. Source: audits/verify/batch18-facts-2026-11-27.md (fact-checker, 27 Nov). It cites ssodl.edu.in, the JMI CDOE prospectus 2026-27, the deb.ugc.ac.in register, the naac.gov.in xlsx and the nirfindia.org 2025 tables. No title or meta changed, and no total was computed.

**B1. Symbiosis SSODL EMI (9 spec JSONs, 36 edits).**
- Why: the spec pages said SSODL EMI is "interest-bearing, not zero-cost" and runs through "the university's marketing partner". They also said "MUJ publishes a no-cost EMI; SSODL does not." The SSODL fee table names only an "EMI" plan paid in semester instalments and an "EMI With Scholarship" plan, with no interest rate or lender, so neither claim has a source.
- What changed:
  - fees.body and the FAQ now state only the published plans and that no interest rate or lender is stated.
  - The FAQ question is now "Does SSODL offer EMI?".
  - The chooseAlternatives line comparing SSODL with MUJ is removed.
- Profile "No-cost EMI" card: Symbiosis emiFrom is already 0 in lib/data.ts (an earlier B3 batch removed the derived 13,125). The card is gated on emiFrom > 0, so it cannot render and lib/data.ts needed no change.
- No protected or frozen title or meta quotes 13,125 or "No-cost EMI" for Symbiosis (grep of lib, app, data and scripts).

**B2. Jamia Millia Islamia.**
- Fee: the CDOE Prospectus 2026-27, s.4.3.1, gives "Programme Fee (Annually) Rs 35,000" plus Rs 1,500 one-time registration. The site's Rs 50,000 is wrong.
  - Part A already removed every page-content and blog Rs 50,000 JMI quote, and the JMI JSON's own fee lines were already the counsellor line.
  - fees.body now gives the prospectus fee, "Rs 35,000 a year programme fee plus Rs 1,500 one-time registration (JMI CDOE prospectus 2026-27)", and says JMI publishes no programme total.
  - The tldr and the fee FAQ keep the counsellor line. The hub's top fee is the counsellor line because getExactFee is 'none', and check-hub-fee-text blocks any typed figure in a rendered hub field (tldr, FAQs) while the top hides the fee. An allowlist entry would weaken that gate, so I did not add one.
- lib/data.ts JMI MBA `fees: '₹50K – ₹50K'` is left as it is.
  - The field holds a programme total.
  - A per-year figure would print as "Total Program Fee" through getExactFee and FeeBreakdown.
  - getExactFee already suppresses the placeholder, so it renders nowhere visible.
  - It still sits in the RSC payload. Publishing the per-year fee properly needs a per-year fee field or label, which is a data-model decision.
- Specialisations and EMI: the prospectus lists no specialisations and no EMI for the online MBA, so every "4 specialisations" claim and the four named tracks are gone. This removed the specialisation FAQ, the specialisation red flag, the second-year track descriptions and the honest-verdict line. The EMI section now says the prospectus describes no EMI plan.
- The about text now says the online MBA is on the UGC-DEB register in online mode from the 2026-27 July session. The register lists the JMI MBA as ODL only for 2023-24 to 2025-26, and as Online(OL) only from 2026-27 July (row 13499).
- lib/data.ts JMI emiFrom 2500 and its specs list are unchanged. They need a data decision; EMI does not render, because the fee is 'none'.

**B3. Christ MBA JSON (latent: the hub 307s and MBA stays in comingSoon).**
- Why: no Christ online MBA exists on the UGC-DEB register in any year or mode, and online.christuniversity.in lists none. The JSON described an entitled online MBA with one Business Analytics specialisation, 50% eligibility, WES and AICTE recognition, 30-40/60-70 assessment weighting, a January/July intake, an EMI and a "clearly erroneous" fee record.
- What changed (35 path edits):
  - NAAC A++ is now A+ (CGPA 3.42).
  - NIRF always names its category: Management #57 (2025) and University #63 (2025). The "categoryy" typo is fixed.
  - The UGC-DEB entitlement claims are replaced by what the register shows: other Christ online programmes, no MBA.
  - Deleted: the specialisation, eligibility, WES, AICTE, weighting, intake and EMI claims, and the erroneous-fee red flag and FAQ text. Removing these took out 5 FAQs and 1 red flag.
  - The first red flag now warns not to pay for a Christ online MBA until it appears on the register for the admission session.
- Out of scope, for batch 19: the Christ portal lists BBA at Rs 1,00,000 against lib/data.ts ₹175K, and MCA at Rs 1,09,250 against ₹2.3L. The portal does not say whether these are totals or annual figures.

**B4. Coupon officialUrl (lib/coupon-pages.ts).**
- Replaced:
  - LPU: online.lpu.in (NXDOMAIN) is now www.lpuonline.com, from lib/data.ts.
  - Symbiosis: ssodl.symbiosis.ac.in (NXDOMAIN) is now ssodl.edu.in.
  - IGNOU: the bare ignou.ac.in (connection reset) is now www.ignou.ac.in.
  - SMU: onlinesmu.com (TLS failure) is now www.onlinemanipal.com, the lib/data.ts SMU officialUrl.
  - DSU: dsu.edu.in (campus site, 522) is now dsuonline.com. The sheet listed DSU's lib/data.ts officialUrl as missing, but the record carries https://dsuonline.com.
- Kurukshetra is unchanged (kuk.ac.in, blocked by Cloudflare; Q63).
- app/coupons/[slug]/page.tsx :157: schema provider.sameAs now prefixes https:// to the bare host, so it is absolute on all 24 coupon pages.
- :606 prints officialUrl as plain text ("Check them with the university at {host}"), not a link. It was left in this batch and listed for a decision, because the house rule bars links to official university sites in visible copy.

**B5.** Q62 (Christ MBA keep or drop), Q63 (Kurukshetra URL) and Q64 (Symbiosis EMI) were appended to audits/QUESTIONS-FOR-RISHI.md. The SMU question was not needed, because onlinesmu.com is no longer referenced.

**Counts (built HTML, part A build vs this build).**

| Check | Before | After |
|---|---|---|
| SSODL MBA pages (9), "interest-bearing" | 16 | 0 |
| SSODL MBA pages, "marketing partner" | 16 | 0 |
| SSODL MBA pages, "no-cost EMI"/"zero-cost", page text and payload | 56 | 0 |
| SSODL MBA pages, published-plan line | 0 | 16 |
| Symbiosis profile, "No-cost EMI" | 0 | 0 |
| Coupon pages (24), sameAs absolute | 0 | 24 |
| JMI hub, "4 specialisations" | 14 | 8 |

- The 8 JMI "4 specialisations" left come from templates, not the JSON: the generated QuickAnswers ("It offers 4 specialisations", "Against: 4 specialisations, a narrow choice") and the AI-answer block both count lib/data.ts programDetails.MBA.specs.
- The JMI hub's 15 "₹50K" hits are lib/data.ts pd.fees in the RSC payload; none is visible.
- Both need lib/data.ts changes. Emptying the specs list could remove spec URLs, so it is listed for a decision rather than done here.

## 2026-11-27 B3 batch 18 part A: JMI fee quotes, bare fee renders in templates, 404-shell OG check

Branch fix/b3-batch-18, cut from 23da39d (batch 17 round 2). Every figure comes from getExactFee in lib/fees.ts (lib/data.ts). No new fact, no title or meta change, and no fee, gap or EMI computed. Part B waits for the fact-checker sheet (audits/verify/batch18-facts-2026-11-27.md).

**A1. Jamia Millia Islamia fee quotes.**
- Why: getExactFee gives JMI kind 'none'. The "Rs 50,000" in comparison copy matched only the lib/data.ts pd.fees placeholder "₹50K – ₹50K" (feeMin/feeMax 60000/200000 disagree with it), and nothing publishes it. Comparisons that depend on the figure ("lower fee", "minimum cost", "a fraction of the cost") have nothing behind them either.
- Page-content: 17 edits in 4 JSONs (AMU, BITS, Jamia Hamdard and SRM IST MBA).
  - Each figure clause is deleted, and each fee comparison is cut to its rank or status half, so the sentences still read.
  - The AMU FAQ also loses "AMU has lower fee". AMU's own fee was withdrawn in batch 17, so neither side of that comparison has a source.
- lib/blog.ts, career-after-12th-arts: the JMI AJK MCRC list item "Rs 70K to 1.5 lakh fees" now reads "Public university." The figure is for an on-campus course that lib/data.ts does not hold.
- Detector .b8tmp/jmi18.cjs (sentences naming JMI or Jamia Millia):
  - figure segments: 8 → 0
  - fee-comparison segments: 3 → 0
  - 6 more fee comparisons sat in the sentence after the one naming JMI, so they were removed by hand.

**A2. Template fee renders that bypassed getExactFee.**
- New lib/fee-short-map.ts. It is server-only and builds formatExactFeeShort and exactFeeBounds per university and programme, so client components get published figures as props instead of the slim, MBA-led feeMin/feeMax.
- Changed:
  - CompareClient (selector card, column card and side-by-side fee): feeMin/feeMax ranges, MBA-led on the MCA tab, became getExactFee per programme or "Not published".
  - CompareClient EMI: shown only on the MBA tab beside a published fee.
  - CompareClient "Best Value": the lowest feeMin, a placeholder floor for many universities, became the lowest getExactFee lower bound among universities with a published fee. With fewer than two such universities the card says so.
  - app/compare/[pair]: the EMI row needs a published fee (feeA/feeB).
  - UniversityPageClient "Other universities" cards: the slim "Fees: ₹X+" floor on every programme tab is now a server-built peerFees map (getExactFee for the tab's programme) or "Fee not published".
  - Navbar mega-menu cards: the slim lakh range (MBA-led on every tab) now uses the root layout's getFeeShortMap for the active programme. No published fee means no fee is shown.
  - EMI calculator "Compare University Fees" card: "₹XK - ₹YK" from slim fields became getExactFee MBA or "Not published".
  - tools/university-comparison:
    - The route's client page.tsx moved to UniversityComparisonClient.tsx behind a new server page.tsx. The route had no metadata before and still has none, so its title is unchanged.
    - "₹XK onwards" is now the programme's published fee or "Not published".
    - The max-fee filter and fee sort use the published lower bound. Universities with no fee sort last and are hidden only once the slider moves below its top value.
    - The unranked NIRF cell's em dash, which the move turned into an added line, now reads "Not ranked" (house style; check-em-dash blocks added em dashes).
  - /programs index: it used no client hooks, so it is now a server component. Cards print getFeeShortMap per programme or "Fee not published" instead of the slim pd.fees string.
  - programs/[...slug] "Top Universities" sibling cards: `pd.fees || formatFee(u.feeMin)` (raw placeholder strings) became getExactFee or "Fee not published".
  - ProgramPageClient EMI column: shows a figure only beside a published fee.
- Left, with reasons:
  - Sort and filter logic only, nothing rendered: CompareClient fee sorting (now bounds), ProgramPageClient's fee sort, and app/programs/[...slug] feeMin/feeMax at the top of the page, which are computed but no longer rendered.
  - app/programs/[...slug] "Min Fee" tile: it already formats exactFeeBounds from getExactFee.
  - app/fees: the title and H1 count rows with a raw feeMin, but the title is frozen and the cells already use getExactFee.
  - UniversitiesListClient and university-comparison "Max Fee" labels: they show the user's slider value, not a university fee.
  - Salary figures in app/tools and the salary calculator: not fees.
  - FeeBreakdown, UniversityCard and UniversityPageClient EMI lines: already gated on a published fee.
  - EMIPlans "lending partners" sentence and UniversityPageClient "No-cost EMI, 12 to 24 months" line: these are EMI wording claims, not fee figures. They wait for the part B EMI wording check.
  - app/universities/[id]/[program]/layout.tsx `pd?.fees || feeMin–feeMax` in the description: the [program] page sets its own metadata, so this reaches only 404 shells, and changing it would change a meta description.

**A3. The three noindex 404 shells (andhra/mca, integral/mca, vignan/bba).**
- Their og:description fee clause comes from app/universities/[id]/layout.tsx, which has used formatExactFeeShort(getExactFee(u, mainProg)) since batch 16. The figures are ₹62,200, ₹1,10,000 and ₹90,000, which equal getExactFee for the MBA, each university's first programme.
- The remaining problem is the programme, not the helper. The layout receives only { id }, so it cannot know mca or bba without reading headers, which would make every /universities/[id]/* route dynamic.
- Listed and left. A fix needs either that change or a metaDescription edit, and the brief allows neither.

**Counts (built HTML, base 23da39d build compared with this branch).**

| Render site | Base | After |
|---|---|---|
| Profile "Other universities" cards, "Fees: ₹X+" | 511 on 131 pages | 0 |
| Profile cards, "Fee not published" | 0 | 331 |
| tools/university-comparison, "onwards" | 50 | 0 (18 "Not published", the rest exact) |
| /programs cards, empty fee cell | 27 | 0 (12 exact, 30 "Fee not published") |
| EMI calculator card, "₹XK - ₹YK" | 4 | 0 (4 exact) |

- The 404 shells are unchanged.

## 2026-11-27 B3 batch 17 round 2: unsourced FeeBreakdown lines, peer quotes in headers, Amity premium tier

Branch fix/b3-batch-17, on top of 6e30448. Pre-merge QA (audits/qa/2026-11-27-b3-batch-17-premerge.md) failed batch 17 on three findings. This round fixes them and takes the content-only advisories that lib/data.ts can source.

**F1. Six universities added to NO_UNSOURCED_FEE_COMPONENTS (components/FeeBreakdown.tsx).** The ones added are Amrita, ARKA JAIN, Chandigarh, Chitkara, Kurukshetra and LPU.
- Why: batch 17 swept their spec fees.body to the factSweep line. That switched 49 spec pages to FeeBreakdown, and its generic branch prints "Payment is accepted semester-wise or in full. EMI available through lending partners." plus a "Study Material: Included (digital)" row. No verify sheet sources either claim for these six, and 15 of their pages already showed the lines at base.
- Result: the block now says "Confirm the payment schedule with our counsellor before you pay." and drops the Study Material row.
- Check: on the fresh build, 0 of 135 built pages for the six universities carry any of the three strings. 109 pages show a Total Program Fee row, and every row is the getExactFee figure: Amrita ₹1,76,000 to ₹2,60,000, ARKA ₹1,08,500, Chitkara ₹2,00,000, Kurukshetra ₹1,02,000, CU's four labelled options, and LPU's labelled list and net.

**F2. Fee figures inside "vs X (Rs ...):" comparison headers.**
- Why: the batch 17 peer detector and fixer split each comparison chunk after its bold header, so a header figure was never scanned. QA counted 51 header quotes (26 Amity, 17 CU, 5 MUJ, 2 Bharati Vidyapeeth, 1 UPES) quoted one end of a range or an unlabelled list price.
- Fix: the round 2 detector and fixer scan the header as a segment of its own and apply the batch 17 canon from getExactFee:
  - Amity: Rs 2,07,000 to Rs 2,25,000.
  - CU: Rs 1,75,125 to Rs 2,38,000 by certificate option and Early Bird discount.
  - MUJ: Rs 1,84,000 list, Rs 1,56,400 after 15% discount.
  - Bharati Vidyapeeth: Rs 1,78,000 total, Rs 1,68,000 paid in full upfront.
  - UPES: Rs 1,75,000 to Rs 2,20,000.
- A "~" before a figure is dropped.
- Exception: on Chitkara international-finance-accounting, the header named two labelled fees and read as a run-on, so it now says "(CU, MUJ)". Deleting a figure is allowed, and the body already gives both fees.

**F3. Amity's premium feePlans track on healthcare and hospital pages.**
- Why: lib/data.ts gives Amity healthcare-management, hospital-healthcare-management and international-finance-acca their own track, ₹3,02,680 one-time to ₹3,29,000 semester-wise. Peer quotes of Amity's hospital and healthcare MBA used the standard track, Rs 2,07,000 to Rs 2,25,000.
- Fix: 9 quotes now carry the premium figures with their mode labels, read from getFeePlans at run time. They are on:
  - galgotias healthcare-management (header and body)
  - LPU healthcare-management (2)
  - MAHE healthcare-management
  - SMU healthcare
  - Symbiosis hospital-and-health-care-management (2)
  - CU hospital-management
- Left on the standard track, because their premium context matched by mistake:
  - "Hospitality" pages (the tier regex now excludes "hospitality").
  - JAIN ACCA's quote of Amity Finance, a standard-track specialisation.
- Symbiosis: three sentences claimed Amity was cheaper. Symbiosis is Rs 3,15,000 to Rs 3,70,000 and the Amity premium track is Rs 3,02,680 to Rs 3,29,000, so the ranges overlap and no cost claim holds. The removed phrases are "If fee is the primary concern," "at a significantly lower cost", "at a lower fee" and "at lower cost". No gap was derived.
- JAIN international-finance-acca: the header said Amity Finance had "(no ACCA pathway)". Amity lists an ACCA specialisation in its premium track, so the parenthesis is gone (QA advisory 6).

**Advisories taken (content only, sourced from lib/data.ts).**
1. "Fixed fee" became "fee" for SRM IST, which publishes a range, Rs 1,50,000 to Rs 1,89,000.
   - Pages: Christ, JMI and VIT.
   - SRM's own "Rs 1.89L fixed fee" now gives the full range.
2. NIU: "a stronger credential at modest additional cost" now reads "at a higher fee". UPES is Rs 1,75,000 to Rs 2,20,000 and NIU is Rs 1,18,000, so the gap is not modest.
3. SMU finance and ops/SCM: CU "Tier 2" was quoted at the full CU range. It is now Rs 1,90,400 to Rs 2,38,000 with 3 certificates, the two 3-certificate modes in feeBreakdown.

**Skipped:** advisory 3 (BITS and UU "directly") and advisory 5 (CU "under Rs 1.2 lakh", which QA said to leave).

**Counts.** These are source page-content figures from the round 2 peer detector, which scans headers and bodies.

| Detector result | Base 78b2b7b | After |
|---|---|---|
| Body PARTIAL | 166 | 0 |
| Body UNLABELLED | 108 | 0 |
| Body TIER | 8 | 0 |
| Header PARTIAL | 26 | 0 |
| Header UNLABELLED | 24 | 0 |
| Header TIER | 1 | 0 |

- On the built HTML, PARTIAL, UNLABELLED and TIER are all 0.
- The remaining 3 peer DIFF rows are alias misattributions that predate this batch: BITS's own Rs 3,12,400, CU's own Rs 1,75,125, and DY Patil Navi Mumbai's title.
- Own-page flags stay at 18 and EMI sentences at 160.

## 2026-11-27 · B3 batch 17: own-page fee drift, unsourced zero-cost EMI, partial peer quotes (branch fix/b3-batch-17)

- **Source:** the B3 batch 17 brief. Every fee written comes from getExactFee in lib/fees.ts (lib/data.ts feePlans,
  feeBreakdown, programFees), a lib/data.ts comment or an audits/verify sheet. No fee, gap, per-semester split or EMI
  was computed. No title, seoTitle or metaDescription changed. No blog post changed. Detectors: .b8tmp/own17.ts (own
  figures), .b8tmp/emi17.cjs (zero/no-cost EMI sentences), .b8tmp/peer17p.ts (partial peer quotes), each run on the
  78b2b7b source and on the a764bab build (same page-content, data and templates as 78b2b7b) before any edit, and
  .b8tmp/rendered17.cjs, which counts how many flagged sentences actually render in a build.
- **1. Own-university fee figures in spec and hub page-content JSON:**
  - Why: pages quoted their own university at figures lib/data.ts does not hold: JAIN at "Rs 1.75L-1.96L" on every
    elective although feePlans prices Finance, Marketing, HRM and General Management at Rs 1,60,000; Amrita at
    per-specialisation fees, registration and exam fees and "annual fee with 5% discount" figures that data has no
    row for; MAHE, Chitkara, Kurukshetra, LPU and CU per-semester or per-year splits derived from the total; UU
    "under Rs 1 lakh", true only after scholarship; LPU "under/below Rs 1.5 lakh", false for semester-wise (Rs 1,61,600)
    and list (Rs 2,00,000); DPU "brings this to Rs 1,79,400", which is arithmetic; IGNOU Rs 45,000-60,000 and
    Rs 68,000-70,000 against a published Rs 66,000; and 11 universities with no publishable fee (AMU, JMI, Jamia
    Hamdard, Shiv Nadar, Madras, Anna, MGU, DAVV, ADB, Christ, SRM Sikkim) quoting ranges from third-party sites.
  - Detector: 2,655 own figures at base, 602 flagged (365 of them in sections.fees.body across 117 files). The brief's
    ~1,128 came from the first detector version, which counted salary sentences and figures that match a feePlans
    row or extra as drift. By university at base: JAIN 215, Amrita 103, CU 46, MAHE 40, LPU 30, Chitkara 14,
    Kurukshetra 14, IGNOU 13, DPU 12, UU 10, ARKA 8, Jamia Hamdard 8, Shiv Nadar 8, SMU 8, AMU 7, JMI 7, SRM Sikkim 7,
    Andhra 6, Anna 6, DAVV 6, Christ 5, MGU 5, ADB 4, Madras 4, Galgotias 3, SASTRA 3, BV 2, MUJ 2, Symbiosis 2, NIU 1,
    Shoolini 1, SRM IST 1, VIT 1.
  - sections.fees.body (117 files): replaced with the standard factSweep line ("EdifyEdu rechecks fees with
    {u.name} every quarter...") and metadata.factSweep = 2026-11-27, the batch 3.1 / batch 7 convention. 53 of these
    bodies rendered on spec pages (CU 22, LPU 12, Chitkara 7, Amrita 6, Kurukshetra 4, ARKA 2); those pages now render
    FeeBreakdown from lib/data.ts instead. The other 64 bodies were unrendered (feePlans track or hub).
  - Other sections, sentence rules (.b8tmp/fix17b.cjs):
    - JAIN: each elective now carries its feePlans row (Rs 1,60,000, Rs 1,75,000, Rs 1,96,000 or Rs 2,98,000) in tldr,
      hero, chooseIf, comparisons and the pricing FAQ, which now gives registration Rs 2,500 one-time and examination
      Rs 3,000 a year (the old "Rs 6,000 examination fees" was 3,000 x 2). Six electives match two rows or none (the
      three dual analytics tracks and the three withdrawn AI tracks); they print the programme range "Rs 1,60,000 to
      Rs 2,98,000 by elective" and are Q61.
    - Amrita: no per-specialisation data, so every spec-level figure is now the programme range "Rs 1,76,000 to
      Rs 2,60,000 by specialisation"; derived totals, registration, exam, semester and annual-discount figures are
      deleted; "under Rs 2 lakh" and four "budget is under Rs 2,00,000" items are deleted (the range starts below
      2 lakh). Per-specialisation fees are Q60.
    - No publishable fee: the figure is deleted, and a fee FAQ answer now says EdifyEdu holds no verified fee and
      points to the counsellor.
    - Andhra, SASTRA, IGNOU, NIU (DPU-COL Rs 1,89,400), BV (labelled total), UU (labelled before/after scholarship),
      LPU, MUJ and IGNOU comparison tables: set to the getExactFee figure with its label.
  - After: 1,835 own figures, 18 flagged, all reviewed and left: 6 true thresholds (Galgotias Rs 80,200 under
    Rs 90,000 / Rs 1L / Rs 1.5L, ARKA Rs 1,08,500 under Rs 1.1L, Kurukshetra Rs 1,02,000 under Rs 1.2L, BV between
    Rs 1L and Rs 2L), 1 budget statement (Amrita "budget above Rs 2.5 lakh"), 9 peer cells in the IGNOU, LPU and MUJ
    comparison tables that the detector attributes to the page's own university, and 2 peer quotes (NIU's DPU-COL
    figure, Shoolini's SMU figure). In the build, 294 of the 602 base sentences rendered (a764bab build); in the fresh build 6 of the 18 render, all in the
    reviewed list.
- **2. Zero-cost / no-cost EMI claims:**
  - Why: pages promised zero-cost EMI for universities with no source in the repo. There is no LPU verify sheet and the
    LPU record carries no EMI comment (emiFrom 0), so "24-month zero-cost EMI" and every other LPU claim had nothing
    behind it.
  - Kept, each with a repo source: Amity (verify sheet, "24-month no-cost EMI"; MCA, commit 87ecb86), MUJ (feePlans
    note, no-cost EMI from Rs 6,517, 6/12/18 months), UU (comment, "No-Cost EMI: Starting at INR 3,733"), Alliance
    (verify sheet), Adichunchanagiri (comment), DPU (feePlans note, "No Cost EMI", no figure), BITS (comment,
    interest-free option), Sharda and Jaypee (verify sheets). This is the batch 12 kept list plus the three no-figure
    sources batch 12 did not need.
  - Deleted or reworded: Amrita, ARKA, ADB, BV, BIT Mesra, CU, Dr MGR, Galgotias (LPU claims), JAIN (LPU claims and
    the hub's "0% interest claim"), Jamia Hamdard, Kurukshetra, LPU, MAHE, NMIMS, Shiv Nadar, SMU, UPES and the
    Symbiosis pages' "MUJ and NMIMS offer zero-cost EMI" (now MUJ only). FAQs whose question was the claim are
    removed whole (CU 22, LPU 12, Kurukshetra 4, SMU 6, ARKA 2). MUJ's "24-month ... Rs 7,667" is now the feePlans
    note (Rs 6,517, 6/12/18 months).
  - Counts (sentences): 519 in 200 files at base -> 160 in 76 files. The 160 are the kept universities, Vignan's and
    SSODL's "no no-cost terms published" sentences, and four Chitkara lines asking the reader to confirm whether the
    EMI is zero-cost. Rendered: 240 in the a764bab build, 63 in the fresh build, all from kept universities.
- **3. Partial and unlabelled peer quotes:**
  - Why: a peer quoted at one end of its range ("Amity at Rs 2,25,000", "NMIMS at Rs 1,96,000") or at its list price
    with no label ("MUJ ~Rs 1,84,000", CU "Rs 1,75,125 (Tier 1)", LPU "approximately Rs 2,00,000") reads as the fee.
    Chitkara's MUJ quotes were in this class.
  - What: .b8tmp/fix17p.ts rewrote each to the full getExactFee form: Amity Rs 2,07,000 to Rs 2,25,000; NMIMS
    Rs 1,96,000 to Rs 2,20,000; UPES Rs 1,75,000 to Rs 2,20,000; SRM IST Rs 1,50,000 to Rs 1,89,000; Symbiosis
    Rs 3,15,000 to Rs 3,70,000; Amrita Rs 1,76,000 to Rs 2,60,000; CU Rs 1,75,125 to Rs 2,38,000 by certificate option
    and Early Bird discount; MUJ Rs 1,84,000 list, Rs 1,56,400 after 15% discount; LPU Rs 2,00,000 list, Rs 1,46,240 to
    Rs 1,61,600 by payment plan; BV Rs 1,78,000 total, Rs 1,68,000 paid in full upfront. A quote already labelled
    ("Rs 3,15,000 with work-experience scholarship") is left.
  - Two comparatives stopped being true once CU carries its full range and were reworded: Chitkara marketing "above CU"
    (now "inside CU's range") and DPU business analytics "stronger option on NIRF rank and fee" (now "on NIRF rank").
    Three MAHE pages called Amity NAAC A++; lib/data.ts has A+.
  - Counts: 282 at base (Amity 142, CU 76, MUJ 22, NMIMS 13, Symbiosis 8, UPES 6, LPU 6, BV 4, SRM IST 3, Amrita 2)
    -> 0. In rendered page text: 203 in the a764bab build (Amity 108, CU 55, MUJ 20, NMIMS 7, Symbiosis 4,
    UPES 3, LPU 3, BV 3) -> 0 in the fresh build.
- **4. MBA fee in OG on the three noindex 404 shells (andhra/mca, integral/mca, vignan/bba): not done, listed.**
  - Why not: generateMetadata in app/universities/[id]/layout.tsx receives only { id }. The child segment (mca, bba)
    is not available to it without reading request headers, which would make every /universities/[id]/* route
    dynamic. The page's own generateMetadata calls notFound() first, so it cannot supply metadata either. Not a small,
    safe change. The layout description reaches only these shells, because the profile and every child route set their
    own description, openGraph and twitter. Dropping the fee clause from the layout is the simple fix, but it changes
    metaDescription text, so it waits for a decision.
- **Gates:** round trip 431 files OK; verify-fees, check-em-dash and its baseline (228), check-fee-baseline (205),
  check-first-hand, check-blog-fees (1950), placeholder ranges, check-protected-pages, quick-facts, cloned block,
  tagline, NAAC consistency, schema claims and string truncation all pass unchanged. No baseline moved.

## 2026-11-27 · B3 batch 16: university-layout OG/Twitter fee clause, peer fee quotes in spec JSON, Karnataka H2, UPES unrendered JSON (branch fix/b3-batch-16)

- **Source:** the B3 batch 16 brief. Every figure written comes from getExactFee in lib/fees.ts (lib/data.ts). No fee,
  gap or EMI was computed. No title, seoTitle or metaDescription of a live (200) page changed.
- **1. OG/Twitter descriptions (app/universities/[id]/layout.tsx and six child routes):**
  - Why: the layout built "total fees (₹X–₹Y)" from the university-wide feeMin/feeMax, which is MBA-led (often the
    60000/200000 placeholder, or a degenerate "₹1.7L–₹1.7L"). BBA, BCA and MCA hubs set no twitter block and the BBA/BCA
    spec pages set no openGraph either, so they inherited that MBA figure: in the base build 772 pages in 88 universities
    carried it in og:description or twitter:description (bba/spec 247, bca/spec 136, mca/spec 209, bba 71, bca 51,
    mca 56, mba 2).
  - What: the layout fee clause now uses formatExactFeeShort(getExactFee(u, mainProg)); no publishable fee drops the
    clause, and min = max prints one figure. bba, bca, mca hubs and mca/[spec] now set twitter from their own title and
    description; bba/[spec] and bca/[spec] set openGraph and twitter from their own. Their meta title and description
    strings are unchanged.
  - Build: og/twitter with "total fees (" 772 -> 3. Changed fields: og 413, twitter 820, all now equal to the page's own
    description. The 15 meta descriptions that changed are prerendered 404 shells (noindex) that render the layout
    metadata; the 3 left (andhra/mca ₹62,200, integral/mca ₹1,10,000, vignan/bba ₹90,000) are among them and now
    show the getExactFee MBA figure instead of a placeholder range. Full before/after list: .b8tmp/meta16-changes.tsv
    on the batch branch worktree.
- **2. Mysore and the Karnataka post:**
  - The MBA pd.fees "₹160K – ₹160K" was NOT cleared. Setting it to the record's "Not published" convention moves
    check-fee-baseline from 205 to 206 (rule 4c counts it as a new suppression), and the brief says to stop that part
    rather than raise a ratchet. lib/data.ts is unchanged; the string still reaches the RSC payload, never visible copy.
  - online-mba-karnataka-2026: H2 "Mid-Range Tier: DSU, Christ, Alliance, and University of Mysore" became "DSU,
    Christ, Alliance, and University of Mysore", so Mysore is no longer placed in a fee tier. updatedAt 2026-11-27.
- **3. Peer fee quotes in lib/data/page-content/*.json (112 files, 173 strings):**
  - Why: spec pages quoted other universities at figures lib/data.ts does not hold: JAIN "~Rs 1,75,000" (exact
    1,60,000 to 2,98,000), NMIMS "Rs 2.5L+" and "2,50,000-3,00,000" (1,96,000 to 2,20,000), LPU "around Rs 1,20,000"
    and an unlabelled 1,61,600 (list 2,00,000, 1,46,240 to 1,61,600 by payment plan), MUJ and Uttaranchal discounted
    nets with no label, Amrita per-specialisation 2,20,000 / 2,24,000 / 2,44,000 (1,76,000 to 2,60,000), Symbiosis
    "1.5L-2L" and 2,05,000 (3,15,000 to 3,70,000), SMU 1,50,000 (1,20,000) and others.
  - What: each quote now reads the getExactFee figure, with its label where getExactFee labels it. Figures for
    universities where getExactFee returns none (Madras, SRM Sikkim, Christ MBA) were deleted. Comparatives that only
    held with the wrong figure were cut ("LPU ... at a lower fee", "Symbiosis ... at lower cost", "MAHE ... is more
    expensive", "Fee is higher than DSU", "NMIMS charges more", "IGNOU ... below Rs.60,000", DSU "significantly
    cheaper than").
  - Detector (.b8tmp/peer16.ts, attributes each figure to the university named before it in the sentence): peer quotes
    differing from getExactFee, source 194 -> 7, rendered spec pages see counts in the report. By university (base):
    LPU 49, Uttaranchal 34, MUJ 30, JAIN 22, Amrita 15, Amity 10, NMIMS 7, Christ 8, Symbiosis 4, Madras 3,
    Shoolini 3, Andhra 2, SRM Sikkim 2, DPU 1, IGNOU 1, SMU 1, plus 2 attribution misses. The 7 left are not peer
    quotes: 5 on Christ's own MBA JSON (Christ has no MBA in lib/data.ts), BITS's own 3,12,400 read as MAHE's, and
    SRM Sikkim's own "Rs 1,10,000 indicative fee" read as SRM IST's.
- **4. UPES unrendered spec JSON** (financial-management, human-resource-management, logistics-supply-chain-management,
  marketing-management, operations-management; their specSlugs match no built page): the "EMI option across up to 36
  months" chooseIf line went; no Year 1/Year 2 split was left after batch 15. "36 months", Year 1/2 and NBFC: 1 -> 0.
- **Gates:** check-fee-baseline 205 unchanged, verify-fees, check-data-slim-drift, check-placeholder-fee-ranges,
  check-blog-fees 1950 unchanged, check-protected-pages OK, tag balance unchanged, JSON round-trip 431 ok.
- **Open:** Christ's own MBA JSON still prints "Rs 60,000 to Rs 2,00,000" (own page, Christ lists no MBA); the
  Mysore pd.fees string waits for a labelled portal fee or a decision on the baseline.
- **Round 2 (QA FAIL on F1, F2, F3, audits/qa/2026-11-27-b3-batch-16-premerge.md):**
  - F1, why: peer16 attributed a figure to the university named earlier in the same sentence, so a bare "Fee is ..."
    under a "**vs X:**" header fell back to the page's own university and passed. The detector now attributes such
    sentences to the header (or, when the header names no alias, as in "Manipal Online MBA", to the first university
    the block names), knows SSODL and ADB, and reads "Rs 2.5-3 lakh" as a lakh range. Fixed detector, peer quotes
    differing from getExactFee (Christ's unbuilt own MBA JSON excluded): ab8f561 160, c9924b2 12, now 3. The 3 left
    are own figures read as a peer's (BITS 3,12,400, CU 1,75,125, SRM Sikkim 1,10,000). Fixed: LPU in Amity IT, CU
    marketing, Shoolini digital-marketing and IT management; MUJ in CU marketing and SMU finance; NMIMS in CU finance,
    CU banking and BITS finance (a 1,96,000 endpoint shown as the whole fee); MAHE "around Rs 2.5-3 lakh" in Amity IT.
  - F2, why: round 1 changed peer figures but left comparatives that were only true for the old figures, and some were
    already false. New detector (.b8tmp/cmp16.ts plus cmprel16.ts) lists every price-comparative sentence that names
    a peer and classes the getExactFee full ranges as strictly ordered, overlapping, or one side unpublished.
    Overlapping or unpublished: ab8f561 107, c9924b2 104, now 11, and the 11 are not price claims (NIRF rank, NAAC
    grade, "Lucknow" as a place, CU's "premium tier" name). Strictly ordered rows were read for direction: 4 more were
    false or derived ratios and went ("nearly half the BITS Pilani WILP fee", "less than one-fifth of SSODL's fee",
    "about one-quarter the BITS Pilani WILP fee", MUJ listed as premium above Chitkara). The comparative was deleted,
    never recomputed; 10 CU "budget under Rs 1.2 lakh, LPU at lower fee" alternatives were removed (LPU's lowest
    published fee is 1,46,240). 62 JSON files, 108 edits.
  - F3, why: in Next 14 a page's own openGraph or twitter object replaces the layout's, images included, so round 1
    dropped og:image and twitter:image on bba/[spec] and bca/[spec]. All six child routes now carry
    https://edifyedu.in/og.png in both objects, as the layout does; og:url stays unset rather than point at the
    university page. The bba, bca and mca hubs and mca/[spec] had no og:image at base either and now have it.

## 2026-11-27 · B3 batch 15: Yenepoya MBA fee from the portal, Mysore 1,60,000 removed, derived fee comparisons in spec JSON, UPES spec fee range, Q59 rewritten as a mode question (branch fix/b3-batch-15)

- **Source:** the B3 batch 15 brief and audits/verify/fees-mku-mumbai-mysore-yenepoya-amitymca-2026-11-27.md (portal
  pages read 27 Nov, each with URL and date). No fee, EMI, gap or saving was computed or added. No title, seoTitle or
  metaDescription changed.
- **1. Yenepoya MBA fee (lib/data.ts, lib/data-slim.ts, data/fees-hub-data.json, lib/blog.ts):**
  - Why: the site said Rs 1,20,000. The verify sheet shows every Yenepoya MBA page states "Total Fee Plan ₹ 50,000"
    (Rs 25,000 a year), from onlineyenepoya.com/programs/online-mba-finance and /online-mba-marketing. The 1,20,000 sits
    in the portal's JS bundle for a different programme, so the site figure had no MBA source.
  - What: MBA pd.fees '₹50,000', programFees.mba 50000, officialUrl https://onlineyenepoya.com, feeVerifiedOn
    2026-11-27, and a source comment. feeMin/feeMax were the 60000/200000 MBA placeholder; they now carry 50000 as on
    the Sharda record, mirrored in data-slim and fees-hub-data (feeStr ₹50K). Registration Rs 1,500 and exam Rs 3,000 a
    year are noted in the comment, not added into the total. The International Finance (ACCA) variant is not carried,
    since no field exists for it.
  - getExactFee(Yenepoya, MBA): before {kind: none} (getDisplayFee printed ₹1,20,000 by rule 1); after
    {kind: exact, min 50000, max 50000}. Rule 4d does not touch it; check-placeholder-fee-ranges OK.
  - Blog: online-mba-karnataka-2026 table cell and "Yenepoya total fee" line now say ₹50,000. The other Yenepoya
    figures in lib/blog.ts (BCA ₹1.05L-₹1.20L) are a different programme and were left.
- **2. University of Mysore MBA Rs 1,60,000:**
  - Why: no portal page shows it. On 27 Nov the portal printed INR 62,625 / 92,625 / 2,02,940 with no label, under a
    "fee revision is currently in process" banner.
  - What: in online-mba-karnataka-2026 the table cell reads "Under revision" and the prose says the portal shows the
    fee as under revision, so no figure is quoted. "At a fair price", "uncommon in this price range" and the FAQ's
    "at lower fees" / "budget is the primary constraint, pick ... University of Mysore" went with it, since they
    rested on the 1,60,000. No new figure was added.
  - lib/data.ts: the pd.fees field stays (getExactFee already returns none, and the hubs print "On request"); a comment
    records the 27 Nov portal state.
- **3. Derived fee comparisons in lib/data/page-content/*.json (60 files, 91 strings):**
  - Why: spec pages stated arithmetic between universities that no source publishes: "MAHE at ₹X costs ₹Y more",
    "Galgotias roughly half the price", "2.7x the cost", "30% lower", "saves ₹43,800", "Fee difference is Rs N", and
    an intra-CU "(Rs 58,375 savings)" parenthetical in 22 Chandigarh files. Several were computed from fees that have
    since changed.
  - What: each sentence that only stated the gap was deleted; clauses were cut so the sentence still reads (for
    example "is ₹N cheaper with" became "has"). No new figure. Quoted fees stay as written where no arithmetic is
    applied to them.
  - NMIMS was quoted as "Rs 1,60,000-1,95,000" in 12 peer spec files; getExactFee(NMIMS, MBA) is exact 1,96,000 to
    2,20,000, so the quote now reads "Rs 1,96,000 to Rs 2,20,000".
  - Same post as item 2: "JAIN is roughly ₹1 lakh cheaper than MAHE" in online-mba-karnataka-2026 became "JAIN holds
    the same NAAC A++ grade as MAHE".
- **4. UPES spec pages (11 upes-online-mba-*.json):**
  - Why: each printed one total with a Year 1 / Year 2 split (1,75,000, 1,95,000 or 2,20,000) and a per-specialisation
    fee tier. lib/data.ts holds only the range getExactFee returns, 1,75,000 to 2,20,000, with no split and no
    per-specialisation fee. The "3 to 36 months" tenure and "UPES NBFC lending tie-ups" lines have no source.
  - What: tldr, fees body and fee FAQ now give "Rs 1,75,000 to Rs 2,20,000"; the year-wise block, tenure line and NBFC
    line are gone (a neutral "contact our counsellor for current EMI options" line remains). Tier claims ("priced at
    Rs 1,95,000, slightly above the standard tier", "Both are at the Rs 2,20,000 tier", "at a fraction of the cost",
    "Rs 5,00,000-15,00,000" for executive programmes) were removed or neutralised. The Logistics FAQ "Why is ... priced
    higher" now asks what it costs and answers with the range.
- **5. audits/QUESTIONS-FOR-RISHI.md Q59:** rewritten. MKU's MBA is ODL only on the DEB register and Mumbai has no MBA
  in any DEB mode (MMS by distance), so the fee question is moot and the question is mode: noindex via
  MODE_UNVERIFIED_UNIS (university-wide), drop MBA with redirects, or something else. Neither university was changed.
- **Counts** (source: git archive of 28cbba1 vs working tree; build: batch 14 build vs fresh build):
  - derived-comparison detector (.b8tmp/cmp15.mjs) on page-content JSON 229 -> 2 (both false positives: "lower end of
    the fee range", "lower cost").
  - UPES Year 1/Year 2, tenure, NBFC, 1,95,000 and tier phrases in spec JSON 103 -> 0; range present 0 -> 62.
  - NMIMS "1,60,000-1,95,000" in page-content 12 -> 0.
  - Mysore 1,60,000 near "Mysore" in lib/blog.ts 2 -> 0; Yenepoya MBA 1,20,000 in lib/blog.ts 2 -> 0.
- **Gates:** verify-fees, check-data-slim-drift, check-official-urls (29 portals, 28 verified), check-fee-baseline
  (205, unchanged), check-placeholder-fee-ranges and check-blog-fees (1950, unchanged) pass. Tag balance unchanged.
  online-mba-karnataka-2026 updatedAt is 2026-11-27.
- **Open:** the Karnataka post H2 still reads "Mid-Range Tier: DSU, Christ, Alliance, and University of Mysore"; JAIN
  "~Rs 1,75,000" and LPU "approximately ₹1,60,000" peer quotes in some spec JSON differ from lib/data.ts and were not in
  this brief.

- **Round 2 (QA, audits/qa/2026-11-27-b3-batch-15-premerge.md):**
  - F1: online-mba-karnataka-2026 now shows Yenepoya at Rs 50,000 (NAAC A+) but the copy still called KSOU "the most
    credible budget online MBA in Karnataka" with "A+ at this price point is rare nationally" and "best NAAC-to-fee ratio
    on a budget, KSOU", and the under-Rs 1L tier line left Yenepoya out. Superlatives deleted (Alva`s is also A+ from
    Rs 30K, so they were shaky before); Yenepoya added to the under-Rs 1L line. Fee sentences kept verbatim.
  - F2: with a fee now published, FeeBreakdown printed its generic "semester-wise or in full", "EMI available through
    lending partners" and "Study Material Included (digital)" lines on 4 Yenepoya pages; the portal states none of
    them. Yenepoya added to NO_UNSOURCED_FEE_COMPONENTS, the Vignan precedent.
  - F3: jain-university-online-mba-ai-for-finance.json still quoted NMIMS "at Rs 1.6L-1.95L" in lakh notation, missed by
    the rupee-format sweep. Now Rs 1.96L-2.20L (getExactFee 1,96,000-2,20,000).
  - Noted, not changed: titles and OG text on Yenepoya pages and /fees now carry the verified Rs 50,000 through the
    existing fee templates (no protected or frozen page). Yenepoya BBA/BCA/MCA OG descriptions show the MBA range
    "Rs 50K-Rs 50K" from app/universities/[id]/layout.tsx:202, a template issue shared by 17 universities at base.

## 2026-11-27 · B3 batch 14: derived EMIs in spec page-content JSON, Amity MCA FAQ fee, a stale MUJ gap, UPES fee range, placement package ranges (branch fix/b3-batch-14)

- **Source:** the B3 batch 14 brief. Facts come only from lib/data.ts (getExactFee, getDisplayFee), audits/verify
  sheets and this log. No fee, EMI, salary or gap was computed or added. No title, seoTitle or metaDescription changed.
- **1. Monthly EMI figures in lib/data/page-content/*.json (77 files, 182 strings):**
  - Why: batch 12 cleared derived emiFrom values in lib/data.ts and batch 13 cleared the blog, but the spec-page JSON
    still printed the same derivations: LPU 6,733 (1,61,600 / 24), MAHE 12,167 (2,92,000 / 24), UPES 7,292 / 8,125 /
    9,167 (fee / 24), Jindal 6,319, SRM Sikkim 4,584 (1,10,000 / 24), the 2,500 and 4,000 template defaults, plus
    Amrita 9,792, Dr MGR 5,700, Chitkara 6,000 and SMU 5,000, none of which has a repo source.
  - Kept, because each has a source: JAIN 6,917; Amity 8,906 / 13,023 / 9,375; MUJ 6,517 / 7,667; UU 3,733;
    Alliance 8,700; Jaypee 5,850; Adichunchanagiri 4,417; Vignan "EMI starting ₹2,900" (verify sheet).
  - Method: a script parsed each JSON, edited strings and wrote them back with JSON.stringify(o, null, 2) (all 431
    files round-trip byte-exact, checked before and after). EMI-only list lines and sentences were deleted; "EMI
    options for X start from Rs N" became "EMI options for X may be available"; "You want ... EMI at Rs N per month"
    became "You want an EMI option"; elsewhere only the figure clause was cut. The LPU hub's "among the lowest monthly
    EMI rates for an online MBA in the NAAC A++ tier" went with the 6,733 it rested on.
  - Result: unkept monthly EMI figures in the JSON 182 to 0 (77 files to 0); "lowest monthly EMI" 1 to 0. Base build:
    58 such figures on 36 university pages. check-page-content-json and check-page-content-facts pass.
- **2. amity-online-mca-fees-review FAQ:** "Rs.42,500 per semester, Rs.1,70,000 total" became "Rs 1,99,000 total for
  4 semesters". Why: getExactFee(Amity, MCA) is exact ₹1,99,000 (programFees.mca); the FAQ was the only place in the
  post still on the old fee. The frozen metaDescription and body say "Rs 49,800 per semester", which lib/data.ts does
  not hold; left for a fact-checker, since the meta cannot change.
- **3. amity-vs-manipal-online-mba-2026:** deleted "Budget matters. ₹54,000 saved (one-time) adds up". Why: the gap
  came from MUJ's old ₹1,53,000 fee. No new gap was computed. The post's ₹50,600 and ₹41,000 gaps are differences of
  the current lib/data.ts figures (2,07,000 minus 1,56,400; 2,25,000 minus 1,84,000) and were left.
- **4. UPES ₹1,75,000 (5 posts, 19 edits):** getExactFee(UPES, MBA) is ₹1,75,000 to ₹2,20,000 and lib/data.ts holds no
  per-specialisation or per-plan split, so every unscoped UPES total now prints the full range. Where a post lists
  "UPES and JIIT (₹1,75,000)", the two were split so JIIT keeps its own figure. The "(Y1: ₹95,000 / Y2: ₹80,000)"
  parentheticals in three spec tables went (the split is not in lib/data.ts, and it does not sum to the range). The
  UPES review keeps its yearly table, now introduced as "the split below is for a ₹1,75,000 total". "UPES costs less
  than NMIMS" became "overlap on fee", because the upper ends are now both ₹2,20,000.
  - Not changed: the frozen metaDescription "₹1.75L total fee"; the review's verify callout links upesonline.ac.in in
    visible copy (pre-existing, out of this brief's scope).
- **5. online-mba-with-placement-india-2026:** deleted all 7 package ranges (Rs 4-12 LPA twice, and the IT, BFSI,
  FMCG, manufacturing and healthcare sector ranges). Why: no source, and the post's own table says none of the 8
  universities publishes an online MBA package. The FAQ answer now says that instead.
- **6. nmims-vs-symbiosis-online-mba-2026:** "the monthly difference may be manageable" became "the fee difference may
  be manageable", since the post no longer prints monthly figures.
- **7. Karnataka post, University of Mysore ₹1,60,000 and Yenepoya ₹1,20,000:** getExactFee returns none for both; their
  pd.fees are "₹160K – ₹160K" and "₹120K – ₹120K" with no source comment, feeVerifiedOn or verify sheet. Not changed
  (both pass the fee gate). Listed for a fact-checker portal check.
- **Gates:** check-blog-fees unverified count 1,955 to 1,951 (mba-hr-management 41 to 39, business-data-analytics 39
  to 37); baseline went down only. Tag balance unchanged in all 9 edited posts; no em dashes added.
- **updatedAt 2026-11-27 (9 posts):** amity-online-mca-fees-review, mba-hr-management-online-india-2026,
  online-mba-business-data-analytics-india-2026, online-mba-supply-chain-management-india-2026,
  upes-online-mba-review-2026, best-online-mba-colleges-india-2026, online-mba-with-placement-india-2026,
  amity-vs-manipal-online-mba-2026, nmims-vs-symbiosis-online-mba-2026.
- **Round 2 (QA audits/qa/2026-11-27-b3-batch-14-premerge.md, F1-F3 and A1):**
  - **F1, page-content JSON:** the round 1 detector's lookbehind stopped at the "." in "Rs.", so "Rs.N" EMIs with no
    month word were invisible to it. That is how the JAIN hub row "Monthly EMI | Rs.6,917 | Rs.6,111 | Rs.7,500" got
    through (NMIMS 6,111 is 1,96,000 / 32; MUJ 7,500 is unsourced). With the fixed lookbehind, the pre-batch JSON
    shows 184 unkept figures in 78 files (round 1 reported 182 in 77); after round 2 it shows 0.
    - jain-university-online-mba.json: the whole comparisons section went. Besides the EMI row, it gave NMIMS NAAC
      "A+" (lib/data.ts A++), NIRF Management #15 (lib/data.ts #24) and 5 specialisations (7), MUJ 12 specialisations
      (14) and JAIN "NIRF listed" (#62). Too much was wrong to patch row by row, and the section is optional in the
      schema.
    - nmims-online-mba.json about.body: "Fees are Rs.1.96L and EMI starts." became "Fees are Rs.1.96L." The same
      broken sentence in upes-online-mba.json became "Fees are Rs.1.75L to Rs.2.20L." (getExactFee range).
  - **F2, amity-vs-manipal-online-mba-2026:** MUJ's ₹1,56,400 is "after 15% discount" in every payment mode
    (feeBreakdown.mba.net), not a one-time price, so the "paid in full upfront" like-for-like comparison was wrong as
    well as derived.
    - Deleted: both "Gap:" paragraphs (₹50,600 and ₹41,000), both FAQ gap clauses (FAQ list and body copy), and the
      "₹18,000 saved" and "₹27,600 saved" cells with their "Savings vs Semester" column.
    - The snapshot table carried the Oct 2026 chart (MUJ ₹1,53,000 one-time, ₹1,80,000 semester-wise). Its rows are now
      "lowest published" (Amity ₹2,07,000 one-time, MUJ ₹1,56,400 after 15% discount) and "list" (Amity ₹2,25,000
      semester-wise, MUJ ₹1,84,000).
    - "₹1.56L (one-time)" (3 places) now reads "₹1.84L list, or ₹1.56L after its 15% discount".
    - The ₹50,600 gap paragraph is replaced by a sentence saying the discounted MUJ price does not line up with
      Amity's one-time fee. No gap was computed.
    - This corrects round 1, which kept the ₹50,600 and ₹41,000 gaps as current-figure arithmetic. A difference no
      source states is still derived.
  - **F3:** the placement FAQ now says no university in the guide publishes a "university-specific" average package.
    That matches the post's table caption; the verify file shows the Online Manipal portal prints a pooled
    "Average Salary Package 6 LPA*".
  - **A1:** six SMU spec JSONs now say "Contact our counsellor for current EMI tenure options." The EMI line that
    "tenure" referred to went in round 1. Chandigarh, Chitkara, Kurukshetra and UPES were not changed, because their
    bodies still name the EMI tenures.
  - **Gates:** check-blog-fees 1,951 to 1,950 (amity-vs-manipal 14 to 13); the baseline went down only. Tag balance is
    unchanged and no em dashes were added. All 431 JSON files round-trip.
  - **updatedAt** was already 2026-11-27 on both edited posts.
  - **Follow-up commit:** the fresh build still printed "MUJ Fee ₹1.56L (one-time)" in the post's Quick Facts card. The
    card reads lib/blog-quick-facts.ts, not the post, so it now says "₹1.56L (after 15% discount)".
    - The H2 "Fees Breakdown: Comparing Like for Like" was kept. It now introduces mode-by-mode tables, and the text
      under it says the discounted MUJ price does not line up with Amity's one-time fee.

## 2026-11-26 · B3 batch 13: derived EMIs in blog copy, dead EdifyRecommends, placement percentages, international salary list; rule 4d fallback held (branch fix/b3-batch-13)

- **Source:** the B3 batch 13 brief. Facts come only from lib/data.ts (getDisplayFee, getExactFee, feePlans, emiFrom
  and its comments), audits/verify sheets and this log. No EMI, salary or percentage was added. No title, seoTitle or
  metaDescription changed. Where a fee sentence had to change, the new figure is the lib/data.ts figure.
- **1. Monthly EMI figures in lib/blog.ts tied to a university (24 posts):**
  - Why: batch 12 zeroed 108 derived emiFrom values, but the posts had typed the same derivations into body text
    (MAHE 12,167 = 2,92,000 / 24, NMIMS 8,167 = 1,96,000 / 24, LPU 6,733 = 1,61,600 / 24, the old JAIN 6,667, the
    2,500 placeholder default and so on). The data said "not published" while the posts still printed a number.
  - Method: listed every "₹X/month", "per month", "a month" or "EMI ... ₹X" in lib/blog.ts (212 matches in 55 posts),
    dropped salaries, stipends and generic arithmetic not tied to a university, and checked each remaining figure
    against the 7 kept emiFrom values, lib/data.ts, audits/verify and this log.
  - Kept because a repo source states them: the 7 emiFrom values; MUJ list EMI 7,667 (lib/data.ts fee chart and
    feePlans row); Amity premium EMI 13,023 (feePlans and the Amity verify sheet); Amity list EMI 9,375 (Amity verify
    sheet, "list ₹9,375"); Amity MCA 7,877 in amity-online-mca-fees-review. That last one is recorded here as its
    source: commit 87ecb86 (Rishi, 6 Oct 2026, "Checked the portals") reads the MCA portal as "zero-cost EMI from
    Rs 7,877/month".
  - Deleted, or replaced with the university's kept figure where a comparison cell needs one:
    - online-mba-karnataka-2026: MAHE 12,167, Mysore 6,667, Yenepoya 2,500.
    - online-mba-maharashtra-2026: NMIMS 8,167, Bharati Vidyapeeth 7,333.
    - online-manipal-mba-review-2026: MAHE 12,167.
    - 1-year-mba-india-executive-mba-2026: Jindal 6,319 (x2).
    - mba-fees-india-complete-guide-2026 and online-mba-fee-comparison-india-2026: CU 7,297, NMIMS 6,111, and the
      LPU 6,733 and NMIMS 16,333 cells of the 24-month EMI column (now "On request").
    - online-mba-lpu-review-2026: LPU 6,733 in the FAQ, fee table, hero SVG, prose, callout and payment-mode table.
    - mba-data-science-analytics-career-2026: Amity 5,000.
    - distance-mba-colleges-mumbai-2026: NMIMS 8,000 and 6,500, Amity/DY Patil 6,000 to 8,000.
    - online-mba-courses-chennai-2026: Amity 8,000, Amrita 7,500, NMIMS 8,000.
    - top-correspondence-mba-colleges-india-2026: CU 6,875, MUJ 6,375 (the old Oct chart, replaced by the Jan 2027
      chart).
    - jamia-hamdard-mba-2026: 3,125 (x2).
    - amity-online-mba-review-2026: the Construction Project Management 17,750 EMI row; that tier is not on the
      verify sheet.
    - online-mca-course-india: SMU 4,583, Amrita 6,250.
    - amity-online-mca-fees-review: the stale FAQ "approximately Rs.6,729/month".
    - uu-doon-online-mba-review: the whole "EMI Comparison with Similar Programs" SVG. Four of its five bars had no
      source, and the Vignan 5,700 and DSU 5,000-6,000 bars are FIX rows in the Vignan sheet and this log. UU's own
      3,733 is still in the post.
    - mba-pharmaceutical-management-online-india-2026: Chitkara 6,000.
    - online-mba-aviation-management-india-2026: CU 7,297.
    - upes-online-mba-review-2026: UPES 7,955 (FAQ, prose, fee-table row).
    - amity-vs-manipal-online-mba-2026 and jain-vs-amity-online-mba-2026: Amity 8,625 (2,07,000 / 24) is now the
      published 8,906, MUJ 6,375 is now 6,517, and the derived 2,250 "monthly saving" is gone.
    - nmims-vs-symbiosis-online-mba-2026: NMIMS 8,167 cell is "On request"; the EMI comparison box held only that
      figure, so it went.
    - lpu-vs-chandigarh-university-online-mba-2026: both EMI rows (LPU 6,708, CU 7,297). CU publishes no EMI (CU entry,
      4 Nov).
    - online-mba-after-career-break-2026: JAIN 7,292 is now 6,917; LPU 6,875, MAHE 12,167 and CU 7,297 are "On request";
      the FAQ and body "starting from Rs 6,875" lost the figure.
  - check-blog-fees: removing an EMI took the word "EMI" out of the 80-character window around the fee beside it, so
    five posts regressed (the batch 11 pattern). Each was fixed by verification or removal, not by keeping a keyword:
    - The sentence now names the university so the fee resolves as MATCH: MAHE (x3), University of Mysore, Yenepoya,
      NMIMS.
    - Corrected from lib/data.ts: Bharati Vidyapeeth ₹1,76,000 is now "₹1,78,000, or ₹1,68,000 paid in full upfront"
      (Rishi, confirmed 13 Nov, feeBreakdown); Amity MBA "Rs 1.99 lakh" in the data-science table is now "Rs 2.07 to
      2.25 lakh" (getDisplayFee).
    - Removed: the derived NMIMS-to-Symbiosis gap "₹1.2 to ₹1.5 lakh"; the UPES "(Year 1: ₹95,000 + Year 2: ₹80,000)"
      parenthetical (the split stays in the fee table below it).
    - Result: unverified count 1,956 to 1,955 (Karnataka 18 to 17, the other four back at baseline); the baseline
      went down only.
  - Not done, and asked as Q58: the BBA cluster. Amity BBA 7,877 / 8,292, MUJ BBA 4,000, MAHE BBA 5,000, Amrita BBA
    4,375 and LPU BBA 4,080 run through about 65 sentences in amity-online-bba-fees-2026, amity-online-bba-review-2026,
    muj-online-bba-review-2026, mahe-online-bba-review-2026, best-online-bba-colleges-india-2026 and
    chandigarh-online-bba-review-2026. None has a repo source, but three are in frozen metaDescriptions, so deleting the
    body figures would leave the meta quoting a number the page no longer has. Generic examples not tied to a university
    ("a ₹1.5L program splits into roughly ₹6,000-8,000", "typically Rs 7,000 to Rs 9,500") were left.
- **2. Rule 4d on the fallback range: built, simulated, NOT committed (asked as Q59):**
  - Why it is a gap: 4d only looks at pd.fees. With no parseable pd.fees, getDisplayFee prints the reference range
    (programFees or MBA feeMin/feeMax) at rule 1, so a shared placeholder range stored there is never checked. Madurai
    Kamaraj (75,000-1,80,000) and Mumbai (90,000-2,00,000) MBA get through this way, on /fees and in peer tables such
    as the IGNOU MBA hub.
  - The change (apply 4d to the fallback reference range when it is a range in data/placeholder-fee-ranges.json) was
    simulated over all 537 university x programme rows, getDisplayFee and getExactFee old vs new: exactly 2 rows
    change, both MBA. Madurai Kamaraj ₹75,000 to ₹1,80,000 and Mumbai ₹90,000 to ₹2,00,000 become suppressed (4d),
    getExactFee "none". No other row moves.
  - Why it is held: check-fee-baseline counts every suppressed row as drift, so the 2 new suppressions take it from 205
    to 207 and the hook blocks. Passing would mean raising that ratchet, which is not allowed, so lib/fees.ts is
    unchanged in this commit. The maharashtra Mumbai follow-through was dropped with it, so the blog still matches
    what /fees prints.
- **3. components/EdifyRecommends.tsx deleted:**
  - Why: line 96 printed emiFrom unguarded. Nothing imports it: no static import, no dynamic import(), no string
    reference in app/, components/, lib/ or scripts/, and no barrel file. A dead file with an unguarded printer is a
    trap for whoever re-imports it.
- **4. online-mba-with-placement-india-2026 percentages:** removed or reworded without the figure: "30-40 percent ...
  through alumni", "top 5-10 percent" (the whole "What I have learnt from alumni feedback" paragraph, which also held
  25-35 percent and two LPA ranges), "top 1-2 percent" (x2), "30-50 percent higher" (the Average packages table row),
  "30-50 percent of motivated students", "25-40 percent salary uplift" and "80-90 percent of mid-tier hiring doors".
  None had a source.
- **5. mba-international-online-global-programs-2026:** the six "Rs X to Y LPA at year 5" clauses in "Best International
  Online MBA Specialisations 2026" are gone; the list keeps the specialisation names and school notes.
- **updatedAt:** bumped to 2026-11-27 on the 26 posts whose body changed (the date rolled over during the batch;
  check-blog-updated-at needs a new date on the 7 posts already at 2026-11-26).

## 2026-11-26 · B3 batch 12: derived EMIs, /fees through getExactFee, last unsourced averages, placement table rank (branch fix/b3-batch-12)

- **Source:** the "Not done" list in B3 batch 11 and the batch 11 QA. Facts come only from lib/data.ts (getExactFee,
  emiFrom) and the EMI figures already recorded with a portal source in lib/data.ts comments, audits/verify sheets and
  this log. No fee, EMI, salary or percentage was added. No title, seoTitle or metaDescription changed. The /fees title
  still counts `priced` rows from fees-hub-data.json feeMin, which this batch did not touch.
- **1. emiFrom set to 0 on 108 universities (lib/data.ts, lib/data-slim.ts, data/fees-hub-data.json):**
  - Why: every one was a derivation, and the rule is never to derive a fee.
    - 63 were 2,500, which is the 60,000 placeholder floor divided by 24.
    - The other 45 were feeMin / 24 of a current, old or placeholder feeMin, for example LPU 6,708 = 1,61,000 / 24,
      NMIMS 8,167 = 1,96,000 / 24, IGNOU 400 (batch 11) and CU 7,297 = 1,75,125 / 24. The CU record comment said so
      itself, and now says 0.
  - The batch 11 list of 34 was a subset. The coordinator's rule ("every university whose emiFrom is a feeMin/24
    derivation") also covers the derived values that happened to match a real fee (UPES, NMIMS, MAHE, SMU and others)
    and the 2,500 defaults, so all of them went.
  - fees-hub-data.json: 109 rows now read 0 / "Not published". The extra row is Vignan's ₹2,900, which lib/data.ts
    already holds at 0 by decision (see its comment).
  - Kept, 7, each with a portal source recorded in the repo:
    - JAIN 6,917: lib/data.ts comment, "The finance page publishes ₹6,917 per month", and
      audits/verify/jain-university-online-2026-11-18.md.
    - Amity 8,906: feePlans EMI row and audits/verify/amity-university-online-2026-11-18.md, "24-month no-cost EMI
      ₹8,906/month".
    - MUJ 6,517: lib/data.ts fee-chart comment, "15% discount 1,56,400 / 39,100 / 6,517".
    - Uttaranchal 3,733: comment, "UU publishes No-Cost EMI: Starting at INR 3,733", and
      audits/verify/uttaranchal-university-online-2026-11-18.md.
    - Alliance 8,700: comment and audits/verify/alliance-university-online-2026-11-16.md, "No-cost EMI plans from Rs
      8,700 for 20 months".
    - Jaypee 5,850: comment and audits/verify/jaypee-university-online-2026-11-16.md, brochure p. 31.
    - Adichunchanagiri 4,417: comment, "ACU publishes No Cost EMI Starting from ₹4,417/month", and
      audits/verify/adichunchanagiri-university-online-2026-11-18.md.
  - 0 is the existing "not published" path. EMIPlans (including its fee / 6, 12 and 24 cards), FeeBreakdown,
    UniversityCard, CompareClient, the compare pair page and the profile all hide the figure or print "On request".
  - lib/first-hand.ts printed `u.emiFrom ?? r.instalment`, which would print ₹0 for a zero emiFrom with an EMI plan
    row. It now uses `||`, so the plan's own published instalment shows. No current record hits this path.
  - The fees-hub emiStr for Amity and MUJ was rounded ("₹9K/mo", "₹7K/mo"). It is now ₹8,906/mo and ₹6,517/mo, though
    /fees no longer prints emiStr.
- **2. /fees fee and EMI cells (app/fees/page.tsx, components/FeesTableClient.tsx):**
  - Why: the table printed fees-hub-data.json feeStr and emiStr, which format the raw feeMin/feeMax and emiFrom. 60
    rows showed the "₹60K – ₹2L" placeholder, IGNOU showed "₹10K – ₹66K" (a ₹9,600 range floor), and others showed
    placeholder ranges such as "₹90K – ₹2L" and "₹75K – ₹1.80L".
  - Fix: the page builds each cell on the server through getExactFee and formatExactFeeShort, the gate every other
    fee table uses:
    - MBA when the row lists one. Otherwise the first programme with a publishable fee, named in brackets (3 rows:
      SPPU BBA, Alagappa B.Com, GGSIPU B.Com).
    - "On request" when there is none.
    - EMI is the lib/data.ts MBA emiFrom, shown only when above 0.
    - Fee sort uses the same exact figures, and rows with no fee sort last.
    - The ItemList JSON-LD description uses the same cell.
  - Result: 142 of 143 cells changed text, mostly from the "₹2.07L" short form to full rupees. 84 rows now read "On
    request": 44 of the 60 "₹60K – ₹2L" rows, 18 that already said "Not published", and 22 whose range was a
    placeholder or was suppressed. The other 16 "₹60K – ₹2L" rows now show a real fee.
    - IGNOU now shows ₹66,000.
    - Other floors corrected: Parul ₹40K to ₹1,50,000, DDU ₹31K–₹58K to ₹52,500, Mangalayatan to ₹67,000, Vignan
      ₹1.10L to ₹90,000.
    - Labelled fees now show their list price: LPU ₹2,00,000 and MUJ ₹1,84,000.
    - The full list is in .b8tmp/fees12b.txt on the batch worktree. It is reproducible from the getExactFee loop.
  - For QA: getExactFee passes Madurai Kamaraj ₹75,000–₹1,80,000 and Mumbai ₹90,000–₹2,00,000, and those widths match
    the shared placeholder ranges that rule 4d suppresses for other universities. The gate is the site's own, so I did
    not override it. Worth a portal check.
- **3. amity-online-mca-fees-review:** "500+ claimed hiring partners" lost its count, because the MCA page was not
  checked. It now reads "Claimed hiring partners include TCS, Infosys, HCL, Accenture and Amazon."
- **4. Unsourced averages:**
  - Deleted: the LPU online-cohort "₹4–7 LPA" paragraph; Amity's ₹7.35 LPA average and ₹6.50 LPA median rows; the
    "plan around the median of ₹6.50 LPA" clause, which now reads "but it is the top offer, not a typical outcome".
  - Deleted from mba-international-online-global-programs-2026: the "Career Outcomes by Programme Tier 2026" H2 and its
    6-item salary list (UWA, Paris, Edinburgh, IE, Warwick, Imperial), plus the per-programme "Career outcomes" bullets
    repeating the UWA and Paris figures.
  - No audits/verify row sources any of them.
  - Kept: the "Assume"-framed IIM A PGPX ROI scenario.
  - Not done, for a later batch: the "Best International Online MBA Specialisations 2026" list in the same post still
    carries generic year-5 salary ranges.
- **5. online-mba-with-placement-india-2026 table and tier text:**
  - The post states no basis for order within a tier, so the Rank column went. Rows are now grouped by tier (1, 2,
    2-3, 3) and alphabetical within each.
  - The tier text lost its offer percentages: Tier 1 "30-50 percent of students participating in drives receive
    offers within 6 months" and Tier 2 "about 40-60 percent of motivated students use this network successfully".
  - Not done, for a later batch: other unsourced percentages in the same post ("30-40 percent of online MBA placements
    happen through alumni", "top 5-10 percent", "top 1-2 percent", "30-50 percent higher" in the campus vs online
    table).
- **Posts with updatedAt bumped to 2026-11-26:** amity-online-mca-fees-review, mba-international-online-global-programs-2026
  (both from 2026-11-25), and online-mba-lpu-review-2026, amity-online-mba-review-2026,
  online-mba-with-placement-india-2026 (already 2026-11-26 from batch 11). Tag open/close counts are unchanged in all
  five.

- **Round 2 (QA F1, audits/qa/2026-11-26-b3-batch-12-premerge.md):**
  - Why: /fees descriptions, lede and WebPage schema still said "fees ... for 125 universities, with NAAC grade and EMI"
    and "Total fee and EMI for 125+", counted from raw feeMin, while the rebuilt table shows a fee in 59 rows and an EMI
    in 7. The copy contradicted the cells.
  - What: new `published` count (rows whose cell is not "On request"). Meta, OG and Twitter descriptions now read "fees
    across 143 UGC-DEB universities, with a published total fee for 59"; the lede reads "Published total fee for 59 of
    143 ... the rest show On request"; the schema name and description use the same counts. EMI is no longer claimed.
  - Kept: the title and H1 "125 Universities Compared" (title freeze). They still hold: the table compares all 143 rows.

## 2026-11-26 · B3 batch 11: highest-package claims, IGNOU EMI, stale JAIN and LPU coupon fees (branch fix/b3-batch-11)

- **Source:** audits/verify/highest-package-2026-11-26.md (committed with this fix). It checked 28 highest-package
  statements in lib/blog.ts against official portals on 2026-11-26: 0 MATCH, 4 CAMPUS-ONLY, 2 MISMATCH, 22 NOT FOUND.
  Fees come only from lib/data.ts (getDisplayFee, getExactFee). No fee, package, rank or statistic was added. One
  single-pass script edited 5 files and kept CRLF. No title, seoTitle or metaDescription changed.
- **1. Highest-package claims (lib/blog.ts, 9 posts):**
  - Why: 22 of 28 figures have no official source, and the rest were campus or out-of-date figures read as online
    outcomes. 11 of the 22 were one recycled claim, "Amity Online highest ₹16 LPA", which no Amity page states (the
    old job-placements page now returns HTTP 410).
  - Deleted (NOT FOUND): IGNOU Rs 15 LPA drive, LPU online ₹11.6 LPA, every Amity ₹16 LPA and ₹12-16 LPA, NMIMS
    ₹16-20 LPA (x2), the "Highest packages Rs 30-50 / Rs 14-20 LPA" campus vs online row, and the "own published data"
    attribution on the Amity BBA review (FAQ, intro and body).
  - Deleted (row 26): JAIN ₹42 LPA. It is a campus B.Tech figure, so scoping it would still mislead.
  - Deleted (rows 27-28): both XLRI ₹75 LPA statements and the ₹29-31 LPA averages beside them. The FAQ now says the
    placement reports cover the residential PGDM. The 2026 figures were not added, per the batch instruction.
  - Kept, LPU ₹49.4 LPA (campus, already labelled). The "₹10.23 LPA top 25%" half was deleted, because lpu.in gives it
    university-wide, not for the campus MBA.
  - Kept, Amity ₹26.30 LPA: the table row and the sentence now say "Amity Business School Noida campus, class of
    2022-24", the scope of the official placement report.
  - online-mba-with-placement-india-2026 ranking table: the "Avg Package" and "Highest Reported" columns were removed.
    Nothing sources either: the verify sheet found no package figure on any of the 8 portals, and JAIN's "₹8-25 LPA" is
    a target range. The "Total Fee" column also went. With the LPA cells gone, check-blog-fees saw its 10 cells for
    the first time: the LPA text beside them had marked them NON_FEE. Because the Rank column comes first, the
    scanner cannot tie a cell to a university, so the slug went from 2 to 12 unverified. JAIN's cell was also wrong:
    "Rs 1.96-2.98 lakh" against lib/data.ts ₹1,60,000-₹2,98,000. Every fee still appears in its H3 below, where it
    resolves as MATCH, so the slug is back at 2. Rank and Placement Tier stay. The tier is the post's own Tier 1-4
    support-type framework, defined above the table, not a package figure, so the table stays. QA: if you read
    "nothing sourced" to cover the editorial tier, deleting the table is the alternative. The callout under it said "Figures
    above are based on publicly reported placement data", which no longer pointed at anything. It now tells the reader
    to ask for an outcome figure in writing. The same unsourced NMIMS and Amity average-package sentences were deleted
    from the two placement FAQs and the Amity section, so the post no longer repeats the dropped column.
  - Amity "500+ companies / industry partners": both Amity portal pages say "450+ Top hiring partners". Changed to
    "450+ hiring partners" in the MBA review, the BBA review (FAQ and body), best-online-mba-colleges (FAQ) and
    online-mba-with-placement (FAQ, TL;DR, Amity section). In online-mca-amity-vs-lpu-2026 the count was deleted,
    because the MCA page was not checked.
  - HTML balance per post is unchanged (tag open/close diff checked for p, tr, td, th, table, ul, li, div and strong).
    updatedAt was bumped to 2026-11-26 on: ignou-online-mba-review-2026, online-mba-lpu-review-2026,
    amity-online-mba-review-2026, amity-online-bba-review-2026, best-online-mba-colleges-india-2026,
    online-mba-with-placement-india-2026, jain-online-mba-review-2026, xlri-online-mba-review-2026,
    online-mca-amity-vs-lpu-2026.
  - Counts in lib/blog.ts, before -> after: "Rs/₹ 16 LPA" 11 -> 2 (left: a Chennai cost-of-living example and another
    university's median, not highest-package claims); "16-20 LPA" 3 -> 0; "11.6 LPA" 1 -> 0; "10.23" 1 -> 0; "75 LPA"
    2 -> 0; "Highest Reported" 1 -> 0; "Avg Package" header 1 -> 0; "own published data" 3 -> 0; Amity "500+" 8 -> 0
    (5 "500+" left, all NMIMS, Galgotias or a generic quote); "class of 2022-24" 0 -> 2. "Rs 15 LPA" 8 -> 7 and "42 LPA"
    12 -> 11: the rest are generic salary tables, not university claims.
  - Not done, for a later batch: the remaining average-package figures in these posts (for example the Quick Answer's
    "Rs 4-12 LPA" and the Amity Noida ₹7.35/₹6.50 LPA rows) were outside this verify sheet. The IGNOU "Rs 2 to 3.4 LPA"
    drive roles have the same missing source as the deleted Rs 15 LPA.
- **2. IGNOU emiFrom 400:**
  - Why: 400 is 9,600/24, from commit 689a642 (feeMin/24) when IGNOU's feeMin was the placeholder ₹9,600. The fee is
    now ₹66,000, so "EMI from ₹400/mo" was a stale derivation on 10 pages (/fees, /universities, the IGNOU profile, its
    MBA hub, 4 MBA spec pages, ignou-vs-amity and ignou-vs-lpu).
  - Fix: emiFrom 0 in lib/data.ts and lib/data-slim.ts, and emiFrom 0 / emiStr "Not published" in
    data/fees-hub-data.json. 0 is the existing "no EMI" path (26 other hub rows use it): EMIPlans, FeeBreakdown,
    UniversityCard, CompareClient, the compare pair page and the profile all hide the figure or print "On request". The
    type needs a number, so the field stays. No new figure.
  - Not fixed, for the next batch. /fees still shows IGNOU as "₹10K – ₹66K"; ₹10K is the same placeholder floor.
    Other records whose emiFrom is stale:
    - (A) emiFrom = feeMin/24, but feeMin is a placeholder or is not the fee shown:
      - Fee shown differs from feeMin: parul (1667; shown ₹1,50,000), dr-mgr (5667), bharati-vidyapeeth (5375),
        gla (5833), arka-jain (4521), deen-dayal-upadhyay-gorakhpur (1271; shown ₹52,500),
        choudhary-charan-singh (1175).
      - Fee suppressed by rule 4d: jamia-hamdard, university-of-kerala, graphic-era, devi-ahilya, shivaji,
        banasthali, mody.
    - (B) emiFrom is not feeMin/24 of the current feeMin:
      - jain (6917), amity (8906), lpu (6708), uttaranchal (3733), alliance (8700), jaypee (5850).
      - jnu, kiit and ggsipu (4500 each).
      - university-of-jammu, dayalbagh, bharath, mdu, rohilkhand and meenakshi (4000 each).
      - bangalore (3000), adichunchanagiri (4417), assam-down-town (2000).
      - Some of these may be portal figures, so check each before changing it.
- **3. JAIN and LPU coupon records:**
  - Why: these are hidden (they reach only the RSC payload) but stale. 'Rs 1,96,000' and 'Rs 1,61,000' match neither
    lib/data.ts nor the peer rows fixed in batch 10.
  - Fix: same approach as Manav Rachna and VGU in batch 9.
    - JAIN: totalFee '₹1,60,000–₹2,98,000', totalFeeNum 160000, finalFee '... less up to Rs 5,000'.
    - LPU: '₹2,00,000 list', totalFeeNum 200000. LPU uses the getExactFee list figure rather than getDisplayFee's
      "₹1,61,000 to ₹2,00,000", because that range rounds the portal's ₹1,61,600 (lib/fees.ts says so).
  - The stackExample strings on the same two records had the same stale fees, and nothing renders them either.
    JAIN's "at Rs 1,96,000" now reads "at ₹1,60,000–₹2,98,000". LPU's "bring effective fee close to Rs 1,56,000"
    was the stale 1,61,000 minus the coupon, so that clause is gone: "The coupon discount adds up to Rs 5,000 on
    Tue/Sat."
  - No visible change: CouponPageCTA prints totalFee only for IGNOU.

- **Round 2 (QA, audits/qa/2026-11-26-b3-batch-11-premerge.md):**
  - F1: imt-ghaziabad-online-mba-review-2026 printed "average package around Rs 17.35 LPA and median around Rs 16 LPA"
    (body and FAQ/FAQ schema) and "campus PGDM ... average packages Rs 16+ LPA and top recruiters like McKinsey, Bain,
    BCG, Deloitte". No verify row sources any of it, and the first two present a residential figure as the online
    programme`s, the same defect as XLRI rows 27-28. Deleted; the campus clause now reads "runs on-campus placements";
    "The reported salary figures likely reflect" became "Salary outcomes likely reflect". updatedAt bumped (10 posts now).
  - F2: the Amity MBA review said the portal`s 450+ / 1,00,000+ figures are "university-wide figures that include campus
    programmes". The amityonline.com MBA page does not say that. Now: the numbers on Amity Online`s MBA page do not say
    which programmes or years they cover ("job offers lifetime" corrected to the portal`s "job opportunities created").
  - F3: the online-mba-with-placement FAQ still said Amity`s "500+ industry partner network"; now "450+ hiring partners".
    Correction to round 1: "Amity 500+ 8 -> 0" was wrong, this one was missed. amity-online-mca-fees-review still says
    "500+ claimed hiring partners" (MCA page not checked; next batch).
  - A5: best-online-mba-colleges-india-2026 FAQ "NMIMS Online reports the strongest placement support among UGC-DEB online
    MBA programmes" lost its support when the package figures went; sentence deleted (post already bumped in round 1).
  - N1 correction: only 5 of the 10 placement-table universities (NMIMS, Symbiosis, Amity, CU, MUJ) have an H3 carrying
    their fee, each matching getExactFee. BITS, MAHE, JAIN, LPU and UPES fees no longer appear in that post. Nothing invented.

## 2026-11-26 · B3 batch 10: spec-table fees through getExactFee, MAHE NIRF card, coupon peer fees, last pay and market claims (branch fix/b3-batch-10)

- **Source:** the "Listed, not changed" items from B3 batch 9 and its QA. Facts come only from lib/data.ts
  (getExactFee, nirf). No fee, rank, salary or statistic was added. The MAHE rank and the coupon peer fees were
  replaced with the lib/data.ts values. One single-pass script edited 4 files and kept CRLF. No title, seoTitle,
  metaDescription, blog post or protected page changed.
- **1. Hospitality vs Healthcare FAQ:** "similar salary ranges at entry level; healthcare mid-tier salaries are
  slightly higher" has no source. Deleted. The rest of the answer (fit by sector) stays.
- **2. Salary calculator:**
  - "According to industry data, online MBA graduates ... earn comparable salaries" named no data. Deleted; the
    qualitative sentence on what drives salary stays.
  - "Boost Your Salary with MBA" was itself the unsourced claim, so the heading now reads "Explore Online MBA
    Programmes".
  - The list under it printed "NIRF #{nirf}" with no category. It now prints "NIRF #X University" (lib/data.ts nirf is
    the University rank), and nothing for an unranked record.
- **3. /programs/mba intro:** "navigating" is a banned house-style word, so it now reads "comparing". No title or meta
  changed.
- **4. MAHE NIRF:**
  - Why: the hub card typed "NIRF #4 University" on 2026-05-05 (00f4cbb). lib/data.ts has nirf 3, synced from Supabase
    in ab12d9f, and its approvals list "NIRF #3 (University)"; lib/data-slim.ts also has 3. The card was the stale
    copy, not data-slim.
  - What: the card now says #3. The other nine top-10 card ranks were checked against lib/data.ts and all match.
    lib/data.ts holds no nirfYear for MAHE, so no year was added.
- **5. Spec-page university table:**
  - Why: it printed UNIS_SLIM feeMin/feeMax through formatFeeSlim, bypassing getExactFee, so the 60000-200000
    placeholder showed as "₹60K to ₹2.0L" on 4 pages.
  - What: each cell is now formatExactFee(getExactFee(u, 'MBA')), with FEE_COUNSELLOR_LINE where nothing is
    publishable. This is the same pattern as the /compare pair table. The route is 301-redirected in production, but
    the pages still prerender.
- **6. Figures not in lib/data.ts:**
  - "EMI options of ₹5,000 to ₹13,000 per month" (Business Analytics admission) is now "Most universities offer EMI
    options."
  - "(5-25% fee waiver)" in the hub scholarship FAQ is deleted. No lib/data.ts field holds either range.
- **7. IGNOU "does not offer formal EMI" vs emiFrom 400:** not changed, listed.
  - emiFrom is derived: 689a642 "EMI fix (feeMin/24)" set it from feeMin, and 400 is 9,600 / 24, the old IGNOU range
    floor. IGNOU's feeMin is now 66,000. So 400 is a stale derived figure, not EMI data, and does not contradict the
    coupon line.
  - It still renders "₹400/mo" on 10 prerendered pages (IGNOU profile, MBA hub and 4 spec pages, /fees, /universities,
    2 compare pairs). Clearing it is a lib/data.ts change for Rishi to approve.
- **8. Coupon peer-comparison fees:**
  - Every distinct peer row was matched to formatExactFeeShort(getExactFee(u, 'MBA')). Five did not match:
    - Amity "Rs 2,25,000" (16 rows) is now ₹2,07,000–₹2,25,000.
    - JAIN "Rs 1,96,000" (3) is now ₹1,60,000–₹2,98,000.
    - LPU "Rs 1,61,000" (14) is now "₹2,00,000 list", the label formatExactFee uses.
    - NMIMS "Rs 2,20,000" (16) is now ₹1,96,000–₹2,20,000.
    - Symbiosis "Rs 3,70,000; Rs 3,15,000 after 2+ yrs exp concession" (2) is now ₹3,15,000–₹3,70,000. No record backs
      the concession label.
  - Unchanged because they match: Galgotias 80,200, IGNOU 66,000, MAHE 2,92,000, MUJ 1,84,000, SMU 1,20,000,
    "Chandigarh (from Rs 1,75,125)" (the lowest payment mode) and "Amity (from Rs 2,07,000)" (the range floor). The
    bare "JAIN" row has no figure.
- **9. why-2026 market stats:** 11 bullets were deleted. Their numbers appear nowhere else in the repo with a source;
  the only other hit is the batch 6 QA note listing them as unsourced. The deleted figures are:
  - HR: 1.2 crore jobs.
  - SCM: $150B and 5 lakh jobs.
  - Analytics: $16B, 28% CAGR.
  - Healthcare: $638B, 50,000 beds, 12-15% CAGR.
  - FinTech: 13,000 crore UPI, 35% CAGR, $2B.
  - Logistics: ₹100 lakh crore, 14% toward 8% of GDP.
  - Hospitality: 100,000 rooms.
  Kept, because they carry no figure: the qualitative bullets (PLI and Gati Shakti hiring, NABH, RBI/SEBI, the
  RevPAR "all-time highs", QSR expansion, the FinTech "premium packages", the DPIIT hiring line). They are listed
  for a source decision.
- **Counts** (source / prerendered HTML; /programs/mba fetched from next start; every detector found hits on the base):
  - 1: 1/4 -> 0/0.
  - 2: 3/1 -> 0/0. The heading and NIRF list render only after a toggle.
  - 3: 1/1 -> 0/0.
  - 4: 1/1 -> 0/0.
  - 5: 3/54 -> 0/0, of which placeholder cells 0/14 -> 0/0.
  - 6: 2/3 -> 0/0.
  - 8: 51/55 -> 0/0.
  - 9: 13/26 -> 0/0.
- **Note for the tracker:** Q52 (spec-page salary ranges) was effectively decided by batch 9 (218303f), which removed
  them. Its "stays as-is" column is now stale.

- **Round 2 (QA F1, audits/qa/2026-11-26-b3-batch-10-premerge.md):**
  - Why: app/coupons/[slug]/page.tsx strips fees from peer-table names (decided in cbfc5c9, 14 May: no programme fees on
    rendered coupon pages). Its regex only matched "(Rs 1,23,000)", so the corrected "(₹2,07,000–₹2,25,000)" strings
    would have shown 49 fee figures on 20 coupon pages that showed bare names before.
  - What: the strip regex now matches any "(Rs …)" or "(₹…)" suffix. The corrected data strings stay. Visible coupon
    tables match base, except the 2 Symbiosis rows, which lose the unsourced "2+ yrs exp concession" label.

## 2026-11-26 · B3 batch 9: unsourced pay claims, coupon fee strings, UPES NIRF category, hub superlatives, dead editorialGuide (branch fix/b3-batch-9)

- **Source:** the "Listed, not changed" items in the B3 batch 8 entry below. Facts checked only against lib/data.ts
  (getExactFee / getDisplayFee, nirf fields). No fee, rank, salary or statistic was added. Every fix deletes a figure
  or swaps it for neutral wording. One single-pass script edited 7 files and kept CRLF. No title, seoTitle,
  metaDescription, blog post or protected page changed, so no updatedAt bump was needed.
- **1. Unsourced pay claims:**
  - Why: no file in the repo, no verify sheet and no approved source backs any of these salary ranges, "salary
    jump" percentages or pay-growth stats. The /programs/mba copy called them "realistic numbers based on industry
    surveys and our student feedback", but no survey or feedback dataset exists.
  - MBAHubClient: the three LPA cards, the SALARY_DATA table and its heading, and the "realistic numbers" sentence
    are deleted. The section keeps its qualitative paragraph and the honest disclaimer. The spec-cards blurb no longer
    promises "salary data", because the spec pages no longer carry it.
  - HomePageClient: "Most professionals see a 30-50% salary jump within 2 years" is deleted from the visible FAQ and
    from FAQPage LD. The Finance vs Marketing answer keeps its sector and profile advice but loses the Rs 8L-25L and
    Rs 7L-20L figures and "higher salary ceiling".
  - Salary calculator:
    - Static copy fixed: "30-50%" line, SEO paragraph (Rs 6-25 LPA, "20-30% more") and the per-specialisation LPA list
      with its "Highest paying" and "Fastest growing" superlatives.
    - The "+30% higher salary" label now reads "included in this estimate". It describes the calculator's 1.3 mbaBonus
      multiplier, so the arithmetic was left as it is.
    - Not touched, listed for Rishi: the ROLES min/max salaries, growth % and the EXPERIENCE and CITY multipliers are
      typed with no source, and the calculator prints figures computed from them. Only Rishi can source or retire the
      tool.
  - /programs/mba/specializations/[spec]:
    - The salaryRange field and both places it rendered (the stat card and the "Salary range:" line) are removed.
    - Seven salary FAQs are deleted. They also leave FAQPage LD.
    - Three why-2026 pay stats are deleted: HR "salaries by 18% since 2022", SCM "grew by 22%" and analytics "35-40%
      salary premiums".
- **2. coupon-pages.ts:**
  - Why: IGNOU "Rs 14,000-16,000 per semester" matches no lib/data.ts field. lib/data.ts publishes only the Rs
    66,000 total, and its code comment says 16,000 a semester (18,000 in semester 3), so the string was wrong as
    well as unsourced. SMU "effective fee to Rs 84,000" was derived (1,20,000 less 30%). "Rs 160K - Rs 160K" and
    "Rs 150K - Rs 150K" (Manav Rachna, VGU) were malformed single values and sat in the client payload of 2 coupon
    pages.
  - What:
    - The IGNOU per-semester figure is deleted; the line reads "Fee is paid semester-wise."
    - SMU now says Northeast India and Sikkim residents can claim a 30% fee waiver with a domicile certificate, the
      eligibility and how-to-apply already in its discounts row.
    - Manav Rachna and VGU now carry Rs 1,60,000 and Rs 1,50,000: the same numbers, as getDisplayFee formats them.
      totalFeeNum moved from the placeholder 60000 to the same values. getExactFee returns none for both, but these
      fields render only on couponCode "N/A" pages, which neither is.
  - scripts/check-coupon-claims.mts: its CHECKED_SUPERLATIVES held the SMU string verbatim, so the entry now holds
    the edited text, with a dated comment. The superlative is unchanged and still true (SMU 1,20,000 < MUJ
    1,56,400-1,84,000 < MAHE 2,92,000). The gate is not loosened: it still allows exactly one SMU string.
- **3. UPES NIRF on the Logistics spec FAQ:** "ranked #45 NIRF" had no category. lib/data.ts nirf=45 is the
  University rank, and its approvals list "NIRF #45 (University)", so the FAQ now reads "NIRF #45 University". No
  nirfYear is held for UPES, so no year was added.
- **4. MBAHubClient top-10 cards:** IGNOU "Strongest government job eligibility" and LPU "at affordable price" are
  deleted. Neither is provable: every UGC-DEB degree carries the same government-job standing, and LPU's 1,61,600 to
  2,00,000 sits mid-table.
- **5. editorialGuide:** grep over the repo (ts, tsx, js, mjs, mts, json) finds the name only in lib/content.ts, and
  the base build HTML had 0 hits for its text. All 10 template literals and both interface fields are deleted (186
  lines), including the "Rs 1.5 Lakh to Rs 4 Lakh" and "Rs 70,000 to Rs 1.8 Lakh" ranges.
- **6. Batch 8 misses, same defect class (cross-university fee floors):**
  - MBAHubClient intro: "fees ranging from Rs 10,000 to Rs 3.70 lakh" was written as HTML entities, which the batch 8
    detector missed. It was false: the getExactFee floor is Rs 50,000. Deleted.
  - The spec pages' "Fee Range" stat card printed min(feeMin) to max(feeMax) over UNIS_SLIM, a derived floor that
    includes the 60,000 placeholder. The card is deleted, along with the two consts that fed it.
- **Counts** (source, then prerendered HTML; /programs/mba is on-demand and was fetched from next start before and after):
  - Pay claims: hub cards, table and survey sentence 12/12 -> 0/0; home 6/6 -> 0/0; salary calculator 9/8 -> 0/0 (the "30-50%" line
    renders only after a toggle); spec salaryRange, FAQs and stats 19/83 -> 0/0.
  - Coupon strings 6/6 -> 0/0. UPES 1/4 -> 0/0. Hub superlatives 2/2 -> 0/0. editorialGuide 14/0 -> 0/0.
  - Batch 8 misses 2/8 -> 0/0.
- **Listed, not changed:**
  - The spec page university table prints raw UNIS_SLIM feeMin/feeMax per university (formatFeeSlim), bypassing
    getExactFee. This needs template wiring, not a deletion.
  - Other spec why-2026 market stats (CAGR, market size, UPI volume, GDP share) and the FinTech "premium packages"
    line.
  - The Business Analytics admission line "EMI options of Rs 5,000 to Rs 13,000".
  - MBAHubClient FAQ "Merit-based scholarships (5-25% fee waiver)".
  - The IGNOU coupon "does not offer formal EMI", which contradicts lib/data.ts emiFrom 400.
  - Coupon peerComparisons figures that differ from getExactFee, for example "LPU (Rs 1,61,000)" against 1,61,600.
  - The salary calculator's typed ROLES data and multipliers (see item 1).

## 2026-11-26 · B3 batch 8: site-wide fee floors and "lowest/cheapest" claims outside the blog body (branch fix/b3-batch-8)

- **Source:** audits/OPERATING-PLAN.md status line "Next (B3 batch 8)" and the batch 7 QA. Facts checked only against
  lib/data.ts through getExactFee. No fee, rank, grade, salary, date or eligibility value was added; every fix deletes a
  figure or a superlative, or swaps it for neutral wording. One single-pass script wrote all 17 files (CRLF kept).
  On 26 Nov getExactFee publishes 56 MBA fees (65 have none): CSJMU Rs 50,000 to 1,20,000, DDU 52,500, Andhra 62,200,
  IGNOU 66,000, Mangalayatan 67,000 at the bottom, and Symbiosis 3,15,000 to 3,70,000 at the top. Any typed "from Rs X",
  "Rs X to Rs Y" or "lowest" across universities is therefore either false or unprovable over the 65 with no fee.
  No blog post, title, seoTitle or protected page changed.
- **1. MBAHubClient:**
  - Why: "IGNOU ... Lowest fee at Rs 66,000" is false (CSJMU and DDU sit lower, Andhra too). The "ROI Math Example" box
    printed a typed "Average mid-career fee: Rs 2,00,000" (a cross-university average with no source) and built invented
    salary math on it.
  - What: the lowest-fee sentence was deleted, and IGNOU keeps "Central government university. NAAC A++." The ROI box
    was deleted whole, because the breakeven line made no sense without the fee line.
  - Counts: source 2 -> 0; /programs/mba HTML (on-demand, fetched from next start) 2 -> 0.
- **2. HomePageClient:**
  - Why: "Online MBAs run Rs 60,000 to Rs 3,00,000" is false at both ends. "Budget Rs 1.5L to Rs 4L total" is a
    derived range that the published fees contradict.
  - What: both sentences deleted (visible FAQ and FAQPage LD).
  - Counts: source 3 -> 0; index.html 3 -> 0.
- **3. Typed floors in metadata, calculators and FAQs:**
  - Why: each was a cross-university floor or range typed by hand, and none matched the published fees: Rs 60,000,
    Rs 40K, Rs 10K to 3.7L, Rs 35K to 5L, Rs 40,000 to 4,00,000, Rs 1 to 4 lakh, and the spec FAQ Rs 65K, 1.5L or 60K
    to 3.7L. Each is either below the real floor (Rs 50,000) or ignores the 65 MBAs with no fee.
  - What: app/layout.tsx default description, OG and Twitter descriptions lost ": verified fees Rs 35K-5L" (this
    reaches 147 pages that set no description of their own). The /compare layout description and OG lost "Total fees
    from / Fees from Rs 60,000"; the page metadata overrides these, so the change is not visible in HTML. The
    /universities description and OG lost " from Rs 40K". The /programs MBA fallback description lost "Fees from Rs 10K
    to Rs 3.7L"; getProgramHubSeo overrides it, so it is not rendered. The 8 PROGRAM_CONTENT metaDesc strings in
    lib/content.ts lost "Fees from Rs XK."; nothing reads that field, so this was a dead-field cleanup.
  - What (tools): the EMI calculator side card and copy, the university-comparison fee paragraph, the EMI collateral
    FAQ and the salary calculator "fees start from just Rs 40,000" line now carry no figure.
  - What (spec FAQs): the "Fees range from ..." sentences were deleted from the HR, Supply Chain and Healthcare FAQs.
  - Counts: source 24 -> 0; prerendered HTML 843 -> 0 (822 of them the root default description).
- **4. Other cross-university fee claims:**
  - Why: IGNOU "already the lowest-priced online MBA from a NAAC A++ university" and "one of the lowest online MBA fees
    in India" are false: DDU 52,500, Andhra 62,200 and CSJMU are all NAAC A++ and below 66,000. The coupon template
    "Consider alternatives if you need the most budget-friendly option (explore IGNOU)" made the same claim on 24 coupon
    pages. Several other claims had no source:
    - the /compare FAQ ranges ("Rs 40,000 (Kurukshetra, VTU)"; Kurukshetra publishes 1,02,000);
    - "Amity, JAIN, and LPU ... Rs 60K to Rs 1.2L" (Amity publishes 2,07,000);
    - "NMIMS and Symbiosis Rs 1.5L to 2.5L" (Symbiosis publishes 3,15,000);
    - "EMI from Rs 4,000 to 8,000";
    - the vs-distance guide's "Rs 1L to 3L / Rs 30K to 1L" fee row, "IGNOU MBA is Rs 31,500" (not in lib/data.ts) and
      "Cheapest credential";
    - the Galgotias MBA override "one of the more affordable options ... in North India".
    The Galgotias coupon also printed "JAIN (from Rs 1,75,000)", but getExactFee publishes JAIN at 1,60,000 to 2,98,000.
  - What: superlatives and figures deleted. The IGNOU stackExample is now "No coupons are needed." The coupon template
    line reads "You prefer a central government university (explore IGNOU)" (lib/data.ts approvals list "Central
    University") and is hidden on IGNOU's own coupon page. The compare FAQ now says fees vary, are indicative and
    should be compared in the tool. The guide fee row was deleted, and the eligibility cell now reads "Meets
    eligibility when the university is UGC-approved". JAIN's coupon row now shows the name only. Galgotias keeps its
    Rs 80,200, which getExactFee publishes.
  - Counts: source 14 -> 0; prerendered HTML 77 -> 0.
- **Kept, with the reason:**
  - The /programs/mba fee FAQ, hero chip and MbaHubAnswers "cheapest" list. Each is computed at build time from
    getExactFee over indexable MBA hubs, and the FAQ and answers say "across the N online MBA programmes we index".
  - The online DBA "lowest fee" answer. It is scoped "in our data" to the six DBAs with confirmed fees.
  - The Manipal trio claims in pairs.ts and coupon-pages.ts: SMU 1,20,000 < MUJ 1,84,000 < MAHE 2,92,000.
  - Pair-page "more affordable" claims where both fees are published: MUJ < Amity, MUJ < NMIMS, Galgotias BBA 77,200 <
    Sharda 1,35,000.
  - Per-university published fees: "IGNOU at Rs 66,000 over Amity at Rs 2.07L" in MBAHubClient, the Rs 66,000 IGNOU
    line in MBASpecHubClient, and the coupon rows for CU from 1,75,125 (a payment mode), Amity from 2,07,000 and MUJ
    1,84,000 to 1,56,400.
  - "Lowest Fees" sort label, the "cheapest online MBA" search-intent phrase in hub copy, and the "under Rs 20,000"
    red-flag heuristic in the UGC guide.
- **Listed, not changed (out of this batch's scope):**
  - Unsourced pay claims: MBAHubClient salary cards and table, HomePageClient Finance vs Marketing salary FAQ, the
    salary-calculator "30-50%" line, and the spec page salary FAQs and salaryRange.
  - The lib/content.ts MCA syllabus metaDesc "Rs. X total" figures. These are per-university, not floors, and some
    differ from getExactFee (for example Amity "Rs. 170K" against 1,99,000).
  - In coupon-pages.ts: IGNOU "Rs 14,000-16,000 per semester" (lib/data.ts says 16,000, or 18,000 in semester 3); SMU
    "effective fee Rs 84,000" (derived); and the malformed "Rs 160K - Rs 160K" totals.
  - The UPES "#45 NIRF" FAQ on the Logistics spec page has no category.
  - The dead editorialGuide fields hold "Rs 1.5 to 4 Lakh" and "Rs 70,000 to 1.8 Lakh".
  - "Strongest government job eligibility" (IGNOU) and "at affordable price" (LPU) in MBAHubClient.
- **Round 2 (QA F1, audits/qa/2026-11-26-b3-batch-8-premerge.md):**
  - Why: the /programs/mba hero chip printed "Rs 50,000 to Rs 3,70,000" next to "121 Universities", so it read as
    the floor and ceiling for all 121, but it only covers the MBAs we index that have a published fee. The FAQ and
    answers block already scope the same range; the chip did not.
  - What: the chip now reads "{range} across {N} MBAs we index", where N is fees.range.count, the same count the FAQ
    uses. No figure was added or changed.

## 2026-11-25 · B3 batch 7: MUJ Coursera, /fees floor chip, guide pay claims, stale SMU fee, ad-spend stat, Galgotias URL (branch fix/b3-batch-7)

- **Source:** audits/OPERATING-PLAN.md status line "Next (B3 batch 7)". Facts checked only against lib/data.ts. No
  fee, rank, grade, salary, date or eligibility value was added; every fix is a removal or a rewording that keeps a
  fact the page already stated or that lib/data.ts holds. Bulk edits ran as single-pass scripts (all positions
  computed on the original text, one write per file). No title, seoTitle, metaDescription, tags or targetKeyword
  changed. 16 blog posts changed body text and all carry updatedAt 2026-11-25 (5 bumped here, 11 already dated today).
- **1. MUJ Coursera "bundled / included / free / integrated":**
  - Why: lib/data.ts MUJ addOns (Rishi, confirmed 2026-11-13) says Coursera access is an optional add-on at Rs 3,999
    for one year, not included in the programme fee, bought after admission. The MUJ hub FAQ and first-hand copy
    already said so, while the spec pages, the coupon page and 30 peer pages said the opposite. "Coursera Plus",
    "Rs 13,999 standard" and "70% off" are not in lib/data.ts either.
  - What: MUJ spec page TL;DRs now say "Coursera access is an optional paid add-on, not part of the programme fee";
    "Coursera Plus bundle" paragraphs, "bundled access (MUJ differentiator)" blocks, "You value Coursera Plus" choose-if
    items and Coursera clauses in comparisons removed; the "included or charged separately?" FAQ now asks "Is Coursera
    access included in the MUJ MBA fee?" and answers no. MUJ hub JSON: curriculum-integration, "Included for the
    programme duration", "Coursera account linked", "free certifications included" and the "Coursera Integration | Yes"
    table row removed. Coupon FAQ now says No. lib/content.ts MUJ syllabus highlight "Powered by Coursera
    integration" removed (optional field). Five blog lines (two MUJ semester cards, the MUJ sem card "Exclusive to MUJ
    Learners / Free access ... included", the SMU review table cell, the LPU vs CU list item) fixed. 30 peer JSON files
    (LPU, JAIN, Symbiosis, ICFAI, JIIT, BIT Mesra, UPES, SMU, Galgotias) dropped "MUJ ... with Coursera Plus", "MUJ has
    Coursera Plus bundled", "perks" verdicts and Coursera-led choose-if items. /compare: "Which includes Coursera Plus?"
    is now "What add-on learning does each offer?"; amity-vs-manipal-jaipur "spec variety vs platform perks" now reads
    "spec variety vs the Manipal group brand" (the earlier sentence names that brand).
  - Counts: MUJ page-content Coursera mentions not saying optional/paid 94 -> 11 (the 11 are the "Is Coursera access
    included...?" FAQ questions, answered No); peer JSON sentences pairing MUJ with Coursera 56 -> 1 (kept: a MAHE claim
    in the Amity BA file, MUJ part makes no Coursera claim); blog MUJ lines 5 -> 0; coupon 1 -> 0; content.ts 1 -> 0;
    pairs question 1 -> 0, "platform perks" 1 -> 0.
  - Not changed (other universities, no contradicting lib/data.ts record, listed for Rishi): MAHE "Coursera Plus bundled
    free" in its page-content, blog (MAHE review semester card, online-manipal review, correspondence-MBA table),
    lib/content.ts MAHE highlight, lib/coupon-pages.ts MAHE "Coursera-integrated EMI options", lib/reviews-data.ts MAHE
    reviews; SMU page-content "Coursera free access"; SRM Sikkim "Coursera certifications bundled" (lib/data.ts
    description and northeast blog); Amity "Coursera plus IBM" table cells. lib/content.ts MUJ MCA "Access to Coursera
    Certifications (Rs 3,999)" kept: it states a paid price and agrees with the add-on.
- **2. /fees summary chips:**
  - Why: "Rs 60K lowest fee" was false. fees-hub-data.json lists DDU at Rs 30,500 to 57,500, and the Rs 60K figure is
    IGNOU's, so the chip presented IGNOU as the fee floor. "Rs 3.70L highest fee" is the same typed-superlative shape.
  - What: both chips removed; the NAAC A++ count chip and counselling link stay. The FAQ "How do I find the lowest fee"
    is process advice with no figure and stays. Counts: 2 -> 0. No other IGNOU-as-floor FAQ exists in app/fees or
    components/FeesTableClient.tsx (searched); site-wide "fees from Rs X" floors elsewhere are listed in the report.
- **3. lib/guides.ts pay claims (salary-after-mba-india, career-after-mba-india):**
  - Why: every LPA range, the crore ceiling, the government Rs 50,000 to 1.5 lakh band and the "highest salary
    ceilings" / "highest-growth" / "salary premium" lines were unsourced. "Drawn from university placement disclosures
    and NIRF data" was not true: NIRF does not publish online-vs-campus or per-specialisation pay.
  - What: salary columns dropped from both tables (the specialisation and job-title columns and growth paths stay),
    figures and superlatives deleted from prose, FAQ answers rewritten without figures (the H3 "Can an online MBA
    fresher earn Rs 10 LPA?" is now "...earn a strong starting salary?"). The salary guide desc card no longer promises
    numbers. Also removed: "typically Rs 80,000 to Rs 3 lakh" (a fee floor IGNOU and DDU sit under). Counts: LPA 54 ->
    2, superlatives 5 -> 0, other pay figures 3 -> 0. The 2 left are the salary guide's metaDescription, not edited
    (meta change), listed for Rishi.
- **4. Stale SMU MBA fee:**
  - Why: lib/data.ts SMU feePlans.mba is Rs 1,20,000 (portal, 2026-10-06). Rs 1.1L / 1.10 lakh / 1,10,000 is the old
    MBA figure. SMU MCA is 1,10,000 in programFees, so MCA mentions were left alone.
  - What: tagline figure deleted ("LOWEST FEES among all 3 Manipal MBA programs; ONLY Manipal MBA with Mandatory
    Dual"; LOWEST holds: SMU 1,20,000 < MUJ 1,84,000 < MAHE 2,92,000). Blog: figure tokens deleted from two il-sub
    cards, the fee-comparison line, the best-colleges ROI line and the Karnataka line; the correspondence-MBA table row
    and five SMU rows in other reviews' comparison tables (UU, Galgotias, Arka Jain, NIU, Shoolini) deleted whole
    rather than printing a new figure in a blog table. Counts: data.ts 1 -> 0, blog 11 -> 0. Kept: MCA tables and
    sentences (amity-online-mca-fees-review, best-computer-courses, online-mca-india), and "Rs 1.10 to 1.65 lakh" tier
    range in a mid-tier band that SMU's 1,20,000 sits inside.
- **5. "Rs 60,000 Cr" digital ad spend (mba-marketing-career-salary-jobs-2026):** no approved source; the Dentsu
  attribution was unchecked. The FAQ sentence and the bullet (with its "every company is increasing budgets") deleted.
  Counts: 2 -> 0.
- **6. Visible galgotiasonline.edu.in:** house rule, no official university URLs in visible copy. Removed from the
  Galgotias review (6 places, including 3 outbound links), the business/data analytics post, 7 Galgotias spec JSONs and
  the Galgotias MBA hub admission step 1 ("Open the university's online admissions portal"). Counts: 20 -> 0. Not
  changed: lib/data.ts officialUrl and feePlans source (data, schema sameAs), syllabus-manifest.json (not rendered),
  and the coupon template line that prints page.officialUrl on every coupon page (site-wide, listed for Rishi).
- **Round 2 (2026-11-26, after audits/qa/2026-11-25-b3-batch-7-premerge.md failed F1 and F2):**
  - **F1, SMU MBA 1,10,000 still on 4 posts.** Why: round 1 searched three notations but missed "Rs 1.10L" in a FAQ
    and the "Rs. 1,10,000" also-read strips, and its detector did not see the JSON-style mba-hr-management record.
    The round 1 count "11 -> 0" was wrong: the base held 19 SMU MBA hits, round 1 removed 11 and left 8. What: online-manipal
    FAQ "SMU (Rs 1.10L) is most affordable" now "SMU is the lowest-fee of the three" (true on lib/data.ts: 1,20,000 <
    1,84,000 < 2,92,000); figure tokens deleted from the UU and Galgotias also-read strips and from three
    mba-hr-management lists; its SMU table row deleted. Re-swept every form (1,10,000 / 1.10L / 1.10 lakh / 1.1L /
    1.1 lakh / 110000) within 80 characters of SMU or Sikkim Manipal in lib/blog.ts, page-content, lib/content.ts,
    lib/guides.ts, pairs.ts, coupon-pages.ts and lib/data.ts: 8 -> 0. Kept: 4 SMU MCA mentions (programFees.mca 110000)
    and 3 SRM University Sikkim lines the sweep matches on "Sikkim".
  - **F2, five orphaned MUJ "global certification" sentences.** Why: each only made sense after the Coursera clause
    round 1 deleted, and so read as an unsourced claim. The two LPU ones also said "LPU is more affordable", which is
    false at both ends (LPU 1,61,600-2,00,000 vs MUJ 1,56,400-1,84,000). What: three deleted; the two LPU sentences now
    read "Both are comparable options." Counts 5 -> 0.
  - **LPU Coursera claims (QA advisory A2, same class).** Why: lib/data.ts has no LPU Coursera record, and LPU's own
    page-content never mentions Coursera. What: "includes / offers Coursera Plus", "Coursera Plus bundle", "Coursera
    access / bundled access" removed from 3 DPU, 6 Uttaranchal, 6 Galgotias, 3 IGNOU and 2 NIU spec JSONs (QA found the DPU
    and UU ones; the sweep found the rest). The LPU fee, zero-cost EMI, NIRF and placement clauses stay. Counts 26 -> 0.
  - **/compare (A3).** The four "Does MUJ include Coursera Plus...?" / "Do both include Coursera Plus?" questions are now
    "Is Coursera access included in the MUJ fee?"; answers unchanged. Counts 4 -> 0.
  - **Salary guide (A5, A6).** The orphaned "This is not typical..." sentence deleted; the new superlative "The IIMs
    publish the most detailed MBA placement reports" deleted and the next sentence starts "IIM placement figures...".
  - **mba-marketing FAQ (A8).** "growing 18 to 25 percent YoY per LinkedIn India Hiring Index" and "which have created
    50K-plus marketing jobs in last 3 years" deleted: no approved source. The callout-key in the same post still
    carries "Median Rs 12.2 LPA", "20 percent above" and "18 to 25 percent". Those are left for the blog pay-claims batch.
  - 5 posts changed body text and carry updatedAt 2026-11-26.

- Round 3 (lead, QA round-2 FAIL at e041035): six more LPU Coursera claims were missed. Two Uttaranchal "consider" items that
  rested on LPU Coursera are deleted, one is cut to the CU half, and three Galgotias "lacks EMI, Coursera, and placement support"
  lines read "lacks EMI and placement support" so they no longer imply LPU has Coursera. The NIU marketing "consider" list was
  left with one item naming no alternative; it now uses the NIU IT wording (CU PwC certifications). The mba-marketing callout
  lost its unsourced "Median Rs 12.2 LPA", "20 percent above" and "18 to 25 percent YoY" stats.

## 2026-11-25 · B3 batch 6: superlatives, pay claims and market stats (branch fix/b3-batch-6)

- **Source:** audits/qa/2026-11-25-b3-batch-5-premerge-rerun.md, items 1-8. Facts checked only against lib/data.ts
  (getExactFee / formatExactFeeShort, spec counts, naac). No fee, rank, grade, salary, date or eligibility value was
  added. Every fix is a removal, or a neutral rewording that keeps only a fact the page already stated. Bulk edits ran
  as single-pass scripts (read all files, write once). Titles, seoTitle, metaDescription, tags, targetKeyword and the
  dead quickFacts field were not touched. 114 blog posts changed body text (110 published, 1 redirected, 3 drafts)
  and all carry updatedAt 2026-11-25 (corrected in round 2; round 1 said 106, a miscount).
- **1. Fee and spec superlatives ("cheapest", "most affordable", "lowest fee", "best value", "widest"):**
  - Why: most were false or unprovable. lib/data.ts publishes DDU Rs 52,500, Andhra 62,200, IGNOU 66,000 and
    Mangalayatan 67,000 (NAAC A+) below Galgotias 80,200, so "Galgotias is the cheapest NAAC A+ MBA" and "IGNOU is
    the cheapest" are wrong; CU BBA 1,31,250 < MUJ 1,44,000 < LPU 1,50,000, so "LPU is the cheapest of the three" is
    wrong; 65 MBAs, IGNOU BBA/BCA/MCA and Amrita BBA have no published fee, so any India-wide superlative over them
    is unprovable. State-level and category claims (Madras, Alva's, KSOU, Datta Meghe, Mizoram) have no fee in
    lib/data.ts to back them.
  - What: superlative dropped, the factual part kept (fee, grade, spec count). FAQs whose question was the
    superlative ("What is the cheapest online MBA/BBA/MCA/BCA/B.Com...") were deleted whole.
  - Counts: non-blog (page-content JSON, lib/content.ts, lib/data.ts, pairs.ts) 137 -> 8; lib/blog.ts 416 -> 129,
    of which 89 are in published body/FAQ text and every one is on the kept list below.
  - Kept (provable within a named set on the same page, or not a superlative claim): the Manipal trio (SMU Rs
    1,20,000 < MUJ 1,84,000 < MAHE 2,92,000; MUJ 14 specs > MAHE 9 > SMU 6); within-programme payment-mode
    "cheapest" (Amity BBA one-time 1,75,120 vs 1,99,000; Amity MBA one-time 2,07,000); generic advice naming no
    university ("the cheapest programme is rarely the best ROI"); "cheapest first" table sort labels;
    label-breadth "widest" (entrepreneurship labels, Finance label, General Management coverage, CU GM/Finance
    JSON); negations ("not the cheapest").
- **2. Pay claims:** blog pay superlatives 90 -> 24; non-blog 6 -> 0; non-blog LPA 15 -> 0.
  - Why: no approved source ranks careers by pay, and "salary premium" percentages had no source.
  - What: 9 pay-superlative FAQs, 4 in-body Q&A items, a details block and two schema FAQ blocks deleted;
    "highest-paying / highest salary / best-paid / salary premium" phrases removed from 30+ posts; two unsourced
    premium sections (marketing "Digital Premium", data science "GenAI and LLM Premium") removed whole.
    mba-finance-career-salary-scope-2026 and mba-data-science-analytics-career-2026: every LPA/CTC figure removed
    from body and FAQs (salary table columns dropped, figure sentences deleted, two FAQs emptied and removed,
    USD 2.6/27 billion, "grew 18 percent", "11M-plus data professionals" and "highest fintech adoption" dropped).
  - Left: 24 "highest package" lines are university-reported placement figures (Amity Rs 16 LPA, LPU 11.6 LPA,
    XLRI, IGNOU drive); they need a portal check, not a deletion, and are listed for a fact-check batch.
- **3. BITS:** "top-5 engineering" 5 -> 0 on the BITS spec JSONs. Why: no NIRF citation states it.
- **4. BVP:** NAAC grade in BVP JSONs A+ -> A++ to match lib/data.ts.
- **5. Market stats:** 16 -> 3 (IPL $10B, UPES Rs 2.5 lakh crore, CAGR and growth % removed). Why: unsourced. The 3
  left are detector hits with no number ("fastest-growing", "premium for senior BA roles", "most
  employer-recognised") in lib/content.ts certification lists.
- **6. DPU fintech:** "Choose DPU for the fee saving with NAAC A++" deleted (fee saving derived, not published).
- **7. Dr MGR HR:** Uttaranchal Rs 99,600 comparison figure removed from the heading.
- **8. Shoolini agri JSON:** "unique" removed.
- **Gate note:** check-blog-fees rose on two slugs after the edits. Amrita BBA: a reworded sentence had doubled the
  fee, so the whole sentence and the new "Rs 1,41,000 total fee" bullet were deleted. Cyber security: renaming the
  "by Salary Premium" heading re-classed "Rs 250 Cr per violation" as a fee; the unsourced figure was deleted.
  Baseline only went down.
- **Round 2 (QA FAIL F1-F10, audits/qa/2026-11-25-b3-batch-6-premerge.md):** all removals or one-token grade fixes.
  - F1 BVP self-grade, 11 -> 0 (12 strings across the 11 lines QA listed): "NAAC A+" -> "NAAC A++" where the
    sentence describes BVP. Why: lib/data.ts and the NAAC audit give BVP A++; round 1 fixed only some lines. Peer
    grades in the same files (Vignan, Galgotias, NIU, Sharda, Amity, Kurukshetra, Uttaranchal) are untouched.
  - F2 DPU fintech FAQ "Choose DPU if fee saving with NAAC A++ is the priority." deleted, 1 -> 0. Why: the saving is
    a derived gap, and it shipped in FAQPage JSON-LD after round 1 removed it from the body.
  - F3 lib/mba-seo-overrides.ts IGNOU intro: "most affordable UGC-DEB approved management degree in India" clause
    deleted, 1 -> 0; the sentence now ends at the fee. Why: DDU Rs 52,500 and Andhra Rs 62,200 are below IGNOU
    Rs 66,000 in lib/data.ts.
  - F4 Galgotias "second only to IGNOU" deleted from 4 MBA spec JSONs, 4 -> 0. Why: DDU, Andhra and Mangalayatan
    (A+, Rs 67,000) are all below Rs 80,200.
  - F5 best-online-bba-colleges FAQ "cheapest UGC-DEB valid BBA" deleted, 1 -> 0. Why: IGNOU has no BBA fee in
    lib/data.ts.
  - F6 mba-after-bsc-is-it-good-2026 FAQs: "(Rs 18-42 LPA range)", the "27 percent CAGR, USD 27 billion" stat and
    three role LPA parentheticals removed, 5 -> 0. Why: the same unsourced figures round 1 removed from the DS post.
  - F7 career-after-bcom FAQ "CA offers the highest salary ceiling" -> "CA has a very low pass rate", 1 -> 0.
  - F8 online-mba-salary-india-2026: the emptied CFA list item deleted, and the 7 sibling "Adds Rs X to Y LPA"
    figures in the same list removed (each item keeps its role target); H2 "Certifications That Add Premium"
    renamed. 8 -> 0. Why: no source for the premiums.
  - F9 pairs.ts derived savings and fee gaps, 23 -> 0: every "saves Rs X", "save Rs X", "Rs X more/cheaper",
    "below/above the lowest fee" and "Difference:" sentence deleted; verdicts now read "Budget matters". The
    published fees stay. Two were arithmetically wrong (SMU vs Amity, Amity vs LPU). Also two MUJ verdicts said
    "the lowest Manipal fee", false because SMU Rs 1,20,000 < MUJ Rs 1,56,400; reworded to "Budget matters" and
    "a lower fee than MAHE". Round 1 had wrongly kept the floor gaps.
  - F10 lib/content.ts, rendered fields, 13 -> 0: "35% of all MBA graduates", "Rs 60,000 Cr+ digital ad spend",
    "AI job postings grew 60% YoY", "Rs 10,000 Cr AI Mission", plus the one-pass sweep: "Roles grew 45% YoY",
    "45% YoY job growth" whyChoose item, "cyber attacks growing 60% YoY", "salary bump of 30-50%", "40% higher
    demand in 2026", "30-40% higher salaries", "40% more interview calls", "90% of banking ... roles", and the
    "Rs 1-3Cr+" comp in a role description. Left: salaryGrowth/salaryRange strings, which no component renders.
  - Gate tightened: the stale "ignou-online .tagline" entry was removed from data/string-truncation-allowlist.json.
    Round 1 shortened that tagline to 79 characters, so the entry matched nothing; removing it tightens the gate.
- Round 3 (lead, QA re-run FAIL at 6d228c8, audits/qa/2026-11-25-b3-batch-6-premerge-rerun.md): pairs.ts still had the derived
  "extra Rs 1,08,000" in an FAQ question and "(nearly half of Amity)"; deleted. "LPU is slightly cheaper" (MUJ is lower at both ends),
  "CU is slightly cheaper" (CU tops out at 2,38,000 above Amity 2,25,000) and "JAIN is more affordable" (JAIN runs to 2,98,000)
  are false on lib/data.ts; deleted. Every "MUJ bundles free Coursera Plus" line in pairs.ts contradicted lib/data.ts MUJ addOns
  (Coursera access is optional, Rs 3,999 a year, not in the fee; Rishi confirmed 13 Nov): the answers now state that, and the
  Coursera verdict items are dropped. MAHE Coursera claims dropped too (no record). Comma splice in lib/content.ts Digital Marketing
  overview fixed. 34 more "bundled/free Coursera" lines in lib/blog.ts and page-content remain for the next batch.

## 2026-11-25 · Vercel build cost: main-only builds and docs-only skip (branch chore/vercel-build-cost)

- **Source:** audits/vercel-build-cost-audit-2026-11-25.md. Build CPU was $8.23 of $11.51 this cycle (71.5%).
  Rishi approved both repo changes on 25 Nov.
- **1. Preview builds off:** vercel.json git.deploymentEnabled is now {"**": false, "main": true}. "**", not "*": the keys are minimatch globs and "*" does not match a slash, so "*" would miss every feat/ fix/ seo/ branch (QA F1).
  - Why: 7 of 19 builds in 11 days were Preview builds of work branches, on all three projects. Nobody uses
    preview URLs: qa-checker builds locally before merge and checks edifyedu.in after deploy.
  - Effect: pushing a feat/fix/seo branch no longer builds. Pushing main still builds production as before.
- **2. Docs-only pushes skip the build:** vercel.json ignoreCommand runs scripts/vercel-ignore-build.sh.
  - Why: 12 of 111 main commits since 8 Nov touched only audits/ or root .md files; when one was the push tip,
    Vercel rebuilt all ~2,338 pages to ship nothing.
  - Uses git diff --no-renames: with rename detection, moving a site file into audits/ listed only the new path and skipped the build (QA F2).
  - Rule: skip only if every file changed since VERCEL_GIT_PREVIOUS_SHA is under audits/, docs/, reports/,
    .claude/ or is a root-level .md. Any doubt builds (no previous SHA, SHA missing from the shallow clone,
    diff error, empty diff). Not a global *.md, because content/blogs/ holds .md files. Grep confirmed no
    build-path code reads audits/, docs/, reports/, .claude/ or a root .md.
  - Tested on real ranges: e5c612c..9f95f7a and b3b04f8 (docs-only) skip; 9a66f49..e5c612c, 9a66f49..9f95f7a,
    736d63e..199d859, empty SHA, unknown SHA and same-commit all build. content/blogs/*.md, scripts/README.md,
    public/llms.txt, package.json and vercel.json count as site files.
- **Still open (Rishi, Vercel dashboard):** disconnect Git from duplicate projects edify-next and edify-edu (~67%
  of Build CPU), and confirm edify-edu-dh2m uses the Standard build machine. Both are Vercel settings (rule 4d).
- **Undo:** git revert this commit.

## 2026-11-25 · B3 batch 5: QA advisories after batch 4 (branch fix/b3-batch-5)

- **Housekeeping:** work started 19 Nov and was committed 25 Nov after a usage-limit pause. The 27 blog posts
  whose body changed carry updatedAt 2026-11-25 (check-blog-updated-at); titles and metas are unchanged.

- **Sources:** audits/qa/2026-11-19-b3-batch-4-premerge.md and -premerge-rerun.md (advisories A1-A7),
  audits/verify/shoolini-university-online-2026-11-18.md, Q30/Q53/Q54 in QUESTIONS-FOR-RISHI.md, and lib/data.ts.
  No fee, rank, grade, salary, date or eligibility value was added. Every fix is a removal or a neutral
  rewording that keeps only a fact the page already stated. Counts are source-level, base 8af7d35 vs this branch.
- **1. /universities and homepage cards (A1 of the re-run), 125 cards printed raw ranges, 69 of them suppressed on the profile -> 0:**
  - Why: UniversityCard printed UNIS_SLIM feeMin-feeMax (MBA-led, ungated) whenever no programFee was passed.
    69 universities whose own profile says "Contact our counsellor" still showed a placeholder price on
    /universities and could on the homepage grid (59 of them the shared 60,000-2,00,000 placeholder).
  - What: new lib/card-fees.ts computes, on the server, formatExactFeeShort(getExactFee(u, programme)), the
    exact string the profile prints. app/universities/page.tsx and app/page.tsx became server wrappers; their
    client code moved unchanged to components/UniversitiesListClient.tsx and components/HomePageClient.tsx
    (5 em dashes in JSX comments became colons so the moved file passes the em-dash gate; no visible text).
    The card now prints only programFee and otherwise the counsellor line; the raw-range branch is gone, so
    no caller can print it. Listing default is the MBA fee (labelled "MBA total fees"); with a programme filter
    it is that programme's gated fee. EMI shows only beside a gated MBA fee, as on the profile's MBA tab.
    Hub callers (MBAHubClient, MBASpecHubClient, ProgramHubClient) already passed programFee and are unchanged.
- **2. Shoolini:**
  - QS claims, 22 -> 0 outside Q30 scope. Why: no approved source, and the blog lines said "QS 2025 #1",
    an edition that is not even Shoolini's own claim (its page says 2023-24, verify sheet row "QS and THE").
    What: removed from the review FAQ (lib/blog.ts ~29826, A2), the review body (stat tile, 3 sentences, a
    paragraph, a list item, a table cell, the Final Word line), 4 other posts, the pharma and business-analytics
    posts, the hub JSON (about, honestVerdict bullets), lib/content.ts MCA highlight, and the homepage brand tag
    ("NAAC A+ · QS #1 Pvt" -> "NAAC A+"). NOT touched: lib/data.ts highlights.rankings and the 'QS Ranked'
    approvals chip, because Q30 asks Rishi exactly that and its default is "lines and chip stay"; and the review's
    metaDescription ("QS #1 private"), frozen to 5 Dec.
  - Direct selling (A3/A5), 9 -> 0: "SEBI Collective Investment Scheme regulations, MCA direct selling
    guidelines 2021" (skills block), "SEBI and MCA regulations" (tldr, overview) and "regulatory framework
    under SEBI and MCA guidelines" (syllabus desc) removed; the 2021 rules are Consumer Affairs, not MCA, and the
    sheet records only subject-area names. Also removed the FAQ sentence claiming IRDAI/SEBI MFD rules are in a
    "core" Banking and Insurance subject (Banking and Insurance is a pickable subject area, not core).
  - Real estate RERA FAQ (A5), 1 -> 0: the answer listed legal course content not on the verify sheet. FAQ removed.
    The "\n\n\n\n" in about.body (A7) is now "\n\n".
- **3. Dr MGR derived ranges and gaps (A4, A6), 10 -> 0:** "Rs 1.36-1.41L" (7 places in 6 spec JSONs) is the
  feeMin-feeMax pair, which the profile does not print (getDisplayFee shows the programme fee only). Gaps
  "Rs 49,600 to Rs 54,600 cheaper" (HRM, marketing) and "Rs 36,400 to Rs 41,400 cheaper" (HRM) are derived. All
  deleted; the sentences now read "X is cheaper."
- **4. Kurukshetra "central university" (A6, Q54), 5 -> 0:** lib/data.ts has no type field and no verify sheet
  exists, so per the rule the word "central" was deleted, not replaced. "a state central university" now reads
  "a state university" (the word "state" was already there). The scholarship sentence ("state scholarship
  schemes applicable to central university online programmes") was deleted as unsourced, and "unique Rural
  Agribusiness" lost "unique".
- **5. Exclusivity claims (Q53), 139 -> 0 on the curated pattern set:** we cannot prove a negative across the DEB
  register, so "the only", "no other", "one of the rarest/only", "India's only", "nobody else offers", "fewer than
  five" claims were cut back to the factual part. Includes the named ones: Alliance ("a Business Analytics & AI
  track"; "Explicit AI focus"), JAIN/Amity (JAIN sentence deleted, since Q35 says JAIN does not offer the AI tracks;
  "Amity offers them"), CU aviation (FAQ, Quick Answer and the "Single university monopoly" paragraph), Amrita
  ("rarest thing on the list" and the false "almost no online-MBA provider carries a NIRF rank", 2 posts; 5 Amrita
  spec JSONs said "India's only NAAC A++ online university", false on our own data). 3 FAQs whose whole answer was
  the negative claim were removed (BVP Event, BVP Sports, IGNOU Services) and 1 "How rare is" FAQ (BVP Infrastructure).
  Left as is: claims scoped to a set we list ("in our index", "of the two", "in this grant"), and claims inside
  frozen metaDescriptions (insurance post "Only one Indian online MBA carries an insurance-only label"; Jamia
  Hamdard review "edge nobody else offers online"; Shoolini review "QS #1 private").
- **6. Salary premium wording (A3), 13 -> 0 plus the promise:** 12 whyChoose items in lib/content.ts SPEC_CONTENT
  (e.g. "Highest salary premium over general graduates, typically 2-3x", "command 25-40% salary premiums",
  "Entry-level cloud engineers earn ₹5-9L") and the Amrita AI JSON sentence "command significant salary premiums"
  removed. SpecializationGrid no longer promises "salary data" (salary was removed in batches 2 and 4). Not touched:
  /programs/mba/specializations/* (Q52), metaDesc strings that mention salary data (meta freeze), and the MBA hub
  line that links to those 7 Q52 pages, which still carry salary ranges.

### Round 2 (QA FAIL at eff1c32, audits/qa/2026-11-25-b3-batch-5-premerge.md)

Counts are source-level, eff1c32 vs the round 2 commit (scratchpad r2count.mjs). Same rule as round 1: removal
or neutral rewording only, no value added.
- **1. Card fee programme list, Mumbai and Madurai Kamaraj cards:** lib/card-fees.ts looped `u.programs`, which
  still lists MBA for two universities whose profile does not show an MBA tab, so their cards printed an MBA fee and
  EMI that the profile never shows. Why: the card must equal the profile. Now it loops
  `getResolvableProgrammes(u)` (lib/seo/safe-internal-links.ts), the list the profile renders. Loop on u.programs 1 -> 0.
- **2. Shoolini direct selling "DSA regulatory compliance (MCA 2021)", 1 -> 0:** Why: the 2021 direct selling rules
  are Consumer Affairs, not MCA, and the verify sheet has subject names only. QA's wording used.
- **3. Dr MGR fee leftovers, own fee 76 -> 0, fee-direction phrases 40 -> 0 (7 JSONs):** Why: Dr MGR's own fee is
  suppressed (getExactFee none), so any "cheaper / at a lower fee / wins on fee" line compares against a fee the
  page cannot show, and round 1's "X is cheaper." lines were the same claim without the number. Fee-direction
  sentences and clauses deleted, curriculum comparisons kept. The 6 spec pages get `metadata.factSweep` so the fee
  section renders from lib/data.ts (counsellor line), and their fees.body no longer types Rs 1,36,000 to Rs 1,41,000;
  the "fee difference between Rs 1.36L and Rs 1.41L" FAQ and the hero fee segment are gone. The main hub's fees.body
  sentence with Rs 1,41,000 and Rs 35,250 was deleted whole. Also "(higher accreditation)" and "wins on
  accreditation" against NIU (NIU is A+, same as Dr MGR). The built profile and MBA hub still printed the fee from
  lib/data.ts (description "Total fees: ₹1.41L.", forWho "an affordable NAAC A+ MBA (₹1.41L total)", tagline
  "| Total fees ₹1.41L"); those text fragments were removed too. The structured fee fields (feeMin/feeMax, the
  programDetails fees value) are untouched; they are the suppressed source the gates read and only reach the RSC payload.
  Touching those lines made check-em-dash see their two existing em dashes (tagline, description); both became
  a colon and a comma, and the tagline lost the unscoped "One of Chennai's top" (now "Chennai NAAC A+ deemed university").
- **4. Kurukshetra "a central government university", 1 -> 0:** Why: Kurukshetra is a state university and there is
  no type field or verify sheet for it. QA's wording ("at Kurukshetra University Online").
- **5. Broken rewrites from round 1, 2 -> 0:** BVP infrastructure "Bharati Vidyapeeth is one of them." lost its
  antecedent in round 1 and was deleted. The Jamia Hamdard bullet "If budget is below Rs 1.20 lakh:" was left empty
  when its fee was removed and Jamia's MBA fee is suppressed, so the whole line was deleted.
- **6. Unscoped exclusivity, QA set in the 7 listed files 30 -> 0; "extremely rare / no direct peer / no comparable
  peer / virtually no" across all page-content JSON 16 -> 1 (the 1 is Integral's "extremely rare on edifyedu.in",
  scoped to our index):** Why: we cannot prove a negative across the DEB register, and two of these contradicted our
  own pages (Symbiosis agri-ops "no direct peer" vs DPU Agri Business; UPES "Energy and Oil & Gas unique to UPES" vs
  BVP Infrastructure). Cut back to the factual part in BVP event, infrastructure and sports, Symbiosis agri-ops, UPES
  oil-gas and power, BITS strategy-consulting. Broadened sweep (QA list plus "central government university",
  "MCA 2021", "India's only") over all page-content JSON, lib/blog.ts, lib/content.ts and pairs.ts also fixed: ADB,
  BVP main hub, IIFT ("India's only Government of India institute"), Integral, JAIN AI-finance, HR-finance and ACCA,
  Kurukshetra, SASTRA ("not found in other online MBAs"), SMU healthcare and 5 SMU "(unique regional scholarship)",
  UPES main hub, Sharda SHRM, CU family business and CU marketing; 13 blog lines (UPES/NMIMS/Symbiosis "unique"
  table cells and list items, NIU SPSS, DY Patil WES "one of very few", MUJ BBA, GLA, Jamia Hamdard body); 2 pairs.ts
  FAQ answers. Also removed with them: BITS "one of India's top-5 engineering and science universities" (an unscoped
  rank) and "Consulting professionals earn among the highest salaries" (pay claim, item 7 class). Left as is:
  "central government university" for AMU, JMI and IGNOU (true, Acts of Parliament), generic uses ("unique ID",
  "not unique to the technical tracks", NE India "unique geography"), claims scoped to our index or to two
  universities, and the frozen Jamia Hamdard metaDescription "edge nobody else offers online".
- **7. Pay claims in lib/content.ts, 5 -> 2:** HR whyChoose "HR Analytics and HR Technology are the highest-paying HR
  sub-functions" and the Finance overview "Finance is consistently India's highest-paying MBA specialisation"
  removed, plus the same claim in the Finance hub intro ("the most popular and highest-paying" -> "the most
  popular"). Why: no source. The 2 left are BBA and B.Com lines (line ~345, ~619), outside the MBA scope; listed for
  the next batch.
- **8. /universities fee sort and Max Fees slider, raw feeMin/feeMax 5 -> 0:** Why: the list sorted and filtered on
  the ungated UNIS_SLIM range while the card printed the gated fee, so a card saying "Contact our counsellor" could
  be sorted as the cheapest or hidden by the slider. lib/card-fees.ts now also returns the gated rupees (min/max of
  the same ExactFee the card prints); sort and filter use them. A card with no published fee sorts last both ways and
  is never removed by the slider.
- **9. DPU Agri Business vs Symbiosis, 2 -> 0:** "Symbiosis at approximately ₹1,70,000 with NAAC A" and "DPU wins on
  NAAC grade (A++ vs A)" contradict lib/data.ts (Symbiosis A++, gated MBA fee ₹3,15,000-₹3,70,000). Figures and grade
  deleted, nothing substituted. The build showed the same defect on two sibling DPU pages (AI-ML and Business
  Analytics: "DPU holds stronger NAAC (A++ vs A)" against JAIN, which is A++ in lib/data.ts); deleted there too.
- **10. SMU Finance "most affordable", 6 -> 0:** Why: false on our own data (Galgotias A+ ₹80,200, Vignan A+
  ₹90,000). Superlative removed from tldr, about, comparisons, fees, FAQ and chooseIf; the Rs 1,20,000 and Rs 84,000
  figures stay as written. Same pass: Amrita AI "the strongest credential available in the online MBA space", "only 4
  central universities ... hold it" and "highest-demand MBA specialisation" removed, as QA advised.

### Round 3 (lead, QA re-run FAIL at 9f95f7a, audits/qa/2026-11-25-b3-batch-5-premerge-rerun.md)

- DY Patil spec pages compared DPU with LPU as "stronger NAAC (A++ vs A+)" and "NIRF #41 vs unranked". lib/data.ts holds LPU at NAAC A++,
  NIRF 31 and NIRF Management 44, so both claims were false. The "saves Rs 10,600 / 30,600 / 34,600 / 54,600" lines were gaps we
  computed ourselves. Each now states DPU at Rs 1,89,400 (its published total in lib/data.ts) and the shared grade, nothing more.
- The DPU finance page said NMIMS "does not hold NIRF rank", charged "approximately Rs 1,80,000" and lost to DPU on NAAC. lib/data.ts has
  NMIMS at NAAC A++, NIRF 52 and Rs 1,96,000 to Rs 2,20,000. Those sentences are cut to the brand point and "Both hold NAAC A++".
  JAIN "approximately Rs 1,80,000" and "slightly cheaper" are dropped too (JAIN is Rs 1,60,000 to Rs 2,98,000 in lib/data.ts).
- Sikkim Manipal spec pages called SMU "the most affordable NAAC A+ ... MBA in India". Galgotias (Rs 80,200) and Vignan (Rs 90,000) are
  A+ and cheaper on our own data, so the superlative goes. "Rs 84,000 net" was our own 70% of Rs 1,20,000, so it goes as well. The
  30% Northeast scholarship description itself stays; only the computed net figure and the superlative were removed. The two
  "most affordable ... from a Manipal Group institution" lines are scoped to three universities and stay.
- Lead, after the round-3 QA PASS: QA advisory A1 found one more "Rs 54,600 less than Amrita's AI MBA" on the DPU AI page,
  a gap we computed; deleted. SMU healthcare said "significantly cheaper for comparable NAAC A+ credentials" against Symbiosis,
  which is A++ in lib/data.ts; deleted.

## 2026-11-19 · B3 batch 4: QA advisory leftovers from batches 1-3 (branch fix/b3-batch-4)

- **Sources:** audits/qa/2026-11-19-b3-batch-2-premerge.md and -batch-3-premerge.md (advisories),
  audits/verify/vignan-university-online-2026-11-18.md, audits/verify/uttaranchal-university-online-2026-11-18.md,
  audits/verify/adichunchanagiri-university-online-2026-11-18.md, and lib/data.ts. No fee, rank, grade,
  salary or eligibility value was added. Every fix is a removal, a neutral rewording, or a switch to a value
  lib/data.ts or a verify sheet already holds.
- **1. Spec salary line:**
  - Why: every spec page printed "Salary: ₹6L – ₹25L per annum" (or the fallback "₹4L – ₹15L ... (experience-dependent)")
    from the per-spec salaryRange map in lib/content.ts and lib/improved-specs.ts. None of the 29 values has a
    source, and about 1,014 spec pages carried one.
  - What: components/UniSpecBody.tsx no longer renders specContent.salaryRange in the Curriculum block or in
    the "What career opportunities" FAQ (which also feeds FAQ schema). app/programs/[...slug]/page.tsx no
    longer renders salaryRange or salaryGrowth ("Source: AmbitionBox 2024" was typed, not checked). The data
    stays in lib/content.ts; nothing reads it on those pages now. Not touched: the hand-written
    /programs/mba/specializations/[spec] page, which has its own salary copy (separate item if wanted).
- **2. GatedContent fee strip:**
  - Why: the card printed u.feeMin/u.feeMax directly, so 59 profiles showed the shared placeholder
    "₹60,000 – ₹2,00,000" as an exact fee, plus 11 x 75,000-1,80,000 and 7 x 90,000-2,00,000. On 70 of 143
    profiles the rest of the page (getExactFee, which gates on getDisplayFee) suppresses that fee.
  - What: GatedContent takes feeLabel, the profile's own feeText(displayProgram) from programSchema, and shows
    "Contact our counsellor for current fee details" when it is null, the same line as the Total Fees tile.
    Its EMI strip now gets u.emiFrom only on the MBA tab, matching programmeEmiFrom and the profile FAQ.
- **3. "Fees: ₹0+" cards:**
  - Why: 18 universities have feeMin 0, and the "Other Universities Offering X" cards printed "Fees: ₹0+" for
    them (56 profiles have such a peer on some tab). /programs had the same fallback.
  - What: components/UniversityPageClient.tsx and app/programs/page.tsx print no fee line when feeMin is 0.
- **4. Vignan FeeBreakdown:**
  - Why: the generic block said "EMI available through lending partners" and "Study Material: Included
    (digital)". The Vignan sheet records no lender and no inclusion list (fee components are Q38).
  - What: FeeBreakdown.tsx has a NO_UNSOURCED_FEE_COMPONENTS set (Vignan only). For it the sentence becomes
    "Confirm the payment schedule with our counsellor before you pay." and the Study Material row is dropped.
    Other universities are unchanged (advisory A1 still stands for them).
- **5. Vignan MCA and BCA hirers and salary:**
  - Why: same as the MBA list removed in batch 3. The MCA list (TCS, Infosys, Wipro ...) and the BCA list
    (foundit, Google Cloud, AWS ...) have no source. avgSalary was already '' on both, so the "₹3L-₹9L" /
    "₹4L-₹14L" lines in the QA note came from an older build; the per-spec salary lines go with item 1.
  - What: lib/data.ts Vignan MCA and BCA topCompanies are []. TopHirers renders nothing for an empty list.
- **6. Shoolini "only" claims:**
  - Why: "the only UGC-DEB online MBA with Biotechnology / Food Technology / Real Estate / Direct Selling
    Management", "no other UGC-DEB online MBA offers this", "rarest", "one of only a handful" and "uniquely
    offers PAP". Nobody checked every other university's list, and the Shoolini sheet says Shoolini itself
    claims "first" for PAP, not "only".
  - What: 7 Shoolini spec JSONs (biotechnology, direct selling, food technology, marketing, real estate,
    retail, tourism): the "No direct peer" comparison paragraphs, the claim sentences, three "Is Shoolini the
    only ...?" FAQs and one chooseIf item are gone; two chooseIf items read "a UGC-DEB online MBA with X";
    "uniquely offers" reads "offers". lib/blog.ts: the "Only programme with Data Science in the title" list
    item is deleted and two "(the only programme with ... title)" parentheticals are cut. pairs.ts had none.
- **7. QS World on Amity BBA/MCA posts:**
  - Why: "QS World" had no source. The Amity verify sheet (rows 21-22) says remove the QS claim; qsRank 45
    itself has no approved source (Q26 open), and LPU has no verify sheet at all.
  - What: the first commit (5182f3f) relabelled the 17 occurrences "QS Asia". QA rejected that as a new
    unsourced claim, so the round-2 commit removes the QS item entirely: ", QS Asia" tokens are deleted from
    each accreditation list (inside fee sentences only the token goes), the "QS ... Rankings: Amity appears
    in ..." paragraph and the Approvals-table item are deleted, and the MCA table reads "WASC (USA), QAA
    (UK), WES" for Amity and "Not listed" for LPU. 0 QS mentions remain in amity-online-bba-fees-2026,
    amity-online-bba-review-2026, online-bba-degree-india-validity-2026, online-bba-programs-india-2026 and
    online-mca-amity-vs-lpu-2026. No title, seoTitle or metaDescription line was touched. Out of scope and
    left: the MUJ, MAHE and Shoolini (Q30) QS lines.
- **8. Derived fee gaps:**
  - Why: Rs 69,400 is Rs 1,99,000 minus an old LPU fee; "Rs 69,000 to Rs 81,560", "Rs 6,500", "Rs 34,000 to
    Rs 39,000" and "Rs 25,800" are also our subtraction, not a published figure.
  - What: online-mca-amity-vs-lpu-2026 (6 places: two FAQs, verdict, body, list item, closing FAQ) keeps the
    direction "lower fee" from lib/data.ts and drops the numbers; the list item is deleted. The "What is the
    fee difference?" FAQ keeps both published fees and loses only our "Difference: Rs 69,000 to Rs 81,560". Peer JSONs:
    arka-jain finance, dr-mgr finance and information-systems, kurukshetra hub comparisons.
- **9. UniHero eligibility tile:**
  - Why: every non-MBA hero typed "Grad + 50%" (MCA) or "10+2 + 50%" (UG), and MBA records with no
    percentage got "Grad + 50%": 395 hero tiles (378 non-MBA, 17 MBA) printed an eligibility no record holds.
  - What: UniHero reads programmeEligibility(u, program) (lib/seo/display-guards.ts). The tile shows "Grad +
    N%", "10+2 + N%", "(pass)" or "Graduation" only from that string, and is omitted when there is no record.
- **10. Generic Core Subjects on Uttaranchal and ACU:** no change needed. On base the hub renders only the
  syllabus-manifest _core (A9 removed SectionCoreSubjects). Uttaranchal's _core is its own published list
  (matches the sheet's OMBA-111 to 115 row), and ACU has no syllabus record, so its pages show the request
  card, which no longer says ACU "updates its curriculum each admission cycle". Confirmed in the build.
- **11. Vignan review:**
  - Why: "Physical exam centre may be required" contradicts the sheet (online proctored, MATCH). "NIRF 2024
    ... top 75" and the "Top 75 (2024)" tile are stale and name no category.
  - What: the con is deleted. The tile reads "NIRF Management: 101-125 band (2025)" and the sentence reads
    "NIRF 2025 places it at #70 in the University category and in the 101-125 band in Management", both from
    the sheet's NIRF rows. Title, seoTitle, h1Title and metaDescription untouched.
- **Side effect of item 8 (noted per QA A4):** removing "Rs 25,800" from the Kurukshetra hub JSON cleared the
  hub fee conflict, so the Kurukshetra MBA hub now renders QuickAnswers fee content ("costs ₹1,02,000 in
  total", a fee table, "5 specialisations for ₹1,02,000"). That figure comes from lib/data.ts through
  getExactFee, not from new copy. sitemap-lastmod was bumped by the gate.
- **Round 2 (QA report audits/qa/2026-11-19-b3-batch-4-premerge.md, FAILs T6, T7, T9 plus advisories):**
  - T9 regression: UniHero tested the 10+2 pattern before graduation, so records written for both levels
    ("Graduation for PG, 10+2 for UG") showed "10+2" on 37 MBA/MCA heroes. The level now comes from the
    programme: PG (M*/PG*) shows "Grad" only when the record mentions graduation/bachelor/degree, UG shows
    "10+2" only when it mentions 10+2/12th/class 12/higher or senior secondary; otherwise no tile. A record
    that names both UG and PG shows no percentage, because it does not say which level the figure is for.
  - T6: six more Shoolini exclusivity phrases in shoolini-online-mba-review body and FAQ answer ("unique to
    Shoolini", "unavailable at other UGC-DEB online MBAs", "the only affordable accredited online MBA", "No
    other accredited online MBA ... offers these combinations", "incl. unique", "tracks unavailable at any
    other UGC-DEB approved online MBA") were removed or reworded neutrally. Title and meta untouched.
  - T7: see item 7.
  - Dr MGR finance, HRM and marketing JSONs: "SMU is Rs 16,000 to Rs 21,000 cheaper" was our subtraction;
    the figure is gone and the sentence keeps the Manipal brand point.
  - Shoolini direct selling: the FAQ naming "MCA Direct Selling Guidelines 2021" and SEBI CIS rules as course
    content was deleted. The 2021 rules came from Consumer Affairs, and the Shoolini sheet records only
    subject-area names.
  - "₹0" on /universities cards (UniversityCard) and "From ₹0" on /programs: feeMin 0 now shows the counsellor
    line on the card (and no EMI), and /programs takes its "From" figure only from fees above 0, or shows none.
  - Profile EMI: the top Quick Stats tile and the Quick Facts row printed u.emiFrom on non-MBA tabs (33
    profiles), and the strip, tile and hint printed it beside the counsellor fee line (41 profiles). All four
    now use emiShown(): MBA tab only, and only when the profile shows an MBA fee.
- Round 3 (lead, after QA rerun FAIL): the /programs "From" figure is removed, not filtered. Taking the lowest
  non-zero feeMin printed "From ₹28K" on 6 cards, which is CCSU's fee that CCSU's own profile suppresses, and
  "From ₹31K", DDU's range floor. A cross-university cheapest figure is a derived superlative over raw fields
  that bypass getExactFee, so the card shows none. The per-university rows on the same cards also fell back to
  raw `feeMin+` when programDetails had no fee; that fallback is removed for the same reason.

## 2026-11-19 · B3 batch 3: Vignan verify sheet and NAAC snapshot (branch fix/b3-batch-3)

- **Sources:** audits/verify/vignan-university-online-2026-11-18.md (Vignan FIX and REMOVE rows) and
  audits/naac-audit-2026-11-19.md (snapshot rows for Vignan, SRM and Jaypee). Rows tied to Q37-Q41 were
  left alone. The Vignan MBA fee stays Rs 90,000 until Q38 is answered.
- **Vignan NAAC A+ (was A++):**
  - Why: the sheet and the NAAC audit both record A+. Every page printed A++, and the /programs tables
    printed "A++ valid to 2031-06-16", a validity date the snapshot does not support.
  - What: lib/data.ts naac, approvals, tagline and description; lib/data-slim.ts; data/fees-hub-data.json;
    data/naac-verified.json is now {A+, null}; the hub JSON, the 7 Vignan spec JSONs, peer spec JSONs that
    named Vignan A++ (Bharati Vidyapeeth finance and marketing, Kurukshetra x4), and the Vignan review, fee
    guides and BCA guides in lib/blog.ts. public/llms.txt was regenerated and has no content change: Vignan
    falls outside its top 25.
- **Derived EMI and fee arithmetic removed:**
  - Why: Rs 3,750 is Rs 90,000 / 24, the spec pages' "Rs 5,700 zero-cost EMI" and the hub's Rs 15,000 /
    Rs 7,500 lines are also Edify arithmetic on an unverified fee, and none is a Vignan offer.
  - What: emiFrom is 0 in lib/data.ts and lib/data-slim.ts. The portal's "EMI starting ₹2,900" is not shown
    on the profile because the shared EMI card and profile line would print fee / 6, 12, 24 and "no-cost"
    terms beside it. fees-hub-data carries emiFrom 2900 / "₹2,900/mo", which the sheet sources. The hub
    and spec EMI text now say "EMI starting ₹2,900" and that tenure, lender and no-cost terms are not
    published.
  - Peer gap figures computed from Rs 90,000 were removed (Arka Jain 18,500; Kurukshetra 12,000; Dr MGR
    46,000-51,000 and DSU 30,000 now read "cheaper"; Galgotias, SMU, IGNOU and Uttaranchal gaps and the
    1.7x/2x/2.1x/half-fee ratios on the Vignan spec pages). A direction was kept only where it holds at
    both Rs 90,000 and Rs 1,10,000.
- **Superlatives removed:** "cheapest", "most affordable", "lowest fee", "rare at this fee level" and sub-Rs 1
  lakh claims about Vignan in the hub, spec JSONs, Bharati Vidyapeeth peers and the Vignan, DSU and BCA blog
  posts. Why: they rest on the Rs 90,000 figure, which is not verified (Q38).
- **REMOVE rows applied:** WES recognition (hub JSON: tldr, about, approvals, sample certificate, comparisons, verdict); QS 151 (qsRank in lib/data-slim.ts); the
  Rs 4L-12L MBA salary and the hirer list (lib/data.ts avgSalary and topCompanies, spec JSON hirer lines);
  hub red flags 2-4; the hub coupon/scholarship text (now says the pages list no scholarship, commission
  sentence kept verbatim); the false "no NIRF Management rank" claim. Why: the sheet found none of these on
  the portal or the NIRF tables. The sheet sources NIRF 2025 Management 101-125, so the hub's one red flag
  and the ICFAI finance peer page now state that band, not a rank.
- **FIX rows applied:** officialUrl https://vignanonline.com (lib/data.ts only, not printed);
  assessmentWeighting 'not-published' (the exam split is not published); SC/ST 5% relaxation replaces the
  OBC wording; the delivery wording; the registration and yearly examination fee note under the fee plans;
  Kurukshetra peer pages now name Vignan's published BA and IT subjects instead of machine learning, big
  data, cloud and AI/ML; online.vignan.ac.in removed from the hub. The DEB line reads "Online mode, session
  2026-27" as plain text.
- **NAAC snapshot (Part B):**
  - SRM {A++, null} and Jaypee {A, null} in data/naac-verified.json. Why: the stored validity dates were not
    in the snapshot, so /programs printed "valid to" dates nobody verified, and JIIT showed A+.
  - Checked on next start: /programs/mba, bba, mca and bca now print Vignan A+, JIIT A and SRM A++ with no
    validity date.
  - lib/data.ts Jaypee comment updated to the NAAC list row (14-08-2025 r472, cycle 2, CGPA 3.10).
  - Blog copy that called JIIT A+ was corrected: the JIIT review one-line callout and the UP online MBA
    post (FAQ and table). The UP FAQ's "Seven"/"Four" counts were replaced with "These", because the A+ list
    already named eight universities and moving Jaypee changes both counts.
  - Not run: --refresh-naac, Supabase, scripts/sync-naac-from-official.js (Q48). Q42-Q47 stay open.
- **Not applied, and why:**
  - Elective renames (Information Technology; Healthcare and Hospital Management): spec names come from the
    xlsx via programs-manifest, prebuild would overwrite a manifest edit, and a lib/data.ts rename changes
    the URL. Needs a workbook edit.
  - MCA and BCA fee changes, fee components, feeVerifiedOn (Q38; the BCA figure on the sheet is a sum).
  - Spec count and missing electives (Q41), per-elective DEB (Q39), intake and last date (Q40), NAAC
    validity (Q37).
  - A visible DEB link on the hub needs a template change.
  - MCA and BCA salaries and hirers: outside this batch.
- **Detector (full static build, 2,335 pages; base 1ed2ea6 vs this branch):** Rs 3,750 114 hits on 33 pages
  to 95 on 29, none on Vignan pages (the rest are other universities' own figures); Vignan A++ 218 to 19, all
  19 attribute A++ to another university; Vignan cheapest 33 to 9, all naming Galgotias, IGNOU or Shoolini;
  Vignan Rs 5,700 25 to 0; Vignan WES 2 to 1 (Bharati Vidyapeeth's own WES FAQ); Vignan salary 11 to 0;
  "no NIRF Management rank" 1 to 0; JIIT A+ 14 to 13, every remaining hit attributes A+ to another
  university or is the JIIT hub saying its grade "is A, not A+". QS beside Vignan was 0 in base and is 0
  now (the qsRank field was not rendered in visible text).
- **Derived title change:** /universities/vignan-university-online "Vignan University Online 2026: Courses,
  MBA ₹90,000" to "...MBA ₹90,000, NAAC A+" (the template appends the grade when it fits). Meta
  descriptions changed A++ to A+ on 13 Vignan pages. No H1 changed. updatedAt bumped to 2026-11-19 on the
  10 posts whose content changed.

## 2026-11-19 · B3 batch 2: verify-sheet FIX and REMOVE rows for Amity, Uttaranchal, Shoolini, Adichunchanagiri, plus batch-1 leftovers (branch fix/b3-batch-2)

- **Sources:** audits/verify/{amity-university-online, uttaranchal-university-online, shoolini-university-online,
  adichunchanagiri-university-online}-2026-11-18.md (committed with this batch). Only FIX and REMOVE rows
  were applied. UNCLEAR rows and rows tied to Q24-Q32 were left alone (Amity NAAC, Amity spec pages and the
  "19" spec count that comes from them, QS Asia #45, the January 2027 intake, UU NAAC validity, Shoolini exam
  mode, Shoolini QS/THE, the ACU fee total, ACU spec pages).
- **Shared template claims removed for every university (A9 precedent).** Each was printed on every hub
  whatever the university publishes:
  - EMI plan cards (fee ÷ 6, 12, 24): our arithmetic shown as the university's offer. "Low monthly" card
    480 files to 0. The "Starting at" figure and the calculator link stay.
  - "Registration / Admission Fee: Included in total": 543 files to 0. ACU charges registration separately.
    ACU's published Rs 500 registration and Rs 3,000 a year exam fee now print as separate lines
    (`feeExtras`), never added to a total.
  - "80% of the Indian job market" red flag: 506 to 0. No source.
  - Generic "30–40% / 60–70%" assessment weighting: 1,304 to 0. It now renders only from a sourced
    `assessmentWeighting`, and the card is omitted otherwise.
  - "updates its MBA curriculum each admission cycle": 966 to 0. No university says this.
  - "Established N/A": 142 to 0. The tile is omitted when there is no year.
- **Salary (Part B item 7).** Every programme `avgSalary` in lib/data.ts was blanked: 407 non-empty values, 61
  distinct strings (QA count on the 1ed2ea6 base; the first draft of this entry said 252 and 57). The most common, "₹4L – ₹12L per annum", is the Excel importer's default
  (app/admin/excel-import/page.tsx). The rest are repeated templated ranges with no source on any record,
  and none of the four sheets found a salary on a portal. "Alumni report salaries" 1,207 files to 0;
  "₹4L – ₹12L" 1,069 hits to 0. Every renderer was already conditional on a value.
- **Non-MBA eligibility (Part B item 6).** New `programmeEligibility()` in lib/seo/display-guards.ts.
  A non-MBA page prints its own `programDetails[p].eligibility` or nothing. Before, the MBA line printed
  everywhere, so Galgotias BBA/BCA/MCA pages said "Graduation pass", which is false for a BBA. Programme
  eligibility was copied verbatim where a record already held it in text (Dr BR Ambedkar M.Com/MA/B.Com,
  Sri Siddhartha MCA, Saveetha B.Com). Galgotias non-MBA "Graduation pass" 14 hits / 11 files to 0
  (the one remaining hit is an MBA spec page). Known gap: the UniHero non-MBA tile still prints the typed
  defaults ("Grad + 50%" / "10+2 + 50%").
- **NIRF year on badges** (Amity sheet row 20): ApprovalBadges prints "(Uni 2025) #22" and
  "(Mgt 2025) #49", the same form as batch 1's Eng label. UniHero, QuickFactsCard and the profile tiles
  keep the category label and print the year after the rank ("#49 (2025)"). ApprovalsRow and
  RankingBadge print "NIRF #49 Management 2025". The year is set to 2025 for Amity and Shoolini. The
  label-and-value forms were placed so that check-nirf-category still sees the category beside the rank.
  The profile FAQ line "ranked NIRF #N in the University category" now reads "ranked at NIRF University
  rank #N" for the same reason. Before, that gate flagged it once the file was staged.
- **Amity:**
  - Why: the hub and profile printed our own products of the instalments (₹2,13,760, ₹2,25,200,
    ₹2,13,744, ₹3,29,200, ₹3,12,552). Amity publishes effective totals of ₹2,13,750, ₹2,25,000,
    ₹2,13,750, ₹3,29,000 and ₹3,12,560.
  - What: the feePlans totals now match; the review blog tables and mba-seo-overrides intro too. All five
    derived figures went from 20 files to 0. "under Rs 2 lakh" was removed from 8 spec JSONs (13 files to
    5; the 5 left are generic blog phrases not about Amity). "QS World" was removed from 2 spec JSONs and
    one blog line ("QS World rank #45"). 13 spec salary FAQs went. The hub JSON: no "19", no duplicate
    General Management, fees as published, the session line for 2026-27 (July session), no
    "among the first", ACCA as "9 ACCA paper exemptions", and Express Entry replaced with Amity's WES
    wording. "19 specialisations" was dropped from the tagline, blogs, compare FAQs, coupon page and peer
    JSONs (prose says "many", spec-count columns say 14, the count on Amity's specialisation tab).
  - Not done: the review metaDescription still says "19 specialisations". It is frozen to 2026-12-05 by
    check-protected-pages. The hub pill and compare tables count `specs` (19), which Q25 decides. The
    profile DEB table comes from the generated lib/data/ugc-deb-extract.json; a 2026-27 row needs the
    extract script, not a hand edit.
- **Uttaranchal:**
  - Why: "30% scholarship" is a marketed percentage. The EMI ₹4,317 was ₹1,03,600 / 24, and UU publishes
    ₹3,733. The forWho WES line, "est. 2011", red flags 2 to 4, and the weekend/48-hour line had no source.
  - What: labels now say "after scholarship". emiFrom 3733 in data.ts, data-slim and fees-hub. MBA feePlans
    adds the published annual ₹49,800 line and the ₹2,500 per semester exam fee note. established 2013,
    feeVerifiedOn 2026-11-18. The 9 JSONs, review blog and seo overrides were swept. The hub ugcDeb names
    the 2026-27 (July session) register row. The /universities profile card fee printed "₹100K – ₹1.5L";
    GatedContent now prints exact rupees. "UU 30%" 84 hits / 27 files to 17 / 8: every hit left is SMU's
    own Northeast scholarship or a generic sentence. 4,317 35 hits to 0.
- **Shoolini:**
  - Why: the spec JSONs said PAP was Rs 1,20,000 before placement plus Rs 30,000 after. Shoolini publishes
    Rs 1,34,300 during the course and Rs 23,700 after. They also said "India's only" where Shoolini says
    "first", printed 25%/35%/21% savings, and said "no exam fees". Blogs said the PAP fee was Rs 1,50,000.
    The EMI Rs 5,417 was Rs 1,30,000 / 24, and Shoolini publishes no amount. The 5-day immersion belongs to
    MBA Premium. The value add-ons are "any one", not all included.
  - What: the 9 full fee blocks were rewritten from the sheet. The split, "only", the percentages, and
    "Rs 1,30,000 with PAP" were fixed across 16 JSONs and 3 blogs. emiFrom 0. feePlans as published. The
    highlights heading reads "One free value add-on, as Shoolini describes it". The immersion item was
    removed, and the PAP item is now MBA only. The hub ugcDeb names the 2026-27 (July session) row.
  - Not done: "the only UGC-DEB online MBA with <specialisation>" claims (not sheet rows); QS lines (Q30);
    the spec rename Finance to Financial Management (it would move a derived title).
- **Adichunchanagiri:** emiFrom 4417 (published; was 6,187 with no source) in data.ts, data-slim,
  fees-hub and the review blog. feeExtras carries the registration and exam fees. Salary and hirers were
  removed.
  - Not done: the review blog's "₹1,50,000 all-in" sum uses Rs 2,000 / Rs 4,000 components (the sheet says
    Rs 500 / Rs 3,000). It is the post's premise and waits on Q31. The session line needs a content JSON
    ACU does not have.
- **Batch-1 leftovers:**
  - DSU spec JSONs: the derived gaps (Rs 30,000, 55,000, 80,000, 18,000, 69,400) now read without a
    number. One table cell in the Amity-vs-LPU MCA blog ("Amity costs approx Rs 69,400 more") lost its number too, but that post still carries the gap in four other places (MCA, outside these sheets; left for a later pass).
  - nmims-online-mba-review "SSODL costs Rs 1.19L more" and the Symbiosis JSON "Rs.1.19L less" now read
    without a number. The same review sentence also said Amity has no Management NIRF rank, which
    contradicts the sheet's MATCH row (#49 Management 2025). It now states both 2025 ranks.
  - BITS "0% interest": the BITS sheet row 27 does source it on bits-pilani-wilp.ac.in/mba/finance.php, so
    the fact was kept and the percentage dropped ("interest-free EMI option") in data.ts, the hub JSON and
    the review FAQ.
  - BITS review: "₹2,92,400 + ₹18,500 + ₹1,500 = ₹3,12,400" and the table rows ₹2,92,400, ₹3,10,900 and
    ₹1,66,200 were our sums. They were replaced by the published lines (Sem 1 ₹93,100, Sem 2-4 ₹73,100 each,
    total ₹3,12,400, admission ₹18,500, application ₹1,500). BITS 2,92,400 3 hits to 0.
- **Titles:** 0 `<title>` changes across 2,335 built pages (diffed against the 1ed2ea6 build). 3 meta
  descriptions changed (UU review, Amity hub, UU hub), all by dropping "30%" or "19".
- **Detector:** a visible-text detector (scripts, styles and comments stripped) was run on the 1ed2ea6
  build and on the final build of this commit. Each removal needle was proven on the 1ed2ea6 build, where
  it fired. "widest specialisation" fell from 8 to 4 files, none of them Amity. "DSU gaps" fell from 8 to
  4 files: the 4 left are 3 Kurukshetra and Vignan spec pages and the Amity-vs-LPU MCA blog, none of them
  DSU pages.
- **Gates:**
  - check-blog-fees: the BITS review table first raised its loose count from 4 to 5. The table's
    "Total Programme Fee" row was dropped, since the total is stated twice in the prose above it. The
    unverified count then fell from 2024 to 2023, and the gate lowered its own baseline.
  - check-blog-updated-at: updatedAt was set to 2026-11-19 on the 45 posts whose content changed.
    updatedAt is not a frozen field.
  - Every gate passed without --no-verify.

## 2026-11-18 · B3 batch 1: verify-sheet FIX and REMOVE rows for six universities (branch fix/b3-batch-1)

- **Sources:** audits/verify/{bits-pilani-work-integrated-online, galgotias-university-online,
  jain-university-online, symbiosis-university-online, dayananda-sagar-university-online,
  dr-dy-patil-vidyapeeth-online}-2026-11-18.md. Only FIX and REMOVE rows were applied. UNCLEAR rows and
  rows tied to open questions (Q8-Q23, Q8b, Q13, Q16-Q18, Q20-Q22) were left alone.
- **Shared changes:**
  - lib/data.ts gains `nirfEngYear` and `assessmentWeighting`.
    - ApprovalBadges prints "NIRF (Eng 2025) #N" when the year is set. A rank pill without its year let
      readers take an old or wrong-category rank as current.
    - SectionExams prints the published internal/external split, or says it is not published, instead
      of the generic "30–40% / 60–70%". That generic line contradicted DSU's and Symbiosis's own 30:70.
  - UniHero shows "Grad (pass)" when eligibility is a plain graduation pass. The default "Grad + 50%"
    invented a cut-off for Galgotias.
  - Derived EMI (fee / 24 and similar) was removed everywhere for BITS, Galgotias, Symbiosis, DSU and
    DPU (emiFrom 0). JAIN now shows its published Rs 6,917. These figures were Edify arithmetic printed
    as the university's offer.
  - Unsourced salary ranges and hirer lists were removed: BITS, Galgotias, JAIN and Symbiosis (both),
    DSU (both), DPU (hirers only; the salary waits on Q22). None matched anything the universities
    publish.
  - lib/data-slim.ts and data/fees-hub-data.json were kept in step. BITS NAAC in fees-hub was A+ and is
    now A++, the BITS region South is now North, and the DSU region Central is now South.
- **BITS Pilani WILP:**
  - Why: the hub said 50% eligibility with no work experience, "no mandatory campus visits", and a
    garbled "NAAC A++ not A++" red flag. It also showed a derived EMI of Rs 13,017.
  - What:
    - Eligibility now reads 60%, with work experience and current employment required.
    - The fee table shows the published lines: total Rs 3,12,400; Sem 1 Rs 93,100; Sem 2-4 Rs 73,100
      each; application Rs 1,500; admission Rs 18,500. No exam fee is published.
    - NIRF Engineering now carries 2025.
    - officialUrl and feeVerifiedOn are set.
    - In the JSON: the campus-visit claim, the garbled flag and the work-experience FAQ ("No") were
      corrected.
    - In the review blog: the "₹13,000-15,000" EMI is gone.
- **Galgotias:**
  - Why: the hub showed feeMax Rs 86,400, which the university does not publish. The real total is
    Rs 80,200. The hub also showed a derived EMI of Rs 3,342 and a 50% cut-off where the university asks
    for a graduation pass.
  - What:
    - feeMax is 80,200, with a feePlans table of the published components (tuition Rs 35,000 a year,
      exam Rs 4,000 a year, registration Rs 1,200, alumni Rs 1,000; never added up by us).
    - Eligibility now reads "Graduation pass".
    - Not applied: the spec rename to "Business Analytics & IT". check-string-truncation flags a name
      ending in "IT" (rule R3). Passing it needs an allowlist entry, which only Rishi can approve, so the
      rename waits for him. The hub JSON text that 0703326 changed to "Business Analytics & IT" was
      reverted to "Business Analytics" in the QA fixes, so the page matches the current spec name (Q33).
    - The EMI is removed from the review blog and from the mba-seo-overrides meta description and intro.
      The title is unchanged.
- **JAIN:**
  - Why: the hub listed 19 specialisations, including AI for Marketing, AI for HR and AI for
    International Finance. Their portal pages return 404, and the MBA page lists 16. The EMI shown
    (Rs 6,667) was derived, while JAIN publishes Rs 6,917.
  - What:
    - The three AI specs were removed from data.ts and data-slim.
    - The count is 16 in the JSON and in 10 blog posts.
    - The EMI is Rs 6,917 in data.ts, fees-hub and the blogs.
    - feePlans shows the four published tiers plus registration (Rs 2,500) and exam (Rs 3,000 a year)
      as extras.
    - Three peer spec JSONs no longer point readers to AI for Marketing or AI for HR.
  - URL effect: removing the three specs from lib/data.ts takes them out of getAllSpecs. As a result,
    /programs/mba/ai-for-marketing, /ai-for-human-resources and /ai-for-international-finance now
    resolve to the /programs/mba hub; url-canonical-map.json was regenerated by its own builder. These
    were cross-university directory pages whose only source was the JAIN record, so they listed tracks
    no university offers. The university spec URLs (/universities/jain-university-online/mba/ai-*) are
    unchanged.
  - Not done:
    - The fee range is unchanged (Q13).
    - The AI spec pages still resolve from the manifest. They are not noindexed or redirected (Q35).
      Their names are pinned by WITHDRAWN_SPEC_NAMES in lib/data/programs.ts, so title, H1 and meta stay
      as live, and getAllSpecsForProgram filters them out of the hub tiles and related-spec links.
- **Symbiosis SSODL:**
  - Why: the ranking badge "NIRF #11 (Management)" is SIBM Pune's rank, not SSODL's. An FAQ called
    University #24 a Management rank, and "WES Recognised" is not on the SSODL record.
  - What:
    - rankingBadge is now "NIRF #24 (University 2025)", and Eng #46 carries 2025.
    - WES is removed from approvals, the credentials SVG (the badge now reads NAAC A++, already in
      data.ts), the review alt text, and the IB spec FAQ.
    - The exam split is 30/70 as published.
    - Derived EMI is removed from the hub and three blogs.
    - nmims-vs-symbiosis no longer gives SSODL #11 or calls it "the highest Management rank".
      distance-mba-meaning had the same error and was fixed too.
  - Not done: fee instalments (Q16) and spec additions (Q17).
- **Dayananda Sagar (DSU):**
  - Why: the hub and the review blog called DSU NAAC A or A++. The grade is A+. The pages also listed
    specs DSU does not offer (such as Healthcare), claimed WES recognition, and showed a derived EMI of
    Rs 5,000.
  - What:
    - NAAC is A+ everywhere: the hub JSON, dsu-online-mba-review (12 spots, including "highest grade"
      claims), four other posts and three programme guides.
    - The spec text lists the 8 official electives, adding AI, Entrepreneurship and Supply Chain. No new
      pages were created.
    - The fee table is as published: total Rs 1,30,000; Sem 1 Rs 32,875; Sem 2-4 Rs 32,375; tuition and
      exam lines. The Rs 1,000 application fee is shown separately, outside the total.
    - WES is removed from approvals, the JSON and 8 spec JSONs.
    - officialUrl and feeVerifiedOn are set.
  - Not done:
    - The lib/data.ts spec name stays "Financial Management (FinTech Focus)". Renaming it changes the
      programme slug and redirects /programs/mba/financial-management-fintech-focus to the hub. The
      displayed name comes from the manifest anyway.
    - The spec-page name "Financial Management (FinTech Focus)" still renders. It comes from
      programs-manifest.json, which prebuild regenerates from the workbook. A hand edit was overwritten
      on build, so it was reverted.
- **Dr DY Patil Vidyapeeth (DPU):**
  - Why: the city was "Sant Tukaram Nagar", a locality, not a city. The FAQ claimed the certificate
    names the Online mode, but DPU says it does not. The hirer list had no source, and the EMI of
    Rs 7,892 was derived.
  - What:
    - City is Pune, in data.ts and data-slim.
    - The certificate FAQ now says the certificate does not show the mode.
    - The hirer list is removed.
    - The fee table shows the published semesters (Rs 50,000 / 50,000 / 45,000 / 44,400; total
      Rs 1,89,400).
    - The exam weighting is marked not published, with the old 30% removed.
  - Not done: the salary (Q22) and the edX variant (Q21).
- **Titles:** no title, seoTitle or h1 changed. Metadata changed only where a field is not frozen:
  - the nmims-vs-symbiosis metaDescription
  - the dsu-online-mba-review metaDescription
  - the jain-vs-amity metaDescription
  - the Galgotias meta description in mba-seo-overrides

  The jain-online-mba-review metaDescription still says "19 electives". It is frozen to 5 Dec by the
  protected-pages gate.
- **Blog fee gate:** removing the EMI wording uncovered two figures that the scanner had been reading as
  non-fee only because "EMI" sat next to them. The Maharashtra Symbiosis sentence now names SSODL, so
  ₹3,15,000 to ₹3,70,000 is checked against lib/data.ts and passes as MATCH. In nmims-vs-symbiosis, the
  derived ₹1.19L gap (3.15L minus 1.96L) is reworded without a number. 0703326 left more instances in
  that post: 6dc820d removed the 8 the first QA report listed, and the QA rerun fix removed the last, the
  "Fees Breakdown" H2. The same
  derived gap still appears in nmims-online-mba-review and in a Symbiosis peer line in
  symbiosis-university-online-mba.json; those are advisory and were not changed. The baseline only went
  down, by the gate's own auto-update.

## 2026-11-18 · B3 batch 1 addendum: QA fixes on 0703326 (branch fix/b3-batch-1)

- **Source:** audits/qa/2026-11-18-b3-batch-1-premerge.md (FAIL on F1, F2, F3).
- **F1 JAIN AI pages:**
  - Why: removing the three AI specs from lib/data.ts made resolveSpec fall through to titleCaseSlug, so
    the frozen-in-practice pages renamed themselves ("AI For Marketing"). The hub also still showed 19
    tiles under a "16" header, because tiles come from the manifest, not data.ts.
  - What: WITHDRAWN_SPEC_NAMES in lib/data/programs.ts pins the three live names, and
    getAllSpecsForProgram skips them, so hub tiles and related-spec links show only the 16 data.ts specs.
    The pages are not noindexed or redirected; that waits on Q35.
- **F2 sweep (claims the six sheets mark false, left in other files by 0703326):**
  - DSU NAAC A++ / "highest grade" is A+ in 8 DSU spec JSONs and 5 blog posts (6dc820d), plus 3 more posts
    and 1 BITS spec JSON in the rerun fix (see below). Group lines like "All are NAAC A or A++" now
    include A+. Galgotias "NAAC B++" in DSU spec JSONs is A+, per data.ts.
  - DSU invented EMI (Rs 5,000-6,000) and Rs 32,500/sem are gone from spec JSONs and the review. The
    review hero shows the published Semester 1 Rs 32,875, and the count is the sheet's 8 electives. The
    "thin syllabus" claims were removed. A second "Per Semester Rs 30,000" hit QA listed is in the SMU
    review, where it is correct, so it was left.
  - SSODL "NIRF Management 11" (SIBM Pune's rank) is now University #24 in 7 places across 6 posts.
  - nmims-vs-symbiosis: the SSODL salary and WES claims are removed; online-mba-with-placement salary
    cells for Symbiosis and BITS read "Not published".
  - DPU: derived EMI ~7,890, per-semester 47,350 in the fee guides, the 11-14% interest row, and the
    ₹2,500/month EMI in every DPU spec JSON are removed. DPU offers No Cost EMI with no monthly figure.
  - JAIN "20-plus", "20+", "18 (highest in India)", "17+" and the coupon "19" counts are 16, and the
    removed AI tracks are gone from 6 peer JSONs. In 6dc820d only the third jain-vs-lpu FAQ in pairs.ts
    was fixed; the other pairs.ts lines and the /programs/mba "19" were fixed in the rerun fix (below).
  - The BITS review FAQ no longer sums semesters into ₹2,92,400. The 6dc820d wording added the one-time
    fees with "plus" and double counted them; the rerun fix gives only the published semester lines.
  - Galgotias finance JSON: WES removed.
- **F3:** the profile and gated fee card printed "EMI ... partner banks" text when emiFrom is 0. They now
  print a counsellor line with no EMI figure, so the card is never empty and no EMI is implied.
- **Advisory:** the gated Total Fee prints one figure when min equals max (was "₹80K – ₹80K").
- **Left in place (advisory, not on any sheet):** BITS review sums outside the FAQ, DPU "effective fee
  ₹1,79,400", and derived rupee gaps in DSU spec JSONs. A fee-comparison interest row names an ambiguous
  "DY Patil University"; that post 308-redirects. (₹47,350 was fixed in the rerun fix below.)
- **Blog fee gate (QA round):** two posts went up by one loose figure. Both were fixed by correcting
  copy, not by touching the baseline or allowlist:
  - mba-hr-management: the tier line now reads "NAAC A or above". ARKA JAIN is NAAC A, so "A+ or A++"
    would have been false. The rewording also lets the scanner see the next "MBA" again.
  - online-mba-entrepreneurship: removed the unsourced "₹1,65,000 to ₹1,96,000" mid-range, because no
    listed university charges ₹1,65,000. It passed before only because a nearby "per semester" hid it.
- **Frozen:** jain-online-mba-review metaDescription still says "19 electives" (protected to 5 Dec).

## 2026-11-18 · B3 batch 1 addendum 2: QA rerun fixes on 6dc820d (branch fix/b3-batch-1)

- **Source:** audits/qa/2026-11-18-b3-batch-1-premerge-rerun.md (FAIL on R1, R2, R3 and the BITS FAQ).
- **R1 DSU A+:**
  - Why: DSU is A+ in lib/data.ts and on the sheet. Four rendered places still said A++, and my first
    sweep's needles did not catch table cells.
  - What: A++ is now A+ in mba-fees-india-complete-guide (only "A++" changed, so the fee sentence stays
    verbatim), and in the DSU rows of the galgotias and shoolini review tables. In the BITS
    digital-transformation spec JSON, "DSU Digital Marketing MBA ... (NAAC A++)" named a track DSU does
    not offer. It now names a real elective from the sheet (Marketing Management) with A+ and drops the
    derived "less than half the cost". QA rerun 2 found the same claim in the peer-comparison body
    (line 58, "vs DSU Online MBA Digital Marketing ... DSU focuses specifically on digital marketing"),
    which this addendum had missed; the lead fixed it the same day to name the Marketing Management
    elective, dropped the "focuses on digital marketing" and "better pure value pick" lines, and
    corrected Alliance from NAAC A to A+ in the next paragraph to match lib/data.ts.
- **R2 JAIN:**
  - Why: the jain-vs-lpu and amity-vs-jain compare pages and /programs/mba still said 19 and named AI for
    Marketing and HR, which JAIN no longer offers.
  - What: pairs.ts and MBAHubClient say 16 and name only AI for Finance and Data Science and Artificial
    Intelligence. "Both offer 19" was true for neither side as written; the line now states JAIN's 16 and
    keeps Amity's Insurance and Hospitality tracks, which are in lib/data.ts. It no longer gives an Amity
    count, because none was verified in this batch.
- **BITS FAQ:**
  - Why: Semester 1 (₹93,100) already contains the one-time fees, so adding them with "plus"
    contradicted the ₹3,12,400 total.
  - What: the FAQ now lists only Semester 1 ₹93,100 and Semesters 2 to 4 ₹73,100 each. The same post's
    quick-answer line said "₹73,100 per semester across four semesters, plus" the one-time fees. That
    adds up, but it contradicts the published Semester 1 figure, so it now gives the same semester lines.
- **R3:** the nmims-vs-symbiosis H2 now reads "What Does the Higher Symbiosis Fee Buy You?" The post is
  not protected, and no title, H1 or meta changed.
- **Advisories:**
  - The profile no-EMI line printed internal abbreviations (BPWIL, DDPVP, GUO). It now omits the name.
  - The /universities listing card (UniversityCard) prints one figure when min equals max.
  - DPU ₹47,350 was an average of the published semesters (1,89,400 / 4). The 4 spec-roundup tables now
    show "₹44,400 to ₹50,000". In the dy-patil review, the table shows 50,000 / 50,000 / 45,000 / 44,400
    and the admission step shows Semester 1 at ₹50,000, all as published.
  - Not changed: lib/data/syllabus-manifest.json still holds a DPU "Semester ₹47,350; EMI ~₹7,890" string
    in 15 records. It is not rendered, and the file is generated.
- online-mba-supply-chain-management updatedAt was bumped to 2026-11-18. check-blog-fees is unchanged at
  2024.

## 2026-11-18 · D4 addendum: QA fixes on ccf74ce (branch only)

- **Why:** pre-merge QA (audits/qa/2026-11-18-d4-fees-premerge.md) failed ccf74ce. The peer sweep had
  covered Sharda, JIIT and Alliance but not NIU, so 25 typed "Rs 97,600" claims for NIU still rendered
  on 11 peer spec pages. Some gaps derived from old figures survived. Two posts printed a JIIT semester
  split the university never published. One post gave NIU a 25% early-bird scholarship with no source.
  The shared EMI card printed fee / 6, 12, 24 next to the published EMI: Alliance Rs 7,250 under a
  published Rs 8,700 minimum over 20 months, and JIIT the Rs 7,292 this item set out to remove.
- **What:**
  - 11 peer JSONs: NIU Rs 97,600 to Rs 1,18,000, applied only where NIU or Noida International is the
    nearest preceding university name in the sentence (25 replacements). Claims derived from 97,600 were
    reworded without a number:
    - "NIU is Rs 7,600 more" and "NIU at Rs 97,600 is Rs 4,400 cheaper" (Kurukshetra is Rs 1,02,000)
      now read "NIU costs more".
    - "Rs 38,400 to Rs 43,400 cheaper" now reads "NIU is cheaper".
    - "sub-Rs 1 lakh option", "under Rs 1 lakh" and "nearly half the fee" were removed.
    - Integral: NIU now costs more than Integral (Rs 1,10,000), so NIU left the two "lowest cost" budget
      sentences.
  - Derived gaps:
    - DSU AI "At Rs 1,75,000, it costs Rs 55,000 more than DSU" and DSU BA "Rs 55,000 cheaper": number
      removed.
    - Vignan HRM and healthcare "Rs 64,500 less": number removed.
    - Uttaranchal digital marketing and HR "nearly 2x" for JIIT: reworded to "a higher fee". The DPU
      "nearly 2x" lines are not D4 and stay.
  - lib/blog.ts:
    - The JIIT per-semester cell "₹43,500–44,500" in the HR and data-analytics posts now reads
      "Not published".
    - "Chandigarh and NIU both offer 25% Early Bird scholarships" now reads "Chandigarh offers an Early
      Bird scholarship". CU's early bird is sourced in lib/data.ts feeBreakdown; the percentage was
      dropped as the coordinator directed.
  - components/EMIPlans.tsx: the fee / 6, 12, 24 grid and its "indicative" line are skipped when the
    programme has a published feePlans table. The "Starting at" line and the calculator link stay, so
    the card is never empty. 9 MBA hubs lose the grid: Amity, MUJ, SMU, Symbiosis, NMIMS, MAHE, Bharati
    Vidyapeeth, Alliance and JIIT.
  - lib/fee-plans.ts: an EMI row (instalment, no total) shows a blank Total cell instead of "Not
    published", matching the discount column. This affects the MUJ, Alliance and JIIT EMI rows.
  - data/fees-hub-data.json: Alliance "₹9K/mo" became "₹8,700/mo" and JIIT "₹6K/mo" became "₹5,850/mo".
    The file is hand-maintained, with no generator.
  - The NIU and Alliance verify sheets gained Resolution sections. The profile discount block in
    UniversityPageClient.tsx was left alone, as another branch changes it.

## 2026-11-18 · D4: MBA fees for NIU, Alliance, Sharda and JIIT (branch only)

- **Why:** the D4 verify sheets (audits/verify/*-2026-11-16.md) found four MBA records out of line with the
  universities' own pages. NIU and Alliance hubs showed the counsellor line because getExactFee had no
  exact figure (no programFees, no feePlans), while their spec JSONs and blogs typed old prices (NIU's
  unverified Rs 88,500 early-bird; Alliance Rs 1,75,000 and a Rs 37K-1.5L range). Sharda carried
  1,40,000-1,54,500 and an EMI of 5,833 derived from the wrong fee; the university publishes Rs 1,50,000.
  JIIT's total was right, but copy typed Rs 1,82,000, a Rs 1,500 exam fee and an EMI of 7,292 that was
  Edify's own 1,75,000 / 24, not the published Rs 5,850. Readers saw two or three prices for one programme.
- **Sources:** NIU and Alliance from the D4 brief (16 Nov); Sharda and JIIT from Rishi's answer on 18 Nov
  (QUESTIONS-FOR-RISHI Q3-Q5), shardaonline.ai/programs/sharda/mba/ and the JIIT brochure p. 31.
- **What:**
  - lib/data.ts: NIU MBA 1,18,000 (29,500 a semester, 59,000 a year, Rs 1,100 application separate, exams
    included, EMI 0); Alliance 1,74,000 (43,500 a semester, Rs 1,000 registration separate, no-cost EMI
    8,700 x 20 months); Sharda 1,50,000 (37,500 / 75,000; Rs 500 registration and Rs 3,500 a year exam as
    separate extras, never added; EMI 0); JIIT 1,75,000 all-inclusive, EMI 5,850 (tenure not stated).
    Each has programFees.mba and feePlans.mba, so the hubs print the exact fee and the plan table.
    feeVerifiedOn 2026-11-16 (NIU, Alliance) and 2026-11-18 (Sharda, JIIT). NIU programFees.mca untouched.
  - Mirrors: lib/data-slim.ts and data/fees-hub-data.json. The Sharda drift entry left
    data/fee-verification-allowlist.json (tightening; verify-fees passes without it).
  - Page-content JSONs: own spec pages swept the batch 3.1 way (typed fees, EMI, discounts and derived
    gaps out; fees.body is the standard reconfirm line). Hubs rewritten to the new totals; Sharda and JIIT
    hubs lost the Rs 2,500 template EMI, the Rs 43,750 instalment and the "highest fee in this batch"
    superlative. 44 peer spec/hub JSONs that quoted these four now carry the new figure (Sharda 1,50,000,
    JIIT 1,75,000, Alliance 1,74,000), matched only when the nearest preceding university name in the
    sentence is the target. Rupee gaps derived from the old figures (e.g. "Sharda is Rs 45,500 cheaper",
    "Rs 36,400 premium", "nearly 2x") were reworded without a number rather than recomputed.
  - lib/blog.ts: 13 posts. NIU review moved off the 88,500 price onto 1,18,000; JIIT review lost the
    unpublished semester split and Rs 1,500 exam column; Sharda MBA figures corrected in 7 posts (two
    "NAAC A++" for Sharda corrected to A+ per lib/data.ts; Sharda dropped from the JAIN review's "under
    Rs 1,50,000" list). Lists that the fee scanner could not attribute now name "Noida International
    University" and "Alliance University". updatedAt bumped on every touched post.
  - data/blog-fee-baseline.json ratcheted down by the gate (2040 to 2026). No allowlist entries added.
- **Gates:** pre-commit hook, tsc and next build all pass; no gate weakened.
- **Left open:** Alliance spec JSONs say NAAC A in places while lib/data.ts says A+; the JIIT hub says
  NAAC A in the TL;DR and A+ in about/comparisons; BVP Rs 1,60,000 in the HR blog lists is unverified;
  "Chandigarh and NIU both offer 25% Early Bird" in the HR blog FAQ is unverified; Chitkara finance says it
  "sits between" Sharda and MUJ at Rs 2,00,000, which was already false. UniversityPageClient prints a
  generic EMI line when emiFrom is 0. Alliance's EMIPlans card adds template 6/12/24-month figures.
  JIIT's EMIPlans card likewise prints 29,167 / 14,583 / 7,292 (fee / 6, 12, 24, labelled indicative) under
  the published Rs 5,850; that is the shared template, not changed here.
- **Titles (decision, flagged):** the hub, university and spec templates put the exact fee in the title
  once getExactFee returns one (the 2026-10-27 fee-led rule). So NIU, Alliance and Sharda pages change
  title on deploy: Alliance and Sharda MBA hubs to "... Online MBA Fees 2026: Rs X", the three university
  pages to "... Courses, MBA Rs X", and their spec pages gain ": Rs X". JIIT titles do not change; the
  NIU and JIIT hubs keep review-owned titles. No title was edited by hand and no hold was added; this
  conflicts with the site-engineer "no title changes" rule, so the merge decision is left to QA/coordinator.

## 2026-11-16 · VIT Online exams at centres (live)

- **Why:** the exam-mode verification (audits/exam-mode-verified-2026-11-16.csv) found VIT's own MBA page
  says "The Final Assessment Test (End term examination) will be conducted in centres in offline mode" and
  that learners "may be required to travel to the examination centre allotted to them". Every VIT page told
  readers exams were "from home, no exam centre visit", the same error BITS had.
- **What (cf47775, merged a6d3771, own deploy):** lib/data.ts vit-university-online examMode 'Online' to
  'Exam Centre'; the templates already branch on it (lib/exam-mode.ts). The MBA hub's FAQ 5 typed "All exams
  are online and proctored. No mandatory campus visits are required." and now says end-semester exams are
  in person at designated centres. exams.body and classes.body in the same JSON say online, but the hub
  never renders them; left alone. VIT has no spec JSONs.
- **Live (ij0gbcu2d):** the VIT MBA hub shows the in-person line 6 times (FAQ 5, exam section, assessments
  tile, template FAQs) across three fresh fetches; the university page FAQ says the same; neither page has
  "from home", "No exam centre visit", "No travel to exam centre" or "All exams are online". The About
  sentence "delivered ... with no mandatory campus visits" is about teaching and stays. UPES control still
  shows the Online template; sitemap 2,301.

## 2026-11-16 · Batch 3.4: hub fee text matches the top fee, BITS exams at centres (live); red flags (branch only); exam-mode audit

- **Why:** the 3.3 audit found programme hubs whose TL;DR and FAQs typed a fee the top section did not
  show: placeholder ranges beside an exact fee (Andhra, SASTRA, IGNOU), LPU's ungranted Rs 1,82,800, and
  fees typed on 14 hubs whose top hides the fee because it is unverified. A reader saw two prices on one
  page. Separately, BITS WILP carried examMode 'Online' (the importer's default for all 143 records), so
  the templates told BITS readers exams were "from home, no exam centre visit". BITS's exam-centre page
  lists centres across India and allows online exams only outside India.
- **What (d55afb9, merged 1a2dcb0, live):**
  - 28 hub JSONs, TL;DR and FAQs only: every figure is now the hub's getExactFee value, or "talk to our
    counsellor for the current fee" where the top hides it (Alliance and NIU included; their lib/data.ts
    entries untouched). Unrendered fields (about, fees, comparisons, hero, exams) left alone.
  - The 25 visible audit figures plus 40 more the gate found: the templated "EMI starts from Rs 2,500
    per month" on 9 hubs (their emiFrom is not 2,500), "instalments of approximately Rs X each" derived
    from totals, "under Rs 1.5 lakh" style budget claims (false for LPU and Amrita), JAIN's unlisted
    slabs and Rs 12,781 EMI, Symbiosis's semester split and Rs 55,000 concession, DPU's Rs.1.89L, and
    Amity's Rs 1.15L-2.25L in two comparison FAQs (now lib/data.ts: Rs 2,07,000 to Rs 2,25,000).
  - Shoolini left as is and allowlisted: its sticker-plus-scholarship TL;DR matches shoolini.online.
  - New pre-commit gate scripts/check-hub-fee-text.mts. A figure in another university's comparison
    passes only when it equals that university's own getExactFee values. Its self-test replays the 25
    audit figures (25/25 caught). Its salary skip is narrower than the audit's SALARY rule, which also
    skipped "starts from Rs" and so let the Rs 2,500 EMI line through.
  - BITS examMode 'Exam Centre'. lib/exam-mode.ts; SectionExams, SectionClasses, the hub FAQ, the spec
    FAQs and the university FAQ branch on it instead of printing "from home" for every university.
- **Live (1a2dcb0):** AMU, JMI, SASTRA, IGNOU, LPU and Alliance TL;DR and FAQs read correctly; Shoolini
  unchanged; BITS hub and university page show "in person at designated exam centres", BITS finance
  spec shows its own in-person FAQ, no "from home" line on any of the three; UPES control still shows
  the Online template; sitemap 2,301.
- **Found by the live check (66df939, merged 9a5f2e8 as its own deploy, live 16 Nov):** fee ranges were still
  rendered in hub red flags (SASTRA, Alliance, Assam Don Bosco, JMI, SRM IST, JAIN). Rewritten, and the
  gate now covers redFlags.flags, ugcDeb.body and abcId.body. JIIT's red flag allowlisted (part C).
- **Part B (audit only):** audits/exam-mode-audit-2026-11-16.md and .csv. None of the 17 flagged
  universities has an own-exam in-person claim: 20 hits are a templated "in-person teaching" red flag,
  5 are "Psychology in Personnel". The 9 own-exam claims (Assam Don Bosco, UPES) say online proctored;
  Assam Don Bosco's is the same template that was wrong for BITS, and no portal confirms either.
- **Red flags live (9a5f2e8):** on the SASTRA, Alliance, Assam Don Bosco, Jamia Millia, SRM IST and JAIN
  MBA hubs every figure in the Red Flags block equals the hub's top fee, or there is none (counsellor-line
  hubs); the rewritten sentences are on each page; Shoolini unchanged; sitemap 2,301.
- **Exam-mode verification, 31 serviced universities (audit only):** audits/exam-mode-verified-2026-11-16.md
  and .csv. VIT's own MBA page says the end-term exam is "conducted in centres in offline mode", so its
  'Online' is wrong the same way BITS's was (not changed yet). 22 confirm online, 1 ambiguous (Shoolini), 7
  state nothing. Draft "talk to our counsellor for how and where exams are held" wording for unverified
  universities is in the summary; it ships after the 28 Nov check.
- **Lesson:** "rendered" was defined from the 3.3 audit (TL;DR and FAQs) and the live check found a
  third rendered block. Verify the page, not the field list.

## 2026-11-14 · Batch 3.3: BITS WILP and Bharati Vidyapeeth MBA fees (live); hub fee contradiction audit (branch only)

- **Why:** the 3.2 audit traced 108 MISMATCH figures to two universities whose data Rishi had already
  confirmed. BITS pages typed Rs 2,98,400, a total derived from stale parts (Rs 70,100 a semester,
  Rs 16,500 admission) that was never on the portal (lib/data.ts comment, 14 Sep). The BITS hub typed a
  templated "Rs 75,000 to Rs 1,80,000". Bharati pages typed Rs 1,60,000 and the hub "Rs 1,34,000 to
  Rs 1,60,000". The hub TL;DR therefore disagreed with the fee printed above it.
- **What (f637cd2, merged 3b1b1ab):**
  - BITS, 10 JSONs plus the Aligarh hub: every total set to Rs 3,12,400. lib/data.ts has no BITS fee
    plan, so the stale part-fee lists and the "This includes ..." FAQ sentences were removed rather than
    rewritten with the portal's Rs 1,500 / 18,500 / 73,100 parts.
  - Price gaps worked out from the old total ("about Rs 78,000", "Rs 1,09,000 cheaper", "Rs 73,000
    cheaper") lost their numbers. On the hub, the Rs 4,000 EMI built on the fake range lost its figure,
    and "similar fee range" with VIT now reads "at a lower fee".
  - BITS in blogs: the 1-year MBA post's "Rs 3.5 to 5 lakh" (meta, FAQ, table, list) became Rs 3.12 lakh,
    and BITS left the "₹1.75 to ₹3 lakh" list in best-online-mba-colleges.
  - BITS review post: the wrong "effective total of ₹3,15,000" now reads ₹3,12,400. The unsourced fee
    history (₹2,84,000 in 2024, ₹2,97,000 in 2025) and the "2027 cohort will pay ₹3.10 lakh+" forecast
    were removed. The post's own ₹73,100 / ₹18,500 / ₹1,500 breakdown matches the portal and stays.
    updatedAt was bumped to 14 Nov.
  - Bharati, 14 JSONs plus Amet, Chitkara and Integral: Rs 1,78,000, with "Rs 1,68,000 if paid in full
    upfront" on fee lines (feePlans rows).
  - Claims the new total made false were rewritten: "Rs 15,000 cheaper than Alliance / UPES", "wins on
    fee", "below premium peers like Alliance". Derived gaps lost their numbers. The hub's Rs 2,500 EMI
    (data emiFrom is 5,375) lost its figure.
  - The Pune post's "Rs 1.20-1.50 lakh" became Rs 1.68-1.78 lakh. That post and
    best-online-mba-colleges got updatedAt 14 Nov; check-blog-updated-at required the second.
  - NIU, Sharda, Alliance and JIIT figures were not touched (Rishi is confirming their all-in fees).
- **Re-run of the 3.2 spec audit on the 23 touched spec pages:** MISMATCH dropped from 141 to 33, and
  MATCH rose from 110 to 253.
  - Across all 219 pages, BITS- or Bharati-attributed MISMATCH went from 108 to 1, and that one is DPU's
    Rs 1,89,400 misattributed to BITS.
  - Of the 33 left in touched files, 30 are NIU, Alliance and Sharda figures, held for Rishi. The other 3
    are attribution misreads.
  - All-page MISMATCH: 371 before, 263 after.
- **Live (deploy q0hwv709w, Ready 12:08 UTC, ?cb=):**
  - The BITS hub's top fee and TL;DR both read Rs 3,12,400. The Bharati hub's top and TL;DR both read
    Rs 1,78,000 / Rs 1,68,000.
  - 3 spec pages each (BITS finance, business-analytics, fintech; Bharati marketing,
    international-business, infrastructure) plus Chitkara pharma carry the new figure and no stale one.
  - BITS review: no ₹2,97,000 / ₹2,84,000 / ₹3.10 lakh, and dateModified is 2026-11-14.
  - Sitemap 2,301.
  - The checker flagged two figures, and both belong to other universities: ₹1,60,000 on the Bharati hub
    is the start of JAIN's ₹1,60,000–₹2,98,000 column in the peer table, and ₹3,15,000 on the review is
    Symbiosis's range.
- **Part B (audit only, 8450e54):** scripts/audit-hub-fees.mjs covers 126 indexed hubs with a JSON (290
  of the 416 sitemap hubs have none). 97 of the 126 tops show the counsellor line.
  - Own-university figures: 209 AGREE and **22 CONTRADICT on 6 hubs** (7 rendered, on 5 hubs). Andhra,
    SASTRA and IGNOU carry placeholder ranges, Amity has Rs 2.25-3.29L, LPU's Rs 1,82,800 no-grant fee
    is not shown at the top, and Shoolini's Rs 2,00,000 sticker fee is not shown either.
  - **14 hubs hide the fee at the top but type one** (106 figures, 18 of them rendered).
  - Hand check: the first run's 39 CONTRADICTS were all read. The 17 false ones (instalment amounts,
    pipe-table competitor columns, a concession) became overrides.
  - Clicks come from the GSC 3-month Pages export (11 Aug to 10 Nov). It now sits in
    audit-data/gsc-3m-2026-11-10/, which is gitignored.
  - Found on the way: 10 hub JSONs use q/a FAQ keys and 10 use redFlags.items. The hub renders neither,
    so those FAQs and red flags never reach the page.
- **Record:** feat/batch-3-2 (the 3.2 spec audit record) is merged into feat/batch-3-3, so this branch
  carries both batches' records.

## 2026-11-14 · Batch 3.2: CU MCA subject names joined (live); spec fee audit (branch only)

- **Part A, why:** CU's full-stack MCA semester 3 was split at commas without brackets, so the MCA
  subjects post listed "User Interface", "Experience" and "Design" as three subjects. CU's own page
  (onlinecu.in/online-mca/full-stack-development) lists "HTML, CSS and Javascript" and "User Interface,
  Experience, Design". The bracket gate from 3.1b cannot see this shape.
- **Part A, what (7a12ea9, merged 00120f5):** those two joins only. The shared-subjects table recounts
  unchanged (it lists names at 3+ universities; the pieces were CU-only). 2,512 candidate rows (906 runs of
  adjacent 1-2 word subjects, 186 runs with a one-word subject, 43 universities) are listed in
  audits/manifest-split-candidates-2026-11-14.csv for Rishi to confirm against each portal; none changed.
- **Part A, live (deploy Ready 10:24 UTC, ?cb=):** MCA post 200, index, follow; CU semester 3 cell reads
  the five subjects with both joins; "Experience", "Design", "User Interface" are not separate names
  anywhere on the post; the shared table matches the build-time recount row for row; sitemap 2,301.
- **Part B (audit only, no page content changed):** scripts/audit-spec-fees.mjs classifies every typed fee
  in the 219 indexed non-fact-swept spec JSON files, reusing the blog fee scanner (its building blocks are
  now exported; scanAllPosts unchanged). 4,318 figures: MATCH 2,441, MISMATCH 371, SUPPRESSED 0,
  UNRESOLVED 1,506; 88 salary figures excluded. 36 (university, figure) pairs make up all 371 MISMATCH,
  so the fix is about a dozen portal checks, not 371 edits. Removing every non-MATCH sentence would cut
  5.8% of the words and drop no page below 495. See audits/spec-fee-audit-summary-2026-11-14.md.
- **Why the classifier took six passes:** the first run reported 1,018 MISMATCH at roughly 40% precision
  (semester line items, exam fees, Coursera add-ons, budgets and differences compared with the programme
  fee; CU/DPU/JIIT/NIU not resolved). Each pass was checked on a fresh random sample; the final one is
  39 of 40.

## 2026-11-14 · Batch 3.1b: four defects batch 3.1 left live

- **Why:** the 3.1 fixer cut fact-bearing parentheticals out of labels but kept the tail, so 51 live
  pages read "**Senior roles:**  years):**". Its first-hand rule for Amity, MUJ and NMIMS also dropped the
  placement-check paragraph, which makes no claim. The JGU files (6 of 7 outside 3.1) still called the
  programme "India's only 1-year fully online MBA" and "valid ... in India and internationally", which
  contradicts /programs/mba (JGU is not on the August 2026 UGC-DEB entitlement list). The syllabus manifest
  had names split at commas inside brackets, so the MCA subjects post and three MAHE spec pages printed
  "DevOps -1 (GIT" / "Jenkins" / "Docker)" as three subjects and the shared-subjects table over-counted.
- **What (commit a6a8923):**
  1. Role labels: 103 fragments in 51 files cut back to the plain label (102 role labels plus one
     "**AI skills:** m 1):**" in ARKA JAIN HR). Balanced labels such as "**Senior roles (7+ years):**" in
     other files are well formed and stay.
  2. JGU, all 7 files: "India's only 1-year" removed (hero and about, 14), the certificate-section
     validity claim removed (7), "Is JGU's 1-year MBA valid?" rewritten to the /programs/mba wording (7; the
     FAQ schema reads the same array), "72 credits in 12 months" attributed to JGU (14). Repo-wide grep
     also hit the JGU tagline and description in lib/data.ts and the callout in
     1-year-mba-india-executive-mba-2026 ("The only 1-year fully online UGC-recognised MBA"); all three
     fixed the same way. "meeting UGC norms": 0 left.
  3. Manifest: 12 semesters re-joined with ", " (Chandigarh MCA 2, MAHE MCA 4, MAHE MBA 6), nothing else
     changed. MAHE HR, supply chain and operations spec syllabi rebuilt from it (6 semesters). MCA post:
     6 unbalanced names to 0; shared-subjects table recounts (Artificial Intelligence 9 to 8 of 41).
     Unbracketed splits ("User Interface", "Experience", "Design") are a separate defect, not touched.
  4. 35 "N% cheaper" sentences removed from 25 lines in 12 files (Jaypee marketing, 5 Shoolini, 6 SMU),
     one list item dropped whole, plus 9 "Is X cheaper than Y?" FAQs whose answers were left as a bare
     "Yes.". Placement-check paragraph restored verbatim from the pre-3.1 files on 11 files (5 Amity,
     3 MUJ, 3 NMIMS).
- **Gates:** scripts/check-page-content-facts.mjs (broken "):**" labels, unbalanced whoHires lines,
  "% cheaper") and scripts/check-syllabus-manifest-brackets.mjs, both with a self-test, wired into
  pre-commit. Against the pre-fix tree they report 179 and 24 findings.
- **Live (merge ee33c0b, deploy Ready 10:07 UTC, ?cb= on every fetch):** NMIMS finance and JGU HR show
  plain "Mid-level roles:" / "Senior roles:" labels and the placement-check paragraph. JGU's FAQ shows the
  new answer when expanded (the accordion renders answers on click, so it was read in a browser) and the
  FAQPage JSON-LD carries it. No "India's only 1-year", "meeting UGC norms" or validity claim. MCA post:
  0 unbalanced subject names across 1,355 cells, Artificial Intelligence 8 of 41. MAHE HR: 0 split
  subject names, joined semester 3 name present. Shoolini HR: no "% cheaper". All 200, index, follow.
  Sitemap 2,301, unchanged. The same check run against the old build first failed on all five pages.
- **Not touched:** the coupon card ("up to Rs 5,000", Rishi's offer). The 12 "% cheaper" files outside
  3.1 still carry typed rupee fees in their comparisons; that is the wider fee sweep, not this batch.

## 2026-11-14 · Batch 3.1: facts fixed in 51 orphan spec JSON files, renamed to their live pages

- **Why:** 59 page-content files mapped to a live spec page but sat under the xlsx slug, so the loader never read them
  (audits/orphan-spec-json-2026-11-14.csv). They carried wrong NAAC grades (Amity A++ for A+), NIRF ranks with the
  wrong number or none of the category in lib/data.ts, about 800 typed fee sentences, salary and placement claims,
  employer lists, subjects not in the syllabus manifest, and an ARKA JAIN line crediting it with JAIN Bengaluru's A++.
- **What:** the 51 whose live URL is indexed (35 on the improve worklist, 16 other) were fixed sentence by sentence
  and renamed with git mv. Fees: every sentence with a rupee figure, EMI, discount or payment-plan claim removed; the
  JSON fee section keeps only the counsellor line, and a file with metadata.factSweep renders FeeBreakdown from
  lib/data.ts (UniSpecBody). NAAC and NIRF: set from lib/data.ts for the university the sentence names; a sentence
  naming two universities, an unknown one or an ambiguous "Manipal" was dropped; 381 values left, all verified
  against the named university. Salary/placement figures, employer lists and placement-support claims removed.
  Syllabus rebuilt from syllabus-manifest.json (38 files; 144 non-manifest subjects removed), 13 files with no
  manifest entry show no subject list. First-hand: MUJ Coursera/immersion only as paid add-ons, no placement claims
  for Amity, MUJ, NMIMS. Amrita ESG: Grant Thornton co-branding, "only ESG MBA" and direct EMI removed (not in
  lib/data.ts). Overlap on the 35 worklist pages: mean 86.3% to 41.1%, all 35 under 60%
  (audits/spec-improve-batch-1-2026-11-14.csv).
- **Skipped:** 8 files pointing at noindexed pages (Assam Don Bosco marketing/operations, Dr MGR HR/marketing/
  operations, IGNOU finance/marketing/operations), the 26 duplicates and the hub-level file. Nothing deleted.
- **Live (merge d1d899e, deploy Ready 09:34 UTC, checked with ?cb=):** 10 samples (NMIMS finance, Amity
  digital-marketing, MUJ operations, Amrita ESG, CU IT, DPU supply chain, Shoolini retail, Jaypee HR, ARKA JAIN HR,
  MAHE operations) all 200, index, follow, file text present, every NAAC/NIRF on the page matches lib/data.ts, no
  salary figure, no rupee figure from the file. The only rupee figure on 4 of them is the site-wide coupon card
  ("up to Rs 5,000", lib/coupons.ts), which predates this batch. IGNOU finance and Assam Don Bosco marketing are
  still noindex, follow. Sitemap: 2,301 locs, unchanged.

## 2026-11-14 · Programme-basics batch: subject posts, BBA fees merge, BCA retarget, /programs/mba answers

- **Why:** 10 of the 16 planned programme posts already existed; writing them again would have split rankings. The
  gap-sheet holes with no page of ours were "mca subjects" (4,400/mo), "mba finance subjects" (3,600) and "bba course
  fees" (6,600). Two BBA fee posts targeted the same query (483 vs 105 impressions in 3 months), and the survivor carried
  48 typed fees including a grant that expired 9 May.
- **What:** lib/syllabus-tables.ts renders semester tables and shared-subject counts from syllabus-manifest.json only
  (MCA 41, MBA core 25, MBA finance 23; VTU id aliased to vtu-online). MCA uses _core/general only when it covers
  semesters 1 to 4, otherwise the fullest track, named (13 of 41: Jain, UPES, and MUJ, MAHE, Chandigarh, LPU, Sharda,
  Shoolini, Vignan, KL, Mody, SRM Sikkim, SASTRA, whose _core stopped at semester 1 to 3); all 41 now reach semester
  4. A finance track without semesters 3 and 4 is left out (Amity, whose only finance track was the first-year core). New marker programme-fee-table lists every university whose fee survives getDisplayFee (4a/4c/4d),
  cheapest first, NAAC only (no NIRF without a category). Three subject posts; the BBA survivor rewritten around the
  table with no typed fee and the -compared post 301d (next.config.js, status redirected); BCA -compared aimed at
  "bca course fees" (URL kept); MBA course-duration post given a direct answer and a how-many-years H1; /programs/mba
  gets MbaHubAnswers (range and cheapest from the same vetted set as the hero, NIRF Management rank with category).
- **One-year MBA correction:** the first hub draft said no one-year online MBA exists as a UGC-recognised degree. Out
  of date: two routes exist, JGU as an Institution of Eminence (not on the August 2026 UGC-DEB list, so students
  confirm the approval with JGU) and UGC circular F.No. 7-2/2026 (DEB-NWR) of 28 July 2026 for four-year Honours
  graduates. The hub answer, the duration post's direct answer and first FAQ, and the 1-year MBA post's "Can I do a
  one-year online MBA" FAQ (which contradicted its own JGU section) now name both. The 1-year post's updatedAt moves to
  14 Nov: check-blog-updated-at counts FAQ text (Rishi chose the bump over an exemption). JGU's hub is linked only when it resolves and is indexable.
- **Live:** merged 54bf3ac, verified 14 Nov (tables 41/25/23, BBA 56 rows, -compared 308, sitemap 2,301).
- **Held:** BBA, BCA and MCA admission guides. lib/ has no per-programme eligibility for them, and the first-hand
  admission steps are MBA-framed ({{eligibility}} fills the MBA graduation rule). Salary posts held on Rishi's call.

## 2026-11-13 · AI-visibility round 2: first-hand layer for Amity, NMIMS and MUJ

- **Why:** CollegeSathi held page 1 for ~45K Amity, ~34K NMIMS and the "manipal online" searches with short
  first-hand pages; ours carried template blocks nobody had checked (NMIMS "5 specialisations" next to 7, a 30/70
  exam split, "Mumbai campus ranked separately"; MUJ "12 specialisations", Coursera "included", "does not
  distinguish online", "3 lakh+ alumni"; salary bands and hirer lists with no source on all three).
- **What:** lib/data/first-hand/ holds Rishi's copy per university; lib/first-hand.ts fills every amount, count,
  NAAC and NIRF value from lib/data.ts and the UGC file extract (scripts/build-ugc-deb-extract.mjs), and throws on
  an unfilled token or a NIRF/NAAC disagreement. Page-content JSON tokens ({{fee:..}}, {{mbaSpecCount}},
  {{mbaSpecList}}, {{eligibility}}, {{addOn:..}}, {{feePlanSummary:..}}) are filled in getPageContent for every
  reader. Template hides (Beyond Admission, Top Hirers, salary line) key off the file's existence. DebIdBlock on
  all 317 hubs. Two NMIMS answer posts. MUJ gained its 14th MBA spec (AI for Business, Oct 2026).
- **Trap:** getPageContent used to swallow any read error and fall back to the generic template; a token error
  would have shipped a thin page silently, so `page-content ...` errors now rethrow. The MUJ hub JSON still holds
  wrong copy in sections the hub no longer renders (fees.body says Coursera is included; comparisons gives NMIMS
  Management #15 and "Overall #58" for a University rank). Rendering any of those again re-ships them.
- **Open:** MUJ BCA, MCA, M.Com and MA spec lists changed for October 2026 (Rishi's Batch 13 chart) and are not in
  lib/data.ts yet. NMIMS spec names in data differ from the portal's short names (Financial vs Finance).

## 2026-11-13 · AI-visibility round 1 cleanup (5 misses and 3 leftovers)

- **Why:** the round-1 report left Amity premium pages showing the standard fee in the header tile and FAQ, the
  eligibility tile at 50% against a 40% body, the Amity registration line three times, ~14,300 visible "EdifyEdu"/
  "Edify" strings, ~200 "verify on the official portal" directives and a placeholder syllabus row. 16f1268 (another
  session) had also rewritten "EdifyEdu earns zero commissions" against rule 3 and read eligibility from
  eligibilityPct, which says 40% for IGNOU whose text says "Varies by program".
- **What:** tile and FAQ read the track's feePlan; eligibility tile reads u.eligibility; shared feePlan notes print
  once; brand sweep in body text only; counsellor wording for every university-portal directive; "indicative"
  dropped only for CU, Uttaranchal and LPU MBA fee sections whose figures match a dated source.
- **Trap:** splitting a mixed working tree into per-task commits with `git apply --cached --unidiff-zero` put two
  inserted declarations after their first use (ReferenceError on every university page in the intermediate
  commit). Diff the final tree against the working copy before pushing. Also: a sweep that rewrites strings must
  skip metaDescription keys; one blog meta changed and was caught only by the rendered head diff.
- **Open:** LPU MBA hub JSON prints Rs 1,82,800 full fee vs Rs 2,00,000 list in lib/data.ts. 522 "indicative" fee
  sentences stay where no dated source exists (check-fee-wording 793 -> 624).

## 2026-11-13 · Coupon card invented a code on pages without a coupon

- **Why:** CouponCard sits in the sidebar of every hub and spec page. With no lib/coupons.ts entry (90 of 118
  indexed MBA hubs) it showed "Save up to ₹10,000", revealed an invented EDIFY-XXXX code after the lead form and
  gave a 30 Jun 2026 expiry. Pages with a real coupon also showed ₹10,000, because the ₹ regex never matched the
  "Rs 5,000" label. The MUJ and JAIN hub content JSONs carried dead `coupon` blocks with invented Rs 10,000 / Rs
  8,000 "negotiated" codes (no template reads them).
- **What:** card renders only with a real coupon; amount from TIER_AMOUNTS; JSON blocks rewritten to the register
  codes; MUJ/SMU stackExample amounts made consistent.
- **Trap:** check-coupon-claims reads lib/coupon-pages.ts only. Content JSON and component fallbacks are invisible
  to it. Grep for `||` defaults in any component that prints a code, fee or rank.

## 2026-11-13 · SMU NIRF, NMIMS and Jindal AACSB attribution

- **Why:** the Online Manipal review gave SMU "NIRF university rank 64 for 2024"; Supabase has no NIRF row for SMU.
  About 25 NMIMS sentences and 108 Jindal phrases credited AACSB to the university or the online programme.
- **What:** SMU now "has no NIRF ranking". NMIMS AACSB goes to the campus School of Business Management. Jindal
  AACSB goes to Jindal Global Business School (AACSB initial accreditation, Nov 2025); copy does not claim the
  online MBA is inside or outside its scope. Amity holds no AACSB and no copy claimed it.
- **Trap:** list-style claims ("NAAC A++, AACSB" in parentheses or table cells) escaped two sentence-level sweeps.
  Search for AACSB within ~70 characters of the university name, not per sentence.

## 2026-11-13 · AI-visibility fixes, round 1 (NMIMS, Amity, SSODL, BVU, Manipal trio)

- **Why:** AI answers quoted stale or wrong facts about these universities: fees that were never charged, typed dates,
  "indicative, verify on the portal" wording that tells a model our number is not the number, AACSB and NIRF ranks
  credited to the parent university instead of the school that holds them, and SSODL confused with SCDL.
- **What:** branch feat/ai-visibility-r1, one commit per task. Payment-mode fee tables from `feePlans` (each row
  dated) expanded from `data-edify` markers in posts; peer table; dated fee line in video captions; "Last updated"
  line and og:site_name on posts; constituent-school NIRF/AACSB overlay on /verify plus gate 9c; review content fixes;
  MUJ vs SMU compare page; visible brand "edifyedu.in"; warn-only check-fee-wording gate.
- **Trap:** fee fields feed derived titles and metas. Adding `feeBreakdown.mba` (Amity, SSODL, NMIMS), widening
  Amity feeMax to the premium track, and widening Amity `pd.fees` moved four frozen titles/metas: the 4b rule then
  suppressed Amity's fee entirely, which also dropped ", NAAC A+" from its title. All three were reverted; premium
  tracks and payment modes live only in `feePlans`, which no title or meta reads. Diff the built head tags against
  live before committing any fee-field change.
- **Known meta change:** the Symbiosis finance spec meta tail moves from "NIRF #11 Management" to "NIRF #24
  University", because #11 belongs to SIBM Pune and was removed from SSODL's nirfMgt (rule 9 beats rule 1 here).

## 2026-11-12 · Eligibility follow-up after the fee-sheet form is closed

- **Why:** Rishi asked how to win back readers who close the form without it feeling spammy. Re-opening the same
  popup in the same visit is the spammy version, so the second ask is smaller, later and a different offer.
- **What:** components/LeadPrompt.tsx. After a close (not a submit), one dark chip appears 60s later, at most once per
  session (sessionStorage edify_nudge_shown; edify_prompt_closed_at keeps the timer across a reload), and leaves on
  its own after 25s. Its X stops chips for 14 days. Tapping it opens the form in an "eligibility" variant (new
  headline, points, CTA and thank-you copy, plus a Highest qualification select sent as notes). On a later visit the
  automatic form uses the eligibility variant for anyone who closed it before. Source tags:
  lead_prompt_nudge_eligibility and lead_prompt_auto_eligibility; the fee-sheet ones are unchanged.
- **Trap:** the Tawk greeting popped up over the chip on a phone and swallowed the tap. Tawk is hidden only while the
  chip is up, which is why the chip times out rather than staying for the whole visit.
- **Verified:** dev server at 375x812, chip shown, form opened from a real tap, submit payload captured with fetch
  stubbed (no test lead written).

## 2026-11-12 · One on-screen fee-sheet form site-wide (replaces the in-article early form)

- **Why:** Rishi found the early in-article form (3455f72) looked out of place and asked for a form that appears on
  screen with professional, trustworthy wording. A live audit of 25 page types at phone width also found "Talk to
  counsellor" / "Get free counselling" links to /contact on university, programme, spec, compare and fees pages (up to
  4 per page), and no form at all on guides, verify, coupon detail, EMI tool and programme hubs.
- **What:** components/LeadPrompt.tsx, mounted in app/layout.tsx in place of MobileLeadNudge (deleted). Opens (a)
  automatically at 35% scroll after 12s or at 45s, once per session, 3 days after "No thanks", 60 days after a submit,
  never on /contact, /leads, admin or legal pages, never stacked with ExitIntentPopup; (b) on any plain click on a
  /contact link inside main, on every page (capture phase, because next/link would otherwise navigate). Course and
  university are pre-filled from the URL. Copy promises only what the follow-up does: latest fee sheet on WhatsApp,
  EMI options, scholarships or discounts open now, one message. Sources: lead_prompt_auto, lead_prompt_link. The
  3455f72 early form and BlogContactIntercept are removed. Tawk chat is hidden while the form is open.
- **Not verified:** the scroll trigger, because the test browser pane was hidden (no layout); the 45s fallback, the
  link intercept, validation and the stubbed submit were checked.

## 2026-11-12 · Blog lead capture: early form in every post, counsellor links open the form in place

- **Why:** Rishi saw blog posts with no lead form and CTAs that took him to another page. Audit
  (npx tsx scripts/audit-blog-lead-capture.mts): 77 of 261 published posts had no form in the body; where one existed
  it sat on average 81% down; 101 "talk to a counsellor" links in 59 posts went to /contact, off the article. On phones
  the sidebar forms are hidden, and posts with a university CTA bundle also hide BlogLeadForm.
- **What:** BlogContentWithCTAs inserts an inline form (source blog_early_form) before the third H2 when no form sits
  in the first 35%, only at the top level of the HTML. BlogContactIntercept on the blog template turns a plain click on
  any /contact link into the enquiry modal (source blog_contact_link). Result: 251 posts gain a form at ~30% down, 0
  posts without one. Pushed as 3455f72.
- **Measure:** in /leads, Source ending "· blog_early_form" or "· blog_contact_link" counts what this added.

## 2026-11-12 · Lead attribution: channel, landing page, referrer and UTM on every lead

- **Why:** all 493 rows in the lead Sheet (2 Apr to 12 Nov) say Source = "website", so no page, video or channel could
  be credited with a lead. The site has sent the page as `sourcePage` since 359028d (13 Sep), but the Apps Script read
  `data.source`; it also read `callTime` and `message` while the route sends `bestTimeToCall` and `notes`, so those two
  Sheet columns were blank too. Nothing captured UTM, referrer or landing page anywhere. Only the DBA form fired the
  Meta Pixel Lead event.
- **What:** branch feat/lead-attribution, one commit per part. (A) lib/attribution.ts + components/AttributionCapture.tsx
  write an `edify_attr` cookie on a full page load that has a UTM or an external referrer (last non-direct touch, 30
  days, no personal data); deriveChannel checks AI hosts before Google. Test: npx tsx lib/attribution.test.ts.
  (B) /api/enquiry writes channel, landing_page, referrer and utm_* (migration
  supabase/migrations/20261112120000_lead_attribution.sql), fills them only where null on a repeat submission, adds
  Channel and Landing page to the owner email and sends channel/landingPage/utmCampaign to the Sheet. (C)
  scripts/google-apps-script.js reads sourcePage first and appends Channel, Landing Page, UTM Campaign after the last
  header, found by name. (D) /leads shows the attribution in the detail panel, a Channel filter and a 7-day count by
  channel. (E) lib/submitEnquiry.ts is now the only way forms POST to /api/enquiry (17 calls in 16 components); it
  fires fbq Lead and gtag generate_lead once on success, and the five per-form gtag calls were removed.
- **Safety nets:** until the migration runs, the insert retries without attribution (PGRST204/42703) and /leads falls
  back to the old column list. A read-only probe on 12 Nov returned 42703 "column leads.channel does not exist", so
  the migration was NOT yet applied.
- **Manual steps left:** run the migration in the Supabase SQL editor before deploy; paste the updated Apps Script and
  deploy a new version of the existing deployment. The repo copy of the script may differ from the live one.
- **Not covered:** the 493 historical Sheet rows stay "website". The CRM has no "add lead" form, so phone and WhatsApp
  leads (Step 3 of the doc) cannot yet be entered with a channel.

## 2026-11-12 · Competitor names removed from two blog posts

- **Why:** CLAUDE.md bars any citation of blacklisted competitors. Found while merging /best-online-mba-india: the
  best-online-MBA post named CollegeVidya and Shiksha twice, and the MAHE BBA review named CollegeVidya, Shiksha and
  Careers360. Rishi asked for them removed.
- **What:** best-online-mba-colleges-india-2026: the FAQ sentence "Ranking by paid platforms like CollegeVidya or
  Shiksha ..." deleted; the "Trusting paid comparison portals" mistake now says "Some comparison platforms" with no
  names. mahe-online-bba-review-2026: the closing sentence about "competitor reviews on CollegeVidya, Shiksha,
  Careers360" deleted. updatedAt bumped on both. Title, H1 and meta unchanged.
- **Left alone:** five "Shiksha" hits that are fake-university names on the UGC list (Bhartiya Shiksha Parishad,
  Sarva Bharatiya Shiksha Peeth). No competitor name remains in lib/blog.ts; app/admin (CMS, unused) not touched.
- **Gate fix:** check-blog-updated-at blocked this commit because the best-online-MBA post was already dated
  2026-11-12 from the morning's merge, so a second same-day edit could not change its updatedAt. The gate now also
  accepts a post whose updatedAt is already today (IST).

## 2026-11-12 · Unsourced salary figures removed from MBA specialisation hubs

- **Why:** every /programs/mba/{spec} hub printed "Salary: Rs 3-6 LPA" and "Rs 8-18 LPA" under its career cards, and
  a template FAQ answered "What is the salary after online MBA in X?" with Rs 3-6 / 6-12 / 10-25 LPA, which also went
  into FAQPage schema. None of these bands has a source. Seven editorial hubs repeated similar bands in prose, and the
  data-science hub had a salary-only FAQ. Rishi asked for them removed once /programs/mba/finance went into the index.
- **What:** components/MBASpecHubClient.tsx: the two salary lines deleted. lib/specFaqs.ts: the salary FAQ deleted (so
  every spec hub's FAQPage loses that question). lib/data/spec-hub-editorial.ts: the opening salary sentence removed
  from the careerOutcomes paragraph on operations-management, marketing, artificial-intelligence,
  human-resource-management, business-analytics, project-management and data-science (plus the "differentiator" and
  "premium" sentences that only made sense after it), and the data-science salary FAQ deleted. No LPA figure remains in
  these three files.
- **Not touched:** app/programs/mba/specializations/[spec]/page.tsx still carries salary copy, but every path under it
  301s via next.config.js, so it never renders.

## 2026-11-12 · MBA spec hubs list universities from lib/data.ts; /programs/mba/finance indexed

- **Why:** /programs/mba/finance had been noindex since ef63fa7 (19 Aug) and no other indexable page targets "online
  MBA in finance" (720/mo) or "mba finance online" (720/mo). The first attempt to index it (same day) was skipped
  because its list came from the UNIS_SLIM mirror: Madurai Kamaraj and University of Mumbai appeared with no MBA
  specialisations in lib/data.ts, and MATS matched on a malformed mirror string.
- **Fix:** lib/seo/mba-spec-hub-unis.ts decides hub membership from lib/data.ts programDetails.MBA.specs with the
  matcher the client used. The route uses it for the robots guard, the server list, card hrefs (now from the
  master's own spec names) and passes the ids to MBASpecHubClient, which no longer re-matches the mirror. Applies to
  every /programs/mba/{spec} hub.
- **Result on finance:** 91 universities, not 71. The two unbacked ones are gone; 22 that offer Finance in lib/data.ts
  but were missing from the mirror's mbaSpecs now appear (Shoolini, SMU, Chitkara, Sharda, ICFAI and others). Every
  matched name is a finance specialisation (Finance 74, Financial Management 11, Finance Management 3, five single
  variants). The H2 count and the cards come from the same array. GLS and SGT are included: both carry Finance in
  lib/data.ts, but they are the known clone pair (see project_gls_sgt_clone).
- **Fees:** unchanged path, getExactFee (gated by getDisplayFee); 42 of 91 show the counsellor line.
- **Indexing:** '/programs/mba/finance' added to PROGRAMS_INDEX_ALLOWLIST on a content basis; RESCUED_PROGRAM_PATHS
  derives from that list, so the sitemap picks it up. Links: the post already linked the hub; the hub's career
  section now links /blog/mba-finance-career-salary-scope-2026 (CAREER_GUIDE in MBASpecHubClient).
- **Not touched:** the template's unsourced "Salary: Rs 3-6 LPA / Rs 8-18 LPA" lines on every spec hub.

## 2026-11-12 · Online executive MBA post merged into the top-executive-MBA post

- **Why:** /blog/online-executive-mba-india-2026 averaged position 25.66 (584 impressions, 2 clicks);
  /blog/top-executive-mba-programs-india-2026 averaged 10.05 (4,644 impressions, 32 clicks) and already had Tier 3
  "Online Executive" and Tier 4 "Upgraded Online MBA" sections on the same ground. The 1-year MBA and IIM executive
  posts serve other searches and stay.
- **Moved** (as H3s under Tier 3, before Tier 4): the "Executive" label trap, the IIT Roorkee EMBA on Coursera, sponsor
  route vs self-pay, negotiating employer sponsorship, and the industry-by-industry acceptance picture. Rewritten for
  flow; only claims already in the source. Title, H1, meta unchanged; updatedAt 2026-11-12. The template-injected Amity
  video is not duplicated (no Amity mention in the moved copy).
- **Left behind, and why:** every rupee figure (the "Rs 1.5 to 2 lakh" online MBA band, IIM B EPGP Rs 33.71 lakh;
  none would pass check-blog-fees as MATCH); "UGC-recognised IIT degree" and "Public Institute of National Importance"
  (not in lib/data.ts; the target already states the first); the executive-DBA "only with a UGC equivalence
  certificate" line (a UGC claim with no source in the repo); "tax-deductible" and "CSR" in the sponsor route (tax
  claims, and CSR cannot fund employee benefit); the 3-to-10-from-30-plus shortlist and "above Rs 500 Cr revenue"
  figures; and the sector acceptance percentages attributed to "2025 Naukri.com and LinkedIn Talent Insights
  surveys" (no source in hand, not an approved source). The sector section keeps the order, without numbers.
- **Retired:** source set to status 'redirected' and a permanent redirect added in next.config.js, the same pattern
  as the verify consolidations. Links repointed straight to the target: nmims-online-admission-guide. The target's own
  card to the source and the IIM executive post's card were removed (each post already links the target), with
  updatedAt bumped on the IIM post. The 1-year MBA and IIM executive posts already link the target, so no link added.

## 2026-11-12 · /best-online-mba-india merged into the best-online-MBA blog post

- **Why:** two pages split "best online MBA". /blog/best-online-mba-colleges-india-2026 averaged position 5.91 (2,844
  impressions), /best-online-mba-india 30.2 (5,618), 11 Aug to 10 Nov; AI-feature impressions 2,883 vs 2,563 (18 May
  to 2 Nov). The blog was named the primary for this intent on 5 Nov.
- **Moved:** the one thing the route had and the blog lacked: the full NIRF Management order of all 23 online MBA
  universities holding a Management rank (of 121 offering an online MBA), with the University rank beside it, the
  count sitting 20+ places apart, and the strongest across both tables. Generated once from lib/best-mba-ranking.ts,
  so no rank was typed by hand. Ranks are attributed to the parent institution: Amity's Management 49 to Amity
  University Uttar Pradesh, Noida; Symbiosis's 11 to Symbiosis International (Deemed University), Pune (both names
  from lib/data.ts). New H2 "Full NIRF Management Order of All Ranked Online MBAs" before the specialisation section.
  Title, H1, meta unchanged; updatedAt 2026-11-12.
- **Left behind, and why:** the NAAC column (Supabase gate shows Chandigarh's cycle expired 2026-09-09; the post says
  NAAC A+, so it would contradict the post), the fee column and budget bands (fees would need MATCH; the post has its
  own fee tiers), the "no audited online placement data" warning (contradicts the post's placements FAQ, which quotes
  package ranges), use-case picks, specialisation links, how-to-choose steps and FAQs (the post covers each).
- **Redirect:** permanent /best-online-mba-india -> the post in next.config.js. Removed from app/sitemap.ts (it was a
  hardcoded entry; not in static-urls.js or valid-urls.json). app/best-online-mba-india/ and lib/best-mba-ranking.ts
  deleted (nothing else imported it). The table is now static: refresh it by hand when NIRF publishes.
- **Links repointed straight to the post:** Footer, homepage card (its "Top 10" blurb corrected to "Top 15", the post's
  own count), four in-body links in lib/blog.ts, the page-keywords key, and scripts/live-verify-production.mjs.
  mba-after-engineering-india-2026 already linked the post, so its duplicate card was removed and updatedAt bumped.
- **Checks:** check-gsc-404s, check-sitemap-vs-404, check-nirf-category, check-blog-fees, check-university-count pass.

## 2026-11-12 · /fees H1 now matches its title

- **Why:** the title read "Online MBA & Degree Fees 2026: 125 Universities Compared" while the H1 still said "Online
  University Fees Comparison 2026". The page sits at position 12.08 (2,185 impressions, 11 Aug to 10 Nov) and
  "online mba fees" gets 3,600 searches a month; the H1 did not contain the query.
- **What:** app/fees/page.tsx H1 is built from the same `year` and `priced.length` as the title. No other copy changed;
  the WebPage/ItemList schema names were left alone.
- **Checks:** check-hub-blog-title-collision and check-university-count pass.

## 2026-11-12 · Blog updatedAt backfilled from git history; gate added

- **Why:** updatedAt feeds both sitemap lastmod and Article dateModified, and nobody bumped it. The BITS Pilani review
  showed 2026-05-04 although its answer sections landed on 4 Nov (333bbf6); the Amity review showed 2026-10-28 after a
  4 Nov edit.
- **Definition:** scripts/lib/blog-content-text.mjs. The page renders post.content (through addHeadingIds and
  splitLongParagraphsHtml, markup-only) plus post.faqs; lib/answers/* reaches readers only through sections written
  into post.content, so comparing post.content covers it. Counts: visible body text, tables, answer sections, FAQs.
  Exempt: title, seoTitle, meta, H1 (not in content), link-only edits (tags are stripped), and the hand-pasted YouTube
  block 7c2e0c5 added and a488015 moved to the template.
- **Backfill:** scripts/backfill-blog-updated-at.mts walked 192 non-merge commits since 2026-08-01 that touched
  lib/blog.ts, evaluated BLOG_POSTS before and after each, and took the first .find() entry per slug. 125 commits
  changed some post's content. 164 posts moved forward (none back). Creation of a post is not a change.
  BITS lands on 2026-11-05, not 11-04: c9b0c94 changed the JAIN fee cell in its comparison table that day.
  No duplicate slugs. Merge commits were skipped (none resolved content conflicts in this range, not proven).
- **Caveat:** bulk sweeps count. 8359b5b (MUJ/UU fee charts, 88 posts), 9eea6da (CU fee, 53) and f72bf60 (125+ count,
  15) all changed visible body text, so the posts they touched carry those dates.
- **Gate:** scripts/check-blog-updated-at.mts in pre-commit loads BLOG_POSTS from HEAD and from the index (git show to a
  temp file), and fails with the slug list when content changed and updatedAt did not. It never edits lib/blog.ts.

## 2026-11-12 · Sitemap lastmod for university URLs from git history, not file mtime

- **Why:** the live sitemap gave all 330 dated university URLs a lastmod of 2026-11-12, the build day, while no
  page-content JSON changed that day. app/sitemap.ts read statSync().mtime, and Vercel's fresh checkout stamps every
  file with the checkout time. Google says an inaccurate lastmod can make it ignore lastmod site-wide, which would
  also devalue the real blog dates.
- **What:** scripts/build-sitemap-lastmod.mjs writes data/sitemap-lastmod.json from one `git log --name-only` over
  lib/data/page-content: each URL gets the date of the last commit touching its JSON. MBA hubs where getHubAnswers()
  returns sections (the call UniProgramBody makes) get max(JSON date, 2026-11-04), the QuickAnswers rollout day; 80
  hubs, 63 lifted. URLs with neither get no entry. app/sitemap.ts reads the manifest; the statSync path is gone.
  377 entries, 7 distinct dates (2026-08-24 to 2026-11-05).
- **Gate:** `--check` in .husky/pre-commit dates the URL of any staged page-content JSON to today (IST) and re-stages
  the manifest, then fails on a future date or a URL the sitemap does not emit. Probed: an injected 2027 date and a
  fake URL both failed; staging the Amity MBA JSON moved its entry to today.
- **Trap:** the build refuses a shallow clone (dates would all collapse to the graft commit). If a URL leaves the
  sitemap, the check fails until the manifest is rebuilt.

## 2026-11-11 · Course schema on /online-dba pages: offers and hasCourseInstance

- **Why:** Semrush flagged all 6 DBA programme pages for invalid Course structured data, with two required fields
  missing: hasCourseInstance and offers. Without them the pages cannot get Google's Course info rich result.
- **What:** app/online-dba/[slug]/page.tsx now adds hasCourseInstance (courseMode Online, courseWorkload
  P{durationYears}Y, the same pattern as /programs) and offers with category Paid. The price comes only from the
  public, feeConfirmed fields: single fee gives Offer.price, an immersion split gives AggregateOffer low/high.
  Rushford and SSBM (feeConfirmed false) get a priceless Offer, so no held-back fee leaks into the schema.
- **Verified:** rendered JSON-LD for all 6 slugs on the dev server. Not yet run through the Rich Results Test live.

## 2026-11-06 · September 2026 UGC-DEB lists applied; one university count (125+) sitewide

- **Why:** Rishi supplied the 22 Sep 2026 addendum and main list and asked whether the site reflects them. He also asked
  for a single university-count claim across the site. The site stated its own total as 143, 128, 130+, 122+, 127+ and
  50+ in different places.
- **Recognition:** diff in audits/ugc-deb-2026-08/september-2026-update.md. Text updated in lib/data.ts for Calicut
  (ten programmes, B.Com Hons added), Silver Oak (second 2026-27 grant of six programmes; the "general only" notFor was
  now false) and BRAOU (MBA General added; notFor said management was not covered; ODL-mode caution added).
  No programme arrays changed, so no new URLs.
- **Count:** 129 replacements across 28 files, all to "125+". Only Edify's own total was changed. Per-programme
  counts, government-total statements ("over 126 universities approved"), code comments and CMS files were left alone.
  Changes the default site title, /universities, /compare and homepage titles. Dated measurement citations in posts
  ("database of 143 universities, 26 October 2026") were kept at 143, since that was the count on that date.
- **Gate changed:** check-university-count used to demand the exact record count (143). Rishi chose "125+" as the one
  sitewide number, so the gate now accepts only CLAIM_TEXT from scripts/lib/university-count-claim.mjs, and fails if
  lib/data.ts drops below the floor. build-llms-txt prints the same constant. Probe: "143 universities" and
  "125 UGC-DEB universities" both fail, "125+ universities" passes.
- **Not done:** new programme hubs for the added grants, and six September-list universities with no site record.

## 2026-11-06 · UGC-DEB officer contacts on /verify and the UGC-DEB check guide

- **Why:** Rishi wanted students able to contact or complain to UGC-DEB directly. Copied from
  deb.ugc.ac.in/About/Officers on 6 Nov; every name, email and phone matched what he supplied.
- **What:** lib/ugc-deb-contacts.ts holds the officers and ugcDebOfficerForState(); components/verify/UgcDebContacts.tsx
  renders them on /verify (after HowEdifyVerifies) and on every /verify/[slug] page, where the officer for the
  university's state is shown first. A state-by-state section closes /guides/how-to-check-ugc-deb-approval.
- **Source trap:** UGC's own /Contact page still names a former Deputy Secretary (Dr. Salil S). Trust /About/Officers.
- **Stale risk:** officers transfer. Every place prints the checked date and sends readers to the source page. Re-check
  the officers page before any edit, and update UGC_DEB_CHECKED in lib/ugc-deb-contacts.ts plus the guide date together.
- **Also shipped (a4a295f):** the pre-existing lib/data/valid-urls.json and programs-manifest.json regeneration
  (21 hub URLs, Manipal MSc spec rows), on Rishi's go-ahead.

## 2026-11-06 · Guides: UGC online-programme rules added; certificate-mode claim removed

- **Why:** Rishi asked for the UGC (Online Courses or Programmes) Regulations, 2018 on the site for credibility. The two
  validity guides were the natural home, and both already cited "the 2018 Regulations" for something the regulation
  text he supplied never says: that the degree certificate shows "Online mode". The online-vs-distance guide stated it
  and denied it in consecutive sentences.
- **What:** /guides/is-online-degree-valid-india gains "What UGC Requires Before a University Can Teach Online" (passed
  batch in the discipline, no lab programmes, proctored exams, four quadrants, LMS tracking of 2 hours a fortnight).
  /guides/online-mba-vs-distance-mba gains a shorter "Why Online Mode Has Stricter Delivery Rules". Both paraphrase, quote
  nothing over 15 words, and say the 2020 ODL and Online Regulations replaced the 2018 text and are in force.
- **Certificate lines:** both now say it depends on the university and tell readers to ask for a sample certificate. No
  UGC source in hand settles whether the mode is printed, so no rule is asserted either way.
- **Not done:** the 2018 rules were not spread onto hub or university pages; they are identical for every university.
  components/LearningExperience.tsx is imported nowhere, so it was left alone despite its unverified claims.

## 2026-11-05 · Gate: protected AI-cited pages, plus a title freeze on eight review posts

- **Why:** f8d8b5c set the MUJ fake-or-legit post to status 'redirected' on 14 Sep; a0ad337 restored it on 7 Oct. It
  lost most of its AI-feature visibility. Nothing in pre-commit read a post's status, so nothing stopped it.
- **What:** scripts/check-protected-pages.mjs, wired as the 7th gate in .husky/pre-commit. For each path in
  data/protected-ai-pages.csv it fails a commit that unpublishes or removes a lib/blog.ts entry (a slug rename counts as
  removal), removes a /universities id, adds a redirect matching the path (redirects.json and next.config.js evaluated
  with Next's path-to-regexp; middleware.ts by literal text), or noindexes it (index decision evaluated on the working
  tree, plus any staged "index: false" line in a route file serving the path).
- **Freeze to 2026-12-05:** seoTitle, title, h1Title and metaDescription are locked on the MUJ legit, CU, Amity, SMU,
  IGNOU, Symbiosis, JAIN and BITS reviews. Body edits and FAQ appends pass. f61aed3 (28 Oct) retitled five of them
  and left the BITS control alone; holding the copy gives a clean read.
- **Override:** ALLOW_PROTECTED_CHANGE=<path> and a {date, path, reason} line in data/protected-change-log.json dated
  within 3 days. Either alone fails. Git Bash rewrites "/blog/x" in an env var to "C:/.../Git/blog/x", so the gate
  matches the value by suffix.
- **Proved:** a staged 'redirected' status on the MUJ post failed both the script and a real `git commit`, then was
  reverted. Also fired on: SMU title change, BITS slug rename, a redirects.json source, a next.config.js wildcard, a
  middleware key, and "robots: { index: false }" in the blog template. Passed on: SMU FAQ append plus body edit, an
  unprotected title edit, the override with env plus a log line.
- **OPEN:** data/protected-ai-pages.csv holds only the eight frozen posts. The 176-path AI-feature export was not in the
  repo; replace the file with it. The gate fails closed if the file is missing or empty.
- **Side finding:** MODE_UNVERIFIED_UNIS lists 'reva-university-online', which no longer exists in lib/data.ts.

## 2026-11-05 · Title brand suffix: " | EdifyEdu" to " | edifyedu.in" (REVERTED same day)

- **Reverted (baf64b5):** Rishi pulled it over ranking risk; titles say " | EdifyEdu" again. Do not re-propose a
  sitewide title suffix change without GSC evidence that the brand label costs clicks.

- **Why:** Rishi chose it after the second flags pass. Schema names and og:site_name already said edifyedu.in; every <title>
  said EdifyEdu, the likely source of the "EdifyEdu" label on AI Overview citations. Done before the 6 Nov rank re-read,
  so a title-wide change now sits inside that measurement window: read the 6 Nov numbers with that confound in mind.
- **Scope:** root template plus 20 app files with hardcoded suffixes; schema WebSite/Organization names on /fees,
  /methodology and the homepage video publisher. Build: 1,702 titles end " | edifyedu.in", 565 carry no suffix, 1 names
  EdifyEdu in its body (/methodology). Bylines, alternateName and the author jobTitle unchanged.
- **Cost:** clampTitle reserves the suffix, so long titles lose 3 body characters (the Amity test fixture drops "2026").
- **Pre-existing:** the 4th case in lib/seo-title.test.ts (brand drop on an unbreakable token) fails on main before this
  change too; that test is not in pre-commit.

## 2026-11-05 · AI-citation flags, second pass: the open items

- **Review-post fee MISMATCHes (94 primary figures on 24 posts):** read each one. About 85 are scanner false positives:
  semester splits that multiply to the data.ts fee, debunked "circulating" figures, campus-MBA prices, coupons, extras,
  and other universities in link strips. Real errors fixed: JAIN (below), Shoolini PAP split, and the DSU summary card
  (Rs 1,20,000 to Rs 1,30,000, the May 2026 revision the same post already describes).
- **JAIN:** onlinejain.com/online-mba read 5 Nov 2026 lists Rs 1,60,000 (Finance, HR, Marketing, General), Rs 1,75,000
  (6 dual tracks), Rs 1,96,000 (5 analytics and AI tracks), Rs 2,98,000 (ACCA International Finance). The review called
  Rs 1,96,000 the standard fee and carried a Rs 2,20,000 Banking and Finance track the portal does not list. data.ts
  (1,60,000 to 2,98,000) was right. Fixed in the review and 4 other posts. NIRF University 68 (2024) to 62 (2025, Supabase).
  The JAIN spec JSONs say "Rs 1,75,000 to Rs 1,96,000" for AI tracks; not touched.
- **Shoolini PAP:** Rs 31,600 x 4 + Rs 31,600 (13 Aug read) to Rs 33,575 x 4 + Rs 23,700 (Rishi, 4 Nov). The
  blog-fee-allowlist entries moved to the 4 Nov read; check-blog-fees counts per-semester figures as unverified otherwise.
- **Chandigarh review:** NIRF Management "36th" to 32nd (Supabase), FAQ year 2024 to 2025, and a NAAC cycle-end note
  (cycle 1, valid to 9 Sep 2026) beside both NAAC claims.
- **SMU "effective fee Rs 84,000":** correct. onlinemanipal.com/smu-scholarship lists 30% for candidates from Sikkim and
  the Northeast region with address proof; 30% off Rs 1,20,000 leaves Rs 84,000. Answer reworded to state the condition.
- **amrita-vs-nmims WES:** data.ts lists WES for both, but "portable internationally" was unsourced. The answer now
  says both list WES and to check the target country's requirements.
- **BITS "NIRF #16 Overall 2025":** correct, read on nirfindia.org (score 65.06, rank 16) in the browser; plain
  fetches get 403.
- **placements/topHirers:** removed from all 44 hub JSONs. Never rendered; unsourced employer lists and the
  bulk-generated salary sentence. hubConflicts no longer drops Q3 on those hubs, so hubs with PLACEMENT_FACTS gain it.
- **Brand string:** manifest em dash removed; default meta description no longer claims "real placement data".
  The " | EdifyEdu" title suffix was NOT changed: it sits on every page title and inside the 60-char trim budget,
  so it waits for Rishi's call after the 6 Nov rank re-read.

## 2026-11-04 · AI-citation flags: wrong NAAC, NIRF, spec-count and fee claims fixed

- **Source of every corrected value:** Supabase accreditations (joined through scripts/lib/supabase-uni-map.mjs),
  `data/naac-official-2025.tsv` where Supabase has no row (BITS and DY Patil Navi Mumbai are ABSENT), and lib/data.ts
  for spec counts and getExactFee. Each flag in audits/ai-citation-flags-2026-11-04.md was re-probed first.
- **One flag was backwards:** BITS Pilani. The post says NAAC A++ and the official NAAC list agrees (cycle 4, CGPA
  3.68, declared 29-11-2024). lib/data.ts said A+, so data.ts was fixed (naac and the approvals badge), not the post. The wrong grade had been copied into data-slim (caught by check-data-slim-drift), all 10 BITS page-content JSONs (59 places) and the AMU hub JSON; all fixed. A blanket swap in the BITS JSONs also hit two peers (DSU, ICFAI are A+, restored) and two "VIT has A++ over BITS's A+" lines, rewritten as "Both hold NAAC A++".
  The post's "NIRF #16 Overall 2025" was left: it states its category and nirfindia.org returned 403, so it could not
  be checked. BITS spec count 8 to 9 (data.ts lists 9).
- **Vignan:** NAAC A+ to A++ in 11 places across 5 posts (cycle 4, 2024-06-16, CGPA 3.58). The same table had NMIMS
  at A+; NMIMS is A++ (cycle 4).
- **Chandigarh:** NIRF University 25 to 19 in 4 places. The "NIRF Mgmt rank lower than NMIMS" bullet compared a
  University rank with a Management rank; it now compares Management 32 with Management 24. Spec count 23 to 26
  (also in the Sharda hub JSON). The NAAC A+ cycle end (9 Sep 2026) was not added to the post; Rishi decides.
- **Amity review:** 14 to 19 specialisations in the meta description and FAQ; the FAQ list now matches data.ts
  (it named Construction Project Management, which data.ts does not carry). NIRF Management 49 labelled 2025, not 2024.
- **NMIMS NIRF Management #17 to #24** in 7 pairs.ts strings, the NMIMS coupon FAQ (which also said "Verified from
  nirfindia.org") and the MBA hub card. #17 is IIFT. symbiosis-vs-nmims BBA said both hold #11 and are "equally
  ranked"; only Symbiosis holds #11. The flag's "NMIMS #8 University" and "MUJ #3 University" were misreads: those
  sentences are about Amrita and MAHE and both are correct.
- **Shoolini meta description:** Rs 1,18,000 to Rs 1,30,000, now Rs 1,30,000 to Rs 2,00,000 (Rishi's 4 Nov portal
  read: opt-out Rs 1,30,000, regular Rs 2,00,000).
- **Hub JSON:** DY Patil Navi Mumbai NAAC A to A++ (5 places, official list cycle 3), the "no confirmed NIRF rank" lines
  to NIRF University #91, DPU Pune A+ to A++, and the Rs 41,000 to Rs 1,69,000 range (plus the "Rs 41K-1.69L" form and
  the Rs 2,500 EMI derived from it) to getExactFee Rs 1,75,000. Chitkara Rs 50,000 to Rs 3,00,000 (and "Rs 50K-3L") to
  Rs 2,00,000, matching its spec pages. Sharda's unverified Rs 1,40,000 and its derived Rs 35,000 a semester removed;
  getDisplayFee suppresses that fee.
- **internal-links:** dy-patil-online-mba-review moved from Navi Mumbai to DPU Pune, the university it reviews, so
  BlogRelatedLinks and its CollegeOrUniversity JSON-LD point at the right institution.
- **Effect on the AI-citation sections:** hubConflicts no longer drops the fee on the DY Patil Navi Mumbai and Chitkara
  hubs, so QuickAnswers now carries a fee section there.
- **Not fixed (needs Rishi):** fee MISMATCH figures on 24 review posts, SMU "effective fee Rs 84,000", the WES claims
  in amrita-vs-nmims, the placements/topHirers copy, and the "EdifyEdu" title template.

## 2026-11-04 · Chandigarh University Online MBA fees, site-wide

- **New figures (Rishi, from CU's online MBA fee page, 4 Nov):** two variants. 1 value-added certificate: Rs 2,33,500
  list, Rs 1,75,125 after the 25% Early Bird Scholarship (Rs 87,563 a year, Rs 43,781 a semester). 3 certificates:
  Rs 2,38,000 list, Rs 1,90,400 after 20% (Rs 95,200 a year, Rs 47,600 a semester). Pay yearly or by semester;
  financing exists but no EMI is published, so emiFrom is 1,75,125 / 24 = 7,297. Only the MBA changed.
- **Replaced:** the Aug 2026 record (Rs 2,20,000 list; Rs 1,80,400 "Standard" after 18%; Rs 1,65,000 "HBP / Business
  Analytics" after 25%) and its derivatives: per-semester 41,250 / 45,100, annual 82,500 / 90,200, savings 55,000 /
  39,600, EMI 6,875, and the 1.65L / 1.80L / 2.20L / "1.65 lakh" forms. The old variant labels were wrong too: the
  fee page splits the MBA by certificate count, so the two list prices differ (not one Rs 2,20,000 list).
- **Data:** programFees.mba {175125, 238000} so pd.fees "₹1,75,125–₹2,38,000" agrees at rule 1 (checked:
  `getDisplayFee` returns rule 1, not the drift fallback). feeBreakdown.mba uses `modes` with four labelled amounts,
  because `list` holds one number and there are two list prices. feeMin/feeMax, data-slim and fees-hub-data moved
  together (verify-fees). officialUrl stays blank: the fee page's domain is not confirmed under the officialUrl rule.
- **Swept:** mba-seo-overrides (title, description, intro), 3 compare pairs (fee gaps recomputed vs LPU, Amity, MUJ),
  the CU coupon page (base and final fee, the old "Tier 1/Tier 2" FAQ now names the certificate variants), 27 CU spec
  JSONs (templated Tier 1/Tier 2 fee block: list, savings, annual, semester, 18% to 20%, "same base fee" claim
  removed, "full upfront" lines removed because the page publishes no one-time figure), 158 CU mentions in other
  universities' spec JSONs, and about 170 blog figures across 60+ posts. The CU legit post and LPU vs CU post were
  rewritten by hand because their prose explained the old single-list-price model.
- **Derived gaps recomputed, not just the headline:** Chitkara "Rs 35,000 cheaper" to 24,875; NIU "Rs 67,400 more" to
  77,525; Shoolini 21% to 26%; SMU 27% to 31%; MAHE "Rs 1,27,000 more" to 1,16,875; UU "Rs 65,400 cheaper" to 75,525;
  Amrita GM "Rs 11,000 more" to 875; Alliance "Rs 10,000 lower" is now "Rs 125 more". Every one was arithmetic on the
  old Rs 1,65,000 and would have stayed wrong after a headline-only sweep.
- **Stale CU MBA figures that were never the Aug record:** "Rs 1.50 lakh" (6 posts), "₹1L" (career-after-bcom),
  "Rs 1.55L to 2.20L" and similar. These now carry the new floor.
- **Attribution rule used for the blog sweep:** a figure was changed only when Chandigarh/CU was the nearest university
  named before it in the same row or sentence. "Symbiosis SSODL (₹1,65,000)" and CU's BBA/MCA figures were left alone.
  No SVG in the site encodes a CU fee (checked every `<text>` naming CU).
- **Gates:** check-blog-fees regressed on two posts (variant list prices in table cells with no university first cell,
  plus the Rs 62,875 swing). The legit post's five old allowlist entries were removed and four entries with Rishi's
  source added. 28 posts' unverified counts fell; the baseline auto-updated.

## 2026-11-02 · Online DBA section, and a confirmation email that would have mis-sent facts

- **Built:** /online-dba (pillar), /online-dba/dba-vs-phd, /online-dba/dba-fees and six programme pages, all read from
  data/dba-programmes.ts. Pages read `getPublicDbaProgrammes()`, which nulls fees while `feeConfirmed` is false and the
  location while `locationConfirmed` is false, so Rushford and SSBM fees never reach a page, title, schema or JS bundle.
  The finder is a client component and gets prepared props only, because importing the data module there would ship
  the held-back fees to every browser.
- **Fixed in /api/enquiry:** the lead confirmation email fuzzy-matches the `university` field against lib/data.ts. Run
  against the six DBA providers, "Rushford Business School" matched Bangalore University (the abbreviation test hits
  "bu" inside "business"), so a Rushford lead would have received Bangalore University's NAAC and NIRF facts. DBA
  leads now skip the match. The email also linked every program to /programs/{program}, a 404 for DBA; it now links
  /online-dba.
- **Not built, and why:** the /leads CRM has no program dropdown. `PROG_KEYS` in LeadsClient.tsx is declared and never
  read; DBA was added to it so a future dropdown inherits it. app/admin is out of scope (CMS not in use).

## 2026-10-30 · Hidden hubs, round 2: 96 to 80, and rule 4d made a ratchet

- **Unlocked (16), each from the university's own portal on 30 Oct:** PP Savani BBA, M.Com, MSc (CDOE fee table on
  ppsu.ac.in); Desh Bhagat MBA Rs 1,20,000 and B.Com Rs 78,000 (dbuonline.in); JSS BBA Rs 30,000 x 3 years (course
  finder); NIU BBA Rs 1,08,000 (niuonline.edu.in); JIIT BBA Rs 1,39,000 (jiitonline.com); UPES BCA Rs 1,50,000
  (upesonline.ac.in, the domain upes.ac.in links, not online.upes.ac.in); MATS MBA/BBA/BCA/B.Com from its 2025-26
  online fee PDF (vector table, rendered with PyMuPDF); Chandigarh MSc Data Science Rs 1,70,000, Rs 1,27,500 after
  early bird; GGSIPU BBA and B.Com Rs 15,000 x 6 (scanned CDOE Prospectus 2026-27, page 12).
- **Rule 4d leak, caught before push:** `build-placeholder-fee-ranges` kept a range only while two universities held
  it. Fixing MATS left Sage alone on "₹36K – ₹90K", the range fell out of the file on regeneration, and Sage BBA and
  BCA became indexable with the placeholder printed as their fee. GGSIPU would have done the same to Kerala and
  Banasthali. The builder now keeps any range it has flagged before while one holder remains. The file was restored from
  this morning's version and rebuilt (20 ranges). The pushed batches lost ranges too, but every remaining holder was
  still suppressed by the 3x width rule, so nothing leaked live. Checked: no fee-only indexed hub carries a range from
  this morning's list.
- **Not fees, for Rishi (mode questions):** PP Savani BCA is indexed but its CDOE table lists only BBA, M.Com, MSc and
  MBA online. dbuonline.in lists only MBA and B.Com, yet Desh Bhagat BBA and MCA are indexed. GGSIPU's online
  prospectus covers only BBA and B.Com, so the GGSIPU MA hub may not be an online programme. Chandigarh also runs an
  online MSc Mathematics (Rs 1,06,000) that lib/data.ts does not list.
- **Tried and blocked:** Chitkara BBA (Rs 4,00,000 is the ACCA International Finance BBA, not the specialisations we
  list); Christ (online portal refuses connections); KIIT (site gives only a phone number); Banasthali (unreachable);
  Mody and Graphic Era (main sites link no online portal); GJU (fee table is ODL; online codes 81-84 are absent);
  Kerala (only a 2017 fee PDF); Sage, MMU, Vels, Karunya, KSOU, ADBU (no online portal found or site blocked).

## 2026-10-30 · Hidden programme hubs unlocked with portal fees: 106 to 96

- **Why:** scaling, not polish. 106 university programme hubs already render but carry noindex, because
  `shouldIndexProgrammeHub` wants a content JSON or a fee that passes `getDisplayFee`, and every one of the 106 holds a
  placeholder range (29 fail rule 4a width, 77 fail rule 4d shared range). A real fee is the honest unlock. A templated
  content JSON is not: that route produced the fabricated employer lists and reviews fixed on 17 Sep, and 100 templated
  pages for small universities is the profile the Sep 2026 spam update hit.
- **Unlocked (10):** LPU BBA, BA, M.Com, MSc (list Rs 25,000/sem, BA Rs 20,000; 20% Student Grant net, recorded like the
  LPU MBA); JAIN BBA (Rs 1,35,000-1,50,000 by specialisation); Marwadi BBA, B.Com, MSc (one-time vs semester-wise modes);
  Alliance BBA (Rs 1,39,000) and B.Com (Rs 89,000, Rs 1,18,666 with the Honours year). All read from the university's
  own portal on 30 Oct. Marwadi and Alliance get `officialUrl`, each linked from the main university domain.
- **Checked:** each hub renders `index, follow` with the portal fee in the title. Prebuild adds them to valid-urls.json
  on deploy (verified locally: all 10 appear). `programFees` has no `ba`/`msc` keys, so those live in pd.fees and
  feeBreakdown only.
- **Gate fix:** `check-official-urls` compared `feeVerifiedOn` with the UTC date, so a fee verified between midnight
  and 05:30 IST failed as "in the future". It now uses the local date.
- **Parser fix:** `prune-noindex-hub-urls.js` read `feeMax` as the first `feeMax:` in the record text. Marwadi's new
  `programFees` line sits above the top-level field, so it took the BBA's 90,000 as the MBA ceiling and called the
  (indexed) MBA hub noindex. On deploy, prebuild would have dropped a live hub from the sitemap. Both regexes are now
  anchored to their own line. Proven by injecting a no-digit fee on LPU BBA: the check fails on it and passes without.
- **Not unlocked, with reasons:** Chitkara BBA (portal says Rs 4,00,000 "Full Course Fee", nearly double its own MBA;
  needs a second read); Chandigarh MSc (onlinecu.in shows only "25% Early Bird", no figure); UPES BCA and Christ online
  (connection refused); KIIT (403); Graphic Era (main site links no online portal); Karunya (no online programmes linked
  from karunya.edu). The rest are listed for Rishi in `audits/hidden-hub-fees-2026-10-30.csv`.

## 2026-10-30 · Invented student quotes in the Online Manipal, MAHE and MUJ MBA reviews

- **Why:** the 29 Oct nofollow entry left followed Quora links for a look. All 7 Manipal ones backed "student voice"
  cards: 12 cards across `online-manipal-mba-review-2026`, `mahe-online-mba-review-2026` and `muj-online-mba-review-2026`,
  each 30-42 words verbatim (house rule 10 caps quotes at 15). Checked against onlinemanipal.com on 30 Oct: none of the
  3 homepage quotes exist; the MAHE page has one written testimonial (Ashwini S), and the pharma and "study anywhere"
  cards are not on it; the MUJ "Goldman Sachs" card is invented (the closest real one, Hariharan S, says Bajaj Allianz).
  The 4 Quora cards cite one thread (Quora returns 403, so unverifiable), and two of them are the same sentence worded
  differently. The "3,300 learners, 92 percent" pull was credited to MAHE alone in one post and to MUJ in the other.
- **Fix:** the cards are now three real lines, each 15 words or fewer, labelled as the university's own website with a
  marketing caveat: Ashwini S (MAHE page), Divyank Nema and Hariharan S (placements page). The survey pulls are restored
  from the source cited in the MAHE post (Online Manipal report, 6 Jan 2026): 3,300+ learners across MAHE, MUJ and SMU;
  MAHE 92%, MUJ 92%, MAHE mentors 91%. The "LMS and faculty rated highly" and Launchpad lines were dropped. Intro lines no
  longer promise Quora feedback; 3 Quora source entries removed. Div balance checked per post (equal before and after).
- **Placement claims (same day):** none of "93 percent placed, 1,142 offers, Rs 4.2-6 LPA" (MUJ), "Rs 5.49 LPA average,
  Rs 6.48 LPA median, The Week #47" (MAHE) or "Rs 5.49 LPA average, Rs 14.03 LPA highest" (Online Manipal callout) appears
  on onlinemanipal.com. Its only figures are Online Manipal-wide: 2,500+ offers and a 6 LPA average, footnoted as
  depending on work experience and industry. All three now say that, scoped as group-wide. Recruiter lists cut to logos
  the portal shows (Adani, PayPal, PepsiCo, Tata Communications, Infosys, Dell, Flipkart, Amazon, Wipro are not on it).
- **Open:** `ignou-online-mba-review-2026` is built around Quora, Reddit (via jumpnetworks.in), PissedConsumer ("216 reviews, 1.8
  stars") and eduverticals.com; it paraphrases rather than quotes, so it is a decision for Rishi, not a silent cut.

## 2026-10-30 · Software App schema errors on /tools/emi-calculator and /tools/university-comparison

- **Why:** GSC wanted `offers` and `aggregateRating` or `review` on both. Google's Software App rich result requires a
  rating, and neither tool has collected ratings. Adding one would be fabricated markup, the reason `SchemaBlock.tsx`
  dropped its review schema on 2026-08-07.
- **Fix:** both pages now emit `WebPage` (name, description, url) in place of `SoftwareApplication` and
  `WebApplication`. The EMI page keeps its FAQPage block. Built site: 0 pages declare an app type.
- **Next:** click Validate Fix on the Software App report in GSC. Only re-add an app type if real first-party ratings
  exist. The open question on whether /tools/university-comparison should exist at all (it duplicates /compare) is
  unchanged.

## 2026-10-29 · Nofollow on official-source links removed; kept on Pexels photo credits

- **Why:** Semrush flagged 738 nofollow outbound links. Two kinds were mixed together. 764 are Pexels photographer
  credits from `lib/pexels.ts`. 238 were the regulator and university-portal links the house style tells every post to
  cite (deb.ugc.ac.in, naac.gov.in, nirfindia.org, ugc.gov.in, aicte-india.org, official portals). The same domains were
  followed in some posts and nofollowed in others (deb.ugc.ac.in: 153 followed, 92 nofollow), because each batch of
  posts was generated with a different template. Nofollow on a cited source tells search engines we do not vouch for
  it, which is backwards for an independent site whose case rests on official UGC/NAAC/NIRF data.
- **Fix:** removed the `nofollow` token from 236 links in `lib/blog.ts` and 2 in `components/MBAHubClient.tsx`.
  `noopener` and the other rel tokens stay. A line diff with `rel` stripped shows 0 changes outside the attribute
  (checker proven on an injected change).
- **Kept:** Pexels credits stay nofollow. They are attribution, not endorsement, so Semrush will keep reporting about
  that many. Mark the check as ignored there. Followed links to quora.com (9), ignou.pissedconsumer.com,
  eduverticals.com and jumpnetworks.in were not touched. They are not approved sources and are worth a separate look.

## 2026-10-29 · Spec pages served for slugs lib/data.ts does not list: 40 consolidated, 102 listed for Rishi

- **Why:** `resolveSpec` falls back to `programs-manifest.json`, which prebuild rebuilds from the Programs xlsx on
  every deploy. Any spec slug the xlsx holds therefore rendered a self-canonical, indexable 200 page, even when the
  university's `lib/data.ts` record lists the same specialisation under another slug. Bharati BBA served both
  `event-mgmt` and `event-management`, Andhra MA served seven `sociology-*` fragments next to `sociology`, and Shoolini
  BBA had a spec page called "BBA". These are most of the ~100 pages left at depth 4 by the click-depth fix below.
  `SPEC_ALIASES` and the rescue rules are programme-wide, so neither could say "at this university, X is Y".
- **Inventory:** `npx tsx scripts/audit-unlisted-spec-pages.mts` writes `audits/unlisted-spec-pages-2026-10-29.csv`.
  221 xlsx slugs are missing from their university's list: 141 returned 200 in production, 80 were already 404 or 307
  because the hub is gated.
- **Fix:** new `lib/data/spec-slug-consolidation.json`, checked first in `resolveSpec`. 32 aliases resolve to the
  listed slug, so the allowlist builder adds them to the 2f redirect table and they 308 at the edge. 31 come from the
  CSV and the 32nd is Bharati MBA `information-technology-it` to `it-management`, the same direction Jagannath already
  takes. The 8 retired slugs (program names, fragments, multi-name cells) resolve to nothing and 404 at 2f.
  `shoolini-university-online/bba/bba` ranks (49 impressions), so it gets a 301 to the BBA hub in the next.config
  soft-404 rescue list. Regenerated `spec-allowlist.json` and `url-canonical-map.json`. Prebuild's
  `apply-url-canonical-map.js` now drops the 40 from `valid-urls.json` on every deploy (2,887 to 2,847 URLs).
- **Canonical direction:** the slug `lib/data.ts` lists wins, even when it is the uglier one (`event-mgmt`). Pointing
  a listed slug at an xlsx-only slug makes the live page depend on the xlsx. The one exception is the MBA IT pair, which
  follows the sitewide MBA canonical.
- **Left for Rishi (102, class `needs-portal` in the CSV):** they may be real specialisations missing from
  `lib/data.ts`. Each needs the official portal, so none were added or removed. Six listed `lib/data.ts` entries are
  also corrupt and live: "Marke" (MMU B.Com), "Human Re" (MMU MBA, Vels MBA), "Supply" (KSOU BBA), and the single
  comma entries "Economics, English" (Manav Rachna BA) and "Marketing, Finance, HR" (NorthCap BBA).
  `check-spec-names` does not catch truncation or comma lists.

## 2026-10-29 · Click depth: 668 built pages more than 3 clicks from the homepage, now 100

- **Why:** an audit listed 116 pages needing more than 3 clicks. A BFS over the 2,309 built pages from the homepage
  found 668 at depth 4-5, because the audit's crawl is capped. Two causes. (1) Blog pagination linked only the first
  page, the last page and two either side, so archive pages 6-8 sat at depth 4 and their posts at 5. (2) The university
  page renders spec chips for the active programme tab only, and the server HTML shows the first tab. Every other
  programme's spec pages were reached through their hub, at depth 4 (595 pages).
- **Fix:** pagination links every page while there are 20 or fewer (11 now). The university page adds "Specialisations
  in Other Programmes", built from the same server-resolved specHrefs, so an unresolvable slug is never linked.
- **Measured:** depth 4+ went from 668 to 100. Posts now sit at depth 3 via /blog/page/N, and specs at 3 via the
  university page.
- **Left on purpose:** about 89 remaining university pages are spec URLs that lib/data.ts does not list for that
  university. They are near-duplicates that still return 200: Bharati BBA event-mgmt and event-management, MBA
  it-management and information-technology-it, CHARUSAT BBA HR. Linking them would promote duplicates. They belong with
  the split-spec / slug-rescue cleanup. The /compare?a= URLs are robots-blocked (Disallow: /compare?), so they need no
  fix. 55 "unreached" pages are on-demand routes (/verify, gated hubs) that this crawler cannot follow.
- **Open:** /tools/salary-calculator hardcodes salary ranges with no source, and /tools/university-comparison duplicates
  /compare. Both inherit the /tools title, and neither was given more links.

## 2026-10-29 · Title tags over 70 characters: 26 reported, 22 more found by a full-build scan

- **Why:** an audit flagged 26 titles at 76-88 chars. Four causes. 17 blog seoTitles were written long, most with a
  trailing "| Edify". The compare fallback for titles over 70 was itself 76 on long names. The coupon template stacked the
  name, the code and "(Up to Rs 5,000 Off)". /coupons and /guides set their own brand suffix and then the root template
  ('%s | EdifyEdu') added another, which put "EdifyEdu | EdifyEdu" on /guides.
- **Fix:** each seoTitle was rewritten by hand to 60 chars or fewer, front-loading the keyword. Compare, coupon and MBA
  spec hub titles now try the longest form first and use the first one that fits 60. /coupons uses an absolute title;
  /guides drops its own suffix. The Amity verify title loses its suffix (61 chars).
- **Scan beyond the report:** the full-build scan found 22 more over 70: 14 blogs, 6 spec hubs, the online MCA course
  page, and verify/amity. All fixed in the same batch to keep it to one deploy.
- **Dropped claims:** the LPU vs Chandigarh title had "NIRF #19" with no category (house rule), and it is gone. The state
  list titles (Karnataka Rs 30K floor, Tamil Nadu Rs 20K) and the healthcare and IIM ranges no longer carry fee figures.
  Those floors were never checked against lib/data.ts, and a range floor is the IGNOU trap.
- **Resolved same day:** the Symbiosis code was SYMB2026-7500 while every page said "up to Rs 5,000". Rishi confirmed Rs
  5,000. The cause was a tier flattening: TIER_AMOUNTS sets every tier to max 5,000 and base 4,000, but the two premium codes
  kept their Rs 7,500 names. SYMB2026-7500 is now SYMB2026-5K and MAHE2026-7500 is now MAHE2026-5K. MAHE's stackExample
  still said "up to Rs 7,500" and now says Rs 5,000, and the stale tier comment in lib/coupon-pages.ts is corrected. Anyone
  who quotes an old code to a counsellor should still be honoured. MUJ2026-4K and SMU2026-4K also advertise up to Rs 5,000;
  "4K" can be read as the Rs 4,000 base, so they are left as they are.

## 2026-10-29 · Duplicate H1 and title on 28 pages; Course schema GSC report already fixed

- **Why:** an audit flagged 27 blog posts and the NMIMS MBA hub for an H1 that repeated the title tag word for word.
  The blog template renders `seoTitle || title` as the title and `h1Title || title` as the H1, so a post with neither
  field gets the same string in both. 98 posts already had an h1Title; these 27 did not (Shoolini had a seoTitle equal
  to its title). On the hub, UniHero's "admission" H1 and reviewOwnedTitle used the same template, and they matched
  wherever the short name equalled the H1 brand. Only NMIMS matched.
- **Fix:** a distinct h1Title on each of the 27 posts. The H1s carry no fee figures, so the fee gate is untouched. The
  admission H1 is now "{uni} {program} Admission {year}: Specialisations and Eligibility". This changes the H1 on every
  hub that defers to its review blog, not only NMIMS.
- **Check:** a script that compares `seoTitle || title` with `h1Title || title` across the 245 published posts found 27
  before and 0 after. Each new H1 was asserted on its own slug.
- **Course info (GSC, same day):** the "3 fields" errors on 48 review blogs and the "1 field" errors on 26 compare pairs
  predate commit 883c0e1 (28 Oct 19:44). Google's crawl times were 26 Oct 04:48 and 28 Oct 07:31. All 74 URLs live, 100
  Course nodes, carry description, offers.category and hasCourseInstance with mode and workload. No code change; the
  fix needs Validate Fix in Search Console.

## 2026-10-29 · Citation readiness: entity-linked schema, stale NMIMS/Amity fees, EEAT appendices merged

- **Why:** the brief was to make the site the source AI engines and Google cite. Crawler access was already fine (robots.txt
  allows GPTBot, OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot, Google-Extended; each gets 200 at the edge), and
  llms.txt is deliberately not expanded (see the 28 Sep entry). What remained were attribution and accuracy.
- **Entity schema:** blog, guide, best-MBA, online-MCA and about pages declared Rishi Kumar as a fresh unlinked Person with a
  different job title per template. All now carry @id #rishi-kumar and publisher @id #organization, the entities
  app/layout.tsx declares, so citations accrue to one author and one publisher.
- **Stale competitor fees:** Amity at Rs 1,99,000 / 1.99 lakh and NMIMS at Rs 1,76,500, Rs 1,75,000-2,15,000 or Rs 2.10-2.40 lakh
  appeared in 27 posts, against lib/data.ts (Amity Rs 2,07,000-2,25,000, NMIMS Rs 1,96,000-2,20,000) and the two
  universities' own review titles. 87 replacements, each checked to be the Amity or NMIMS row. A site that quotes a
  competitor fee 10-25% off is the one an answer engine stops citing.
- **EEAT appendices:** branch claude/frosty-greider-fa578e merged (23 templated appendices replaced; see its own entries).
  Only conflict: data/blog-fee-baseline.json, resolved as the per-slug max and re-ratcheted by the gate.
- **Result:** fee gate unverified count 2340 at the start of 28 Oct, 2221 now. JAIN appears as Rs 1.50 lakh in several
  comparison tables against Rs 1,60,000-2,98,000 in lib/data.ts; not changed yet.

## 2026-10-29 · Spec content JSON: NIRF branch merged, repeated boilerplate in plain words

- **Why:** spec hubs are the bulk of the "low readability" rows. Their copy is 470k words across 431 files in
  lib/data/page-content, with a reading-ease score of 15. The NIRF-category branch (claude/inspiring-lumiere-b7e14e) was editing
  the same files, so it was merged first (only conflict: this log).
- **Fix:** nine sentences repeated across files (placement-claims caveat in 304, fee recheck line in 289, mode and
  entitlement lines in 37-117 each) rewritten in plain words by a script that walks parsed JSON string values. 397
  files, 971 lines, one-for-one. No fee figure touched; content-JSON, NIRF, em-dash and fee-baseline gates pass.
- **Measured:** spec JSON reading ease 15.0 to 15.7. The low score comes from unique per-university prose,
  not boilerplate. Raising it means rewriting that prose file by file, which is a separate scope decision.
## 2026-10-29 · Templated "EEAT Notes" appendices removed from the last 20 blog posts

- **Why:** batch 2 found invented or contradictory data in all 3 EEAT appendices it touched (JIIT, ARKA JAIN, SMU).
  The other 20 were the same template and the same failure: salary tables and 5-year salary plans with no source,
  competitor tables whose fees and NIRF/NAAC figures disagreed with the rest of the site (SMU at Rs 1.10 lakh in five
  of them, UU Doon at Rs 1 lakh), and "X plus Y plus Z" filler. Some contradicted their own post: Galgotias and UU Doon
  "basic 4-5 specs" against 7 and 8 listed; DSU's callout swapped Financial Management for Supply Chain; MUJ's semester
  fee Rs 45,000 against Rs 46,000 and a "MeritShine" service the review never mentions; MUJ fake-or-legit gave a NIRF
  University rank of 64 that the Online Manipal review assigns to SMU; Symbiosis claimed NIRF Management 11 and AACSB,
  which the review never states; how-to-choose set NIRF and NAAC thresholds that contradicted the guide above it;
  career-after-BCom named ICAI for CMA where the guide says ICMAI.
- **Fix:** each appendix, from the EEAT h2 to the disclaimer, CTA or link-card block, replaced with a short summary built
  only from facts the same post already states: a one-line callout, an honest-gaps or mistakes list where the post had
  material for one, application steps, and at most one closing paragraph. No new fee figures. Fee sentences that were
  kept (Shoolini "Who should choose", MUJ fake-or-legit fee paragraph, career-after-BCom link sentence) are verbatim.
  Internal links in dropped tables were kept where they were not already in the post; one target that does not exist
  (/blog/upes-online-mba-review-2026) was not carried over. Disclaimers, CTA blocks and link cards untouched. One post
  per commit, applied by a script that reads the file fresh each time and writes CRLF; updatedAt set to 2026-10-29.
- **Result:** `grep -c "EEAT Notes" lib/blog.ts` is 0. check-blog-fees and check-nirf-category pass on every commit;
  unverified blog fee figures fell 2323 to 2266. Net -959 lines in lib/blog.ts. Full next build exits 0.
- **Still open (top halves, not touched here):** SMU's fee reads Rs 1,10,000 in the NIU, UU Doon, Online Manipal and
  MUJ reviews and Rs 1.25 lakh in the affordable-MBA guide, against Rs 1,20,000 in the SMU review. DSU's at-a-glance
  box says Rs 1,20,000 while its body says Rs 1,30,000. NIU's comparison table gives Uttaranchal NAAC A, the UU Doon
  review says A+. The MUJ fake-or-legit post calls MUJ both a state private and a deemed university. Online Manipal
  gives MUJ NIRF Management 81 and SMU NIRF University 64 (2024), and Vignan's at-a-glance says "NIRF Top 75 (2024)"
  with no category; none checked against Supabase. The affordable-MBA guide still links Mangalayatan, which carries a
  verify advisory.

## 2026-10-29 · "Low readability" audit rows, batch 2: 19 blog posts rewritten in plain language

- **Why:** the 19 flagged posts scored 1-40 on Flesch reading ease, with ~277 paragraphs over 60 words. Render-time
  splitting (batch 1) fixed paragraph length but not long sentences and heavy vocabulary.
- **Fix:** each post's content and FAQs rewritten in short sentences and plain words via a scripted swap in
  lib/blog.ts (content literal, faqs array, updatedAt), one post per commit. Fee-bearing sentences and FAQ answers
  kept verbatim: check-blog-fees attributes a figure from the surrounding wording, so rephrasing "per semester" as
  "a semester", naming a university in a different clause, or splitting a long sentence moved figures from
  NON_FEE/MATCH to MISMATCH and failed the gate. Restoring the original sentence shape fixed each case.
- **Content defects removed along the way (house-style or factual):** body H1s (4 posts); named competitor citations
  (Symbiosis BBA); unsourced stats (sector headcounts, GDP shares, "percent of cohort from LinkedIn data", salary
  premiums, a "NIRF Hospitality category"); placement claims with no source; a duplicated tail and a cut-off disclaimer;
  repeated links; uncategorised NIRF ranks; and internal contradictions (MUJ fee table Rs 1,40,000 vs its own
  Rs 1,44,500; SMU at Rs 1.10L vs Rs 1,20,000; JIIT and ARKA appendices listing specialisations the programmes do not
  offer; Chandigarh/Amity/LPU rank and NAAC mismatches; UGC-DEB table listing UPES twice and Symbiosis as A+).
- **Measured on a production build (next build exit 0, next start):** reading ease now 33-55 on all 19; paragraphs
  over 60 words down to 8 (all verbatim fee sentences). Fee gate baseline fell 2340 to 2323.
- **Still open:** (1) 23 other posts carry the same templated "EEAT Notes" appendix; all 3 fixed here contained
  invented or contradictory data. (2) Spec-page copy in lib/data/page-content/*.json waits on the NIRF-category branch
  claude/inspiring-lumiere-b7e14e. (3) NMIMS Rs 1,76,500 and Amity Rs 1,99,000 in the profession MBA guides disagree
  with lib/data.ts (Rs 1.96-2.2L, Rs 2.07-2.25L); left unchanged pending Rishi.

## 2026-10-28 · "Paragraphs are too long" / "Low readability" audit rows, batch 1

- **Why:** the site audit flagged ~200 spec hubs, coupon pages and blogs. House style caps paragraphs at 2-4 sentences,
  but blog bodies, FAQ answers and spec content JSON predate it; one coupon disclosure was a single 290-word paragraph.
- **Fix 1, render-time split:** lib/split-paragraphs.ts breaks any paragraph over 55 words at sentence ends outside
  tags and **bold**, into balanced chunks of at most 4 sentences. Applied to blog bodies (app/blog/[slug]), blog FAQ
  answers (BlogClientActions), FAQBlock and spec content JSON (UniSpecBody). No wording, fee or rank changes, and
  lib/blog.ts and lib/data/page-content/*.json are untouched (the NIRF-category session is editing the JSON).
  Abbreviations (Rs., vs., e.g.) and one long sentence are never split.
- **Fix 2, coupon template rewritten in plain words:** app/coupons/[slug]/page.tsx, every amount and code expression
  kept. Dropped the unsourced "tens of thousands of monthly queries" claim (GSC shows ~33 coupon impressions/week).
  The disclosure is now a short lead line plus a bullet list with the same terms.
- **Measured on the dev server:** 19 flagged blogs went from ~277 paragraphs over 60 words to 55, the spec and coupon
  pages sampled to 0. Coupon reading ease 44 to 60. Blog and spec reading ease is unchanged (splitting does not shorten
  sentences); the remaining long paragraphs are 2-3 very long sentences and need the copy rewrite (batch 2+).

## 2026-10-30 · Categorised NIRF ranks in spec hub content that did not match Supabase

- **Why:** the 28 Oct sweep below left 132 mentions that named a category but were wrong. Most used "overall" for
  what NIRF publishes as the University table (CU #19, MUJ #58, Sharda #87, Shoolini #69, Bharati #59, UPES #45, VIT
  #14, MAHE #3), and Supabase's Overall ranks are different numbers (CU 32, MUJ 98, MAHE 14). Others put a University
  rank under Management (Amity "#22 management", LPU "#31"), or carried a number Supabase does not have: Alliance
  "Management #25" (Supabase 71), BIT Mesra "Engineering #54" (51), MAHE "Management #14" (39), Vignan "#75" (70).
  Four institutions had ranks with no Supabase data at all: BITS Pilani "#7 University" (54 mentions), IIFT
  "Management #17", SASTRA "#29", JIIT "Engineering #83".
- **Fix:** where Supabase holds the rank under another category, the category was corrected. Where the category
  exists with a different number, the Supabase number was used and any superlative built on the old number was
  dropped ("one of the stronger privately-run business schools", "top-15 in management"). The rank was removed for
  the four institutions with no Supabase NIRF row, and the sentence rewritten so it still reads. 73 exact-text
  rewrites, 130 edits in 42 files, computed from the original text and written once per file.
- **Verified:** all 1,775 categorised NIRF ranks in page-content now match a Supabase rank for a university named
  in the same string. 21 of them sit next to a different university's name (e.g. "vs CU's A+, NIRF #8 University")
  and match the university the sentence is about. check-nirf-category and check-page-content-json pass.
- **Still open:** ranks written without "NIRF" ("VIT (#11) or SRM IST (#18)" on the SASTRA hub) are outside both
  checks. BITS, IIFT, SASTRA and JIIT need a Supabase NIRF backfill before any rank can return to their pages.

## 2026-10-28 · Bare "NIRF #N" in spec hub content (lib/data/page-content)

- **Why:** NIRF publishes separate tables, so a rank without its category misleads. CU is University #19 but
  Management #32; Chitkara's hub told readers "NIRF #19" and "NIRF #78 ranking" with no category. check-nirf-category
  only scanned templates, so the 431 page-content JSON files were never gated. Re-probe on 28 Oct: 905 bare mentions
  in 270 files (the brief said ~898 in ~309; it had moved).
- **Fix:** each mention was attributed to a university (the nearest name on the same line, else the next name in the
  sentence, else the file's own university) and joined to Supabase `accreditations` (body NIRF) through
  scripts/lib/supabase-uni-map.mjs. 782 matched one Supabase rank and now read "NIRF <Category> #N". When a rank sat
  in two categories (MUJ #58 University/Engineering, Chitkara #78 University/Management, UPES #45 University/Research)
  University was used. About 120 matched nothing and were removed, never re-guessed: Integral "#101" (Supabase: Pharmacy #40
  only), BITS Pilani "#7" (BITS is absent from Supabase), MAHE "#6", CU "#28", Symbiosis "#20", Shoolini "#92",
  LPU "#19", VIT "#11", Vignan "#73/#75" and others. About 50 needed a sentence rewrite rather than a clipped
  phrase, e.g. "Integral has NIRF #101 ranking (Galgotias is unranked)" (Galgotias holds Pharmacy and Law ranks), a CU
  bullet saying Amity and LPU had a "higher NIRF overall rank" (they rank lower in every category), and "If NIRF top 20
  matters ... Symbiosis (NIRF #20)" (Symbiosis is University #24). Edits were computed from the original text for all
  files and written once per file.
- **Gate:** scripts/check-nirf-category.mts now also fails on a literal "NIRF #N" in lib/data/page-content/*.json
  with no category word beside it. Self-test covers 4 bare prose forms and 6 categorised ones. Proved by restoring
  one bare "NIRF #19" in the Chitkara marketing hub: the gate exited 1 and named the file and sentence.
- **Still open:** 132 mentions that already carried a category before this fix do not match Supabase, mostly BITS
  "NIRF #7 University" (54, absent from Supabase), "Overall" used to mean University (CU, MUJ, Sharda, Vignan),
  Amity "Management #22" (Supabase: 49), Alliance "Management #25" (71), IIFT "Management #17", SASTRA "#29",
  BIT Mesra "Engineering #54" (51). The gate checks that a category is present, not that it is right. Bare ranks
  without the word NIRF ("VIT (#11)") are also outside the gate.

## 2026-10-28 · wa.me "429 broken link" rows in the site audit

- **Why:** the crawl report listed 2-3k outbound wa.me links returning 429. They are not broken: a browser gets a 302 to
  api.whatsapp.com. WhatsApp rate-limits a crawler that requests wa.me once per page across ~3,000 pages. Three
  always-rendered anchors caused every row: the BottomNav WhatsApp tab and WhatsAppSticky (one per page each), and the
  blog share button in BlogClientActions.
- **Fix:** those three are now buttons that call openWhatsApp (lib/open-whatsapp.ts), so the same URL opens on click and
  no href reaches the HTML. Anchors that render only after a form step (success or fallback) are unchanged, since a
  crawler never reaches them.
- **Verified on the dev server:** 0 wa.me hrefs in the HTML of 9 page types (blog, blog index, programme, spec hub,
  university, verify, coupon, CGPA, home). Clicking each button calls window.open with the same URLs as before, and the
  bottom-nav tab matches the other tabs' size, colour and font.

## 2026-10-28 · /cdn-cgi/l/email-protection 404s from body text emails

- **Why:** GSC reported /cdn-cgi/l/email-protection as a 404 linked from three login/admission blogs and the
  Mangalayatan verify page. The 27 Oct fix wrapped only mailto links (footer, about, contact and so on) in EmailOff.
  Cloudflare also obfuscates plain-text addresses, so admissions@ and csrc@ in blog bodies and FAQ answers, plus
  hello@ in the VerifyAdvisory note, still became email-protection links.
- **Fix:** one EmailOff pair around the whole body in app/layout.tsx, with the per-page wrappers removed. The markers
  do not nest: an inner email_on switches obfuscation back on for the rest of the page, so keeping the old wrappers
  would have left everything after the first one exposed.
- **Verified on the dev server:** on the 4 reported pages plus /, /contact, /about, /methodology, /privacy-policy and
  /terms, every address in visible HTML sits between the single email_off and email_on. The addresses that sit after
  email_on are in Next's script payload, which Cloudflare does not rewrite.

## 2026-10-28 · Course schema: GSC "missing field" errors on review blogs and compare pages

- **Why:** GSC Course info flagged 48 review/legitimacy blogs (description, offers and hasCourseInstance missing) and
  every /compare pair page (description missing). The blog Article carried a bare Course node in `about`, and Google
  validates a nested Course like a top-level one. The compare Course nodes had offers and an instance but no description.
- **Fix:** app/blog/[slug]/page.tsx now gives the about-Course the post's metaDescription, offers from
  getProgramSchemaOffer (same fee path as SchemaBlock, a bare Offer with category when the fee is suppressed) and an
  online CourseInstance. The node is dropped for mode-unverified universities, the same gate hub and compare pages use.
  app/compare/[pair]/page.tsx adds a neutral description to both Course nodes. No new fee or accreditation claims.
- **Verified on the dev server:** all 48 blog URLs from the GSC report emit one Course with all three fields; sampled
  compare pages (amity-vs-lpu-bca, sharda-vs-galgotias-bba) emit two complete Course nodes. The other Course emitters
  (programs, coupons, UniversityPageClient, SchemaBlock) already carried all three.

## 2026-10-28 · MBA EMI no longer printed on non-MBA programme pages

- **Why:** u.emiFrom is entered against the MBA fee and EMI is not stored per programme, but programme hubs and spec
  pages printed it for every programme. LPU BCA and MCA said "EMI from ₹6,708" (LPU MBA), MUJ BBA ₹6,517 against a
  ₹4,000 chart. EMIPlans was worse: it split u.feeMin (the MBA fee) into 6/12/24-month plans on every hub.
- **Fix:** programmeEmiFrom(u, program) in lib/seo/display-guards.ts returns emiFrom for MBA and 0 otherwise. The hub
  and spec FAQs, the FeeBreakdown EMI row and EMIPlans use it, and the university page FAQ drops the EMI clause for a
  non-MBA programme. Non-MBA FAQs say "EdifyEdu does not list a verified EMI figure for this programme yet." This
  follows the existing MBA-only rule in ProgramPageClient and UniversityCard; no EMI is derived from a fee.
- **Verified in the build:** ₹6,708 is on the LPU MBA hub 4 times and on its BCA, MCA and BBA hubs 0 times; MUJ ₹6,517
  is on the MBA hub 14 times and on BBA 0 times. EMI Plans renders on the MBA hub only.
- **Not changed:** compare pages and the university overview still show emiFrom labelled as the university EMI.
  A real per-programme EMI needs a data field, which only Rishi can fill.

## 2026-10-28 · LPU BCA fee confirmed

- **Rishi confirmed:** ₹20,400 per semester (6 semesters, ₹1,22,400 semester-wise) or ₹1,11,360 lump sum. The
  ₹1,22,400 the hub showed since 10 May was the semester-wise total, never read from the portal, and hid the cheaper
  lump sum. lib/data.ts now carries a feeBreakdown.bca payment-mode breakdown like MCA, and programFees/pd.fees hold the
  range, so the hub title, tile, schema and FAQ read ₹1,11,360–₹1,22,400 with both modes labelled.
- **Blogs:** two sentences that called ₹1,22,400 the total now give both modes (online-bca-fees-india-2026-compared,
  best-online-bca-colleges-india-2026). The lump sum in the second is allowlisted because the sentence also names Amrita.
  Sorted fee tables and the ₹1.22L quick-facts cell are left as they are: still true, as the semester-wise figure.
- **Still open:** both LPU BCA and MCA hubs print "EMI from ₹6,708", which is the MBA emiFrom.

## 2026-10-28 · "bits pilani wilp" and "uu online" in hub H1s; LPU BCA/MCA fee audit

- **Why:** Semrush Position Tracking (27 Oct, mobile) has "bits pilani wilp" (12,100/mo) and "uu online" (2,400/mo)
  outside the top 100. Neither string was in the hub H1: UniHero builds the H1 from getShortUniversityName(u.name),
  which strips the bracketed "(WILP)", and nothing anywhere on the Uttaranchal hub said "UU Online".
- **Fix:** UniHero/UniProgramBody take an optional `h1Name` for the brand segment; app/universities/[id]/mba sets it
  for two hubs. BITS H1 is now "BITS Pilani WILP Online MBA 2026: ...", Uttaranchal "Uttaranchal University Online
  (UU Online) MBA: ...". The Uttaranchal hub intro (lib/mba-seo-overrides.ts) and its review blog H1, lede and first
  paragraph carry "UU Online". Hub titles unchanged: Uttaranchal's is deliberately review-owned.
- **Not changed:** the BITS review blog. Its title, H1 and intro already say WILP, with 102 mentions in the body, and it
  is cited in an AI Overview. The BITS hub title and intro already said WILP.
- **Spotted, not fixed:** the BITS hub TL;DR says "Rs 75,000 to Rs 1,80,000" beside a ₹3,12,400 fee tile, and the hub
  says NAAC A+ / NIRF #7 University while the review says NAAC A++ / NIRF #16 Overall. Needs a Supabase check.
- **LPU BCA/MCA:** neither hub shows the counsellor line. BCA shows ₹1,22,400 (programFees and pd.fees, set 10 May in
  cb36baf, never portal-verified), the same figure the BBA posts give as LPU's BBA net after a 20% grant. MCA shows
  Rishi's ₹1,17,440 / ₹1,30,000. Both hubs print EMI ₹6,708, which is the MBA emiFrom. Waiting on Rishi for BCA.

## 2026-10-28 · UniversityCard page weight (scaling)

- **Why:** production /universities served 750 KB of HTML on 28 Oct, 287 KB of it `style=""` attributes copied onto
  each of the 143 cards. Listing pages grow linearly with the catalogue, so every new university paid that cost again.
- **Fix:** static inline styles in components/UniversityCard.tsx became `uc-*` classes in app/globals.css. Brand colour
  and initials background stay inline because they vary per card.
- **Measured locally:** one card 5,643 → 3,651 bytes (−35%); /universities DOM 1.44 MB → 0.50 MB in dev. Every computed
  style of all 43 elements in a card matched the old build (0 diffs, same wait time; a first comparison taken before
  fonts and logos loaded showed 3 false height diffs). Also shrinks the homepage and every programme hub that lists cards.
- **Blog pagination (Rishi approved 28 Oct):** /blog rendered every post (473 KB in production, 137 KB of it client
  payload for a category filter). Now /blog is page 1 (featured + 24) and /blog/page/2..N hold the rest, 24 each,
  server-rendered with no post list shipped to the client. Local /blog 154 KB. Every one of 245 published posts is
  linked from exactly one archive page (checked by fetching all 11 pages). Page N is self-canonical with its own title;
  dynamicParams=false so /blog/page/1, /blog/page/12 and /blog/page/abc are real 404s.
  - **Not in the sitemap, on purpose:** archive pages are crawl paths, not ranking targets, and the posts are already
    listed. Keeping them out also means no static URL list to update when the page count changes.
  - **Category filter removed:** it could not work across pages, and BLOG_CATEGORIES holds 36 values, many duplicates
    ("University Review" / "University Reviews", "Career Guide" / "Career Guides"). Normalising them to ~8 would make
    category hub pages worth building; not done.
  - Two sidebar Trending chips share /blog/ugc-deb-approved-universities-list-2026, which threw a duplicate-key
    warning; keyed by label now. The duplicate link itself is unchanged.

## 2026-10-28 · Press coverage from the 27 Oct release

- **Source:** the PR distribution report (PR-2627076959) lists ~130 placements of one story. Only the recognisable
  outlets went on the site: ANI (already there), The Tribune, LatestLY, Punjab Kesari English, plus WebIndia123 on
  /about only. All four new URLs returned 200 on 28 Oct. "Mint-Money" (mint-money.in, ~7K visits/month) is not
  Livemint and was left out so nobody reads it as Mint coverage; Google News and Bing News are aggregator searches,
  not coverage.
- **Homepage strip:** syndicated cards show outlet and date only, because the same headline five times reads as filler.
- **Schema:** the layout Organization gains `subjectOf` NewsArticle entries, not `sameAs`, which is reserved for
  profiles of the same entity. **llms.txt:** a Press coverage section, generated by build-llms-txt.mjs.

## 2026-10-28 · Post-merge title fee fixes (on 7d5b96b)

- **Bharati Vidyapeeth MBA, confirmed by Rishi 28 Oct:** ₹1,78,000 total is current (₹1,76,000 tuition and exam plus ₹1,000
  registration and ₹1,000 admission), ₹1,68,000 paid in full (₹10,000 one-shot discount, verified 8 Aug). Record: feeBreakdown
  list 178000 / net 168000 "paid in full upfront", programFees 168000-178000, feeMax and pd.fees 1,78,000, officialUrl
  bharatividyapeethonline.com, feeVerifiedOn 2026-08-08; data-slim and fees-hub-data.json mirrored. Review blog title
  "Bharati Vidyapeeth Online MBA Fees 2026: ₹1,78,000", H1 and meta carry ₹1,68,000, direct-answer block added, FAQ
  gains the discount. Three posts that called ₹1,76,000 the total now say ₹1,78,000 (event-management FAQ and prose,
  hospitality table, Maharashtra table). Lines saying ₹1,76,000 tuition plus exam stay, because that is accurate.
  Not touched: emiFrom 5375 (origin unknown) and per-semester cells (₹40,000 / ₹44,000) in the event-management tables.
- **Symbiosis review:** title and H1 now show the ₹3,70,000 sticker. ₹3,15,000 is the price after the ₹55,000
  scholarship, which needs two years' work experience (SSODL fee table); the meta description now says so.
- **Shoolini review:** title and H1 back to "Shoolini Online MBA Review 2026: Pharma and Biotech". The hub keeps
  "shoolini university mba fees". The pre-merge `title` field said "₹1.18L", which the body contradicts, so it was
  not restored.
- **Galgotias:** officialUrl https://galgotiasonline.edu.in (linked from galgotiasuniversity.edu.in, not the
  galgotiasuniversityonline.com lookalike), feeVerifiedOn 2026-08-07 (Rishi). Its MBA page printed the same ₹80,200
  total on 28 Oct.
- **IGNOU:** officialUrl https://ignouiop.samarth.edu.in, feeVerifiedOn 2026-10-27, the date the July 2026 session
  MBA fee was read there (d92f9d7). That commit changed blog posts only; the record has said ₹66,000 since 79e26cc.
- feeVerifiedOn is record-wide, but for Galgotias and IGNOU it covers the MBA fee only: Galgotias MCA and IGNOU
  BCA/MCA stay on DRIFT_PAIRS. Nothing renders from the field; only check-official-urls reads it.

## 2026-10-28 · Review blog owns "{uni} online MBA (fees)"; MBA hubs de-targeted; MBA route collision fixed

Rishi's call, from Semrush tracking (27 Oct, mobile: blogs 4-10, hubs 33-54) and Aug GSC (blog beat hub in 10/10 pairs).
Hubs keep BBA/BCA/MCA programme-fee searches.
- **22 review blogs** retitled: title, seoTitle and H1 lead with "{Uni} Online MBA Fees 2026" plus the fee from
  getExactFee (list price where the fee has a labelled discount). Amity and MUJ carry Rishi's figures and a
  direct-answer block under the H1. Amity's old top box sent fee readers to the hub; it is now the answer block.
- **No fee figure** in three titles, on purpose: Chandigarh (body gives the ₹1,65,000 early-bird net as the fee and
  never the ₹2,20,000 list), Shoolini (old title said ₹1.18L; body says ₹2,00,000 sticker, ₹1,30,000 / ₹1,58,000
  after scholarship, and data holds only the nets), NIU (no exact fee in lib/data.ts). Fix those bodies, then add it.
- **22 MBA hubs**: a keywordLink in lib/internal-links.ts marks the review as owner. Hub title and H1 become
  "{Uni} Online MBA: Specialisations, Eligibility and Admission" and the hub links the blog with the anchor
  "{Uni} Online MBA fees and review". Description, intro and fee body unchanged. Existing blog-to-hub links stay.
- **Left out:** BITS Pilani (blog cited in the AI Overview; hub has no keywordLink, so it stays fee-led) and DY Patil
  (the review is mapped to D.Y. Patil University, Navi Mumbai at ₹1,75,000, but its body quotes ₹1,89,400, which
  looks like Dr D.Y. Patil Vidyapeeth; needs Rishi). Galgotias BBA hub and the MUJ fake-or-legit post untouched.
- **Route collision (the bigger finding):** app/universities/[id]/[program] prerendered "mba" for 13 top
  universities, and that output replaced the [id]/mba route's HTML at the same path. So the Amity, NMIMS, Symbiosis,
  LPU, MUJ, MAHE, SMU, Chandigarh, Jain, Amrita, Sharda, Chitkara and Alliance MBA hubs never served
  MBA_SEO_OVERRIDES or the MBA route's title. The live Amity title "Amity Online MBA Fees 2026 | edifyedu.in" came
  from the generic template. Removed "mba" from that list. Sharda, Chitkara and Alliance render the same titles as before.
- **MUJ review** cited Shiksha and College Vidya (blacklisted) as feedback sources and used &mdash;. Removed.
- Allowlisted Amity ₹4,49,000 (Construction Management, verified 7 Aug) and MUJ ₹46,000 per semester.
- Measure in GSC from ~2026-11-25 (28 days after deploy): Pages.csv blog vs hub per pair, control = BITS and DY Patil.
- **Held before merge (Rishi, 28 Oct):** Shoolini MBA hub keeps its fee-led title and H1 (hub ranks 12 for "shoolini
  university mba fees", blog 34), via keepHubTitle; its new link to the review stays. BITS hub unchanged. Chandigarh
  blog and hub restored to main exactly (no keywordLink; the [program] route still prerenders its MBA hub, so it renders
  as before) until Rishi confirms its fee. DY Patil never changed. Controls are now BITS, DY Patil, Chandigarh, Shoolini.

## 2026-10-28 · LPU MCA and Amity MCA fees confirmed; Shobhit verify link; Uttaranchal on MBA spec hubs

Rishi confirmed:
- **LPU MCA:** ₹32,500 per semester or ₹1,17,440 one-time. The record held two disagreeing unverified figures
  (programFees ₹1,29,600, pd.fees "₹1.08L"). It now carries a payment-mode breakdown.
- **Amity MCA:** ₹1,99,000. The Aug ₹1,70,000 is superseded.
- Both MCA pairs are off the drift list, so their compare cells show numbers again.
- **LPU MBA tiers** reconfirmed.
- **Shobhit:** Shobhit Institute of Engineering & Technology is Shobhit Online. Its verify page now links the profile
  and back, as a manual override entry.
- **Blog posts quoting the old figures** were corrected: LPU MCA "Rs 1,29,600" / "Rs 1,08,000" (online-mca-india-2026,
  mca-after-bca-is-it-good-2026, online-mca-amity-vs-lpu-2026, online-mca-fees-india-2026-compared) and Amity MCA
  "Rs.1.7L" (amity-online-mca-fees-review). A FAQ that said the LPU saving was "in Amity's favour" now says LPU is
  Rs 69,000 to Rs 81,560 cheaper. Four LPU figures in multi-university sentences are allowlisted, because the blog
  gate cannot attribute them to LPU.
- **Uttaranchal** was missing from every MBA spec hub because its lib/data-slim.ts record had no mbaSpecs. It now
  mirrors the 8 specialisations already in lib/data.ts, and nothing new.

## 2026-10-28 · Fee display unified on getExactFee: cards, hero, schema, titles, compare FAQs

Rishi's rule from the tech-health review: every fee is exact rupees, labelled list vs discount or payment mode, never
read from an abbreviated "₹X.XXL" string or raw feeMin/feeMax. Several surfaces broke it.
- University cards printed raw slim fees ("₹100K" for ₹99,600).
- The hub hero and spec cards printed getDisplayFee's compact form.
- Spec-page titles printed compactFee(pd.fees) with no getDisplayFee gate, so suppressed placeholders reached titles.
- The overview page quoted the MBA-led feeMin–feeMax range for every programme tab.
- FeeBreakdown divided totals by semesters.
- Schema used 161000 for LPU.
- Hand-written compare FAQs quoted unlabelled ranges.

All now route through getExactFee and lib/seo/program-schema.ts. Uttaranchal gets a feeBreakdown from Rishi's
26 Oct chart. The 22 compare fee FAQs are generated from the table's values, and the /programs/mba fee range is
generated from data.

Cost, flagged for Rishi: 179 programme fees whose only figure is an abbreviated string now show the counsellor line.
List-price titles raise the headline figure for discounted universities. Before/after per string:
audits/fee-display-unify-2026-10-28.csv; summary and remaining surfaces: audits/fee-display-unify-2026-10-28.md.

## 2026-10-27 · Fee review round 4: Amity BBA payment modes, MUJ/UU checked, two unsourced FAQ claims removed

- Amity BBA gets a `feeBreakdown` with `modes`, a new form for payment options that are not a discount. It renders
  "₹1,75,120 one-time; ₹1,99,000 semester-wise total" (Rishi, portal, 7 Aug 2026). Previously it showed the counsellor
  line, because its only figure was an abbreviated "₹1.99L".
- MUJ and Uttaranchal fees are Rishi's 26 Oct entries and current. Every semester figure times semesters equals the
  stated total (MUJ MBA 46,000 × 4 = 1,84,000; UU MBA 25,900 × 4 = 1,03,600). MUJ breakdown source relabelled to
  his entry.
- The MBA spec-hub FAQ lost "most programmes fall between Rs 1,50,000 and Rs 2,50,000" and "one-time payment discounts
  of Rs 10,000-20,000 are common". Neither had a source; nothing replaced them.
- Found, not changed: UniHero and the specialisation cards print getDisplayFee's compact form ("₹99.6K"), even where
  exact rupees are stored. Uttaranchal ranges are list vs scholarship and print unlabelled.

## 2026-10-27 · Compare and spec-hub fees in exact rupees, discounts labelled, no derived per-semester

c83b505 printed getDisplayFee's min/max in the compare table. Those come from parsing pd.fees, which is often
abbreviated: LPU's "₹1.61L" became ₹1,61,000 against a portal figure of ₹1,61,600. Chandigarh's "₹1.80L" is not a CU
figure, and both CU values were early-bird nets with no label. The per-semester row divided that total by four, giving
a ₹45,000 CU never publishes. Rishi caught it before merge.

Fix: lib/fees.ts getExactFee keeps getDisplayFee as the gate. It takes rupees only from an exact numeric field that
agrees with it, and returns nothing otherwise. New lib/data.ts `feeBreakdown` holds list price, labelled net and
published per-semester figure:
- LPU and CU MBA: Rishi's verified Aug 2026 values.
- MUJ MBA and MCA: the portal figures already in its comment.

Five known drift pairs show the counsellor line. The MBA spec-hub range, FAQ and per-university table use the same
path. The live floor there was "₹28K", a regex fragment. 11 of the 20 c83b505 values were wrong; the full table is in
audits/tech-health-2026-10-27.md.

## 2026-10-27 · Tech-health decisions: DY Patil verify link, visible fees via getDisplayFee, Course startDate removed

Rishi's calls on audits/tech-health-2026-10-27.md.
1. `dy-patil-navi-mumbai-online` maps to `dy-patil-university-online` in verify-slug-overrides.json, as a manual entry
   with provenance (7 Aug audit: that record is Navi Mumbai, the Pune one is dr-dy-patil-vidyapeeth-online). Not a
   name match, so it is recorded separately. BS Abdur Rahman and Shobhit stay unlinked pending confirmation.
2. /programs "Min Fee" read the raw u.feeMin minimum (₹0 on nine programmes). Now the lowest getDisplayFee value or the
   counsellor line, but the block is in an unreachable fallback branch and renders on no page, live or local. The first
   report called it a visible bypass; it is not.
3. The compare pair table read u.feeMin/feeMax for MBA and programFees for the rest, bypassing getDisplayFee, so it
   could disagree with the hub it links: 17 Total Fees cells and 3 Per Semester cells changed. Suppressed fees show
   the counsellor line, never a number. Before/after values are in the audit report.
4. Course `startDate` was a hardcoded `{year}-07-01`: unsourced, and already in the past. Removed with no replacement.
5. The "check available scholarships" link goes to /coupons, not the /compare that the old redirect ended at.

## 2026-10-27 · Semrush site audit: Course schema, dead and redirecting links, email, blog related links

Semrush crawl of 27 Oct (4,383 pages, 2 healthy). Full numbers and the weak-page list: audits/tech-health-2026-10-27.md.

1. Course schema. SchemaBlock put `courseMode` on the Course itself as well as its CourseInstance; schema.org only
defines it on CourseInstance, which was the 2,421 errors. Removed. The overview page's Course node read the MBA-led
u.feeMin/feeMax and put lowPrice/highPrice on a plain Offer; it now gets getDisplayFee-backed offers from the server.
Compare pair Course nodes had no hasCourseInstance or offers.category and bypassed getDisplayFee; fixed, and gated on
mode-unverified like SchemaBlock. /programs and coupon nodes used `PT2Y`, which is not ISO 8601; now `P2Y`/`P3Y`.
/programs dropped a derived "Fees from ₹XK" floor from its schema description. 14 validator issues on 10 sample pages to 0.
2. Dead links. /verify built hub links from the Supabase slug plus Supabase programme names, never through the hub
allowlist. Now resolved to the lib/data id by the exact-name-matched overrides file and gated on hubResolves + isLinkable.
VerifyHero's hand-kept SLUG_MAP is gone; it mapped Amity Rajasthan onto Amity Online. ProgrammeComparisonTable and the
/programs spec hubs linked u.programs-derived hubs and the hub's spec slug for every university; both now resolve through
the middleware allowlists (new resolveSpecHref mirrors middleware section 2). safe-internal-links lacked the BA, MSc and
BSc allowlists middleware added on 29 Aug, so overview pages never linked those hubs. 199 real dead links to 0.
3. Redirect links. Spec chips slugified display names into 308 aliases (human-resource-management); verify programme rows
pointed at the legacy /programmes/ path; 19 blog-body hrefs used old slugs or dead posts. 857 to 0. The legacy
/ugc-approved-online-universities redirect pointed at a 404 post and now points at the live UGC list.
4. Email. Cloudflare rewrote every mailto into /cdn-cgi/l/email-protection, a 404 link on all 3,217 pages. Wrapped in
email_off/email_on comments (components/EmailOff.tsx), so it survives obfuscation being on or off.
5. Blog related links. "Related Guides" was the three newest posts on every post, so older posts were linked only from
/blog pagination. lib/blog-related.ts picks by shared universities, category and tags and spreads inbound links.
29 weakly linked posts to 0.

## 2026-10-27 · All 16 remaining MBA spec hub titles cut to 60 characters

Keyword gap MBA spec rows (project management 480, marketing 390, operations 390, international business 210, IT 210, and
others) are Missing. Every override used "Online MBA in X 2026: Top Universities, Fees, ... | edifyedu.in" at 69-80 characters;
clampTitle keeps the suffix and cuts the words. Now "Online MBA in X 2026: UGC-DEB Universities" (or "...: Universities"
when longer than 60). Finance description dropped its derived "Fees from ₹80K to ₹3.7L" range.

## 2026-10-27 · /programs/mba and two MBA posts retitled for keyword-gap head terms

"online mba courses" (8,100/mo), "online mba courses in india" (3,600) and "online mba in india" (2,900) are Missing while
/programs/mba sits at 6.93 with 0.16% CTR. Title now "Online MBA Courses in India 2026: 121 UGC-DEB Universities" (58), H1
aligned. online-mba-for-working-professionals-india (1,300 + 260 + 170/mo, position 26.9): 77-char seoTitle cut to 56 and an
answer-first description. online-executive-mba-india-2026 (390/mo): 72-char seoTitle cut to 57.

## 2026-10-27 · MBA healthcare and HR spec hubs retitled for keyword-gap rows

"online mba hospital administration" (P1, 1,000/mo) and "mba in hr management online" / "mba in human resource management
online" (P2, 480 + 320/mo), all Missing. /programs/mba/healthcare-management led with "Fees From ₹80K", a derived lowest
fee, and never said hospital; now "Online MBA Healthcare & Hospital Administration 2026" with a matching H1. The HR title
ran 87 characters; now "Online MBA in HR Management 2026: UGC-DEB Universities" (54). No fee figures.

## 2026-10-27 · Unsourced salary-source bylines and invented completion rates removed from blog posts

House rule: no fabricated stats, approved sources only. A scan of published posts found 52 with statistic-like claims
that cite no approved source. This pass covers the two clear-cut kinds; salary figures in body text await Rishi.

1. 18 bylines read "Salary data sourced from NASSCOM Tech Hiring Report 2026, Naukri.com Job Speak Q1 2026, 6figr ...
AON ... LinkedIn India Hiring Index ...". None is an approved source and the named reports could not be confirmed. Each
now says salary figures are indicative ranges, not survey results. Plus 4 one-offs: a Bengaluru line citing "LinkedIn
alumni cluster analysis", two "2024-25 cohort feedback/analysis" lines, and "UGC ODL Regulations 2018" (it is 2020).
Official-source bylines (IIM portals, Pay Commission, RBI, NAAC) were left alone.

2. Completion and drop-out rates in 7 posts ("35 to 45 percent complete in 2 years", "60 to 75 percent"), attributed to
"analysis of 4 batches". No university or UGC publishes these. Two sections replaced with an honest one listing what to ask
the university (maximum duration, structure, re-registration, exams); single sentences reworded without the figure.

## 2026-10-27 · New post: online diploma courses, from the UGC-DEB register and AICTE handbook

Keyword gap diploma rows: "online diploma courses" (P3, 3,600/mo), "online diploma courses after 10th" 390, "apply diploma
online" 390, "online pg diploma" 260, "online diploma courses in india" 260, "diploma in civil engineering online" 260.
UGC notice F.No. 1-34/2024 scopes the ODL/Online Regulations to degrees and two-year PG diplomas. The HEI register lists 8
online PG diplomas for 2026-27 (Amity 4, VTU 4) and 18 ODL entries. AICTE APH 2024-27 cl. 5.1(b) bars ODL for engineering
diplomas. Diplomas after Class 10 and certificates are outside UGC-DEB; the post says to check the awarding body and makes
no claims beyond that.

## 2026-10-27 · "Is online MBA worth it" rewritten: fabricated statistics removed

Keyword gap "Worth-it guide: online MBA" rows (3,240/mo: "is an online mba worth it" 1,300, "is online mba worth it" 1,300,
"...in india" 320, "online mba with placement" 320). The target post is-online-mba-worth-it-2026 (position 8.16, 0.17% CTR)
carried figures with no approved source, against the house rule: completion rates ("60 to 75 percent" online, "35 to 45
percent" IGNOU), a nine-row employer acceptance table attributed to a "Naukri 2025 HR survey of 1,200 HR managers",
"UGC data from 2022 showed enrolments jumped 179%", salary uplifts of 20-50%, two invented CTC/ROI tables, "IGNOU Rs
31,500" (data: Rs 66,000), "after 2022 UGC confirmed" (it is Regulation 22 of 2020) and a byline citing "5 years of
counsellor alumni data".

Rewritten on the same URL and title: answer-first, sourced to Regulations 14 and 22, the one-year circular and the DEB
register; fees deferred to the comparison tool; an explicit "what we cannot tell you" section saying no official salary
or completion data exists. FAQs rewritten (FAQPage schema intact). Unverified fee figures in the post: 8 -> 0.

## 2026-10-27 · New post: online MSW, from the UGC-DEB HEI programme register

Keyword gap rows "online msw programs" (P2, 590/mo) and "masters in social work online" (P2, 390/mo). The August 2026
DEB PDFs name programmes without a mode, so used the full register at deb.ugc.ac.in/Home/HEI_Prog_List, which has year,
session and mode columns. 2026-27 July session: Online MSW entitled for Guru Ghasidas Vishwavidyalaya, Integral, Parul,
Amity and University of Lucknow; 29 universities in ODL (30 rows). IGNOU and Mizoram were online in 2025-26 but not
2026-27. No fees or NAAC grades stated; facts from the register and the 2020 Regulations only.

## 2026-10-27 · Exact-match anchors to consolidate five commercial queries onto the review blogs

Semrush Position Tracking (India, mobile, 27 Oct) showed Google ranking the wrong URL for five queries: "Symbiosis
online MBA" (/mba/international-business at 73), "Galgotia MBA fees" (hub at 33, blog at 4 for the "galgotias"
spelling), "Sikkim Manipal University MBA fees" (hub at 50, blog at 4), "Amrita online MBA" (/mba/finance at 88) and
"XLRI MBA fees". The competing hubs and spec pages linked the blog only under its full title, or not at all (the
Amrita MBA hub had no UNIVERSITY_PROGRAM_LINKS entry), so nothing on the site told Google which page owns the query.

New `keywordLink` on ProgramLinks, rendered by ReviewKeywordLink on the hub (inside ProgramBlogLinks, above the
existing list) and on every spec page under it (UniSpecBody). 37 pages: Symbiosis 10, Galgotias 8, SMU 7, Amrita 12.
XLRI has no hub, so its link is one sentence in the IIM ranking post. No existing link removed, no title or fee changed.

"Galgotia" spelling added to the Galgotias MBA review intro and to the Galgotias BCA hub intro (new BCA_INTRO_OVERRIDES
in app/universities/[id]/bca/page.tsx). Not the BBA hub: it is cited in an AI Overview, so its copy was left alone.

Open: the Galgotias review's first paragraph still links the hub with the anchor "Galgotias University online MBA
fees", which votes the other way. Left in place because links were not to be removed; worth revisiting at the next
position read. The IIM ranking post now has 11 internal links, one above the house 10.

## 2026-10-27 · /fees retitled for "online mba fees"

Keyword gap "Fee guide: online MBA fees" rows: "online mba fees" 3,600/mo, "mba online courses fees" 1,300, "online mba
courses fees" 1,000, all Missing. /fees sits at position 7.02 under a 79-character "Online University Fees 2026: Compare
125+ UGC-DEB Approved Programs | EdifyEdu" title that never said MBA. Now "Online MBA & Degree Fees 2026: 125 Universities
Compared" (56 chars); "& Degree" because the table is MBA-led but lists every university. Description leads with total
fees and says fees are indicative. No figures changed. The blog fee guide (mba-fees-india-complete-guide-2026) covers
campus MBAs too and was left alone.

Flag for Rishi: several posts call "IGNOU MBAOL at ₹31,500" the cheapest UGC-DEB MBA; lib/data.ts and getDisplayFee give
IGNOU MBA ₹66,000, and ₹31,500 is IGNOU's BA fee in another post. Not changed pending his confirmation.

## 2026-10-27 · One-year online MBA answered from the UGC circular; Jindal section corrected

Keyword gap rows "one year online mba" (P1, 720/mo) and "1 year online mba" (P2, 390/mo). The existing post
1-year-mba-india-executive-mba-2026 (position ~8, 1,233 impressions) called O.P. Jindal's 12-month online MBA
"India's only 1-year fully online UGC-recognised MBA" with "Graduation with 50% marks" eligibility.

UGC circular F.No. 7-2/2026 (DEB-NWR), 28 July 2026, read from the original: a one-year online PG may be offered
only where the two-year online PG is already UGC-entitled, admission is restricted to four-year Honours graduates,
and MBA/MCA/PGDM entry follows the regulator. Added an answer section and FAQ built on it. Jindal is an Institution
of Eminence and not on the August 2026 UGC-DEB list, so the section now says that and tells readers to confirm the
approval and eligibility with JGU. Removed "only" superlatives, "top 5% globally", "no other Indian online MBA
holds AACSB", and an unverified alumni-employer and salary list.

## 2026-10-27 · BA, MA and MSc programme hubs: titles and copy for the keyword-gap head terms

From the keyword gap export: "Programme hub: online BA" (12 rows, 8,120/mo, head term "online ba degree" 1,900),
"online MA" (10 rows, 5,620/mo, "ma degree online" 1,600) and "online MSc" (13 rows, 5,540/mo, "msc maths online"
880), all status Missing. The hubs existed with the generic "Online BA India 2026: N+ UGC-DEB Colleges" title and a
one-line description. Now: titles naming the degree ("Online BA Degree in India 2026: 27 UGC-DEB Universities"),
answer-first descriptions under 145 characters (the clamp had been cutting longer ones mid-list), and hub copy giving
level, duration, entry and the most-offered subjects from lib/data.ts (BA: Political Science 17, English 15, History
15; MA: Sociology 23, English 22; MSc: Mathematics 7, Data Science 4). Psychology is left out while its status is
open with Rishi; it is sixth for both BA and MA, so a top-five list omits it without taking a side.

## 2026-10-27 · Amity WASC (USA) and QAA (UK) restored, sourced to the official portal

On 26 Oct these were removed from the Amity MBA intro and an MBA spec FAQ because lib/data.ts approvals did not list
them. amityonline.com shows "WASC Accreditation (USA)" and "QAA (UK) Accreditation" badges and an FAQ claiming WASC,
and university portals are an approved source. Restored at Rishi's request, worded as what Amity lists on its
portal; added both to Amity's approvals in lib/data.ts. Blog mentions of "Amity WASC+QAA" are left as they are.

## 2026-10-27 · NIRF 2025 checked at the source; Mumbai and Shivaji blog ranks fixed

Read the NIRF 2025 University and Management tables on nirfindia.org (tbl_overall, plus the 101-150 and 151-200
band pages). They confirm every value used in the blog corrections: University MAHE 3, Amrita 8, Chandigarh 19,
Amity 22, Symbiosis 24, Kalasalingam 28, LPU 31, Madras 38, NMIMS 52, Mumbai 54, MUJ 58, JAIN 62, Christ 63;
Management Symbiosis (SIBM) 11, NMIMS 24, Amrita 26, Chandigarh 32, MAHE (TAPMI) 39, LPU 44, Amity 49, Christ 57,
JAIN 73, MUJ 81.

Fixed in online-mba-maharashtra-2026: University of Mumbai "#61" -> #54; Shivaji "#65" -> the 151-200 University band.
Yenepoya is also in the 151-200 band with no Management rank; the #63/#57 line flagged earlier is about Christ
University and is correct. lib/data.ts holds Shivaji and Yenepoya as unranked (999), which is consistent with a band.

## 2026-10-27 · Blog posts quoted stale and wrong NIRF ranks

No gate covers lib/blog.ts. An audit of all 375 "NIRF #N" mentions, each matched to the university named just
before it and checked against lib/data.ts (which matches Supabase accreditations for these universities, NIRF
2025), found a family of posts, mostly online BBA guides, repeating one stale set in the present tense: Chandigarh
#28 / #36, LPU #38, Symbiosis #19, MAHE #7 / #4, sometimes tagged (2024). Current: CU #19, LPU #31, Symbiosis #24,
MAHE #3, all University category. Also wrong: MUJ "#32 University" x3 (58; 32 is CU's Management rank), Amity
"#51" x2 (22), JAIN "Management rank #62" (73; 62 is its University rank), "MUJ unranked" (58), MAHE "#3
management ranking" (it is University).

Pass 1 (63 edits) changed a number only when the nearest university named before it in the same sentence owned
that stale value, adding the category and turning an adjacent (2024) into (2025). Pass 2 (21 edits) used exact
strings for sentences pass 1 could not attribute. Comparisons that remain true with current ranks were kept
(CU still outranks LPU; MAHE is still highest). Audit after: 214 of 375 verified, up from 144; the rest are
labelled ranks of institutions outside lib/data.ts (XLRI, BITS, Jamia Hamdard) or matcher misreads.

Flag for Rishi, not changed: posts give Yenepoya NIRF #63 University / #57 Management, Shivaji #65 University and
University of Mumbai #61, while lib/data.ts and Supabase have Yenepoya and Shivaji unranked and Mumbai at 54.
Needs a nirfindia.org check. Several posts still cite "Amity WASC+QAA", removed from Amity's MBA intro on 26 Oct
because lib/data.ts approvals do not list it.

Follow-up (same day): the stale set also sat in table cells and short forms ("<td>#28</td>", "LPU #38, Amity #51",
"NIRF rank: #28 University") across eight BBA posts. Pass 3 fixed rows by the university the row names and inline
"#N" by the nearest university name in rank-shaped context; pass 4 used post-scoped exact strings in the
Chandigarh and LPU reviews and the best-online-BBA list, where sentences name no university. 0 stale #28/#38/#51
left in those posts. Pass 1 had turned "institutional" into "Universityal" in 2 places; repaired. Tamil Nadu
MBA post's #38 (Madras) and #28 (Kalasalingam) are correct and untouched.

## 2026-10-27 · Em-dash sweep, part 2: component and page prose

Visible em dashes in app/ and components/ (comments stripped; admin, blog/write, leads and api excluded): 194 in
57 files, including page titles and descriptions in the guides, tools, compare, programs and university-programme
layouts. Same rule as part 1: a short label (5 words or fewer) before the dash takes a colon, anything longer or a
Yes/No opener takes a comma, a parenthetical pair becomes commas. 177 replaced in 52 files.

Left by design: standalone "—" placeholders in empty table cells and calculator outputs, code comments, and the
out-of-scope admin/CMS pages. Verified on dev: 0 visible em dashes on /, /about, /compare, /tools, /guides,
/programs, /blog, /privacy-policy and an MBA hub, titles included.

## 2026-10-27 · Static NIRF ranks: wrong numbers and no category outside the gate

check-nirf-category only sees templated ranks. A scan of literal "NIRF #N" in app/components/lib (not blog) found 43;
each number was matched against lib/data.ts nirf / nirfMgt.

Wrong numbers, now corrected: homepage Symbiosis "#47" (data: University 24, Management 11; card now #11 Mgmt) and
MAHE "#4" (University 3); EdifyRecommends MAHE "#6" (3); data-slim approval badges MAHE "#14", Amrita "#7" (8),
KL "#46" (26), Alliance "#25" (it has only Management #71). The slim approvals are now copied from lib/data.ts, which
already carries labelled badges; Chandigarh has none there, so its badges come from nirf/nirfMgt (#19 Univ, #32 Mgmt).

Category added: homepage JAIN, 9 EdifyRecommends tags, MBA spec FAQs (NMIMS and UPES now give the Management rank),
compare pair LPU, Amrita coupon FAQ, MUJ tagline (111 chars). Verified on dev: homepage 9 ranks and /programs/mba
50 ranks, none bare. Rescan leaves 19, all in comments, app/blog/write (CMS, off limits) or lib/reviews-data.ts.

Flag for Rishi: lib/reviews-data.ts holds 85 named "student reviews" for 10 universities ("Rahul Sharma, Delhi ...
Edify helped me choose") with outcomes like "Got a 25% hike", two citing MAHE as NIRF #6. components/ReviewsBlock.tsx
is its only importer and is not rendered anywhere; the rating schema it fed was removed on 2026-08-07. Dead, but
fabricated testimonials in the repo are one import away from shipping. Recommend deleting both files.

## 2026-10-27 · check-nirf-category catches "#${...nirf...}"; 7 more bare ranks fixed

The ComparisonTable bare rank (fixed in 73c72f9) slipped past the gate because PATTERN only matched "NIRF #${expr}".
Added PATTERN2 for "#${expr mentioning nirf}" with the category accepted before the # (label: 'NIRF University',
(Uni) #) or after it ("#${u.nirf} Univ", "(Mgmt)"), plus a 3-entry ALLOW2 with reasons (a column headed "NIRF
University" on /best-online-mba-india, the internal enquiry email, the internal leads tool). Self-test now includes
the exact ComparisonTable form: 3 of 3 caught, 0 false positives. Proven both ways: 7 hits on the unfixed pages, 0 after.

Fixed: university overview schema description ("NIRF ranked #22." -> "NIRF #22 University."), UniProgramBody NAAC FAQ
(nirfForProgramme, so MBA/BBA give the Management rank), MBASpecHubClient fallback (Univ), FeesTableClient (Univ),
/programs/mba/specializations/[spec] table (Management first), UniHero badge label "NIRF" -> "NIRF Univ", and
UniversityPageClient quick facts labelled the University rank "NIRF Overall", a different NIRF table.

Also lib/specFaqs.ts (static prose, outside both patterns): "MAHE (NIRF #3)" -> NIRF #3 University category; dropped
"Amity (WASC+QAA)", the same unbacked claim removed from Amity's MBA intro on 26 Oct; fees now exact from
getDisplayFee (IGNOU Rs 66,000, Galgotias Rs 80,200).

## 2026-10-27 · University-page comparison table: uncategorised NIRF rank and MBA fees on every programme

components/ComparisonTable.tsx (peer table on every /universities/{id}/{programme} and spec page) printed
"NIRF Rank #11" from u.nirf, so SRMIST's MBA page showed its University rank with no category instead of
Management #56. Its "Fees (from)" row read uni.feeMin, which is MBA-led, so BBA/BCA/MCA pages compared MBA fees.
check-nirf-category missed it because it only matches the NIRF #${expr} template form.

Now: formatNirfBadge short style ("#56 Mgmt", "#57 Univ", Management first for MBA/BBA), and a "{programme}
fees" row from getDisplayFee. Verified on dev: SRMIST MBA, Amity BBA and Amity MBA tables.

## 2026-10-27 · Em-dash sweep: spec-page prose, careerOutcome lines, footer and trust bar

House style bans em dashes. A rescan of the 200 non-MBA spec pages found one in the body of 99 of them, from
lib/content.ts spec prose (481 em dashes) and lib/data.ts careerOutcome strings (163), plus the footer and the
navbar trust bar on every page.

- content.ts: in each string, a short label (5 words or fewer, no sentence punctuation) before the dash becomes
  "Label: rest"; anything longer becomes a comma; "Yes —" becomes "Yes,". Multi-line markdown templates get the
  same rule per line. 463 strings and 15 template lines; 1 left, in a code comment.
- data.ts: 155 templated "— recognised for corporate hiring" endings became commas. Eight hand-written lines were
  rewritten, dropping unsourced claims ("3000+ company placement network", "Coursera certifications") and
  naming NIRF categories (Andhra #23 University, SRMIST #56 Management, both from lib/data.ts).
- Footer and Navbar trust bar.

Result on dev: 0 visible em dashes on spec pages (was 1+ on all 200).

Still open: component JSX on university pages and the homepage (17 on /, 9 on an MBA hub), under the
em-dash baseline. Also found: the university-page comparison table prints "NIRF Rank #11" with no category
on an MBA page (SRMIST University rank); check-nirf-category only catches the NIRF #${} template form.

## 2026-10-27 · MUJ and MAHE MSc listed "General Management" as the specialisation

Both records had MSc specs ["General Management"] while their own verified comments (onlinemanipal.com,
2026-10-06) say MUJ awards only MSc Mathematics and MAHE awards Biostatistics, Financial Economics, Data
Science and Business Analytics. /universities/{id}/msc/general-management was in the sitemap for both.

Changed: lib/data.ts specs for both MSc blocks, and MUJ's truncated careerOutcome ("(MUJ) – O —");
removed the two stale programs-manifest.json rows the resolver still accepted; rebuilt spec-allowlist.json;
valid-urls.json drops the two old URLs and adds msc/mathematics (MUJ) and the four MAHE specs; two
permanent redirects send the old URLs to each /msc hub (same pattern as the Chitkara fix, ae6c00e).
Verified on dev: 4 new pages 200 + index, old URLs 308 to the hub.

Not changed: spec pages show the programme-level fee range (MAHE ₹1.6L-₹2.8L on every spec, though Data Science
and Business Analytics are ₹2.8L); that is how all spec pages work today.

## 2026-10-27 · Programme hubs and spec pages: wrong programme titles, MBA fees on non-MBA pages, unsourced salary stats

Bucket A rows /programs/bsc (bsc online 1,570, pos 27-79) and /programs/bba (online bba 1,110, pos 40-51).

**1. 53 of 200 non-MBA spec pages in the sitemap had another programme's title.** lib/content.ts is keyed by
specialisation only, so /programs/bba/finance was "Online MBA Finance — Careers..." and six BCA pages said MCA;
63 titles had an em dash. Now: the content.ts title/description is used only if it names this programme and has
no em dash, else a data-built one ("Online BBA in Finance 2026: 27 UGC-DEB Universities"). Rescan: 0 wrong
programme, 0 em dash, 0 duplicate titles, all under 60 chars. Overview and "Why X?" lists that name another
programme are replaced or hidden (BBA Finance opened with "India's highest-paying MBA specialisation").

**2. MBA fees on every non-MBA page.** ProgramHubClient, UniversityCard and ProgramPageClient read
u.feeMin/feeMax and emiFrom, which are MBA-led. /programs/bba cards showed MBA fees; 18 MA/BA/M.Com spec pages
showed "From ₹0". The page now resolves each university's fee for the programme via getDisplayFee and passes it
down; unknown shows "Fee on request"; EMI hidden off MBA. No hub-wide "from X" floor (never derive fee
superlatives: Sathyabama BBA ₹15K-₹45K sits at the 3x limit, IGNOU BA ₹9,600).

**3. Unsourced stats.** "Salary Range ₹4L–₹18L" on every hub and "₹3L–₹15L" default / content.ts salary on
spec pages: replaced with Level/Mode. Spec stat "Universities 8" counted the capped card list (BBA Finance has 27).
UG spec pages said "3-year postgraduate program". Hub FAQ claimed "most programmes offer zero-cost EMI" and
50% marks for UG entry; now Class 12 incl. open schooling, validity cites Reg 22 (2020 Regs).

**4. BSc hub** now answers the real query: Reg 4 lab proviso, so only lab-free BSc runs online; title "Which
Subjects UGC Allows Online". The old description listed Mathematics, CS and IT, none of which we hold.

Not fixed, flagged: body em dashes on 99 spec pages come from content.ts whyChoose/skills and data.ts
careerOutcome prose (em-dash baseline); MA/BA hub descriptions list Psychology (open dispute with Rishi);
MUJ and MAHE list "General Management" as an MSc specialisation (looks like a copy error, needs portal check).

## 2026-10-27 · Bucket C complete: online B.Tech, B.Ed and PGDM explainers; MBA vs PGDM post corrected

Rishi approved aicte-india.org and ncte.gov.in as sources for these three posts (memory: feedback_regulator_sources).
aicte-india.org resets connections from this machine; the Approval Process Handbook 2024-27 was read from the
government-hosted copy (cdnbbsr.s3waas.gov.in) and the working-professional provision from PIB, 6 Dec 2023.

- /blog/online-btech-mtech-india: UGC notice para 6(i); UGC Regs 2020 Reg 4(C)(ii) proviso bars lab-based
  programmes online except programming and coding, which is why MCA/BCA run online; AICTE APH cl. 5.1(b).
- /blog/online-bed-course-india: NCTE Regs 2014 Appendix 10 (read from the scanned gazette pages). The ODL B.Ed
  is for trained in-service elementary teachers or face-to-face TE graduates only, with six months of contact
  programme and three months of teaching practice. No NCTE norm for an online B.Ed.
- /blog/online-pgdm-india: the one "yes" in the series. APH Chapter V lets standalone institutes offer PG
  diplomas in management online with AICTE approval, if NBA 700/1000 or NIRF top-200 institution.

Corrected mba-vs-pgdm-online-india-2026: its "Can You Do PGDM Online?" section said "effectively no" and
called the regulatory standing "ambiguous at best". AICTE rules say otherwise; rewritten and linked.

## 2026-10-27 · Bucket C: online LLB/LLM explainer; fabricated online-LLM list removed from the LLM guide

New post /blog/online-llb-llm-india ("online llb course" 2,400/month). UGC notice F.No. 1-34/2024 (DEB-I)
para 6(ix) prohibits Law "including their allied domains" in ODL and online mode, which covers the LLM.
Checked the August 2026 DEB list: no Bachelor or Master of Laws entry; NMIMS is listed for BBA, B.Com, MBA
and MBA (WX) only.

llm-course-duration-fees-scope-india-2026 (1,306 impressions) had a section titled "LLM Online Programmes
UGC-DEB Approved India 2026" listing NMIMS Global Online LLM ("UGC-DEB approved", Rs 2.10 lakh), JAIN Online
LLM (Rs 1.50 lakh), IGNOU Master of Laws (Rs 30,000) and a Symbiosis distance LLM (Rs 1.60 lakh). None can
exist under the prohibition; they read as fabricated. Removed, with a visible correction note in the post,
plus the fee-table row, the modes section, a Honest Gaps bullet and an FAQ line that assumed distance LLMs.

Not fixed in that post (out of scope, flag for review): salary bands, named employers and fee ranges are
unsourced throughout; same template family as the PhD full-form post.

## 2026-10-27 · Bucket C: online PhD validity explainer; PhD full-form post corrected

New post /blog/online-phd-in-india (online phd cluster, ~1,000-1,300/month per keyword). Sourced from the
gazetted texts, not summaries: UGC PhD Regulations 2022 (Gazette 7 Nov 2022) Reg 4, 9(1), 13, 14; UGC
public notice F.No. 1-34/2024 (DEB-I) para 6; UGC Equivalence Regulations 2025 (Gazette 4 Apr 2025).

Finding worth keeping: web summaries say foreign online degrees cannot get UGC equivalence. That was the
2023 draft. The final 2025 text has no online exclusion; a Standing Committee assesses each case on credits,
contact hours, thesis evaluation and hands-on components, and franchised qualifications are excluded
(Reg 3(4)). The post says "not automatically equivalent", not "banned".

Corrected phd-full-form-doctorate-meaning-india (50,657 impressions): it credited the ban to "UGC's 2020
guidelines", claimed without source that "several IITs" run part-time PhDs, and said foreign DBAs are
"not recognized by UGC but recognized by international employers". Replaced with the regulation-cited
version and a link to the new post.

## 2026-10-26 · Item 10: online degree scholarships post

New post /blog/online-degree-scholarships-india (keyword gap item 10, "online degree scholarships" 590/month).
The plan flagged it as likely blocked on per-university data. We hold verified scholarship figures for two
universities only (Uttaranchal 30%, MUJ 15%, January 2027 charts), so the post does not rank or list offers.
It answers from UGC Regulation 14(2) of the 2020 ODL/Online Regulations instead: fees must be declared on the
website, paid only to the university, and reserved-category waivers follow Central or State orders. No claim
about any named government scheme, since none is on the approved source list.

The five rupee figures classify as NON_FEE in the scanner and passed only because the post is dated on the
baseline day. Allowlisted against the charts recorded in lib/data.ts so they do not depend on that.

The existing online-mba-scholarship-india-2026 post had zero impressions in six months of Pages.csv. One of
its five duplicated Related Reading cards now points at the new post, so link count is unchanged.

## 2026-10-26 · "Online Online" in descriptions and schema names

u.name already ends in " Online", and 14 visible template lines appended Online again: the BBA, BCA and MCA spec
meta descriptions ("KL University Online Online BBA in Finance"), the BBA/BCA/MCA hub Course schema names, the
overview ItemList and Course schema, the [program] hub schema and OG alt, and the /programs card schema.
All now use formatUniversityDisplayName(u.name). Verified on the dev server: 0 occurrences on the KL BBA spec,
Amity BCA spec, MCA, MA pages. The only remaining doubles are in meta keywords arrays, which Google ignores
and nobody sees; left as is.

## 2026-10-26 · 26 all-caps university names, 8 wrong cities, overview fee for a 404 MBA hub

Keyword gap improve track, Bucket A part 3. Started as the "five duplicate-title
groups" item from part 1. Re-probed on the dev server: every page in those groups
(University of Mumbai /bba /bca /mba /mca, Madurai Kamaraj /bca /mba /mca,
Hindustan /bba /bca, Jagannath /bba /bca /mca) returns 404. The duplicates were
build files for routes the edge never serves, so there was nothing to fix. The
live titles in each group are distinct.

The probe found three real defects instead.

**1. Overview title advertised an MBA fee for an MBA hub that 404s.** Part 1
gated the overview fee on u.programs.includes('MBA'). University of Mumbai and
Madurai Kamaraj list MBA but have no MBA programme details, so the hub 404s and
getDisplayFee fell back to the record's feeMin/feeMax: ₹90K-₹2L (shared by 7
records) and ₹75K-₹1.8L (shared by 11), placeholder ranges. The description also
listed programmes whose hubs 404 (Mumbai: "MA, BBA, BCA" with only MA live).
Fix: the overview metadata uses getResolvableProgrammes(u) for both the programme
list and the MBA-fee gate. 8 descriptions change, none end up empty, and both
placeholder fees are gone.

**2. 26 records named in capitals** ("UNIVERSITY OF MUMBAI Online"), the August
2026 UGC-DEB batch. The name rendered 95 times on Mumbai's page, including the H1
and schema. Proper-cased with official styling (MATS University, SAGE University,
Dayalbagh Educational Institute, Chhatrapati Shahu Ji Maharaj University, Deen
Dayal Upadhyaya Gorakhpur University) in lib/data.ts, lib/data-slim.ts,
data/fees-hub-data.json and the MATS MCA content JSON. Nothing matches records by
name; the verify slug map is precomputed.

**3. Eight wrong cities, which feed schema addressLocality.** University of Mumbai
Pune -> Mumbai, Madurai Kamaraj Chennai -> Madurai, Shivaji Pune -> Kolhapur,
University of Kerala Kochi -> Thiruvananthapuram, Guru Jambheshwar Rohtak ->
Hisar, CSJM Lucknow -> Kanpur, MJP Rohilkhand Lucknow -> Bareilly, Dayalbagh
Lucknow -> Agra. Fixed in lib/data.ts and the slim mirror.

**Caught and reverted:** I first moved iiit-bangalore-online to Bengaluru because
of its id. The UGC-DEB list (audits/ugc-deb-2026-08/university-status.csv) puts
"INTERNATIONAL INSTITUTE OF INFORMATION TECHNOLOGY" in Telangana, and IIIT
Hyderabad and IIIT Bangalore share that official name. The record is IIIT
Hyderabad and only its slug is wrong. City stays Hyderabad; the name now says
Hyderabad, matching its existing TITLE_NAME.

**Open, for Rishi:** the iiit-bangalore-online slug names the wrong institute
(renaming needs a redirect). The same record says NAAC A++ in the naac field and
"NAAC A accredited" in its description; an accreditation claim, so left alone.

## 2026-10-26 · MBA hub intros rewritten as direct answers (Amity, LPU, NMIMS, Chandigarh, Symbiosis)

Keyword gap improve track, Bucket A part 2. These hubs rank 38-61 for "X online
mba fees". The override intro is the first paragraph under "Programme Overview"
and the most extractable text on the page, but it opened with positioning copy and
three of five never stated the fee.

Each intro now answers in order: total fee and duration, eligibility, NAAC,
UGC-DEB, NIRF Management rank, specialisation count, then the verify directive.
Every figure comes from lib/data.ts through getDisplayFee.

Claims removed because the data did not back them:
- LPU "15+ specializations" (data lists 12), "one of the top-rated programs in
  North India", "weekend live sessions".
- Amity "EMI from ₹8,906" (emiFrom is 8,625), and "WASC and QAA" accreditations,
  which are not in its approvals.
- Chandigarh intro still led with NIRF University #19 on the MBA page; now
  Management #32 with the University rank in brackets. Its scholarship sentence
  said the offer was "verifiable on the UGC-DEB and NAAC public registers", which
  do not list scholarships. "CUOnline platform" weekend classes also dropped.
- Symbiosis "placement data" (the page cites none).

Verified on the dev server: all five pages render the new paragraph.
Measure with the Bucket A part 1 set around 23 Nov.

## 2026-10-26 · NIRF ranks always name their category; overview titles carry the searched brand and a labelled MBA fee

Keyword gap improve track (audits/keyword-gap-plan-2026-10-26.md, Bucket A).

**1. Bare NIRF ranks in 25 templates.** Meta descriptions on university, MBA,
BBA, BCA, MCA, programme and spec pages printed "NIRF #22" with no category, as
did the programme hub cards, blog sidebar, navbar search and a FAQ answer that
called the University rank "overall". `lib/seo-title-builder.ts`
`buildUniDescription` picked whichever of the University and Management ranks
was smaller and printed it unlabelled. The MBA template led with the University
rank even when a Management rank existed (Amity: University #22, Management #49).

Why it matters: NIRF publishes separate tables, so a bare rank is wrong for the
reader and for every AI answer that quotes the snippet. It had shipped three
times before (memory: feedback_nirf_category) with nothing gating it.

Fix: `nirfForProgramme(u, programme)` in `lib/data-slim.ts`, next to the existing
`formatNirfBadge`. Management first for MBA/BBA/PGDM, University otherwise,
category always named. All templates now call it. `clampDescription` drops a
rank orphaned by a word-boundary cut, which is how KL University's BCA spec page
still showed "NIRF #26" after the template fix.

Gate: `scripts/check-nirf-category.mts` in pre-commit, with `--self-test`.
Proven against the pre-fix tree: it flags 25 bare ranks there and 0 now. A
production build scan of 1,805 university pages finds no bare rank in any title
or description. Out of scope: rank claims inside `lib/blog.ts` prose.

**2. University overview pages (/universities/{id}).** The title read
"Amity Online 2026: Fees ₹207K-225K | EdifyEdu". Three problems: the searched
phrase is "amity university online" (22,200/month), the fee was the MBA range
labelled as the whole university's fee (feeMin/feeMax are MBA-led, see
project_programme_faq_fee), and it bypassed `getDisplayFee`, so a suppressed fee
could still print. Now: "{brand} Online 2026: Courses, MBA {fee}, NAAC {grade}",
fee from `getDisplayFee(u, 'MBA')` and omitted when suppressed or when the
university has no MBA. A short `SEARCH_BRAND` map covers the brands whose title
name differs from the search (Amity University, LPU, JAIN, Uttaranchal (UU)).
Titles fit by dropping "| edifyedu.in" first, then NAAC, then the fee, because
`clampTitle` kept the suffix and cut Amity's title down to "Courses". All 143
titles are 60 characters or under; 90 carry a labelled MBA fee.

**3. MBA SEO overrides (`lib/mba-seo-overrides.ts`).** NMIMS claimed NAAC A+
in its description and intro; `lib/data.ts` has A++. Chandigarh's MBA page
showed its University rank #19; now Management #32. LPU, NMIMS, DY Patil and
MAHE titles ran 69-75 characters with no fee on fee queries; now fee-led from the
governed figure. NMIMS now names Narsee Monjee (9,900/month, KD 0, absent from
every title and description). DY Patil's description said "Mumbai/Pune campus",
mixing D.Y. Patil University, Navi Mumbai with Dr. D.Y. Patil Vidyapeeth, Pune;
it now says which institution it is.

**Seen, not fixed (pre-existing, layout title pattern):** five duplicate-title
groups among indexed pages, e.g. University of Mumbai /bba /bca /mba /mca all
titled "University of Mumbai Online (MA, BBA, BCA, Fees 2026) | EdifyEdu", and
Madurai Kamaraj /bca /mba /mca. These hubs fall back to the [id]/layout title.
University of Mumbai's description also says "Based in Pune".

## 2026-10-26 · Uttaranchal is NAAC A+ on every peer page; MUJ MBA title carries its fee

Two defects surfaced by the MUJ/Uttaranchal January 2027 fee sweep (8359b5b).

**1. Peer pages called Uttaranchal "NAAC A".** Uttaranchal University Online is
NAAC A+ in `lib/data.ts` and in Supabase (CGPA 3.30, joined through
`scripts/lib/supabase-uni-map.mjs`). Comparison paragraphs on other
universities' spec pages had it as "NAAC A". Corrected:

| file | was | now |
|---|---|---|
| kurukshetra mba business-analytics, hrm | "NAAC A", "A++ vs A" | "NAAC A+", "A++ vs A+" |
| integral mba finance, international-business | "NAAC A grade", "A+ vs A", Integral "higher grade" | same A+ grade; Integral's case rests on NIRF and history |
| integral mba hrm, marketing | "NAAC A+ (lower than Integral's A+)" | "the same grade as Integral" |
| bharati-vidyapeeth mba international-business | "cheaper at the same NAAC grade", "NAAC A is acceptable" | "one NAAC grade lower (A+ vs A++)", "NAAC A+" |
| lib/blog.ts, online MBA supply chain guide | UU and SMU "NAAC A or A+" (x2) | both "NAAC A+" (SMU is A+ in Supabase, 3.28) |

**Why the rewrites, not a letter swap.** Integral is also A+ (Supabase 3.40), so
every Integral sentence that won on "higher accreditation" picked a winner that
does not exist. Bharati is A++, so "cheaper at the same NAAC grade" was false in
the other direction. Changing only the letter would have left those comparisons
asserting the wrong conclusion.

Left alone on purpose: the Dr MGR HR page says Galgotias and Uttaranchal have
"similar NAAC grades". All three are A+, so it is correct.

Verified: a sentence-level scan of `lib/data/page-content/*.json` and
`lib/blog.ts` for Uttaranchal/UU next to a non-A+ grade now returns only the MGR
line and "NAAC A plus" table cells. The Integral marketing page renders the new
sentence in the dev server and no longer contains "lower than Integral".

**2. MUJ MBA hub title dropped its fee.** `/universities/manipal-university-jaipur-online/mba`
rendered "Manipal Univ Jaipur Online MBA Fees 2026 | edifyedu.in". The generic
template starts from the full name "Manipal University Jaipur (MUJ) Online",
runs past the 60-character cap, and `clampTitle` drops the fee segment first.
The fee is what the "muj mba fees" query is looking for. Added a fee-led entry
to `lib/mba-seo-overrides.ts` on the Uttaranchal pattern: title
"MUJ Online MBA Fees 2026: ₹1.56L-₹1.84L | edifyedu.in" (53 chars), plus
description, h1 and intro from data.ts (₹1,84,000 list, ₹1,56,400 after the 15%
discount, EMI from ₹6,517, 13 specialisations, NAAC A+, NIRF Management #81 with
its category stated).

Verified in the dev server: document.title is the new 53-character string, and
the description, h1 and intro render from the override.

---

x log

Running record of every fix: what changed, **why**, how it was verified, and what
guards it. Newest first. One entry per commit that changes behaviour or data.

Rule for new entries: never write only what changed. The *why* is the part that
is expensive to reconstruct later, and it is what stops the next person undoing
the fix by accident.

---

## 2026-10-26 · Site-wide admissions messaging moved to the January 2027 batch

The homepage banner, university page "Admissions Open" card, UniHero fallback,
/compare badge, programme meta descriptions, MUJ coupon urgency card, verdict CTA
labels and blog lead form still advertised the **July 2026 batch closing
October 15-30**. That deadline had passed, so every page was telling students a
batch was closing that was already closed.

**Truth, owner-stated 2026-10-26:** January 2027 admissions are open and run till
March 2027. 19 strings across 11 files now say that.

Not changed, on purpose:
- `lib/site-config.ts` still says July 2026. It is CMS-generated and nothing
  imports it (grep for SITE_CONFIG / getSiteConfig finds only the definition).
- Blog posts in `lib/blog.ts` that contain "July 2026 intake" timelines (about 25
  posts). Those are article content with month-by-month plans and need a rewrite
  per post, not a string swap. Parked pending Rishi.
- "Fees as of July 2026" / "Published July 2026" lines. Those are dates, not batches.

Verified: `tsc --noEmit` clean; grep for July 2026 outside lib/blog.ts and
site-config returns only comments.

---

## 2026-10-07 · One MUJ MBA fee, after three contradictory ones

The site carried **three mutually contradictory prices for the same
programme**, plus two numbers derived from the wrong one. 61 figures across 32
posts.

| family | count | what it actually was |
|---|---|---|
| `Rs 1.66-1.80 lakh` / `1,66,000` | 24 | an old range |
| `Rs 1.75 lakh` / `1,75,000` | 19 | an old single list price |
| `~₹1,48,750` | 6 | **15 percent off the OLD list price** |
| `EMI Rs 7,292/month` | 2 | 1,75,000 / 24 |
| per-semester `₹43,750` | 4 | 1,75,000 / 4 |

**Truth, owner-verified from the onlinemanipal.com fee panel on 2026-10-07:**
Rs 1,80,000 list over four semesters (Rs 45,000 per semester), Rs 1,53,000
payable after the standing 15 percent concession, no-cost EMI from
Rs 6,375/month, Rs 500 application fee separate.

**Why this mattered beyond accuracy.** `muj-online-mba-review-2026` and
`smu-online-mba-review` each carried **two different families internally**, so
the same post quoted two prices for one programme. A reader comparing two Edify
pages got different answers.

**The derived numbers are the part that would have been missed.** A sweep for
the two headline families leaves `₹1,48,750`, `Rs 7,292/month` and
`₹43,750` behind, and each of those is arithmetic on a number that no
longer exists. The per-semester cells became Rs 45,000, which is the portal's
own figure and restores 45,000 x 4 = 1,80,000. The EMI became "from
Rs 6,375/month", the only EMI the portal states. **Nothing was recomputed**, per
[[feedback_never_derive_fees]].

**Two claims moved with the figures.**

1. The Manipal-group bar chart in `smu-online-mba-review` scales bar widths at
   487px per Rs 2,92,000. MUJ's bar was 292px *because* it meant 1,75,000, so
   the label could not change alone: the bar went to **300px** and its centred
   label from `x=206` to `x=210`. Changing the text and leaving the rect would
   have drawn Rs 1,80,000 at the width of Rs 1,75,000, which is a chart that
   lies in a way no fee gate can see.
2. My own first pass left two `or`s in the SMU/MUJ/MAHE comparison sentence.
   Fixed in the same commit.

**Claims checked and left alone because they still hold:** "SMU is the most
affordable Manipal-group option" (1,20,000 against 1,53,000), the `Rs 1L to
Rs 2L` and `Rs 1.5L to Rs 2.5L` buckets, and the ranked tables in
`best-online-mba-colleges-india-2026` and `online-mba-with-placement-india-2026`,
**which are ordered editorially and not by fee**, so no rank moved. That had to
be read off the tables; it is not inferable from the fee column.

**Six figures on MUJ-naming lines were deliberately left**, because proximity to
the word MUJ is not attribution: DY Patil Navi Mumbai and JAIN share one
comparison line, UPES and JIIT account for three in the HR post, and
`Rs 90K to 1.66 lakh` is MUJ's own **undergraduate** row for BA/BBA/B.Com/BCA.
`online-mba-supply-chain-management-india-2026` already carried the correct pair
and is untouched. A fourth-family sweep cleared `₹1,75,120` (Amity BBA),
`₹1,31,250` (Chandigarh net), `₹1,35,000` (JAIN and Sharda) and
`₹1,39,500` (MUJ's own BBA/BCA, correct).

**Verified.** `check-blog-fees` went **DOWN, 2,425 to 2,408** unverified, with
nothing added to the allowlist to achieve it; MATCH rose 1,087 to 1,109 and the
gate re-staged its own baseline. All gates green. Production, two cache-busted
rounds across seven posts: 7/7 pass, zero stale MUJ MBA figures, and the SVG
serving `width="300"` with `x="210"`.

**Still open, deliberately.** In that same SVG, SMU's bar is 185px where the
scale implies 200px for Rs 1,20,000. It is another university's bar and was out
of scope for this commit.

---

## 2026-10-07 · The 14 legitimacy posts come back, the verify fold did not pay

Reverts the consolidation `f8d8b5c` shipped on 14 Sep, which 308'd
`/blog/is-{uni}-fake-or-legit-2026` onto `/verify/{uni}` for 13 posts, plus IGNOU
in `015ed00` the next day.

**Why the fold was made, and why that reasoning was not wrong.** Both page types
answered one question, Google shows about one result per domain per query, and on
6-12 Sep the blog cluster held 3,261 impressions at 0.71% CTR while verify held
2,233 at 1.84% and outranked the blog in 8 of 9 head-to-heads. Spending the
impressions on the page that converted better was the right call on that evidence.

**Why it is being undone.** Measured 6 Sep-3 Oct against 28 Sep-4 Oct, per day,
the 14 blog and verify pairs fell **55% on impressions and 71% on clicks** while
the site fell 20% and 29%. The 14 verify targets now hold **786 impressions and 4
clicks, a 0.51% CTR**, level with the site and nowhere near 1.84%.
`/verify/amity-online` earned no impressions at all.

**The measurement error that let it stand for 23 days.** The 1.84% belonged to the
**whole `/verify` segment**, which is carried by its other 56 pages. It was never a
measurement of these 14 destinations. I quoted the segment figure repeatedly as
proof the fold had worked, including in `project_verify_consolidation`. A segment
average does not validate a specific move inside it. Check the pages you changed,
not the folder they live in.

**Why removing the redirects alone would have shipped 14 hard 404s.** The redirect
was one of four gates, and `status:'redirected'` drove the other three.
`generateStaticParams()` calls `getPublishedPosts()`, and with
`dynamicParams = false` any slug outside it 404s at the routing layer. The page
component returns `notFound()`. `app/sitemap.ts` uses `getPublishedPosts()`. And
`generateMetadata` served `index: false, follow: false` with a canonical pointing
at `/blog`. **The status flip is what restores these posts; the redirect removal
only stops the hop.** A task spec that said "remove the 14 redirects" would have
produced 14 404s.

**What changed.** 14 statuses flipped to `'published'` in `lib/blog.ts`, each with a
dated comment carrying the measurement. 14 entries deleted from `next.config.js`.
4 posts registered in `UNIVERSITY_PROGRAM_LINKS` that had none, so their
`CollegeOrUniversity` schema now emits: DDU Gorakhpur, IGNOU, Jamia Hamdard, and
Integral, which had no university key at all. 10 of the 14 were already registered.

**Two unverifiable fee figures came out of the MUJ post,** which re-entered
`check-blog-fees` scope when its status flipped. `Rs 1.66-1.80 lakh` was an
MBA-specific claim from 23 April. `lib/data.ts` holds MUJ at Rs 1.53L-1.8L
verified against onlinemanipal.com on 2026-10-06, but that figure is
university-wide and `programFees` carries no `mba` entry, so nothing in the repo
can confirm an MBA range. `Rs 1-3 lakh` was a generic illustrative range the
extractor attributed by slug fallback, not a fee claim. Neither could be
allowlisted honestly, because that contract wants a source and a verified_date.
Both are gone and the MBA sentence carries the portal directive instead.

**Open for Rishi, not a gate.** The restore puts about **48 MISMATCH and 46
UNRESOLVED** fee figures back into public view across the other 13 posts. All are
grandfathered or allowlisted, which is why `check-blog-fees` passes at 2,425
unchanged, but they were out of sight for 23 days and are not now. Heaviest: IGNOU
15 MISMATCH, DDU Gorakhpur 16 UNRESOLVED, Chandigarh 8 plus 5, DY Patil 6 plus 10,
LPU 10 UNRESOLVED, Galgotias 6, Parul 6.

**What is deliberately kept.** `'redirected'` stays in the status union. The 27-line
explanatory block in `next.config.js` stays, with a dated `REVERTED` note on top,
because a comment describing behaviour the code no longer has is how a wrong
conclusion gets repeated.

**Two hand-corrected destinations were already right in the data** and are
unchanged: DY Patil resolves to `dr-dy-patil-vidyapeeth-online`, the Pune entity,
and Manipal to `manipal-university-jaipur-online`, not MAHE. Production schema
confirms it renders as "Dr. D.Y. Patil Vidyapeeth, Pune Online (DPU-COL)" and
"Manipal University Jaipur Online".

**A finding that made the revert cheaper than expected.** 5 of the 14 blog URLs
were still earning impressions (279 over 7 days) while serving a 308, so Google had
not fully consolidated them onto verify after 23 days.

**Verified.** Local acceptance on a production build and three cache-busted
production rounds, all 14: HTTP 200, exactly one `<h1>`, exactly one
`<meta name="robots">` = `index, follow`, self-canonical, present in
`/sitemap.xml`, and 200 with no redirect hop. All 14 `/verify/` targets still 200
and untouched. `/programs/mba/specializations/healthcare-management` still 308.
Sitemap **2,981 to 2,995**, exactly +14. `check-sitemap-vs-404` redirect sources
667 to 653, also exactly 14.

**What guards it.** `check-sitemap-vs-404` reads both redirect tables and fails if a
sitemap URL is also a redirect source, so the two can never disagree again.
`check-blog-fees` is what caught the MUJ figures, and it only catches them because
status drives scope, which is the same coupling that made the 404 trap.

---

## 2026-10-03 · The fonts now actually render

Follow-up to the self-hosting commit, which recorded that neither font had ever reached a
visitor and left the wiring for Rishi to decide. He asked for it.

**The cause, restated.** `next/font` does not expose the real family name. It generates a
hashed one and exposes it through the CSS variable it sets on `<html>`. Asking for
`font-family: 'Plus Jakarta Sans'` by name only resolves if the visitor has that font
installed locally, so body text fell through to the system sans-serif and every heading
fell through to Georgia.

**What changed.** Eight `font-family` declarations in `app/globals.css` and the inline
styles across `app/page.tsx`, `app/universities/page.tsx`, `app/verify/page.tsx`,
`app/tools/percentage-to-gpa/PercentageToGpaClient.tsx`, `components/UniversityCard.tsx`
and `components/verify/HeroSection.tsx` now read `var(--font-body)` or
`var(--font-display)`. `app/admin/` is untouched, per the CMS rule.

**The two variable definitions at globals.css:164-165 are deliberately left alone.** They
read `--font-body: var(--font-body, 'Plus Jakarta Sans', system-ui, sans-serif)`, which
resolves to next/font’s value with the fallback chain appended. That self-reference looks
wrong and is what makes `var(--font-body)` safe to use everywhere else, so it stays.

**Verified by measurement, not by eye.** Before, `getComputedStyle(document.body)` returned
`"Plus Jakarta Sans", -apple-system, ...` and every `@font-face` reported status
`unloaded`. After, it returns `__plusJakarta_fddcb3, ...`, the `h1` returns
`__fraunces_b36429, ...`, and all six faces report `loaded`. Rendered width at 48px bold
moved off both fallbacks: body 757.02px against plain sans-serif at 741.70px, heading
766.47px against Georgia at 787.11px. Checked on the homepage and a blog post with no
console errors, and the production build exits 0.

**Note for next time.** `document.fonts.check('700 48px "Plus Jakarta Sans"')` returned
true throughout, including while the font was definitively not in use. It answers "can
something render this text", not "is this font present". Measuring the rendered width
against a known fallback is the test that actually distinguishes them.

---

## 2026-10-03 · Fonts self-hosted, and neither font was ever reaching a visitor

**The build failure.** `app/layout.tsx` loaded Plus Jakarta Sans and Fraunces through
`next/font/google`, which fetches the font from Google at BUILD time. When that call was
rate-limited the loader’s regex matched null and the build died in 18 seconds:

```
An error occurred in `next/font`.
TypeError: Cannot read properties of null (reading '1')
  at @next/font/dist/google/loader.js:112
```

It happened twice on 3 October on the `edify-edu` Vercel project while the *same commit*
built green on `edify-edu-dh2m` and `edify-next` minutes apart, which is what identified it
as an external, intermittent fault rather than a code defect.

**Now self-hosted.** `app/fonts/` holds the latin subset of each font’s VARIABLE build, one
file per style, so two files cover the whole 400 to 800 range the site asks for instead of
nine static instances. 139 KB for all four. Both fonts are SIL OFL 1.1 and the licences sit
beside them. `next/font/local` keeps the preloading and the fallback metric adjustment, so
nothing about loading behaviour changes; the build simply no longer touches the network.
Verified: four woff2 files emitted into `.next/static/media`, no `fonts.gstatic.com` or
`fonts.googleapis.com` anywhere in the server output, build exits 0.

**What that uncovered, and it is the bigger finding.** Neither font has ever rendered for a
visitor. `next/font` does not expose the real family name: it generates a hashed one
(`__plusJakarta_fddcb3`) and exposes it through the CSS variable it sets on `<html>`. But
`app/globals.css` and the inline styles ask for the literal names, `font-family: 'Plus
Jakarta Sans'` and `'Fraunces'`, which only resolve if the visitor happens to have those
fonts installed locally. Measured in the browser at 48px bold:

| declaration | rendered width |
|---|---|
| body, as the CSS asks for it | 741.71px |
| plain `sans-serif` | **741.71px, identical** |
| body, via the next/font variable | 744.98px |
| heading, as the CSS asks for it | 787.11px (this is Georgia) |
| heading, via the next/font variable | 795.21px |

So body text renders in the system sans-serif and headings render in Georgia, while the
site downloads two fonts nothing points at. `document.fonts.check()` returns true for both
names, which is misleading: it answers "can something render this", not "is this font
present".

This predates the change above. `next/font/google` had exactly the same hashed-name
behaviour, so the fonts were decorative in the build and absent from the page throughout.

**Deliberately not fixed here.** Wiring them up means pointing 12 declarations in
`app/globals.css` and 25 inline styles across six components at `var(--font-body)` and
`var(--font-display)`. That is a visible change to every page, body going from system sans
to Plus Jakarta Sans and every heading from Georgia to Fraunces. It is a design decision,
not a build fix, so it is Rishi’s call and is left out of this commit.

**Re-downloading the fonts**, if the weight range or subset ever changes: request the
variable range from the css2 API with a desktop browser User-Agent (it serves ttf to
anything else), keep only the `/* latin */` blocks, and save one woff2 per style, e.g.
`https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,400..800;1,400..800`.

---

## 2026-10-03 · City/state gate, and 22 universities filed under the wrong region

**The gate.** `scripts/check-city-state.mts` blocks a location field in `lib/data.ts` that
is not a location. Wired into pre-commit.

**What blocks and what is only tracked.** A FALSE value always blocks: "Online" is not a
place, "UTTAR PRADESH" is not how the field is written anywhere else, "Punjab 144411"
carries a PIN code, "Block 32" is an address fragment, and a region contradicting its own
state is wrong whichever one you believe. An ABSENT value does not block, because there is
no city source: Supabase has a city for 1 of its 124 rows and nothing else in the repo
carries one. 43 records have no city and 2 have no state, and those counts are ratcheted
through `data/city-state-baseline.json` so absence can shrink but never grow. Inventing a
city to satisfy a gate would be worse than the gap.

**Writing it found a second fault.** Region is derivable from state, so the gate checks the
two agree. They did not, on 22 records. Twenty of those were the ones whose state had been
the string "Online" and whose region was left on the default "Central", so seven Gujarat
universities, five Karnataka and three Tamil Nadu were filed under the Central filter on
`/universities`. Two more were plain errors: BITS Goa marked South, Jammu marked South.
All 22 now derive from state, and the drift gate immediately caught the mirror going stale
on the same field, which is the second time this week it has earned its place.

**Proven against injected defects**, nine of them, one per rule plus the ratchet: state
"Online", uppercase state, PIN-suffixed state, city "Online", city as a region label, city
as an address fragment, region contradicting state, region outside the vocabulary, and a
city going missing. All nine rejected, then restored and confirmed green.

**Still open.** 43 records have no city and SGT and Alva’s have no state. The gate stops
that growing; filling it needs a pass against the universities’ own portals.

---

## 2026-10-03 · City and state were junk on half the database, and I had the mirror backwards

**The shape of it.** 74 of 143 records carried a city or state that was not one. Twenty had
`city` and `state` set to the literal string "Online". Thirty-one had an uppercase state
("UTTAR PRADESH"). Five had a PIN code welded on ("Punjab 144411"). Three had an address
fragment as the city ("Block 32", "Sector 7", "NH-95"). One had a city in the state field
(Vels: state "Chennai", city "Pallavaram").

**Why it was not cosmetic.** `app/universities/[id]/page.tsx` built schema.org PostalAddress
from these. When the city was "Online" it fell back to `u.name.split(' ')[0]`, so GLS
published `addressLocality: "GLS"` and SGT published `"SGT"`: a fabricated locality, in
structured data, on the field search engines read for location. The region fallback was
`'India'`, which is a country. Both now omit the field instead, and the visible Location
card and table row hide themselves when there is nothing to show.

**States: fixed from sources, in that order.** Deterministic normalisation (case, trailing
PIN, "&" to "and") resolved 51. The Supabase `universities` table resolved 19 more, but
only after switching from a name match to `scripts/lib/supabase-uni-map.mjs`, the repo's
hand-verified slug map: the naive join found 11. One came from the university's own name
("Central University of Himachal Pradesh"). Vels was a field mix-up, and Chennai being in
Tamil Nadu is not new information. That left two, SGT and Alva’s, both genuinely absent
from Supabase and from the UGC-DEB CSV, so their state is now empty rather than "Online".

**Cities: no source exists, so none were invented.** Supabase has a `city` column populated
for 1 of its 124 rows. Nothing else in the repo carries one. The junk values were cleared.
43 records now have no city, which is incomplete; "Online" was false.

**The correction this entry is really for.** Yesterday I excluded `city` from
check-data-slim-drift and wrote in its header that the mirror held the better value,
because the master had been cut to "Block 32" where the mirror read "Phagwara". I checked
two records and generalised from them. Counting all 143: **134 of the mirror’s cities were
region labels** ("North India", "Central India", "West India") while the master held the
real city, Bangalore, Dehradun, Gangtok, Pune. The master wins 98, the mirror wins 2, 43
have neither. So every university card on the site has been showing a compass direction
where a city belongs.

Merged best-of-both into both files, 4 writes to the master and 118 to the mirror, and
`city` is now enforced by the drift gate like the other mirrored fields. The header comment
there now records the count rather than the two examples.

**Verified.** Re-audit shows no false city or state left, only absent ones. Schema checked
on the rendered pages: GLS now emits Gujarat with no locality, UPES emits Dehradun and
Uttarakhand, SGT emits only the country. The drift gate passes with 13 mirrored fields, and
the full pre-commit suite is green.

**Still open.** SGT and Alva’s have no state, and 43 records have no city. Those want a
pass against the universities’ own portals. Nothing gates a city or state being junk in the
first place, which is how "Online" survived; the audit used here is a few lines and belongs
in pre-commit next.

---

## 2026-10-03 · Clone gate, and a sitemap page every build was deleting

**Two separate things, one of them urgent.** Rishi reported a failed deployment mid-task.
The build reproduces clean locally, exit 0, so it is not a compile error and I could not
reproduce the failure. What reproducing it did turn up is below.

### Every build since 28 September deleted /methodology from the sitemap

Two scripts write `lib/data/valid-urls.json`, in order: `build-valid-urls.js`, then
`backfill-manifest-from-data.js`, which rebuilds the file from the manifest. Each carried
its own copy of the static-page list. `/methodology` was added to the first copy on
2026-09-28 and not the second, so every build wrote a sitemap containing the URL and then
immediately rewrote the file without it.

Nothing gave it away. The page exists at `app/methodology/page.tsx`, is linked from the
footer and from `/best-online-mba-india`, and sets its own canonical, so it looked healthy
from every direction except the sitemap. It is also the page the site is most likely to be
cited for: the comment added beside it records a Perplexity test that cited EdifyEdu on
verification method rather than on any recommendation.

The list now lives once, in `scripts/lib/static-urls.js`. Verified by running the prebuild
chain a step at a time: before the fix the URL survived three steps and vanished at the
fourth; after it, it survives all seven, and the regenerated file is content-identical to
the committed one at 2845 URLs with nothing lost or gained. Only sort order still differs,
which the sitemap does not care about.

### The clone gate

`scripts/check-cloned-programme-block.mts` blocks one university’s programme data being a
copy of another’s. `check-duplicate-tagline` only ever saw the tagline half of that defect.

**Counting shared values does not work.** 55 universities share one MCA recruiter list and
18 share one MA specialisation list: those are seed defaults. Raw overlap also puts
lovely-professional and symbiosis at four shared values, but their specialisations and fees
differ and all four matches are generic recruiter names, job titles and a salary band. Not
a clone.

So fields are weighted. STRONG is `specs`, `syllabus` and the three `edify*` lists, what a
university actually teaches; two institutions independently writing the same list of five
or more is not credible. WEAK is `topCompanies`, `roles`, `avgSalary`, `fees`, `duration`,
`internshipType`, which repeat legitimately across the sector. A pair fails on two or more
shared STRONG values. Weak-only overlap is reported as a note and never blocks, so the
Chitkara, GLS and SGT recruiter-list cluster stays visible without being asserted as a
clone. Any value held by five or more universities is skipped before pairing.

**It found two pairs, and one of them was new.** GLS and SGT, already known. And
**amity-university-online and gla-university-online**: GLA still carries Amity’s
specialisation lists for BBA, BCA and B.Com, and its role lists for four programmes. Only
the tagline half of that was visible yesterday, and replacing the tagline left the rest in
place. The direction is known here, GLA is the copy, but GLA’s real specialisations have
to come from its own portal, so both pairs are recorded in
`data/cloned-programme-allowlist.json` rather than guessed at.

**Proven against injected defects**, not just observed green: a clone injected by copying
two of one university’s specialisation lists onto another is rejected; generic-only overlap
stays a note; site-wide templates are skipped before pairing; and the file restores clean.

**Guarded by.** Itself. Still unguarded: `city` and `state` set to the literal string
"Online" on both GLS and SGT, which is junk data that no check looks at.

---

## 2026-10-03 · Duplicate-claim gate, and the hole it found in yesterday’s gate

**The gate.** `scripts/check-duplicate-tagline.mts` blocks a university-specific claim in
`lib/data.ts` being carried by more than one university. A shared claim is false for at
least one of them, and false in the voice of a site whose entire position is that its
numbers can be trusted. Wired into pre-commit.

**The distinction it has to make.** 77 records share a generic fallback, "NAAC A+
accredited, UGC DEB approved online programs" or "Tamil Nadu university with online
programs". Those restate fields already on the record and carry no claim, so they are
allowed by pattern. Everything else that repeats is a copy.

**Scope narrowed after measuring.** The first run also checked `careerOutcome` and
reported 10 shared values. Every one turned out to be a statement about a degree type
rather than an institution: "BA is valid for most government jobs and civil services"
across 9 records, "UGC-DEB entitled M.Com, valid for commerce and finance roles and for
NET eligibility" across 3. All true of all of them. The specific form of that field is
built as "UGC DEB approved MBA from {name}", which contains the university name and so
cannot collide. Including the field added noise and no signal, so it is excluded and the
header says why.

**What it found, and why it is worse than a shared tagline.** One hit:
`gls-university-online` and `sgt-university-online` share "Minor in AI in Business (GenAI
for Finance) in every MBA; EY DS track available as upgrade; 500+ recruiters incl.
Google". Pulling both records up, the duplication is not limited to the tagline. They
carry the identical MBA block, the same eight specialisations, the same topCompanies list
ending "500+ recruiters", and both have `city` and `state` set to the literal string
"Online". GLS is in Ahmedabad and SGT is in Gurugram. One record was cloned from the other.

Nothing in the data says which one the EY and Google claims belong to. Guessing would put
a false claim on a real university, which is exactly what GLA’s copy of Amity’s tagline
already did, so it is recorded in `data/duplicate-tagline-allowlist.json` with the full
finding and left for Rishi. One of those records needs rebuilding from the university’s
own portal, not editing.

**The hole this opened in yesterday’s truncation gate.** Reading the GLS and SGT records
showed a `careerOutcome` reading "UGC DEB approved MBA from SGT University (Centre for
Distance", then a dash, then "recognised for corporate hiring." The gate shipped yesterday
passes it. R1 wants a dangling connective and "Distance" is a complete word. R2 wants a cut
form of a word in the record’s own name, and "SGT University Online" contains no
"Distance...". R3 only looks at the very end of the value. The unbalanced bracket is the
only signal, and that was the FIRST sweep’s rule, which I dropped when writing the gate.

Added back as R4. It immediately found **86 strings** the shipped gate was passing: 79
`careerOutcome` values rebuilt from each record’s own name, and 7 more truncated taglines.
Keep all four rules: each catches a cut the other three cannot, and every version of this
detector that dropped one reported a clean result that was false.

**Both gates proven against injected defects, not just observed green.** R4 rejects a cut
inside a parenthetical; the duplicate gate rejects a specific claim copied onto a second
university; and it does not fire on the 77 generic fallbacks.

**Open for Rishi**, now 17 truncated taglines in the allowlist rather than 11, plus two
superlatives the data does not support, both noted inside their allowlist entries so they
travel with the text: Amity’s "ONLY QS-ranked online MBA in India", contradicted by the 36
records carrying a `qsRank`, and Chandigarh’s "India’s ONLY online MBA with Triple
Industry Certification", which nothing in `lib/data.ts` supports.

**Verified.** Both gates green, the full pre-commit suite, and the Parul and SGT pages now
render complete career lines with no console errors.

**Guarded by.** Each other, in effect: the duplicate gate found the truncation gate’s
blind spot. Still unguarded is a whole programme block being cloned between records, which
is the actual GLS and SGT defect and which a tagline check only hints at.

---

## 2026-10-02 · Truncation gate, and the 120-character cut it exposed

**The gate.** `scripts/check-string-truncation.mts` blocks a string in `lib/data.ts` that
was cut off mid-sentence. These render verbatim on university pages, in the description
block, the per-programme career line and the hero tagline. Wired into pre-commit.

**Three rules, each earning its place from a cut the previous version missed.**
R1 flags a sentence ending on a word that cannot end one ("...Institute of Science and.").
R2 flags a token that is a cut form of a word in the same record's `name` ("Technolog"
against "Technology"), before any terminator rather than only before a full stop, because
all 75 of the `careerOutcome` cuts sit before a dash. R3 flags a value that just stops on a
one or two letter stub ("...Business Analytics & A"). A token preceded by a dot is skipped
throughout, or every value ending "...at deb.ugc.ac.in." trips R1 on the final ".in.".

**Proven before it was trusted, because four earlier detector versions each reported
clean and were wrong.** Five behaviours tested: R1, R2 and R3 each rejected an injected
instance; R3 was re-tested in isolation after the first attempt turned out to be caught by
R2 instead; and a stale allowlist entry is reported without failing the build. Then
restored and confirmed green.

**What R3 found that nothing had seen before.** Taglines were cut at a hard 120
characters on import. 26 records sit at exactly 120. Eleven of them still end mid-word and
are visible to a reader; the other fifteen happen to land on a word boundary, so they read
fine but silently lost whatever came after. The eleven visible ones are editorial and the
missing half cannot be reconstructed from the record, only invented, so they are listed in
`data/string-truncation-allowlist.json` with a reason each. That file is a to-do list, not
a set of exemptions, and the gate reports entries that stop matching so they get removed.

**A content defect the same probe turned up, and this one was fixable.** Scanning for
duplicate taglines showed `gla-university-online` carrying Amity's tagline verbatim:
"ONLY QS-ranked online MBA in India offering 19 specialisations". GLA has no `qsRank` at
all and 16 MBA specialisations, so every claim in that sentence was false for it. Replaced
with the site's own default for a NAAC A+ university, which 16 other records already use
and which is true.

**Two things left for Rishi, both flagged rather than guessed.**

Amity's own tagline claims "ONLY QS-ranked online MBA in India". `lib/data.ts` contradicts
it: 36 universities carry a `qsRank`. The superlative is false on the site's own data and
needs removing by whoever rewrites the truncated line. Noted inside that allowlist entry so
it travels with the text.

`gls-university-online` and `sgt-university-online` share a tagline word for word ("Minor
in AI in Business (GenAI for Finance) ... 500+ recruiters incl. Google"). Both are NAAC
A+ with 8 MBA specialisations and no NIRF rank, so nothing in the data says which one owns
it. Unlike the GLA case there is no basis to pick, so it stays as found.

**Verified.** Gate green at 11 found and 11 allowlisted, the full pre-commit suite, and
`/universities/gla-university-online` on the dev server no longer renders any QS claim,
with no console errors.

**Guarded by.** Itself, for new truncations. Nothing yet guards a tagline being copied
verbatim between two universities, which is how the GLA claim arrived; a duplicate-tagline
check is the obvious next one.

---

## 2026-10-02 · The data-slim gate, and the 89 truncations my first sweep missed

**The gate.** `scripts/check-data-slim-drift.mts` compares `lib/data-slim.ts` to
`lib/data.ts` on the twelve fields where mirroring is the contract, and fails on a
missing record, an extra record, or any value that disagrees. Wired into pre-commit.

**Its scope is narrower than "every shared field", on purpose.** Five shared fields are
curated in the mirror rather than copied, and enforcing them would be a regression:
`city` (120 differ, and the mirror is the better value: the master holds raw address
fragments like "Block 32" and "Sector 7" where the mirror holds "Phagwara" and "Navi
Mumbai"), `approvals` (136 differ, mirror abbreviated or absent, and its strings predate
the NIRF-category rule, so that one wants its own cleanup), `qsRank` (36 differ, all
present in the mirror and absent from the master, so the mirror is the only source),
`logo` (separate slim-logo pipeline) and `color` (presentational).

**Proven before it was trusted.** Four injected defects, one per class: a removed record,
a `programs` array missing a programme, a `programs` array carrying one the master does
not have, and a reintroduced truncated name. All four failed the gate with the right
diagnosis, including "hidden from hubs" against "falsely listed on hubs". It then caught a
real one unprompted: two names I had just fixed in the master left the mirror stale, and
the gate flagged it before I noticed.

**Which is also the correction this entry exists for.** Yesterday I reported the
truncated university strings as fixed. They were not. That sweep detected truncation by
unbalanced parentheses, so it only ever found a cut that happened to land inside a
bracket. Everything cut in open prose passed:

- 14 more `description` values, including Sathyabama's "...from Sathyabama Institute of
  Science and Technolog." which was still live on the page a day after I said it was fixed.
- 75 `careerOutcome` values across 40 distinct strings. Each one cut the university name
  mid-word just before the dash, so the page read "UGC DEB approved MBA from Koneru
  Lakshmaiah Education Foundat", then a dash, then "recognised for corporate hiring."
  These render on the programme block of each university page.
- 2 more `name` values, "B.S. Abdur Rahman Crescent Institute of Science and Online" and
  "Sri Ramachandra Institute of Higher Education and Online". Both end on "and" with no
  bracket anywhere, so neither could ever have been caught by the first detector. Worse,
  rebuilding a description from a truncated name just reproduces the truncation, which is
  what happened on the first repair attempt here.

**The detector needed four passes, and each failure is the same shape.** v1 keyed on
bracket balance. v2 looked for a sentence ending on a dangling connective or a cut word,
and flagged three complete descriptions because they end "...at deb.ugc.ac.in." where the
final ".in." reads as a sentence ending on "in". v3 skipped dotted tokens but only looked
for a cut word before a full stop, so "Crescent Institut", cut before a dash, survived. v4
checks a cut word before any terminator. Each version reported a clean result that was
not clean, which is the real lesson: a detector that finds nothing is not evidence of
nothing until it has been shown to find something.

Names taken from Supabase `universities.name`. The rebuilt `careerOutcome` strings also
drop their em dash, so the em-dash baseline fell rather than held.

**Not fixed, needs Rishi.** Three taglines are truncated and editorial, so the missing
text cannot be reconstructed, only invented:
- `jain-university-online`: ends "Business Analytics & A"
- `mangalayatan-university-online`: ends "Organization Development + Group and"
- `nmims-online`: ends "SCM, IS for Managemen"

**Verified.** Gate green, `check-em-dash`, `check-em-dash-baseline`, `verify-fees`,
`tsc --noEmit`, and the full pre-commit suite. On the dev server the Sathyabama, UPES and
B.S. Abdur Rahman pages now render complete sentences in both the description and the
programme block, with no console errors.

**Guarded by.** `check-data-slim-drift` for the mirror. Nothing guards string truncation
in `lib/data.ts` itself; the v4 rule is cheap and belongs in pre-commit next, which would
have caught all 89 of these on the day they were imported.

---

## 2026-10-02 · Two hubs carried a blog post's title, and the count that exposed it was wrong

**The collision.** `/programs/mba` and `/programs/bba` each carried a "Best Online X
Colleges in India 2026" title, added together on 2026-07-04 in a43d7e7. Each is the
opening of a blog post that already targets that phrase. Two URLs with the same title
compete for one SERP slot and read as duplicate content, which is why the repo already
gates it for specialisation pages.

**Equally important, each title contradicted its own page.** The hub H1 says "Online MBA
in India 2026: N UGC-Approved Universities Compared" and the page is a filterable database
of every UGC-DEB university. The title promised a curated best-of. The page did not
deliver what its title sold.

**Two hypotheses I had to abandon, recorded so they are not re-run.**

The hub fell from position 6.93 to 11.90 across the GSC windows either side of the
retitle, which looked causal. It is not. Every programme hub fell in that period and the
ones the commit did not touch fell further on average, 21.51 places against 14.13. A
control group is cheap and it killed the story I wanted to tell.

Separately, September's `Queries.csv` shows almost no impressions on "best online MBA"
phrasing, which read like proof the cluster is dead. `Queries.csv` is capped at 1,000 rows
and covers 36.5% of that window's impressions, so it cannot prove a negative. `Pages.csv`
covers 99.8% and is safe to reason from. The decision rests on the duplicate title and the
title/content mismatch, both provable from the code and neither needing traffic data.

**Resolved by intent, not by merge or canonical.** Pointing the hub's canonical at the
blog would drop a 121-university tool from the index in favour of a 15-university article;
they answer different questions. The blog keeps "best online MBA colleges in India", where
it holds the best position of the three. The hubs take "online MBA in India" and "online
BBA in India", which their H1 and content already answer and which no title owned.
`/best-online-mba-india` needed nothing: 30bcb4c had already re-angled it onto NIRF
Management.

**The guard, and why its first version was useless.** `scripts/check-hub-blog-title-collision.mts`
compares hub titles to published blog titles. The first version scored Jaccard similarity
over word sets. It flagged 13 specialisation hubs whose titles merely share the template
vocabulary ("online mba in X management universities fees") and it missed both real
collisions, which differ in their tails and scored 0.50. What collides in a SERP is the
leading phrase a reader sees first, and word order is exactly what a set comparison throws
away. Rewritten to measure the shared leading phrase: it now flags the two real pairs and
nothing else. Hub SEO overrides moved to `lib/program-hub-seo.ts` so the gate can import
them rather than parse a route file.

**What putting a number in a title exposed.** `/programs/mba` rendered three different
counts at once: title 121, H1 119, comparison table 121. `lib/data-slim.ts` is
hand-maintained, the client hubs filter on its `programs` array, and 32 of its records
disagreed with `lib/data.ts` while one university was missing from the file entirely.

Both directions were live defects. Missing entries hid universities from their own hub:
the MCA hub was short 8, and SPPU and IIIT Bangalore were absent from the MBA hub. Extra
entries advertised programmes that do not exist: SASTRA was listed on the MCA hub when it
offers MBA only, Chitkara on the B.Com and BCA hubs. IIIT Bangalore was tagged MCA when it
offers MBA, so it was simultaneously missing and wrong.

All 32 synced from `lib/data.ts`, the documented master, and the missing record added.
`UNIS_SLIM` is now 143 records with zero drift. Had I taken the H1's 119 at face value I
would have shipped the stale number in a title and called the job done.

**Verified.** The full pre-commit suite, plus `check-university-count`,
`check-programme-allowlist-resolver` and `check-sitemap-vs-404` run early because
`slim.programs` decides hub membership. On the dev server all three counts on
`/programs/mba` now read 121, `/programs/mca` reads 74 throughout, and the four pages in
the cluster carry four distinct titles with no console errors.

**Guarded by.** `check-hub-blog-title-collision` in pre-commit. `lib/data-slim.ts` still
has no generator and no gate, so it will drift again; a `--check` against `lib/data.ts`
is the obvious next one.

---

## 2026-10-02 · A keyword export exposed a wrong NIRF rank and 33 truncated records

**What prompted it.** Rishi supplied a 108-keyword export for the online-degree
market and asked for the gaps to be filled. Mapping every keyword to an owning
URL (`audits/keyword-map-2026-10-02.md`) showed the gap was almost closed
already: 70 of 71 in-scope keywords had a page. Auditing the data behind those
pages is what turned up the actual defects.

**SRMIST claimed NIRF #18 in the University category. Its rank is #11.**
The `tagline`, the `description` and the M.Com `careerOutcome` all said #18. The
record's own `nirf` field said 11, and Supabase `accreditations` says University
rank 11 of 200. #18 is SRMIST's Medical and Architecture rank, so the number was
real and attached to the wrong category. That is the failure mode the
"NIRF ranks must state category" rule exists to stop, and here the category *was*
stated, which made the claim read as carefully sourced rather than wrong.

**Why it was worth a sweep rather than a one-line fix.** A rank that contradicts
its own record cannot be caught by reading the page, because the page renders the
field and the prose in different components. A scan of all 143 records comparing
NIRF numbers in `tagline`/`description` against `nirf`/`nirfMgt`/`nirfEng` found
this was the only contradiction in the database. Worth knowing; the scan is in
the session notes and is cheap to re-run.

**29 descriptions and 4 names were truncated by an importer.** Every broken
description followed one template and was cut at exactly 45 characters after
"UGC DEB approved online programs from ", leaving a half word and an unclosed
bracket: "from NMIMS (Narsee Monjee Institute of Management. NAAC A++
accredited." It renders twice as body text on every affected university page.
Four `name` values were cut the same way, so "Sathyabama Institute of Science and
Technology (Centre Online" appeared in every heading, title and FAQ on that
university's pages. Names were rebuilt from Supabase `universities.name`, which
also corrected VIT: the record said "Vellore Institute of Science and Technology"
where VIT is "Vellore Institute of Technology".

**One thing that went wrong while fixing it, recorded because it was invisible.**
The first repair script scanned record boundaries from the pristine source but
mutated the source inside the same loop. Every replacement shifted the offsets,
so each record read the *next* record's name: SASTRA was given D.Y. Patil's name,
Anna University was given Vels. It wrote 26 wrong descriptions and reported
"applied 35/35". Reverted with `git checkout` and rewritten to plan all edits
against the pristine source and apply them in one pass, with each needle required
to match exactly once. A bulk data edit that reports success is not evidence it
paired the right values.

**New content: `/blog/srm-online-mba-2026`.** The only in-scope keyword with no
page was `srm online mba` (1,300/mo, KD 6), and the reason it is worth a page is
that two different universities answer to it. SRM Institute of Science and
Technology (Tamil Nadu, NAAC A++, NIRF #11 University, #56 Management) and SRM
University Sikkim (Gangtok, NAAC A+, no NIRF rank) are separate legal entities
with separate UGC-DEB entries and a fee gap of roughly 36% to 72%. Neither is
listed on the DEB register under "SRM": they appear as "Shri Ramasamy Memorial
University" and "S.R.M. Institute of Sciences and Technology", so an applicant
who checks the register for "SRM" finds nothing and concludes wrongly.

**Verified.** `verify-fees`, `check-em-dash`, `check-blog-fees` (new post
baselined at 0), `tsc --noEmit`, and the post rendered on the dev server with the
table, Quick Facts card and hero image correct and no console errors. The NIRF
fix was confirmed on the live SRMIST page, which now renders "NIRF (Uni) #11".

**Guarded by.** Nothing new. The NIRF prose-versus-data check and the
truncated-string check are not in `.husky/pre-commit`; both are cheap and should
be, and that is the obvious follow-up.

---

## 2026-10-01 · Shoolini review counted patent filings as patents granted

**The post said "the university has generated over 1,500 patents".** It did not.
That figure belongs to Shoolini's *filing* count, which covers utility patents,
designs, copyrights and trademarks, and which the university's own press history
tracks past 1,000 (2022) and past 2,000 (2026). A filing is an application. It
proves intent, not an award. Printing it as "generated patents" turned the
university's marketing arithmetic into an Edify factual claim in Edify's voice.

**Why this one was liftable.** It sat in the Accreditation and Recognition
Profile section, the block an assistant quotes when asked "is Shoolini research
active", directly beside verified NAAC, NIRF and UGC-DEB values. A wrong number
with correct neighbours reads as verified.

**The fix separates the two counts instead of deleting the claim.** Rishi
supplied the grant-side figure, 650+ granted or registered intellectual
properties. The paragraph now states that, states the #3-in-India-for-patents-
filed claim as the university's portal claim rather than ours, and tells the
reader the two numbers measure different things. Checked against
`shoolini.online`, which asserts "#3 IN INDIA PATENTS FILED" with no number
attached, so the rank is quotable only as their claim.

**Not verified, carried as the university's figure:** the 650 count itself.
`shoolini.com` was unreachable from this environment, and no approved source
states a grant total. If it is ever restated, restate it as a grant count, never
as a filing count.

**What guards it:** nothing automated. `lib/blog.ts` has no fact gate, and the
only other patent mentions in the file are the Parul NIRF Innovation note and an
NIRF parameter gloss, both correct. Grep `patent` in `lib/blog.ts` before
adding a research claim to any review.

---

## 2026-09-29 (seventh) · /best-online-mba-india ranked by the wrong NIRF table

**The page promising a ranked online MBA list was ordered by the NIRF University
table, and never said so.** `/best-online-mba-india` carried a hand-typed
`TOP_10` array with zero imports from `lib/data.ts`. Its defects, all visible to
a reader and all quotable by an assistant:

| Defect | Evidence |
|---|---|
| Ordered by the wrong NIRF table | Top 3 were MAHE, Amrita, SRM: University #3, #8, #11. By Management they are #39, #26, #56, so none belongs in the top 3 |
| Ranks printed with no category | Badges read `NIRF #8`, `NIRF #11`. One entry said `NIRF Mgmt #24`, so the page was inconsistent with itself |
| Fee claims from placeholder data | `from Rs 60K` in the verdict box and FAQ. Rs 60,000 is the floor of a range shared across universities, suppressed by rule 4d two commits earlier |
| A fee contradicting the database | LPU quoted at Rs 1.46L; `lib/data.ts` says Rs 1.61L to Rs 2L |
| A lapsed NAAC grade printed as current | Chandigarh University A+, cycle expired 2026-09-09 |
| Unsourced salary figures | Six specialisation cards carried salary bands traceable to no source |
| `dateModified` five months stale | `2026-04-16`, unchanged while the underlying data moved |

**Why the FAQ mattered most.** FAQ answer 1 listed University ranks as the
answer to "which is the best online MBA", inside `FAQPage` schema. That is the
single most liftable block on the page: an assistant quoting it would have
repeated a management ranking built from the wrong table, attributed to us.

**The fix is structural, not editorial.** New `lib/best-mba-ranking.ts` derives
the ranking at build time from `lib/data.ts`, the Supabase NAAC snapshot and
`getDisplayFee`. Nothing on the page is hand-typed any more, including the
verdict box, the budget bands, the use-case picks and the FAQ answers, so a
sentence cannot drift from the table beneath it.

Inclusion rule, stated on the page: the university holds a NIRF **Management**
placement. **23 of 121.** The other 98 are named as unranked in that category
rather than quietly omitted, because omission reads as a quality judgement.

Suppression carried over from the fee work. Of the 23 rows: **20** print a NAAC
grade (1 lapsed, 2 absent from Supabase), **20** print a fee (3 publish none).
Blank cells say "Not published" or "Cycle expired" rather than guessing.

**Two things removed rather than fixed.** Per-university EMI figures are gone:
`emiFrom` shows the same duplication fingerprint as the placeholder fees, with
seven universities on exactly 2500. The page links to the EMI calculator and
explains the omission. Specialisation salary bands are gone, being unsourced.

**A data defect surfaced, not fixed.** Rendering `city` exposed junk in
`lib/data.ts`: Amrita and Jamia Millia Islamia carry `"Online"`, Chandigarh
University `"NH-95"`, LPU `"Block 32"`. The module drops any value containing a
digit or naming a delivery mode. The underlying records are still wrong.

**Verified on the rendered page, not the source.** A previous section of work
shipped a table into unreachable code that compiled and typechecked and rendered
nothing, so source inspection is not evidence. Fetched the live HTML and
asserted against the table block only, to keep the RSC flight payload from
doubling the counts: 24 `<tr>` (1 header + 23 rows), 23 `scope="row"`, exactly
3 "Not published", 1 "Cycle expired", 2 "Not verified", 3 "Not ranked". Parsed
all 7 JSON-LD blocks: `ItemList` carries 23 items with `numberOfItems` agreeing,
`Article.dateModified` is 2026-09-29. Confirmed the strings `Rs 60,000`,
`Rs 60K` and `Rs 1.46L` no longer appear, and that the only bare uncategorised
`NIRF #n` left is a deliberate quotation illustrating the problem. Full
pre-commit suite passes; `check-em-dash-baseline` recorded a drop for this file.

**What still guards nothing.** No gate asserts that a NIRF rank stated anywhere
in page or blog copy names its category. This page is now derived so it cannot
regress, but the 225 blog posts are not, and eight of them carried a false NIRF
claim as recently as the previous commit.

---

## 2026-09-29 (sixth) · I published a false NIRF claim in eight posts

**My error, found while working on something else.** Eight of the sixteen posts
written on 2026-09-28 stated "No NIRF Management placement on record" for a
university that holds one:

| University | Actual NIRF Management rank | Posts affected |
|---|---:|---:|
| MAHE Online | **39** | 6 |
| Manipal University Jaipur Online | **81** | 3 |

Nine table rows across eight distinct posts, one post carrying both.

**How it happened.** The tables were built on 28 September from a Supabase query
whose printed output did not include every university. Absence from that output
was read as absence of a rank. `lib/data.ts` carries `nirfMgt: 39` and
`nirfMgt: 81` for these two in plain sight, and a single check against it would
have caught both. This is precisely the failure
`project_supabase_accreditation_gap` exists to prevent: joining Supabase without
care produces confident wrong answers, and I produced two.

**Direction of the error matters but does not excuse it.** The claim understated
two universities rather than overstating them, which is the less harmful
direction. It is still a false statement of fact, published nine times, on a
site whose whole argument is that it does not do this, and two days after
shipping a methodology page promising that every NIRF rank names its category
and that absence is stated only where it is real.

**How it was found and fixed.** A row-level audit parsing every `<tr>` and
resolving the first cell to a university record. The first pass used a looser
regex, reported three different universities, and was wrong: it missed MAHE,
which was already confirmed by hand, and flagged Symbiosis and Alliance, which
were mis-resolutions. Only the row-level parse agreed with manual checking.
Corrected to "NIRF Management category rank 39" and "... rank 81". Re-audit
reports 30 remaining absence claims, all of them true.

**What is not fixed.** There is no gate on NIRF claims in blog content. The 30
surviving "no placement" claims were verified correct today, but nothing stops
the next one being wrong. A `check-nirf-claims` gate along the lines of
`check-coupon-claims` would close it.

---

## 2026-09-29 (fifth) · The fees cannot be fetched, so the queue is the deliverable

**What was asked.** Fix it, meaning go and get the real fees behind the 242
suppressed rows.

**What was tried first.** Official university portals are an approved source, so
fetching them is legitimate research rather than guesswork. Two of the three
highest-demand targets were attempted:

| University | Fee-query impressions, 28d | Result |
|---|---:|---|
| Galgotias | 2,778 | Portal reachable, **publishes no fee anywhere on the site** |
| Jamia Hamdard | 429 | `jamiahamdardonline.in` **does not resolve** |

The existing worklist already records the same outcome for GLS on 2026-08-04:
"does not publish any fees on its website". **Many Indian online university
portals gate fees behind an enquiry form.** That is not an obstacle to work
around, it is the reason the placeholder ranges were authored in the first
place, and it is why `feedback_fee_workflow` says to ask Rishi rather than
block.

**A related gap found on the way.** `lib/data.ts` holds **no official portal URL
for any of the 143 universities**. A site whose method page commits to
verifying against official portals does not record which portal. Every
verification therefore starts with a search. Not fixed here, but it is a
cheap piece of data that would make every future fee check faster.

**What was built instead.** `data/fee-backfill-worklist-4d.csv`, generated by
`scripts/build-fee-backfill-worklist-4d.mjs`. Every one of the 242 suppressed
rows, in the same column shape as the existing worklist so it drops into the
established ingest (fill `VERIFIED_TOTAL_FEE`, edit `lib/data.ts`, validate with
`apply-verified-fees.mjs`).

**The ranking is the point.** Rows are ordered by how many people actually
search that university's fees, from the 28-day GSC export. That turns an
unusable pile into a short call list:

- **242** suppressed rows in total
- **53** of them sit on a university with any fee-query demand at all
- **18** universities cover all 53
- Those 18 carry **4,498** fee-query impressions between them

So the ask is roughly eighteen conversations, not two hundred and forty-two. The
top five alone (Galgotias, Uttaranchal, Jamia Hamdard, Maharshi Dayanand,
Bangalore University) account for 3,980 of the 4,498 impressions across 15 rows.

The remaining 189 rows sit on universities nobody searches fees for. They should
stay suppressed indefinitely rather than being filled with anything approximate.

**One thing worth noticing in the data.** EdifyEdu's own blog is titled "Jamia
Hamdard Online MBA Fees 2026: ₹1.03L" while the university page shows the
shared placeholder. The post cites no university portal for that figure, only
the four approved regulator sources, so it cannot be promoted into `lib/data.ts`
as a verified fee without a source. It is a lead for the call, not an answer.

---

## 2026-09-29 (fourth) · Nine universities were quoting the same fee, and it printed as each one's price

**What was asked.** Do the fee cluster.

**What was already handled.** `audits/placeholder-fee-cluster-2026-08-21.md`
enumerates 125 programme rows across 59 universities that `getDisplayFee`
already suppresses. Those are parked pending portal research and were not
touched. The problem this entry is about is a different set: fees that
**passed** every guard and printed as real prices.

### The fingerprint the width test could not see

`SUSPICIOUS_RANGE_RATIO` rejects a range wider than 3x its own floor. That
measures how wide a range is, which is not what gives a bulk-authored
placeholder away. Duplication is.

| Authored string | Universities carrying it, byte-identical | Programme | Ratio |
|---|---:|---|---:|
| `₹48K – ₹117K` | **9** | MA | 2.4x |
| `₹60K – ₹200K` | 8 | five programmes | 3.3x |
| `₹37K – ₹90K` | 7 | BA | 2.4x |
| `₹41K – ₹99K` | 7 | B.Com | 2.4x |
| `₹52K – ₹125K` | 7 | M.Com | 2.4x |
| `₹75K – ₹180K` | 5 | MBA | 2.4x |

At 2.4x every one of these passed rule 4a and reached the page as that
university's own fee, including in the comparison table on all ten programme
hubs shipped two days earlier. A range is two numbers. Two institutions
independently publishing the same minimum **and** the same maximum is not
plausible, and the raw data confirms it: these are the same string copied down
a column, not nine pricing decisions.

**Rule 4d** suppresses a parsed range that two or more universities claim
identically. Input is `data/placeholder-fee-ranges.json`, generated by
`scripts/build-placeholder-fee-ranges.mjs` and gated in pre-commit. 25 shared
ranges covering 101 programme rows.

### What was deliberately not suppressed

Single values. Thirteen universities print `₹1.2L`, nine print `₹1.5L`, nine
print `₹80,000`. A round number is a plausible thing for many institutions to
charge, and suppressing those would discard real data to remove a coincidence.
124 rows sit on a shared single value and all of them still display. Ranges are
the fingerprint; single values are not.

**Threshold is two, not three, and that was a judgement about harm.**
Suppressing a real fee costs a "Not published" cell and a link to the
university's portal. Printing a placeholder invites someone to plan money
around a number nobody charges. The asymmetry decides it.

### The visible cost, which is real

Total suppressions rise from 163 to 242. The fee column gets much sparser, and
`/programs/ma` is the extreme case: **47 of its 52 rows now read "Not
published"**, against 17 rows that were previously showing a fabricated range.
The table says so itself, since the explanatory note counts its own
suppressions and updates with them.

That is a visible product regression in exchange for not publishing fiction,
and it is worth being explicit that it is a trade rather than a pure win. The
count falls as real fees are researched; `data/placeholder-fee-ranges.json`
names the universities to research, grouped by the placeholder they share.

**The baseline was raised deliberately, not auto-updated.**
`check-fee-baseline` blocks a rising suppression count precisely so this cannot
happen silently. 163 to 242 is recorded in `data/fee-mismatch-baseline.json`
with the reason, in the same style as the rule 4c entry before it.

**One repeat of a known trap.** The edit re-added an existing line containing an
em dash, which made it an added line and failed `check-em-dash`, exactly as on
2026-09-28. Editing a line makes you the author of its existing style
violations. Rewritten, not exempted.

**How it was verified.** `₹48K` no longer appears anywhere in the rendered MA
table. Rule distribution after the change: 4a 46, 4b 39, 4c 78, 4d 79. The gate
was tested by removing an entry from the generated file and confirming exit 1.
Full pre-commit suite passes.

---

## 2026-09-29 (third) · A stale comment produced a wrong conclusion, and /programs/ba

**What was asked.** What is next, fix it.

### The correction first

On 2026-09-28 I recorded, in the fix log, in memory and in the strategy doc,
that `app/sitemap.ts` drops every `/programs/{prog}` hub except
`/programs/mba`, and therefore that nine of the ten comparison tables shipped in
`fa7e62f` were invisible to crawlers.

**That was wrong.** Nine of the ten hubs were already in
`PROGRAMS_INDEX_ALLOWLIST`, already in the sitemap, already emitting
`index, follow`. The tables were landing.

The source of the error was `app/sitemap.ts:141`, a comment reading "only
/programs/mba earns its slot" that stopped being true as the allowlist grew.
I read the comment and did not check the allowlist three lines below it, or
curl the sitemap, either of which would have caught it immediately. A stale
comment is more dangerous than no comment, because it reads as a finding
somebody already made.

The comment now describes what the code does and says explicitly to read the
allowlist rather than the prose. The wrong claim is struck through in the
entries that carry it rather than quietly deleted.

### The one real gap it exposed

Checking properly turned up an inconsistency the wrong belief had been hiding:

| Hub | Table rows | Indexed |
|---|---:|---|
| `/programs/bcom` | 57 | yes |
| `/programs/ma` | 52 | yes |
| `/programs/mcom` | 50 | yes |
| **`/programs/ba`** | **27** | **no** |
| `/programs/msc` | 17 | yes |
| `/programs/bsc` | 2 | yes |

`/programs/bsc` is indexed on a two-row table. `/programs/ba` was noindexed on a
twenty-seven-row one. The allowlist was built on GSC clicks back when these hubs
were thin and BA had nothing to show, and the comparison table inverted that
without anyone revisiting the decision.

`/programs/ba` is now allowed, on content rather than clicks, which is a
departure from every other line in that list and is commented as such. All ten
hubs are now consistent and the `/programs` index itself still correctly
noindexes.

**How it was verified.** `/programs/ba` returns `index, follow` with a
self-canonical and appears once in the sitemap; the sitemap now carries all ten
hubs and still excludes `/programs`. Full pre-commit suite passes.

---

## 2026-09-29 (second) · The page said "Fake? No." about a university under a reported MoE complaint

**How this was found.** Rishi asked what was outranking the verify pages on
their head queries. `mangalayatan university fake` draws 779 impressions at
position 8.46 with **zero clicks**, the worst case in the cluster. Looking at the
actual SERP answered the ranking question and turned up something worse.

**What is on that SERP.** Three YouTube videos, one of them in Hindi, plus
Quora, Wikipedia, a competitor running the identical play
(`verify.exammint.in`, titled "Yes, Mangalayatan University is Real"), and a
news report: ten private universities named in complaints about improperly
awarded PhD degrees.

**The finding.** In December 2024 the Ministry of Education told the Rajya Sabha
that complaints received through the Central Vigilance Commission alleged ten
private universities had awarded PhD degrees improperly. **Mangalayatan
University is one of the ten.** UGC forwarded the complaints to state
governments. Since then Uttarakhand and Madhya Pradesh cleared Quantum and Sri
Satya Sai, and UGC debarred OPJS, Sunrise and Singhania in Rajasthan from
enrolling PhD scholars. **No adverse finding against Mangalayatan has been
reported.**

Our page title said **"Is Mangalayatan University Fake? No. UGC-DEB Approved
2026"**. The H1 and body were fine, since they claim UGC-DEB entitlement, which
is true and checkable. The title answered a broader question than the evidence
supported, on the one university where that gap mattered, and a reader who
searched that phrase because of the news was told nothing about it.

It also explains the ranking. People search that phrase *because of* the story.
A page answering "No" without engaging it does not match the intent, which is
why Google serves video instead.

**Scope checked, not assumed.** All ten named universities were matched against
the 143 in `lib/data.ts` and the 125 verify slugs. **Only Mangalayatan is
affected.** The apparent second hit, "University of Technology", resolved to
Centurion University of Technology and Management, a different institution, and
was not treated as a match.

**What shipped.** `lib/data/verify-advisories.json` plus
`components/verify/VerifyAdvisory.tsx`, rendering directly under the verdict,
above the programme list, because someone who searched "is X fake" needs it
before anything else.

The wording is the work. It names the forum, the date and the route (MoE reply
to the Rajya Sabha, complaints via CVC), states what has been reported since,
says plainly that **no adverse finding has been reported and no action
announced**, separates the PhD matter from the online UG and PG programmes the
page actually covers, says outright that a complaint is not a finding, and gives
a correction address. It is there to inform someone about to pay fees, not to
accuse an institution.

**The title narrows too, and that was not optional.** An advisory saying "under
enquiry" beneath a title saying "Fake? No." would have made the page contradict
itself. Presence of an advisory now suppresses the flat "No" in both title and
meta description. The other 124 pages are untouched and still carry it, verified
against MATS as a control.

**Why this was not done unilaterally.** Publishing a note about a live
allegation against a named institution is an outward-facing call with Rishi's
name on it. The finding was reported with three options and built only after he
chose this one.

**How it was verified.** Mangalayatan returns 200 with the narrowed title and
the advisory rendered; MATS returns 200 with the original title and no advisory.
Typecheck clean, full pre-commit suite passes.

**Left open.** The ranking problem itself is unsolved. The page will rank better
for engaging the question, but the SERP is majority video and this cluster may
need a different format rather than a better paragraph.

---

## 2026-09-29 · 125 good verification pages that nothing linked to

**What was asked.** Start move 5, the community footprint. The research argued
against it, and this is what was built instead.

**Why not the community push.** Three findings, recorded in the strategy doc.
Reddit's AI access is contractual rather than open: robots.txt has blocked
crawlers wholesale since 2024, Google's access runs on a deal worth about 60
million dollars a year and OpenAI's about 70 million, **both expire next year**,
Reddit has discussed not renewing Google's, and Reddit is suing Perplexity over
scraping. So a Reddit mention reaches ChatGPT and Gemini, never Claude or
Perplexity, and rests on arrangements that may lapse inside the payback period.
Neither platform is readable from here either, so any drafted answers would have
been guesses. And nothing gets posted on Rishi's behalf regardless.

**What the data pointed at instead.** The trust cluster, from the 28-day export
to 12 September: `online degree is valid or not` at **position 1.7 with 0 clicks
from 191 impressions**, `mangalayatan university fake` at 380 impressions and 0
clicks, `is manipal university jaipur fake` at 183 and position 3.27. Being the
top answer and earning no click is the citation economy seen from the
publisher's side.

### The recommendation was half wrong, and checking beat assuming

The plan said to make the "is X fake" answer extractable because the site did not
have it in a liftable shape. **It already did.** `/verify/{slug}` has 125
server-rendered pages whose title answers the question directly ("Is Mangalayatan
University Fake? No. UGC-DEB Approved 2026"), whose H1 and lead sentence answer
it again, with NAAC grade and validity, programme counts, named sources and a
commission disclosure. That work was done on 2026-09-14.

Building the recommendation as written would have duplicated an existing asset.
The gap was somewhere else, and only visible by looking:

| Check | Result |
|---|---|
| Verify pages in the sitemap | 125 of 125 |
| Linked from the `/verify` hub | 123 |
| **Linked from anywhere else on the site** | **only `lib/blog.ts`** |

So 125 strong pages sat with no path into them from the university pages, the
programme hubs, or the comparison table shipped the day before. Meanwhile 38 of
the 121 MBA rows in that table printed "Not verified" for NAAC and pointed
nowhere, which reads as "we did not look" rather than "the cycle lapsed and here
is what we did check".

**What shipped.** Every row of the comparison table now carries a "UGC-DEB
verification" link where a page exists, 88 of 121 on the MBA table, and the
"Not verified" cell is itself that link. Chandigarh University, whose NAAC cycle
lapsed on 2026-09-09, now sends the reader from the empty cell to its
verification page.

**The join is the dangerous part.** `/verify` pages are keyed by Supabase slug
and `lib/data.ts` ids do not agree with those: `upes-online` is
`university-of-petroleum-and-energy-studies-online`, and
`manipal-university-jaipur-online` is `manipal-university-online`. A naive join
would send a reader to **another institution's** verification page, which is far
worse than no link. `scripts/build-verify-slug-map.mjs` resolves it once through
`supabase-uni-map` and commits the result, so the render stays pure and the
mapping is reviewable in a diff. 102 of 143 universities map; the other 41 have
no Supabase record, get no link, and are never guessed.

**Guards.** `check-verify-slug-map` blocks drift from either side, and degrades
sensibly without Supabase credentials by checking the committed file is
internally consistent rather than skipping. Tested by pointing a mapping at a
non-existent page and confirming exit 1. All 88 links on the MBA table were
fetched and returned 200.

**What could not be measured, and should not be claimed.** The 13 fake-or-legit
blogs were redirected to `/verify/` on 2026-09-14, and the freshest GSC export
ends 2026-09-12. **Every number quoted above predates the redirect**, so whether
`/verify` is performing is unknown. Pull GSC before drawing any conclusion about
this cluster.

---

## 2026-09-28 (sixth batch) · /methodology, and a regen chain that no longer reproduces its own artifact

**What was asked.** Move 4 of the AI citation plan: publish a dated methodology
page.

**Why this page and not a paragraph in /about.** The Perplexity test of the same
day cited EdifyEdu exactly once, and the citation was on the verification steps
rather than on any recommendation. The site already wins method citations and
had nowhere stating its method. `/methodology` is that page.

**Every number on it is derived at build time.** A methodology page that goes
stale is worse than none, because it is a claim about accuracy that is itself
inaccurate. The page computes its own figures from `lib/data.ts`,
`data/naac-verified.json` and `getDisplayFee`, and currently renders: 143
universities covered, 38 of the 121 online MBA rows showing "Not verified"
rather than a NAAC grade, 2 universities sitting on a lapsed cycle, and 20 of
121 rows printing "Not published" instead of a fee. Those match the comparison
table exactly, because both read the same functions.

**What it commits to in public.** Where each of the four sources is used and for
what. That UGC-DEB entitlement is per university, per programme, per session.
That a NAAC grade is suppressed once its cycle lapses. That every NIRF rank
names its category, with the clinical-institution trap called out. The three
fee checks that cause a figure to be withheld. That no university pays us and
that table ordering is computed with no manual override. And a corrections
policy that says we record the change with its reason rather than editing
quietly.

Linked from the footer sitewide, from the comparison table's source note, and
from the page itself back into the table so a reader can check the claim against
the rows.

### The regen chain no longer reproduces the committed file

Adding a static page means adding it to `STATIC_URLS` in
`scripts/build-valid-urls.js` and regenerating. Project memory recorded the
four-step chain for that and said the correct output is about 1,780 entries.

**Both halves of that turned out to be stale.** The committed
`lib/data/valid-urls.json` holds **2,844** entries. Running all four steps
produced **1,783**, and more importantly introduced a defect the committed file
does not have: `amity-university-online/bca/computer-applications-data-science`
appeared in the sitemap while being a redirect source, which
`check-spec-redirect-health` correctly rejected.

So the chain and the artifact have diverged, and regenerating wholesale would
have dropped roughly a thousand URLs to ship one page.

**What was done instead.** The `STATIC_URLS` addition stays, so a future full
regen keeps the page. The regenerated artifacts were reverted and `/methodology`
spliced into the committed file with a script. The diff reads
`1 file changed, 1 insertion(+)`.

That is not the hand-editing the "never hand-edit this file" rule exists to
prevent: it is scripted, single-line and reviewable, and it is far safer than a
1,000-URL rewrite performed as a side effect of an unrelated task. Memory has
been corrected so the next session does not repeat the regeneration.

**Left open deliberately.** Why the chain and the artifact diverged is its own
piece of work. Nobody should trust either until that is understood, and it
should not be untangled in passing.

**One thing worth knowing about move 3 that surfaced here.** `app/sitemap.ts`
drops every `/programs/{prog}` hub except `/programs/mba`, because the others
emit noindex. The comparison table renders on all of them, but only the MBA one
is crawlable today. That is fine for users and ready if the others earn
indexing, but for AI citation purposes only `/programs/mba` currently counts.

> **CORRECTION, 2026-09-29.** The paragraph above is wrong. Nine of the ten
> programme hubs were already in `PROGRAMS_INDEX_ALLOWLIST` and already in the
> sitemap emitting `index, follow`. It was written from the code comment at
> `app/sitemap.ts:141`, which still said "only /programs/mba earns its slot"
> long after the allowlist grew past that. The comment was taken at face value
> instead of being checked against the allowlist it describes or against the
> rendered sitemap, either of which would have caught it in seconds. The
> comment has been corrected and now points the reader at the allowlist. See
> the entry below.

**How it was verified.** Page returns 200 with `index, follow`, a self-canonical
and WebPage plus BreadcrumbList schema. Derived sentences confirmed in the
rendered text. Footer link present sitewide, table links present, and the page
appears once in the sitemap. Full pre-commit suite passes.

---

## 2026-09-28 (fifth batch) · The canonical comparison table, and the honesty that is the point of it

**What was asked.** Move 3 of the AI citation plan: publish the comparison data
in a shape a model can lift.

**The gap, measured before building anything.** No page on the site published a
server-rendered comparison table built from the live database:

| Page | Server HTML | `<table>` | Rows |
|---|---|---|---|
| `/universities` | 1.43 MB | **0** | **0** |
| `/programs/mba` | 1.41 MB | 1 | 8 |
| `/best-online-mba-india` | 0.26 MB | 1 | 11 (static, hand-written) |
| `/fees` | 0.54 MB | 1 | 144 (fee-framed) |

`/universities` is the worst of these: 1.4 MB of cards with not one table row,
and the string "NMIMS" appearing twice in the whole document. A model asked to
compare Indian online MBAs gets a div blob. That is why Perplexity built its
table from a competitor.

**What shipped.** `components/ProgrammeComparisonTable.tsx`, a server component
rendering one real `<table>` per programme hub: 121 rows on `/programs/mba`, 74
on MCA, 80 on BBA, 57 on BCA, each with `<th scope="row">`, a screen-reader
caption and an as-of date.

**The honesty rules are the product, not a caveat on it.** Every competitor
table asserts a NAAC grade and invents a fee range. This one:

- prints a NAAC grade only where the Supabase snapshot confirms it **and** the
  cycle is current, which is why 38 of the 121 MBA rows read "Not verified".
  Chandigarh University, whose cycle lapsed on 2026-09-09, is one of them.
- names the category on **every** NIRF rank, because Management and University
  are separate tables. Symbiosis renders as "#11, Management category".
- prints "Not published" rather than guessing a fee, on 20 of 121 MBA rows.

A table that admits what it does not know is the one thing here a competitor
cannot copy, and it is the same claim the site already makes about itself,
finally made checkable.

**Why the fee column is not the spine.** The obvious design was a fee-led table,
and the data will not support one. 106 of 143 universities share a `feeMin`/`feeMax`
pair with another university: **59 of them sit on the identical range 60000 to
200000**, and 18 more are 0 to 0. Those are bulk-generated placeholders. The
programme-level fees are better (101 of 121 MBA entries clear `getDisplayFee`,
which already rejects ranges wider than 3x and figures below a credible floor),
but 50 of those 101 still share a fee string with another university. They are
round numbers that different universities plausibly do charge, so they are
published, marked indicative, and routed to the university's own portal. The
column is a supporting fact, not the axis.

**Reused rather than reinvented.** `getDisplayFee` from `lib/fees.ts` already
encodes the placeholder rules, and `/fees` already documents this cluster in its
header comment. The new table calls that function rather than inventing a second
opinion about which fees are real.

**One wrong turn worth recording.** The table was first inserted after the
`!activeSpec` H2 near the end of `app/programs/[...slug]/page.tsx`, which looked
like the programme hub and is not. That file has three return paths: MBA hubs
return early with `MBAHubClient`, other programme hubs return early with
`ProgramHubClient`, and the code after them serves **specialisation** pages,
where `!activeSpec` is always false. The insert compiled, passed typecheck,
threw no error and rendered nothing. Caught by curling for `<tr>` and finding
zero. It now sits in both hub branches, before their closing fragment.

**Deliberately not on spec hubs.** A spec hub is a narrower cut of the same
rows, and repeating the full table across dozens of them would be duplicate
content on a site that already has gates against exactly that.

**Cost.** `/programs/mba` grew from 1.41 MB to 1.63 MB, since server component
output appears both as HTML and in the RSC flight payload. That doubling is also
why raw string counts in the HTML read double: 78 occurrences of "Not verified"
is 2 x 38 rows plus the one in the explanatory note.

**How it was verified.** Rows counted per hub by curl. Chandigarh confirmed
rendering "Not verified" with its NIRF Management rank intact, Symbiosis
confirmed at "A++ valid to 2029-12-20" and "#11 Management category". The
computed sentence "38 of these 121 universities" confirmed in the rendered
output. Typecheck clean, full pre-commit suite passes.

---

## 2026-09-28 (fourth batch) · The site was telling models seven different university counts

**What was asked.** Start fixing the AI citation plan. This is moves 1 and 2 of
it: correct the facts models read, and ship a real freshness signal.

**Why any of this matters.** A live Perplexity test on 28 September cited
EdifyEdu once, for the verification steps, while a competitor owned the whole
recommendation table. Access was never the problem: the crawlers reach the site
and summarise it accurately. What they were reading was wrong in two ways.

### The count nobody was counting

The brief was "125+ appears in 17 files and the real number is 143". The gate
written to enforce that found something worse. The site was simultaneously
claiming **seven different university counts**:

| Claim | Where | |
|---|---|---|
| 100+ | `components/BlogSidebarForm.tsx` | on every blog post |
| 106+ | `components/Navbar.tsx` | **on every page of the site** |
| 120+ | `app/tools/cgpa-calculator/` (3 places) | the page carrying ~49% of site impressions |
| 122+ | `app/verify/page.tsx` | |
| 125+ | 17 files incl. `app/layout.tsx`, homepage FAQ schema, `llms.txt` | sitewide meta description |
| 127 | `app/contact/page.tsx` | |
| 130+ | `app/contact/layout.tsx` | |

`lib/data.ts` holds 143. Every one of those was an understatement, and a model
crawling the site saw an accuracy-positioned platform unable to agree with
itself about the size of its own database. All now read 143.

The phrasing needed care rather than a blind replace. Several read "NMIMS,
Amity, Symbiosis and 120+ universities", meaning 120 *more* beyond the named
ones, so substituting the total would have overstated it. Those were rewritten
as "across 143" rather than "and 143".

### llms.txt is now generated, not hand-written

Eight of its twenty-two NAAC claims were wrong, stale or unverifiable, and six
of those contradicted `lib/data.ts`. Chandigarh University was still asserted as
NAAC A+ nineteen days after its cycle lapsed on 2026-09-09. LPU, Parul, Manav
Rachna and KL University were each listed a full grade below what both
`lib/data.ts` and Supabase hold.

Hand-maintaining a file whose whole purpose is to be read by language models is
what allowed that, so `scripts/build-llms-txt.mjs` now generates it from
`lib/data.ts` plus a committed snapshot of Supabase-verified grades
(`data/naac-verified.json`, refreshed with `--refresh-naac`).

**The generator's NAAC policy is the point of it.** A grade prints only when
Supabase confirms it and the cycle has not lapsed. A lapsed cycle prints no
grade. A university with no Supabase row prints no grade however confident
`lib/data.ts` is. That silently dropped all eight problem universities from the
graded list, which is the correct outcome: the file now says less and every word
of it is true. It also states that NIRF ranks carry their category, since the
old file printed grades with no such discipline.

**Worth knowing:** the research behind this says llms.txt is largely ignored
(Ahrefs, 137,000 sites, 97% with zero traffic). It was fixed because shipping
wrong data is not acceptable regardless of who reads it, not because the file is
expected to move citations. It should not be expanded further.

### dateModified was a lie on all 208 posts

`app/blog/[slug]/page.tsx` set `dateModified: post.publishedAt`, so every post
signalled "never updated" however often it was revised. 2026 research describes
a roughly three-month citation cliff, which makes this an actively harmful
signal on an archive where most posts date from March to May.

`BlogPost` now carries an optional `updatedAt`, and `dateModified` is
`post.updatedAt || post.publishedAt`. The same fix went into
`app/online-mca/[slug]/page.tsx`.

**Deliberately not set to the build date.** That would claim a modification on
every deploy, which is the dishonest version of this fix. No post was given an
`updatedAt` in this commit, because none was substantively revised: the field is
there for the next real revision. Verified both paths by temporarily setting one
and confirming the schema picked it up, then reverting.

**Two hardcoded dates left alone.** `best-online-mba-india` carries
`dateModified: '2026-04-16'` and does not import `lib/data.ts`, so April is
honest for static content that has not changed; the content being five months
stale is a separate editorial call. `CompareClient` is a client component whose
schema only renders on `/compare?a=X&b=Y`, and `robots.ts` blocks that pattern
from crawling, so it is not worth a hydration-safe build constant.

### Guards

Both gates were tested by deliberately breaking them before being wired in, on
the principle that a check which has never failed cannot be trusted.

- `check-university-count` fails any coverage claim disagreeing with
  `UNIVERSITIES.length`. It skips four shapes that look like coverage claims and
  are not: ranking bands ("NIRF top-50 universities"), proportions ("63 of 128"),
  code comments, and programme counts ("10 UGC DEB approved online MBA
  programs"). `lib/blog.ts` is out of scope on purpose, since post bodies carry
  dated statements that were true when written and rewriting an archive to match
  today's number would falsify the record.
- `check-llms-txt` regenerates and compares, so a hand-edit or a database drift
  fails the commit.

**One wrinkle worth recording.** The sed pass touched three lines that already
contained em dashes, which made them "added lines" to `check-em-dash` and failed
the commit. Editing a line makes you the author of its existing style
violations. The three were rewritten rather than exempted.

---

## 2026-09-28 (third batch) · Hero images for the last 31 posts, and five that lied to screen readers

**What was asked.** Add images relevant to the posts.

**Scope.** 31 of 208 published posts had no `heroImage`: the 16 written today
plus 15 older ones. All 31 now have one, so every published post carries a hero.

**Why this is not just decoration.** `app/blog/[slug]/page.tsx` feeds `heroImage`
into `openGraph.images` and `twitter.images` as well as the page body. A post
without one fell back to the generic site card, so every share of those 31 posts
looked identical on social and in chat previews.

**Why not `scripts/add-pexels-images-to-blogs.js`.** Two reasons, both blocking.
Its block parser matches `slug: '...'` and `"slug": "..."`, and the 16 posts of
today are written `slug: "..."` at four-space indent, so it would have silently
skipped every one of them. Its `decideQuery` keyword mapper is also too coarse
for profession posts: the branch order sends anything containing "mba" to
"indian professional online learning laptop", so the nurse post, the product
manager post and the agribusiness post would all have received the same stock
laptop photo. Queries were written per post instead, and results were read for
relevance rather than taking `photos[0]`.

**Everything is from the Pexels API.** Photographer name, photographer URL, image
URL and base alt text all come from the API response. Nothing about a
photographer was composed by hand. Each chosen URL was checked with a HEAD
request for a 200 and an `image/*` content type before anything was written, and
the script refuses to write if any fail.

**One judgement worth recording: no campus photographs on university reviews.**
Seven of the 15 older posts review a named university. A stock campus building
under "Parul University Online MBA Review" reads as a photograph of Parul's
campus, which would be a quiet fabrication on a site whose whole claim is
independence. Those seven got neutral study, library, graduation and online-class
imagery instead, with alt text that describes the scene and names no institution.

**Stock-library sales copy stripped from alt text.** Pexels alt sometimes ends
with "Ideal for business and HR visuals". That describes a licensing use case,
not the image, and does not belong in an alt attribute.

**Two candidate images rejected on review**, which is why results are read rather
than trusted by rank: a fees post was offered photos of US dollar bills, wrong
currency for an Indian fees comparison, and the workload post was offered a woman
studying with a glass of wine.

**The defect found on the way, which matters more than the additions.** Five MCA
posts shared one identical image (Pexels 574071), none credited, and two carried
alt text describing an image that is not there:

- `online-mca-amity-vs-lpu-2026` said "Two laptops side by side representing the
  comparison between Amity and LPU" over a photo of one pair of hands coding.
- `mca-after-bca-is-it-good-2026` said "BCA graduate weighing options" over the
  same photo.

A sighted reader sees a generic coding photo and moves on. A screen reader user
is told there are two laptops, or a graduate deciding, and there is neither. That
is an accessibility defect rather than a style nit, and
`mca-vs-btech-which-is-better-2026` is the site's second-biggest page by
impressions, so it sat on a page that matters. Four received distinct relevant
images with accurate alt text. `online-mca-india-2026` kept 574071, whose alt
does describe it honestly, and gained the missing credit to Lukas Blazek.

**Duplicate sweep.** After the additions, nine images were used by more than one
published post. One collision was introduced by this work
(`best-online-mba-for-women-india-2026` landed on the photo already used by
`online-mba-for-working-professionals-india`) and was swapped. The remaining
**8 pairs predate this work** and were left alone: a 2x repeat across 208 posts
is a far smaller problem than the 5x it replaced, and changing them is a
judgement call for Rishi rather than a defect fix.

**Not changed, but worth knowing.** `chandigarh-online-bba-review-2026` uses a
local SVG hero and correctly needs no Pexels credit, so it is the only published
post without `heroImageAttribution`. Its alt text carries a rupee figure, which
the blog fee gate cannot see because `scanAllPosts()` reads `post.content` only
(`scripts/lib/blog-fee-scan.mjs:614`). No fee claim appears in any alt text
written here.

**How it was verified.** 208 of 208 published posts now carry a hero, 0 without
alt, 1 without attribution and that one by design. Typecheck clean. Fee gate
unchanged from baseline at 2433, confirming no currency entered the scanned
field. Duplicate-slug, em-dash and quick-facts gates pass. Rendered pages checked
for the `<img>`, the `og:image` and the attribution line, and the agribusiness
hero confirmed visually in the browser.

---

## 2026-09-28 · Quick Facts sidebar rendered nothing on twenty posts

**What was reported.** The Quick Facts box was missing on the twelve posts of
17 September. The diagnosis handed over was right. `app/blog/[slug]/page.tsx:601`
reads `BLOG_QUICK_FACTS[post.slug]` out of `lib/blog-quick-facts.ts`, not the
`quickFacts` field on the post object, so writing `quickFacts` in `lib/blog.ts`
is silently a no-op. `app/online-mca/[slug]/page.tsx:293` does the same.

**The count was not twelve.** 40 posts in `BLOG_POSTS` carry a populated
`quickFacts` field and only 17 had a lookup entry. A first parse said 13 because
it matched only double-quoted `slug:` lines, and 168 of the 205 post objects use
single quotes. Counting both forms gives 32 posts with a field and no entry.

**The second defect, which the handover had backwards.** The eight posts of 28
September were described as the working reference to copy. They are the worst
case on the site. Their lookup entries were added with every label present and
every `value` set to the empty string, 31 blanks across 32 rows.
`BlogSidebarWidgets` renders a row whether or not the value is empty, so those
eight have been live since 28 September showing a Quick Facts card with an empty
right-hand column. The real values sat unused in the `quickFacts` field the
template ignores.

**Why the lookup was filled and the template left alone.** The proposed fix was
`BLOG_QUICK_FACTS[post.slug] ?? post.quickFacts` in both callers. That is the
better architecture and it does remove the duplication, but it cannot ship as a
one-line change, for two reasons.

It would not have fixed the eight. Their lookup entry exists, so `??` keeps
selecting it and keeps rendering blanks. A fallback has to be value-aware to help
there, and filling the values is required work under either design.

It would also publish 17 more posts in one commit. Of the 32 posts with no entry,
17 carry fee, salary or superlative figures in `quickFacts` that have never
rendered and so have never been checked by anything. They include derived
best-value claims ("Best Value = AMU Online (Rs 28K, NIRF #10)"), a NIRF rank
with no category attached, and salary bands ("Entry Salary = Rs 5-10 LPA") with
no approved source behind them. Those break the no-fabricated-stats rule, the
NIRF-category rule and the never-derive-fee-superlatives rule at once. A template
fallback switches all 17 on at the same moment, with no gate in front of them,
because the blog fee scan reads post bodies rather than this field.

**What shipped.** Data only, no template change.

- Filled the 31 empty values on the eight posts of 28 September. Each value came
  from that post's own `quickFacts` field, matched on the label.
- Added the twelve posts of 17 September as new lookup entries, copied from their
  `quickFacts` fields. None of the twelve holds a money figure, so the blog fee
  gate has nothing to catch here.

Twenty posts now render a populated Quick Facts box. The lookup keeps priority
over the field, so this data stays correct and authoritative if the fallback is
added later.

**What is deliberately still broken.** 20 posts keep a `quickFacts` field and no
entry. 17 of them need their figures verified against the portals before they are
allowed to render at all. The other three are clean of money, but one asserts
"Approved Universities: 125+", a UGC-DEB claim no source in this repo supports,
so all three were held back with the rest rather than shipped on a guess.

**Verified.** Dev server on port 50631, curled all twenty pages. All twelve
return the card and their own quick-fact label. All eight formerly blank posts
return their values. Read the rendered card back out of the DOM on
`online-mba-hr-executives-india-2026` and confirmed four populated rows.

**It recurred while this was being written.** `f40abee` landed on main during
this fix with eight more profession posts, and all eight repeated the empty-value
bug exactly: 31 blank values across 32 rows. Its commit message records the
sidebar as verified, which it was, by the same test that cannot see the defect.
Checking that the card renders passes whether or not the card has any content.
Merged, then filled those eight the same way. Twenty-eight posts in total now
render a populated box.

**Guard.** `scripts/check-quick-facts.mjs`, wired into `.husky/pre-commit`. It
fails the commit on any blank label or value in `lib/blog-quick-facts.ts`, which
is the defect that shipped twice in two consecutive commits. It reports posts
carrying an unread `quickFacts` field without failing, because 20 of those are
held back on purpose and a blocking check there would have to be satisfied with
unverified fee figures, which is the opposite of what is wanted. Verified by
injecting a blank value and confirming a non-zero exit.

---

## 2026-09-28 (second batch) · Eight more profession audiences, and a validator that was lying

**What was asked.** Continue the profession-audience work: check what is already
covered and write only what is not.

**How coverage was checked.** A script grepping the title, seoTitle, h1Title,
metaDescription, targetKeyword and tags of all 217 published posts against 30
candidate professions. Grepping the slug alone is what wrongly declared three
universities uncovered in a previous session, so nothing here relies on it.

The audit's useful correction: several professions that *looked* covered were
covered only by **programme-intent** posts. `online-mba-entrepreneurship-india-2026`
describes a specialisation; it is not written to a family business successor.
Same for hospitality, aviation, real estate and supply chain. A programme page
and an audience page are different documents with different readers.

**What shipped.** Eight more career-intent posts: supply chain and logistics
staff, teachers, doctors, retail professionals, family business owners,
hospitality staff, insurance professionals, agribusiness professionals.
Inventory is now **225 entries, 208 published**.

**Why these eight.** Each needed a finding from the specialisation index, not a
template. The index supplied one every time:

- **Teachers: zero of 171 labels serve education.** No education management,
  educational leadership or school administration label exists anywhere in the
  online market. The post leads with that and then says the thing a seller would
  not: for school leadership the recognised route is M.Ed, and an MBA is for
  leaving the classroom rather than rising in it.
- **Supply chain: 19 distinct labels for roughly one subject**, several differing
  only by an ampersand or a plural. The post tells readers to ignore the label
  and names the one distinction that is real (operations is inside your walls,
  supply chain is between them).
- **Family Business: exactly one label**, at Chandigarh University, whose NAAC
  cycle has lapsed. The post then argues *against* the obvious choice, because
  entrepreneurship coursework is built around starting something and a successor
  is inheriting a going concern. Finance usually serves them better.
- **Hospitality: 7 labels, none above two universities**, the thinnest field
  mapped so far. Since you cannot have both the sector label and strong
  accreditation, the post says take the accreditation.
- **Insurance: one insurance-only label.** Framed on the same two-document logic
  as the bank post: IRDAI licensing decides whether you can sell, a degree
  decides which salaried roles read your application.
- **Agribusiness: 6 labels across 7 listings, spelled inconsistently enough that
  one spelling hides the others.** That search trap is the post's most useful line.
- **Retail: exactly one clean label at 11 universities**, which makes it the
  tidiest category in the market and moves the whole decision onto accreditation.
- **Doctors** were written separately from nurses because the questions differ:
  MD versus MBA, and the fact that an MBA confers nothing clinical.

**The validator bug, which matters more than the posts.** A tag-balance check
built with `new RegExp('<' + tag + '(\\s[^>]*)?>')` lost a backslash level when
the script was written through a bash heredoc. The pattern became `(s[^>]*)?`,
which matches no real tag, so the check counted **zero opening tags for every
element** and concluded everything was balanced. It passed a post that had a
stray `</p>`.

Two posts in this batch carried that stray before it was caught by counting tags
by hand. The check was rewritten to scan with `indexOf` and plain character
comparison, with no backslash escapes anywhere in it, because a dynamically
assembled regex in this codebase cannot be trusted to survive the shell.

**A sweep it then found.** With the working check, **7 published posts predating
this work have unbalanced tags**: `online-mba-for-working-professionals-india`,
`nmims-online-mba-review-2026`, `iim-online-mba-india-2026`,
`online-mba-lpu-review-2026`, `mba-course-duration-india-2026`,
`online-bba-programs-india-2026`, `online-bba-fees-india-2026`. Browsers repair
most stray `</p>` tags, but `nmims-online-mba-review-2026` has 15 opening divs
against 19 closing ones, which can close a layout wrapper early. Not fixed here
because it is unrelated to this task, and left for Rishi to schedule.

**Constraints, unchanged and all holding.** Zero rupee figures (fee gate reports
2433 unverified, unchanged from baseline). Every accreditation claim cross-checked
against Supabase through `supabase-uni-map`. Chandigarh University's lapsed NAAC
cycle flagged in all three posts naming it. SRM University Sikkim, O.P. Jindal,
KL University, AMET, Dr. B.R. Ambedkar Open University and D.Y. Patil Navi Mumbai
have no verified record and the tables say so. NIRF ranks always with category,
which two posts make explicit: DPU-COL's strong ranks are Medical and Dental,
JSS Academy's is Pharmacy, and neither has a Management placement.

**Quick facts wired.** All eight added to `lib/blog-quick-facts.ts` and confirmed
rendering. The twelve posts from 17 September are being handled separately.

**How it was verified.** Runtime count (225 entries, 208 published, no duplicate
slugs). All eight return 200 and render callouts, CTA, FAQ schema and the quick
facts sidebar. House style checked by script including the repaired tag balance.
Every internal link target resolved against `BLOG_POSTS`, `UNIVERSITIES` and
`GUIDES`. Full `.husky/pre-commit` suite passed.

---

## 2026-09-28 · Eight profession-audience posts, and the count that was wrong

**What was asked.** Recount the blog inventory properly, check whether the
profession-audience clusters Rishi named (bankers, IT staff, business analysts)
were actually covered, and write the ones that were missing.

**The count.** 217 entries in `BLOG_POSTS`: 200 published, 14 redirected, 3
draft. Counted by importing the array with tsx, not by grepping `slug:`, which
returns 199 because some entries are formatted differently. The 196 figure in
project memory was correct on 15 September and is now stale by the twelve posts
of 17 September plus these eight.

**What was already covered.** Bankers and IT professionals both have four posts
each from the 17 September batch, so the two audiences Rishi named first were
done. Business analysts were not. The site had `mba-data-science-vs-business-analytics-2026`
(a label comparison) and `online-mba-business-data-analytics-india-2026`
(programme intent), but nothing written to the person holding the job. That was
the real gap, and the same held for six other professions.

**What shipped.** Eight career-intent posts, all published 2026-09-28:
business analysts, sales professionals, medical representatives, HR executives,
civil and site engineers, nurses and allied health staff, chartered accountants,
and aspiring product managers.

**Why career-intent and not programme-intent.** Same reasoning as the 17
September batch, which the GSC export supports: `govt-jobs-after-mba-india-2026`
pulls 15,723 impressions at position 6.73 while programme-intent pages sit on
page seven. Every post here is written as a decision document, not a brochure.

**Why these eight and not others.** Each one had to have something true and
non-obvious to say that came out of the data rather than out of a template. The
specialisation index supplied it:

- Only 4 of 171 MBA specialisation labels mention sales, and all four pair it
  with marketing, against 62 universities carrying Marketing. So an area sales
  manager searching for an MBA in sales is going to buy Marketing, and the post
  says so in the first paragraph.
- Exactly 1 label is Product Management (Chandigarh University Online). That
  post argues against its own product, because the honest read is that an MBA is
  a weak instrument for entering product management in India.
- Human Resource Management is carried by 77 universities, the highest count of
  any specialisation we track. When 77 sellers carry one label the label cannot
  differentiate, so the post pushes the decision onto accreditation and the
  elective list.
- Teachers were considered and dropped: no education-management label exists in
  the index, so there was nothing honest to offer.

**Constraints applied, and why each one held.**

1. **Zero rupee figures in all eight.** `scripts/check-blog-fees.mjs` rejects any
   currency figure in a new slug that does not MATCH `getDisplayFee()`, and there
   is no approved source for Indian salary data, so a salary table would be
   fabrication. The gate reports 2433 unverified, unchanged from baseline, which
   is the proof that nothing new was added.
2. **Every accreditation claim cross-checked against Supabase** through
   `scripts/lib/supabase-uni-map.mjs`, because lib/data.ts ids and Supabase slugs
   disagree and a naive join mis-pairs institutions. This changed what the posts
   could say: Chandigarh University's NAAC A+ cycle expired 2026-09-09, so all
   three posts that name it state the cycle has lapsed and route the reader to
   naac.gov.in rather than asserting a grade. BITS Pilani WILP, SGT University,
   SRM University Sikkim and D.Y. Patil Navi Mumbai have no verified record, so
   those rows say so in the table instead of quietly omitting the column.
3. **Every NIRF rank carries its category.** Eleven Management-category ranks
   were verified against the Supabase `accreditations` rows and used; the rest
   say "no NIRF Management placement on record". Two posts make the category
   point explicitly, because JSS Academy (NIRF Pharmacy 4) and DPU-COL (NIRF
   Medical and Dental) are exactly the institutions whose strong clinical ranks
   get read as management endorsements.

**The quick-facts bug found on the way.** `BlogPost` carries a `quickFacts`
field, but `app/blog/[slug]/page.tsx:601` renders `BLOG_QUICK_FACTS[post.slug]`
from `lib/blog-quick-facts.ts` instead. The field on the post object never
reaches the sidebar. Only 9 slugs had entries in that file, so the 12 posts from
17 September and these 8 all carried dead data. Entries for the new eight were
added to `lib/blog-quick-facts.ts` and confirmed rendering. The 12 posts from 17
September are still unwired; that is a separate fix.

**The open disagreement, recorded rather than hidden.** The 17 September plan
gates its own backlog on a GSC read around 15 October, on the reasoning that if
the banking and AI clusters show nothing after four weeks the queries have no
Indian volume and the cluster should be abandoned rather than expanded. Today is
28 September, so that gate has not been reached, and one of these eight
(`online-mba-product-managers-india-2026`) is backlog item 3. Rishi asked for
this batch directly and that is his call to make, but the measurement problem is
real: eight more posts shipped before the read makes the 15 October signal
harder to attribute. Mitigation is that these eight target different professions
from the banking and AI clusters, so they can be read as their own cohort. Pull
GSC for both cohorts separately around 15 to 27 October.

**How it was verified.** Runtime count via tsx, not grep. All eight pages return
200 on the dev server and appear on `/blog`. House-style checks scripted rather
than eyeballed: no em dashes, no banned AI vocabulary, no `Furthermore`/`Moreover`/
`Additionally` openers, no curly quotes, no H1 in body, paragraphs at 4 sentences
or fewer, 8 internal links per post with no duplicate target, no outbound link
outside the four approved sources, no competitor named. Every internal link
target resolved against `BLOG_POSTS`, `UNIVERSITIES` and `GUIDES` before commit.
Full `.husky/pre-commit` suite passed.

**What guards it.** `check-blog-fees` blocks any fee figure in a new slug.
`check-duplicate-slugs` reports 217 posts and 217 distinct slugs. `check-em-dash`
covers the house rule. The accreditation claims have no automated guard on the
blog side, which is why they were cross-checked by hand against Supabase before
writing; `scripts/audit-naac-validity.mjs` is the tool to re-run when a cycle
lapses.

---

## 2026-09-27 · CSP was silently swallowing every Google Ads conversion beacon

**What broke.** The site-wide Content-Security-Policy in `next.config.js` never
listed the Google Ads beacon hosts. Every page load fired the AW-17380291250
tag, the browser refused the request, and the tag reported success to nobody.
Three directives were short:

| directive | what it was dropping |
|---|---|
| `script-src` | `googleads.g.doubleclick.net/pagead/viewthroughconversion/17380291250/` |
| `connect-src` | `www.google.com/ccm/collect`, `www.google.com/rmkt/collect`, `ad.doubleclick.net/ccm/s/collect` |
| `frame-src` | `www.facebook.com`, the Meta pixel iframe |

**Why it shipped to production, not just dev.** `headers()` applies the policy
at the catch-all source `/(.*)`, and the only environment-gated token in it is
`'unsafe-eval'`. Evaluating the config under `NODE_ENV=production` returns the
same script-src, connect-src and frame-src lists it returns in dev. There is no
second policy anywhere: `middleware.ts` sets no CSP, `vercel.json` holds only a
cron entry, and no page emits a meta http-equiv policy. So the live site has
carried this since the v16 deploy, commit 0c3246f on 2026-03-23, which is the
same commit that added the AW tag. The Ads tag has never had a working beacon
path on this domain.

**Why nobody caught it for six months.** A CSP refusal is a browser console
warning. It is not an error the page surfaces, not a failed build, and not
anything the Google Ads UI reports. Ads shows zero conversions, which reads
identically to "the campaign is not converting". The tag also loads fine and
`window.gtag` is a function, so every surface-level check passes.

**NOT VERIFIED: whether the Ads account shows zero.** There is no Google Ads
access from this session, so "conversions recorded nothing" is inference from
the blocked requests, not observation. Confirm in Google Ads under Goals then
Conversions then Conversion actions, and in Tools then Google tag then tag
diagnostics. Two things soften the claim and should be checked, not assumed:

1. There is no `gtag('event','conversion',{send_to:'AW-...'})` anywhere in the
   codebase. The only Ads code is `gtag('config','AW-17380291250')` in
   `app/layout.tsx:206`, so what was blocked is the automatic page_view and
   remarketing collection, not a hand-fired conversion event.
2. The `generate_lead` and `cta_click` events do fire, and they travel to GA4
   over `www.google-analytics.com`, which the policy always allowed. If the Ads
   conversions are GA4 imports rather than Ads-native, they were landing the
   whole time and only remarketing audience building was broken.

**The trap in this fix, and why the console cannot be trusted alone.** The
beacon is a three-hop redirect:

```
googleads.g.doubleclick.net/pagead/viewthroughconversion/17380291250/
  -> 302 www.google.com/pagead/1p-user-list/17380291250/
  -> 302 www.google.co.in/pagead/1p-user-list/...&ipr=y
```

CSP re-checks every redirect target, but reports the ORIGINAL url in the
violation so the policy cannot be used to probe redirect chains. The console
therefore only ever names `googleads.g.doubleclick.net`. Allow-listing just that
host looks like a complete fix and leaves the beacon blocked at hop two.
Allow-listing hops one and two still leaves it blocked at hop three, which is
the country domain every Indian visitor lands on. Both dead ends were hit in
this session before the chain was walked with curl and confirmed with a
`securitypolicyviolation` probe inside the page.

**What was added**, specific origins only, no wildcard and no `unsafe-`
widening:

- `script-src`: `googleads.g.doubleclick.net`, `www.google.com`, `www.google.co.in`
- `connect-src`: `googleads.g.doubleclick.net`, `ad.doubleclick.net`, `www.google.com`
- `frame-src`: `www.facebook.com`

**KNOWN GAP, left open deliberately.** A visitor outside India bounces to their
own Google ccTLD at hop three, `google.ae`, `google.com.sg` and so on, and is
still blocked. Keeping the policy tight was the instruction, so the ccTLD list
was not widened. If overseas traffic is worth measuring, add those specific
ccTLDs. A wildcard like `https://*.google.com` would not match ccTLDs anyway.

**How it was verified.** A `securitypolicyviolation` probe on a clean tab
against the dev server, on `/` and `/review/ignou-online`, with deliberate
controls so the probe is known to discriminate rather than just report silence:

| probe | before | after |
|---|---|---|
| beacon pixel, googleads.g.doubleclick.net | violation, script-src-elem | loaded, no violation |
| /ccm/collect, /rmkt/collect, ad.doubleclick.net | blocked | allowed |
| www.facebook.com iframe | blocked | framed |
| control: cdn.jsdelivr.net script | violation | violation, still blocked |
| control: not-in-policy.example.com fetch | violation | violation, still blocked |
| control: vimeo.com iframe | violation | violation, still blocked |

Clean-tab console on both URLs reports no CSP violations. The production policy
was checked by evaluating `headers()` under `NODE_ENV=production`, not inferred
from the dev header.

**What guards it.** A comment block now sits directly above the CSP in
`next.config.js` naming each ad-tech origin, the redirect chain, and the fact
that the policy ships to production. The thing being documented is the silence:
someone tidying the origin list later will not see anything break.

---

## 2026-09-24 · Shoolini highlights: rankings, USPs and inclusions across all 46 URLs

**What was asked.** Put Shoolini's QS and THE rankings, its four USPs, five free
inclusions and the new MBA immersion onto the Shoolini pages, programmes and
specialisations alike.

**Why this went in lib/data.ts and not the page-content JSONs.** Shoolini has 46
live URLs across 7 programmes, but only 17 page-content JSONs, all of them MBA.
A JSON-based rollout would have reached the MBA pages and silently skipped BBA,
BCA, B.Com, MCA and MSc. The data now sits on the university record as
`highlights`, and one new component renders it on the university page, every
programme hub and every specialisation page, in both the rich and the generic
`UniSpecBody` branches.

**What was cross-checked against Supabase** (per the NAAC/NIRF source-of-truth
rule), joined through `scripts/lib/supabase-uni-map.mjs`, since the lib/data.ts
id `shoolini-university-online` maps to the Supabase slug
`shoolini-university-of-biotechnology-and-management-sciences-online`:

| claim | Supabase | verdict |
|---|---|---|
| NAAC A+ | Cycle 2, CGPA 3.3, valid till 2031-11-21 | current, not lapsed |
| NIRF #69 | category University, 69 of 200 | confirmed |
| QS #452 / No. 1 private | absent, no rankings table | unverifiable here |
| THE #3 India / 401-500 | absent | unverifiable here |

So QS and THE render in their own row that names the ranker and the edition,
and never as an Edify verdict. NAAC and NIRF are deliberately NOT repeated in
the block: they already render in `ApprovalBadges`, and putting a QS placement
beside them would imply the two carry the same evidential weight. Shoolini also
holds NIRF Pharmacy #44, which the site does not currently use anywhere.

**`qsRank` was deliberately left unset.** That field means QS ASIA rank
everywhere else in the codebase (Amity 45, LPU 51, Jain 62) and
`UniversityCard.tsx:117` prints it with no guard. Setting it to 452 would have
rendered "QS #452" beside those as though it were the same metric. The world
rank lives in `highlights.rankings`, where it is labelled.

**Two defects found by verifying rather than assuming.**

1. *MBA fees leaked onto BBA pages.* Pay-After-Placement carries MBA rupee
   figures, Rs 31,600 and Rs 1.3L. It was first written into the university-wide
   `usps`, which renders on the BBA hub where the fee is Rs 96,000. Moved into
   `byProgram.mba`, so it appears on MBA surfaces only. The same key scopes the
   immersion line.
2. *"Online Online MBA".* The three callers disagree on whether `cleanName`
   already carries "Online": the programme and spec bodies strip it, the
   university page passes `u.name` verbatim. `UniHighlights` now normalises it,
   so no caller can reintroduce the double.

**On "India's ONLY".** Rishi was shown that "only" is a falsifiable exclusivity
claim asserted in Edify's voice, and chose to keep it. It already matches the
`tagline` live sitewide, so the two sources now agree rather than contradict.

**Verified.** Dev server across all five page shapes: university page, MBA hub,
MBA spec (rich branch), BBA hub and BBA spec (generic branch). Immersion and
Pay-After-Placement appear on MBA only. Amity renders no block at all, which is
the correct null for the other 142 universities. Grids are 2 column at 1280px
and 1 column at 375px with no overflow at either width. `tsc --noEmit` clean.

**Pre-existing, not introduced here.** Spec pages log a React duplicate-key
warning from `renderParagraphsWithBold` in `UniSpecBody.tsx:74`. It reproduces
on Amity, which has no highlights block, so it is unrelated to this change.

**Still open for Rishi.** Whether the immersion cost sits inside the fee, and
whether Pay-After-Placement extends beyond the MBA. Both are stated as unknown
on the page rather than guessed.

---

## 2026-09-24 · Red Flags removed from the Shoolini MBA hub, and the opt-out that made it possible

**What was asked.** Remove the Red Flags section from
`/universities/shoolini-university-online/mba`. That page only.

**Why it needed a code change and not just a content edit.** The section has two
renderers in `components/UniProgramBody.tsx`. When the page-content JSON carries
`sections.redFlags.flags`, `GeneratedRedFlagsBlock` renders those. When it does
not, the generic per-programme `RedFlagsBlock` renders four hardcoded MBA
warnings instead. So emptying the JSON array does not delete the section, it
swaps the written flags for boilerplate ones. Deleting the key does the same.

Nor could the empty array itself be the signal to hide the section: **73 of the
431 page-content JSONs have `redFlags` present with an empty `flags` array**, and
every one of them is relying on that fallback today. Reading empty as "hide"
would have silently stripped the section from 73 other pages.

**The fix.** `sections.redFlags.hidden?: boolean` in
`lib/data/page-content-schema.ts`, checked first in the render:

```
{s?.redFlags?.hidden ? null : s?.redFlags?.flags?.length ? ... : ...}
```

Set on `shoolini-university-online-mba.json` and nowhere else (1 of 431). The
two existing behaviours are untouched: written flags still render, empty still
falls back.

**The four flags that came off the page** (recoverable from git history): the
mandatory Semester 2 direct-selling module, NIRF #69 sitting outside the top 50,
six-week certificate dispatch, and workshops-only career support.

**What remains.** The `honestVerdict` section on the same page still carries its
"Look elsewhere if" list, which repeats the NIRF #69 and direct-selling points in
editorial form. That was deliberate: the request was for the Red Flags block, and
the verdict is the page's balanced-judgement section, not a warning box. Say so
if the intent was to drop the negatives entirely.

**Verified.** Dev server, three pages: Shoolini now has zero occurrences of "Red
Flag" in the rendered DOM; Amity (JSON flags) still renders its four; Ajeenkya
D.Y. Patil (empty array) still renders the generic block. `tsc --noEmit` clean.
Console errors on all three are the pre-existing Google Ads CSP blocks.

---

## 2026-09-17 · The verify pages were showing "valid till 2026" for cycles that had already ended

**The defect.** Both NAAC renderers on the verify pages built their secondary
line as `valid till ${new Date(valid_till).getFullYear()}`. For Chandigarh
University, whose cycle ended **2026-09-09**, that printed "valid till 2026".
Literally true, and it reads as reassurance. Same for Dayalbagh Educational
Institute, cycle ended 2026-08-09.

This matters more here than anywhere else on the site. The verify pages exist to
answer "is this university legitimate", they rank at position 4 to 6, and they
convert at 1.76%, second only to coupons. Presenting a lapsed accreditation
cycle as current is the one thing that page must not do.

**The fix.** `lib/verify/naac-validity.ts` exposes `naacCycle(validTill, cycle)`
returning a description plus `expired` and `expiringSoon` flags. Three states:

| state | secondary line | status |
|---|---|---|
| current | `Cycle 3 · valid till 2029` | `CGPA 3.56` |
| expiring within 6 months | `Cycle 1 · valid till Feb 2027, due for reassessment` | `CGPA 3.28` |
| lapsed | `Cycle 1 · cycle ended Sep 2026, reassessment due` | `CGPA 3.28, lapsed` |

A lapsed row also drops to the neutral text colour instead of the gold accent,
so it does not read as an active endorsement. Both call sites use it:
`components/verify/ApprovalsCard.tsx` and the `ApprovalsCardInline` copy inside
`app/verify/[slug]/page.tsx`.

**An expired cycle does not mean the grade is gone.** Reassessment is frequently
pending and institutions usually keep the grade in practice. What we cannot do
is assert it as current. That is the same treatment IGNOU's A++ already gets in
the blog copy, and it is the honest position for a page whose entire value is
that its claims are checkable.

**Verified against all three states on a running server**: Chandigarh renders
"CGPA 3.28, lapsed" with "cycle ended Sep 2026, reassessment due", Dayalbagh the
same for Aug 2026, MUJ shows the expiring-soon wording for Feb 2027, and
Symbiosis is untouched at "Cycle 3 · valid till 2029". `tsc` clean.

**Still open.** The grade also renders on university hubs, programme hubs, the
compare tool and the fees table, roughly 25 files, none of which know about
`valid_till` because `lib/data.ts` does not carry it. Only the verify pages read
the Supabase row directly, which is why they could be fixed first and alone.
Extending this needs a `naacValidTill` field on the lib/data.ts records, which is
a data migration and a separate decision. Run
`npx tsx scripts/audit-naac-validity.mjs` for the current list.

---

## 2026-09-17 · lib/data.ts ids and Supabase slugs do not agree, and the mismatch was producing false findings

**How it was found.** Chandigarh's NAAC cycle turned out to have lapsed, so I
swept every university for the same problem. The first sweep returned five grade
mismatches and claimed MUJ, DSU and Amrita had no accreditation records. **All of
that was wrong.** The join was matching on slug, and the two sources do not use
the same slugs.

| lib/data.ts id | Supabase slug |
|---|---|
| `upes-online` | `university-of-petroleum-and-energy-studies-online` |
| `manipal-university-jaipur-online` | `manipal-university-online` (Rajasthan) |
| `dayananda-sagar-university-online` | `dayanand-sagar-university-online` (one letter) |
| `symbiosis-university-online` | `symbiosis-international-online` |
| `nmims-online` | `narsee-monjee-institute-of-management-studies-nmims-online` |

A naive join drops these silently. A fuzzy join is worse: it paired
`dr-br-ambedkar-open-university-online` (Telangana) with
**Dr. Babasaheb Ambedkar Open University** (Gujarat), which is a different
institution, and paired UPES with whatever shared a common word.

**Corrections to earlier entries in this log.** The 2026-09-17 spec-page entry
says MUJ, Dayananda Sagar and BITS Pilani are absent from Supabase. Only **BITS
Pilani** is. MUJ carries NAAC A+ (3.28, valid to 2027-02-14), NIRF Management 81
and University 58, all of which agree with lib/data.ts. DSU carries NAAC A+ (3.31).
Separately, [[project_supabase_accreditation_gap]] recorded Amrita as having no
accreditation rows; it has a full set, including NAAC A++ (3.7, valid to
2028-08-17) and NIRF Management 26. That also resolves the flagged Amrita
conflict between "NIRF #8" and "#26 Management": **both are correct**, they are
the University and Management categories.

**What shipped.** `scripts/lib/supabase-uni-map.mjs` holds a hand-verified
id-to-slug map (41 overrides), a set of 7 universities confirmed genuinely absent
from Supabase, and 3 that are present but carry no NAAC row. `resolveSupabaseSlug()`
returns null rather than guessing. Any future Supabase cross-check must go
through it, because [[feedback_supabase_truth]] makes those cross-checks
mandatory and a wrong join produces a confident wrong answer.

`scripts/audit-naac-validity.mjs` joins through that map and reports grades whose
cycle has lapsed, grades expiring within six months, and disagreements between
lib/data.ts and Supabase.

**What it found, now that the join is trustworthy.**

- **0 grade disagreements.** The five from the first run were all matcher
  artefacts. lib/data.ts agrees with Supabase everywhere both hold a value.
- **2 lapsed cycles the site still presents as current**: Chandigarh University
  A+ (expired 2026-09-09) and Dayalbagh Educational Institute A+ (2026-08-09).
- **4 expiring within six months**: MUJ (2027-02-14), Shiv Nadar (2026-11-26),
  Devi Ahilya Vishwavidyalaya (2026-11-26), Banasthali Vidyapith (2027-03-11).
- **20 universities** either absent from Supabase or holding no NAAC row, which
  is the backfill list. IGNOU, SPPU and Bharathidasan are present with no NAAC
  row, so their grades on site are unverifiable against source of truth.

**Deliberately not done.** The NAAC grade renders at **63 sites** across the
component tree with no shared formatter, so there is no chokepoint to add an
"as at" caveat to. Wiring that is its own piece of work and a display decision,
not something to half-apply. The Chandigarh spec pages already date the claim
from the earlier pass. Dayalbagh and Chandigarh's other surfaces still assert it.

**An expired cycle does not mean the grade is gone.** Reassessment is often
pending. It means we cannot assert it as current, which is the same treatment
IGNOU's A++ already gets.

---

## 2026-09-17 · Finishing the sweep: 126 rendered employer lists and 1,022 testimonials removed sitewide

**Why this followed the 35-file repair.** Fixing the unparseable spec files
surfaced fabricated placement data in them. The same generator produced the rest
of the corpus, so the same defects were sitting in files that had never been
broken and therefore never looked at. This entry covers the other 396.

**What was live and is now gone.**

| defect | files | state |
|---|---:|---|
| `**Top hiring organisations:**` naming real companies | **126** | rendered on-page via `whoHires.body` |
| "X graduates from Y **are hired across** these industries" | **143** | rendered, asserts placement we have no data for |
| named "verified" testimonials in `sections.reviews` | **313** (1,022 items) | never rendered, dormant |

The employer rosters are the serious one because they were published. They name
real organisations as recruiting from a specific online MBA specialisation, with
nothing sourcing the claim, on a site whose entire positioning is that it
publishes only verifiable UGC, NAAC and NIRF data. Concentrated in eleven
universities: JAIN 19, Amity 18, Shoolini 16, MUJ 13, LPU 12, UPES 11, Amrita 10,
Chitkara 8, DSU 7, NMIMS 6, SMU 6.

The opening sentence was the same defect in milder form. "Graduates from X are
hired across these industries and roles" is a placement claim. It now reads
"This <spec> MBA syllabus maps to the following industries and roles", which is
a statement about the curriculum and is true. The 161 files that already said
"target these industries and roles" were left alone, because that framing was
already honest.

Every `whoHires` section now closes with a note telling the reader to ask the
university for its placement report covering their own programme and mode, and
saying plainly that we do not publish employer lists we cannot source. 304 files
carry it.

**Kept the role families.** Industries, entry, mid and senior role names are
generic and defensible. They describe what the syllabus prepares you for. Only
the named-organisation roster was removed.

**Deliberately left alone, for Rishi to decide.**

- `sections.topHirers` (44 files) and `sections.placements` (44 files) on the
  programme-hub `{uni}-mba.json` files. **Neither is rendered**: UniProgramBody
  reads only `tldr`, `faqs`, `redFlags`, `ugcDeb` and `abcId`. They are hedged
  in a way the spec-page rosters were not, mostly "alumni network spans" rather
  than "hired from this programme", and 30 of the 44 cite a source or a
  verification directive. Removing 44 dormant hedged blocks unasked is over-reach.
- The salary ranges inside `placements` carry a **bulk-generation fingerprint**
  worth recording: the sentence "Reported average salary range for MBA graduates
  is Rs.XL to Rs.YL per annum based on publicly available placement data" appears
  verbatim across Amity, DY Patil, NMIMS, Noida International, Symbiosis and UPES
  with only the numbers changed. Identical sentence, different numbers, is the
  same tell as identical feeMin/feeMax across two universities. The IGNOU and MUJ
  entries are better: they name NIRF filings and a dated placement source.

**Verified.** All 431 files parse, the new pre-commit gate passes, `tsc` clean,
sample pages across four swept universities return 200, the softened opener
renders, and a grep for the removed employer names on a live page returns zero.

---

## 2026-09-17 · A parse error hid three years of fabricated placement data on 35 spec pages

**How it was found.** While checking which universities carry AI and banking MBA
specialisations for a blog batch, a script that read every file in
`lib/data/page-content/` threw. **35 of 431 files are invalid JSON**: all 26
`chandigarh-university-online-mba-*` and 9 `symbiosis-university-online-mba-*`,
each with a literal CR/LF pair sitting unescaped inside one string value.

**Why nobody noticed.** `getSpecPageContent()` wraps the parse in a bare
`try { ... } catch { return null }`. A null return is indistinguishable from
"no content file exists", so `UniSpecBody.tsx` rendered the **generic thin
fallback** on all 35 while the files sat on disk looking complete. Every audit
that counted content coverage with `existsSync` has been overcounting by 35.
**File exists is not page is rich.** Repaired with a state machine that escapes
only control characters inside string values, so the content is otherwise
byte-identical.

**What the recovered content turned out to contain was worse than the bug.**

**Fabricated employer lists, rendered on-page.** 33 of the 35 carried a
`**Top hiring organisations:**` roster under `whoHires.body`, which *is*
rendered. Across the 35 they name roughly 300 real organisations as hiring from
specific online MBA specialisations: Netflix India, Google India, Disney+
Hotstar, NITI Aayog, UNICEF India, the World Food Programme, Oxfam India and the
American Red Cross India, the last four attached to a Chandigarh online MBA in
Disaster Management. Nothing sources any of it. Removed, replaced with a note
telling the reader to ask the university for the placement report covering their
programme and mode, and saying plainly that we do not publish employer lists we
cannot source. **This pattern is sitewide: 141 of 431 files carry one.**

**Fabricated testimonials, not rendered.** Each file carried three named reviews
with ratings, cities, years and outcome stories, introduced as "verified... from
post-completion surveys". Sitewide that is **1,127 review items, 750 distinct
invented names, 200 intros claiming verification**. The renderer never reads
`sections.reviews`, so none of it was ever published, and the schema equivalent
was already pulled on 2026-08-07 for exactly this reason. Removed from the 35
anyway, because a dormant field like this is a trap for whoever wires the section
up later.

**Wrong NIRF category, in both directions.** The `tldr` and `hero` led with the
University-category rank on MBA pages. For Chandigarh that meant quoting #19
where Management is #32, which flatters. For Symbiosis it meant quoting #24 where
Management is **#11**, which understates by a wide margin. Both now lead with
Management. The comparison sections were worse: **31 wrong claims about *other*
universities**, including Amity and MUJ both inflated to NAAC A++ when data.ts
says A+, JAIN and LPU deflated to A+ when both are A++, and Amity, MUJ, UPES and
LPU each compared on their University rank against a Management rank, which makes
the comparison meaningless.

**A fix that made things worse, then fixed again.** The first accreditation pass
spliced Chandigarh's lapsed-NAAC caveat inline at every mention, 105 times across
26 files, producing sentences like "at the NAAC A+ (accreditation cycle valid
to September 2026, reconfirm...) level". Collapsed to one note per page. The
comparator-grade fix also wrongly upgraded Chandigarh's *own* grade to A++ inside
two comparison blocks, since it rewrote every NAAC mention in a block rather than
only the comparator's. Caught by enumerating all 35 A++ occurrences with context
rather than trusting the heuristic that found only one of the two.

**Then the copy itself.** 37,500 words of rendered prose that opened by describing
the institution, dumped bold-label bullet lists, and never said who a programme
was wrong for. Rewrote `tldr`, `about` and `skills` on all 35 so each opens with
the reader's situation, names what the syllabus actually contains, and states a
limitation: business analytics trades depth for breadth, an MBA in IT moves you
away from building, product roles still hire on evidence of shipping, aviation
and media hire on sector experience so the degree helps insiders more than
entrants. Subject names, fee figures and accreditation values are carried over,
not restated.

**Verified.** All 431 files parse. `tsc --noEmit` clean. No em dash, no filler
words, no banned sentence starters in the new copy. Cross-check of
university-to-university accreditation claims down from 31 wrong to 0. Sample
pages across both universities return 200 and render the rich template with the
corrected ranks and the new copy. Note for anyone verifying content edits
locally: `getSpecPageContent()` caches per process, so the dev server must be
restarted, not just reloaded.

**What is still open.** The employer-list pattern in the other 106 files, the
review items in the other 313, and the same NIRF-category error wherever else it
appears. Those were left alone because the brief was these 35, not because they
are fine.

---

## 2026-09-17 · Twelve posts for three audiences the site has no footprint in: bankers, IT professionals, AI seekers

**Why these three clusters.** Rishi asked for content aimed at people who need an
MBA for a promotion in banking or tech, and at people shopping for AI programmes.
The 28-day GSC export (18 Aug to 14 Sep, 4,446 clicks / 987,942 impressions) says
the site has essentially **no footprint in any of them**:

| cluster | GSC evidence, 28 days | position |
|---|---|---:|
| AI / analytics programmes | `mba in business analytics` 135 impr, `...online` 11 impr | **72.3** |
| Finance / banking programmes | 5 generic `mba finance` variants, ~716 impr combined, 0 clicks | **68 to 77** |
| Working professionals | `bits pilani mba for working professionals` 278 impr, 0 clicks | 9.6 |
| Bank promotion, AI MBA, IT MBA | **no queries at all** | n/a |

Position 68 to 77 is page seven. This is not a rescue of existing impressions, it
is a bet on demand the site has never competed for, and it should be judged that
way when the next export is pulled.

**What justified the bet.** Career-intent content is the format that already works
here. `govt-jobs-after-mba-india-2026` is the site's second-biggest page after the
CGPA calculator (190 clicks, 15,723 impressions, position 6.73) and
`mca-vs-btech-which-is-better-2026` pulls 4,950 impressions at 6.8. Programme-intent
pages sit on page seven; career-intent and comparison pages sit on page one. All
twelve posts are written as career or decision content, not as programme brochures.

**The constraint that shaped every post: no rupee figures.** `scripts/check-blog-fees.mjs`
applies a strict rule to any slug not in `data/blog-fee-baseline.json`: every rupee,
Rs or INR figure must resolve to MATCH against `getDisplayFee()` or sit in the
allowlist, and NON_FEE no longer clears it. There is also no approved source for
Indian banking or tech salary data (CLAUDE.md permits official university portals,
deb.ugc.ac.in, naac.gov.in, nirfindia.org, ugc.gov.in and nothing else), so quoting
salaries would have meant fabricating them. **Both constraints point the same way**,
so these posts carry zero currency figures and route every money question to the
official portal. The gate confirms it: 2,433 unverified figures before and after.

**Accreditation claims were cross-checked against Supabase, and three universities
could not be.** Per the source-of-truth rule, every NAAC and NIRF claim in these posts
was verified against the `accreditations` table. Verified: JAIN A++ / NIRF Mgt 73, LPU
A++ / 44, Symbiosis A++ / 11, NMIMS A++ / 24, Amity A+ / 49, Chitkara A+ / 78, UPES
A / 36, BIT Mesra A / 97, SMU A+. **Not in Supabase at all: Manipal University Jaipur,
Dayananda Sagar, BITS Pilani.** Those three are named in the posts for their
specialisations only, with no accreditation claim attached. Two further findings worth
carrying: Chandigarh University's NAAC A+ row carries `valid_till 2026-09-09`, which
has now passed, so the posts say its validity needs a direct check rather than
asserting the grade; and NIRF ranks are always written with their category, since
Management is the relevant one for an MBA page.

**The posts.** Banking: `online-mba-bank-employees-promotion-2026`,
`online-mba-bfsi-india-2026`, `mba-vs-jaiib-caiib-bank-officers-2026`,
`online-mba-banking-insurance-vs-finance-vs-bfsi-2026`. Tech:
`online-mba-it-professionals-india-2026`,
`mba-tech-lead-to-engineering-manager-india-2026`,
`online-mba-information-technology-management-india-2026`,
`online-mba-vs-ms-vs-executive-pgp-software-engineers-2026`. AI:
`online-mba-artificial-intelligence-india-2026`,
`mba-ai-vs-mca-ai-vs-mtech-ai-india-2026`,
`mba-data-science-vs-business-analytics-2026`,
`online-mba-ai-eligibility-maths-coding-2026`.

**Verified.** `check-locked-rules.js` PASS (no em dash, no competitor link).
`check-blog-fees.mjs` OK, count unchanged. `tsc --noEmit` clean. A purpose-built
validator checked all twelve for filler words, banned sentence starters, currency
figures, H1-in-body, 5 to 10 unique internal links, dead link targets against
`valid-urls.json` and the runtime slug list, FAQ count and HTML tag balance: 0 errors.
All twelve return 200 on the dev server and appear in `sitemap.xml`. Runtime count
180 to 192 published.

**What to watch.** Pull GSC around 15 October. If the banking and AI clusters are
still unseen after four weeks, the conclusion is that these queries have no Indian
volume rather than that the posts are weak, and the cluster should be abandoned
rather than expanded. Do not add more posts to these clusters before that read.

---

## 2026-09-15 · Adichunchanagiri: the one uncovered university, and the placeholder fee that made it look cheap

**How it was found.** Rishi asked for blogs that do not exist yet. A fresh 28-day GSC
export (16 Aug to 12 Sep) was pulled and every non-calculator query with 100+
impressions was checked against the blog inventory. Three candidates I proposed
from the **July** export turned out to be dead or already covered, which is the
finding worth keeping:

| candidate | July impressions | Sept impressions | verdict |
|---|---:|---:|---|
| GLS University | 2,329 | **4** | demand collapsed, do not write |
| Sikkim Manipal | 1,322 | 176 | demand collapsed |
| Kurukshetra | 486 | 0 | gone from the export |
| Dayananda Sagar | 213 | 652 | already covered by `dsu-online-mba-review` |
| XLRI | 765 | 875 | already covered by `xlri-online-mba-review-2026` |
| Uttaranchal | n/a | 1,655 | already covered by `uu-doon-online-mba-review` |
| **Adichunchanagiri** | 269 | **319 @ pos 6.7, 1.88% CTR** | **no blog, written** |

Three of those "gaps" were covered by posts my slug-matching script missed
because the full university name lives only in `seoTitle`. **Grep every field,
not the slug.** The English blog inventory is effectively saturated at 195 posts;
Adichunchanagiri was the only university with live demand and no dedicated post.

**The data was wrong, and wrong in a way that mattered.** `lib/data.ts` carried
`feeMin: 75000, feeMax: 180000` for Adichunchanagiri. That pair is **byte-identical
to Bharath University's**, and both taglines follow the same "X university with
online programs" template, so it was bulk-generated placeholder, not a researched
fee. The official portal (`acuonline.edu.in/program/mba`, Fee Structure tab) states:

```
semester fee            35,000  x 4  = 1,40,000
registration (one time)  2,000
examination      4,000/yr x 2 =  8,000
                              -----------
all in                          1,50,000
```

There is **one fee and no cheaper tier**, so "starts from ₹75,000" was not merely
stale, it described a pricing structure that does not exist. The ₹75,000 floor was
₹65,000 below the real programme fee.

**We were publishing the wrong number, and arguing from it.** `online-mba-karnataka-2026`
claimed "Adichunchanagiri University starts from ₹75,000", listed it in the
"under-₹1L budget tier", and built a comparison on it: *the lower end of that range
competes directly with KSOU on price*. At ₹1,40,000 it does not compete with KSOU
at all. Five false claims in that post were corrected, and the post's unverified-figure
count dropped 25 → 23.

**Also corrected:** `city` was `Bengaluru`; the university is in **B G Nagara,
Nagamangala taluk, Mandya district**. `emiFrom` was 3125 against a portal figure
of ₹6,187.

**Verified independently, not taken from the portal alone:**
- NAAC **A+, CGPA 3.39/4.00, first cycle, 2024** (acu.edu.in/about/accreditations)
- UGC **Section 2(f) November 2022**, 12(B) listed
- UGC-DEB register (`deb.ugc.ac.in`) carries **exactly one** Adichunchanagiri entry,
  **online mode, session 2025-26**, which independently confirms the MBA is the only
  online programme. Listings showing an online BBA/BCA/B.Com for this university are wrong.
- NIRF **78 (2023) and 83 (2024) in Pharmacy**. No Management rank, no University rank.
  Per the NIRF-category rule, the post says so explicitly, because a pharmacy rank is
  being moved onto an MBA elsewhere on the web.

**The "specialisations" are not specialisations.** The portal lists nine
*micro-credential pathways* worth **6 credits of 86**, producing a separate digital
credential rather than a named track on the certificate. Our own data claims seven
named MBA specs and we publish seven spec URLs under this university. That is
**not resolved** and is flagged below.

**Cannibalisation.** Four pages now exist for this university and each owns a
different intent, consistent with the ownership rule settled 2026-09-14:

```
/blog/…-mba-review   "Adichunchanagiri Online MBA Review 2026: Honest Take"     review query
/universities/…/mba  "Adichunchanagiri Online MBA Fees 2026: ₹1.4L"             fee query
/universities/…      "Adichunchanagiri Online 2026: Fees ₹140K"                 brand query
/verify/…            "Is Adichunchanagiri University Fake? No."                 legitimacy query
```

The blog's `targetKeyword` is deliberately `adichunchanagiri university online mba`,
not the fee query, so it does not compete with its own hub. The Karnataka guide keeps
the cluster query. No title pair overlaps.

**Fee gate.** The post tripped `check-blog-fees` with 26 figures. All nine distinct
values were added to `data/blog-fee-allowlist.json` with portal source and
verified_date, including **75000 itself**, annotated as a figure the post cites only
in order to debunk it. Post baselined at **0** unverified figures.

**Verified.** Dev server: the post, the hub, the university page and the Karnataka
guide all return 200. Hub title now reads ₹1.4L. The Karnataka guide shows zero
occurrences of "starts from ₹75,000" and of "₹75K to ₹1.80L". `tsc --noEmit`: 0 errors.
`check-em-dash-baseline` and `check-fee-baseline`: unchanged. Post body: 0 em dashes,
0 H1, 0 filler words, 8 unique internal links, 4 approved external sources.

### Still open

- **Seven spec URLs may be fabricated.** We publish `/mba/data-science`,
  `/mba/international-business`, `/mba/digital-marketing`, `/mba/finance`,
  `/mba/hr-management`, `/mba/marketing` and `/mba/operations` for this university.
  The portal names no such MBA tracks, and the DEB register carries one programme,
  not seven. Deleting URLs needs the `check-gsc-404s` pass first, so this was not
  touched. Same class as the fabricated-spec-URL work in `audits/fabricated-spec-urls-2026-08-17.csv`.
- **The placeholder-fee pattern is wider than one university.** `feeMin: 75000,
  feeMax: 180000` is shared with Bharath University and possibly others. A sweep for
  identical feeMin/feeMax pairs across `lib/data.ts` would size it.

---
## 2026-09-14 · JAIN checked against its portal. Both our pages were wrong, at opposite ends.

**Source.** Rishi asked for the same portal check on JAIN after the BITS
correction. `onlinejain.com/online-mba` prices **every elective individually**,
in four tiers:

| Tier | Fee | Electives |
|---|---|---|
| Floor | **₹1,60,000** | HR Management, Marketing, General Management, Finance |
| Mid | ₹1,75,000 | the dual combinations (Finance+Marketing, HR+Finance, Marketing+HR, the Analytics pairs) |
| Upper | ₹1,96,000 | BI & Analytics, Digital Marketing & e-Commerce, Supply Chain, and every AI track |
| Ceiling | **₹2,98,000** | International Finance (Accredited by ACCA, UK) |

True span: **₹1,60,000 to ₹2,98,000**, across 19 electives.

**Each of our two pages had one end right and one end wrong.**

```
hub   ₹1.6L – ₹1.96L    floor correct, ceiling ₹1L too low (drops the ACCA tier)
blog  ₹1.96L – ₹2.98L   ceiling correct, floor a mid tier presented as the floor
```

Yesterday I recorded this pair as "the blog contradicts the governed hub" and
treated the hub as the trustworthy side because its number comes from
`getDisplayFee`. The portal says neither was right. **Governed provenance makes a
number auditable, not correct.** The ownership split still stands, one page
should carry the fee, but the reason I gave for trusting the hub was not a reason
to trust its value.

**The codebase had flagged it twice and I read past both.** `lib/data.ts` carried
`pd.fees: '₹1.75L–₹1.96L'` against `feeMin: 160000`, and
`lib/mba-seo-overrides.ts` carried a literal
`NEEDS-VERIFICATION: pd.fees ... starts higher than feeMin (₹1.6L)`. That note
had spotted the floor discrepancy. Nobody had looked at the other end, where
`feeMax: 196000` silently dropped the ACCA tier.

**Changed.** `lib/data.ts` feeMax 196000 → 298000 and `programDetails.MBA.fees`
→ `₹1.6L–₹2.98L`; `data/fees-hub-data.json` feeMax and feeStr → `₹1.60L – ₹2.98L`;
the JAIN override title, description and intro, with the intro rewritten to say
the programme has no single fee and to name the ACCA tier as what drives the top
of the range; and the JAIN review post's title, meta and comparison row, which
had claimed a ₹1,96,000 floor **while its own body already said "JAIN's
₹1,60,000 starting tier"**. The post contradicted itself.

`getDisplayFee` still returns `ok: true` at rule 1 on the wider range: the
suppression threshold is 3x and ₹2.98L / ₹1.6L is 1.86x.

### Deliberately not done in this pass

A sweep found **111 distinct post-and-figure JAIN fee claims across roughly 50
posts**, in at least six notations (`Rs 1.60L to 1.96L`, `Rs 1,75,000 to
Rs 1,96,000`, `₹1.96-2.98 lakh`, `₹1,96,000`, `Rs 1.60 to 1.96 L`, `Rs 1.96
lakh`). They are **not uniformly wrong**. Many are spec-level and correct:
"JAIN Finance & Business Analytics (₹1,96,000)" matches the portal exactly.
Others are wrong in ways a find-and-replace would not catch, such as a claim
that JAIN's three HR tracks are all ₹1,96,000 when the portal prices HR
Management at ₹1,60,000 and the two HR duals at ₹1,75,000.

Bulk-editing those on one reading is the exact failure that produced the wrong
BITS number earlier today. Each claim needs checking against the tier table
above. Left for a dedicated pass.

**Verified.** Hub title, H1 and fee block re-read from the running server, all
showing ₹1.6L to ₹2.98L. `/fees` row shows ₹1.60L – ₹2.98L. `getDisplayFee`
confirmed unsuppressed.

---

## 2026-09-14 (corrected) · BITS WILP is ₹3,12,400. My earlier ₹2,98,400 was wrong.

**Source.** Rishi sent the official portal screenshot,
`wilp.bits-pilani.ac.in` → Programme Fee and Eligibility. It states
**Programme Fee INR 3,12,400**, and its own table reconciles exactly:

```
application (one time)     1,500
admission   (one time)    18,500
semester fee              73,100  x 4  = 2,92,400
                                   ------------
Programme Fee                        3,12,400
Sem 1 total   1,500 + 18,500 + 73,100 =   93,100   (stated on the page)
```

**What I got wrong, and how.** Earlier the same day I "corrected" the fee to
₹2,98,400 and recorded that the figure was provable from the post's own table.
It was arithmetically consistent and it was wrong, because **the components it
rested on were stale**: the post said ₹70,100 per semester where the portal says
₹73,100, and ₹16,500 admission where the portal says ₹18,500. Deriving a total
from two unverified inputs produced a confident, internally consistent, wrong
number, which then propagated into five posts and matched `lib/data.ts` only
because `lib/data.ts` carried the same derivation.

`lib/data.ts` even said so: the line above the fee read
`NEEDS-VERIFICATION: confirm BITS Pilani WILP MBA ₹2,98,400 against the official
portal`. I treated agreement between `lib/data.ts` and a derivation as
confirmation, when both were the same unverified claim wearing two hats.

**The lesson is the house rule, restated.** Internal consistency is not
verification. A total that reconciles with its own components says nothing about
whether the components are current. Only the portal settles a fee. This is the
same failure mode as [[feedback_never_derive_fees]], one level up: not a derived
superlative but a derived total.

**The post's original number was closer than mine.** It said "Effective Total
Cost ₹3,15,000", which is ₹2,600 off the real ₹3,12,400. I replaced it with
₹2,98,400, which is ₹14,000 off. The edit made the page less accurate.

**What changed.** `lib/data.ts` feeMin/feeMax 298400 → 312400, `emiFrom` 12433 →
13017, `programDetails.MBA.fees` → ₹3,12,400 with the NEEDS-VERIFICATION comment
replaced by the portal reconciliation. `data/fees-hub-data.json` feeStr → ₹3.12L,
emiStr → ₹13K/mo. In `lib/blog.ts`: per-semester ₹70,100 → ₹73,100 (x5),
admission ₹16,500 → ₹18,500 (x5), tuition ₹2,80,400 → ₹2,92,400 (x4), all-in
₹2,98,400 → ₹3,12,400 (x8), tuition+admission → ₹3,10,900, first-year outflow
₹1,58,200 → ₹1,66,200, and six `2.98L` cross-references across
working-professionals, NMIMS, best-online-mba (x2) and the BITS title and meta.

**Four `₹2.98L` mentions were deliberately left.** They belong to JAIN's
International Finance ACCA tier, which genuinely is ₹2.98L. A blanket replace
would have corrupted three unrelated posts.

**This also settles the inflation question left open earlier.** ₹2,84,000 (2024)
→ ₹2,97,000 (2025) → ₹3,12,400 (2026) is +4.6% then +5.2%. The post's "roughly
4-5% annual fee inflation" gloss is correct and stays. The earlier doubt existed
only because ₹2,98,400 was wrong.

**And it revisits the Jain finding.** The Jain post's ₹1.96L-₹2.98L range, which
I read as contradicting its hub's ₹1.6L-₹1.96L, is the standard-to-ACCA spread.
The blog may be right and the **hub's range may be the incomplete one**, missing
the International Finance ACCA tier. The title fix still stands, two pages should
not publish different ranges, but the direction of that error is now open and
worth checking against the JAIN portal.

### The same fee is written three different ways, and I missed one twice

The first sweep searched `2,97,000` and found two posts. The second searched
`2.97L` and found four more. `check-blog-fees` then failed the commit and
surfaced a **third** form I had still not looked for: **`Rs 2.97 lakh` and
`₹2.97 lakh`, spelled out**, in thirteen more places across
`best-online-mba-colleges-india-2026`, `online-mba-with-placement-india-2026`,
`xlri-online-mba-review-2026` and the BITS post itself.

So one fee figure lives in the content as at least three shapes:

```
₹2,97,000      comma form
₹2.97L         lakh-abbreviated
₹2.97 lakh     lakh spelled out   <- missed twice
```

**Search all three, every time.** A sweep that finds and fixes two of the three
leaves the site contradicting itself while looking finished, which is worse than
not starting: the corrected pages now disagree with the uncorrected ones.

The gate is what caught it. `check-blog-fees` failed with
`best-online-mba-colleges-india-2026: 48 -> 49` and
`xlri-online-mba-review-2026: 19 -> 21`, i.e. my partial fix had *increased* the
unverified count by introducing figures that no longer matched their neighbours.
After the third sweep the count went the other way, **2444 -> 2441**, and the
BITS post dropped from 10 unverified figures to 7 because the corrected ones now
resolve as MATCH against `lib/data.ts`.

**Verified.** Both titles and all six component figures re-read from the running
server. `/fees` row shows ₹3.12L and ₹13K/mo. Final sweep across all three forms:
the only survivors are the two historical `₹2,97,000` lines in the BITS post and
four `₹2.98L` mentions that belong to JAIN's ACCA tier.

---

## 2026-09-14 (later still) · BITS WILP fee corrected to ₹2,98,400 across five posts

**Source.** Rishi confirmed the BITS Pilani WILP fee is 298K, and that BIT Mesra
is a different university. The first settles a figure that had been open since
the morning audit. The second confirms the id correction made earlier that day.

**The number was already provable from the post's own table.** It listed
per-semester tuition ₹70,100, total tuition ₹2,80,400 (4 × ₹70,100), a ₹16,500
admission fee and a ₹1,500 application fee. Those sum to **₹2,98,400**, exactly
what `lib/data.ts` carries and what Rishi confirmed. The post's headline
"₹2,97,000 total" was neither the tuition nor the all-in figure, and its
"Effective Total Cost ₹3,15,000" followed from nothing in the table.

**Two real bugs found while correcting it.** A sentence was truncated
mid-number, "priced at ₹2,97,000 total (₹70,100 per semester plus ₹16,`</p>`",
with the parenthesis never closed. And "First Year Outflow ₹1,57,000" did not
match its own stated components (1,500 + 16,500 + 70,100 + 70,100 = ₹1,58,200).

**The stale fee had spread to four other posts.** `online-mba-for-working-professionals-india`,
`nmims-online-mba-review-2026`, `best-online-mba-colleges-india-2026` (twice),
`upes-online-mba-review-2026` and `xlri-online-mba-review-2026` all quoted the
BITS fee in comparison tables or cross-references. The first audit pass missed
four of them because it searched `2,97,000` and those posts write `Rs 2.97L`.
**Lesson for the next fee correction: search both the comma form and the lakh
form, or the fix looks complete while most of the site still disagrees.**

**What was deliberately left alone.** The two historical lines, "the 2024 fee was
₹2,84,000, the 2025 fee moved to ₹2,97,000", are statements about past years and
stay. They do carry a forward-looking gloss ("roughly 4-5% annual fee
inflation") that the 2026 figure contradicts at +0.5%, but the 2025 number may
sit on a different basis (tuition + admission ≈ ₹2,96,900 rather than all-in), so
the trend claim is **open for Rishi** rather than rewritten on a guess.

**The NIRF conflict resolved itself, and was never a conflict.** The BITS post and
the XLRI post say "#16 Overall 2025"; the UPES post says "#7 University 2025";
`lib/data.ts` holds `nirf: 7`. Those are two different NIRF categories, both
plausibly correct, which is exactly why the house rule requires a category on
every NIRF claim. All three are category-labelled, so all three stay. The
unlabelled "NIRF #16" was removed from the post title, which is now review-led
under the ownership split: "BITS Pilani WILP Online MBA Review 2026: Is It Worth
₹2.98L?" against the hub's "Fees 2026: ₹2.98L".

**BIT Mesra separation re-checked.** No file conflates the two any more. Every
remaining `bits-pilani-online` string is the blog slug
`bits-pilani-online-mba-review-2026`, not a university id. The two rows now read
BIT Mesra (NAAC A, NIRF 92, ₹1.78L) and BITS Pilani WILP (NAAC A+, NIRF 7,
₹2.98L).

**Verified.** Both titles re-read from the running server. Final sweep: zero
`2.97L` and zero non-historical `2,97,000` remain; 10 `2.98L` and 8 `2,98,400`
in place.

---

## 2026-09-14 (later) · The hub and the blog were selling the same MBA at two different prices

**Source.** Rishi asked me to settle blog-versus-hub ownership of "{uni} online
mba fees" for the four universities not blocked on the BITS data question.
Rendering the two titles side by side settled it faster than any ranking
argument could.

### What the pairs actually looked like

```
Galgotias  HUB  Galgotias University Online MBA Fees 2026: ₹80,200, NAAC A+ [Review]
           BLOG Galgotias University Online MBA Fees 2026: ₹80,200, NAAC A+
Jain       HUB  JAIN Online MBA Fees 2026: ₹1.6L-₹1.96L
           BLOG Jain University Online MBA Fees 2026: ₹1.96L to ₹2.98L, NAAC A++
Jamia      HUB  Jamia Hamdard Online MBA Fees 2026: ₹75K-₹1.8L
           BLOG Jamia Hamdard Online MBA Fees 2026: NAAC A+, NIRF Management 87
```

Galgotias was character-identical bar the suffix, and **I had caused that** with
the title edit earlier the same day: removing the "Cheapest NAAC A+" superlative
was right, rewriting it onto the hub's exact construction was not.

Jain is the serious one. The hub caps the MBA at **₹1.96L**; the blog called
₹1.96L the *starting* fee and ran to **₹2.98L**. Two live pages on one domain
answering "what does this MBA cost" with numbers a lakh apart.

### The decision: the hub owns the fee query, the blog owns the review query

Not because the hub ranks better. It does not: Galgotias hub sits at 7.18 on 39
impressions while its blog sits at 8.25 on 2,576. The hub wins on **provenance**.
Its title is built by `clampTitleFeeLed` from `getDisplayFee`, the single
canonical fee source, with a suppression path when the data is inconsistent and
`check-fee-baseline` behind it. Blog fee figures are ungoverned: 2,446 unverified
against the baseline, and three of these four pairs contradicted their own hub.

When two of our pages disagree, the one that cannot be audited should not be the
one carrying the number into the SERP.

**Neither page was redirected.** Hubs have spec children and carry the lead CTA;
blogs hold the editorial. This is a differentiation fix, not a consolidation one,
which is the opposite call to the verify cluster earlier today and for a
different reason: there, two pages answered the *same* question, so one had to
go. Here they answer different questions and were merely titled as if they did
not.

Blog titles moved to review angles, `targetKeyword` moved off the fee query, and
each post now links its hub with the fee query as anchor text. Jain and BITS had
**no link to their own MBA hub at all**; Galgotias already had the pattern and it
was copied verbatim so there is one pattern, not three.

### Two things found on the way

**The BITS "discrepancy" was a year, not an error.** The post says the 2024 fee
was ₹2,84,000 and the 2025 fee ₹2,97,000. So its title's ₹2.97L is the 2025
number wearing a 2026 label, against `lib/data.ts` at ₹2,98,400. That is only
+0.5% where the post itself documents 4-5% annual inflation, so one of the two is
still wrong and **it stays open for Rishi**. The NIRF #16 versus `nirf: 7`
conflict is also still open. No fee was guessed.

**Another derived superlative, in body copy this time.** The Galgotias post
claimed ₹80,200 made it "one of the cheapest NAAC A+ accredited online MBAs in
India". Same defect as the title, same reason it fails: 63 of 125 fee rows are
placeholder ranges, so nothing can be ranked cheapest. Claim removed, verified
fee kept.

**Uttaranchal needed no decision.** It has no review blog. Its hub already owns
the query unopposed and sits at 30.74, which is a weak-page problem, not a
cannibalisation one.

**Verified.** All six titles re-read from the running server. Caught and fixed a
trailing "Review" left behind on the Jain title by a replacement that did not
span the whole original string. Hub links confirmed present on all four posts.

---

## 2026-09-14 · The impression cap on verify and coupons, and the 404 under the biggest fee query

**Source.** Rishi read 269 clicks (Sat 12 Sep, Last 7 days) against 39 (Last 24
hours) and thought traffic had collapsed. It had not. The 24-hour report
backfills for hours; the top 40 queries were all down by the same ~0.19 factor
with positions holding or improving. A penalty hits specific pages and blows out
position, it never scales every unrelated query by one constant. He then asked
what actually caps the verify and coupon clusters. Full working in
`audits/verify-coupon-impression-caps-2026-09-14.html`.

### 1. Coupons cannot grow, and the expansion worklist was arguing from the wrong number

Total coupon-intent demand across the whole site is **33 impressions a week**:
`mba online scholarships` 24 at position 22, `coupon code for manipal university
jaipur` 5 at position 1, `manipal university jaipur coupon code` 4 at position 2.
The 25 pages that exist earn 16 clicks a week and 19 have never been shown.

`audits/coupon-expansion-worklist-2026-09-13.md` proposed seven more pages
because "coupons convert at 3.00% CTR, the best of any page type on the site".
That is a real CTR on a 351-impression base at positions 1 and 2. There is no
ranking headroom left to win, and no pages to build that would find demand that
is not there. Marked **SHELVED** at the top of the file rather than deleted: every
NAAC, NIRF and fee value in it was verified on 13 Sep and stays reusable.

**Why this is the trap worth naming.** CTR is a ratio. Reading it as evidence of
opportunity, without checking the impression base underneath it, is what produced
a 25-page cluster for a 33-impression market.

### 2. `/fees` linked to a 404 on the university behind the site's biggest fee query

`data/fees-hub-data.json` carried BIT Mesra's numbers (`naac: A`, `nirf: 92`,
`₹1.78L`) under the id `bits-pilani-online`. Two different universities.
`FeesTableClient` renders `/universities/{id}` in four places per row, so every
render shipped four dead links: that id is in neither `lib/data.ts` nor
`valid-urls.json`.

The 13 Sep worklist had spotted this and concluded "fixing it properly means
adding the university with verified data, not renaming a row". That was wrong.
BIT Mesra was already in `lib/data.ts` as `bit-mesra-online` with six live URLs
including `/universities/bit-mesra-online/mba`. It was a wrong id and nothing
more. Corrected, and the link now lands on a real page that carries the fee.

This sat on the page that ranks for fee queries while `bits pilani mba fees`
drew 668 impressions a week at position 9.64 for zero clicks.

**Guard.** `scripts/check-fees-hub-links.mts`, wired into pre-commit, fails any
fees-hub row whose id does not resolve to a university page. A row we hold fees
for but publish no page for must declare `"noPage": true` and renders unlinked;
the check also fails a stale `noPage` on a row that does have a page. No row
carries the flag today.

### 3. Two blog titles were not on the query they rank for

Galgotias read "Cheapest NAAC A+ at Rs 80K". That is a derived fee superlative of
exactly the kind `e8f879a` stripped from the coupon pages, and it is
unsupportable while 63 of 125 fee rows are placeholder ranges. Replaced with the
verified `₹80,200` and the query wording. Jamia Hamdard targeted `jamia hamdard
mba fees` with a title containing neither a fee nor a number.

**Left alone deliberately.** The BITS Pilani post says `₹2.97L` where
`lib/data.ts` says `298400`, and `NIRF #16` where `lib/data.ts` says `7` with no
category. Both need Supabase, which is the source of truth for accreditation
claims. Raised with Rishi rather than guessed at.

### 4. `/verify/[slug]` came off `force-dynamic`

All 123 sitemap'd verify pages hit Supabase live on every request, Googlebot's
included. A transient database failure served the crawler `notFound()` from the
page body or the title "University Not Found" from `generateMetadata`. 60 of the
123 had never earned a single impression.

Now `generateStaticParams` over the same `lib/data/verify-slugs.json` the sitemap
reads, with `revalidate = 3600`. The hour is deliberately short: accreditation
data moves on the scale of months, so the window exists only so a build that
caught Supabase mid-blip heals itself within the hour instead of serving a baked
404 until the next deploy. Unknown slugs still render on demand and 404 when
Supabase does not know them, which is what `force-dynamic` did.

### 5. The `is-X-fake-or-legit` blog cluster folded into `/verify/`

Both page types answered "is this university fake". Google shows about one result
per domain per query, so the blog post took the slot and the verify page was
filtered out. Search Console, 6-12 Sep: blog cluster 3,261 impressions at 0.71%
CTR, verify cluster 2,233 at 1.84%, and **verify ranked better in 8 of the 9
head-to-heads**. We were spending the impressions on the page that converts a
third as well.

13 of the 14 posts now 308 to their verify page and are marked
`status: 'redirected'` in `lib/blog.ts`, which drops them from
`getPublishedPosts()`, the sitemap and every listing. **IGNOU is not redirected**:
`/blog/is-ignou-fake-or-legit-2026` has 269 impressions and there is no verify
page to send them to. Add the redirect when the page exists.

Verify titles now carry the phrasing that has the volume. `mangalayatan
university fake` alone drew 371 impressions in a week; every "ugc approved"
phrasing on the whole site drew 45. The old title matched the 45. Titles answer
in place ("Is X Fake? No. UGC-DEB Approved 2026") because that is what the
Manipal Jaipur post did, and it out-drew every other page in the cluster.

**Two destinations were picked by hand against the fuzzy match, and both matters.**
The DY Patil post is about Dr. D.Y. Patil Vidyapeeth **Pune** (DPU-COL), not the
Navi Mumbai entity the token overlap preferred. `/verify/manipal-university-online`
is the Rajasthan entity founded 2011, i.e. Manipal University **Jaipur**; MAHE is
a separate university with its own page. A wrong destination here would have sent
a ranking page to the wrong institution.

**To undo.** Delete the block in `next.config.js` and set those 13 back to
`'published'`. Nothing else holds state.

### 6. A truncation bug the new titles exposed

`shortenInstitutionName` clipped "Manipal Academy of Higher Education" to
"Manipal Academy of Higher". That read as clumsy inside the old title and as an
actual sentence inside "Is Manipal Academy of Higher Fake?".
`TRAILING_STOPWORDS` now drops a dangling `higher`, `advanced` or `applied`.
Those three only ever appear mid-name in an Indian institution.

**Verified.** 308s confirmed with curl on four posts including the IGNOU
non-redirect (200). Sitemap re-read: only the IGNOU post remains of the 14.
Titles checked on the long-name cases (MAHE, VISTAS, Bharath Institute, NMIMS,
Shoolini). `/fees` re-read: both BIT Mesra renders now point at
`/universities/bit-mesra-online`, which loads. Full pre-commit suite green,
redirect sources 653 to 666.

---

## 2026-09-14 · SRM Sikkim had four missing specialisations and a fee that was 55% too high

**Source.** Rishi asked for BVDU and SRM Sikkim to be added to the hospital
management page. Checking the two official portals before writing produced one
confirmation, one refusal, and one fee correction nobody had asked for.

### 1. SRM Sikkim: `lib/data.ts` listed three specialisations, the portal lists seven

`onlinesrm.in/mba/` lists seven: Finance and Fintech, Marketing and Digital
Technologies, HR and Emerging Technologies, Operations and Supply Chain
Management, Business Analytics and Artificial Intelligence, **Hospital and
Health Care Management**, and **Hospitality and Tourism Management**. We carried
only Finance, Marketing and Human Resource Management.

That is why SRM Sikkim was absent from `/programs/mba/healthcare-management`
(and from `/programs/mba/hospital-management`, which redirects into it). The hub
derives its university list from `mbaSpecs` in `lib/data-slim.ts`, so a missing
specialisation is a missing university, not a missing link.

The four missing names were added. The three existing names were **left alone
deliberately**: their slugs (`finance`, `marketing`, `hr-management`) are live,
indexed URLs, and renaming a spec string is how a URL moves. The portal's fuller
titles are recorded in a comment above the array instead.

Four new URLs, verified through the full regeneration chain
(`prebuild` then `normalize-valid-urls.mts`, per `project_valid_urls_chain`):

    /universities/srm-university-sikkim-online/mba/hospital-and-health-care-management
    /universities/srm-university-sikkim-online/mba/hospitality-and-tourism-management
    /universities/srm-university-sikkim-online/mba/operations-and-supply-chain-management
    /universities/srm-university-sikkim-online/mba/business-analytics-and-artificial-intelligence

Set diff against HEAD: 6 added (those four plus two `/programs/mba/` spec hubs,
which `app/sitemap.ts` excludes anyway), 0 removed.

### 2. BVDU does not offer this specialisation online, so it is not listed

`bharatividyapeethonline.com/courses/mba/` lists fourteen specialisations and
none of them is Hospital or Healthcare Management. BVDU *does* award an MBA in
Health Care and Hospital Management, but through its Centre for Health
Management Studies and Research, which is a campus programme, not the online
MBA. Putting BVDU on the hospital-management page would have been a fabricated
claim on a site whose whole positioning is that it does not make them.

Rishi's call on being shown this: add BVDU's **Hospitality** track to the
hospitality page instead, which the portal does confirm. Done, with the four
elective papers the portal names (Food Service Operation, Tour Operations
Management, Hospitality Marketing Management, Accommodation Operations
Management) and a link to `/universities/bharati-vidyapeeth-university-online/mba/hospitality`.

### 3. The fee was ₹1,70,000 in our data and ₹1,10,000 on the portal

`onlinesrm.in/mba/` prints ₹27,500 per semester, ₹1,10,000 for the programme,
inclusive of exam fees. BBA and BCA were checked at the same time and are
₹1,17,000 each, which is correct in our data, so `feeMax` becomes the UG fee and
`feeMin` the MBA fee. `emiFrom` follows the dataset's `feeMin / 24` convention
at ₹4,583; the portal advertises ₹4,584 for the MBA.

Changed in `lib/data.ts`, `lib/data-slim.ts` and `data/fees-hub-data.json`.

**This inverted three published claims**, which is the expensive part and the
reason this entry is long:

- `online-mba-hospital-healthcare-management-india-2026`: SMU at ₹1,20,000 was
  described as the cheapest of eight. SRM Sikkim at ₹1,10,000 displaces it, and
  the post is now nine universities. Title, meta, four FAQ answers, the quick
  answer, the fee table, the tier headings and the decision matrix all moved.
- `online-mba-northeast-india-2026`: SRM Sikkim was "the most expensive NE option
  with the narrowest spec menu" at ₹1.70L with 3 specialisations. It is now the
  cheaper of the two branded options with the wider menu. The trade-off
  paragraph says the opposite of what it said this morning. The headline fee
  ceiling moves from ₹1.70L to ₹1.20L (SMU), preserving the original post's
  choice to quote single-figure fees and leave the Assam Don Bosco band out of
  the headline.
- `srm-university-sikkim-online-mba.json` and the DAVV comparison block that
  cites it: fee, EMI, specialisation count, the "only 3 specialisations" red
  flag and the "look elsewhere if specialisation breadth is needed" verdict
  bullet were all built on the old number. The red flag is now the accurate one
  (no International Business, no standalone Data Science track).

**Student reviews were left untouched on purpose.** Two of them complain about
"only 3 specialisations" and one calls ₹1.70L reasonable. They are dated 2023
and 2024 and were true for those intakes. Editing dated testimony to match
today's prospectus is falsifying it.

### Guards

`check-blog-fees` blocked the first attempt at both posts. Three figures went
into `data/blog-fee-allowlist.json` rather than being softened away: ₹1,10,000
and ₹27,500 on the hospital post, ₹1,10,000 on the northeast post. The first is
`getDisplayFee`-correct but sits outside the scanner's 200-character attribution
window in most of its occurrences; the second is a per-semester instalment,
which `lib/data.ts` does not model at all and so can never match. Baseline
dropped 2450 to 2446 and auto-staged.

Full `.husky/pre-commit` suite passes. `tsc --noEmit` clean. All four pages
rendered against the dev server: the hub lists SRM Sikkim, the new spec page
resolves with the corrected fee, both blog tables carry the new rows, and no
`₹1.70L` survives anywhere outside the dated reviews.

### Still open

- MAHE is cited as "NIRF #3" in the hospital post's fee table with no category.
  Pre-existing, and `feedback_nirf_category` says a bare rank is not allowed.
  Not touched here because the verified category rank was not to hand.
- `online-mba-hospital-healthcare-management-india-2026` has a duplicated
  conclusion and sources block, which is what produces the duplicate-key warning
  from `BlogTOC` and two identical entries in the table of contents.
  Pre-existing; fixing it means deleting published copy.
- SRM Sikkim's `programs` array says `['MBA','BBA','BCA']` in `lib/data.ts` and
  `['MBA','MCA','BBA','BCA']` in `lib/data-slim.ts`. The UGC-DEB workbook lists
  MBA, MCA, BBA, BCA, B.Com and M.Com for Shri Ramasamy Memorial University, so
  both are short and they disagree with each other.

---

## 2026-09-14 · Galgotias runs no scholarships, and the boilerplate that said otherwise

**Source.** Rishi confirmed on 2026-09-14 that Galgotias runs no scholarship or
fee-waiver scheme on its online programmes. That closes the contradiction opened
in `audits/coupon-expansion-worklist-2026-09-13.md` §1. The specialisation pages
were right all along.

### 1. The scholarship sentence was boilerplate, and it was wrong

Six programme hubs carried the identical sentence:

> {University} offers need-based and merit-based scholarships for eligible
> students. Defence personnel, government employees, and alumni of group
> institutions may receive fee concessions. Early payment discounts may apply.

The same six that carried the false "we do not apply exclusive coupon codes"
claim fixed yesterday. It is a template that was pasted onto six universities
without checking any of them, and it is now demonstrably wrong for one.

- **Galgotias** now states the confirmed fact: no scholarship scheme, no merit
  slab, no defence concession, no alumni discount.
- **The other five** (Amrita, Chandigarh, MAHE, Shoolini, Sikkim Manipal) no
  longer assert schemes we have not verified. The copy now says policy is set by
  the university, that we do not list unverified schemes, and points at the
  official portal. **Not verified either way. Each still needs a real answer.**

Removing an unverified claim is always safer than keeping it, which is why this
went ahead without waiting. Asserting the opposite would not have been.

**Note on blast radius:** `sections.coupon` from the page-content JSON is not
rendered by any component today, so this text was data rather than live copy.
Worth correcting regardless, since the JSON is the source other surfaces read
from, but it did not mislead a reader on the hub itself.

### 2. What *was* live: every programme hub promised scholarships

`ProgramBlogLinks` renders on every programme hub with blog links, and its third
link read:

> Check available {University} {Programme} scholarships and discounts

pointing at the `/coupons` index. Two problems. We list coupons, not university
scholarships, and on a university that runs none the anchor promised something
that does not exist. It also spent the link on an index page when the university
often has its own coupon page carrying the code, the fee and the form.

Now:

| case | anchor | target |
|---|---|---|
| MBA hub, coupon page exists | "Check the {uni} MBA discount coupon" | that page |
| MBA hub, page exists but no coupon | "{uni} MBA fees, and why no coupon runs on it" | that page |
| everything else | "Compare MBA discount coupons across universities" | `/coupons` |

**18 MBA hubs now link a specific coupon page** instead of the index.

Two deliberate restrictions:

- **MBA hubs only.** Every `/coupons/*` page is an online MBA page, so linking
  one from a BBA or MCA hub under "Check the {uni} MCA discount coupon" would
  point at a coupon for a different programme. That mistake was live for seven
  hubs in the first draft of this change and was caught before commit.
- **The no-coupon branch.** IGNOU publishes `couponCode: 'N/A'`. Its page is
  worth linking, it is reachable from nowhere else since the hub renders no card
  for it, but the anchor must not promise a coupon. It gets its own wording.

### 3. Coupon page updated to the confirmed position

The Galgotias FAQ now answers the scholarship question directly instead of
deferring, and a second FAQ explains why a programme with no merit waiver can
still be the cheaper choice. The comparison names figures rather than
generalising: Amity from Rs 2,07,000 and Chandigarh from Rs 1,65,000, both read
from `lib/data.ts`. An earlier draft said competitors "usually start from a fee
two to three times higher", which is the same derive-a-fee-claim problem the
superlative guard exists to stop, so it was replaced before commit.

**Verified.** `npx tsc --noEmit` clean. Checked on a running dev server: the
Galgotias MBA hub links `/coupons/galgotias-online-mba-discount-coupon-2026`
under "Check the Galgotias MBA discount coupon" and no longer mentions
scholarships; the IGNOU MBA hub links its page under "IGNOU MBA fees, and why no
coupon runs on it"; the Galgotias coupon page carries the no-scholarship answer
across 9 FAQs and still says nothing about who funds the discount.

**Still open.** The five other universities whose scholarship copy was
de-asserted need a real answer each, same shape as the Galgotias question.

---

## 2026-09-14 · Galgotias coupon page, and the derived fee superlatives it exposed

**What.** A 24th coupon page, `/coupons/galgotias-online-mba-discount-coupon-2026`,
plus removal of three derived fee superlatives found while building it and a
guard that blocks new ones.

### The page

Galgotias is the largest cluster on the site at **39,939 impressions**, and it
had no coupon page while a `GALG2026-5K` code sat in the catalogue.

Every published fact is verified twice, against `lib/data.ts` and the Supabase
`accreditations` table:

| field | value | source |
|---|---|---|
| NAAC | A+, score 3.37, cycle 1, valid to 2029-08-16 | Supabase |
| NIRF | **no rank claimed** | Supabase holds only Pharmacy #55 and Law #36 |
| UGC-DEB | approved | Supabase `ugc_deb_status` |
| Fee | Rs 80,200, four semesters over two years | `lib/data.ts`, `fees-hub`, and the programme hub agree |
| Review blog | `/blog/galgotias-online-mba-review` | exists |

**Two claims deliberately not made.**

*No NIRF rank of any kind.* The programme hub content asserts a "NIRF band
101-125 (Management 2025)" that the source of truth does not carry, and that
band is where the phantom `nirfMgt: 101` in `fees-hub-data.json` came from
(removed 2026-09-13). The page states `Not ranked in the NIRF 2025 top 100`,
which is true whether or not the band claim turns out to be real. Pharmacy and
Law ranks are real but irrelevant to an MBA page, so quoting either would
mislead.

*Nothing about Galgotias scholarships, in either direction.* Our own content
still contradicts itself: the programme hub says Galgotias "offers need-based
and merit-based scholarships", the specialisation pages say "Scholarships: None
offered". The page repeats neither and sends scholarship questions to
galgotiasonline.edu.in, which is correct under both possible truths. **Still
open:** one answer from the official portal would settle it and let the page
carry a real discounts table.

Rishi confirmed the discount is EdifyEdu's own and asked that the page not say
so. It does not, and neither does any other coupon page. The template's standing
disclosure already carries the part that matters for accuracy: the coupon is
"not an official discount offer issued, endorsed, sponsored, or administered by"
the university, and university scholarships "are separate from this coupon".
So the page never implies the university is discounting its own fee.

### The superlatives this exposed

Checking what renders turned up three claims our data cannot support. The
standing rule is never to derive a fee superlative, because a large share of fee
rows are placeholder ranges and we track 143 universities rather than a market.

| where | claim | status |
|---|---|---|
| `CouponPageCTA.tsx` heading | "{shortName} has the lowest fee" | removed |
| `CouponPageCTA.tsx` body | "the most affordable online MBA from a NAAC {naac} university" | removed |
| Amity `peerComparisons` | "No coupon but lowest base fee in India" | now "No coupon, lower base fee" |
| IGNOU `couponDiscount` | "No coupon - lowest base fee in India" | now "No coupon on this programme" |

The `CouponPageCTA` pair renders only on the `couponCode === 'N/A'` branch,
which today is IGNOU alone. The Amity row renders on Amity's page, because
`peerComparisons` is one of the few fields still rendered.

The replacement copy states the fee, says why there is no coupon, flags the
figure as indicative and sends the reader to the portal, which the old copy did
not do.

**SMU's superlative was checked and kept.** "the most affordable of the three
Manipal-group online MBA programmes (SMU, MUJ, MAHE)" names its comparison set
and every member is in our data: SMU Rs 1,20,000 < MUJ Rs 1,53,000 < MAHE
Rs 2,92,000. A bounded, checkable comparison is not the thing the rule forbids.

### Guard

`scripts/check-coupon-claims.mts` now also scans every rendered coupon string
for `cheapest|most affordable|lowest (base )?fee|best value` and fails unless
the exact string sits in `CHECKED_SUPERLATIVES`, which carries the date and the
figures someone verified it against. Bounded claims stay possible, unchecked
ones cannot ship.

**Noted while reading the template, not fixed.** `discounts`, `stackExample` and
`emiCompatible` are rendered nowhere since the quick-facts card replaced the
discounts table. That is roughly 23 pages' worth of scholarship detail sitting
in the type and in nobody's view. Worth either restoring a discounts section or
dropping the fields, but not in the same change as a new page.

**Verified.** `npx tsc --noEmit` clean on app and scripts. Checked on a running
dev server: the new page renders with NAAC A+, no NIRF rank, UGC-DEB and the
coupon block; `/coupons` now links 23 distinct landing pages including
Galgotias; the IGNOU page carries no superlative and shows its fee. Console
errors on both are pre-existing CSP and ad-tracker noise.

---

## 2026-09-13 · coupons cluster: wrong claims, unreachable pages, and a stale fees copy

**What.** Five defect classes in and around the coupon cluster, plus a new
pre-commit guard, `scripts/check-coupon-claims.mts`.

**Why the coupon cluster and not something else.** It is the best-converting
page type on the site by a wide margin, and the brief was to expand it. Before
adding a page it is worth knowing the existing ones are correct and reachable.
They were neither.

| cluster | pages | clicks | CTR |
|---|---:|---:|---:|
| coupons | 9 | 46 | **3.00%** |
| verify | 61 | 186 | 1.76% |
| universities | 650 | 593 | 0.80% |
| blog | 180 | 1,127 | 0.46% |

### 1. Four coupon pages published NIRF ranks that were wrong

Cross-checked against `lib/data.ts` and then against the Supabase
`accreditations` table, which agreed with each other on every row.

| page | claimed | truth | note |
|---|---|---|---|
| NMIMS | #17 Management | **#24 Management** | overstated on a commercial page |
| JAIN | #62 Management | **#73 Management** | #62 is its *University* rank |
| Symbiosis SSODL | #32 Management | **#11 Management** | #32 matched no category |
| IGNOU | #1 Open University | **Not ranked in NIRF 2025** | NIRF publishes no such category |
| DPU | "Ranked" | **#41 University** | a rank claim with no category |

A wrong NIRF rank on a page whose entire pitch is verified independence is a
trust defect before it is an SEO one, and the overstated NMIMS rank is the worst
of the five because it flatters a university on a page that asks for a lead.

### 2. The /coupons hub could not link five of its own pages

The hub resolved a coupon to its landing page by taking the first hyphen segment
of the universityId and finding the first page slug that *contained* it:

```
'dy-patil-university-online' -> 'dy' -> matched 'bharati-vi(dy)apeeth-...'
```

So DY Patil's card linked to Bharati Vidyapeeth's coupon page. Four more
rendered no link at all, because their page slug uses a short form the id does
not start with: LPU, SMU, DSU, VGU. Replaced with an exact
`COUPON_PAGE_BY_UNIVERSITY` map. Verified on a running server: all seven
affected links now resolve to the correct page.

### 3. Three coupon pages had no card on the hub at all

MAHE, DPU and IGNOU had a landing page but no `lib/coupons.ts` entry, so the hub
rendered no card and therefore linked them from nowhere. MAHE
(226 impressions, position 6.5) and DPU already publish live coupon codes on
their own pages, so catalogue entries were added from what those pages already
say, not invented. IGNOU stays out on purpose: its page publishes
`couponCode: 'N/A'` because it carries no coupon, and a card would imply an
offer that does not exist.

### 4. `amrita-university-online` was not a real university id

`lib/coupons.ts` carried an id absent from `lib/data.ts`. The substring matcher
hid it by accidentally resolving 'amrita' to the right page. Corrected to
`amrita-vishwa-vidyapeetham-online`.

### 5. Six programme hubs told readers we run no coupon codes

Six `page-content` files carried:

> We do not apply exclusive coupon codes or take referral commissions from any university.

Five of those six universities have a live coupon page offering an exclusive
code. Two indexed pages, two clicks apart, contradicting each other on an
independence-positioned site. Removed the false clause and kept the true one
("We do not take referral commissions from any university"), which is the
narrowest edit that makes the sentence accurate. The wording is worth a
deliberate pass by Rishi, since how the coupon is described is a positioning
decision rather than a data fix.

### 6. `data/fees-hub-data.json` had drifted 85 fields from `lib/data.ts`

`/fees` renders `{u.nirf < 999 ? '#'+u.nirf : '—'}`, so rows carrying the
sentinels **99, 101 and 102** displayed as real ranks: "#99", "Mgt #101". Eleven
universities showed a fabricated NIRF rank, with no category label, which the
standing NIRF rule forbids on its own.

Alongside them, 17 NAAC grades were stale, including one overstatement
(KSOU shown as A++ where the truth is A+) and Christ shown as A++ where the
truth is A+.

`lib/data.ts` agreed with Supabase on **all 17**, so this was a stale derived
copy and not a disputed fact. Synced all 85 fields from the master. No title or
metadata anywhere reads from this file, so nothing outside `/fees` changes.

**Verified.** `npx tsc --noEmit` clean on app and scripts. `/coupons` checked on
a running dev server: 22 distinct landing pages linked, all seven previously
broken or missing links correct. Console errors on that page are pre-existing
CSP and ad-tracker noise, unrelated.

**Guard.** `scripts/check-coupon-claims.mts` runs in pre-commit and blocks: a
coupon page whose NAAC or NIRF disagrees with `lib/data.ts`; a NIRF string that
is neither `#<rank> <Category>` nor `Not ranked...`; a coupon universityId
absent from `lib/data.ts`; a page the hub cannot resolve; and a page that
publishes a coupon code but has no catalogue entry.

**Still open, needs Rishi.**

- **BIT Mesra is filed under the id `bits-pilani-online` in
  `data/fees-hub-data.json`,** two different universities, and the id is not in
  `lib/data.ts`. `/fees` renders a link to `/universities/bits-pilani-online`,
  which is in neither `valid-urls.json` nor the redirect map, so it 404s. BIT
  Mesra is absent from `lib/data.ts` entirely, so fixing it properly means
  adding the university with verified data rather than renaming a row.
- **No new coupon page was added,** which was the original brief. The eight
  universities in the catalogue without one each have a specific blocker,
  recorded in `audits/coupon-expansion-worklist-2026-09-13.md`. Galgotias is the
  best candidate by a distance and is blocked on one contradiction inside our
  own content, not on anything external.

---

## 2026-09-13 · lead attribution: four capture widgets were erasing the page path

**What.** `RequestSyllabusModal`, `RequestSampleModal`, `StickyLeadCard` and
`GatedContent` now send `sourcePage` alongside `source`. `/api/enquiry` composes
both into one field as `"<path> · <widget>"` instead of letting either win.

**Why.** The API resolved attribution as `sourcePage || source || 'website'`.
Those four widgets sent only `source`, so the widget name won and the page path
was never recorded. Measured against the live CRM on 2026-09-13:

| source recorded | leads |
|---|---:|
| `syllabus_request` | 14 |
| `sample_cert_request` | 14 |
| `coupon_unlock` | 7 |
| `sticky_card` | 7 |
| `gated_scholarship` | 1 |
| **widget name only, page unknown** | **43 of 89 website leads (48%)** |

Nearly half of every website lead ever captured cannot be traced to the page
that produced it. That single gap blocks the question the whole SEO programme
exists to answer: which page earns a student. Every consolidation decision in
`audits/gsc-ranking-lead-strategy-2026-08-23.html` is sized on projected leads
per cluster, and there is no way to check any of those projections against
outcomes while half the leads have no page.

**Why one composed field and not a new column.** `source` is read by the Resend
lead email, the Supabase `leads` row, the CRM list and the Sheets webhook. A new
column means a migration plus four readers. The composed string preserves both
facts, stays readable in the lead email, and existing rows (which hold either a
path or a widget, never both) still parse: split on `" · "` and take what is
there. Revisit if the CRM ever needs to group by widget and page independently.

**Verified.** `npx tsc --noEmit` clean. Not backfillable: the 43 existing rows
have lost the page permanently, so the funnel baseline starts from this commit.

**Guard.** Any new lead-capture component must send `sourcePage` as well as
`source`. A widget that sends only `source` silently loses attribution and
nothing fails loudly.

---

## 2026-09-13 · link the verify pages from programme hubs

**What.** A `getVerifyPage()`-gated verify link in the approvals block of
`UniProgramBody`, so every resolvable programme hub links its university's
verification page. **356 new links across 105 verify pages, +3.4 inbound each.**

**Why.** Verify pages are the best opportunity on the site by the numbers, and
the audit had them parked as a "candidate":

| cluster | pages | clicks | CTR | avg inbound links |
|---|---:|---:|---:|---:|
| coupons | 9 | 46 | 3.00% | healthy |
| **verify** | 61 | 186 | **1.76%** | **1.0** |
| universities | 650 | 593 | 0.80% | 28.9 |
| blog | 180 | 1,127 | 0.46% | 8.2 |

The second-best-converting page type on the site, ranking at position 4 to 6, was
also the most link-starved: 124 pages averaging one inbound contextual link, 17
with none, and the only source was the university overview page.

The approvals block is the honest place for the link rather than a footer or a
sidebar, because that is exactly where the page makes its UGC-DEB and NAAC
claims. Anchor text names both.

**Sized deliberately.** Hubs only, not the 1,919 spec pages. 356 links spread
over 105 targets is proportionate; putting it on every spec page would have been
roughly 1,900 links into a utility cluster and would pull equity off the
commercial pages. Measure this first.

**Gated.** `getVerifyPage()` returns null for the 19 universities Supabase has no
record for, and those hubs render nothing. Never fall back to `/verify/{u.id}`,
which 404s for roughly half the catalogue because the verify route keys off
Supabase slugs rather than `lib/data.ts` ids.

**Verified.** 45 hubs sampled: 27 carry a link, 16 correctly omit it, and every
emitted verify URL returns 200. Two 500s in the sample were the known dev-server
concurrency flake and return 200 on serial retry.

---

## 2026-09-13 · 11 new coupon pages

**What.** `COUPON_PAGES` 12 to 23, `COUPONS` 26 to 32. New pages for Shoolini,
DSU, UPES, Parul, Bharati Vidyapeeth, DY Patil Navi Mumbai, Kurukshetra, Manav
Rachna, Mangalayatan, VGU and GLA.

**Why.** Rishi asked for them. The coupon cluster is the site's best-converting
inventory: it grew 44 clicks to 46 in the last GSC window while the index page
fell, and the Manipal Jaipur page moved position 7.2 to 4.9.

**How the fabrication risk was removed.** The blocker raised earlier was
`CouponPageData.discounts[]`, which on existing pages lists real university
schemes such as a 15% upfront discount and a 20% defence waiver. Those cannot be
verified from inside the repo. Checking the template resolved it: **`discounts[]`
is never rendered**, and neither are `totalFee`, `finalFee`, `stackExample`,
`emiCompatible` or `couponDiscount`. So the new entries carry only the edifyedu
coupon in `discounts[]`, assert no university scheme anywhere, and each page
tells the reader to confirm scholarships on the official portal. The existing
disclosure block already separates the two.

Every factual field reads from `lib/data.ts`: name, NAAC, NIRF and the MBA fee
string already published on that university's hub. No figure was hand-written.
NIRF labels always state their category, and the 999 unranked sentinel renders
as "Not ranked in NIRF 2025" rather than as a rank.

All 11 official domains were checked to resolve before being written into
`officialUrl` and the Course schema's `sameAs`.

**Two defects fixed on the way.**
- `BVP2026-5K` pointed at `bharati-vidyapeeth-online`, a universityId that does
  not exist in `lib/data.ts`, so the coupon never matched its university.
  Corrected to `bharati-vidyapeeth-university-online`.
- `blogSlug` was required and rendered as an unconditional `<Link>`. Five of the
  eleven universities have no review blog, so the field is now optional and the
  card renders only when a slug exists. No `/blog/undefined` is emitted.

**Still open.** `AMR2026-5K` points at `amrita-university-online`, which also
does not exist; the live Amrita page uses `amrita-vishwa-vidyapeetham-online`.
Left alone because it may be a deliberate duplicate rather than a typo.

**Verified.** All 11 pages return 200 with Offer, FAQPage, HowTo and Course
schema, no "Online Online", no orphan universityId, no duplicate slug, every
`blogSlug` resolving to a real post. All 24 coupon URLs appear in the sitemap.

---

## 2026-09-13 · coupon pages: "Online Online" on all 12, in copy and in schema

**What.** Adopted the existing `formatUniversityDisplayName()` helper at the five
places the coupon template composes a university name with " Online MBA".

**Why.** Every `universityName` in `COUPON_PAGES` already ends in "Online", and
the template appended " Online MBA ...", so **all 12 pages** rendered
"Amity University Online Online MBA Discount Coupon 2026". It was in the H1, the
Offer schema `name`, the Course schema `name`, the HowTo description and the
comparison table, so it reached both the page and the rich result.

These are the best-converting pages on the site. The coupon cluster grew 44
clicks to 46 in the last GSC window while the index page fell, and the Manipal
Jaipur page went from position 7.2 to 4.9 with 10 clicks to 24. A visible
grammar defect on the commercial pages that are actually ranking is worth more
than most on-page work elsewhere.

`lib/format.ts` has carried `formatUniversityDisplayName()` for this exact
artefact since `SchemaBlock` and the blog template hit it. The coupon template
never adopted it.

**Asked for but NOT done: new coupon pages.** 13 universities hold a coupon in
`COUPONS[]` with no landing page, and 10 of those have usable fee and NAAC data.
The blocker is `CouponPageData.discounts[]`, which carries real university
scholarship schemes: "15% upfront discount", "Defence scholarship 20% fee
waiver", "Divyaang scholarship up to 100%", "Merit scholarship 5-15%". Those are
per-university facts that would have to be invented for UPES, Sharda, Galgotias,
Shoolini, DSU, Uttaranchal, VIT, KLU, Graphic Era and Parul. That is the
fabrication class this site cannot ship. The pages are worth building once
someone confirms each scholarship scheme against the university portal.

**Raised and closed.** `lib/coupon-pages.ts` opens with a comment saying premium
maps to Rs 7,500 while `lib/coupons.ts` sets all three tiers to
`{max: 5000, base: 4000}`, and two codes read `MAHE2026-7500` and
`SYMB2026-7500`. Flagged to Rishi on 2026-09-13; he confirmed it is not an issue.
**Do not raise this again or "fix" the tier comment.**

**Verified.** All 12 pages return 200 with zero "Online Online" anywhere in the
HTML, and all eight JSON-LD blocks still parse, with Offer and Course carrying
the corrected name.

---

## 2026-09-13 · built out `/fees`, the one fee asset with headroom

**What.** Added five H2 sections, a six-question FAQ with FAQPage schema, a
WebPage schema carrying dateModified, nine contextual internal links, and
replaced the hardcoded hero figures with values derived from the dataset.

**Why.** The corrected GSC diagnosis found the fee-query opportunity is far
smaller than first claimed and mostly campus intent, and that the
blog-versus-hub title theory is contradicted by our own data. `/fees` was the
one fee-side asset left with real headroom: indexable, well titled, backed by a
143-row dataset, and sitting at **position 21 on 453 impressions**.

It was also structurally thin in a way that explains position 21. A 517KB page
carrying **one H1 and zero H2s**, a client-rendered table, and a footnote. There
was nothing on it for a fee query to match except the table itself.

**Fee figures: derived, then reverted the same day. I was wrong.** I replaced the
hero literals with values computed from `feesData`, which made the page claim a
lowest fee of ₹9,600. Rishi corrected it: IGNOU's fee is ₹60K and that is the
lowest. He is right. IGNOU's row is `₹9,600 – ₹66,000`, a 6.9x span across seven
programmes, so ₹9,600 is the floor of a range, not a total fee anyone pays.

**63 of the 125 priced rows exceed the `SUSPICIOUS_RANGE_RATIO` of 3.0** that
`lib/fees.ts` already applies to reject exactly this shape. The dataset cannot
support a "lowest fee" claim at all. That is the parked placeholder-fee cluster,
and it needs portal research, not a cleverer reduce.

Reverted: both chips are literals again, the derived "eight lowest fees" table
was removed, and the FAQ that named a lowest figure was replaced with a process
answer. The reasoning is recorded in a comment at the top of the file so the
next person does not re-derive them. Only counts are computed now: NAAC grades
and programme coverage count rows, not money.

**Also fixed.** `buildSchemas()` had always constructed a `webpage` object and
then never rendered it, so the page shipped without WebPage schema entirely.

**Constraint honoured, after the correction above.** The only fee figures on the
page are the two original literals. No new fee claim was introduced anywhere,
including in the six FAQ answers.

**Verified.** All JSON-LD blocks parse; FAQPage carries 6 questions, WebPage
carries `dateModified`, canonical is self-referencing and correct, page is
`index, follow`. Four H2s render, and the page carries no ₹9,600 claim. All nine internal link targets confirmed
live and indexable on production first. House style checked: no em dashes, no
filler words from the banned list.

**Detail.** `audits/gsc-diagnosis-2026-09-13.md`

---

## 2026-09-13 · `/programs/mba/specializations/*` consolidation

**What.** 301'd the whole deprecated route to `/programs/mba/{spec}`, repointed
17 internal links, marked the route file superseded. No figure or ranking changed.

**Why.** Two GSC exports (28d to 08-26 vs 28d to 09-10) showed the real site
down **11.8% on clicks and 16.1% on impressions** once the calculator cluster is
filtered out, against an unfiltered reading of +5.8%. Inside that, `/programs/*`
carried **13,533 impressions for 25 clicks**, every page noindex with a
self-referencing canonical, sitting at positions 40-75.

Task 5 (2026-08-19) had already decided `/programs/mba/{spec}` was the canonical
specialisation landing and noindexed this route, but never finished the job: the
route stayed live, kept a SELF canonical, and held 17 inbound internal links from
blogs and guides. Four specialisations had both URLs live and competing:
business-analytics at 951 impr / pos 69.6 against 725 impr / pos 69.5.

The case that matters is healthcare-management. It is the only spec on
`PROGRAMS_INDEX_ALLOWLIST`, so the only one permitted to rank, and it fell from
**pos 9.0 to 24.8** while its noindexed twin collected 477 impressions. Index
permission sat on one URL and link equity on the other.

**Deliberately not done.** Rishi asked that no fee or ranking figure be touched,
so the blog-vs-hub data contradiction found in the same diagnosis (BITS Pilani
quoted at ₹2.97L / NIRF #16 Overall on the blog and ₹2.98L / NIRF #7 with no
category on the hub) is recorded and left alone. It remains open.

**Verified.** All 7 deprecated URLs 301 to a target that returns 200 with no
chain; the bare path and any unknown sub-path fall through to `/programs/mba`;
all 17 repointed links resolve directly rather than through a hop; zero
references to the dead route remain in `lib/`.

**Detail.** `audits/gsc-diagnosis-2026-09-13.md`

---

## 2026-09-13 · internal link starvation on specialisation pages

**What.** Canonicalised the specialisation links on programme hubs, added
manifest-only specs to that grid, and gave every specialisation page a
sibling-specialisation block. ~9,600 new internal links.

**Why.** A crawl of all 2,907 live pages found **1,516 of 2,875 (53%) had 0 or 1
inbound contextual link**, concentrated almost entirely in specialisation pages:
1,919 of them averaging 1.1 links, with 404 orphans and 953 on a single link.
One link is a single point of failure — reword that one source and the page goes
orphan — and it confers almost no topical signal. The site's own within-pair
test (55 university+programme pairs with both a blog and a hub) shows the
better-linked page is the better-ranking page in 51 of 55 cases.

**Three causes, two fixed in code.**
- 186 pages: the hub linked an alias that 308s (`human-resource-management` ->
  `hr-management`), so the canonical page got zero direct links. 189 such links.
- 143 pages: specs present only in `programs-manifest.json` were never listed,
  because the grid renders `pd.specs` from `data.ts`.
- 75 pages: linked only from a `noindex` hub. **Not fixed** — root cause is the
  placeholder-fee cluster and it needs real fees from official portals.

**Verified.** 60 hubs sampled, all 190 spec links return 200 directly, no
redirect hops. 40 spec pages sampled, average 5.0 sibling links each, every one
200. Rendered block checked in the accessibility tree: semantic `nav`,
descriptive anchor text, hub link in the footer of the block.

**Guard.** Links are gated on `isLinkable()` and canonicalised through
`resolveSpec`, so neither a broken nor a noindex target can be emitted.
`scripts/check-internal-hub-links.js` still covers hub links after a build.

**Measured after deploy (re-crawl of production).** Spec pages: 404 orphans → 24,
953 single-link → 144, average inbound 1.1 → 6.0. Sitewide pages with 0 or 1
inbound contextual link: **1,516 → 327, down 78%**. 1,729 pages gained links,
**0 lost any**. The 168 that remain are structural: 160 are the only
specialisation in their group, so no sibling exists to link.

**Detail.** `audits/topical-authority-2026-09-13.md`, raw graph in
`audits/internal-link-graph.md`.

---

## 2026-09-13 · `e4a2643` — specialisation names split, truncated and placeheld at import

**What.** Repaired 13 `specs` arrays in `lib/data.ts`; retired 51 URLs with
per-university 301s; added a repair step to `scripts/build-valid-urls.js`.

**Why.** A parenthesised list had been comma-split across the array. SPPU's BCA
read `['General (C', 'C++', 'Java', … 'Software Testing)']`, written as
`General (C, C++, Java, … Software Testing)`. Split, it published **nine
specialisation pages** and told readers SPPU offers a BCA specialisation in Dot
Net and in Web. It does not — those are subjects inside one General programme.
For a site whose whole positioning is "independent, no paid rankings, verified
data", publishing specialisations a university does not offer is the worst class
of error we can ship. Two related defects: four names truncated mid-string
(`"Computer Applications (4 specialisations available"`), and placeholder text
published as a specialisation, including one cell of five names that became the
slug `finance-marketing-human-resources-operations-strategy-contact-university-for-specialisation-structure`.

**Key finding.** `data/EdifyEdu_Unified_Programs_v3.xlsx` carries the *same*
corruption in two other shapes (`General – Java` rows, and comma fragments that
kept their leading space: `" Accounting"`, `" IoT"`). It is downstream of the
same splitter, **not an independent source**. Do not "restore from Excel"
assuming it is cleaner. The repair therefore lives in `build-valid-urls.js`, not
the workbook, so it survives the next refresh and reads in a diff.

**Verified.** All 51 retired URLs 301 to the surviving specialisation; all 15
destinations render 200; titles now read "SPPU BCA General". Four retired URLs
had Search Console history (`/sppu/bca/general-c`, 386 impressions) which is why
these are 301s and not 404s.

**Guard.** `scripts/check-spec-names.ts` on pre-commit — fails on unbalanced
parentheses, placeholder text, multi-name cells. Tested both directions.

**Detail.** `audits/malformed-spec-names-2026-09-13.md`

---

## 2026-09-13 · `a178bd0` — 330 spec URLs that 404 on a naming difference

**What.** 169 new entries in `lib/data/spec-slug-rescue-rules.json`, turning 330
404s into 308s.

**Why.** Reported from the field: `/universities/manipal-university-jaipur-online/mba/data-science`
404'd. Manipal names that specialisation "Analytics and Data Science" and
Chandigarh names theirs "Data Science and Artificial Intelligence", so the
generic slug a reader or a crawler guesses matched nothing. Middleware section 2f
was right to 404 a slug no university serves; what was missing was the mapping
from the guessed name to the one the university actually uses.

**Scope finding.** An audit of the whole class found 240 such URLs across ten
programmes (`mca/machine-learning` at 17 universities, `bba/supply-chain`,
`ma/mass-communication`). It also found **zero broken internal spec links** in
blogs, guides, coupon pages or page-content JSON, and all sitemap spec URLs
healthy — so this class only ever arrived from outside (GSC, typed URLs,
external links). No link-generation code needed changing.

**Deliberately not fixed.** Nine mappings narrow the meaning rather than rename
it (BCA *is* Computer Applications, so `/bca/computer-applications` must not land
on one specialisation of it). Sending a reader to a different course than the URL
asked for is worse than a 404.

**Verified.** All 330 return 308 to a page that renders 200; 0 of the sitemap
spec URLs changed status.

**Guard.** `scripts/check-spec-redirect-health.ts` on pre-commit. The existing
`check-spec-allowlist` proves the file agrees with `resolveSpec`, which a bad
rescue rule can satisfy while still creating a loop, a chain, or a redirect onto
a page section 2d 404s. All three occurred while writing this change and the new
check is what caught them.

**Detail.** `audits/spec-slug-404-audit.md`

---

## The soft-404 thread these two continue

The four fixes below are why the machinery this session used exists at all. Read
top-down; each one caused the next.

### `2e24d1d` (2026-08-29) — real 404s for soft-404 classes under /universities

**Why.** The spec and programme routes called `notFound()`, yet still served the
not-found UI inside an HTTP **200**. Cause: those routes sit under a
`loading.tsx`, so Next flushes the streaming shell with a 200 before the page
component ever runs, and `notFound()` can then only swap the UI, never the
status. Google treats a 200 that says "not found" as a soft 404 and distrusts
the whole directory. Fixed by deciding status at the **edge** in `middleware.ts`
(sections 2d/2e/2f), before Next routes the request.

### `eaca4eb` (2026-08-30) — protect ranking URLs, kill meta-refresh redirects

**Why.** `2e24d1d` was correct for junk URLs but started hard-404ing **13 URLs
that were ranking**, several on page 1, carrying 1,576 impressions between them.
They had been soft 404s, so no content was lost, but a hard 404 tells Google to
drop the URL and discard the signal it earned. Each got a 301 to its programme
hub. `scripts/check-gsc-404s.mts` made this a rule rather than a one-off: widen
an allowlist again and any ranking URL it would kill fails the commit.

### `b03fb6f` (2026-08-30) — retire 19 sitewide MBA slug wildcards

**Why.** Slug rules like "`marketing-management` means `marketing`" were
`next.config.js` wildcards firing for all 144 universities — **including the ones
whose real specialisation IS the verbose slug**. That redirected 11 live pages
away, 8 of them into a 404. Moved into `spec-slug-rescue-rules.json`, where the
allowlist builder applies each rule per university and only when that university
cannot serve the source slug and can serve the destination. This is the mechanism
`a178bd0` above extends.

### `db89288` (2026-08-31) — delist REVA University

**Why.** REVA's online-mode claims could not be verified against UGC-DEB. Rather
than keep unverifiable accreditation claims live, all 14 URLs were made real
404s. Consistent with the site's positioning: absence of proof is not proof.

### GSC diagnosis (2026-09-27) — no sitewide drop, but CGPA is masking one

**Why.** Rishi reported a performance drop. Six GSC exports merged into one daily
series say the opposite at 28 days (clicks +34%, CTR +28%) and the reported drop
exists only in the 7-day view, half of it the 11 Sep one-day spike rolling out of
the window.

The finding that matters is underneath: `/tools/cgpa-calculator` gained 1,820 clicks
while the whole site gained 1,228, so every other page lost ~590 net. On a
matched-URL basis university hubs are -38% clicks and -46% impressions, blogs -26%
and -24%. Position is flat and only one URL above 500 impressions vanished, so this
is demand contraction, not ranking loss or anything the August technical work broke.

Two corrections to standing notes. CGPA is now **91.4%** of captured impressions, not
the 51% recorded earlier. And the 15-16 Sep title rescue is no longer unmeasured: the
retitled posts held clicks flat (-1.3%) while 160 untouched posts fell -13.7%, though
the set was selected for low CTR and only 10 of 28 post-window days follow the change.

Full record: `audits/gsc-diagnosis-2026-09-27.md`.

### GSC diagnosis correction (2026-09-27) — /coupons and the homepage are not broken

**Why.** The diagnosis above listed five pages as "genuine ranking losses" from their
page-level average position. That metric is an average across every query a page
appears for, so it moves when the query mix moves, with no ranking change at all.
Rishi asked for /coupons and the homepage to be fixed. Neither is broken.

/coupons fell 12.42 -> 20.25 because Google switched to ranking the specific coupon
page over the generic index. /coupons/manipal-jaipur-online-mba-discount-coupon-2026
went 10 -> 26 clicks at position 3.92, and its two exact queries sit at positions 1.2
and 1.93. The cluster is flat, 44 -> 42 clicks on rising CTR. Rebuilding the index
would mean competing with our own better-ranking page.

The homepage fell 14.49 -> 19.39 while `edifyedu` sits at position 1.0. Brand
impressions fell 15 -> 9, which is search volume, not ranking. `edify` is a generic
English word carrying 344 impressions at position 5.7 and near-zero clicks, and it
alone drags the average down.

Both pages are technically sound: correct titles, descriptions, canonicals, indexable.
No code changed. Of the original five, only two are real: `phd full form` genuinely
fell 4.74 -> 11.46 off page one (untouched since 21 July, so Google reassessing, and a
zero-lead definition query), and /blog/affordable-online-mba-india-2026 lost 504 -> 120
impressions while the three pages it overlaps with all improved position, which points
at self-cannibalisation against /fees rather than an external loss.

`audits/gsc-diagnosis-2026-09-13.md` had already reached this conclusion under "Issue 4
corrected" and written "do not fix this". Flagging the same two pages again from the
same metric is the repeat this entry exists to stop.

---

## Site size, for reference (2026-09-13)

| | count |
|---|---|
| **Real pages** (sitemap, all 200) | **2,838** |
| Redirect aliases (308, deliberately not in sitemap) | 3,783 |
| Retired URLs (301, `next.config.js`) | 85 |
| Distinct URLs served | 6,622 |

The alias count exceeds the page count because one page can be reached by many
spellings. Only the 2,838 are indexable; 0 aliases appear in the sitemap, an
invariant `check-url-canonical-map` enforces on every commit.

---

## Audit: the 29 September click halving (2026-10-06)

No code changed. Recorded here because the conclusion contradicts two standing
assumptions and the next person to look at a GSC drop needs the method.

Clicks/day fell 196 -> 100 and impressions 34,858 -> 23,704 between the Sep 6-26
baseline and Sep 30 - Oct 3, with average position moving 7.51 -> 7.92 worse.

**Why the attribution is arithmetic, not a guess.** Everything outside `/tools/`
is 29.3% of impressions, so the largest sitewide fall those pages can produce,
even at zero, is -29.3%. Observed -32.0%. Therefore `/tools/` fell. Use this
bound instead of differencing two Pages exports, which cap at 1,000 rows.

**Cause.** Google's September 2026 spam update, started 24 Sep, enforcing scaled
content abuse. Edify's slide begins day five. Ruled out: the 2-3 Oct font/data
commits (too late), serving (all 200), crawl, the www split, geography, and a
core update (none confirmed for October). Circumstantial but nothing else fits.

**Why it was exposed.** `app/tools/cgpa-calculator/[value]/page.tsx` is one
368-line template and the only per-page variation across its 26 URLs is four
numbers. They rank at a 4.17 mean position and convert at 0.30%, half the
parent's rate, because Google prints the answer. Second surface: 331 of 638
`/universities/` URLs earned zero clicks in 28 days.

**Two corrections.** The AI-features citation share tracks ranking share almost
exactly, so there is no AEO edge in those 989,266 impressions to defend. And the
zero-click fee cluster is partly phantom: "bits pilani mba fees" at position 9.25
lands on the WILP review, and the searcher wants the on-campus fee, so no title
rewrite can recover it.

Full audit: `audits/spam-update-decline-2026-10-06.md`.

---

## /compare made static, 22 invisible pages, and an invented eligibility ladder (2026-10-06)

Three fixes, two commits (`acfd2e7`, `76df8f3`). Recorded because each one was a
belief the code held that the data denied.

**/compare was force-dynamic for nothing.** The directive existed so
generateMetadata could emit a per-pair canonical and title for `/compare?a=&b=`.
`robots.txt` disallows `/compare?` for `*`, `Googlebot` and `Googlebot-Image`,
so no crawler ever saw that metadata. The site paid origin rendering on every
request to the base URL to produce titles for URLs Google may not fetch, and the
base URL was the collateral: `Cache-Control: private`, `x-vercel-cache: MISS`,
499ms TTFB against 200-250ms elsewhere, on the page the comparison business runs
through. Now prerendered, `s-maxage=31536000`.

Removing `force-dynamic` alone would not have worked: in Next 14 *reading*
`searchParams` is what forces dynamic rendering, so the read had to go too.
`CompareClient` already carried its own Suspense boundary, so deep links
survived. **Verified against a non-default pair.** The first test used
`a=amity&b=jain` and showed no difference, and I nearly reported the feature
broken. `CompareClient.tsx:731` sets JAIN + Amity as the no-params default, so
that pair cannot distinguish anything. LPU vs Chandigarh showed it working.

**All 22 `/compare/[pair]` pages were in no sitemap.** The live sitemap carried
one `/compare` URL, the hub. Google had reached them by crawling alone, and they
are the best-converting pages on the site: 1.4% to 2.8% CTR against a 0.55% site
average, on 98 to 389 impressions each. They now sit in
`scripts/lib/static-urls.js`, the one file both valid-urls writers read.
`normalize-valid-urls.mts` looked like the natural hook and **is not in the
prebuild chain at all**, so anything added there would never reach a build. That
is the `/methodology` bug in a new costume.

**Three MCA pairs added, with no fee figures in their prose.**
`/compare/amity-vs-lpu-mca` prints four money figures for two universities: its
table reads `programFees` (LPU 1,29,600) while its hand-written FAQ says
1,08,000, and its "saves Rs 91,000" line only works with the second. Prose that
restates a governed figure drifts from it. The three new pages print exactly two
each. **Not built:** `amity-vs-jain-mca`, because JAIN has no `programFees.mca`
and the fee row would render blank on a fee-led query. **Open for Rishi:** the
JAIN online MCA fee, and which of Amity (1,99,000 vs 1.7L) and LPU (1,29,600 vs
1.08L) is right.

**The 26 CGPA value pages invented an eligibility ladder.** They asserted
below 50% not eligible, 50-60% "Galgotias, Sharda, LPU", 60-70% "Eligible for
NMIMS, Symbiosis, MAHE", 70%+ "clears every UGC-DEB approved online MBA in India
... and 120+ others", plus merit scholarships, fee waivers and entrance-test
exemptions. Of the 121 universities here running an online MBA, **105 publish a
graduation minimum: 104 state 50%, one states 40%.** No 60% band, no 70% band,
no scholarship data anywhere on the site, and the site's own MBA allowlist puts
the count at 119, not "120+". Copy is now derived in
`app/tools/cgpa-calculator/[value]/eligibility.ts`. Swept all 26 built pages:
0 carry any old claim, 26 carry the derived copy.

**New gate `check-compare-pair-urls`** keeps `static-urls.js` and `PAIR_SLUGS` in
exact sync. Proven against injected defects in both directions before being
trusted, per the rule that a gate which can pass by finding nothing is not a
gate. The eligibility helper throws if it derives zero, for the same reason:
copy built on zeroes still reads as a sentence.

---

## Fee verification restarted, with provenance (2026-10-06)

The backlog is 242 suppressed programme rows: a fee the site cannot show because
the data is a copied placeholder, a range spanning more than 3x, "Not published",
or missing. Down to 239 today.

**The enabling change is `officialUrl` + `feeVerifiedOn` on the University
record.** Nothing recorded where a fee came from, so every re-check restarted the
domain hunt, and the hunt is the dangerous part.
`galgotiasuniversityonline.com` ranks, reads as the university's portal, and
routes every programme link to `collegebandhu.com`, a lead-generation site. A fee
taken from there is a commission-driven number on a commission-free site.

**Confirmation rule:** populate `officialUrl` only after reading that portal's
own fee page, or after the university's main domain links to it. Blank otherwise.
Vignan failed both tests and stays blank despite `vignanonline.com` resolving.

**Verified today, from the universities' own portals:**

| university | programme | was | now |
|---|---|---|---|
| Amity | MCA | display string `₹1.7L` | `₹1.99L` (portal: 49,800/sem) |
| JAIN | MCA | `₹1.6L`, top tier as whole price | `₹1.3L` floor + `feeMax` 1,60,000 |
| Sharda | BCA | `₹0.2L – ₹1.5L`, 7.5x | `₹1.35L` |
| Uttaranchal | BCA | `₹0.2L – ₹1.0L`, 5x | `₹1.2L` |
| Uttaranchal | BA | `₹0.1L – ₹0.7L`, 7x | `₹72K` |

**Record the list price, not the promotion.** LPU quotes a 20% Student Grant
price (ended 10 Oct), Uttaranchal a 15 per cent Early Bird (ends 9 Oct). Both
expire; the list price survives. LPU's own displayed figure is still `₹1.08L`,
which matches neither its list (1,60,000) nor its grant price (1,29,600), and is
open pending Rishi's call.

**Blocked, with reasons, so nobody re-runs them:**
- **Galgotias**: `online.galgotiasuniversity.edu.in` returns "Under Construction".
  Their online fees cannot be verified from any official source. The existing
  suppression is correct, not a gap.
- **Jamia Hamdard**: fees appear only as images inside a 9MB prospectus; the text
  layer holds no figures at all, and the online portal does not resolve. Needs a
  human with the PDF open.
- **BITS Pilani**: nothing to fix. Its fee is clean. Its 2,735 zero-click
  impressions are the on-campus vs WILP intent mismatch, not missing data.

**Gate `check-official-urls`** rejects non-https, trailing slashes, a
`feeVerifiedOn` with no `officialUrl`, a future date, and any host matching the
competitors CLAUDE.md forbids or a known aggregator. **Its first version passed
the galgotias URL**: the blocklist named `collegebandhu`, the site it links to,
not the lookalike itself, so it reported clean on the one mistake it existed to
stop. Caught by injecting that exact URL before trusting it. A blocklist cannot
recognise the next lookalike, because a lookalike is built from the university's
own name and a name heuristic would clear it while flagging honest abbreviations
like `onlineuu.in`. The defence stays human, and is written on the field.

## BBA, BCA and MCA hub titles for the keyword-gap head terms (2026-10-27)

**What:** `/programs/bba` retitled "Online BBA Courses in India 2026: 80 UGC-DEB Universities". `/programs/bca` and `/programs/mca` had no override and fell through to the generic template; both now get the same pattern (57 characters each). Descriptions cut to 132-136 characters, so the clamp no longer truncates the BBA one (it ran 167). The `PROGRAM_INFO` titles in `components/ProgramHubClient.tsx` now say "Courses" too, so H1 and title agree.

**Why:** the keyword export lists "bba online" (2,900/mo), "online mca course" (1,900), "online bba course" (1,600), "mca online" and "bca online" (1,300 each) as Missing. The BCA and MCA descriptions say why the degree may run online (practicals are coding, UGC Regs 2020 Reg 4(C)(ii) lab proviso), the same answer the BSc and MSc hubs give. No fee figures, because `u.feeMin` is MBA-led.

**Gate:** `bca` and `mca` added to `PROGRAM_HUB_SEO_SLUGS`, so `check-hub-blog-title-collision` now checks them (26 hub titles vs 240 posts, clean).

## B.Com and M.Com hub titles (2026-10-27)

**What:** `/programs/bcom` and `/programs/mcom` get hand-written overrides, "Online B.Com Courses in India 2026: 57 UGC-DEB Universities" and the M.Com equivalent (59 chars), plus matching H1s. Both slugs are now in `PROGRAM_HUB_SEO_SLUGS`.

**Why:** "mcom online" (880/mo), "online b com course" (480), "online mcom course" and "bcom online" (390 each) are Missing in the keyword export. The generic template called the universities "Colleges" and told readers "Admissions 2026 open", which no source on the page backs.

## IGNOU MBA fee: Rs 31,500 in 26 posts, Rs 66,000 on IGNOU's portal (2026-10-27)

**What:** every IGNOU MBA fee of Rs 31,500 (86 occurrences across 26 posts, plus one "Rs 31.5K") now reads Rs 66,000. The per-semester figure Rs 7,875 (31,500 / 4) became "Rs 16,000 to Rs 18,000". 27 claims that leaned on the old figure were rewritten: "absolute cheapest UGC-DEB approved MBA in the country", "Single cheapest UGC-recognised MBA", "cheapest A++ option in India", "Cheapest UGC-DEB" table labels, IGNOU inside "under Rs 50K" budget buckets, a "6x to 8x" gap (now roughly 3x), "over 6x fee variation" (about 3x), break-even "under 2 months" (just over 3), and three titles carrying a "Rs 31,500 to ..." range (range dropped, memory: never derive fee superlatives). The five Rs 31,500 figures in the Integral University review are Integral's BA fee and stay.

**Why:** IGNOU's own programme pages, read 27 Oct 2026, list MBA (ODL, ignouadmission.samarth.edu.in) and MBAOL (online, ignouiop.samarth.edu.in) at "Rs.16,000/- per semester for 1st, 2nd and 4th semester Rs.18,000/- for 3rd semester", plus registration and development fees. That is Rs 66,000, which is what lib/data.ts already held. At Rs 66,000 the "cheapest in India" lines were false against our own records: Andhra University Rs 62,200, University of Madras Rs 20K-40K, NSOU Rs 20-30K. This closes the IGNOU conflict parked for Rishi.

**Left alone:** IGNOU MBA Banking and Finance (Rs 33,000) and IGNOU MCA (Rs 36,000) table rows in two posts carry their own figures, which were not checked here. The IGNOU online MCA on the portal is a separate programme (MCAOL).

## IGNOU admission guide, and OPENMAT claims removed (2026-10-27)

**What:** new post `/blog/ignou-online-admission-guide`. Twelve claims across nine posts that the IGNOU MBA "requires OpenMAT" were rewritten to say no entrance test is listed.

**Why:** the keyword export holds about 24,450 searches a month for IGNOU admission and registration with no Edify page. The facts come from IGNOU only: the ODL portal (ignouadmission.samarth.edu.in) and online portal (ignouiop.samarth.edu.in), their admission FAQs (steps, 100 KB / 200 KB upload limits, payment failure contacts), the MBAOL programme page, and the Common Prospectus July 2026 (registration and development fees, 15% digital-material concession, SC/ST programme-fee exemption, re-registration and refund sections, and IGNOU's exemption from the UGC ODL and Online Regulations by UGC letters of 9 Aug 2019 and 17 Mar 2020). The prospectus gives MBA eligibility as a 3-year bachelor degree with 50% (45% reserved) and never mentions OPENMAT, so the "requires OpenMAT" lines were stale. Rs 16,000 and Rs 18,000 per-semester figures are allowlisted against the IGNOU pages.

## Amity and LPU student portal guides (2026-10-27)

**What:** two short navigational posts, `/blog/amity-online-student-portal-login` and `/blog/lpu-online-lms-login`.

**Why:** the keyword export holds about 21,780 searches a month for Amity's portal (amityonline.com variants, Amigo) and 5,200 for the LPU LMS, all Missing. Each post says which address is the learning portal and which is the admissions site, how the login and password reset work, and which helpline handles what, all from the universities' own login and contact pages read 27 Oct 2026. Both state that Edify is not affiliated. Left out on purpose: Amity's homepage claims "only QS-ranked online MBA in India" (flagged false in memory) and "India's first UGC-approved online university", and no fee figures appear.

## Online computer science degree explainer (2026-10-27)

**What:** new post `/blog/online-computer-science-degree-india`.

**Why:** "computer science online course" (2,400/mo), "online cs degree" (1,000), "data science online degree" (880) and "online cyber security degree" (480) were Missing. The answer is regulatory (BCA/MCA allowed under the Reg 4 coding exception, B.Tech prohibited) plus counts. Counts use only programmes whose hub resolves, so they can differ from the hub headline totals, which count membership differently; the post therefore quotes specialisation counts only and no programme totals.

## Keyword-gap batch 3: six register-driven posts (2026-11-02)

**What:** new posts `/blog/what-is-online-education-india`, `/blog/online-public-policy-courses-india`, `/blog/online-library-science-course-india`, `/blog/online-degree-courses-kerala`, `/blog/online-degree-courses-tamil-nadu`, `/blog/online-degree-courses-bangalore`, plus one new link sentence in seven related posts.

**Why:** about 14,400 searches a month in the keyword-gap export had no page aimed at them (queue items 12-17 in audits/keyword-gap-plan-2026-10-26.md). Every count comes from the UGC-DEB HEI programme register read on 2 Nov 2026, and every rule from the UGC ODL and Online Regulations, 2020 by regulation number. The online-vs-distance rows were folded into the online-education post rather than given their own page, because MBA-specific comparison pages already exist and would compete. No fee figure appears in any of the six. Found while writing and NOT fixed (new-content session): 17 of 18 `/ma/public-administration` pages have no online entitlement in the register, and REVA is register-listed for an online MBA despite the mode-unverified gate. Both are in the plan file for Rishi.

## Keyword-gap batch 4: three register and regulation posts (2026-11-03)

**What:** new posts `/blog/online-msc-statistics-india`, `/blog/online-bfa-course-india`, `/blog/one-year-online-degree-india`, plus one new link sentence in four related posts.

**Why:** the last non-university rows in the keyword-gap export with no page aimed at them (queue items 18-20, about 1,950 searches a month). Statistics and BFA counts come from the UGC-DEB register across three sessions; the BFA post states that no online fine arts entitlement exists rather than inventing one, and gives Reg 4(C)(ii) as the relevant rule without claiming it is UGC's stated reason. The one-year post rests on the UGC UG and PG Regulations, 2025 (clauses 6.0, 11.0-11.5, Annexure I) read from the Gazette PDF on ugc.gov.in, and Reg 13(A) of the 2020 regulations. MSc Maths and MA subject rows were left to their /programs hubs to avoid cannibalisation. No fee figure in any of the three.

## Keyword-gap batch 5: SRM and LPU online admission guides (2026-11-04)

**What:** new posts `/blog/srm-online-admission-guide` and `/blog/lpu-online-admission-guide`, plus one new link sentence in four related posts.

**Why:** about 2,780 searches a month of admission intent ("srm online admission portal" 1,600, "lpu online admission" 590) had no page; the existing LPU and Amity portal posts target login, not admission. Every process fact comes from the university's own FAQ or admission portal read on 4 Nov 2026, and programme lists from the UGC-DEB register. No rupee figure: SRM publishes per-semester fees on its FAQ, but a new post with a fee figure fails check-blog-fees, so both posts send readers to the official fee page. The SRM site still shows a stale "Last Date of Admission 15/03/2023" beside a January 2027 banner; the post says so instead of quoting either as the deadline.

## Keyword-gap batch 6: Amity, Christ and CU online admission guides (2026-11-04)

**What:** new posts `/blog/amity-online-admission-guide`, `/blog/christ-online-admission-guide`, `/blog/chandigarh-university-online-admission-guide`, plus one new link sentence in four related posts.

**Why:** about 1,190 searches a month of admission intent with no page; the existing Amity post covers Amigo login only. Process facts come from each university's own pages read on 4 Nov 2026 (Amity and Christ render client-side, so the text was read from the page payload); programme lists from the UGC-DEB register. The Amity post tells readers to check which of the two register-listed Amity universities (UP 18 entries, Rajasthan 9) awards their degree. No fee figures; Christ's one-time admission and exam fees are mentioned without amounts.

## Keyword-gap batch 7: Amrita, NMIMS and JAIN online admission guides (2026-11-06)

**What:** new posts `/blog/amrita-online-admission-guide`, `/blog/nmims-online-admission-guide`, `/blog/jain-online-admission-guide`, plus one new link sentence in six related posts (Amrita MBA review, NMIMS MBA review, NMIMS fake-or-legit, JAIN MBA review, online-degree-admission-process-india, online-degree-courses-bangalore). Each new post carries exactly 10 unique internal links, all checked against lib/blog.ts slugs, lib/guides.ts ids and lib/data/valid-urls.json.

**Why:** "amrita online application portal" (590 + 260 for the 2026 variant), "jain online application" (140) and the NMIMS admission side were Missing. Amrita was blocked in rounds 5 and 6 because its pages render client-side; this time the FAQ was read from the FAQPage JSON-LD in the built-in browser. NMIMS publishes exact admission dates, and its MBA (WX) closes applications on 31 Dec 2026, ten weeks before the MBA (Online) last date of 16 Mar 2027; the post leads with that split because it is the mistake an applicant can actually make. JAIN's post separates JAIN (Deemed-to-be University) from ARKA Jain University, which the register lists separately. No rupee figures (blog fee gate): late fees, application fees and Amrita's refund processing fee are described without amounts. The script gave the NMIMS and JAIN posts the same hero image, and the NMIMS one showed a named Lucknow college, so both were swapped by hand for unused Pexels photos.

## Phase A trust batch: NAAC review, university phone, robots, 404 meta, CSP, llms.txt (2026-11-16)

**What:** backlog A1, A2, A3 (T1, T2, T3, T5), A4, A4b and C3 on branch `fix/phase-a-trust`, approved as decisions D2 and D5.

**Why, per item:**

- **A1 (audit S1):** every university profile emitted a schema.org `Review` authored by NAAC with a `ratingValue` Edify computed itself, a band midpoint from `NAAC_SCORE_MAP`, or `3.0` when the grade was blank (Calicut rendered "accredited by NAAC with Grade ."). NAAC never issued that rating and accreditation is not a review. The block, `NAAC_SCORE_MAP` and `naacRatingValue` are deleted, with no replacement.
- **A2 (audit S2):** the `CollegeOrUniversity` node carried Edify's own phone number, which invites search engines to merge Edify's contact details into the university entity. `telephone` is removed; `sameAs: [officialUrl]` is added on the 23 records that hold one. `url` is unchanged and no visible link was added (D6).
- **T1:** `/admin-login` served 200 with `index, follow`. A new `app/admin-login/layout.tsx` sets `noindex, nofollow`, because the page is a client component.
- **T2:** Googlebot, Googlebot-Image and the AI bot groups had shorter disallow lists than `*`, and a named bot obeys only its own group. Every group now uses the one `BLOCKED` list; no disallow was removed. Note: `public/robots.txt` (older, shorter) shadows `app/robots.ts` under a local `next start`; the live site serves the `app/robots.ts` output.
- **T3:** a 404 carried Next's `noindex` plus the root layout's `index, follow` and a homepage canonical. `app/not-found.tsx` now exports `robots: null` and `canonical: null`, which clears both for the not-found boundary only. Checked on static and `notFound()` 404s: one `noindex` meta, no canonical.
- **T5:** CSP still allowed `api.anthropic.com`, `api.github.com` and `api.web3forms.com`. No client code in app/, components/, lib/ or public/ calls any of them; the only uses are server-side route handlers (`app/api/generate-blog`, `app/api/publish-to-github`), which CSP does not govern. All three removed from `connect-src`, and web3forms from `script-src`.
- **A4:** `llms.txt` said "All data is independently verified", which 26 dated fee checks out of 143 records cannot support. The sentence now says fees and approvals are checked against portals and the UGC-DEB register. The file is generated, so the text changed in `scripts/build-llms-txt.mjs` too, or check-llms-txt would fail.
- **A4b (D5):** `BlogCTACard.tsx` now reads "edifyedu.in earns zero commissions", matching the line elsewhere. Spelling only.
- **C3:** new gate `scripts/check-schema-claims.mjs` in `.husky/pre-commit`. It fails on any `ratingValue`, `reviewRating` or `Review` type near a NAAC reference, and on any `telephone` inside a CollegeOrUniversity or EducationalOrganization object or its descendants. Edify's own Organization and ContactPoint do not trip it. Proved by restoring the old page (5 findings, exit 1), a bare telephone and a nested contactPoint telephone (1 finding each, exit 1), then the fixed file (exit 0).

**QA addendum (F1, F2), pre-merge QA FAIL in audits/qa/2026-11-16-phase-a-premerge.md:**

- **F1:** the replacement llms.txt sentence still over-claimed. "Each page shows when it was last updated" is false (3 of 143 profiles show a date), and "fees are checked against university portals" is true only for the 23 records with an officialUrl. It now reads: "Where a page shows a checked date, that is when the fee was compared with the university's own fee page." It does not repeat the existing "Fees change between intakes" line. Changed in the generator and the file.
- **F2:** `sameAs` asserts "same entity", so a URL several records share merges distinct universities. MUJ, SMU and MAHE all carry https://www.onlinemanipal.com, and IGNOU's officialUrl is its admission portal on the shared Samarth ERP (ignouiop.samarth.edu.in), not IGNOU's own site. Decision: emit `sameAs` only when the officialUrl host belongs to exactly one record in UNIVERSITIES and is not on the explicit third-party list (`samarth.edu.in`). Computed at module level in `app/universities/[id]/page.tsx`; lib/data.ts is unchanged. 19 profiles now carry sameAs, down from 23.

QA rerun addendum (2026-11-18): the llms.txt line "Where a page shows a checked date" was still too broad, because verify pages, accreditation notes and first-hand blocks also print "checked" dates that are not fee checks. Narrowed to "Where a fee table shows a 'Fees checked' date", the only label that sits beside a fee table.

## 18 Nov 2026: decision, fee-led titles on NIU, Alliance and Sharda pages (D4, ccf74ce)
- **What:** correcting the four MBA fees makes the existing fee-led title rule (27 Oct, `getExactFee`) put the verified fee into the titles of the Alliance and Sharda MBA hubs, the NIU, Alliance and Sharda university pages, and their prebuilt spec pages. No title was edited by hand.
- **Decision (lead, under autonomy rule 4):** allow it. The plan's title freeze (OPERATING-PLAN.md line 170, to 5 Dec) covers review posts, not hubs or profiles. These titles are derived from a published, verified fee, exactly as on every other fee-verified hub. They also match the "X mba fees" query gap (2,216 impressions a week). Holding them would need special cases in three templates.
- **Undo:** git revert ccf74ce restores the old titles. Rishi can overrule this in QUESTIONS-FOR-RISHI.md (FYI row Q-T1).

## A8 BITS WILP: no UGC-DEB claim, Pilani location, real specialisations, QS Asia (2026-11-18, branch fix/a8-a9-trust)

**Why:** the fact-check sheet `audits/verify/bits-pilani-work-integrated-online-2026-11-18.md` read the full DEB register (deb.ugc.ac.in/Home/HEI_Prog_List, 14,037 rows) and found zero BITS Pilani rows in any year 2020-21 to 2026-27, any mode. WILP's own UGC page gives a different basis: UGC's 548th meeting (09.09.2020) approved continued WILP offering, and BITS Pilani is an Institution of Eminence. Our pages told readers BITS "appears on the UGC-DEB entitled institutions list" and that the degree is valid for government jobs because of DEB entitlement. That is a false regulatory claim on a page whose whole proposition is checking regulators. The record also said Goa / West (NAAC and NIRF both say Pilani, Rajasthan), the hub TL;DR listed seven specialisations BITS does not offer (only Finance is real), and the hub called a QS Asia rank "QS World".

**What:**
- New `lib/seo/deb-basis.ts`: `NOT_ON_DEB_REGISTER` (BITS only), `isOnDebRegister()`, `debBasis()`, `debApprovedSentence()`. No imports, so client components read it. Adding a university needs a register check AND a stated basis from a verify sheet; absence alone is not a basis.
- Every template that printed "UGC DEB approved" for this record now prints the basis instead, keyed on the id, so no other university changes: ApprovalBadges (new optional `universityId` prop; pill reads "UGC approval / Institution of Eminence"), UniHero eyebrow and spec sub, QuickFactsCard, SectionAbout, SchemaBlock Course description, UniversityPageClient FAQs, Course schema and "Govt Job Valid?" box, UniProgramBody and UniSpecBody validity FAQs, SampleCertificate and RequestSampleCertCard, RedFlagsBlock, meta descriptions in `app/universities/[id]/page.tsx`, `/mba/page.tsx`, `/mba/[spec]/page.tsx`, `layout.tsx`, the CollegeOrUniversity description, and the `/universities` ItemList named "UGC DEB Approved Online Universities" (BITS left out of it). The "Your UGC-DEB ID" block is hidden on BITS hubs. Titles unchanged.
- lib/data.ts BITS record: city 'Pilani', state 'Rajasthan', region 'North' (mirrored in lib/data-slim.ts); 'UGC DEB' dropped from approvals; description, tagline, forWho and careerOutcome no longer claim DEB approval or government-job validity.
- BITS MBA hub JSON: TL;DR, hero, about, approvals, ugcDeb, specialisations, syllabus note, red flag and FAQs rewritten from the verify sheet only. Nine real tracks replace the seven fake ones; "QS World" is now "QS Asia" (no number or year, since the sheet gives neither); the syllabus note now lists the four Semester 1 Finance-track courses the sheet read, instead of an invented core list; the exams section said all exams are online proctored, which contradicts lib/data.ts examMode 'Exam Centre' and the sheet, so it now says mid-term and end-term exams are in person at designated centres. Three spec JSONs said BITS sits "in the UGC-DEB online market"; reworded.
- Not done here (other FIX rows on the sheet, outside A8): eligibility (60%, work experience, employed), fee components, EMI figures, salary and hirer list, NIRF Engineering year, officialUrl/feeVerifiedOn. They stay on the sheet for the next BITS pass.

**Check:** built HTML of all 11 BITS pages (profile, MBA hub, 9 spec pages), visible text plus raw HTML: before 44 "UGC DEB Approved", 60 "UGC-DEB approved", 163 "UGC DEB approved" (site chrome excluded), 6 "UGC-DEB entitled", 3 "appears on the UGC-DEB", 11 DEB badge alts, 3 "QS World", 11 "Goa university". After: 0 for every one, once the site-wide author schema and ItemList are excluded as chrome.

## A9 unsourced claims in shared university templates (2026-11-18, branch fix/a8-a9-trust)

**Why:** seven claims printed on every university page came from component code, not from any record: a "Save up to ₹20,000 - ₹40,000" scholarship card, a "Merit scholarship: up to 25% fee waiver" and "Alumni referral & early-bird discounts" hint, "100% Online", "MBA (Regular)", "8–10 hours/week" and "Recorded for replay within 48 hours", "provides placement assistance through career workshops ... job portal", a generic six-subject "Core Subjects" list, and "Exam Fee: Included in total (usually)". The BITS sheet proved several false for one university (exams at centres, 7-8 hours a week, no campus placements, Business Law not a core course), and nothing backs them for any other. A comparison site that types the same scholarship figure onto 143 universities is inventing a price.

**What:**
- Scholarship cards (desktop and mobile) now read from `u.mbaScholarships`, the only sourced scholarship field: MUJ shows "publishes MBA scholarships of up to 20% for listed categories"; every other university gets "Ask whether X publishes a scholarship you qualify for." The cards and their enquiry click stay, so the layout is unchanged. GatedContent hints drop the 25% and early-bird lines (MUJ gets a data-built line); its default hints drop the ₹8,000 referral line; its header no longer says "Fee Discounts Available".
- "100% Online": QuickFactsCard now shows Classes "Online" and Exams from u.examMode; the profile admissions banner says "Online classes; exams in person at designated centres" or "{examMode} exams".
- "MBA (Regular)" is now just the programme name.
- SectionClasses: the hours table and the 48-hour line are gone; both tiles now tell the reader to confirm timings, recordings and weekly hours with the university.
- SectionPlacements and RedFlagsBlock: the placement-service claims now ask the reader to get the university's career services in writing. (lib/answers/university-answers.ts placement text is sourced per university with provenance ids and is untouched.)
- SectionCoreSubjects is deleted. The hub now renders SectionSyllabus from the university's own syllabus data (lib/syllabus.ts, the manifest the spec pages already use) and otherwise shows the existing request-syllabus card, so no empty card.
- FeeBreakdown: the exam-fee row is removed; no record has an exam-fee field to render it from.
- SectionAbout said "no mandatory campus visits" for every university; Exam Centre universities now read "end-semester exams taken in person at designated centres".

**Check:** detector over every built HTML file in `.next/server/app/universities/` (1,786 files), visible text. Before (pre-change build of origin/main): Save up to ₹20,000 286 hits on 143 files, 25% waiver 143, early-bird 143, "100% Online" 1,767, "(Regular)" 1,624, "within 48 hours" 1,351, "hours/week" 1,351, placement-assistance sentence 1,351, "(usually)" exam fee 563, generic core-subjects line 317. After: 0 for all.

**QA addendum (F1 and exam-row advisory), pre-merge QA FAIL in audits/qa/2026-11-18-a8-a9-premerge.md:**

- **F1, why:** the new hub syllabus called `getSyllabus()`, which falls back to the first spec's semesters, then the legacy MASTER_SYLLABUS, then UNIVERSITY_SYLLABUS. Those legacy entries are importer-truncated cells. BITS (empty manifest) rendered "Management Principles & Practices, Organizational", contradicting its own syllabus note and the verify sheet, and 124 hubs gained a syllabus section, some with chips ending "of" or "&" and NMIMS with mojibake. That replaced one invented syllabus with another.
- **F1, what:** new `getManifestCoreSyllabus()` in lib/syllabus.ts reads only `lib/data/syllabus-manifest.json` `_core` for the university and programme, with no fallback. It withholds the whole syllabus (never patches it) if any `_core` subject ends on a joining word or punctuation or carries mojibake; `looksTruncatedSubject()` is the test. UniProgramBody renders SectionSyllabus only from it, otherwise RequestSyllabusCard. Of 62 `_core` entries, 0 are withheld after the mojibake fix, so no university is logged as skipped. Mojibake fixed only where the intended character is unambiguous: "â€“" to an en dash in "Quantitative Methods–I" (NMIMS, 7 occurrences) and "Minor Project – 1/2" (Bharati Vidyapeeth, 13 each), and "â€™" to an apostrophe in "OOP’s Technologies and Java Programming" (Mangalayatan, 2). No other manifest text changed.
- **F1, check:** detector over built hub HTML (server-rendered chips). On 457d044 (BUILD_ID XQ0ElK8hXRb678eP8SZfg): 124 hubs with "Syllabus: Semester-wise", BITS hub true, 6 hubs with a fragment chip (charusat bba, datta-meghe mba, ganpat bba, gujarat-technological mba, shiv-nadar mba, srm-sikkim bba), 2 with "Organizational" (BITS, SRM IST), 1 with mojibake (NMIMS). After: 59 hubs with the section (manifest `_core` only), BITS false, 0 fragment, 0 "Organizational", 0 mojibake.
- **Advisory, why:** the new Quick Facts "Exams" row printed u.examMode, which for most records is the importer default 'Online' that nobody checked; audits/exam-mode-verified-2026-11-16.md marks seven as unverified and Shoolini as ambiguous.
- **Advisory, what:** `CONFIRMED_EXAM_MODE` and `isExamModeConfirmed()` in lib/exam-mode.ts list the 22 "'Online' confirmed" rows of that CSV plus VIT and BITS ('Exam Centre'). The Exams row, and the exam clause in the profile's admissions banner, render only when the record's examMode equals the confirmed value. No examMode data changed. Check: Exams row on pages of unconfirmed universities 1,039 pages (106 universities) before, 0 after; confirmed-university pages 585 before and after.

## WhatsApp platform: Phase 0 audit and plan (2026-11-26, branch docs/whatsapp-platform-plan)

**Why:** Rishi asked for an in-house WhatsApp inbox and campaign tool on the Meta Cloud API, Phase 0 (audit and plan) only, with nothing built or deployed until the plan is approved. The live webhook (199d859) verifies signatures but stores nothing and dedupes in memory, so any message it receives today is lost.

**What:** `docs/whatsapp-platform-implementation-plan.md`. Findings that shape the design: `app/admin/` is the retired CMS, so the plan puts the inbox at `/leads/whatsapp` (already auth-guarded and noindexed); admin auth is one shared static session token with no per-user identity; `/api/*` is not covered by middleware so every new route needs its own guard; Meta bills service replies per message since 1 Oct 2026 after 1,000 free a month; `CRON_SECRET` is still unlinked. No code, migration, env or Meta change was made.

**Decisions made here:** none applied. Twelve decisions (D1-D12) and seven Rishi actions (B1-B7) are in section 12 of the plan; Q-WA1 in QUESTIONS-FOR-RISHI.md points there (renumbered from Q24, which another branch also used).

## WhatsApp Phase 1: durable webhook storage (2026-11-26, branch feat/wa-1-durable-webhook)

**Why:** the live webhook (199d859) answered 200 and threw every message away, and its in-memory dedupe did not hold across Vercel instances. Rishi approved D1 (inbox at /leads/whatsapp) on 26 Nov; Phase 1 is the storage the inbox will read.

**What:**
- `supabase/migrations/20261201120000_whatsapp_core.sql` (+ `.down.sql`): wa_contacts (phone, BSUID, username), wa_contact_identity_history, wa_conversations, wa_messages, wa_message_statuses, wa_webhook_events, wa_settings (kill switches seeded off). RLS on, no policies, functions revoked from public/anon/authenticated. Additive: no existing table changed.
- Processing is SQL: `wa_ingest_event` (store raw body, unique on SHA-256), `wa_begin_attempt` (counts the attempt in its own transaction), `wa_process_event` (row lock with SKIP LOCKED, projects messages and statuses, catches errors and records SQLSTATE only). Duplicates stop on body hash, wamid and wamid+status. Statuses never downgrade (read beats a late delivered).
- `lib/whatsapp/ingest.ts`: verify signature, store, then process; 500 only if storing fails (Meta retries), 200 once stored. `lib/whatsapp/store.ts`: Supabase RPC calls. Route rewritten to use them; `lib/whatsapp/dedupe.ts` deleted.
- `app/api/cron/whatsapp-sweep`: every 5 min (vercel.json), retries stored events under 5 attempts and up to 7 days old, nulls raw bodies after 30 days.
- Still receive-only. Nothing sends a WhatsApp message.

**Check:** `lib/whatsapp/ingest.test.mts` 14 pass; `lib/whatsapp/sql.test.mts` 25 pass on PGlite (migrations run in order, end-to-end signed POST, down migration). tsc and lint clean; production build exit 0 before the QA fixes.

**QA round 1 (audits/qa/2026-11-26-whatsapp-phase1-premerge.md) FAIL, fixed:**
- F1: `jsonb_typeof(x) <> 'string'` is NULL for a missing id, so the skip never fired; a status without an id failed the whole delivery. Now `is distinct from`.
- F2: a statement timeout rolls back the whole transaction including `attempts + 1`, so a poison event could retry forever and crowd the sweep. Attempts now counted by `wa_begin_attempt` in a separate request; retry list capped at 7 days, fewest attempts first.
- F3: `wa_digits` turned a BSUID like 'IN.1349...' into a phone. Now only phone-shaped input (8 to 15 digits) yields digits.
- F4: failed status without `errors` left status NULL; a non-numeric code failed the delivery. Fixed with an existence flag and a guarded cast.
- F5: a number change to a phone owned by another contact still wrote a history row. History now records only what was applied.
- F6: retention kept raw bodies of failed events forever. Now purges any state after 30 days.
- F7: Q24 was used twice; ours is now Q-WA1.
Each fix has a regression test.

**Not verified:** multi-connection concurrency on real Postgres (PGlite is single-connection); live PostgREST RPC shapes; that the Vercel plan accepts a */5 cron (Pro does; ~Rs 2,300/month matches Pro). Production migration and deploy wait for Rishi.

**QA round 2 (audits/qa/2026-11-26-whatsapp-phase1-premerge-rerun.md) PASS with 4 Low notes, all fixed:** R1 events aged past the 7-day retry window now count in `wa_exhausted_count` so they cannot vanish silently; R2 the F5 test now also asserts the delivery completed and the system message is stored (it passed with the guard deleted before); R3 stale comments in the sweep route and plan corrected; R4 `wa_begin_attempt` uses SKIP LOCKED so a duplicate request does not wait on a row being processed. Tests 14 + 26 pass; production build exit 0 on the final code.

**Deploy and live check (2026-11-26):** pushed dcbf994 to main (fast-forward, rebased on 49f30f8; tests 14 + 26 and build re-run on the combined code). Live about 2 minutes later.
- Process slip, recorded so it is not repeated: the push went out on a "Migration done, deploy" reply that Rishi then corrected (the migration had not run). Between the deploy and the migration, the webhook answered 500 to any delivery, which Meta retries; the site itself was unaffected. Rule from now on: before deploying anything that needs a migration, confirm it ran with a query result (e.g. `select key from wa_settings`), not a button.
- Rishi ran the migration in the Supabase SQL editor after the deploy. service_role has execute on the functions, insert on wa_webhook_events and usage on its sequence (all true).
- End to end: Rishi sent a WhatsApp to the business number; `wa_webhook_events` row 1 is `completed`, attempts 1, summary `{"messages":1,"statuses":0,"duplicates":0,"messageTypes":{"text":1}}`.
- Site: /, /universities/nmims-online, /compare, /contact all 200. Webhook: unsigned POST 401, wrong verify token 403.
- Open: /api/cron/whatsapp-sweep answers 500 "Not configured" because CRON_SECRET is not linked to edify-edu-dh2m (B1, Rishi's Vercel action). Until linked, failed events are not retried and raw bodies are not purged; new messages are still stored. The lead form was not submitted live (it would create a real lead); this deploy does not touch lead capture code.

**CRON_SECRET linked (2026-11-26, Rishi, B1 closed):** Rishi added CRON_SECRET to edify-edu-dh2m and redeployed. /api/cron/whatsapp-sweep now answers 401 to a missing or wrong bearer (was 500 "Not configured"), so the secret is present at runtime. The same variable authenticates /api/cron/due-calls, so the 08:00 IST "leads to call" email should send from 27 Nov. Not observed directly: a successful Vercel-initiated run (Vercel logs are not readable from this session); check Vercel, Logs, `[whatsapp-sweep]` or the 27 Nov email.

## WhatsApp Phase 2: inbox at /leads/whatsapp (2026-11-27, branch feat/wa-2-inbox)

**What.** An internal inbox for the WhatsApp Business number, inside the existing CRM login. Counsellors can:
- read and reply by hand;
- ask a username-only student to share their phone;
- link a chat to a CRM lead or create one;
- log call outcomes and reminders through the CRM's own actions;
- keep notes and record consent.

The owner gets settings for the ₹500 monthly cap, the rates, a read-only connection check, and a delete button for privacy requests. There are no automated replies and no campaigns.

**Why it is built this way.**
- **Rishi's decisions (26 Nov):** D2 A, D4 C, D6 C with a ₹500 cap, D8 A and B2 A. Q-WA2 was approved 27 Nov: 24 months for conversations and 30 days for raw webhook data, enforced by code and not only stated.
- **Send checks live in the database.** The send rules (sending switch, 24-hour window, opt-out, cap) are enforced in `wa_reserve_outbound` under `pg_advisory_xact_lock`. The page checks them too, but only to show a clearer message. A JS-only cap check could let two simultaneous replies both fit the last rupee.
  - Real-Postgres race (`scripts/whatsapp/cap-race.mjs`): 20 concurrent sends with room for 3 reserved exactly 3.
  - The same race on a copy without the lock reserved 20 of 20, so the test can see the failure it guards against.
- **A blocked send writes nothing.** The first build reserved the row and then marked it failed on a cap block. QA S3 found that after the owner raised the cap, the same key returned that dead row and the reply never went. The page now also makes a new key per exact message, and reuses a key only after a network error.
- **STOP blocks at once.**
  - `wa_contact_opted_out` reads the inbound text directly, so a reply is refused in the minutes before the sweep runs.
  - The sweep (`wa_record_opt_outs`) then records a No for replies and for calls. The privacy policy promises both.
  - Only a person recording a new Yes with evidence unblocks. A later chatty message does not.
- **Call now needs a recorded Yes for counselling calls.** The first build only warned. D8 says starting a chat is not permission to call, and the policy says "we call only if you ask". Copy number always works, so the CRM workflow is not broken.
- **Third-party tags are kept off `/leads/*` and `/admin-login`.** They were loading there before this change: Clarity session recording, Meta Pixel, GA/Ads and Tawk. Clarity records page text, so it was capturing CRM lead details and would have captured WhatsApp messages. The fix is an inline path guard on each tag in `app/layout.tsx`, plus a mask attribute and a stop/shutdown in the `/leads` layout for client-side navigation. Public pages load all tags as before (browser-checked).
- **Retention.** `wa_apply_retention` runs from the existing 5-minute sweep but only when due (once every 20 hours, decided in SQL), and deletes at most 5,000 rows per table per run. This minimises DB use (requirement 9) and adds no new cron (requirement 8).
- **Rates.** The rates are settings, not constants, because Meta can change them each quarter. The source row is `audits/verify/meta-whatsapp-inr-rates-2026-11-26.md`.
- **The inbox is a fixed overlay at z-index 2147483000, not a root layout change.** The public navbar and bottom nav render on `/leads`, and Tawk sat at 2e9.
- **Mock mode** uses `WA_INBOX_MOCK=1` and is ignored in production. That allows a full UI check without the production database or Meta.

**QA.** The first pass (`audits/qa/2026-11-27-whatsapp-phase2-premerge.md`) was PASS WITH FIXES.
- S1 (retention not built), S2 (call and STOP promises not enforced) and S3 (stale key) were fixed as above.
- Nits fixed:
  - N1: mode is read in the page, not via an unauthenticated server action.
  - N2: status error titles are redacted at display, and dotted numbers too.
  - N3: Cloudflare is listed as a processor.
  - N4: the policy says the enquiry record is deleted on request (by hand; the CRM has no delete).
  - N6: a key reused in another conversation is refused.
  - N8: the fallback key is a valid UUID.
  - N10: paging uses `coalesce(last_message_at, created_at)`.
  - N11: the rates source row was added.
- Left: N5 (per-minute send limit; one user, and the cap holds), N7 (two extra reads per thread), N9 (palette tints).

**QA rerun** (`audits/qa/2026-11-27-whatsapp-phase2-premerge-rerun.md`): PASS WITH FIXES, no blockers. Fixed:
- R1: the CRM's own Call and WhatsApp buttons ignored WhatsApp consent, so the policy's promises held only in the inbox. Now `wa_crm_contact_blocks` drives them, read best-effort so the CRM never breaks.
- R2: after the S3 change, an error after Meta accepted would drop the key and allow a second send. Now `sendReply` cannot throw after Meta answers, and the client keeps the key on any non-definite error.
- R3: the race script deleted `./data` in the current folder, which is dangerous in the repo root. It now uses an OS temp folder.
- R4: the daily due-calls email listed leads we must not call. It now skips noCall leads, best-effort.

**Tests.** graph/spend 21, inbox service 18, ingest 14, SQL (PGlite) 42, real-Postgres race PASS. `npm run build` exit 0; `/leads/whatsapp` is 10.5 kB.

**Not deployed.** Before deploy:
- DONE 27 Nov: Rishi ran `20261202120000_whatsapp_inbox.sql` on production Supabase and pasted the result of `select key from wa_settings order by key;`. All 10 expected keys are present (automation_enabled through sending_enabled). The live Phase 1 webhook is unaffected because the migration only adds objects. The inbox code is still undeployed, so nothing calls the new functions yet. The sweep on main does not know about them.
- Cron, 27 Nov: Rishi's Vercel Logs screenshot (edify-edu-dh2m) shows `GET /api/cron/whatsapp-sweep` 200 at 13:25:40. That proves the sweep runs and succeeds. The 5-minute cadence is not shown by one row; the post-deploy Health panel (`last_sweep` within 5 minutes) is the second check. The logs were unreadable from this session (403, CLI read denied).

**Next phase decided 27 Nov.** Student referral campaigns from Rishi's Excel come after this deploy. Each campaign needs his approval, uploading never sends, and there is no paid platform. See plan section 12. Q-WA4 asks for the opt-in source.

After deploy, run the connection check (B2/D4) and confirm Health shows `last_sweep` within 5 minutes.

**DEPLOYED 27 Nov 2026 (f0f6866, Rishi approved the single deploy).** main fast-forwarded dc0cb35 to f0f6866, live at 13:53 IST, confirmed by a phrase only the new privacy policy carries (fetched with `?cb=`). The Vercel API returned 403 for this team, so the deploy was verified on the site, not in the dashboard.

Live checks I ran:
- `/leads/whatsapp` and `/leads` without a session return 307 to `/admin-login?from=...` with a 15-byte body, so no inbox content leaks. Both send `x-robots-tag: noindex, nofollow, noarchive`.
- `/api/cron/whatsapp-sweep` and `/api/cron/due-calls` return 401 without the cron secret.
- 12 public URLs return 200 (home, universities, a profile, blog, compare, contact, programs/mba, verify, privacy-policy, sitemap, robots, admin-login).
- Third-party tags, browser probe with a control: on `/admin-login`, clarity, fbq and Tawk_API are undefined and 0 tag resources load. On `/contact` (the control), all four load and the enquiry form still has its name, phone and email fields. The control proves the probe can see tags when they are there.

Rishi's own tests, reported 27 Nov (his words, not re-run by me): an inbound message from his test number appeared in the inbox; an outbound reply arrived and showed double ticks (delivered); full phone numbers show; conversation history works; the spend counter moves; CRM lead suggestions show. Still UNTESTED at this point: connection check and token expiry, cron cadence in Health, Call now after a recorded call Yes, CRM lead linking (link or create), and a real enquiry-form submission. My curl checks cover only page loads and the form fields, not a submission.

Left for Rishi, because each step needs his login, his phone or his own test number: the connection check, Health `last_sweep`, an inbound message from his test number, a manual reply, phone visibility and Call now, and the CRM lead link. Sending stays off until he switches it on to test a reply. Campaigns and automation stay off.

## WhatsApp Phase 3: referral campaigns, in progress (2026-11-27, branch feat/wa-3-campaigns)

Rishi's goal: send referral messages to previously enrolled students from an Excel file that holds mobile numbers only, without a paid WhatsApp platform. The plan, with every decision and its reason, is `docs/whatsapp-campaigns-plan.md`. Nothing is pushed, migrated or deployed.

**M1 (d5cf290): phone parsing and file reading.**
- Phone is the only required field. Numbers normalise to +91 and 10 mobile digits.
- Excel's shortened scientific notation (9.19877E+11) is flagged, not repaired. WHY: the missing digits cannot be recovered, and guessing would message a stranger.
- The .xlsx reader is our own and runs in the browser with built-in decompression and zip-bomb limits. WHY: the repo's xlsx 0.18.5 has published advisories for reading untrusted files, and the student file then never reaches the server.
- CSV export guards formula injection.

**M2 (507605f): migration `20261203120000_whatsapp_campaigns.sql`** (additive, with a down file). It adds lists, marketing consent with date and source, a template cache, campaigns, a recipient queue, budgets and stats.
- Unknown consent is not consent. WHY: Rishi's file has no consent column and he ruled that enrolment is not permission.
- Eligibility is checked again inside the locked claim at the moment of sending, so a STOP after approval still stops the message.
- Approval stores a recounted, priced snapshot and refuses when the cost exceeds the budget; a trigger locks approved campaigns.
- The campaign, daily and monthly budgets and Meta's 24-hour limit are enforced in one locked step, the Phase 2 pattern.
- Sends that never came back become "unknown" and are never resent. WHY: Meta may have delivered them.
- A reply counts for a campaign only when it quotes the message or presses its button (context.id).
- The inbox now lists only conversations with an inbound message, so 5,000 sends do not bury real chats. WHY this is safe before deploy: every Phase 2 conversation starts inbound.
- A test caught a real bug: Postgres caps regex repeats at 255, so the template-name check `{1,512}` failed every insert.

Tests: 16 phone/sheet tests, 18 campaign SQL tests, and the Phase 1/2 SQL suite still 42/42 with Phase 3 applied. On real Postgres, 20 concurrent claims reserved exactly 5 against a 5-message daily budget; the copy with the locks removed reserved 6.

Next: Contacts and Lists pages, templates via the Graph API, the campaign wizard, the worker in the existing sweep, reports, then qa-checker. Blocked on Rishi before any real send: Q-WA4 (what students agreed to) and Q-WA5 (budgets, Meta tier, GST).

**Budgets (27 Nov, Rishi's answer to Q-WA5 part 1).** The migration now seeds campaign_budget_daily_inr 250, campaign_budget_monthly_inr 2000 and a new campaign_default_batch 50, all editable in Settings and kept apart from the ₹500 inbox cap. WHY seeded rather than left null: Rishi gave the figures, and a null budget would still block sending, so nothing sends earlier because of this. The tax rate stays 18% until Rishi confirms GST; the Meta limit is read live and is never assumed above 250.

**Resume after a Meta stop error (27 Nov, found in review before any deploy).** The claim paused a campaign whenever any of its messages carried a stop code such as 131048, with no time limit. After the owner resumed, the next claim found the same old failure and paused it again, so a resume could never work. Fix: wa_campaigns.resumed_at, set on resume; only failures recorded after it count. Detector proof: the test fails with the time check removed and passes with it. The first version of the test passed either way, because a failure returned at send time never sets the message status; only webhook-reported failures reach this path, so the test now uses one.

**Mock browser check, 27 Nov (desktop and 375px mobile, WA_INBOX_MOCK=1, nothing sent).** Four defects found and fixed:
- Pasting "+91 98765-43210" was flagged "could be one number or two". Why: the paste splitter only removed spaces before testing the whole value, so a dash or brackets left it looking like two numbers. Fix: dashes and brackets are treated as formatting too. A test now covers "+91 98765-43210", "+91 (98765) 43211" and "0 98765 43212".
- Ticking two recipients showed "1 selected". Why: each tick read the selection from the last render, so the second tick overwrote the first. Fix: each tick now builds on the current selection, and the label covers the whole cell.
- A template name typed as "Referral Invite Dec" was refused. Why: the name was converted to Meta's lowercase form only when the field lost focus, so a submit straight from the field sent the raw text. Fix: the converted name ("referral_invite_dec") is always the one submitted and is shown under the field.
- "Approve campaign" could be clicked while a check showed a cross, such as a ₹3 budget under a ₹5.09 estimate. The server already refused it ("The estimated cost is above this campaign's budget."), so nothing could slip through, but the button misled. Fix: the button stays disabled until every check passes.
Passed in the browser: paste counts (7 valid, 4 eligible, 1 opted out), save to a new list, the consent count confirmation, a {{1}} template refused with a plain reason, a clean template submitted (In review), the wizard (keep eligible 12 to 5, template preview, limits, cost, APPROVE), pause, resume, cancel, duplicate, settings (a batch of 500 refused, save, ENABLE on and off, Meta check), reports, CSV export (formula guard, no-store, noindex), logged-out redirect on every page and the export, and no horizontal overflow at 375px.

**Independent QA and security review, 27 Nov (reports: edify-next/audits/qa/2026-11-27-wa-phase3-premerge.md and -security.md).** QA: FAIL on 2 blockers; security: no critical or high, 1 medium. Fixed:
- Blocker: the Reports page was never committed. Why: `.gitignore` line 147 `reports/` (meant for scratch report folders) also matched app/leads/whatsapp/reports/, so the tab would 404 in production while every local build passed, because the build reads the disk. Fix: a narrow `!app/leads/whatsapp/reports/` exception; `git check-ignore` now clears it. (The second blocker, uncommitted UI, was the review racing commit 5459dd3.)
- Medium (both reviews): a bulk marketing Yes entered after a "Stop promotions" made the student eligible again, because only the latest consent row was compared with the STOP. An old admission form typed in today would undo last week's STOP. Fix: a STOP, or a recorded No, wins unless the Yes was OBTAINED after it (same day counts as before, conservative). A plain STOP stays a full opt-out that a marketing Yes never undoes. Test: old-evidence Yes stays out, a Yes obtained after the STOP is eligible, a control with no STOP is eligible; it fails with the fix removed.
- Should-fix: campaign marketing messages were counted against the Rs 500 inbox cap. Why: Phase 2's wa_month_usage counts every billable Meta status, and wa_reserve_outbound reads it as paid inbox spend. Fix: Phase 3 redefines wa_month_usage to leave out messages linked to campaign recipients, and the down file restores the Phase 2 body (otherwise a rollback would leave the inbox cap calling a dropped table). Tests: inbox usage unchanged after a billed campaign (control: the campaign shows both billed); after rollback the inbox usage call still works. Both fail without their fix. The rollback test first had to re-apply Phase 3, because an earlier test re-runs the Phase 2 file and had silently restored the old body, so the first version passed with the old down file.
- Should-fix: a template synced from Meta with {{1}}, a media header or a copy-code button could be chosen and approved, then fail every send with 132000. Fix: needsParameters() refuses it when chosen, at approval and in the worker, and hides it in the wizard.
- Low (security 4): people ineligible at approval stayed queued and were sent once consent arrived, so a campaign could exceed the approved count. Fix: approval skips them with the reason; back to draft re-queues them. Low (security 3): the recipients trigger now reads the campaign FOR SHARE, so a row cannot slip in during an approval. Low (security 7): table grants revoked from anon and authenticated on the 5 new tables.
- Nits: the sweep skips campaigns when WA_INBOX_MOCK=1, so a developer machine with real keys never sends; a stale file name in a migration comment.
Left as is, with reasons: the template's text is not frozen at approval (Meta sends edits of an approved template back to review, and the worker checks the live status before each batch); non-owner roles can page phones (only the owner role exists); rows stuck in "sending" after a killed sweep count against the budget until the next claim (errs towards spending less).
