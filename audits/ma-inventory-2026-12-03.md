# MA page inventory and copy audit, 3 Dec 2026

This is a read-only audit of every online MA URL on edifyedu.in. Nothing in the site was changed.

File:line references are to commit 323798e1 (HEAD of this branch). Other agents began editing UniProgramBody, UniSpecBody, the Section components, lib/content.ts and the spec-noindex files in this worktree during the audit, so line numbers may have shifted in the working tree.

Data comes from `lib/` helpers run with `npx tsx` on branch `claude/ma-enrichment-525406` at 323798e1. Live pages were fetched on 3 Dec 2026 with `?cb=` cache-busters.

The live site is behind this branch. Live hub descriptions and fee blocks still print "Fee structure verified by our counsellor", which the integration branch already removed. Where live and local differ, this report cites local file:line and flags the live text as "pre-integration".

## Scope in numbers

- **52** universities carry `MA` in `u.programs`.
- **30** have `programDetails.MA`, so their hub resolves.
- **22** have no `programDetails.MA`. Their `/universities/{id}/ma` returns **404** (`lib/seo/resolve-programme.ts:46`). Live check: JAIN, Chandigarh and AMU all return 404. 18 of the 22 already hold a sourced MA block in `data/university-profiles/{id}.json`.
- **13** hubs are indexed and in the sitemap. **17** resolve but are noindex. All 17 are in the placeholder cluster (section 3).
- **179** spec pages (`getProgramSpecParams('ma')`). **81** are indexed and in the sitemap. **98** are noindex. The sitemap and the robots tag agree on every MA URL (live sitemap: 95 MA URLs, which is 13 hubs + 81 specs + `/programs/ma`).
- **60 of the 81 indexed spec pages belong to the placeholder cluster.** Most sit under a noindexed hub. Mody has all 7 spec pages indexed under a noindex hub.
- **Spec content:** 0 of 179 spec pages has a spec content JSON. 0 of 179 hits `SPEC_CONTENT`. All 179 render `getSpecFallback()` (`lib/content.ts:1221`), which is MBA-worded.
- **Fee on page:** 4 of 30 hubs print a fee (Parul ₹60,000, IGNOU ₹18,000, CCS ₹28,200, DDU Gorakhpur ₹30,500). Symbiosis and Andhra are indexed on `feeOk` but print the counsellor line, because `getExactFee` returns null for `₹1L` and `₹30,000 total`.
- **Eligibility:** 1 of 30 hubs prints one (BRAOU, and it is the generic string "Graduation in any discipline for PG programmes, 10+2 for UG programmes"). The profile files hold sourced MA eligibility for 19 of the 30 resolving hubs. None of it renders.
- **Syllabus:** 0 of 30 hubs. `syllabus-manifest.json` has no `ma._core`. 1 spec page (Andhra Sociology) shows a manifest syllabus.
- **Exam mode:** 5 hubs print `u.examMode` (Parul "from home", Symbiosis, Jamia, PSSOU, Calicut). That field is university-level and was confirmed against MBA sources, not the MA. 25 print the counsellor line, though profiles hold sourced MA exam data for Symbiosis (30/70), Andhra, Jamia, KIIT, Bangalore, Dayalbagh (centre-based), Meenakshi, IGNOU and SVU.
- **Hirer lists:** 21 MA records carry `topCompanies` and render "Top Hiring Companies" with no source. 18 share one list. Parul's list is `Reliance Digital, TCS, Amazon, L&T, Capgemini, UltraTech Cement, Deloitte, Apple, Tesla, Google`.
- **Roles:** all 30 MA records carry `pd.roles`. 18 share one list that includes `HR Executive` and `Civil Services Officer (path)`.
- **Who-it-suits lists:** all 52 records carry `u.forWho`, and every MA hub and spec page prints them. Many are MBA or BA copy (section 2).
- **Hub content JSON:** 7 hubs (the August 2026 "newly recognised" set). Their `ugcDeb` and `redFlags` fields are stored as a string and an array, but the template reads `.body` and `.flags`. Both sections are silently dropped (section 2A, row 7).
- **`/programs/ma`:** indexed (allowlist, `lib/seo/should-index.ts:69`). 32 `/programs/ma/{subject}` pages are in `valid-urls.json` but noindex and excluded from the sitemap (`app/sitemap.ts:148`).

## 1. Inventory

### 1A. The 30 resolving hubs

Legend:
- **Why**: what makes `shouldIndexProgrammeHub` true. `JSON` = page-content JSON exists. `feeOk` = `getDisplayFee` passed.
- **Fee on page**: what `getExactFee` gives the hero, fee block and FAQ.
- **Profile MA**: `data/university-profiles/{id}.json` has `programmes.MA`.
- **Hirers**: count of `pd.topCompanies` chips rendered by TopHirers.
- Every row also prints `u.forWho` / `u.notFor` lists and the MBA Honest Verdict (not repeated per row).

| University id | Hub | In sitemap | Why (JSON / fee) | Fee on page | pd.fees string | Specs | Spec pages idx/total | Exam shown | Eligibility shown | Profile MA | Hirers | Flags |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| parul-university-online | index | Y | feeOk | ₹60,000 | ₹60,000 | 2 | 2/2 | u.examMode Online (from home) | none | yes | 10 |  |
| symbiosis-university-online | index | Y | feeOk | counsellor line | ₹1L | 1 | 1/1 | u.examMode Online | none | yes | - |  |
| andhra-university-online | index | Y | feeOk | counsellor line | ₹30,000 total | 1 | 1/1 | counsellor line | none | yes | 4 |  |
| jawaharlal-nehru-university-online | **noindex** | N | - | counsellor line | ₹58K – ₹130K | 7 | 6/7 | counsellor line | none | no | 5 | 7-spec clone |
| jamia-hamdard-online | **noindex** | N | - | counsellor line | ₹48K – ₹117K | 7 | 3/7 | u.examMode Online | none | yes | 5 | 7-spec clone |
| kalinga-institute-industrial-technology-online | **noindex** | N | - | counsellor line | ₹58K – ₹130K | 7 | 1/7 | counsellor line | none | yes | 5 | 7-spec clone |
| devi-ahilya-vishwavidyalaya-online | **noindex** | N | - | counsellor line | ₹48K – ₹117K | 7 | 3/7 | counsellor line | none | no | 5 | 7-spec clone |
| madurai-kamaraj-university-online | **noindex** | N | - | counsellor line | ₹48K – ₹117K | 7 | 3/8 | counsellor line | none | no | 5 | 7-spec clone |
| university-of-mumbai-online | **noindex** | N | - | counsellor line | ₹58K – ₹130K | 7 | 6/7 | counsellor line | none | no | 5 | 7-spec clone |
| university-of-jammu-online | **noindex** | N | - | counsellor line | ₹48K – ₹117K | 7 | 5/7 | counsellor line | none | no | 5 | 7-spec clone |
| banasthali-vidyapith-online | **noindex** | N | - | counsellor line | ₹58K – ₹130K | 7 | 2/7 | counsellor line | none | yes | 5 | 7-spec clone |
| guru-gobind-singh-indraprastha-university-online | **noindex** | N | - | counsellor line | ₹58K – ₹130K | 7 | 3/7 | counsellor line | none | no | 5 | 7-spec clone |
| bangalore-university-online | **noindex** | N | - | counsellor line | ₹39K – ₹97K | 7 | 6/7 | counsellor line | none | yes | 5 | 7-spec clone |
| dayalbagh-educational-institute-online | **noindex** | N | - | counsellor line | ₹48K – ₹117K | 7 | 1/8 | counsellor line | none | yes | 5 | 7-spec clone |
| deen-dayal-upadhyay-gorakhpur-university-online | index | Y | feeOk | ₹30,500 | ₹30,500 | 7 | 2/7 | counsellor line | none | no | 5 | 7-spec clone |
| guru-jambheshwar-university-online | **noindex** | N | - | counsellor line | ₹39K – ₹97K | 7 | 2/7 | counsellor line | none | no | 5 | 7-spec clone |
| maharshi-dayanand-university-online | **noindex** | N | - | counsellor line | ₹48K – ₹117K | 7 | 4/7 | counsellor line | none | yes | 5 | 7-spec clone |
| mahatma-jyotiba-phule-rohilkhand-university-online | **noindex** | N | - | counsellor line | ₹48K – ₹117K | 7 | 5/7 | counsellor line | none | yes | 5 | 7-spec clone |
| meenakshi-academy-higher-education-online | **noindex** | N | - | counsellor line | ₹48K – ₹117K | 7 | 1/7 | counsellor line | none | yes | 5 | 7-spec clone |
| mody-university-online | **noindex** | N | - | counsellor line | ₹48K – ₹117K | 7 | 7/7 | counsellor line | none | no | 5 | 7-spec clone |
| sage-university-online | **noindex** | N | - | counsellor line | ₹39K – ₹97K | 7 | 0/7 | counsellor line | none | no | 5 | 7-spec clone |
| ignou-online | index | Y | feeOk | ₹18,000 | ₹18,000 | 23 | 7/23 | counsellor line | none | yes | 5 |  |
| choudhary-charan-singh-university-online | index | Y | feeOk | ₹28,200 | ₹28,200 | 6 | 1/6 | counsellor line | none | yes | - |  |
| pt-sundarlal-sharma-open-university-online | index | Y | JSON | counsellor line | Not published | 6 | 3/6 | u.examMode Online | none | yes | - |  |
| university-of-calicut-online | index | Y | JSON | counsellor line | Not published | 5 | 2/5 | u.examMode Online | none | no | - |  |
| dr-br-ambedkar-university-online | index | Y | JSON | counsellor line | Not published | 1 | 1/1 | counsellor line | none | yes | - |  |
| sri-venkateswara-university-online | index | Y | JSON | counsellor line | Not published | 2 | 1/2 | counsellor line | none | yes | - |  |
| central-university-tamil-nadu-online | index | Y | JSON | counsellor line | Not published | 2 | 0/2 | counsellor line | none | yes | - |  |
| dr-br-ambedkar-open-university-online | index | Y | JSON | counsellor line | Not published | 1 | 1/1 | counsellor line | pd.eligibility | yes | - |  |
| silver-oak-university-online | index | Y | JSON | counsellor line | Not published | 1 | 1/1 | counsellor line | none | yes | - |  |

jain-university-online (profile), lovely-professional-university-online (profile), shoolini-university-online (profile), manipal-university-jaipur-online (profile), galgotias-university-online (profile), sikkim-manipal-university-online (profile), manonmaniam-sundaranar-university-online (profile), chandigarh-university-online, integral-university-online, manav-rachna-online (profile), karnataka-state-open-university-online, bharathidasan-university-online (profile), guru-ghasidas-vishwavidyalaya-online, dr-babasaheb-ambedkar-open-university-online (profile), marwadi-university-online (profile), pp-savani-university-online (profile), aligarh-muslim-university-online, gujarat-university-online (profile), mizoram-university-online (profile), vivekananda-global-university-online (profile), central-university-himachal-pradesh-online (profile), assam-don-bosco-university-online (profile)

Notes on the table:
- **Symbiosis and Andhra are indexed on a fee the page never prints.** `getDisplayFee` passes `₹1L` and `₹30,000 total`, but `getExactFee` returns null, so the hero, fee block and FAQ all show the counsellor line. Both are major or well-known universities: list the fee for Rishi, do not change it.
- **IGNOU prints one fee, ₹18,000, on all 23 specialisation cards** (`UniProgramBody.tsx:520` through `SpecializationGrid`). IGNOU MA programmes are priced separately per programme. Treat ₹18,000 as unverified per subject.
- **DDU Gorakhpur** passes the fee gate (₹30,500) but carries the same 7-spec clone, roles, hirers and `careerOutcome` as the placeholder cluster. Its hub is indexed.
- **BRAOU** is the only hub with `pd.eligibility`, and the value is a generic two-level string, not the MA rule. Its profile holds the real one (Telugu at degree level).
- **Calicut `u.notFor`** prints `Candidates wanting a general MBA rather than an HR-specific one`, and `u.forWho` prints `Candidates who want a four-year honours BA...` on the MA hub.

### 1B. The 22 MA universities with no hub (404)

These carry `MA` in `u.programs` but no `programDetails.MA`. `resolveProgramme` returns not-found, so the hub and any spec URL 404. They are not in `valid-urls.json`. They do appear as cards on `/programs/ma`, and 9 of them are in its ItemList schema (section 4).

JAIN, LPU, Shoolini, MUJ, Galgotias, SMU, Manonmaniam Sundaranar, Manav Rachna, Bharathidasan, BAOU (Dr Babasaheb Ambedkar Open), Marwadi, PP Savani, Gujarat, Mizoram, VGU, CU Himachal Pradesh and Assam Don Bosco all have a sourced profile `programmes.MA` (subjects, eligibility, often exam mode). Chandigarh, Integral, KSOU, Guru Ghasidas and AMU have none.

This is the largest unbuilt MA inventory on the site. It cannot ship during the content freeze (no new programme pages until 9 Jan 2027). Section 5 lists it as a post-freeze item.

### 1C. Spec pages per hub

Robots for a spec page is `shouldIndexUniversity(u.id) && !isSpecNoindexed(...)` (`app/universities/[id]/[program]/[spec]/page.tsx:89`). It does not look at the hub's index state, the fee gate or whether the subject exists. That is why a noindexed placeholder hub can have indexed children.

- `parul-university-online`: indexed english-language-teaching, journalism-mass-communication. Noindex: none.
- `symbiosis-university-online`: indexed mass-communication. Noindex: none.
- `andhra-university-online`: indexed sociology. Noindex: none.
- `jawaharlal-nehru-university-online`: indexed english, political-science, sociology, psychology, history, public-administration. Noindex: economics.
- `jamia-hamdard-online`: indexed political-science, history, public-administration. Noindex: english, sociology, psychology, economics.
- `kalinga-institute-industrial-technology-online`: indexed political-science. Noindex: english, sociology, psychology, economics, history, public-administration.
- `devi-ahilya-vishwavidyalaya-online`: indexed sociology, psychology, economics. Noindex: english, political-science, history, public-administration.
- `madurai-kamaraj-university-online`: indexed english, political-science, psychology. Noindex: journalism-mass-communication, sociology, economics, history, public-administration.
- `university-of-mumbai-online`: indexed english, sociology, psychology, economics, history, public-administration. Noindex: political-science.
- `university-of-jammu-online`: indexed english, sociology, psychology, history, public-administration. Noindex: political-science, economics.
- `banasthali-vidyapith-online`: indexed sociology, psychology. Noindex: english, political-science, economics, history, public-administration.
- `guru-gobind-singh-indraprastha-university-online`: indexed political-science, psychology, history. Noindex: english, sociology, economics, public-administration.
- `bangalore-university-online`: indexed political-science, sociology, psychology, economics, history, public-administration. Noindex: english.
- `dayalbagh-educational-institute-online`: indexed political-science. Noindex: theology, english, sociology, psychology, economics, history, public-administration.
- `deen-dayal-upadhyay-gorakhpur-university-online`: indexed political-science, psychology. Noindex: english, sociology, economics, history, public-administration.
- `guru-jambheshwar-university-online`: indexed psychology, public-administration. Noindex: english, political-science, sociology, economics, history.
- `maharshi-dayanand-university-online`: indexed english, political-science, sociology, psychology. Noindex: economics, history, public-administration.
- `mahatma-jyotiba-phule-rohilkhand-university-online`: indexed political-science, sociology, psychology, history, public-administration. Noindex: english, economics.
- `meenakshi-academy-higher-education-online`: indexed sociology. Noindex: english, political-science, psychology, economics, history, public-administration.
- `mody-university-online`: indexed english, political-science, sociology, psychology, economics, history, public-administration. Noindex: none.
- `sage-university-online`: indexed none. Noindex: english, political-science, sociology, psychology, economics, history, public-administration.
- `ignou-online`: indexed community-development, educational-technology, english-literature-language, gandhian-studies, peace-studies, sanskrit-language-indian-knowledge-traditions, sustainability-science. Noindex: communication-industry, conflict-resolution, development-studies, distance-education, environmental-studies, hindi-literature-language, human-environment-systems, journalism-mass-communication, media, multilingual-communication, open-learning, rural-development, rural-management, social-welfare, social-work, translation-theory-practice.
- `choudhary-charan-singh-university-online`: indexed history. Noindex: sociology, english, political-science, education, economics.
- `pt-sundarlal-sharma-open-university-online`: indexed english, education, political-science. Noindex: sociology, hindi, sanskrit.
- `university-of-calicut-online`: indexed political-science, sociology. Noindex: economics, history, arabic-language-and-literature.
- `dr-br-ambedkar-university-online`: indexed sociology. Noindex: none.
- `sri-venkateswara-university-online`: indexed economics. Noindex: english.
- `central-university-tamil-nadu-online`: indexed none. Noindex: hindi, english.
- `dr-br-ambedkar-open-university-online`: indexed telugu. Noindex: none.
- `silver-oak-university-online`: indexed english-literature. Noindex: none.

**Spec subjects that the university's own profile contradicts.** The profile files were scraped from official pages. Where a profile names the online MA subjects, these indexed spec pages are for subjects the profile does not list:
- **Jamia Hamdard** (profile: Islamic Studies and Political Science only): `history`, `public-administration` indexed. Islamic Studies has no page.
- **KIIT** (profile: Economics only): `political-science` indexed, `economics` noindex.
- **Dayalbagh** (profile: Theology only, exams at centres): `political-science` indexed, `theology` noindex.
- **Meenakshi** (profile: English only): `sociology` indexed, `english` noindex.
- **MJP Rohilkhand** (profile: English and Hindi study material; mode not stated): `political-science`, `sociology`, `psychology`, `history`, `public-administration` indexed.
- **Banasthali** (profile: English, Economics, History, Political Science, Sociology): `psychology` indexed.
- **Bangalore** (profile: Economics, English, History, Sociology, Political Science, Hindi, Kannada): `psychology`, `public-administration` indexed.
- **MDU** (profile: Hindi, Political Science, History, Economics, Public Administration, plus others cut off): `psychology` and `sociology` indexed; confirm.
- **CCS** (profile: the only online MA is History; other subjects are ODL only): 6 specs listed on the hub. Only `history` is indexed, which is right.
- **IGNOU** (profile: Gandhi and Peace Studies, Hindi, JMC, Distance Education, English, Journalism and Digital Media, Rural Development, Sanskrit, Sustainability Science, Translation Studies): `community-development` and `educational-technology` are indexed but not on the online list. `hindi-literature-language`, `journalism-mass-communication`, `distance-education`, `rural-development` and `translation-theory-practice`, which are on the list, are noindex. Gandhian Studies and Peace Studies are one programme split into two pages.
- **No profile at all** for JNU, DAVV, MKU, Mumbai, Jammu, GGSIPU, GJU, Mody, SAGE and DDU. Online delivery of an MA is unverified for every one of them. Mody (7/7) and JNU and Mumbai (6/7 each) carry the most indexed pages.

## 2. What MA pages render, block by block

Ratings:
- **GOOD**: sourced and specific to this university and to the MA.
- **TEMPLATED**: the same words on every university.
- **UNSOURCED**: a factual claim with no data behind it.
- **WRONG PROGRAMME**: MBA, BA or other copy printed on an MA page.
- **FABRICATION RISK**: invented employers, roles, salaries or services.

The BCA rules applied on 2 Dec are all keyed on `program === 'BCA'` (`isBca` in `UniProgramBody.tsx:177`, `UniSpecBody.tsx:351`, plus literal `'BCA'` checks in seven Section components). **None of them applies to MA.** Every MA page renders the pre-cleanup template.

### 2A. MA hub: `app/universities/[id]/[program]/page.tsx` -> `components/UniProgramBody.tsx`

| # | Block | Source (local file:line) | Rating | MA problem |
|---|---|---|---|---|
| 0 | Head | `[program]/page.tsx:86-118` | TEMPLATED | Title frozen, untouched. Keywords include `online MA placements` and `reviews` (`:113-114`). Live description says `Fee structure verified by our counsellor` (pre-integration; local `:105` fixed). |
| 1 | Programme schema | `[program]/page.tsx:168-176` | issue | Description `UGC-DEB approved Online MA ... 7+ specialisations` on the clone cluster. With SchemaBlock, live hubs carry 2 BreadcrumbList and both `EducationalOccupationalProgram` and `Course` (pre-integration; local removed the duplicate breadcrumb). |
| 2 | H1 | `UniHero.tsx:67` | TEMPLATED | `{Name} Online MA {year}: Fees, Placement, Syllabus & Reviews`. 26/30 have no fee, 30/30 no syllabus, none has placement data or reviews. H1 is not the title; check the C04/C05 freeze list before changing. |
| 3 | Hero sub | `UniHero.tsx:102` + `pd.careerOutcome` | UNSOURCED | 18 records: `MA from {name} is ideal for civil services, research and education careers.` Parul: `recognised for corporate hiring`. `bcaCareerOutcome` cleaning is BCA-only. |
| 4 | Stat tiles | `UniHero.tsx:116-130` | GOOD | No eligibility tile on 29/30 (correct, no source). |
| 5 | Approvals, verify link | `ApprovalBadges` | GOOD | |
| 6 | TL;DR | content JSON | GOOD | 7 hubs. |
| 7 | UGC-DEB section, red flags from JSON | `UniProgramBody.tsx:455`, `:638` | **BROKEN** | The 7 MA JSONs store `ugcDeb` as a string and `redFlags` as an array of strings. The template reads `s.ugcDeb.body` and `s.redFlags.flags`, so both sourced sections are dropped and the generic `RedFlagsBlock` renders instead. Live Calicut: no UGC-DEB section. |
| 8 | Highlights | `UniHighlights` + profile | GOOD | Profile highlights render where present. |
| 9 | Programme Overview | `SectionAbout.tsx:149, 162, 169` | WRONG PROGRAMME + UNSOURCED | `designed for working professionals and fresh graduates aiming for careers in business management, finance, and leadership` (`:149`, because `isIT` is false and the else-branch is the MBA phrase). `delivered through live and recorded sessions on an online platform` (`:149`). `giving the MA degree strong institutional credibility with employers` (`:162`). `completing the program with an industry project or capstone` (`:169`). All four live on IGNOU, Andhra, Calicut. |
| 10 | Video | `UniProgramBody.tsx:487` | GOOD | MBA-only since the hub audit. |
| 11 | Eligibility + Good fit / Not ideal | `SectionWhoCanApply.tsx:39, 53-54` | WRONG PROGRAMME | `PROGRAM_DEFAULTS` has no MA entry, so MA falls to the MBA defaults (`:39`). Every MA record has `u.forWho`, which wins (`:53`). Live: Andhra `Working professionals targeting marketing, brand, CRM careers`, `PSU aspirants (GMR, LIC placements)`, `Not ideal for: Deep tech seekers, Pure finance aspirants`. Mody: `Students needing premium B-school brand`, `Those needing IIM-level placement support`. Calicut: `general MBA rather than an HR-specific one`. No eligibility line on 29/30 although 19 profiles hold it. `hideLists` is passed only for BCA (`UniProgramBody.tsx:497`). |
| 12 | Class Schedule and Delivery | `SectionClasses.tsx:22, 24, 25, 27` | UNSOURCED | Live Sessions row (`:22`) unconditional for MA. `Lecture recordings ... on the university LMS portal` (`:24`). Assessments from `u.examMode` (`:25`). `Mobile apps available for on-the-go learning` (`:27`). Open universities (IGNOU, PSSOU, BRAOU) are the riskiest for a live-session claim. |
| 13 | Exams and Evaluation | `SectionExams.tsx:72-84, 98-102` | mixed | Mode from university-level `u.examMode` on 5 hubs. Parul prints `Online proctored examinations from home` from an MBA confirmation. Capstone row `Final semester includes an industry project or research dissertation` (`:101`) on all 30. Profiles hold sourced MA exam data for 9 hubs, none rendered. |
| 14 | Specialisation grid | `SpecializationGrid.tsx:28`, `UniProgramBody.tsx:520` | TEMPLATED | `Select a specialisation below for detailed syllabus and career scope.` No spec page has either. IGNOU prints ₹18,000 on 23 cards. Clone cluster lists 7 subjects the profiles contradict (section 1C). |
| 15 | Syllabus | `getManifestCoreSyllabus` -> `RequestSyllabusCard.tsx:63` | gap | Request card on 30/30. `Verified from university portal · Free · 24h delivery` is a service promise. |
| 16 | Fees | `FeeBreakdown.tsx:164, 176` | UNSOURCED on 4 | Where a fee prints (Parul, IGNOU, CCS, DDU): `Payment is accepted semester-wise or in full. EMI available through lending partners.` (`:176`) and `Study Material: Included (digital)` (`:164`). IGNOU and CCS are annual-fee state/open universities; no source names a lender or digital-only material. None of the four is in `NO_UNSOURCED_FEE_COMPONENTS`. |
| 17 | EMI | `EMIPlans` | n/a | Null (`programmeEmiFrom` is MBA-only). The FAQ says `does not list a verified EMI figure`. Fine. |
| 18 | Certificate | `SampleCertificate.tsx:24` | TEMPLATED, OK | DEB equivalence line (UGC Regulation 22). Keep. |
| 19 | Admission Process | `AdmissionSteps.tsx:5, 7, 58` | UNSOURCED | `Marksheets, ID proof, 2 minutes online`, `LMS access, live sessions start within 7 days`, `No entrance exam required for most programs.` The BCA rewrites at `:29-31, 58` are BCA-only. Central universities (CUTN, CUHP) and Dayalbagh may run an entrance or merit route. |
| 20 | DEB ID | `DebIdBlock` | GOOD | |
| 21 | Placement Support + Common Roles | `SectionPlacements.tsx:18, 164-173` | FABRICATION RISK | 30/30 MA records render a roles list. 18 show `Research Analyst, Civil Services Officer (path), Journalist, HR Executive, Educator, Policy Researcher`. The other 12 are plausible but unsourced. The fallback at `:192` (management sectors) never fires on MA because every record has roles. |
| 22 | Beyond Admission | `BeyondAdmissionSection.tsx:12, 30, 75` | UNSOURCED | Alumni intros, partner-network referrals, `triggers these automatically`. Hidden on MBA first-hand hubs and on all BCA pages, shown on every MA page (`UniProgramBody.tsx:607`). |
| 23 | **Top Hiring Companies** | `TopHirers.tsx:30` via `UniProgramBody.tsx:608` | **FABRICATION RISK** | `{uni} MA alumni have joined these organisations. Placement support includes resume workshops, mock interviews, and a live job portal.` on 21 records. 18 show `Government Departments, NGOs, Think Tanks, Media Houses, Ed-tech firms`. IGNOU shows `Universities, Government Departments, NGOs, Media Houses, Think Tanks`. Andhra shows `NGOs, Government Organisations, Research Institutes, Educational Institutions`. Parul shows Apple, Tesla and Google on an MA in English Language Teaching. Category words rendered as company chips. |
| 24 | Studied here / Student voices | static | GOOD | |
| 25 | Red Flags | `RedFlagsBlock.tsx:73-77` | TEMPLATED, acceptable | MA has no generator, so the 3 generic flags render. They are honest. The sourced JSON flags are lost (row 7). |
| 26 | Comparison | `ComparisonTable.tsx` | issue | `How AUOA Compares`, `How UOC Compares`, `How MUOSA Compares` (abbr). Live IGNOU table shows a dash for NAAC on Calicut, DBRAU and SVU, whose records hold A+. |
| 27 | **Honest Verdict** | `HonestVerdict.tsx:56-57` | **WRONG PROGRAMME** | No MA entry, so MA gets the MBA lists: `Working professionals with 0–5 years experience aiming for a management role`, `Budget-conscious students who cannot afford a full-time MBA`, `You need the IIM/XLRI/ISB campus brand...`, `You want a 1-year accelerated full-time MBA format`. Live on all 3 sampled hubs and the spec page. |
| 28 | FAQs + FAQPage | `UniProgramBody.tsx:249-299` | mostly GOOD | Fee, validity, NAAC, duration are data-backed. Eligibility question dropped (no `programmeEligibility`). Exam answer from university-level `u.examMode` on 5 hubs. JSON FAQs replace the set on the 7 JSON hubs. |
| 29 | Quick Facts sidebar | `QuickFactsCard.tsx:29` | mixed | Exams row from university-level `u.examMode` where confirmed. |

### 2B. MA spec page, generic branch (all 179): `[program]/[spec]/page.tsx` -> `UniSpecBody.tsx:690-800`

Shared blocks carry the hub ratings above: Who Can Apply (MBA `forWho`, `UniSpecBody.tsx:710`), Classes and Exams (`:715-716`), Fees (`:730`), Admission (`:745`), Placements and roles (`:746`), Beyond Admission (`:748`), **TopHirers** (`:749`), Red Flags, Comparison, **Honest Verdict** (`:776`).

Spec-only blocks:

| Block | Source | Rating | Exact string / note |
|---|---|---|---|
| Head | `[spec]/page.tsx:62-68` | TEMPLATED | `fees on request, eligibility, syllabus and admission 2026` on a page with none of the three. Title frozen. |
| H1 | `UniHero.tsx:61` | TEMPLATED | `{Name} Online MA in {spec}: Syllabus, Fees & Career Outcomes {year}`. |
| Overview | `SectionAbout.tsx:126, 135` | UNSOURCED + bug | `who want to build expertise in {spec} without stepping away from work` (`:126`). `The degree carries the same institutional weight as an on-campus MA and is valid for private sector employers, government recruitment portals, and further postgraduate studies.` (`:135`). `:126` prints `accredited NAAC {u.naac}` with no guard, so BRAOU (no grade) renders `accredited NAAC .` on its indexed `/ma/telugu` page. |
| **Curriculum Deep Dive** | `UniSpecBody.tsx:298` -> `getSpecFallback` (`lib/content.ts:1221-1240`) | **WRONG PROGRAMME** | All 179 pages. `gives you both the broad management/technical foundation of the degree` (`:1226`). Skills: `MA-level analytical and management skills`, `Industry tools specific to Psychology sector`, `Business communication and presentation skills` (`:1228`). Why: `strong industry demand`, `UGC DEB-approved degree valid for private sector employment` (`:1227`). Career Path: `Psychology Executive / Associate`, `Management Trainee`, `Psychology Manager`, `Head of Psychology / Director`, `General Manager / VP` (`:1230-1232`). |
| Syllabus | `getSyllabus` / `RequestSyllabusCard` | gap | Request card on 178/179. Andhra Sociology shows a manifest syllabus. No legacy `MASTER_SYLLABUS` MA rows found, so the BCA sem5/sem6 bug does not apply. |
| FAQ: valid for jobs | `UniSpecBody.tsx:370` | UNSOURCED | `The degree is identical to an on-campus degree.` In FAQPage (live Mody). |
| FAQ: work while studying | `UniSpecBody.tsx:373` | **UNSOURCED, in schema** | `Yes. Live sessions on weekends, recordings available 24/7.` In Mody's live FAQPage JSON-LD. Prints on every MA spec page with confirmed delivery. |
| FAQ: careers | `UniSpecBody.tsx:374` | WRONG PROGRAMME | `{spec} Executive / Associate and other roles.` from the fallback. |
| FAQ: syllabus | `UniSpecBody.tsx:375` | WRONG PROGRAMME, in schema | `Key areas include: Core Psychology domain knowledge, MA-level analytical and management skills, Industry tools specific to Psychology sector, Business communication and presentation skills.` |
| FAQ: exam | `UniSpecBody.tsx:377` | mixed | University-level `u.examMode`. |
| Spec JSON path, if one is ever added | `UniSpecBody.tsx:575, 657-662` | latent | Hardcoded `Who Hires {spec} MBAs` and `Compare {spec} MBA at other universities` -> `/programs/mba`. Fix before any MA spec JSON ships. |

### 2C. Head and layout leftovers

- `app/universities/[id]/[program]/layout.tsx:122, 129` builds a description from raw `pd.fees` (`₹48K – ₹117K total`) and `January 2027 admissions open till March`. The hub and spec pages override title, description and keywords, so this is dead today. It becomes live for any field a child page stops setting. Delete the fee and date from the layout.
- Hub keywords `online MA placements`, `online MA reviews` (`[program]/page.tsx:113-114`).

### 2D. Which BCA rules MA needs

| BCA rule (2 Dec) | Where | MA needs it? |
|---|---|---|
| `hideLists` on Who Can Apply | `UniProgramBody.tsx:497`, `UniSpecBody.tsx:710` | **Yes.** All 52 `forWho` lists are MBA, BA or generic copy. |
| No TopHirers, no Beyond Admission | `UniProgramBody.tsx:607-608`, `UniSpecBody.tsx:748-749` | **Yes.** 21 unsourced lists, category words as companies, Apple/Tesla on Parul. |
| No roles list, no management fallback | `SectionPlacements.tsx:17-18, 190` | **Yes.** 30/30 unsourced, 18 cloned. |
| Exam line only from a sourced guide | `bcaExamLine`, `SectionClasses.tsx:25`, `SectionExams.tsx:72`, `QuickFactsCard examValue` | **Yes.** `u.examMode` is MBA-confirmed. 9 profiles hold MA exam data to use instead. |
| Live Sessions row only when sourced; no mobile-app line | `SectionClasses.tsx:27-28` | **Yes.** |
| No capstone row | `SectionExams.tsx:98` | **Yes.** Some MAs have a dissertation (Galgotias, Manav Rachna optional), most do not say. Print only from source. |
| Overview without live/recorded, career field or capstone | `SectionAbout.tsx:142-146, 153-158, 169` | **Yes**, and the MA overview also needs its own career phrase or none (the MBA one prints today). |
| AdmissionSteps neutral docs, start date and entrance lines | `AdmissionSteps.tsx:29-31, 58` | **Yes.** |
| Programme-safe spec content, no fallback | `getBcaSpecContent`, `UniSpecBody.tsx:298` | **Yes, stricter.** No `SPEC_CONTENT` entry fits an MA subject, so MA should get `null` (no Curriculum Deep Dive) until an MA guide supplies sourced topics. |
| Spec FAQ: no live-session, no syllabus claim, no "identical to on-campus" | `UniSpecBody.tsx:370, 373, 375` | **Yes.** |
| `careerOutcome` cleaner | `UniHero.tsx:102`, `bcaCareerOutcome` | **Yes.** Strip "ideal for civil services..." and "recognised for corporate hiring". |
| Eligibility block from guide or profile, never `u.eligibility` | `BcaEligibilityBlock`, `getBcaProfileEligibility`, `bcaEligibilityAnswer` | **Yes.** 19 resolving hubs have a sourced profile value. |
| Guide slot (`data/bca-guides/{id}.json`, validated sources) | `lib/bca-guides.ts`, `BcaGuideSections` | **Yes**, as `data/ma-guides/` fed by the verify sheets now being collected. |
| Fee components gate | `NO_UNSOURCED_BCA_FEE_COMPONENTS` | **Yes** for Parul, IGNOU, CCS, DDU MA. |
| Legacy syllabus repair | `lib/syllabus.ts` | No. MA has no legacy rows. |
| Red Flags rewrite | `RedFlagsBlock.tsx:40-50` | Optional. The generic MA set is already honest. Better: fix the JSON shape so the sourced flags render (row 7). |

Recommendation: do not copy `isBca` again. Introduce one predicate, for example `sourcedOnlyProgramme(program)` true for BCA and MA, and switch the eleven BCA checks to it. The M.Com, MSc, BA and BSc pages have the same exposure and can join later.

## 3. Placeholder cluster

**18 universities** share one 7-subject list (`English, Political Science, Sociology, Psychology, Economics, History, Public Administration`), one roles list, one hirer list, one `careerOutcome` template and the same `u.forWho` shape (`Students in {city} and nearby cities`). 17 also share one of three fee strings. All values sit in `lib/data.ts` as escaped unicode (`'₹48K – ₹117K'`), so a plain grep for `₹48K` misses them.

| Fee string in `pd.fees` | Universities |
|---|---|
| `₹48K – ₹117K` (9) | Jamia Hamdard, DAVV Indore, Madurai Kamaraj, Jammu, Dayalbagh, MDU Rohtak, MJP Rohilkhand, Meenakshi, Mody |
| `₹58K – ₹130K` (5) | JNU, KIIT, Mumbai, Banasthali, GGSIPU |
| `₹39K – ₹97K` (3) | Bangalore, GJU Hisar, SAGE |
| `₹30,500` (passes the gate) | DDU Gorakhpur, same specs, roles, hirers and outcome |

**Where the values print today:**
- **Fee strings:** nowhere on a rendered page. `getDisplayFee` rule 4d (`lib/fees.ts:189-205`) suppresses a range shared by two universities, so hero, fee block, FAQ, title and description show the counsellor line or "fees on request". The only reader left is the dead layout description (`[program]/layout.tsx:122`). `u.feeMin`/`u.feeMax` (for example MJPRU 75000/180000) are MBA-led and not printed on MA pages.
- **Spec list:** spec grid, hub FAQ "7 specialisations: ...", hero eyebrow count, description `7+ specialisations`, programme schema description, 128 spec pages, `/programs/ma/{subject}` counts (`23 UGC-DEB entitled universities offer an online MA in Sociology`), and the `/programs/ma` explainer (`ProgramHubClient.tsx:51` names Public Administration among the subjects offered "most often", a count the clone inflates).
- **Roles:** "Common Roles After MA" on 18 hubs and 128 spec pages.
- **Hirers:** TopHirers on the same pages.
- **`careerOutcome`:** hero sub line on 18 hubs.

**Indexed and in the sitemap (60 spec pages, 1 hub):**
- Hub: DDU Gorakhpur only.
- JNU 6, Mumbai 6, Bangalore 6, Mody 7, Jammu 5, MJPRU 5, MDU 4, Jamia 3, DAVV 3, MKU 3, GGSIPU 3, Banasthali 2, GJU 2, DDU 2, KIIT 1, Dayalbagh 1, Meenakshi 1, SAGE 0. Full URL lists are in section 1C.

**Already on record:** `audits/verify/c4-hidden-hub-fees-2026-11-28.md` found MJPRU `₹10,000` per year (no programme total) and Jamia `₹8,500` (MAIS) / `₹7,000` (MAPS) per semester, and flags both strings as 4d placeholders.

## 4. SEO and GEO pass on live pages

Fetched 3 Dec 2026 with cache-busters. All return 200. Robots tags match the code.

| Page | Title (frozen) | Robots | Words | Schema types | Answer-first passage | Citability (0-100) |
|---|---|---|---|---|---|---|
| /universities/ignou-online/ma | `IGNOU Online MA Fees 2026: ₹18,000 \| edifyedu.in` | index | 2,231 | EducationalOccupationalProgram, Course, 2x BreadcrumbList, FAQPage (9), plus sitewide Organization, WebSite, Person, ItemList, WebPage | No. The overview is the MBA template. Fee answer only in FAQ. | 25 |
| /universities/andhra-university-online/ma | `Andhra University Online MA 2026 \| edifyedu.in` | index | 1,875 | same set, FAQPage (9) | No. Fee and exam both counsellor lines although the profile holds the exam mode. | 15 |
| /universities/university-of-calicut-online/ma | `Calicut University Online MA 2026 \| edifyedu.in` | index | 1,957 | same set, FAQPage (5, from JSON) | Partly: the JSON TL;DR is a good 2-sentence answer. The sourced UGC-DEB section is dropped. | 30 |
| /universities/mody-university-online/ma/psychology | `Mody University MA Psychology 2026 \| edifyedu.in` | index (hub is noindex) | 1,993 | Course, BreadcrumbList, FAQPage (8) | No. Subject unverified; fallback MBA careers. | 5 |
| /programs/ma | `Online MA Degree in India 2026: 52 UGC-DEB Universities` | index | n/a (52 cards) | Course, BreadcrumbList, ItemList; no FAQPage | Yes, the "What is Online MA?" paragraph and 4 Quick Answers (Regulation 22 cited). | 40 |

Descriptions (live):
- IGNOU: `IGNOU Online MA 2026: ₹18,000 fees, 23+ specs, NAAC A++. UGC-DEB approved. Check verified syllabus, placement data and honest review free at edifyedu.in.` The page has no syllabus and no placement data.
- Andhra and Calicut: `... Fee structure verified by our counsellor. UGC-DEB approved.` Pre-integration; local code prints `Fee on request from our counsellor.`
- Mody spec: `fees on request, eligibility, syllabus and admission 2026`.
- `/programs/ma`: accurate.

H1/H2 outline (all 3 hubs identical in shape):
- H1 `{Name} Online MA 2026: Fees, Placement, Syllabus & Reviews`
- H2 Programme Overview, Eligibility 2026 (H3 Good fit / Not ideal), Class Schedule and Delivery, Exams and Evaluation, Specialisations 2026, Fees 2026, How Your Degree Will Look, Admission Process, UGC-DEB ID, Placement Support (H3 Common Roles After MA), Beyond Admission (4 H3s), Top Hiring Companies, Studied here?, Red Flags, How {abbr} Compares, Honest Verdict, FAQs.
- The "Eligibility 2026" H2 has no eligibility under it on Andhra, IGNOU or Calicut. Only the MBA fit lists.

Thin and templated content:
- On the three hubs, the university-specific words are the hero numbers, the spec names, the fee (IGNOU only), the TL;DR (Calicut only) and the FAQ values. Everything listed in section 2A rows 9-27 is identical across MA hubs apart from the university name.
- The spec page adds one block, Curriculum Deep Dive, and it is the MBA fallback.

`/programs/ma` findings:
- **ItemList schema points at 404s.** It lists the first 20 universities as `/universities/{id}/ma` (`app/programs/[...slug]/page.tsx:787-792`). 9 of the 20 have no hub: AMU, Chandigarh, LPU, Bharathidasan, MUJ, JAIN, Shoolini, Gujarat, Mizoram. Live check returns 404 for JAIN, Chandigarh and AMU.
- **52 cards** include the 22 hubless universities (links go to the university page, which is fine) and the 18 clones.
- Junk city strings on cards: `Central`, `South`, `North`, `West` for PSSOU, Calicut, DBRAU, SVU, CUTN, BRAOU, Silver Oak. Empty `NAAC ✦` badge on the 7 newly recognised universities.
- `Sorted by NIRF rank` (`ProgramHubClient.tsx:142`), but Chandigarh (#19 University) sits above JNU (#2 University) because the sort is Management rank first.
- Quick Answers say `Each card below` (`ProgramHubClient.tsx:156`) but render after the cards.
- Quick Answers have no FAQPage markup. The comparison table renders (one `<table>`).
- `Course` schema has edifyedu.in as provider (same issue as BCA).

What a searcher for "{university} online MA" needs and the page lacks:
1. **Which MA subjects are offered online** (not ODL), from the university. Today the list is cloned on 18 hubs and contradicted by the profile on at least 9.
2. **Fee per subject and per year**, with exam and registration fees. 4/30 print a fee, and IGNOU prints one figure for 23 programmes.
3. **Eligibility per subject.** Subject-specific rules are common (SVU Economics needs Economics at degree level, BRAOU Telugu needs Telugu, CCS History needs History, Bangalore English needs 50% in English). 0/30 show it, 19 profiles hold it.
4. **Exam mode and centre.** Dayalbagh is centre-based pen and paper, Andhra and KIIT are online proctored, IGNOU is assignments plus term-end exam. 0 of these render.
5. **Online vs ODL.** For state and open universities the same MA often runs in both modes. This is the question that decides validity, and no MA page answers it.
6. **NET/SET, B.Ed and PhD eligibility** after an online MA. Programme-level, sourced from UGC regulations.
7. **Semester-wise syllabus.** None.

Citability gaps:
- No passage answers "Is {university} online MA valid / which subjects / what fee" in one sourced sentence on 23 of the 30 hubs.
- The best MA passage on the site is the `/programs/ma` explainer and Quick Answers. The 7 JSON TL;DRs are second.
- The unsourced FAQ answers (`Live sessions on weekends`, `MA-level analytical and management skills`) sit inside FAQPage, so an AI engine that trusts the markup would quote them.

## 5. Prioritised fix list

### 5a. Template rules for MA pages (code)

P0, remove or gate. No new facts needed.
1. **Honest Verdict:** add an MA entry or hide the block for MA (`HonestVerdict.tsx:56-57`). MBA lists on every MA page.
2. **Who Can Apply lists:** pass `hideLists` for MA (`UniProgramBody.tsx:497`, `UniSpecBody.tsx:710`) and add no MA defaults (`SectionWhoCanApply.tsx:39`).
3. **Spec Curriculum Deep Dive:** MA gets `null` from spec content (`UniSpecBody.tsx:298`), so no `getSpecFallback` MBA copy on 179 pages. Same for the careers and syllabus FAQ answers (`:374-375`).
4. **Spec FAQ claims:** drop `Live sessions on weekends, recordings available 24/7` and `identical to an on-campus degree` for MA (`UniSpecBody.tsx:370, 373`). Both are in FAQPage.
5. **TopHirers and Beyond Admission:** hide on MA (`UniProgramBody.tsx:607-608`, `UniSpecBody.tsx:748-749`).
6. **Roles list:** hide on MA (`SectionPlacements.tsx:18`).
7. **Overview:** MA branch without the MBA career phrase, live/recorded sessions, "strong institutional credibility" and capstone (`SectionAbout.tsx:149, 162, 169`); spec branch without `:135` and with a NAAC guard on `:126` (BRAOU prints `accredited NAAC .`).
8. **Classes, Exams, Admission:** gate Live Sessions, drop the mobile-app sentence, drop the capstone row, use neutral admission lines for MA (`SectionClasses.tsx:22, 27`, `SectionExams.tsx:98-102`, `AdmissionSteps.tsx:5, 7, 58`). Exam mode for MA only from a sourced MA value, never `u.examMode` (`SectionClasses.tsx:25`, `SectionExams.tsx:72`, `QuickFactsCard.tsx:29`, FAQ `UniProgramBody.tsx:290`, `UniSpecBody.tsx:373, 377`).
9. **Fee block components:** no lender or digital-material lines on MA without a source (`FeeBreakdown.tsx:164, 176`).
10. **Hero sub:** clean MA `careerOutcome` like `bcaCareerOutcome` (`UniHero.tsx:102`).
11. **Content JSON shape:** accept `ugcDeb` as a string and `redFlags` as a string array, or migrate the 7 MA JSONs (and check the BCA/MCom stubs written the same day) (`UniProgramBody.tsx:455, 638`). This restores sourced copy rather than removing anything.
12. **Spec robots:** a spec page should not index while its hub is noindex for a placeholder reason, or while its subject is unverified. Either add the 60 cluster spec URLs to `lib/data/spec-noindex-urls.json` (the existing mechanism, it also prunes them from `valid-urls.json` via `scripts/prune-noindex-hub-urls.js`) or make `[spec]/page.tsx:89` consult `shouldIndexProgrammeHub`. Noindex is reversible and is not a URL deletion, so it is inside the autonomy rules. Check GSC clicks on these 60 first.
13. **`/programs/ma` ItemList:** only list universities whose hub resolves and is indexable (`app/programs/[...slug]/page.tsx:787-792`). Today 9 of 20 entries 404.
14. **Generalise the BCA predicate** (section 2D) instead of adding `isMa` beside `isBca` in eleven places.

P1:
15. Hub keywords: drop `placements` and `reviews` (`[program]/page.tsx:113-114`).
16. Layout description: delete raw `pd.fees` and the dated admissions line (`[program]/layout.tsx:122, 129`).
17. Spec JSON path: replace the hardcoded `MBAs` heading and MBA compare CTA before any MA spec JSON ships (`UniSpecBody.tsx:575, 657-662`).
18. `/programs/ma`: label the sort honestly, fix "Each card below", add FAQPage for the Quick Answers, fix the junk city strings and empty NAAC badges.
19. Specialisation grid line `for detailed syllabus and career scope` (`SpecializationGrid.tsx:28`) and the request-card promise `Verified from university portal · Free · 24h delivery` (`RequestSyllabusCard.tsx:63`), on all programmes.

### 5b. Data fact fixes (need the verify sheets at `audits/verify/{id}-online-ma-2026-12.md`)

Verify sheets started arriving while this audit ran (`audits/verify/parul-university-online-online-ma-2026-12.md`, `audits/verify/ma/`). Order by exposure (indexed pages first):
1. **Placeholder cluster spec lists (18 universities).** Replace the 7-subject clone with the subjects each university offers in online mode. Profiles already give the answer for Jamia (Islamic Studies, Political Science), KIIT (Economics), Dayalbagh (Theology), Meenakshi (English), Banasthali, Bangalore, MDU and MJPRU. Confirm on deb.ugc.ac.in/Home/HEI_Prog_List, which has the mode column.
2. **Mode check for the 10 with no profile:** JNU, DAVV, MKU, Mumbai, Jammu, GGSIPU, GJU, Mody, SAGE, DDU. If DEB does not list an online MA, add them to the programme mode gate.
3. **Clear the cloned `pd.roles`, `pd.topCompanies` and `careerOutcome`** on the 18, and Parul's Apple/Tesla/Google list. Keep only what an official page states, with a source.
4. **Fees.** Replace the three placeholder strings with per-subject sourced fees, or leave the counsellor line. MJPRU (₹10,000 per year) and Jamia (₹8,500 / ₹7,000 per semester) are already sourced in the C4 sheet; print them as per-period, never as totals. Symbiosis (`₹1L`) and Andhra (`₹30,000 total`) need exact rupee values; Symbiosis is a major university, so list it for Rishi rather than change it. IGNOU: per-programme fees, not ₹18,000 for all 23.
5. **IGNOU spec list:** align the 23 specs with the online list in its profile. Merge Gandhian Studies and Peace Studies. Decide what happens to `community-development` and `educational-technology`, which are indexed but not on the online list.
6. **CCS:** online MA is History only per its profile; the other 5 specs are ODL.
7. **Eligibility per subject** into `pd.eligibility` or an MA guide, from the 19 profiles first (SVU, BRAOU, CCS, Bangalore, CUTN, Silver Oak, Meenakshi, Dayalbagh and others). Replace BRAOU's generic string.
8. **Exam mode for the MA**, from the profiles: Andhra (online proctored), Jamia (online proctored via LMS), KIIT (online proctored), Bangalore (online), Dayalbagh (centres, pen and paper), Meenakshi (proctored), IGNOU (assignments plus term-end), SVU (per regulations). Parul "from home" must be re-confirmed for the MA.
9. **`u.forWho` / `u.notFor`** copy for Calicut (BA and MBA lines), Andhra and Parul (MBA lines), if the lists are kept at all after 5a item 2.
10. **NAAC for the 7 newly recognised universities** (empty badge on `/programs/ma`, a dash in comparison tables) and BRAOU's missing grade, cross-checked against Supabase via `scripts/lib/supabase-uni-map.mjs`.

### 5c. Guide sections to add (MA guide slot, existing pages only)

These fit the content freeze because they add sections to existing pages. Each needs an official source and a checked-on date.
1. **"Which MA subjects run online at {university}"**, answer-first, with the DEB register row and the university page as sources, and a line on whether the same subject also runs in ODL mode.
2. **Eligibility per subject**, answer-first (degree, subject requirement, minimum %, reserved-category relaxation). Feeds the hero tile, the FAQ and `programPrerequisites`.
3. **Fee per subject**, per year or per semester as published, plus exam and registration fees, marked indicative with a verify link.
4. **Exam pattern**: mode, centre or home, internal/external split, assignments.
5. **Semester-wise syllabus** per subject from the university's syllabus PDF, into `syllabus-manifest.json` as `ma.{subject}`, so spec pages get a real syllabus instead of the fallback.
6. **"After an online MA"** on `/programs/ma` and linked from hubs: NET/SET, B.Ed, PhD and government-recruitment eligibility, sourced from UGC regulations (Regulation 22 equivalence is already cited there).
7. **Dissertation or project**, only where the university states one (Galgotias, Manav Rachna optional, Meenakshi internship).
8. **Post-freeze (after 9 Jan 2027):** build `programDetails.MA` for the 18 hubless universities that already have a sourced profile, starting with the major ones (LPU, MUJ, SMU, JAIN, Shoolini, Galgotias), whose fees are Rishi's to set.
