# Shoolini Online BBA and BCA reviews: execution report (9 Dec 2026)

Scheduled task `shoolini-online-bba-bca-reviews` (Rishi, 4 Dec 2026). Worktree `../edify-shoolini`, branch `feat/shoolini-bba-bca-reviews`, cut from origin/main 0ec104d3.

## Status in one line
Both reviews are built, QA-passed and verified in a local production build. They are **not committed and not live**. Every commit is currently blocked by a pre-commit gate failure that has nothing to do with these posts (QUESTIONS-FOR-RISHI Q92, CLAUDE.md stop condition (b)).

## URLs (live once pushed)
- https://edifyedu.in/blog/shoolini-university-online-bba-review ("Shoolini University Online BBA Review 2027"; SEO title "Shoolini Online BBA Review 2027: PAP vs Standard Fee")
- https://edifyedu.in/blog/shoolini-university-online-bca-review ("Shoolini University Online BCA Review 2027"; SEO title "Shoolini Online BCA Review 2027: Without Maths, PAP, Jobs")
- Live check: not run, because nothing was deployed.

## Freeze exception and duplicates
- CLAUDE.md freezes new blog pages until 9 Jan 2027. These two URLs are a named exception, because Rishi asked for them on 4 Dec. The exception is logged in FIX-LOG 9 Dec, and no newer instruction cancelled it.
- No Shoolini BBA or BCA review existed before. The only Shoolini review is `shoolini-online-mba-review`, and no redirect or valid-url clashed.

## Competitor and SERP findings (audits/shoolini-bba-bca-serp-gap-2026-12-09.md)
- The SERPs hold only university, aggregator or affiliate pages. No independent Shoolini BBA or BCA review exists, and one aggregator holds about 6 BBA slots.
- The biggest gap is plain-English Pay After Placement terms. Sources conflict on the split (50/50, 60/40, 80/20, 33.33%). None defines "placed", the deadline or the offer-refusal rule.
- Fees do not reconcile across sources: BBA Rs 63K to 1,35,000, BCA Rs 75K to 1,20,000.
- Campus and MBA placement figures are presented as online outcomes, and "100% placement assistance" next to PAP reads as a guarantee.
- Exam mode is blank everywhere, and nobody sources the BCA-without-maths answer.
- GSC: the BBA and BCA hubs have under 110 impressions (position about 14 and 18). Cannibalisation risk against the hubs is moderate; the hubs stay fee-first and the posts review-first.

## Sources used (official only)
- shoolini.online/bba.php, /bca.php and the home page
- The PAP policy PDF
- Mandatory disclosures: exam methodology, 2026 academic calendar, CIQA report 2025-26, Syllabus 2025, and the MCA page
- deb.ugc.ac.in/Home/HEI_Prog_List, using the Online (OL) rows for 2026-27
- The NAAC accredited-institutions list (14-08-2025)
- NIRF 2025, University category, rank 69. This is the 18 Nov reading, because nirfindia.org returned 403 on 9 Dec.

Every source is listed in audits/shoolini-bba-bca-facts-2026-12-09.md (S1 to S19).

## Original research findings
- All six preliminary figures MATCH:
  - 3 years and 6 semesters;
  - standard fee ₹96,000 (₹16,000 x 6);
  - PAP fee ₹1,15,000 = ₹97,750 before placement + ₹17,250 after;
  - application fee ₹500;
  - 10+2 with 40%;
  - two intakes a year.
- Further official figures: a regular fee of ₹1,35,000 and scholarships of ₹39,000 (standard) and ₹20,000 (PAP). Shoolini prints its PAP instalment as ₹16,292 x 6, which comes to ₹97,752, a ₹2 gap.
- PAP covers BBA and BCA, not just the MBA:
  - The salary that triggers the deferred fee is ₹15,000 a month for BBA and ₹18,000 for BCA.
  - The offer must come within 6 months of graduation.
  - Declining a third shortlisted offer counts as placed.
  - Students can opt in or out until the end of semester 3.
  - Paid fees are non-refundable.
  - The policy never says in words that the deferred fee is waived if no job comes.
- Exams run online with remote proctoring inside a window the university sets. Internal assessment is 30% and the end-term exam 70%. **Choosing your own exam date or time slot is NOT verified**, so founder box (b) was adjusted accordingly and logged.
- Value-adds: students get any one free add-on, and three of the options are pick-one inside it. Whether Career Tigers is extra for everyone is unclear.
- Placement: there is no online BBA data. The only figure is one combined claim for MBA and BCA learners. The hiring-partner logos are not evidence of online placements.
- BCA has no maths entry requirement but teaches Mathematics in semester 1. Shoolini's own MCA asks for a bridge course only from students without maths at +2 or graduation level, so a Shoolini BCA graduate appears to qualify. That is edifyedu.in's reading, labelled as such.

## Programme data corrections (old → new, where)
| Where | Old | New | Why |
|---|---|---|---|
| lib/data.ts Shoolini programDetails.BBA.topCompanies | 10 companies (Accenture ... L'Oreal) | [] | TopHirers printed "BBA alumni have joined these organisations"; Shoolini shows only generic hiring-partner logos |
| lib/data.ts Shoolini programDetails.BCA.topCompanies | same 10 | [] | same |
| lib/data.ts Shoolini programDetails.BCA.internshipType | "Industry project and virtual internship" | "Minor Project (Semester 5) and Major Project (Semester 6)" | Syllabus 2025 (not rendered anywhere) |
| lib/data.ts comment | "PAP is an MBA offer" | notes PAP also covers BBA and BCA | stale comment |
| Fees | unchanged | unchanged | Shoolini is on Rishi's major-university list; the differences are in Q93 |

## Changed files (uncommitted, in the worktree)
- lib/blog.ts: the two posts.
- lib/blog-quick-facts.ts: 8 rows per post.
- lib/internal-links.ts: shoolini bba and bca entries. The hubs now link to the reviews and the reviews link back; no keywordLink was added.
- lib/data.ts: the corrections above.
- data/blog-fee-allowlist.json: 34 Shoolini entries, each with a source and verified_date.
- audits/: the fact sheet, SERP gap report, drafts and briefs, 2 QA reports, FIX-LOG, OPERATING-PLAN status, QUESTIONS Q92 and Q93, and the tracker line.
- Outside the repo: edify-next/.claude/launch.json gained a `shoolini-prod` preview config.

## Images
- The hero and OG image is Shoolini's official cover, /images/university-covers/shoolini-university-online-1600.webp, credited "Shoolini University". This follows a Rishi request relayed by another session.
- A linked logo sits after the byline: /logos/university_logos/shoolini-university-online-logo.svg, 150x50, linking to /universities/shoolini-university-online.
- The built HTML has og:image pointing to the cover.

## Validation and QA
- `npx tsc --noEmit` is clean.
- Every .husky/pre-commit gate passes except check-blog-fees. That failure comes from the expired 5 Dec exemption hold on 8 MBA reviews, not from these posts. A scanPost run over both posts gives 0 non-MATCH figures.
- `npm run build` exit 0, run three times; the final run is on the final text. 2201 pages, both posts prerendered. Prebuild leaves CRLF-only changes in generated JSON, and those were restored.
- Built HTML for both posts:
  - self-referencing canonical;
  - Article, BreadcrumbList and FAQPage (10 Q&A) present, all 7 JSON-LD blocks parse;
  - Course offer at ₹96,000 for BBA, and no price for BCA (the stored placeholder is suppressed);
  - both hubs carry links to the reviews.
- Content checks:
  - 0 em or en dashes, 0 H1, no banned words or brand slips, no salary figures;
  - 10 unique internal links and 5 approved external sources per post;
  - 3 founder boxes per post;
  - tags balanced.
- qa-checker round 1 (audits/qa/2026-12-09-shoolini-bba-bca-reviews-premerge.md) FAILED the BCA post:
  - H1: an unsourced AICTE rule stated as fact;
  - M1: a sentence pointing readers to a hub that shows a different fee;
  - M2: Class 10 maths advice for Class 11-12 content;
  - M3: an MCA conclusion that rested on H1.
- All four are fixed, and the rerun PASSES (audits/qa/2026-12-09-shoolini-bba-bca-reviews-premerge-rerun.md). The remaining Lows are listed there.
- **Not done: the 375px mobile preview in the built-in browser.** Starting the preview server was declined at the prompt. Tables are wrapped in overflow containers and the logo has a fixed size, but nobody has looked at the pages at that width.

## Deployment status
- Not committed, not merged, not pushed. There is no commit hash and no live check.
- Blocker: every commit fails check-blog-fees. Its hold list must be emptied, and the gate also insists that the list be exactly 8 slugs, so it can only pass after a gate script edit. The permission system refused that edit (stop condition b). The details and the proposed change are in Q92.
- The task said to push once after QA. Rishi said on 28 Nov "don't push anything", but the newer, more specific task instruction was to be followed. The push did not happen only because of the gate.

## Unresolved or undisclosed information
- **What Shoolini does not publish:**
  - a way to choose an exam date or slot, rescheduling rules, and exam, reappear, degree, convocation and migration fees;
  - live-class timings and how long recordings stay up, plus batch size;
  - BBA/BCA immersion and its cost;
  - a written PAP waiver if no job comes, and any attendance or academic condition;
  - EMI lenders and their costs;
  - its own refund schedule;
  - placement data for online BBA, or for online BCA on its own;
  - the rupee value of the merit scholarship;
  - a NAAC end date;
  - a January row on the DEB register.
- No student feedback: audits/reviews/INBOX.md has no Shoolini thread. No LMS screenshots or certificates exist in the repo.
- Shoolini's own mandatory disclosures give other BBA/BCA fee figures (Q93).
- **Queued, not done:**
  - BBA spec cleanup: Retail Management and Entrepreneurship are not offered and need redirects; Digital Marketing, Direct Selling and Computer Science are missing.
  - BCA: Cyber Security is missing.
  - BBA hub: an MBA forWho line and an MBA-level eligibility leak onto it.
  - The best-online-bca-colleges-india-2026 Shoolini row.
  - SERP gaps not covered: Q1, Q4, Q5, Q16, Q20.
- The twin run of this task (fired at 03:30Z) edited this worktree before it stopped. All of its edits were reverted, because its agent was killed mid-edit and nothing it changed had passed a gate.
