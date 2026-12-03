# MCA page inventory and copy audit, 3 Dec 2026

Read-only audit of every MCA page on edifyedu.in. Nothing in the site was changed. Data comes from `lib/` helpers evaluated with `npx tsx` against branch `claude/mca-enrichment-54b5d0` (323798e1, the integ/2026-11-28 base). No dev server was started, so the page notes below come from the render logic, not live HTML. UGC-DEB status comes from the register at https://deb.ugc.ac.in/Home/HEI_Prog_List, checked 2026-12-03 (scratchpad `deb/deb-mca-2026-12-03.csv`, 488 MCA rows).

Model: `audits/bca-inventory-2026-12-02.md`. The BCA P0 cleanup (840bb450) gated its fixes on `program === 'BCA'`, so every one of those leaks still prints on MCA pages. Section 3 lists them with file:line.

## Scope in numbers

- **74** universities carry `MCA` in `u.programs`. **67** have `programDetails.MCA`, so **67 hubs** are served. All 67 are in `programme-allowlist-mca.json` and `valid-urls.json`.
- **7** list MCA in `u.programs` but have no `programDetails.MCA`. Their hub 404s (class A), yet they still count in `/programs/mca` ("74 universities"), its cards and its ItemList JSON-LD (3 of the first 20 ItemList URLs are 404s: Anna, Andhra, Mumbai). They are Andhra, Anna, Central University of Himachal Pradesh, Integral, KSOU, Madurai Kamaraj and Mumbai.
- `programs-manifest.json` holds **293** MCA rows over **75** universities. Two of them (dy-patil-university-online, sastra-university-online) do not list MCA at all, so those rows serve nothing.
- **Hubs indexed: 67 of 67.** No MCA pair is in either mode gate (`lib/data/mode-unverified-programmes.json`, `MODE_UNVERIFIED_PROGRAMMES` in `lib/seo/mode-unverified.ts`). The reason for indexing splits three ways:
  - **24** by content JSON (all with no fee).
  - **17** by a fee that prints (exact rupees).
  - **26** by `getDisplayFee(...).ok` on an abbreviated `pd.fees` such as `₹1.3L`, while `getExactFee` returns none and the body prints the counsellor line. These pages are indexed on a fee nobody can see.
- **Spec pages: 218** generated. **181** indexed, **37** noindex (`lib/data/spec-noindex-urls.json`). **0** spec content JSONs (`lib/data/page-content/*-mca-*.json`), so every MCA spec page renders the generic branch of `UniSpecBody`.
- **Curriculum Deep Dive on spec pages:** 118 use `getSpecFallback` (MBA careers ladder). 100 use `SPEC_CONTENT`: AI 25, Cloud Computing 25 (including Full Stack, Software Engineering and Information Systems by alias), Cybersecurity 23, Data Science 20, **Business Analytics 6** (MBA copy via the `data analytics` alias), **Digital Marketing 1** (DY Patil Vidyapeeth).
- **Eligibility on 3 of 67 hubs** (Jamia Hamdard, CCSU, Sri Siddhartha, from `pd.eligibility`). The other 64 print an `Eligibility 2026` H2 with no rule under it, only the fit lists. **50** profile files (47 for served hubs) hold a sourced `programmes.MCA.eligibility` that no template renders.
- **Exam mode printed on 27 of 67**, all from the university-level `u.examMode` (14 "Exams are online.", 12 "Online proctored examinations from home", VIT exam centre). **45** profiles (42 for served hubs) hold a programme-level `programmes.MCA.examMode`, unrendered.
- **Hub syllabus on 34 of 67** from `syllabus-manifest.json` (no source field on any entry; 24 show 4 semesters, MAHE 3, 7 show 2, MUJ and SRMIST 1, each under the heading of a full syllabus). VTU's manifest entry sits under the key `visvesvaraya-technological-university-online`, which matches no record, so the VTU hub gets the request card. 33 show `RequestSyllabusCard`. Spec pages also fall back to the legacy `MASTER_SYLLABUS` in `lib/content.ts`, so 188 spec pages show 1 to 4 semesters and 30 show the request card. The hub and its own spec pages can disagree (VIT: request card on the hub, 4 legacy semesters on every spec page).
- **Top Hiring Companies on 54 hubs** and their spec pages. **52** carry the identical list `TCS, Infosys, Wipro, HCL, Tech Mahindra, Cognizant, Capgemini, Accenture` (T8 below). No source on any.
- **Hero sub line "recognised for corporate hiring" / "valid for corporate hiring" on 61 of 67** (`pd.careerOutcome`).
- **MBA-written `u.forWho` on 55 hubs.** Amity and MUJ have a first-hand file, so they print the typed MCA defaults instead.
- **Legacy meta descriptions on 52 of 67 hubs** (`MASTER_SYLLABUS[...].metaDesc` beats the code-built description). **35** of them print `Rs. NNK total`. Several contradict the body fee (section 2C).
- **UGC-DEB MCA status (all 74):** 68 have an Online(OL) row for 2026-27, 4 have ODL only for 2026-27 (Anna, KSOU, Madurai Kamaraj, Mumbai, all without a hub), 1 has OL 2025-26 only (Shobhit, Sr No 4078), 1 has no MCA row in any year or mode (Sri Siddhartha). Of the 67 served hubs, 65 have a 2026-27 OL row. Andhra (12277), CUHP (11523) and Integral (11304) hold a 2026-27 OL row but have no hub.
- **Profile `programmes.MCA`** exists for **53** universities (including 4 without a hub). Hub content JSON exists for 24 (9 "newly recognised" stubs, 15 "rule-4c placeholder fee" files).

### Name-matching notes for the DEB register

The register uses legal names. Matches that needed care:
- `manipal-university-jaipur-online` = "Manipal University", Rajasthan (11945). `sikkim-manipal-university-online` = "Sikkim- Manipal University" (12337).
- `amity-university-online` = "Amity University", Uttar Pradesh (11479). Row 12351 is Amity Rajasthan, and it is labelled UG.
- `sgt-university-online` = "Shree Guru Gobind Singh Tricentenary University" (11522). `dayananda-sagar-university-online` = "Dayanand Sagar University" (11612). `christ-university-online` = "Christ" (12426). `st-aloysius-university-online` = "St. Aloysius" (13460).
- `chhatrapati-shahu-ji-maharaj-university-online` = "Chatrapati Shahuji Maharaj Kanpur University" (4951). `vtu-online` = "Visveswaraiah Technological University", 3 rows: 11163 (MCA), 4942 (MCA AI and Data Science), 4943 (MCA Cyber Security and Cloud Computing).
- `dr-dy-patil-vidyapeeth-online` = "DR. D.Y. PATIL VIDYAPEETH" (13968). Row 12268 "D.Y. Patil" (Maharashtra, deemed) is ambiguous between the Pune and Navi Mumbai institutions. DY Patil is hands-off, so it is noted only.
- `shobhit-university-online`: only "Shobit Institute of Engineering & Technology" 4078 (2025-26 OL) and 2024-25 "Online (Recognised)". No 2026-27 row in any mode.
- `sri-siddhartha-academy-online`: zero rows anywhere in the full register (`deb.csv`), any programme.
- `dr-br-ambedkar-university-online` = "DR. B.R. AMBEDKAR UNIVERSITY", UP (13780). Do not confuse it with "Dr. B.R. Ambedkar Open University", Telangana (ODL 13834).

## 1. Inventory table

Legend for the Flags column:
- **T8 hirers**: the identical 8-company list above, printed under "Top Hiring Companies" with no source.
- **MBA forWho**: the "Good fit for" list is MBA copy from `u.forWho`.
- **corp-hiring hero**: hero sub line from `pd.careerOutcome` says the MCA is "recognised for corporate hiring" (or "valid for corporate hiring").
- **lending/study-material lines**: FeeBreakdown prints "EMI available through lending partners" and "Study Material: Included (digital)".
- **exam "X" (uni-level)**: the exam line comes from the university-level `u.examMode`, not an MCA source.
- **meta "Rs. NNK total"**: the hub meta description comes from the legacy `MASTER_SYLLABUS` row and prints that figure.
- **major (fees frozen)**: on the brief's major list. Fee differences are noted, never changed.

Columns: Hub indexed (and why), DEB 2026-27 Online(OL) row with Sr No, spec pages (noindex count), hub content JSON, profile `programmes.MCA`, MCA fee (`pd.fees` in lib/data.ts / what the body prints), flags.

| University id | Hub indexed | DEB 2026-27 OL | Spec pages | Hub JSON | Profile MCA | Fee: data.ts / body | Flags |
|---|---|---|---|---|---|---|---|
| jain-university-online | Y (fee) | Y #12439 | 12 | N | Y | ₹1.3L / From ₹1,30,000 | major (fees frozen); T8 hirers; MBA forWho; corp-hiring hero; lending/study-material lines; exam "Online" (uni-level); meta "Rs. 160K total" |
| amity-university-online | Y (fee) | Y #11479 | 6 | N | Y | ₹1.99L / ₹1,99,000 | major (fees frozen); corp-hiring hero; lending/study-material lines; exam "fromHome" (uni-level); meta "Rs. 170K total" |
| lovely-professional-university-online | Y (fee) | Y #12340 | 6 | N | Y | ₹1,17,440 to ₹1,30,000 / ₹1,17,440 to ₹1,30,000 | major (fees frozen); T8 hirers; MBA forWho; corp-hiring hero; exam "fromHome" (uni-level) |
| dayananda-sagar-university-online | Y (fee gate only, no fee printed) | Y #11612 | 25 | N | Y | ₹1.3L / counsellor line | T8 hirers; MBA forWho; corp-hiring hero; exam "Online" (uni-level); meta "Rs. 130K total"; MBA-type spec: Business Analytics; Digital Marketing Technology |
| upes-online | Y (JSON) | Y #11395 | 3 | Y | Y | Not published / counsellor line | major (fees frozen); T8 hirers; MBA forWho; corp-hiring hero; exam "Online" (uni-level) |
| parul-university-online | Y (fee) | Y #11464 | 3 | N | Y | ₹1,20,000 / ₹1,20,000 | major (fees frozen); T8 hirers; MBA forWho; corp-hiring hero; lending/study-material lines; exam "fromHome" (uni-level); meta "Rs. 30K total" |
| amrita-vishwa-vidyapeetham-online | Y (fee gate only, no fee printed) | Y #12423 | 3 | N | Y | ₹1.4L / counsellor line | major (fees frozen); T8 hirers; MBA forWho; corp-hiring hero; exam "fromHome" (uni-level); meta "Rs. 140K total" |
| mangalayatan-university-online | Y (fee gate only, no fee printed) | Y #11343 | 1 | N | Y | ₹67K / counsellor line | T8 hirers; MBA forWho; corp-hiring hero; exam "fromHome" (uni-level); meta "Rs. 67K total" |
| shoolini-university-online | Y (fee gate only, no fee printed) | Y #10825 | 5 | N | Y | ₹1.3L / counsellor line | major (fees frozen); T8 hirers; MBA forWho; corp-hiring hero |
| manipal-university-jaipur-online | Y (fee) | Y #11945 | 7 | N | Y | ₹1,47,600 to ₹1,64,000 / ₹1,64,000 | major (fees frozen); corp-hiring hero; lending/study-material lines; exam "fromHome" (uni-level); meta "Rs. 164K total" |
| galgotias-university-online | Y (fee gate only, no fee printed) | Y #11401 | 1 | N | Y | ₹84.2K / counsellor line | major (fees frozen); T8 hirers; MBA forWho; corp-hiring hero; exam "Online" (uni-level); meta "Rs. 84K total" |
| sikkim-manipal-university-online | Y (fee) | Y #12337 | 1 | N | Y | ₹1.1L / ₹1,10,000 | major (fees frozen); T8 hirers; MBA forWho; corp-hiring hero; lending/study-material lines; exam "fromHome" (uni-level); meta "Rs. 110K total" |
| yenepoya-university-online | Y (fee gate only, no fee printed) | Y #11173 | 2 (2 N) | N | Y | ₹50K / counsellor line | major (fees frozen); T8 hirers; MBA forWho; corp-hiring hero; exam "fromHome" (uni-level); meta "Rs. 50K total" |
| sharda-university-online | Y (fee) | Y #11575 | 5 | N | Y | ₹1.2L / ₹1,20,000 | major (fees frozen); T8 hirers; MBA forWho; corp-hiring hero; lending/study-material lines; meta "Rs. 120K total" |
| vignan-university-online | Y (fee) | Y #9898 | 3 (2 N) | N | Y | ₹90K / ₹90,000 | major (fees frozen); MBA forWho; corp-hiring hero; meta "Rs. 90K total" |
| manipal-academy-higher-education-online | Y (fee) | Y #12124 | 6 | N | Y | ₹2.2L / ₹2,20,000 | major (fees frozen); T8 hirers; MBA forWho; corp-hiring hero; exam "fromHome" (uni-level); meta "Rs. 220K total" |
| kl-university-online | Y (fee gate only, no fee printed) | Y #9892 | 4 | N | Y | ₹65.5K / counsellor line | major (fees frozen); T8 hirers; MBA forWho; corp-hiring hero; exam "Online" (uni-level); meta "Rs. 65K total" |
| chandigarh-university-online | Y (fee) | Y #11730 | 4 | N | N | ₹1.55L / ₹1,55,000 | major (fees frozen); T8 hirers; MBA forWho; corp-hiring hero; exam "Online" (uni-level); meta "Rs. 155K total" |
| vtu-online | Y (JSON) | Y #4942, #4943, #11163 | 4 (3 N) | Y | N | Not published / counsellor line | T8 hirers; MBA forWho; corp-hiring hero |
| integral-university-online | 404 | Y #11304 | 0 | N | N | - | no programDetails.MCA: hub 404s, still in u.programs and /programs/mca |
| manav-rachna-online | Y (fee gate only, no fee printed) | Y #12370 | 5 | N | Y | ₹1.1L / counsellor line | major (fees frozen); T8 hirers; MBA forWho; corp-hiring hero; exam "Online" (uni-level) |
| karnataka-state-open-university-online | 404 | N (ODL only 2026-27 #13180) | 0 | N | N | - | no programDetails.MCA: hub 404s, still in u.programs and /programs/mca |
| hindustan-institute-technology-online | Y (JSON) | Y #12464, #13479, #13784 | 3 (2 N) | Y | Y | Not published / counsellor line | T8 hirers; MBA forWho; corp-hiring hero |
| guru-ghasidas-vishwavidyalaya-online | Y (fee gate only, no fee printed) | Y #12295 | 2 (2 N) | N | N | ₹1.3L / counsellor line | T8 hirers; MBA forWho; corp-hiring hero; meta "Rs. 127K total" |
| dr-babasaheb-ambedkar-open-university-online | Y (fee gate only, no fee printed) | Y #12323 | 1 | N | Y | ₹50K / counsellor line | T8 hirers; MBA forWho; corp-hiring hero; meta "Rs. 50K total" |
| marwadi-university-online | Y (fee gate only, no fee printed) | Y #11477 | 3 (3 N) | N | Y | ₹89K / counsellor line | T8 hirers; MBA forWho; corp-hiring hero; meta "Rs. 89K total" |
| university-of-mysore-online | Y (JSON) | Y #11160 | 1 | Y | N | Not published / counsellor line | T8 hirers; MBA forWho; corp-hiring hero |
| charusat-university-online | Y (fee gate only, no fee printed) | Y #22 | 1 | N | N | ₹1.5L / counsellor line | T8 hirers; MBA forWho; corp-hiring hero; meta "Rs. 150K total" |
| gls-university-online | Y (fee) | Y #10848 | 2 (1 N) | N | N | ₹1,60,000 / ₹1,60,000 | T8 hirers; MBA forWho; corp-hiring hero; lending/study-material lines |
| maharishi-markandeshwar-university-online | Y (fee gate only, no fee printed) | Y #12367 | 1 | N | N | ₹1.0L / counsellor line | T8 hirers; MBA forWho; corp-hiring hero; meta "Rs. 100K total" |
| vivekananda-global-university-online | Y (JSON) | Y #11939 | 2 | Y | Y | Not published / counsellor line | T8 hirers; MBA forWho; corp-hiring hero; exam "Online" (uni-level); meta "Rs. 150K total" |
| uttaranchal-university-online | Y (fee) | Y #11369 | 1 | N | Y | ₹1,02,000 to ₹1,20,000 / ₹1,20,000 | major (fees frozen); T8 hirers; MBA forWho; corp-hiring hero; lending/study-material lines; exam "fromHome" (uni-level); meta "Rs. 120K total" |
| andhra-university-online | 404 | Y #12277 | 0 | N | Y | - | major (fees frozen); no programDetails.MCA: hub 404s, still in u.programs and /programs/mca |
| sgt-university-online | Y (fee) | Y #11522 | 5 (5 N) | N | Y | ₹98,000 / ₹98,000 | hirers (unsourced); MBA forWho; corp-hiring hero; lending/study-material lines |
| central-university-himachal-pradesh-online | 404 | Y #11523 | 0 | N | Y | - | no programDetails.MCA: hub 404s, still in u.programs and /programs/mca |
| vit-university-online | Y (fee gate only, no fee printed) | Y #11266 | 19 | N | Y | ₹1.6L / counsellor line | major (fees frozen); T8 hirers; MBA forWho; corp-hiring hero; exam "centre" (uni-level) |
| kurukshetra-university-online | Y (fee gate only, no fee printed) | Y #4935 | 1 | N | N | ₹76.6K / counsellor line | T8 hirers; MBA forWho; corp-hiring hero; exam "Online" (uni-level) |
| dr-dy-patil-vidyapeeth-online | Y (fee gate only, no fee printed) | Y #13968 | 6 | N | N | ₹1.9L / counsellor line | major (fees frozen); DY Patil: hands off; T8 hirers; MBA forWho; corp-hiring hero; exam "fromHome" (uni-level); MBA-type spec: Business Analytics; Digital Marketing Management; FinTech Management |
| christ-university-online | Y (fee gate only, no fee printed) | Y #12426 | 2 | N | Y | ₹2.3L / counsellor line | T8 hirers; MBA forWho; corp-hiring hero; exam "Online" (uni-level); meta "Rs. 230K total" |
| shobhit-university-online | Y (fee gate only, no fee printed) | N (OL 2025-26 only OL25-26 #4078) | 5 (5 N) | N | N | ₹70K / counsellor line | T8 hirers; MBA forWho; corp-hiring hero; meta "Rs. 70K total"; DEB: OL 2025-26 only |
| bharati-vidyapeeth-university-online | Y (fee) | Y #11698 | 12 | N | Y | ₹1,46,000 / ₹1,46,000 | major (fees frozen); T8 hirers; MBA forWho; corp-hiring hero; lending/study-material lines; exam "fromHome" (uni-level); meta "Rs. 134K total"; MBA-type spec: Data Management |
| assam-don-bosco-university-online | Y (JSON) | Y #11561 | 2 (2 N) | Y | Y | Not published / counsellor line | T8 hirers; MBA forWho; corp-hiring hero |
| desh-bhagat-university-online | Y (fee gate only, no fee printed) | Y #11380 | 2 (2 N) | N | Y | ₹1.2L / counsellor line | T8 hirers; MBA forWho; corp-hiring hero; meta "Rs. 117K total" |
| ganpat-university-online | Y (fee gate only, no fee printed) | Y #10844 | 1 | N | N | ₹97K / counsellor line | T8 hirers; MBA forWho; corp-hiring hero; meta "Rs. 97K total" |
| guru-nanak-dev-university-online | Y (JSON) | Y #11374 | 1 | Y | Y | Not published / counsellor line | T8 hirers; MBA forWho; corp-hiring hero |
| savitribai-phule-pune-university-online | Y (fee gate only, no fee printed) | Y #6355 | 1 | N | Y | ₹1.6L / counsellor line | T8 hirers; MBA forWho; corp-hiring hero; meta "Rs. 158K total" |
| anna-university-online | 404 | N (ODL only 2026-27 #12720) | 0 | N | Y | - | no programDetails.MCA: hub 404s, still in u.programs and /programs/mca |
| noida-international-university-online | Y (fee) | Y #11569 | 4 (4 N) | N | Y | ₹1.18L / ₹1,18,000 | T8 hirers; MBA forWho; corp-hiring hero; lending/study-material lines; meta "Rs. 118K total" |
| datta-meghe-university-online | Y (fee gate only, no fee printed) | Y #11700 | 1 | N | N | ₹70K / counsellor line | T8 hirers; MBA forWho; corp-hiring hero |
| centurion-university-online | Y (JSON) | Y #12390 | 1 | Y | Y | Not published / counsellor line | T8 hirers; MBA forWho; corp-hiring hero; meta "Rs. 120K total" |
| guru-kashi-university-online | Y (JSON) | Y #11627 | 1 | Y | Y | Not published / counsellor line | T8 hirers; MBA forWho; corp-hiring hero |
| jaipur-national-university-online | Y (JSON) | Y #11486 | 1 | Y | N | Not published / counsellor line | T8 hirers; MBA forWho; corp-hiring hero; meta "Rs. 106K total" |
| bs-abdur-rahman-university-online | Y (JSON) | Y #11353 | 1 | Y | Y | Not published / counsellor line | T8 hirers; MBA forWho; corp-hiring hero |
| srm-institute-science-technology-online | Y (fee gate only, no fee printed) | Y #10833 | 2 (2 N) | N | Y | ₹1.5L / counsellor line | major (fees frozen); T8 hirers; corp-hiring hero |
| gla-university-online | Y (fee) | Y #11289 | 4 | N | Y | ₹94,300 / ₹94,300 | major (fees frozen); T8 hirers; corp-hiring hero; lending/study-material lines; exam "Online" (uni-level); meta "Rs. 86K total" |
| jamia-hamdard-online | Y (fee gate only, no fee printed) | Y #12305 | 1 | N | Y | ₹87.5K / counsellor line | T8 hirers; corp-hiring hero; exam "Online" (uni-level); meta "Rs. 87K total" |
| graphic-era-university-online | Y (JSON) | Y #11320 | 1 | Y | Y | Not published / counsellor line | major (fees frozen); T8 hirers; MBA forWho; corp-hiring hero; meta "Rs. 35K total" |
| madurai-kamaraj-university-online | 404 | N (ODL only 2026-27 #12203) | 0 | N | N | - | no programDetails.MCA: hub 404s, still in u.programs and /programs/mca |
| university-of-mumbai-online | 404 | N (ODL only 2026-27 #13110) | 0 | N | N | - | no programDetails.MCA: hub 404s, still in u.programs and /programs/mca |
| chhatrapati-shahu-ji-maharaj-university-online | Y (JSON) | Y #4951 | 1 | Y | Y | Not published / counsellor line | T8 hirers; corp-hiring hero; exam "Online" (uni-level) |
| mats-university-online | Y (JSON) | Y #10829 | 1 | Y | N | Not published / counsellor line | T8 hirers; corp-hiring hero |
| mody-university-online | Y (JSON) | Y #11315 | 4 | Y | N | Not published / counsellor line | T8 hirers; corp-hiring hero |
| assam-down-town-university-online | Y (fee gate only, no fee printed) | Y #11545 | 2 | N | Y | ₹90K / counsellor line | T8 hirers; corp-hiring hero; meta "Rs. 90K total" |
| ignou-online | Y (fee gate only, no fee printed) | Y #13873 | 3 (2 N) | N | Y | ₹50,800 / counsellor line | hirers (unsourced); MBA-type spec: IT Management |
| choudhary-charan-singh-university-online | Y (fee) | Y #11991 | 1 | N | Y | ₹62,200 / ₹62,200 | MBA forWho; lending/study-material lines |
| dr-br-ambedkar-university-online | Y (JSON) | Y #13780 | 1 | Y | Y | Not published / counsellor line | MBA forWho |
| mohan-babu-university-online | Y (JSON) | Y #11595 | 1 | Y | Y | Not published / counsellor line | MBA forWho; corp-hiring hero; exam "Online" (uni-level) |
| sri-venkateswara-university-online | Y (JSON) | Y #12025 | 1 | Y | Y | Not published / counsellor line | MBA forWho |
| swami-rama-himalayan-university-online | Y (JSON) | Y #12012 | 1 | Y | Y | Not published / counsellor line | corp-hiring hero |
| ajeenkya-dy-patil-university-online | Y (JSON) | Y #13627 | 1 | Y | N | Not published / counsellor line | major (fees frozen); DY Patil: hands off; MBA forWho; corp-hiring hero |
| silver-oak-university-online | Y (JSON) | Y #12016 | 1 | Y | Y | Not published / counsellor line | MBA forWho; corp-hiring hero |
| srinivas-university-online | Y (JSON) | Y #13468 | 1 | Y | N | Not published / counsellor line | MBA forWho; corp-hiring hero |
| st-aloysius-university-online | Y (JSON) | Y #13460 | 1 | Y | Y | Not published / counsellor line | MBA forWho |
| sri-siddhartha-academy-online | Y (JSON) | N (none) | 1 | Y | Y | Not published / counsellor line | DEB: none |

Notes on the table:
- **Shobhit** is indexed on `₹70K` (fee gate only) while the register has no 2026-27 MCA row in any mode. Its MBA and BCA are already in the programme doubt list for the same reason; MCA is not.
- **Sri Siddhartha** is indexed on a "newly recognised" stub JSON that cites the August 2026 PDF list. The DEB register has no Sri Siddhartha row at all. This is the REVA pattern (a PDF name, no mode column, no register row).
- **VTU** carries 4 spec slugs. The register names two MCA programmes for VTU, AI and Data Science (4942) and Cyber Security and Cloud Computing (4943). The second one, `cyber-security-cloud-computing`, is the page in the noindex list, while `general` and `general-it-software-development` have no register row as named.
- **Spec sets to check on official portals:** DSU (25 spec pages, including `digital-marketing-technology`, `business-data-analytics`, `quantum-machine-learning`), VIT (19), JAIN (12), Bharati (12, `linux`, `dot-net-technologies`, `data-management`), MUJ (`comprehensive-emerging-technologies` and `business-analysis-erp-digital-transformation` read as course or brochure strings), IGNOU (`it-management`, `software-development`, `computer-applications` for a programme the register lists as a plain MCA).
- **MBA specialisations on an MCA:** DY Patil Vidyapeeth lists Business Analytics, Digital Marketing Management and FinTech Management under MCA (hands-off, noted only). `/programs/mca/digital-marketing` exists in `valid-urls.json` because of it.
- **"General" spec pages** (27 universities) are valid per house rule, but every one renders the fallback deep dive with `General Executive / Associate`, `Management Trainee` and `General Manager / VP` as MCA careers.

## 2. What each page renders, block by block

Ratings follow the BCA audit: GOOD (sourced, specific), TEMPLATED (same words everywhere), UNSOURCED (factual claim, no data), FABRICATION RISK (employers, salaries, placement, ranks with no source), WRONG PROGRAMME (MBA copy on an MCA page).

### 2A. MCA hub: `app/universities/[id]/mca/page.tsx` -> `components/UniProgramBody.tsx`

| # | Block | Source | Rating | Note |
|---|---|---|---|---|
| 0 | Title | `mca/page.tsx:63-69` | TEMPLATED, OK | Frozen. `[Review]` stays in the title wherever the clamp keeps it (VTU), although the page holds no review. |
| 0b | Meta description | `mca/page.tsx:79-81` | **UNSOURCED, conflicts** | `syllabus?.metaDesc` from legacy `MASTER_SYLLABUS` wins on 52 hubs. See 2C. |
| 0c | Keywords | `mca/page.tsx:84-90`, or legacy `metaKeywords` | TEMPLATED | `online MCA placements`, `online MCA reviews` for pages that have neither. |
| 0d | Mode gate for the description | `mca/page.tsx:93` | issue | `shouldIndexUniversity(u.id)` without `'MCA'`. BCA passes the programme (`bca/page.tsx:90`), so a future MCA programme doubt would not reach the MCA description. |
| 1 | `EducationalOccupationalProgram` | `mca/page.tsx:120-133` | issue | Emitted unconditionally (BCA gates it on `shouldIndexProgramme`). Prints `{n}+ specialisations` and `educationalProgramMode: 'Online'`. `SchemaBlock` adds a `Course` for the same programme, so every hub has 2 programme entities. |
| 2 | H1 | `UniHero.tsx:67` | TEMPLATED | `{Name} Online MCA 2026: Fees, Placement, Syllabus & Reviews`. 50/67 print no fee, 33/67 no syllabus, none has placement data or reviews. |
| 3 | Hero sub line | `UniHero.tsx:102` + `pd.careerOutcome` | UNSOURCED | 61 hubs: `UGC DEB approved MCA from {name}, recognised for corporate hiring.` or `... valid for corporate hiring and further study.` `bcaCareerOutcome` strips this for BCA only. |
| 4 | Stat tiles, NAAC warning | `getExactFee`, `u.naac` | GOOD | VTU NAAC B+ warning fires. No eligibility tile on 64 (no programme eligibility). |
| 5 | TL;DR, UGC-DEB section | content JSON | mixed | 24 hubs. See section 4. |
| 6 | Highlights | `UniHighlights` + profile `highlights` | GOOD | 49 hubs with a resolved MCA profile, each with a source URL. |
| 7 | Programme Overview | `SectionAbout.tsx:149, 162, 169` | TEMPLATED + UNSOURCED | `designed for working professionals and fresh graduates aiming for careers in software development, data science, and IT management. The 2 Years program is delivered through live and recorded sessions on an online platform` (:149). `giving the MCA degree strong institutional credibility with employers` (:162). `completing the program with an industry project or capstone that reflects their chosen track` (:169). |
| 8 | Eligibility + Good fit / Not ideal | `SectionWhoCanApply.tsx:43-54, 61` | WRONG PROGRAMME + gap | H2 `{Name} Online MCA Eligibility 2026` with no rule on 64 hubs. Lists from MBA `u.forWho`/`u.notFor` on 55 (JAIN: `Professionals wanting combined HR + Finance expertise`; UPES: `Brand management candidates`; GNDU: `MBA aspirants wanting affordable NAAC A++ Central University degree`). Typed MCA defaults on Amity and MUJ. |
| 9 | Class Schedule and Delivery | `SectionClasses.tsx:22, 24, 27` | UNSOURCED | `Live online sessions with faculty.` (:22), the LMS line (:24), `Mobile apps available for on-the-go learning.` (:27). BCA hides or trims all three. |
| 10 | Exams and Evaluation | `SectionExams.tsx:24-36, 50-54` | mixed | Mode from `u.examMode` on 27 hubs, which is a university-level record, not an MCA source. Capstone line `Final semester includes an industry project or research dissertation. Project topic is chosen by the student with faculty guidance.` on all 67. |
| 11 | Specialisation grid | `SpecializationGrid.tsx:28` | TEMPLATED | `Select a specialisation below for detailed syllabus and career scope.` No spec page has a sourced syllabus or career data. |
| 12 | Syllabus | `getManifestCoreSyllabus` | gap | 34 manifest (no source field), 33 request card. |
| 13 | Fees | `FeeBreakdown.tsx:115-142, 164, 176` | GOOD / UNSOURCED | 17 exact fees. 13 of them add `EMI available through lending partners.` and `Study Material: Included (digital)`. 50 print `Fee on request from our counsellor.` |
| 14 | EMI | `EMIPlans` | n/a | `programmeEmiFrom` is MBA-only. |
| 15 | Admission Process | `AdmissionSteps.tsx:5, 7, 58` | UNSOURCED | `Marksheets, ID proof, 2 minutes online`. `LMS access, live sessions start within 7 days`. `No entrance exam required for most programs.` No university's MCA admission route was checked for this line. |
| 16 | ABC ID, DEB ID | JSON / `DebIdBlock` | GOOD | |
| 17 | Placement Support + Common Roles | `SectionPlacements.tsx:18, 40-47` | TEMPLATED | Roles on all 67, all IT roles (not MBA). 56 share `Software Developer, Web Developer, Data Analyst, System Analyst, Software Engineer`. No source. |
| 18 | Beyond Admission | `UniProgramBody.tsx:607` -> `BeyondAdmissionSection.tsx:12, 24, 30, 75` | UNSOURCED | On all 67 MCA hubs. `fh` is MBA-only (`UniProgramBody.tsx:165`), so the `!fh` gate never hides it for MCA. |
| 19 | **Top Hiring Companies** | `UniProgramBody.tsx:608` -> `TopHirers.tsx:30` | **FABRICATION RISK** | 54 hubs. `{uni} MCA alumni have joined these organisations. Placement support includes resume workshops, mock interviews, and a live job portal.` 52 print T8. |
| 20 | Red Flags | `RedFlagsBlock.tsx:22-28` | TEMPLATED / UNSOURCED | Same 4 MCA bullets on every hub. `Online MCA lab work intensity is lower than an on-campus program.` (:26) is a general claim with no source. Content JSON flags replace them on 24 hubs. |
| 21 | Comparison | `ComparisonTable.tsx:47` | issue | `How {u.abbr} Compares` renders `How JUJOD Compares`, `How UUUDO Compares`, `How MRCDO Compares`, `How SUDO Compares` and 20 more `...O` codes. |
| 22 | Honest Verdict | `HonestVerdict.tsx:18-21, 41-44` | TEMPLATED | Same lists on every MCA page. |
| 23 | FAQs + FAQPage | `UniProgramBody.tsx:268-300`, FAQBlock | mostly GOOD | Fee, NAAC, duration, specs data-backed. Eligibility question dropped on 64. Exam answer `{u.examMode} examinations.` on 27 (:290). On JSON hubs the JSON FAQs replace these and feed FAQPage. |

### 2B. MCA spec page: `mca/[spec]/page.tsx` -> `UniSpecBody.tsx` fallback branch (all 218)

The shared blocks (Overview, Who Can Apply, Classes, Exams, Fees, Admission, Placements, Beyond Admission, **Top Hirers** at `UniSpecBody.tsx:748-749`, Red Flags, Comparison, Verdict) carry the hub ratings. Spec-only blocks:

| Block | Source | Rating | Note |
|---|---|---|---|
| Title | `[spec]/page.tsx:60-64` | TEMPLATED, frozen | `VIT University MCA General 2026 \| edifyedu.in`. Fee or `UGC-DEB Approved` in the fee slot. |
| Description | `[spec]/page.tsx:65-67` | UNSOURCED | Legacy `metaDesc` appended after the spec name, so JAIN's Data Analytics page opens on the hub's DevOps list and `Rs. 160K total`. Without it: `Check syllabus, eligibility & career scope free.` |
| Robots | `[spec]/page.tsx:81` | issue | `shouldIndexUniversity(u.id)` only. BCA uses `shouldIndexProgramme(u.id, 'BCA')` (`bca/[spec]/page.tsx:82`), so an MCA programme doubt would noindex the hub but leave its spec pages indexed. |
| H1 | `UniHero.tsx:61` | TEMPLATED | `Online MCA in {spec}: Syllabus, Fees & Career Outcomes 2026` |
| Overview | `SectionAbout.tsx:126, 135` | UNSOURCED + bug | `accredited NAAC {u.naac}` renders `accredited NAAC .` on the 5 spec pages of universities with no grade (Mohan Babu, Ajeenkya DY Patil, Srinivas, St Aloysius, Sri Siddhartha). `The degree carries the same institutional weight as an on-campus MCA and is valid for private sector employers, government recruitment portals, and further postgraduate studies.` (:135) |
| Curriculum Deep Dive | `lib/content.ts` `getSpecContent` / `getSpecFallback` (:1221-1240) | WRONG PROGRAMME + UNSOURCED stats | 118 fallback pages print `{program}-level analytical and management skills`, `Business communication and presentation skills`, careers `Management Trainee`, `General Manager / VP`. Data Science (20) opens `Data Science is the most in-demand specialisation across both MBA and MCA programs.` (:733) and `AI/ML expertise now mandatory at product companies` (:734). Cloud (25): `India's deficit of 150,000+ cloud professionals` (:910-911). Cyber (23): `India's most undersupplied IT specialisation` and `India faces the highest volume of cyber attacks in Asia-Pacific` (:929-930). Business Analytics via `'data analytics': 'business analytics'` (:1079) on JAIN, Chandigarh, VIT, SGT `data-analytics` and DSU/DY Patil `business-analytics`: `Strategy consulting firms at McKinsey, BCG, Bain, and Deloitte recruit...` (:810). Aliases `it management`, `information systems`, `software engineering`, `software development`, `full stack development` -> Cloud Computing (:1107-1114). |
| Syllabus | `getSyllabus` (`lib/syllabus.ts:86-135`) | UNSOURCED / partial | Manifest spec key, then manifest `_core`, then legacy `MASTER_SYLLABUS`. 188 pages show 1 to 4 semesters with no source. Legacy rows split `&amp;` into fake subjects on Shobhit (`Computer Organization &amp` / `Architecture`), MMU and at least one more row, and VIT's rows list `Elective I` to `Elective VI` as subjects. |
| FAQs + FAQPage | `UniSpecBody.tsx:370-377` | UNSOURCED, in schema | `The degree is identical to an on-campus degree.` (:370). `Yes. Live sessions on weekends, recordings available 24/7.` (:373) on every MCA spec page and in FAQPage. `{spec} Executive / Associate and other roles.` (:374, `General Executive / Associate` on 27 pages). `The specialisation covers core {spec} subjects along with project work and industry case studies.` (:375). |
| Course JSON-LD | `SchemaBlock.tsx:64` | TEMPLATED | `Admissions open for 2026.` with no admission-date source. |

### 2C. Legacy meta descriptions that contradict the page

`app/universities/[id]/mca/page.tsx:79` and `[spec]/page.tsx:65` read `getMasterSyllabus(u.id, 'MCA').metaDesc` first. Those strings were typed into `lib/content.ts` (`'{id}||MCA'` rows) long before the fee gates, and they bypass every gate: fee suppression, the counsellor line and the 2 Dec description rules. They all end `UGC DEB approved. Admission open 2026.` Fee conflicts:

| Hub | Meta says | data.ts / body | Problem |
|---|---|---|---|
| parul-university-online | Rs. 30K total | ₹1,20,000 printed | 4x lower, contradicts the page |
| graphic-era-university-online | Rs. 35K total | Not published, counsellor line | a fee the body suppresses |
| jain-university-online | Rs. 160K total | From ₹1,30,000 printed | contradicts the title fee |
| amity-university-online | Rs. 170K total | ₹1,99,000 printed | contradicts the title fee |
| bharati-vidyapeeth-university-online | Rs. 134K total | ₹1,46,000 printed | contradicts |
| gla-university-online | Rs. 86K total | ₹94,300 printed | contradicts |
| vivekananda-global-university-online | Rs. 150K total | Not published | suppressed fee in meta |
| centurion-university-online | Rs. 120K total | Not published | suppressed fee in meta |
| jaipur-national-university-online | Rs. 106K total | Not published | suppressed fee in meta |
| desh-bhagat, savitribai-phule-pune, guru-ghasidas | 117K / 158K / 127K | ₹1.2L / ₹1.6L / ₹1.3L, none printed | different figure, body prints none |
| DSU, Amrita, Mangalayatan, Galgotias, Yenepoya, KL, DBAOU, Marwadi, CHARUSAT, MMU, Christ, Shobhit, Ganpat, Jamia, Assam Down Town (15) | Rs. NNK total | fee gate passes, body prints none | the meta states a total the body declines to print |
| MUJ, SMU, Sharda, Vignan, MAHE, Chandigarh, Uttaranchal, NIU (8) | Rs. NNK total | matches the printed list fee | consistent today, still unsourced and outside the fee gates |

Other legacy meta claims: JAIN `Dual Qualification`, Christ `AICTE-Approved Online MCA Program`, Galgotias `UGC-DEB and AICTE approved online degree`, DY Patil Vidyapeeth `UGC & AICTE Approved`, MATS `Comprehensive IT Curriculum` (a banned filler word), SPPU `UGC-Recognized Government University with Strong Academic Legacy`. None carries a source. Keywords (`metaKeywords`) come from the same rows.

## 3. Template leaks still printing on MCA (BCA-only gates from 840bb450)

Each item below is gated `program === 'BCA'` (or `isBca`) in the current code, so MCA still gets the pre-cleanup output.

| # | Leak | File:line | MCA reach |
|---|---|---|---|
| L1 | Top Hiring Companies + `alumni have joined these organisations. Placement support includes resume workshops, mock interviews, and a live job portal.` | `UniProgramBody.tsx:608`, `UniSpecBody.tsx:749`, `TopHirers.tsx:30`; data `lib/data.ts` MCA `topCompanies` | 54 hubs + their spec pages; 52 with T8 |
| L2 | Beyond Admission (alumni intros, partner-network job openings, `triggers these automatically`) | `UniProgramBody.tsx:607`, `UniSpecBody.tsx:748`, `BeyondAdmissionSection.tsx:12, 24, 30, 75` | all 67 hubs, all 218 spec pages |
| L3 | MBA `u.forWho` / `u.notFor` lists | `SectionWhoCanApply.tsx:49-54`; `hideLists` false at `UniProgramBody.tsx:497` and `UniSpecBody.tsx:710` | 55 hubs + spec pages |
| L4 | `Eligibility 2026` H2 with no rule; no sourced eligibility read | `SectionWhoCanApply.tsx:43-45, 61`; `programmeEligibility` (`lib/seo/display-guards.ts:89-97`) has no profile fallback for MCA | 64 hubs; 47 served hubs have the rule in their profile, unrendered |
| L5 | MBA eligibility rule, typed | `SectionWhoCanApply.tsx:22` (`... any field with Mathematics/Statistics ... 50% aggregate marks.`) does not render today. `ProgramHubClient.tsx:158` does: `A bachelor's degree ... Many universities ask for 50% marks` with no maths rule on `/programs/mca` | `/programs/mca` Quick Answers |
| L6 | Hero `recognised for corporate hiring` / `valid for corporate hiring` | `UniHero.tsx:102` (`bcaCareerOutcome` BCA-only); data `pd.careerOutcome` | 61 hubs |
| L7 | `industry project or capstone` | `SectionAbout.tsx:169` | every hub with specs (67) |
| L8 | Capstone exam line | `SectionExams.tsx:50-54` | 67 hubs + spec pages |
| L9 | `delivered through live and recorded sessions` | `SectionAbout.tsx:149` | 67 hubs |
| L10 | `strong institutional credibility with employers` | `SectionAbout.tsx:162` | 67 hubs |
| L11 | `Live online sessions with faculty`; `Mobile apps available for on-the-go learning.` | `SectionClasses.tsx:22, 27-28` | 67 hubs + spec pages |
| L12 | Exam mode with no MCA source | `SectionExams.tsx:24-36`, `SectionClasses.tsx:25`, `UniProgramBody.tsx:289-290`, `UniSpecBody.tsx:373, 376`, `ComparisonTable.tsx:97` (MCA ticks "yes" for Online) | 27 hubs print a mode; 40 the counsellor line |
| L13 | `live sessions start within 7 days`; `Marksheets, ID proof, 2 minutes online`; `No entrance exam required for most programs.` | `AdmissionSteps.tsx:7, 5, 58` (gates at :29, :31, :58 are BCA-only) | 67 hubs + spec pages |
| L14 | `EMI available through lending partners.`; `Study Material: Included (digital)` | `FeeBreakdown.tsx:176, 164`; `NO_UNSOURCED_BCA_FEE_COMPONENTS` is BCA-scoped (:54-64) | 13 hubs + their spec pages (JAIN, Amity, Parul, MUJ, SMU, Sharda, GLS, Uttaranchal, SGT, Bharati, NIU, GLA, CCSU) |
| L15 | Spec FAQ `Live sessions on weekends, recordings available 24/7.`, `identical to an on-campus degree`, `project work and industry case studies` | `UniSpecBody.tsx:370, 373, 375` | 218 spec pages, in FAQPage |
| L16 | Spec content MBA fallback and MBA/MCA overviews with unsourced stats | `UniSpecBody.tsx:298` (`getBcaSpecContent` BCA-only); `lib/content.ts:733-734, 810, 910-911, 929-930, 1079, 1107-1114, 1221-1240` | 218 spec pages |
| L17 | Placement fallback `roles across management, operations, finance` | `SectionPlacements.tsx:64-67` | 0 today (every MCA record has roles), live if roles are cleared without the BCA gate |
| L18 | Spec overview `same institutional weight as an on-campus MCA` | `SectionAbout.tsx:135` | 218 spec pages |
| L19 | `/programs/mca/{spec}` hero `UGC approved degrees valid for govt and private jobs.`, badge `UGC DEB Approved 2026`, `accepted by government and private sector employers across India` | `app/programs/[...slug]/page.tsx:589, 597, 626` | 33 noindex spec hubs |
| L20 | `strong placement assistance` card fallback | `ProgramPageClient.tsx:423` | MCA cards wherever ProgramPageClient renders without careerOutcome (none today, since 67/67 have one) |

Not leaking: the MBA video (now `program === 'MBA'` only, `UniProgramBody.tsx:510`), EMI (`programmeEmiFrom` MBA-only), MBA fee on non-MBA FAQs (fixed 2026-10-26).

## 4. Hub content JSONs (`lib/data/page-content/*-mca.json`, 24 files)

**9 "newly recognised" stubs** (Ajeenkya DY Patil, Dr BR Ambedkar, Mohan Babu, Silver Oak, Sri Siddhartha, Sri Venkateswara, Srinivas, St Aloysius, SRHU). Source: `audits/ugc-deb-2026-08` (the August 2026 PDF list, which has no mode column). Lines to check:
- `Newly recognised, listed in the UGC Distance Education Bureau recognition list of August 2026` and `This is a recent entitlement.` The 3 Dec register shows 2026-27 OL rows for 8 of the 9, so "newly" is the PDF's framing, not the register's. Sri Siddhartha has no register row at all, so its FAQ answer `Yes. ... appears in the UGC Distance Education Bureau recognition list of August 2026, which grants it Master of Computer Applications for online delivery` is not supported by the register.
- `which grants it {N} programmes for online delivery` (Ajeenkya 4, Dr BR Ambedkar 8, Mohan Babu 5, Silver Oak 6, Sri Siddhartha 1, SVU 5, Srinivas 5, St Aloysius 3, SRHU 5). A programme count from the PDF, never rechecked against the register.
- `The approval is recent, and the university has not published a fee we can verify.` Unchecked against the official site on 3 Dec.
- Sri Siddhartha and St Aloysius: the AICTE caution is reasonable but cites no AICTE source.

**15 "rule-4c placeholder fee" files** (Assam Don Bosco, BS Abdur Rahman, Centurion, CSJMU, Graphic Era, Guru Kashi, GNDU, Hindustan, JNU, MATS, Mody, Mysore, UPES, VGU, VTU). Generated 2026-08-26 from one template. Each carries these unsourced lines:
- `delivered fully online` / `This is a fully online programme with no on-campus classes.` No official source per university.
- `valid for government and PSU recruitment, for private-sector employment, and for higher study`.
- Eligibility FAQ `You need a bachelor's degree with mathematics or computer science studied at 10+2 or graduation level.` The same sentence on all 15, not each university's rule. Profiles hold the real rule for 11 of them.
- `It is a two-year programme across four semesters`. Not checked per university.
- Jobs FAQ `Typical roles include software developer, web developer, system analyst, data analyst.` Copied from `pd.roles`.
- ABC ID body: `move on to senior developer and architect roles later`. A career claim inside an ABC explainer.
- 6 of them (ADBU, Hindustan, Mody, UPES, VGU, VTU) add `The core curriculum, covering advanced software engineering, data structures, application development and modern computing, is the same across all of them.` No source.
- NAAC grades are hard-coded copies of `u.naac` (all 15 match today). They will drift when `u.naac` changes; cross-check against Supabase via `scripts/lib/supabase-uni-map.mjs`.
- `UGC-DEB approved` and the TL;DR's `It suits graduates who want...` line are template text.

## 5. `/programs/mca` and `/programs/mca/{spec}`

**`/programs/mca`** is indexed (allowlist, `lib/seo/should-index.ts:71`).
- **Title / description** (`lib/program-hub-seo.ts:82-86`): `Online MCA Courses in India 2026: 74 UGC-DEB Universities`; description `...allowed online because its practicals are coding. Compare 74 UGC-DEB universities.` The count comes from `UNIS_SLIM` and includes 7 universities with no MCA page, 4 of them ODL-only for MCA in 2026-27. The served, register-backed number is 65 (67 hubs minus Shobhit and Sri Siddhartha).
- **H1** `Online MCA Courses in India - Compare 74 UGC-Approved Universities` (`ProgramHubClient.tsx:107`), plus a `UGC-DEB Approved` pill. Same overcount.
- **What is Online MCA?** One sentence (`ProgramHubClient.tsx:21`): `Covers software engineering, AI/ML, data science, and cybersecurity.` TEMPLATED.
- **Cards** from `UNIS_SLIM`, sorted by NIRF via `formatRank`. 7 cards point at universities whose MCA hub 404s.
- **Quick Answers** (`ProgramHubClient.tsx:155-158`): the eligibility answer has no maths rule (L5). No FAQPage for them. The `courseSchema` FAQ (`[...slug]/page.tsx:400-408`) reads `PROGRAM_CONTENT.MCA.faqs` only on the fallthrough branch, which MCA never reaches.
- **Comparison table** (`ProgrammeComparisonTable.tsx`): the strongest MCA asset. Dated, method-stated, `Not published` instead of a guessed fee, NAAC only from the snapshot (58 of 74 rows print a grade). Two issues: rows sort by NIRF **Management** rank first (:66-71), which is the wrong table for an MCA, and 7 rows are universities with no MCA page.
- **Schema:** `Course` with `provider: Organization edifyedu.in` (`[...slug]/page.tsx:383`), which is invalid because edifyedu.in does not run the course. `AggregateOffer` low/high from the 17 exact fees (₹62,200 to ₹2,20,000). `ItemList` of the first 20 universities includes 3 hub URLs that 404 (Anna, Andhra, Mumbai).
- **Derived figures:** none found. No "cheapest" or "highest" superlative, no summed totals. The `feeKnown` count (17) is a true count.

**`/programs/mca/{spec}`** (33 URLs in `valid-urls.json`) are noindex. They render the non-MBA spec branch (`[...slug]/page.tsx:529-660`): MBA/MCA `SPEC_CONTENT` overview when it names no other programme (Cloud and Cyber overviews with the unsourced stats pass this filter, Data Science is replaced), the hero claims in L19, and `/programs/mca/digital-marketing` and `/programs/mca/it-management` exist only because of MBA-type spec names.

## 6. SEO / GEO pass on 5 sample pages

Method: the claude-seo page and GEO citability checklists applied to the render logic (no live fetch, no dev server): title, description, H1/H2 structure, FAQ schema vs visible FAQ, answer-first passages, sourced facts with dates, and template duplication.

| Page | Title | Description | Citability (0-100) | Main reason |
|---|---|---|---|---|
| /universities/vit-university-online/mca | `VIT University Online MCA 2026 \| edifyedu.in` (44) | `...11+ specialisations, NAAC A++, NIRF #14 University. Fee on request from our counsellor. UGC-DEB approved.` | 25 | 19 spec pages but no fee (₹1.6L abbreviated, major), no eligibility, request-card syllabus while every VIT spec page shows a 4-semester legacy syllabus, exam centre line from a university-level record, T8 hirers, MBA forWho. |
| /universities/vtu-online/mca (small, content JSON) | `VTU Online MCA 2026: NAAC B+ [Review] \| edifyedu.in` | legacy: `Online MCA from Visveswaraya Technological University. specialisations in ... UGC-Appro...` (cut at 160, misspelt name) | 25 | Has a TL;DR and 6 JSON FAQs in FAQPage. But the TL;DR is template text, the eligibility FAQ is the generic 15-file sentence, and the page never says the register lists VTU's two named MCAs (4942, 4943), which is the most citable fact it could hold. |
| /universities/ganpat-university-online/mca (small, no JSON) | `Ganpat University Online MCA 2026 \| edifyedu.in` | legacy: `Online MCA from Ganpat university. Rs. 97K total. UGC-Entitled Online Degree. UGC DEB approved. Admission open 2026.` | 10 | Indexed on a fee gate; the body prints no fee while the meta states one. No eligibility, no syllabus, no exam mode. Everything else is template: T8 hirers, MBA forWho, corporate-hiring hero, Beyond Admission. |
| /universities/jain-university-online/mca/data-analytics (spec) | `JAIN University MCA Data Analytics 2026 \| edifyedu.in` | `JAIN ... Online MCA in Data Analytics 2026. Online MCA from Jain. specialisations in DevOps, Natural Language Processing...` (hub meta pasted in, then cut) | 10 | MBA Business Analytics deep dive (McKinsey/BCG hiring), legacy syllabus, `Live sessions on weekends` FAQ in FAQPage, HR + Finance `forWho`, T8 hirers. |
| /programs/mca | `Online MCA Courses in India 2026: 74 UGC-DEB Universities` | `Online MCA: a 2-year postgraduate computing degree, allowed online because its practicals are coding...` | 45 | Dated comparison table with a method note. Count overstated by 9, eligibility answer without maths, no FAQPage, Course provider invalid, 404s in ItemList. |

**Structure.** Hub H2 order: Highlights, Programme Overview, `Eligibility 2026` (often empty of a rule), Class Schedule, Exams, Specialisations, Syllabus or request card, Fees, Certificate, Admission Process, ABC/DEB ID, Placement Support, Beyond Admission, Top Hiring Companies, Studied here?, Red Flags, How {abbr} Compares, Honest Verdict, FAQs. One H1. Visible FAQ and FAQPage come from the same array (`UniProgramBody.tsx:335-369`, FAQBlock emits the single FAQPage), so they match; the problem is what they say, not drift.

**Thin and duplicate text.** Outside the hero numbers, spec names and FAQ values, these blocks are word-for-word the same on all 67 hubs: Overview (3 sentences), Classes, Exams capstone line, Admission steps, Beyond Admission, Red Flags (43 hubs without JSON), Honest Verdict, Certificate, DEB ID, Placement intro. Roles (56 identical) and hirers (52 identical) add more. The 15 placeholder-fee JSONs repeat one template, so they add length but not distinct facts. Expect a 75-85% shared share, as measured on BCA.

**What a searcher for "{university} online MCA" needs and the page lacks:**
1. Eligibility with the maths rule (10+2 or graduation maths, BCA/BSc IT routes, minimum %, bridge course for non-maths graduates). On 3/67, while 47 served hubs have it in their profile.
2. Fee breakdown (total, per semester, exam and registration). Exact on 17/67.
3. Semester-wise syllabus with the source PDF and date. Manifest on 34 hubs with no source; 2 hubs show one semester as "the syllabus".
4. Exam pattern for this MCA (proctored from home, centre, weighting). University-level mode on 27; 42 served hubs have a programme-level answer in their profile.
5. Specialisation list as the university names it, and whether the degree certificate names it. DSU (25), VIT (19), JAIN (12) and Bharati (12) carry long lists with no official-list check.
6. Register status for the admission year with Sr No and date. No hub states it, although it is the one fact every hub can carry today.
7. AICTE note for MCA validity (approved for explainers per brief).

**Passage citability gaps.** No hub answers "What is the eligibility for {uni} online MCA?" in one sourced sentence. The fee answer lives only in the FAQ. The overview is generic. The only dated, sourced passages are the profile Highlights (49 hubs) and the `/programs/mca` table.

**E-E-A-T.** Profile highlights carry `checkedOnText` and a source domain; nothing else on an MCA hub carries a date or a source. The `[Review]` in 33 titles promises a review that does not exist on the page.

**Schema.**
- Hubs: `EducationalOccupationalProgram` (mca/page.tsx) plus `Course` (SchemaBlock) for one programme. Keep one, gate it like BCA, and add `programPrerequisites` once eligibility renders.
- Spec pages: FAQPage carries `Live sessions on weekends, recordings available 24/7.` and `identical to an on-campus degree`.
- Course `description` on spec pages ends `Admissions open for 2026.`
- `/programs/mca`: invalid provider; ItemList with 404s.

## 7. Prioritised fix list

Rules that bind every item: official sources only (university site, deb.ugc.ac.in, naac.gov.in, ugc.gov.in; aicte-india.org for MCA validity explainers). Major fees are not changed. DY Patil records are not touched. Titles stay frozen. No new URLs before 9 Jan.

**P0: remove, gate or correct (no new facts needed)**
1. **Drop the legacy `metaDesc` / `metaKeywords` for MCA** (`mca/page.tsx:79, 100`, `[spec]/page.tsx:65-67, 77`). Use the code-built description, which already follows the fee and DEB gates. This removes 35 unchecked fee figures, including Parul `Rs. 30K` against ₹1,20,000 and Graphic Era `Rs. 35K` against a suppressed fee. Descriptions may change (Rishi, 2 Dec); titles do not.
2. **Extend the 840bb450 gates to MCA** (better: to every non-MBA programme): hide TopHirers and Beyond Admission (L1, L2); hide `u.forWho`/`u.notFor` (L3); drop the capstone, live-session, mobile-app, LMS-start, document and entrance lines (L7-L11, L13); strip `corporate hiring` from the hero (L6); scope `NO_UNSOURCED_BCA_FEE_COMPONENTS` logic to MCA's 13 fee hubs (L14).
3. **Spec pages:** an MCA-safe `getSpecContent` like `getBcaSpecContent` (no `data analytics` -> Business Analytics, no Full Stack/Software Engineering -> Cloud, no MBA fallback careers, drop the overviews with figures or superlatives); remove the three spec FAQ lines (L15) and the on-campus equivalence line (L18); fix `accredited NAAC .` on the 5 no-grade pages.
4. **Shobhit MCA:** add `shobhit-university-online|MCA` to `MODE_UNVERIFIED_PROGRAMMES` with the register sentence (last Online MCA row 2025-26, Sr No 4078), as done for its MBA and BCA. It is not a major. Write the verify sheet first.
5. **Sri Siddhartha MCA:** no register row in any year or mode. Run a fact-check on the official site, then gate it (programme-level doubt) or remove the "appears in the list" FAQ. Same REVA pattern.
6. **MCA spec robots and hub description gates:** pass `'MCA'` to the gate at `mca/page.tsx:93` and use `shouldIndexProgramme(u.id, 'MCA')` at `[spec]/page.tsx:81`, so items 4-5 reach the spec pages and the description.
7. **`/programs/mca` count and lists:** count and list only universities with `programDetails.MCA` (65 register-backed), or remove MCA from `u.programs` for the 4 ODL-only universities (Anna, KSOU, Madurai Kamaraj, Mumbai). Drop the 404 URLs from the ItemList. Add a maths clause to the eligibility answer or make it say requirements vary and name the maths rule as common.

**P1: fill from data already held, or from official sources**
1. **Render sourced eligibility:** read `programmes.MCA.eligibility` from the profiles (47 served hubs have one; BCA does the same through its profile fallback); answer-first sentence, source, checked date. Re-scrape the other 20 (3 of them already print `pd.eligibility`). This also fills the H2 that is empty today and feeds `programPrerequisites`.
2. **Exam mode from the MCA profile** (42 served hubs hold `programmes.MCA.examMode`) instead of `u.examMode`. Where none, the counsellor line.
3. **Register line on every hub:** `The UGC-DEB register lists an Online MCA for 2026-27 (Sr No N), checked 3 Dec 2026.` Facts already in this audit's table.
4. **Syllabus:** attach source URL and date to the 34 manifest entries, or hide them; never title 1 or 2 semesters as the syllabus. Fix VTU's manifest key. Retire legacy `MASTER_SYLLABUS` MCA rows on spec pages (fake `&amp` splits, `Elective I` rows).
5. **Fee gaps** (small universities only): portal fee for the 26 hubs indexed on an abbreviated fee (DSU, Mangalayatan, KL, Marwadi, MMU, Ganpat, Datta Meghe, CHARUSAT, DBAOU and others). For majors (VIT ₹1.6L, Amrita, Galgotias, Shoolini, Yenepoya, Manav Rachna, SRMIST, Christ, KL) list the portal figure for Rishi in the FIX-LOG only.
6. **Content JSONs:** replace the 15-file generic eligibility FAQ with each university's sourced rule; remove `fully online`, `PSU`, `four semesters`, `senior developer and architect` and `same across all` lines unless the official page states them; date-stamp the 9 stubs against the 3 Dec register and drop "newly recognised" where the register shows a 2025-26 or earlier row.
7. **Schema:** one programme entity per hub (gate the EOP with `shouldIndexProgramme`), invalid Course provider on `/programs/mca`, drop `Admissions open for 2026.`
8. **Spec lists:** verify DSU, VIT, JAIN, Bharati, MUJ and IGNOU spec names on the official portals; VTU's `cyber-security-cloud-computing` has a register row (4943) and is noindexed, so recheck that noindex.

**P2: polish**
1. Comparison heading: use the short name, not `u.abbr` (`ComparisonTable.tsx:47`).
2. `/programs/mca` table: sort by NIRF University (or Engineering) rank, not Management.
3. Roles list: keep only where an official page lists careers; 56 hubs share one list.
4. H1 `Fees, Placement, Syllabus & Reviews`: it is frozen with the title freeze, so leave it and make the body deliver fees and syllabus.
5. Keywords: drop `placements` and `reviews`.
6. After 9 Jan: hubs for Andhra (12277), CUHP (11523) and Integral (11304), which hold a 2026-27 OL row but have no `programDetails.MCA` (new URLs, so not before the freeze ends).
7. `/programs/mca/{spec}` (noindex): apply the L19 fixes when the template is next touched.
