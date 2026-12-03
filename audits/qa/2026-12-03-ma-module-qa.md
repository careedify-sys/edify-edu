# QA: commit 7815352b "MA guides: module, sections, gate, page rules"

Date: 3 Dec 2026. Branch: claude/ma-enrichment-525406. Parent: 323798e1.
Reviewer: independent qa-checker. Read-only review: no build, no server, nothing committed.
Files read at the commit (`git show 7815352b:<file>`). The validator files on disk (lib/ma-guides.ts,
lib/bca-guides.ts, scripts/check-ma-guides.mjs, fixture, lib/seo/*) were byte-identical to the commit
(`git diff --stat 7815352b -- ...` was empty), so the runtime tests below exercise the committed code.
All temporary scripts and copies live in the session scratchpad (`.../scratchpad/qa/`). Nothing was
written to data/ma-guides.

## Verdict: PASS for merge, with 2 must-fix items before guide files or gate entries land

Both must-fix items are latent at this commit. data/ma-guides/ did not exist at the commit and both
gate lists are empty, so no live page shows either defect yet. Both become live as soon as the
uncommitted guide files and gate entries that other agents are writing now are committed. See F1 and F2.

| # | Check | Result |
|---|---|---|
| 1 | Non-MA output unchanged | PASS |
| 2 | Inventory top-10 template problems fixed on MA pages | PASS (open items listed) |
| 3 | Gate strength, self-test and 5 injected defects | PASS (scope gap, F1) |
| 4 | Per-subject DEB gate wiring | PASS |
| 5 | Pre-commit placement, no gate weakened | PASS |
| 6 | House rules in new visible strings | PASS |

## 1. Non-MA output unchanged: PASS

Static read. Every new branch is keyed on `program === 'MA'`, `programSlug === 'ma'`, a path segment `ma`,
or `isSourcedOnlyProgramme` (lib/sourced-only.ts:13, set {'BCA','MA'}):
- app/programs/[...slug]/page.tsx:790 has the ItemList filter only when `program === 'MA'`.
- app/sitemap.ts:184 runs `isMaPathNoindexed` only when segment [3] is `ma`.
- lib/seo/spec-noindex.ts:22 runs only for `programSlug.toLowerCase() === 'ma'`.
- lib/seo/mode-unverified.ts:156 runs only for `program === 'MA'`.
- components/FeeBreakdown.tsx:67 has an early return for MA only. The BCA/MBA expression is unchanged.
- lib/content.ts adds `getMaSpecContent`, which only UniSpecBody's MA branch calls (UniSpecBody.tsx:303).
- In UniProgramBody and UniSpecBody, the MA guide helpers return their input unchanged with a null guide:
  `foldProfileForMaGuide(x, null)` returns x, `appendMaGuideFaqs(list, null)` returns the same array
  (self-test asserts both), `maExam` is undefined off MA, and `maSubjectFaqs` is [] off MA. So
  `bcaExam ?? maExam`, `withBca` and the FAQ slot reduce to the 323798e1 expressions.
- The BCA swaps to `isSourcedOnlyProgramme` are logically identical for BCA in AdmissionSteps,
  SectionAbout, SectionClasses and SectionExams.

Render proof. I compiled the six changed leaf components at 323798e1 and at 7815352b side by side and
ran `renderToStaticMarkup` for every university x {MBA, BBA, MCA, BCA, B.Com, M.Com, BA, MSc, MA} that
has programDetails, with 1-2 prop variants each:
- AdmissionSteps, SectionAbout (hub and spec), SectionClasses (plus liveBacked), SectionExams,
  SectionPlacements and HonestVerdict: 4,464 renders.
- Result: `{"AdmissionSteps:MA":60,"SectionAbout:MA":60,"SectionClasses:MA":60,"SectionExams:MA":30,"SectionPlacements:MA":30,"HonestVerdict:MA":30}`.
  That is zero diffs on any non-MA programme, BCA's 55 universities included, and zero render errors.
- Limit: UniProgramBody and UniSpecBody were not rendered (they need the full Next tree). They were
  checked statically as above.

## 2. Inventory top-10 template problems on MA pages: PASS

Line numbers are at 7815352b.

| Inventory problem | Fix (file:line) | Evidence |
|---|---|---|
| Honest Verdict printed MBA lists | components/HonestVerdict.tsx:28-34 (MA suits), :56-60 (MA elsewhere) | Rendered Parul MA: three MA format lines, no MBA/IIM text |
| Who Can Apply `forWho` lists | UniProgramBody.tsx:545 and UniSpecBody.tsx:733, `hideLists={... \|\| isMa}` | All 30 MA records render with 0 MBA/B-school/IIM/placement hits |
| MBA spec fallback copy (Curriculum Deep Dive) | UniSpecBody.tsx:303 uses `getMaSpecContent` only. lib/content.ts:1229 `MA_SPEC_TARGETS = {}`, so it is always null. CurriculumDive returns null at :435 | Self-test asserts null for 7 MA subject names |
| Same fallback in the careers and syllabus FAQs (FAQPage) | Syllabus: UniSpecBody.tsx:390 `maSubjectSyllabusAnswer` (guide syllabus or neutral line). Careers :389 gets no fallback roles because specContent is null, and 0 of 30 MA records have avgSalary | Self-test covers maSubjectSyllabusAnswer |
| "identical to an on-campus degree" and "Live sessions on weekends" FAQ | UniSpecBody.tsx:385 and :388, `isBca \|\| isMa` branch | Static |
| TopHirers and Beyond Admission | UniProgramBody.tsx:658-659 and UniSpecBody.tsx:775-776, `!isMa` | Static |
| SectionAbout NAAC guard and MBA wording | SectionAbout.tsx:126-133 (MA spec paragraph, NAAC only when present), :145 (per-subject DEB sentence replaces "same institutional weight"), :155-159 (MA hub intro with no career phrase and no live/recorded), :172 (no "strong institutional credibility"), :188 (no capstone clause) | Rendered BRAOU Telugu: no "accredited NAAC ." string |
| Roles clone | SectionPlacements.tsx:20-21 and :67 | 30/30 MA renders have no roles list and no management fallback |
| Page-content `ugcDeb` string and `redFlags` string[] shape | UniProgramBody.tsx:116-130 `normaliseMaJsonShape`, applied at :191 on MA only | All 7 MA JSONs have the string/array shape, so both sections now render (see Note N3) |
| Classes, Exams and AdmissionSteps unsourced lines, and `u.examMode` | SectionClasses.tsx:22-32, SectionExams.tsx:51, AdmissionSteps.tsx:26-35 and :62. Exam line: UniProgramBody.tsx:337/:555-556, UniSpecBody.tsx:392/:728-729 use `maExam` (lib/ma-guides.ts:753, guide or `examUnknownLine`, never u.examMode). QuickFactsCard gets `examValue` null, so it prints no Exams row (UniProgramBody.tsx:769, UniSpecBody.tsx:838) | Self-test: "maExamLine printed a mode without a guide" check |
| FeeBreakdown lender and study-material lines | components/FeeBreakdown.tsx:64-68. Used at :168 and :170 | Static |
| /programs/ma ItemList 404 hubs | app/programs/[...slug]/page.tsx:790 `hubResolves && shouldIndexProgrammeHub(...).shouldIndex` | Static. Both helpers were already imported (:16, :28) |

Still open from inventory 5a P0, outside this commit's scope:
- **#10** Hero `careerOutcome` ("ideal for civil services, research and education careers" on 18 hubs, UniHero.tsx:102). UniHero is not touched.
- **#12, placeholder half.** Spec pages under a placeholder-noindexed hub still index. Only the DEB half is wired.

## 3. Gate strength: PASS

- `npx tsx scripts/check-ma-guides.mjs --self-test` exited 0: "59 injected defects caught, 3 warnings raised, 10 reader-safe controls accepted, fee leak blocked, page helpers OK, 4 bad profile eligibility values refused, 6 gate cross-checks OK, prune text read OK, clean fixture passes".
- The normal run at commit state (no data/ma-guides dir) passed: "0 file(s) clean; gate lists consistent".
- Injection test. The fixture was copied to scratchpad/qa/fx/. `validateMaGuide` was imported from lib/ma-guides.ts in a temp tsx script, using the self-test's context. The clean copy gave 0 problems and 0 warnings. The five requested defects:

| Injected defect | Result |
|---|---|
| Em dash in overview | REFUSED: `sections.overview.text: contains an em dash` |
| "₹45,000 per year" in structure text | REFUSED: `looks like a fee` |
| Employer (Infosys, Wipro) in careers text | REFUSED: `names an employer or a hiring-partner list` |
| deb.source on cdoe.uoc.ac.in | REFUSED: `not a deb.ugc.ac.in URL` |
| deb.online true with deb.row removed | REFUSED: `deb.row: empty` |

  All five combined gave 6 problems. 0 required defects were missed.
- Extra probes that were refused: an em dash in a FAQ answer and in a subject name, an en dash, "Rs 45,000 per year", "INR 45000 annually", a bare "45,000 per annum", a lookalike host deb.ugc.ac.in.evil.com, a whitespace deb.row, deb.online "true" as a string, a missing deb, the filler word "comprehensive", "Edify", and a bare domain in text.
- **Extra probes that were ACCEPTED (gap, F1):** an employer name in overview text ("Alumni work at Infosys and TCS"), in subject text ("hired by Deloitte"), in a FAQ answer ("Past students joined Wipro") and in a learning item ("Amazon managers"). `employerProblem` runs only on careers.text and careers.roles (lib/ma-guides.ts:529 and :537). FAQ answers go into FAQPage JSON-LD. BCA has the same scope (lib/bca-guides.ts:519, :524), so this matches the BCA gate rather than regressing it. But the inventory names employer fabrication as an MA risk.
- After the commit, other agents added 25 uncommitted guide files to data/ma-guides/. The normal run now exits 1 with "79 problem group(s)", mostly "deb.online false and a spec page; add ... to MA_SUBJECT_NOT_DEB_ONLINE". This shows the cross-check catches real data. It is not a defect of 7815352b.

## 4. Per-subject DEB gate wiring: PASS

I mutated the imported lists in memory, without editing the file: `MA_SUBJECT_NOT_DEB_ONLINE['university-of-calicut-online'] = ['political-science']` and `MA_NO_ONLINE_MA.push('ignou-online')`.

| Probe | Empty lists | Populated |
|---|---|---|
| isSpecNoindexed calicut/ma/political-science | false | true |
| shouldIndexProgramme(calicut, MA), subject gate only | true | true (hub stays indexed, correct) |
| shouldIndexProgramme(ignou, MA) | true | false |
| shouldIndexProgramme(ignou, MBA) | true | true (no spill) |
| shouldIndexProgrammeHub(ignou, MA).shouldIndex | true | false |
| isSpecNoindexed ignou/ma/peace-studies | false | true |
| sitemap(): calicut/ma/political-science | present | dropped |
| sitemap(): ignou/ma and ignou/ma/peace-studies | present | dropped |
| sitemap(): calicut/ma and ignou/mba | present | present |

- The sitemap control run with empty lists gave 2,213 URLs, 95 of them MA. All five probe URLs were present.
- Prune text read (scripts/lib/ma-deb-subjects-text.js). I inserted the same entries into the real file text in memory and converted it to CRLF. It parsed to the same lists, and `isMaPathGated` agreed with `isMaPathNoindexed` on all 6 paths.
- A multi-line entry or a double-quoted entry parses to empty. That is safe only because check-ma-guides.mjs:356 compares the text read with the TS import on every commit (self-test case "text read differing" passes). Pages use the robots path: hub page.tsx:145 uses shouldIndexProgrammeHub, and spec page.tsx:89 uses isSpecNoindexed.

## 5. Pre-commit and gates: PASS

- The check-ma-guides block was added after the BCA block (.husky/pre-commit:214-220) and before fact-sweep.
- The BCA lines (:210-212) are byte-unchanged. The diff is add-only (8 lines).
- The only scripts/check-* file in the commit is the new check-ma-guides.mjs. No baseline or allowlist file changed.
- prune-noindex-hub-urls.js only adds invariant (f), and it fails closed (`process.exit(1)` on a parse throw).
- Reminder: core.hooksPath is absolute, so this hook runs only from the main checkout, not from this worktree.

## 6. House rules: PASS

I scanned the 1,345 added lines under components/, lib/ and app/:
- No em or en dashes.
- None of the CLAUDE.md filler words or sentence-starters.
- No "Edify" or "EdifyEdu".
- No outbound href. The only Link is internal, MaGuideSections.tsx:174, to `/universities/{id}/ma/{slug}`, and only for an onSite, deb-online subject.
- Sources print as plain-text domains through SourcesNote. "deb.ugc.ac.in" appears as text, not as a link.

## Must-fix

**F1. MA guide employer check covers only careers.**
- An employer name in overview, subject text, learning items, structure, fit or FAQ answers passes the gate and renders. FAQ answers also go into FAQPage.
- Evidence: 4 accepted probes in section 3. The check is at lib/ma-guides.ts:529/:537 only.
- Fix: apply `employerProblem` inside `text()` (or at every text site) for MA. Add a self-test case per section.
- Fix before the first data/ma-guides file is committed.

**F2. University-level DEB claims contradict the per-subject gate on MA pages.**
- Once a subject sits in MA_SUBJECT_NOT_DEB_ONLINE, its page still says "Yes. {uni} is UGC DEB approved and NAAC X accredited" in the "valid for jobs" FAQ. This is the FAQPage JSON-LD answer at UniSpecBody.tsx:385, on the same page where MaGuideSections prints "The UGC-DEB register shows no online entry for this MA subject".
- Once a university sits in MA_NO_ONLINE_MA:
  - its MA hub still says "runs an Online MA program recognised by UGC DEB" (SectionAbout.tsx:158);
  - the hub's no-NAAC FAQ still says "{uni} is UGC-DEB entitled for online delivery" (UniProgramBody.tsx:322).
- The pages are noindex but still public.
- Fix: on MA, drop the university-level DEB clause when `hasNoOnlineMa(u.id)` (hub) or `isMaSubjectNotDebOnline(u.id, specSlug)` (subject page), and use the neutral per-subject sentence from SectionAbout.tsx:145.
- Fix before the first gate entry lands. The uncommitted guide files already imply more than 30 such entries.

## Notes (not blocking)

- **N1.** The "The degree is also eligible for PSU recruitment portals" line (SectionAbout.tsx:176, `u.psuEligible`) still prints on MA hubs (Parul). It is a university-level flag with no MA source. It is pre-existing and also on BCA.
- **N2.** In MaGuideSections, the label "Roles are general MA roles, not taken from the university" (:215) contradicts the validator, which requires careers roles to carry an official university source (lib/ma-guides.ts:550). One of the two should change.
- **N3.** The restored MA JSON UGC-DEB copy is now visible ("grants it N programmes", recognition periods). It is backed by audits/ugc-deb-2026-08/main.json and addendum.json (Silver Oak row present), not by audits/verify/ma. audits/verify/ma/<id>.json confirms debOnline true for an MA row at all 7.
- **N4.** The spec FAQ careers answer on MA is now "Graduates typically enter {spec}-related roles." It is not a fabrication, but it is thin. The question still says "specialisation" for an MA subject.
- **N5.** The hub EMI FAQ on MA still ends "...EMI tenure options and lender panel" (UniProgramBody.tsx:345), which implies a lender that FeeBreakdown no longer claims.
- **N6.** Open inventory P0 items #10 (hero careerOutcome) and #12 (placeholder half) are not in this commit.
