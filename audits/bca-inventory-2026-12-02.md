# BCA page inventory and copy audit, 2 Dec 2026

Read-only audit of every BCA page on edifyedu.in. Nothing in the site was changed. Data comes from `lib/` helpers evaluated with `npx tsx` against branch `claude/bca-enrichment-8ae5aa` (049ab928). The five live pages were fetched with `?cb=1202` on 2 Dec 2026.

## Scope in numbers

- **57** universities carry `BCA` in `u.programs`. **49** hubs are indexed. **8** are noindex: Hindustan, Assam Don Bosco, Jamia Hamdard, Graphic Era, Madurai Kamaraj, Mumbai, Mody and SAGE.
- **142** spec pages: **107** indexed and **35** noindex. None of them has a spec content JSON (`lib/data/page-content/*-bca-*.json` = 0), so every spec page renders the generic fallback branch of `UniSpecBody`.
- **Fee on 19 of 57 hubs.** The other 38 print the counsellor line.
- **Eligibility on 0 of 57 hubs and 0 of 142 spec pages.** No BCA record has `pd.eligibility`, and `programmeEligibility()` (`lib/seo/display-guards.ts:89-97`) only falls back to `u.eligibility` for MBA. Sourced BCA eligibility already sits unrendered in **31** profile files. The comment at `lib/university-profiles.ts:556` says "the hub already prints them from lib/data.ts". That is false for BCA.
- **Syllabus on 0 of 57 hubs.** `lib/data/syllabus-manifest.json` has no `bca` key, so every hub shows `RequestSyllabusCard`. **17** spec pages show legacy `MASTER_SYLLABUS` (`lib/content.ts:3681-3950`). Those pages are broken (section 2B).
- **Exam mode shown on 23 of 57.** The other 34 print a counsellor line.
- **Hirer lists:** **45** BCA records carry `topCompanies`, and all of them render as "Top Hiring Companies" with no source. **18** share the identical list `TCS, Infosys, Wipro, HDFC Bank`.
- **MBA roles:** **16** BCA records carry `Management Trainee, Business Analyst, Operations Executive`.
- **"General Management" specialisation:** **13** BCA records list it. Its spec page prints MBA General Management copy.
- **Hub content JSON** exists for 7 hubs. Six are the "newly recognised" stubs. The seventh is GLS, which has full sections. Profile `programmes.BCA` exists for 39 universities.

## 1. Inventory table

Legend for the Flags column:
- **T4 hirers**: the identical `TCS, Infosys, Wipro, HDFC Bank` list.
- **MBA roles**: Management Trainee, Business Analyst, Operations Executive.
- **GM spec**: "General Management" listed as a BCA specialisation.
- **junk hirer chip**: a non-company string rendered as a hirer, such as "Not mentioned", "Startups" or "830+ recruiters".
- **6-spec clone**: the identical 6-spec set and hirer list on 6 universities.

In the Eligibility column, "profile has it" means `data/university-profiles/<id>.json` holds a sourced BCA eligibility value that no template renders. Exam "Online" means confirmed in `lib/exam-mode.ts`.

| University id | Hub indexed | Spec pages (noindex) | Fee shown on hub | Specs (lib/data.ts) | Eligibility shown | Exam mode shown | NAAC | Syllabus source | Profile programmes.BCA | Hub JSON | Flags |
|---|---|---|---|---|---|---|---|---|---|---|---|
| jain-university | Y | 5 | none (counsellor line) | Computer Science & IT; Data Science; Cyber Security; Artificial Intelligence; Cloud Computing | none | Online | A++ | request card only | yes | no |  |
| amity-university | Y | 8 | ₹1,75,000 | Computer Applications; Computer Applications – Data Science; Computer Applications – Financial Technology & AI | none | Online | A+ | request card only | yes | no |  |
| lovely-professional-university | Y | 4 | ₹1,11,360 lump sum; ₹1,22,400 semester-wise (₹20,400 × 6 semesters) | Cyber Security; Data Science; Full Stack Web Development | none (profile has it) | Online | A++ | request card only | yes, elig sourced | no |  |
| dayananda-sagar-university | Y | 1 | none (counsellor line) | General Management | none (profile has it) | Online | A+ | request card only | yes, elig sourced | no | T4 hirers, MBA roles, GM spec |
| dy-patil-university | Y | 5 | ₹1,32,000 | Web Development; Data Science; Cloud Technology & Information Security; Artificial Intelligence; Full Stack Development | none | counsellor line | A++ | request card only | no | no |  |
| upes | Y | 3 | ₹1,50,000 | New Age Technology; Cloud Computing & Cyber Security; Data Analytics | none (profile has it) | Online | A | request card only | yes, elig sourced | no | junk hirer chip |
| parul-university | Y | 1 | ₹1,10,000 | General | none (profile has it) | Online | A++ | request card only | yes, elig sourced | no |  |
| amrita-vishwa-vidyapeetham | Y | 2 | none (counsellor line) | Artificial Intelligence and Data Science; General (Computer Applications) | none (profile has it) | Online | A++ | request card only | yes, elig sourced | no | T4 hirers, MBA roles |
| mangalayatan-university | Y | 1 | none (counsellor line) | General | none (profile has it) | Online | A+ | legacy MASTER_SYLLABUS on spec pages; hub: request card | yes, elig sourced | no | junk hirer chip |
| shoolini-university | Y | 5 | none (counsellor line) | Web Development; Data Science; Cloud Technology & Information Security; Artificial Intelligence; Full Stack Development | none (profile has it) | counsellor line | A+ | request card only | yes, elig sourced | no |  |
| manipal-university-jaipur | Y | 7 | ₹1,44,000 | General Management; Data Science and Analytics; Cloud Computing; Cyber Security; Full Stack Software Development; Agentic AI & Intelligent Systems; Generative AI and Intelligent Application | none (profile has it) | Online | A+ | request card only | yes, elig sourced | no | GM spec |
| galgotias-university | Y | 2 | ₹83,200 | General Management; Elective-based | none | Online | A+ | request card only | yes | no | GM spec, junk hirer chip |
| symbiosis-university | Y | 1 | ₹1,57,500 | General Management | none (profile has it) | Online | A++ | request card only | yes, elig sourced | no | GM spec |
| yenepoya-university | Y | 4 (4) | none (counsellor line) | Data Science and Artificial Intelligence; Computer Science and IT; Cloud Computing and Cyber Security; Animation and Graphic Design | none | Online | A+ | request card only | yes | no |  |
| sharda-university | Y | 1 | none (counsellor line) | General Management | none (profile has it) | counsellor line | A+ | legacy MASTER_SYLLABUS on spec pages; hub: request card | yes, elig sourced | no | T4 hirers, MBA roles, GM spec |
| vignan-university | Y | 1 | ₹1,21,000 | Data Science | none | counsellor line | A+ | request card only | yes | no |  |
| kl-university | Y | 4 | none (counsellor line) | Cloud Technology & Information Security; Data Science; Artificial Intelligence; IoT (Internet of Things) | none (profile has it) | Online | A++ | legacy MASTER_SYLLABUS on spec pages; hub: request card | yes, elig sourced | no |  |
| chandigarh-university | Y | 1 | ₹1,77,000 | General Management | none | Online | A+ | request card only | no | no | T4 hirers, MBA roles, GM spec |
| vtu | Y | 2 (1) | none (counsellor line) | Data Analytics; Data Science | none | counsellor line | B+ | request card only | no | no | T4 hirers, MBA roles |
| integral-university | Y | 1 | ₹75,300 | General Management | none | Online | A+ | legacy MASTER_SYLLABUS on spec pages; hub: request card | no | no | T4 hirers, MBA roles, GM spec |
| manav-rachna | Y | 2 | none (counsellor line) | Cyber Security; Data Science and Big Data Analytics | none (profile has it) | Online | A++ | request card only | yes, elig sourced | no | T4 hirers, MBA roles |
| karnataka-state-open-university | Y | 1 | none (counsellor line) | Computer Applications | none | counsellor line | A+ | request card only | no | no | T4 hirers, MBA roles |
| hindustan-institute-technology | **N** | 0 | none (counsellor line) | (none) | none (profile has it) | counsellor line | A+ | request card only | yes, elig sourced | no |  |
| guru-ghasidas-vishwavidyalaya | Y | 1 | none (counsellor line) | Computer Science and IT | none | counsellor line | A++ | request card only | no | no | T4 hirers, MBA roles |
| dr-babasaheb-ambedkar-open-university | Y | 1 | none (counsellor line) | General Management | none (profile has it) | counsellor line | A++ | legacy MASTER_SYLLABUS on spec pages; hub: request card | yes, elig sourced | no | T4 hirers, MBA roles, GM spec |
| marwadi-university | Y | 1 | ₹79,000 | Computer Applications | none (profile has it) | counsellor line | A+ | request card only | yes, elig sourced | no | T4 hirers, MBA roles |
| pp-savani-university | Y | 1 | ₹1,00,000 | Computer Applications | none (profile has it) | counsellor line | A+ | request card only | yes, elig sourced | no | T4 hirers |
| university-of-mysore | Y | 1 | none (counsellor line) | General Management | none | counsellor line | A | legacy MASTER_SYLLABUS on spec pages; hub: request card | no | no | T4 hirers, MBA roles, GM spec |
| gujarat-university | Y | 1 | none (counsellor line) | Computer Applications | none (profile has it) | counsellor line | A+ | request card only | yes, elig sourced | no | T4 hirers |
| charusat-university | Y | 1 | none (counsellor line) | General Management | none | counsellor line | A+ | legacy MASTER_SYLLABUS on spec pages; hub: request card | no | no | T4 hirers, MBA roles, GM spec |
| gls-university | Y | 4 (2) | none (counsellor line) | AI & Machine Learning; Cyber Security; Data Science | none | counsellor line | A+ | request card only | no | yes | junk hirer chip |
| maharishi-markandeshwar-university | Y | 1 | none (counsellor line) | General Management | none | counsellor line | A++ | legacy MASTER_SYLLABUS on spec pages; hub: request card | no | no | T4 hirers, MBA roles, GM spec |
| vivekananda-global-university | Y | 4 | none (counsellor line) | General; UX Design; Data Science; Cloud Technology and Information Security | none (profile has it) | Online | A+ | request card only | yes, elig sourced | no | T4 hirers, MBA roles |
| uttaranchal-university | Y | 1 | ₹1,20,000 before scholarship; ₹1,02,000–₹1,08,000 after scholarship (one-time or semester-wise) | General | none (profile has it) | Online | A+ | request card only | yes, elig sourced | no |  |
| sgt-university | Y | 4 (3) | ₹1,39,000 | AI & Machine Learning; Cyber Security; Data Science | none (profile has it) | counsellor line | A+ | request card only | yes, elig sourced | no | junk hirer chip |
| shobhit-university | Y | 1 | none (counsellor line) | General Management | none | counsellor line | A | legacy MASTER_SYLLABUS on spec pages; hub: request card | no | no | T4 hirers, MBA roles, GM spec |
| bharati-vidyapeeth-university | Y | 4 | ₹1,29,000 | Data Analysis; Information Security; Data Science; Information Systems | none (profile has it) | Online | A++ | legacy MASTER_SYLLABUS on spec pages; hub: request card | yes, elig sourced | no | junk hirer chip |
| assam-don-bosco-university | **N** | 1 | none (counsellor line) | Computer Science and Information Technology | none (profile has it) | counsellor line | A | legacy MASTER_SYLLABUS on spec pages; hub: request card | yes, elig sourced | no | junk hirer chip |
| savitribai-phule-pune-university | Y | 1 | ₹1,31,160 | General | none | counsellor line | A++ | request card only | yes | no |  |
| srm-university-sikkim | Y | 3 (3) | none (counsellor line) | General Management; Artificial Intelligence & Machine Learning; Data Science | none (profile has it) | counsellor line | A+ | request card only | yes, elig sourced | no | GM spec |
| srm-institute-science-technology | Y | 2 (2) | none (counsellor line) | Data Science; Data Analytics | none (profile has it) | counsellor line | A++ | request card only | yes, elig sourced | no | junk hirer chip |
| gla-university | Y | 3 | ₹99,800 | Computer Applications; Computer Applications – Data Science; Computer Applications – Financial Technology & AI | none (profile has it) | Online | A+ | request card only | yes, elig sourced | no |  |
| jamia-hamdard | **N** | 6 (3) | none (counsellor line) | Data Science; Web Development; Cloud Computing; Cybersecurity; AI & ML; Mobile Development | none (profile has it) | Online | A+ | request card only | yes, elig sourced | no | 6-spec clone |
| graphic-era-university | **N** | 6 | none (counsellor line) | Data Science; Web Development; Cloud Computing; Cybersecurity; AI & ML; Mobile Development | none | counsellor line | A+ | request card only | yes | no | 6-spec clone |
| madurai-kamaraj-university | **N** | 0 | none (counsellor line) | (none) | none | counsellor line | A++ | request card only | no | no |  |
| university-of-mumbai | **N** | 0 | none (counsellor line) | (none) | none | counsellor line | A++ | request card only | no | no |  |
| chhatrapati-shahu-ji-maharaj-university | Y | 6 (5) | none (counsellor line) | Data Science; Web Development; Cloud Computing; Cybersecurity; AI & ML; Mobile Development | none (profile has it) | Online | A++ | request card only | yes, elig sourced | no | 6-spec clone |
| mats-university | Y | 7 (6) | ₹90,000 course fee, ₹30,000 × 3 years (2025-26 fee structure) | Data Science; Web Development; Cloud Computing; Cybersecurity; AI & ML; Mobile Development | none | counsellor line | A+ | request card only | no | no | 6-spec clone |
| mody-university | **N** | 6 | none (counsellor line) | Data Science; Web Development; Cloud Computing; Cybersecurity; AI & ML; Mobile Development | none | counsellor line | A+ | request card only | no | no | 6-spec clone |
| sage-university | **N** | 6 (6) | none (counsellor line) | Data Science; Web Development; Cloud Computing; Cybersecurity; AI & ML; Mobile Development | none | counsellor line | A+ | request card only | no | no | 6-spec clone |
| ignou | Y | 1 | none (counsellor line) | Computing & Information Technology Foundation | none (profile has it) | counsellor line | A++ | request card only | yes, elig sourced | no | junk hirer chip |
| dr-br-ambedkar-university | Y | 1 | none (counsellor line) | General | none (profile has it) | counsellor line | A+ | request card only | yes, elig sourced | yes |  |
| mohan-babu-university | Y | 1 | none (counsellor line) | General | none | Online | none | request card only | yes | yes |  |
| swami-rama-himalayan-university | Y | 1 | none (counsellor line) | General | none (profile has it) | counsellor line | A+ | request card only | yes, elig sourced | yes |  |
| ajeenkya-dy-patil-university | Y | 1 | none (counsellor line) | General | none | counsellor line | none | request card only | no | yes |  |
| silver-oak-university | Y | 1 | none (counsellor line) | General | none (profile has it) | counsellor line | none | request card only | yes, elig sourced | yes |  |
| srinivas-university | Y | 1 | none (counsellor line) | General | none | counsellor line | none | request card only | no | yes |  |
Notes on the table:
- **CSJMU conflicts with its own profile.** `lib/data.ts` says exam mode Online (confirmed). The CSJMU profile, sourced from the university PPR PDF, says "End-semester evaluation through offline examination". Check this before any exam copy changes.
- **Profile exam data that no template uses:** sourced exam data exists in profiles for IGNOU (assignments plus term-end exam), Amrita, GLA, LPU, Gujarat, Jamia, DSU, SSODL (30% internal, 70% external), Uttaranchal, MBU, SRHU, Hindustan and BAOU (30% continuous).
- **Spec sets to verify on the official portals:**
  - The 13 "General Management" BCA records.
  - The 6-spec clone (Jamia, Graphic Era, CSJMU, MATS, Mody and SAGE).
  - GLS and SGT, which carry identical specs and hirers (known clone).
  - IGNOU's only "specialisation", "Computing & Information Technology Foundation". It reads like a misparsed course name.

## 2. What each page renders, block by block

Ratings:
- **GOOD**: sourced and specific to this university.
- **TEMPLATED**: the same words on every university.
- **UNSOURCED**: a factual claim with no data behind it.
- **FABRICATION RISK**: invented employers, salaries, placement figures or ranks.

### 2A. BCA hub: `app/universities/[id]/bca/page.tsx` -> `components/UniProgramBody.tsx`

| # | Block (render order) | Source | Rating | Exact string / note |
|---|---|---|---|---|
| 0 | Head: title, description, keywords | `bca/page.tsx:52-69` | TEMPLATED | With no fee, the description says `Fee structure verified by our counsellor.` (`:62`), which is not a fact. The keywords include `online BCA placements` and `online BCA reviews` (`:66-67`), but the page has neither. |
| 1 | `EducationalOccupationalProgram` + BreadcrumbList | `bca/page.tsx:91-139` | issue | `SchemaBlock` also emits a `Course` and a second BreadcrumbList. Live MUJ, IGNOU and VGU carry **2 BreadcrumbList and 2 programme entities**. |
| 2 | H1 | `UniHero.tsx:66` | TEMPLATED | `Online BCA {year}: Fees, Placement, Syllabus & Reviews`. 38/57 have no fee, 57/57 have no syllabus, and none have placement data or reviews. |
| 3 | Hero sub line | `UniHero.tsx:96` + `pd.careerOutcome` | UNSOURCED | `UGC DEB approved BCA from {name}, recognised for corporate hiring.` sits on 40 records (`lib/data.ts:540, 698, 825, 962 ... 7933`). The Excel importer generated it (`app/admin/excel-import/page.tsx:382`). |
| 4 | Stat tiles (fee, duration, NAAC, NIRF) | `getExactFee`, `pd.duration`, `u.naac` | GOOD | Eligibility tile never renders, because there is no programme eligibility. |
| 5 | NAAC warning | `NaacGradeWarning` | GOOD | Fires for VTU (B+). |
| 6 | TL;DR, UGC-DEB section | content JSON | GOOD | 7 hubs only. |
| 7 | ApprovalBadges + verify link | `u.approvals`, Supabase | GOOD/issue | IGNOU BCA shows an `AICTE Tech Council` badge from the university-level `u.approvals`. |
| 8 | Highlights | `UniHighlights` + profile `highlights` | GOOD | About 30 hubs, each with a source URL. |
| 9 | Programme Overview | `SectionAbout.tsx:140-151` | TEMPLATED + UNSOURCED | Detail below this table. |
| 10 | Video | `lib/videos.ts` | issue | MUJ BCA shows `Watch: Our Manipal University Jaipur Online MBA Video Review`. |
| 11 | Eligibility + Good fit / Not ideal | `SectionWhoCanApply.tsx:31-35, 43-54` | wrong programme + gap | Detail below this table. |
| 12 | Class Schedule and Delivery | `SectionClasses.tsx:17-21` | TEMPLATED / UNSOURCED | `Lecture recordings, study materials, assignments, and discussion forums on the university LMS portal.` (`:19`). `Any device with a stable internet connection. Mobile apps available for on-the-go learning.` (`:21`) |
| 13 | Exams and Evaluation | `SectionExams.tsx:21-47` | mixed | Mode is GOOD where confirmed, and the counsellor line on 34. `Final semester includes an industry project or research dissertation. Project topic is chosen by the student with faculty guidance.` (`:47`) is UNSOURCED and printed on every hub. |
| 14 | Specialisation grid | `SpecializationGrid.tsx:28` | TEMPLATED | `Select a specialisation below for detailed syllabus and career scope.` No spec page has a spec syllabus or sourced career data. |
| 15 | Syllabus | `getManifestCoreSyllabus` -> `RequestSyllabusCard` | gap | Request card on 57/57. Live: `Verified from university portal · Free · 24h delivery`. |
| 16 | Fees | `FeeBreakdown` / `getExactFee` | GOOD | 19 sourced fees. The rest say `Fee structure verified by our counsellor. Our published data for this programme is being cross-checked.` |
| 17 | EMI | `EMIPlans` | n/a | Null for BCA (`programmeEmiFrom` is MBA-only). |
| 18 | How Your Degree Will Look | `SampleCertificate.tsx:24` | TEMPLATED, OK | DEB equivalence line. |
| 19 | Admission Process | `AdmissionSteps.tsx:5, 7, 55` | UNSOURCED | `Marksheets, ID proof, 2 minutes online`. `LMS access, live sessions start within 7 days`. `No entrance exam required for most programs.` |
| 20 | ABC ID / DEB ID | JSON / `DebIdBlock` | GOOD | |
| 21 | Placement Support + Common Roles | `SectionPlacements.tsx:28-44, 62` + `pd.roles` | TEMPLATED / wrong programme | 16 hubs show MBA roles (VGU live: `Management Trainee Business Analyst Operations Executive`). The fallback at `:62` says `graduates take on roles across management, operations, finance, and technology sectors`. |
| 22 | Beyond Admission | `BeyondAdmissionSection.tsx:12, 30, 75` | UNSOURCED | Detail below this table. |
| 23 | **Top Hiring Companies** | `TopHirers.tsx:30` + `pd.topCompanies` | **FABRICATION RISK** | Detail below this table. |
| 24 | Studied here? / Student voices | static / `lib/student-voices.ts` | GOOD | |
| 25 | Red Flags | `RedFlagsBlock.tsx:40-47` | TEMPLATED | Same 4 bullets on every hub. `{uni} provides career support and introductions` (`:43`) is UNSOURCED. |
| 26 | Comparison | `ComparisonTable.tsx:47` | issue | `How {u.abbr} Compares` renders `How MUJOM Compares`, `How VGUO Compares` and `How JUJOD Compares`. |
| 27 | Honest Verdict | `HonestVerdict.tsx:28-32, 49-52` | TEMPLATED | Same 3+2 bullets on all BCA pages. |
| 28 | FAQs + FAQPage | `UniProgramBody.tsx:223-263` | mostly GOOD | Fee, NAAC, specs, exam and duration are data-backed. The eligibility question is dropped on all 57. Two answers are counsellor deflections. Live IGNOU still says `1 specialisations`, which 049ab928 fixes but has not deployed. |
| 29 | Sidebar Quick Facts | `QuickFactsCard.tsx` | GOOD | |

Detail for block 9 (Programme Overview), three strings:
- `designed for working professionals and fresh graduates aiming for careers in software development, data science, and IT management. The {duration} program is delivered through live and recorded sessions on an online platform` (`:140`). Live sessions are unsourced per university, and the riskiest case is IGNOU, an open university.
- `giving the BCA degree strong institutional credibility with employers` (`:145`).
- `completing the program with an industry project or capstone that reflects their chosen track` (`:150`).

Detail for block 11 (Eligibility and fit lists):
- **No eligibility line renders on any BCA page.**
- **The fit lists come from MBA-written `u.forWho`/`u.notFor`** whenever there is no first-hand file. Live examples:
  - JAIN: `Professionals wanting combined HR + Finance expertise`, `BFSI HR aspirants`.
  - VGU: `Working professionals seeking management qualification`.
  - IGNOU: `Working professionals seeking affordable PG degrees`, plus `Not ideal for: Those seeking placement assistance from university`. That contradicts block 23 on the same page.
- **The BCA defaults are unsourced too.** `Class 12 pass in any stream (PCM preferred) with minimum 45% aggregate marks. No entrance exam.` (`:32`) does not render today. It would be wrong for CSJMU (Maths required) and SRM Sikkim (science stream or bridge course).

Detail for block 22 (Beyond Admission), three strings:
- `We introduce you to 2 to 3 alumni from {uni}`.
- `Curated openings from our partner network emailed monthly`.
- `Your admission at {uni} triggers these automatically.`

MBA first-hand hubs already hide this block because Rishi is confirming whether the service exists (`UniProgramBody.tsx:536-539`). All BCA pages still show it.

Detail for block 23 (Top Hiring Companies):
- **The claim:** `{uni} BCA alumni have joined these organisations. Placement support includes resume workshops, mock interviews, and a live job portal.` It renders on 45 BCA hubs and their spec pages, with no source on any.
- **Junk strings render as companies:** `Not explicitly listed` (UPES), `Not mentioned` (Assam Don Bosco), `Industry placements (university support)` (Bharati), `IT Services Companies, E-commerce Firms, Startups, Tech MNCs` (SRMIST).
- **Off-programme employers:** Apollo, Fortis and Max Healthcare (Yenepoya). Taj and Oberoi Hotels (DY Patil).
- **Count claims with no source:** `830+ recruiters` (Galgotias), `500+ recruiters` (GLS and SGT).

### 2B. BCA spec page, fallback branch (all 142): `bca/[spec]/page.tsx` -> `UniSpecBody.tsx:664-768`

These blocks are shared with the hub and carry the same ratings: Approvals, Highlights, Who Can Apply (the MBA `forWho` leak, live on JAIN /bca/data-science), Classes, Exams, Fees, Certificate, Admission, Placements, Beyond Admission, **Top Hirers**, Red Flags, Comparison, Honest Verdict and sidebar.

Blocks specific to spec pages:

| Block | Source | Rating | Exact string / note |
|---|---|---|---|
| Head | `[spec]/page.tsx:47-60` | TEMPLATED | `Check syllabus, eligibility & career scope free.` The page has no syllabus and no eligibility. Live JAIN title: `JAIN University BCA Data Science 2026 \| edifyedu.in`, with no fee and no NAAC. |
| H1 | `UniHero.tsx:60` | TEMPLATED | `Online BCA in {spec}: Syllabus, Fees & Career Outcomes {year}` |
| Overview | `SectionAbout.tsx:124, 131` | UNSOURCED | `designed for working professionals and fresh graduates who want to build expertise in {spec} without stepping away from work.` `The degree carries the same institutional weight as an on-campus BCA and is valid for private sector employers, government recruitment portals, and further postgraduate studies.` |
| Curriculum Deep Dive | `lib/content.ts` `getSpecContent` (`:1159`) / `getSpecFallback` (`:1176`) | wrong programme + UNSOURCED stats | 81 pages hit MBA/MCA `SPEC_CONTENT`. 61 hit the fallback. Detail below this table. |
| Syllabus | `getSyllabus` legacy path, `lib/syllabus.ts:124-135` | BROKEN on 17 | Detail below this table. The other 125 pages show the request card. |
| FAQs + FAQPage | `UniSpecBody.tsx:352-362` | UNSOURCED, and in schema | Detail below this table. |

Detail for the Curriculum Deep Dive row:
- **Data Science** (20 pages) opens `Data Science is the most in-demand specialisation across both MBA and MCA programs.` (`content.ts:733`).
- **General Management** (13 pages) prints `MBA General Management is the most versatile specialisation...` (`:967`).
- **Alias errors:**
  - `'data analytics': 'business analytics'` (`:1079`) gives BCA pages MBA analytics copy, including `McKinsey, BCG, Bain, and Deloitte recruit MBA graduates` (`:810`).
  - `full stack development`, `software engineering` and `information systems` all alias to `cloud computing` (`:1110-1113`). Those pages print Cloud Computing text.
- **Unsourced statistics:**
  - `India's deficit of 150,000+ cloud professionals` (`:910-911`).
  - `India faces the highest volume of cyber attacks in Asia-Pacific` (`:930`).
- **Fallback** (`:1180-1183`, on Web Development, Mobile Development, UX Design, General, Computer Applications and others):
  - Bullets: `UGC DEB-approved degree valid for private sector employment` and `Flexible online delivery suitable for working professionals`.
  - Careers: `{spec} Executive / Associate`, `Management Trainee`, `Head of {spec} / Director` and `General Manager / VP`.

Detail for the Syllabus row:
- The legacy path copies only `sem1-4` and `sem56`. BCA records store `sem5`/`sem6`, so **semesters 5 and 6 are silently dropped**.
- Splitting on `|` after an HTML entity renders fragments such as `Object Oriented Concepts &amp` (DBAOU, `content.ts:3718`).
- MMU renders `Not Mentioned (Standard BCA core subjects)` as a subject (`content.ts:3744-3745`).

Detail for the FAQs row:
- `Yes. Live sessions on weekends, recordings available 24/7.` (`:356`, live on JAIN).
- `The degree is identical to an on-campus degree.` (`:353`).
- `The specialisation covers core {spec} subjects along with project work and industry case studies.` (`:358`).
- The career answer reads `{fallback title} and other roles.` (`:357`).

## 3. Salary, employer, placement and "industry-ready" claims touching BCA

| File:line | Claim | Renders on |
|---|---|---|
| `components/TopHirers.tsx:30` | `alumni have joined these organisations. Placement support includes resume workshops, mock interviews, and a live job portal.` | 45 BCA hubs and their spec pages |
| `lib/data.ts` BCA `topCompanies` (for example `:960`), 45 records | Unsourced employer lists, junk strings, `830+` / `500+ recruiters` | TopHirers |
| `lib/data.ts` BCA `roles` (for example `:958`), 16 records | MBA roles | "Common Roles After BCA" |
| `lib/data.ts` BCA `careerOutcome`, 40 records (`:540 ... :7933`) | `recognised for corporate hiring` | Hero sub line, `/programs/bca/*` cards |
| `components/ProgramPageClient.tsx:417` | `Strong placement assistance for ${program} graduates.` | `/programs/bca/{spec}` cards without careerOutcome |
| `components/RedFlagsBlock.tsx:43, 45` | `provides career support and introductions`, `strong credential for IT services companies` | All BCA pages |
| `components/BeyondAdmissionSection.tsx:12, 30, 75` | Alumni intros, partner-network job referrals | All BCA pages |
| `components/UniSpecBody.tsx:356` | `Live sessions on weekends, recordings available 24/7.` | 142 spec pages, visible FAQ and FAQPage |
| `lib/content.ts:733, 810, 910-911, 930, 967` | MBA/MCA framing, McKinsey/BCG hiring, `150,000+` cloud deficit, cyber-attack ranking | BCA spec pages, `/programs/bca/{spec}` |
| `lib/content.ts:364-365` | `BCA freshers typically earn ₹2.5L–₹5L ... ₹8–12L within 3 years`. `BCA + MCA is the most common path to ₹15L+ ... Source: NASSCOM 2024, AmbitionBox 2024` | Dormant (`salaryNote`/`salaryGrowth` unread). Delete before anyone wires it up. |
| `lib/content.ts:329-331, 350, 361, 368` | Internship stipends `₹5,000–₹12,000/month`. `topCompanies: TCS, Infosys...`. `₹1,500–₹4,000/hour` freelancing. `TCS, Infosys, Wipro accept online BCA graduates.` | Dormant. `:368` only reaches the unreachable fallthrough `faqSchema` (`app/programs/[...slug]/page.tsx:405`). |
| `lib/content.ts:313` | `Assessment: coding practicals 50% + semester exams 50%.` | Dormant |
| `lib/content.ts:1184` | `salaryRange: '₹4L – ₹15L per annum'` | Dormant on BCA pages |
| `app/universities/[id]/bca/page.tsx:156` | Galgotias intro `aiming for careers in software development, data science and IT management` | Galgotias hub |
| `data/university-profiles/manav-rachna-online.json`, `gla-university-online.json` | `placement assistance`, `structured placement support` | GOOD: each cites the official page |

## 4. `/programs/bca` and `/programs/bca/{spec}`

**`/programs/bca`** is indexed (allowlist, `lib/seo/should-index.ts:68`). It renders `ProgramHubClient` plus `ProgrammeComparisonTable` (`app/programs/[...slug]/page.tsx:783-811`). The page is 3,743 words, most of them the card grid.
- **H1** `Online BCA Courses in India - Compare 57 UGC-Approved Universities`. "What is Online BCA?" is one sentence (`ProgramHubClient.tsx:31`), TEMPLATED.
- **Cards come from `UNIS_SLIM`**, the hand-kept mirror with known drift. They are sorted "by NIRF rank", but the ranks mix Management and University categories.
- **Quick Answers** (`ProgramHubClient.tsx:146-149`) are the same four questions on every programme hub. The eligibility answer is generic. **No FAQPage** markup covers these answers.
- **Comparison table:** the best BCA asset. It is dated, states its method and labels NIRF categories.
- **NAAC conflict with the hubs:** the table shows 15 universities as NAAC `Not verified`, for example Chandigarh, while their hubs print `u.naac` (CU hub: A+). Reconcile both against Supabase.
- **Schema:** `Course` with `provider: Organization edifyedu.in`. That entity is invalid because edifyedu.in does not provide the course. `ItemList` is GOOD.

**`/programs/bca/{spec}`** is noindex. Live `/programs/bca/data-science` returns 200 with `noindex, follow`.
- **Badge and hero:** badge `UGC DEB Approved 2026`. Hero line `UGC approved degrees valid for govt and private jobs.`
- **Overview:** content.ts drops the overview when it names another programme. The code then prints the template `{n} UGC-DEB entitled universities offer an online BCA in {spec}. It is a 3-year undergraduate degree...`, plus `Online degrees from UGC DEB approved universities are accepted by government and private sector employers across India.` (`page.tsx:618`).
- **"Why {spec}?" and "Skills":** taken from MBA/MCA `SPEC_CONTENT`. Data Science shows `AI/ML expertise now mandatory at product companies`.
- **Cards** fall back to `Strong placement assistance for BCA graduates.`
- **Risk:** low, because the pages are noindex, but they are linked and crawlable.

## 5. SEO / GEO pass on 5 live pages

I applied the seo-content, seo-geo and geo-citability criteria directly rather than through the skills:
- **Answer-first passages:** self-contained blocks of 134-167 words.
- **Specific, sourced facts:** with entity names in each passage.
- **Question headings.**
- **Freshness dates.**
- **Schema validity.**
- **Duplicate share:** measured as 8-word shingle overlap after replacing university names.

| Page | Words | Duplicate vs other hubs | Citability (0-100) | Main reason |
|---|---|---|---|---|
| /universities/manipal-university-jaipur-online/bca | 2,064 | 73% shared with VGU, 72% with IGNOU | 35 | Real fee, 7 specs, confirmed exam mode, sourced highlights. No syllabus, no eligibility. MBA video. |
| /universities/ignou-online/bca | 2,081 | 85% shared with VGU | 20 | No fee, no exam mode, no eligibility. MBA `forWho`. Contradictory placement copy. Junk spec. |
| /universities/vivekananda-global-university-online/bca | 1,966 | 85% shared with IGNOU | 20 | No fee. MBA roles and T4 hirers. MBA `forWho`. |
| /universities/jain-university-online/bca/data-science | 1,984 | same template | 15 | No fee, no syllabus. MBA/MCA Data Science copy. HR+Finance `forWho`. Unsourced FAQ in schema. |
| /programs/bca | 3,743 | n/a | 45 | Dated, method-stated comparison table. Thin explainer. No FAQ schema. |

**What a searcher for "<university> online BCA" needs and the page lacks**, in the order the query fans out:
1. **Fee:** total, per semester and per year, with exam and registration fees. Present on only 19/57.
2. **Eligibility detail:** 10+2 stream, whether Maths is required, minimum %, diploma or lateral entry, bridge course, and age limit. Present on 0/57, although 31 profiles hold it.
3. **Semester-wise syllabus** for 6 semesters (or 8 for the 4-year Honours BCA at SRHU, Srinivas and MMU), with lab and project courses. Present on 0/57 hubs, and on 17 spec pages with semesters 5-6 missing.
4. **Exam pattern:** proctored from home or centre, internal/external weighting, assignments. Shown on 23/57, and weighting on none of the BCA hubs, although profiles hold it for SSODL and BAOU.
5. **Specialisation differences:** which semesters carry the electives, whether the fee differs, and whether the degree certificate names the specialisation. Present on none.
6. **Who it suits, from facts:** for example, no Maths at 10+2 means CSJMU is out and SRM Sikkim needs a bridge course. Today the lists are MBA copy.
7. **BCA vs BSc CS, and BCA to MCA progression:** programme-level and fillable from UGC regulations. Present on none.
8. **Career services the university itself states:** only Manav Rachna and GLA have a sourced line.

**Thin and duplicate text.** 72-85% of 8-word shingles are shared across hubs. The unique content on a typical BCA hub is the hero numbers, the spec names and the FAQ values. The following blocks are word-for-word identical across all 57 BCA hubs:
- Classes
- Exams (capstone line)
- Admission steps
- Beyond Admission
- Red Flags
- Honest Verdict
- DEB ID
- Certificate
- the two counsellor FAQs

**Passage citability gaps:**
- No block answers "What is the eligibility for {uni} online BCA?" in one sentence with a source.
- The fee answer exists only in the FAQ, and only on 19 hubs.
- The overview is generic, so an AI engine has nothing specific to quote.
- The best citable passage on the cluster is the `/programs/bca` table preamble. No hub links to a dated fact block of its own.

**Schema issues:**
- **Hubs:** 2 BreadcrumbList, plus `EducationalOccupationalProgram` and `Course` describing the same thing (`bca/page.tsx:91-139` plus `SchemaBlock.tsx:111-113`). Keep one programme entity. The `EducationalOccupationalProgram` is the better fit; add `educationalCredentialAwarded`, `programPrerequisites` (once eligibility is sourced) and `numberOfCredits` where published.
- **Spec pages:** the FAQPage carries the unsourced `Live sessions on weekends, recordings available 24/7.`
- **`/programs/bca`:** the `Course` provider is edifyedu.in, which is invalid. The Quick Answers have no FAQPage.
- **Sitewide:** 4 `NewsArticle` entities and a 142-item `ItemList` of universities sit on every BCA page. Check that this layout JSON-LD is intended on programme pages.

**Titles and H1:**
- **No-fee hub titles** read `{Name} Online BCA 2026 | edifyedu.in`, for example VGU. They carry no differentiator.
- **H1 over-promises:** "Fees, Placement, Syllabus & Reviews" on pages that hold none of them.
- **Spec titles** drop NAAC and fee when the title is clamped (JAIN).

## 6. Recommended sections, ranked by value

Every item can be filled from official university pages, `deb.ugc.ac.in` or `ugc.gov.in`. None needs an invented fact. Removals come first because they are what could be shown to be fabricated.

**P0: remove or gate (no new facts needed)**
1. **Hide `TopHirers` on BCA** (and every non-MBA programme) unless the list carries a source URL. This mirrors the existing `!fh` gate. Clear the 45 `topCompanies` and 16 MBA `roles` arrays, or gate them. A source-required field is the durable fix.
2. **Stop `u.forWho`/`u.notFor` reaching non-MBA pages** (`SectionWhoCanApply.tsx:49-54`). Show no list rather than MBA copy, or derive the list from eligibility (item 4).
3. **Fix the spec content mapping:**
   - Make the `SPEC_CONTENT` aliases at `content.ts:1079` and `:1110-1113` programme-aware, or drop them.
   - Suppress any overview or bullet that names another programme. Reuse the `otherProgramRe` rule from `app/programs/[...slug]/page.tsx:555`.
   - Delete the unsourced stats at `:910-911` and `:930`.
4. **Remove the unsourced template lines:**
   - `UniSpecBody.tsx:353, 356, 358`
   - `SectionAbout.tsx:140` ("live and recorded"), `:145` and `:150`
   - `SectionExams.tsx:47`
   - `SectionClasses.tsx:21`
   - `AdmissionSteps.tsx:5, 7`
   - The 40 `careerOutcome` strings "recognised for corporate hiring"
   - `RedFlagsBlock.tsx:43` (the "provides career support" clause)
   - `BeyondAdmissionSection`, until Rishi confirms the service, matching the MBA first-hand gate
5. **Fix legacy syllabus rendering:** keep `sem5`/`sem6` in `lib/syllabus.ts:128`, decode entities before splitting, and drop "Not Mentioned" strings. Better still, retire `MASTER_SYLLABUS` for BCA in favour of the manifest (item 3 below).
6. **Verify on each official portal and correct in `lib/data.ts`:**
   - The 13 "General Management" BCA specs.
   - The 6-spec clone.
   - The IGNOU "Computing & IT Foundation" spec.
   - CSJMU exam mode.
   - The NAAC conflict between the `/programs/bca` table and the hubs.
7. **Schema cleanup:**
   - One BreadcrumbList and one programme entity per hub.
   - Change the `/programs/bca` Course provider.
   - Remove `online BCA placements` and `reviews` from the keywords.
   - Make the H1 match what the page holds, for example `{Name} Online BCA 2026: Fees, Eligibility and Specialisations` only where those exist.

**P1: new sections, ranked by searcher value**

1. **Eligibility, answer-first.** One sentence covering 10+2 stream, the Maths requirement, minimum % (reserved-category %), diploma or lateral entry and any bridge course, plus a source link and "checked on" date. 31 values are already in the profiles: render `programmes.BCA.eligibility` and correct the comment at `university-profiles.ts:556`. Re-scrape the other 26, such as onlinejain.com, onlinemanipal.com and amityonline.com. This also feeds the hero tile, the FAQ question and `programPrerequisites`.
2. **Fee breakdown.** Total, per semester, per year, and one-time exam/registration fees, marked indicative with a verify link. 38 hubs need portal fees. Per the major-uni rule, Rishi owns fees for the ~33 marketed universities, so list them for him rather than change them.
3. **Semester-wise syllabus table (6 or 8 semesters).** Add a `bca._core` to `syllabus-manifest.json` from each official syllabus PDF or programme page, with the source URL. Mark lab and project courses. This is the biggest citability gain and also feeds `numberOfCredits`.
4. **Exam pattern block.** Mode (proctored from home / centre / term-end), internal and external weighting, assignment share, and a source link. About 13 profiles already hold the value.
5. **Specialisation comparison table on the hub.** For each spec: elective courses and the semesters they sit in, whether the fee differs, and whether the certificate names the spec. Source each university's spec page. The spec pages then replace the Curriculum Deep Dive with that university's own elective list.
6. **"Who this BCA suits", derived from items 1 and 4 only.** For example: "Needs Maths at 10+2". "Non-science students take a bridge course". "Exams at a centre, so plan travel". No adjectives without a fact behind them.
7. **BCA vs BSc Computer Science, and BCA to MCA progression,** once on `/programs/bca` and linked from the hubs. Cite UGC ODL and Online Regulations 2020 (online science degrees allowed where practicals are programming) and the MCA eligibility the universities publish. This adds a section to an existing page, not a new page, so it fits the content freeze to 9 Jan.
8. **University-stated career services:** the `careerSupport` field, sourced. Use it only where the official page says it (Manav Rachna and GLA today). Otherwise keep the honest "ask in writing" line.
9. **`/programs/bca` FAQPage plus a dated "How we compare BCA programmes" passage** of 134-167 words, answer-first. Reuse the table method note, which is already the most citable passage in the cluster.
