# QA pre-merge: Shoolini Online BBA and BCA reviews (2026-12-09)

**Checker:** Agent 6 (qa-checker), independent. **Worktree:** edify-shoolini, branch feat/shoolini-bba-bca-reviews, uncommitted.
**Scope:** lib/blog.ts posts `shoolini-university-online-bba-review` and `shoolini-university-online-bca-review` (re-read after the coordinator's re-insert: hero cover, linked logo, two text links unwrapped), drafts `audits/drafts/shoolini-{bba,bca}-review.json`, `lib/blog-quick-facts.ts`, and the diffs in lib/data.ts, lib/internal-links.ts and data/blog-fee-allowlist.json.
**Ground truth:** audits/shoolini-bba-bca-facts-2026-12-09.md, audits/shoolini-bba-bca-serp-gap-2026-12-09.md, audits/drafts/shoolini-review-brief.md, CLAUDE.md. Where the fact sheet was silent, I checked the fact-checker's raw downloads (`...\918083184615\scratchpad\shoolini-facts\`, which include the PAP policy PNGs, the CIQA OL 2025-26 text, the proctoring methodology and the bba.php text).

**Method:** I extracted both post objects from lib/blog.ts with Node into a scratch folder. A character tokenizer counted the tags. I did not build regexes from strings. Before trusting the scanner, I injected `<div><p>`, an em dash and "delve". It caught all three, so the scanner does find defects.

**Not run by me:** the build (another agent's production build was running) and the pre-commit gates. `check-blog-fees.mjs` and `check-blog-salaries.mjs` write and `git add` their baseline files when they pass, and I may not modify repo files. The main session must run the gates when it commits.

## Overall: **FAIL** (1 High, 3 Medium)

---

## 1. Factual accuracy: FAIL (High H1; Low items below)

All fee arithmetic was recomputed and is correct in both posts, their FAQs and their quickFacts:
- 16,000 x 6 = 96,000
- 97,750 + 17,250 = 1,15,000
- 1,15,000 - 96,000 = 19,000
- 97,750 - 96,000 = 1,750
- 96,000 + 500 = 96,500
- 1,15,000 + 500 = 1,15,500
- 16,292 x 6 = 97,752, which is ₹2 above Shoolini's printed ₹97,750. Both posts disclose the gap.
- 1,35,000 - 39,000 = 96,000 and 1,35,000 - 20,000 = 1,15,000.

The PAP salary triggers (BBA ₹15,000 a month, BCA ₹18,000 a month), the 15-20% rule, the decline-two-shortlisted rule, the six-month window, opt in/out before the end of semester 3, the non-refundable and pro-rata clauses, "null and void" on migration, the Dream Job clause and the clause 4.1 "minimum requirement" drafting note all match the policy PDF. I read them on the rendered PNGs.

Peer fees match the brief exactly:
- BBA: Galgotias 77,200, SMU 90,000, JSS 90,000, GLA 99,800, Parul 1,10,000
- BCA: Marwadi 79,000, Galgotias 83,200, MATS 90,000, GLA 99,800, Parul 1,10,000
- NAAC grades as listed in the brief

The 30/70 weightage, the 1 June to 20 July 2026 exam window, results on 30 July, the 75% engagement rule, the subject areas, the BCA projects and the semester 1 Mathematics course all trace to the fact sheet.

- **H1 (High). The BCA post states the AICTE rule as fact, but the fact sheet marks it NOT FOUND.** Fact sheet K6 says aicte-india.org "refused connections today" and gives the status "NOT FOUND (unreachable). Do not state the AICTE rule from memory". Brief rule 1 says NOT FOUND items are not stated as fact. No file in audits/ contains a source for "Annexure 8". The writer's own note says the source "is hosted on aicte.gov.in", which nothing in the fact sheet supports. Quotes:
  - Content: "The AICTE Approval Process Handbook 2024-2027 (Annexure 8) accepts any graduation, including BCA, for MCA admission, preferably with maths at 10+2 or graduation level, and sets a bridge course otherwise."
  - FAQ: "The AICTE handbook accepts a BCA for MCA admission and prefers maths at 10+2 or graduation level. ... edifyedu.in reads both the AICTE rule and Shoolini's own MCA rule as met without a bridge course."
  - Sources list: "AICTE Approval Process Handbook 2024-2027, Annexure 8". This implies we read a document that nobody read.
  - Fix: read the handbook on the official AICTE site and add a sourced fact-sheet row, or drop the AICTE sentence. The fallback wording is: Shoolini's MCA page asks for a bridge course for students without maths at +2 or UG level, and Shoolini does not say whether its semester 1 Mathematics counts. Confirm this with the MCA university you target. The edifyedu.in reading in the next paragraph rests on the AICTE sentence, so it needs the same treatment.
- L1 (Low). Some CIQA facts are not in the fact sheet. I confirmed every one of them in the raw CIQA OL 2025-26 text, so they are true, but they break the "fact sheet only" rule:
  - "does not conduct job fairs" (CIQA s.10.3)
  - "10 learners from the MBA and BCA programmes" (s.10.4)
  - "round-the-clock help desk", "help desk and chatbot"
  - Minor/Major Project 4 and 8 credits, "12 credits of projects" (syllabus PDF)
  - Fix: add these rows to the fact sheet.
- L2 (Low). BBA, on the CIQA claim: "with no total, no base". The report gives a count of 10 learners. CIQA s.10.6 also prints "Number of students placed through Campus Placements 315" for the online centre, with no programme split. Suggested wording: "a combined claim for 10 MBA and BCA learners, and an all-programme placed count with no programme split or base". The BCA wording ("without a BCA count or a base") is accurate.
- L3 (Low). Both posts call the January 2027 banner "marked expired" (BCA table: "its January 2027 banner is marked expired"). bba.php does print "EXPIRED" beside "ADMISSIONS OPEN FOR JANUARY 2027 SESSION", but it reads like a countdown widget, and fact sheet A17 records the banner as "open". Suggested wording: "a January 2027 admissions banner whose countdown reads EXPIRED".
- L4 (Low). NIRF University rank 69 was not re-verified on 9 Dec (nirfindia.org returned 403). The brief allows it, and the BBA post dates it to 18 Nov. The BCA post and both quickFacts state it with no date.
- L5 (Low). BBA intro: "a Pay After Placement (PAP) fee option that most online BBA programmes do not offer". This market-wide claim has no source. Keep it to "the only one of these five in edifyedu.in's records".
- L6 (Low). The syllabus tables put "open elective" in every semester and drop named courses without saying so:
  - BBA drops Fundamentals of Direct Selling, Critical Thinking, New Media, Advertising and PR, Negotiation, Micro Finance and Banking.
  - BCA drops Saying it with Presentations, Critical Thinking, New Media, Advertising, Emotional Intelligence, Public Relations and Corporate Communication.
  - BCA: "Each semester carries 20 credits and one open elective". The fact sheet shows open electives only for some semesters.
  - Fix: label the tables "main courses" or list the courses in full.

## 2. Placement claims: PASS
- No guarantee language. Every "guarantee" hit is a negation.
- No LPA, CTC or salary figures. The CIQA 8/14.56 LPA figures are correctly left out.
- Logos are presented as "companies Shoolini lists as partners" and "not evidence".
- PAP triggers are given as monthly figures, which the brief allows.

## 3. Founder commentary: PASS
- Each post has exactly three `aside.founder-note` boxes, each signed "Rishi Kumar, Founder, edifyedu.in".
- (a) BBA is lightly edited and keeps the meaning. BCA is near-verbatim.
- (b) is verbatim to the adjusted text. It makes no date or time-slot claim and tells readers to check.
- (c) is verbatim, with "utilise" changed to "use".
- Other opinions are attributed to "the edifyedu.in editorial team".

## 4. Source authenticity: PASS (with H1 above)
- Each post has 5 external links in its content: deb.ugc.ac.in, naac.gov.in, nirfindia.org, shoolini.online/bba.php or bca.php, and the shoolini.online PAP PDF.
- No competitor, Reddit or Quora.
- Longest quote: 9 words ("the refund policy communicated at the time of admission").
- L7 (Low). heroImageAttribution links https://shooliniuniversity.com/. This is the university's official site, which CLAUDE.md allows as an official portal, but it is not on this task's domain list.

## 5. House style: PASS with Low notes
- 0 em dashes and 0 en dashes across title, h1Title, seoTitle, meta, content, FAQs and CTA.
- 0 `<h1>`. No banned words or banned sentence starters.
- Visible brand is "edifyedu.in" only.
- Every NIRF mention carries its category.
- Fees are flagged indicative, with a `callout-warning` and a link to verify on shoolini.online, in both posts.
- L8 (Low). Paragraph length:
  - BBA: the quick-verdict callout has 5 sentences.
  - Founder (a) has 6, but that is approved text.
  - About 8 one-sentence paragraphs, for example "Practical step: ask for the refund schedule in writing...", "What to do: test your laptop...", "Avoid it if you need verified placement data...", "For the full fee table that edifyedu.in keeps...".
  - BCA has no prose paragraph over 4 sentences.
- L9 (Low). BBA FAQ typo: "Shoolini current documents say" should be "Shoolini's".
- L10 (Low). The BCA visible text is about 3,550 words, above the 2,500 to 3,200 target.

## 6. Internal links: PASS (re-checked after the re-insert)
- BBA has 10 unique internal links and BCA has 10, with no duplicates. Each now includes the logo link to `/universities/shoolini-university-online`.
- Every target exists:
  - The 6 /universities paths and the uni root are in lib/data/valid-urls.json.
  - The blog slugs mba-vs-bba-which-is-better-2026, shoolini-online-mba-review and mca-after-bca-is-it-good-2026 are in lib/blog.ts.
  - The guides how-to-check-ugc-deb-approval, naac-nirf-rankings-explained and is-online-degree-valid-india are in lib/guides.ts.
  - app/tools/emi-calculator, app/compare and app/contact exist.
- No BBA Retail or Entrepreneurship spec links.
- `scripts/audit-link-targets.mjs` crawls a running host, so I did not run it (no server allowed). I checked the targets by hand.
- **Images:**
  - `public/images/university-covers/shoolini-university-online-1600.webp` exists (114,620 B) and matches `lib/data/university-covers.json`.
  - `public/logos/university_logos/shoolini-university-online-logo.svg` exists (20,357 B).
  - The logo `<img>` has width="150", height="50" and an inline 150x50 size, plus alt text. It sits inside a `<p>`, and the tags are balanced.
- L11 (Low). Unwrapping the links left references to pages the reader cannot reach:
  - BBA: "Our explainer on how NAAC and NIRF work covers the difference."
  - BCA: "read whether an online degree is valid in India."
  - Fix: delete these sentences, or reword them so they do not point to a page.

## 7. Information gain vs the SERP gap report: PASS (partial coverage)
**Covered:**
- PAP costs ₹19,000 more, and the upfront ₹97,750 is more than the whole standard fee (gap 8, Q11, Q12).
- The 33.33% headline mismatch (gap 8).
- PAP trigger, no-job, switching and opt-out terms (Q13 to Q15).
- Exam mode, weightage and proctoring steps (gap 21, Q17).
- Reappear fee and attendance (Q18, Q19).
- Intake conflict (gap 22).
- The four add-on tracks and who each suits (gap 23, Q24).
- Merit stacking (Q22) and EMI (Q23).
- Logos are not outcomes (gap 14, Q10).
- Official spec lists, including BCA Cyber Security (gaps 18 and 19, Q2, Q8).
- BCA without maths plus semester 1 Mathematics (Q6).
- Laptop and coding-test questions listed as unpublished (Q9).
- Fee divergence explained in prose (Q20, Q21, partial).

**Missed:**
- Q1: is the online degree equal to the campus degree, and does the certificate say "online"? Not in the fact sheet. Could be handled as a question to ask.
- Q5: MBA or CAT after the BBA. Only a link to MBA vs BBA.
- Q4: is Direct Selling or Computer Science a useful subject area? No judgement given.
- Q16: is PAP a loan, does it involve an NBFC, does it touch CIBIL? The BCA post raises credit reports only for EMI.
- Gap H2 3: how PAP changed since the 2022 50% terms.
- Q20: the reconciliation table of ₹58K, ₹63K, ₹83K and ₹1.2L. Prose only.
- Q7: government IT jobs. Deferred to recruitment notices, which is acceptable.

## 8. Technical: PASS with Medium M1
- seoTitle: BBA 52 characters, BCA 57. Each is unique in lib/blog.ts.
- metaDescription: BBA 150, BCA 143. Both are in range.
- Tag balance across div, p, table, thead, tbody, tr, td, th, ul, ol, li, aside, a, h2, h3, strong and em: balanced in both posts (BBA div 8/8, p 66/66; BCA div 8/8, p 65/65).
- All 4 tables are wrapped in `overflow-x:auto`.
- FAQ answers are plain text with no HTML. Each post has 10 FAQs.
- quickFacts: 8 non-empty rows per post, all traceable apart from the NIRF note in L4.
- Draft JSONs parse.
- **M1 (Medium). The post sends readers to a hub that shows a different fee.** The BCA post says: "Our Shoolini Online BCA fees and admission page keeps the running fee table." That hub still renders `fees: '₹90K – ₹110K'` (lib/data.ts, BCA block). The post says ₹96,000 standard and ₹1,15,000 PAP. A student who clicks through sees a fee that contradicts the post, and the hub string also contains an en dash. The BBA hub shows ₹96,000, which matches the standard offer only. Fees for major universities are Rishi's call, so either:
  - get Rishi's decision on the BCA hub fee before publishing, or
  - reword the anchor sentence so it does not call the hub the fee source.
  - Log it in QUESTIONS-FOR-RISHI if it is not already there.

## 9. Regression risk: PASS with Low notes
- lib/data.ts (staged):
  - Shoolini BBA and BCA `topCompanies` are now `[]`.
  - BCA `internshipType` is now "Minor Project (Semester 5) and Major Project (Semester 6)".
  - The PAP comment was updated.
  - No fee, feeMin, feeMax, programFees or feePlans field changed. No other university was touched.
- lib/internal-links.ts: adds `bba` and `bca` entries under Shoolini, with no `keywordLink`.
- data/blog-fee-allowlist.json (unstaged):
  - 34 new entries: 17 per slug, all for university `shoolini-university-online`.
  - The figures are 96,000, 16,000, 1,15,000, 97,750, 17,250, 500, 1,35,000, 39,000, 20,000, 16,292, 97,752, 19,000, 1,750, 96,500, 1,15,500, 2, plus 15,000 (BBA) or 18,000 (BCA).
  - Valid JSON. No peer-university figures are allowlisted, so the peer fees must MATCH getDisplayFee at the gate. This is unverified until check-blog-fees runs.
- L12 (Low). The working tree also shows lib/canonical-slugs.json, 10 programme-allowlist JSONs, programs-manifest.json and valid-urls.json as modified. `git diff --ignore-cr-at-eol` shows these are CRLF-only changes from the prebuild. Do not stage them.
- L13 (Low). The BBA hub still says `internshipType: 'Industry project and virtual internship'` (fact sheet N5), while the post says no credited internship exists. This is a hub fix for later.

## 10. Student usefulness: FAIL on M2 and M3
Both posts answer "PAP or standard" clearly: standard costs less in every published case. They cover what you get (syllabus, add-on, exams), list what is not published, and end with 9 numbered questions to ask. The decision guide is concrete.

- **M2 (Medium). The maths prep advice is wrong for the reader who needs it most.** Semester 1 Mathematics covers matrices, determinants, differentiation, integral calculus and complex numbers (fact sheet K2). That is Class 11 to 12 level. The post tells non-maths students:
  - Content: "semester 1 has a 4-credit Mathematics course, so revise Class 10 algebra first."
  - FAQ: "so revise basic algebra before you start."
  - Fix: name the topics and point students to Class 11 and 12 basics.
- **M3 (Medium). The MCA conclusion rests on H1.** The only route answer a non-maths BCA student gets ("both rules appear met without a bridge course") depends on the unsourced AICTE sentence. Until H1 is fixed, a student could plan an MCA on a rule nobody verified. Fixing H1 fixes M3.
- Low: BBA "no Excel or analytics course in the core" sits awkwardly beside Business Statistics and Marketing Research in the same table. Suggest "no Excel or analytics-tools course".

---

## Findings summary
| ID | Sev | Post | Finding |
|---|---|---|---|
| H1 | High | BCA | AICTE handbook rule (Annexure 8) stated as fact and listed in sources. Fact sheet K6 says NOT FOUND, do not state from memory |
| M1 | Medium | BCA | Post calls the BCA hub the fee table, but the hub shows ₹90K – ₹110K against the post's ₹96,000 / ₹1,15,000 |
| M2 | Medium | BCA | "revise Class 10 algebra" / "basic algebra" for a semester 1 course that teaches calculus, matrices and complex numbers |
| M3 | Medium | BCA | MCA-without-bridge conclusion depends on H1 |
| L1 to L13 | Low | both | Untraced CIQA facts (true at source); "no total" wording; "expired" banner wording; NIRF date; "most online BBA programmes"; simplified syllabus tables; attribution domain; paragraph length; typo; BCA length; dangling unlinked references; CRLF-only generated files; BBA hub internshipType |

**Verdict: FAIL.** H1 and M1 to M3 block the merge. The BBA post has no High or Medium finding of its own and would pass on the Low fixes alone. The gates and build were not run by me and must pass on the next run.
