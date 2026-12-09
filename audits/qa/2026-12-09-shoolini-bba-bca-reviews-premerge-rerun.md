# QA pre-merge rerun: Shoolini Online BBA and BCA reviews (2026-12-09)

**Checker:** Agent 6 (qa-checker), independent.
**Previous report:** audits/qa/2026-12-09-shoolini-bba-bca-reviews-premerge.md, which FAILED on H1, M1, M2 and M3.

**Method:**
- Re-extracted both post objects from the current lib/blog.ts, located by slug.
- Diffed the content and FAQs against the round-1 extraction.
- Re-ran the same scanner. In round 1 it caught an injected defect, so it is known to work.
- The build and pre-commit gates were not run, on the coordinator's instruction.

## Verdict: **PASS** (no High or Medium findings open)

One merge condition is in the "Merge condition" section below: lib/blog.ts must be re-staged first.

## Blocking findings

| ID | Round 1 | Now | Evidence (current text) |
|---|---|---|---|
| H1 | AICTE handbook rule stated as fact and listed in sources | **CLOSED** | Annexure 8 and the AICTE Sources line are gone. "AICTE" now appears only once in the BCA content, as a generic reference with no rule claimed: "For MCA admission, the rule that matters is the one set by the MCA university you apply to, within AICTE and UGC norms." The MCA FAQ now cites only Shoolini's MCA bridge rule (fact sheet K4). The draft JSON no longer contains "AICTE Approval", "Annexure" or "Class 10". |
| M3 | MCA conclusion depended on H1 | **CLOSED** | "edifyedu.in reads this rule this way: a Shoolini Online BCA graduate has studied Mathematics at graduation level, so Shoolini's own MCA rule appears met without a bridge course. That is our reading, not a published statement ... Confirm with each MCA university you target." It now rests only on K4 and K2 and is clearly labelled as our reading. Fact sheet K7 marks the underlying question NOT FOUND, and the text does not claim otherwise, as the brief allows. |
| M1 | The post called the hub the fee table, while the hub shows ₹90K – ₹110K | **CLOSED** | "...page has the programme overview; check fees on shoolini.online, because edifyedu.in has not yet updated the fee shown there." The text no longer sends readers to the hub for fees. The hub fee itself remains Rishi's item. |
| M2 | Told students to "revise Class 10 algebra" for a calculus course | **CLOSED** | Content: "revise Class 11 and 12 maths first, mainly matrices, differentiation, integration and complex numbers". This matches fact sheet K2. FAQ: "revise Class 11 and 12 maths before you start". |

## Low findings

| ID | Status |
|---|---|
| L2: BBA said "no total" | Fixed: "10 placed online learners from the MBA and BCA combined, with no base figure and nothing for the BBA". This matches CIQA s.10.4. |
| L5: "most online BBA programmes" | Fixed: "which none of the peer programmes compared below publishes in edifyedu.in's records". |
| L9: FAQ typo | Fixed: "Shoolini's current documents". |
| L11: dangling unlinked references | Fixed. Both sentences were deleted, and the surrounding paragraphs still have 2 or more sentences. |
| L7: shooliniuniversity.com attribution | Accepted by decision. It is Shoolini's own domain and the source recorded in university-covers.json. |
| L10: BCA length (~3,540 words) | Accepted by decision. |
| L13: BBA hub internshipType | Queued. Not rendered. |
| SERP gaps Q1, Q4, Q5, Q16, Q20 | Logged as follow-ups. |
| L1, L3, L4, L6, L8, L12 | Still open. All are Low and none blocks the merge: the CIQA facts are not in the fact sheet (they are true at source), the "marked expired" wording, the undated NIRF in BCA and quickFacts, the simplified syllabus tables, paragraph length, and the CRLF-only generated files (do not stage these). |

## Re-scan after the changes
- **Titles and meta:** seoTitle BBA 52 and BCA 57. Meta BBA 150 and BCA 143. Titles, meta and hero are unchanged from round 1.
- **House style:** 0 em dashes, 0 en dashes and 0 `<h1>`. No banned words, banned starters or "Edify" brand slips.
- **Tags:** balanced in both posts (BBA div 8/8 and p 66/66; BCA div 8/8 and p 65/65). Aside 3/3 and table 4/4 in each.
- **Founder boxes:** still exactly 3 per post and unchanged.
- **Internal links:** BBA has 10 unique and BCA has 10 unique, with no duplicates. All targets were verified in round 1, and the set is unchanged apart from the earlier unwraps.
- **External links:** 5 per post, all approved domains. The longest quote is 9 words.
- **Placement language:** no guarantee language and no LPA, CTC or salary figures.
- **Fee figures:** unchanged, so the round-1 recomputation still holds. The coordinator reports 0 non-MATCH figures from scanPost after the 34 allowlist entries. I did not run that scan myself, and the check-blog-fees gate still has to pass at commit.

## Merge condition (process, not content)
`git status` shows `MM lib/blog.ts`. The index still holds the round-1 version, which includes the AICTE sentence and "Class 10 algebra". The fixes exist only in the working tree.

Before committing, run `git add lib/blog.ts` and stage the drafts as intended. Otherwise the commit ships the failed text.

Do not stage the CRLF-only generated files: canonical-slugs.json, programme-allowlist-*.json, programs-manifest.json and valid-urls.json.

The pre-commit gates and the build must pass on that commit.
