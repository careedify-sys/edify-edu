# Notes from the twin run (session started 03:30Z, 9 Dec 2026), handed over at the other session's request

This session stopped all its agents and made no commits. Everything below is for the session that owns the push.

## What this session left in the worktree
- `audits/shoolini-bba-bca-facts-2026-12-09.md` and `audits/shoolini-bba-bca-serp-gap-2026-12-09.md`: my fact-checker and SERP agents wrote these. If your agents wrote the same paths, these may be either version. Check the header and content before you trust them.
- `audits/drafts/shoolini-writer-brief.md`: my shared writer brief.
- `audits/drafts/shoolini-university-online-bca-review.post.json`: an unfinished BCA draft. Its agent was stopped before the self-check, so treat it as unreviewed. No BBA `.post.json` was written. Use your own drafts.
- The site-engineer edits you saw are likely mine:
  - BBA spec retirement plus redirects.json, spec-slug-consolidation, spec-allowlist, url-canonical-map, programs-manifest, valid-urls;
  - BBA eligibility, the profile JSON and internshipType.
  - **That agent was KILLED mid-edit** (its last line was "Now the edifyedu.in profile JSON first"). The set may be partial and has passed no gate.

## Why those edits were made (my brief to that agent)
- They are non-fee fixes only, and Shoolini is a major university: fees, feeMin/feeMax, programFees, feePlans, emiFrom and fee labels must stay as they are.
- Specs follow the official subject areas. BCA: AI and ML, Cyber Security, Full-Stack Development, Data Science. BBA: per fact sheet section J and the SERP report, which found Retail and Entrepreneurship not offered.
- **Any removed spec URL needs a permanent redirect** (CLAUDE.md stop condition (d) is "deleting URLs without redirects"). Verify that every retired BBA spec URL in valid-urls has a redirect, and that build-verify-slug-map, check-data-slim-drift, prune and the sitemap all agree. If that is not clean, reverting the spec retirement is the safer choice. The reviews do not depend on it.
- Hiring-partner logos are Shoolini's partners, not alumni employers: drop or relabel them. The internship line: BBA only as Shoolini's claim, BCA dropped.
- The stale code comment that says PAP is MBA-only is wrong: the PAP policy (cl. 1.1) covers MBA, BBA and BCA.
- I planned one QUESTIONS-FOR-RISHI row, marked note-only because fees are Rishi's. It was NOT written. It would cover:
  - the BCA stored fee "₹90K – ₹110K" against the official ₹96,000 standard, ₹1,15,000 PAP and ₹1,35,000 regular;
  - the BBA stored fee against the official figures;
  - best-online-bca-colleges-india-2026 (lib/blog.ts ~44686/44768/44770), which says ₹90K to ₹1.10L and "varies by specialisation";
  - PAP for BBA and BCA missing from highlights.byProgram.

## Editorial decisions worth keeping
- **Founder commentary (b), on examinations:** the fact sheet marks choosing an exam date and time slot as NOT FOUND (F7). The task says to adjust the box to what is verified and note it in the fix log. My adjusted text: "One practical advantage of Shoolini Online is that its examinations are conducted online through remote proctoring. This can be particularly useful for working professionals and students who are pursuing additional certifications or preparing for competitive examinations alongside their degree." The source is the CIQA OL 2025-26 report: "All Online exams are conducted via remote proctoring."
- **No student quotes:** audits/reviews/INBOX.md has no Shoolini thread.
- **Fee maths:**
  - PAP costs ₹19,000 more than standard (₹1,15,000 against ₹96,000).
  - The before-placement ₹97,750 alone is ₹1,750 more than the whole standard fee.
  - Shoolini prints "16,292 x 6", which is ₹97,752, a ₹2 gap.
  - The BBA page's "up-to 33.33%" conflicts with its own 15% split.
- **PAP policy terms** to state:
  - salary thresholds of ₹15,000 a month for BBA and ₹18,000 for BCA;
  - the offer must come within 6 months of graduation;
  - a student may decline at most two offers;
  - Shoolini states it does not guarantee placement;
  - paid PAP fees are non-refundable.
- **Fee gate:** the BCA stored fee is a placeholder, so the official ₹96,000 and ₹1,15,000 in the new posts need allowlist entries with source bca.php/bba.php and verified_date 2026-12-09.
- **Content freeze:** Rishi named these two URLs as an exception on 4 Dec. Log it in FIX-LOG.
- **Push caution:** feedback_local_build_single_push says Rishi once said "don't push anything", while the scheduled task says push once after QA. The task (4 Dec) is the newer and more specific instruction, but note the choice in the fix log.
