# QA pre-merge: schema duration parse (fix/schema-duration-parse 7009e66)

Date: 2026-11-28. Checker: qa-checker (did not write the change).
Base: 911d45c (merge-base with origin/main). Trial merge target: origin/main 2ed4d8e (includes the B3 batches 25+26 merge), re-checked against 5ccbe37.

## Verdict: PASS

No blocking findings. All 39 changed values are fixes that match their own `pd.duration`. Nothing regressed. Head tags are byte-identical, and the full pre-commit passes on the trial merge.

## Method

- Separate worktrees at 7009e66 (head) and 911d45c (base), plus a detached trial-merge worktree. Each had node_modules junctioned from the main checkout. Junctions were removed with `cmd //c rmdir`, and `npm ls --depth=0` on the main checkout was clean afterwards.
- `next build` on head and base. Both exited 0, built without .env. Served with `next start` on 3101 and 3102, and both servers were stopped afterwards.
- Crawl 1: all 2,150 URLs in lib/data/valid-urls.json. Crawl 2: 121 more `/universities/{id}/{programme}` hub URLs from `u.programs` that are not in valid-urls (81 return 200 and 40 return 404 on both sides).
- For each URL I recorded:
  - status;
  - every `<title>`, `<meta>` and `<link>` in `<head>`, minus build-hashed `/_next/static` and preload/stylesheet links;
  - every `timeToComplete`, `timeRequired` and `courseWorkload` anywhere in the JSON-LD, with its path;
  - the rest of the JSON-LD with those three keys removed.
- Scripts are in the scratchpad: sd-sw.mjs, sd-cmp.mjs, sd-extra.mts, sd-edge.mts and dur.mts.

## 1. Base/head diff of every duration value

| Measure | Valid-urls (2,150) | Extra hubs (121) |
|---|---|---|
| Status changes | 0 | 0 |
| Head-tag changes (title, meta incl. description/robots/og/twitter, canonical/alternate links) | 0 | 0 |
| JSON-LD changes outside the three duration keys | 0 | 0 |
| URLs with a changed duration value | 38 | 1 |

All 39 changes are `timeToComplete` on a hub Course node. No `timeRequired` or `courseWorkload` value moved anywhere.

| Change | Count | Pages |
|---|---|---|
| P24Y to P2Y | 20 | Andhra MA; ADBU MBA; CU MBA and MSc; DPU MBA; LPU MCom and MSc; MMU MBA; MAHE MBA and MSc; MUJ MBA, MCom and MSc; NMIMS MBA; SPPU MBA; SMU MCom; SRM IST MBA and MCom; SRM Sikkim MBA; Symbiosis MA |
| P36Y to P3Y | 13 | Alagappa BCom; Gujarat BA; LPU BA and BCA; MUJ BCA and BCom; NMIMS BCom; SMU BA and BCom; SRM IST BCA; SRM Sikkim BCA; Symbiosis BCA and BSc |
| P244Y to P2Y | 3 | Dr MGR MBA; LPU MBA; Symbiosis MSc |
| P34Y to P3Y | 1 | MMU BCA ("3 Years (Honours: 4 Years)") |
| P35Y to P3Y | 1 | ADBU BCA ("3 Yrs (max 5)"), not in valid-urls |
| P112Y to P1Y | 1 | OP Jindal MBA ("1 Year (12 Months)") |

The total is 39, which matches the engineer's 20 / 13 / 3 / 1 / 1 / 1.

**Self-consistency.** On base, 39 pages carried more than one distinct duration value in their own JSON-LD. For example, `timeToComplete` P24Y sat next to `timeRequired` and `courseWorkload` P2Y. On head, 0 pages do, across both crawls. Every changed value now equals the first number of its `pd.duration`, per the dur.mts table of all 19 distinct programDetails strings.

Head value histogram across valid-urls: P2Y 2,835, P3Y 1,483, P4Y 35, P1Y 17. The P1Y values are all OP Jindal (the MBA hub plus 7 specialisation pages, which already said P1Y on base through SchemaBlock).

## 2. Edge cases (months, decimals, ranges)

- **No duration string starts with a non-year number today.** Of the 19 distinct `programDetails[*].duration` strings in lib/data.ts, every one starts with its years figure. The only string with "Months" in lib/ is `'1 Year (12 Months)'` (OP Jindal), and it parses to P1Y. PROGRAM_META durations are only '2 Years' and '3 Years'. No "18 Months", "6 months", "1.5 Years" or "2-3 Years" exists in the data, so the change produces no months-read-as-years regression.
- **Latent risk (non-blocking, same as or better than base).** `durationYears` has no unit check. Results from a direct probe:

  | Input | New | Old |
  |---|---|---|
  | "18 Months" | P18Y | P18Y |
  | "6 months" | P6Y | P6Y |
  | "1.5 Years" | P1Y | P15Y |
  | "2-3 Years" | P2Y | P23Y |
  | "24 Months (2 Years)" | P24Y | P242Y |
  | "", undefined, "Two Years", "0 Years" | fallback | fallback |

  The new parse is never worse than the old one, but a months-first string added later would ship as years with no gate catching it. Suggested follow-up: emit `P{n}M` when the first number is followed by "month", or add a pre-commit assert that every duration matches `^\d+ (Years?|Yrs)`.
- **Other emitters not covered by this change (unchanged, informational).** These hardcode P2Y or P3Y by programme and do not read `pd.duration`:
  - blog `courseWorkload`
  - compare pairs
  - coupons
  - /programs
  - UniversityPageClient

  DBA uses its own numeric `durationYears` field.

## 3. Head tags and JSON-LD validity

- Head tags: 0 differences on all 2,271 crawled URLs.
- JSON-LD: every block parses on head (ldBad 0). There is no `undefined` or `NaN` in any JSON-LD (0 URLs).

## 4. Gates on the trial merge

`git merge --no-ff --no-commit 7009e66` into origin/main 2ed4d8e merged cleanly (FIX-LOG.md auto-merged). I copied audit-data/ in and ran `sh .husky/pre-commit`. It exited 0 with "all checks passed", and all 47 gates ran.

| Gate | Result |
|---|---|
| check-fee-baseline | 205, unchanged |
| check-em-dash-baseline | 225, unchanged (≤225 as expected) |
| check-blog-fees | 1771, unchanged from baseline (the baseline was lowered by batches 25+26) |
| check-blog-salaries | 1549 / 47, unchanged |
| typecheck:scripts | pass |

`next build` exited 0 on head (the type check ran in the build).

After the run, origin/main moved to 5ccbe37 (6651c74, 349434e, 5909d3d, 5ccbe37). Those commits touch only audits/*.md and lib/whatsapp/. `git merge-tree --write-tree 5ccbe37 7009e66` is clean, and none of the item's files overlap.

## 5. Scope and sources

- The diff 911d45c..7009e66 is one commit and touches 8 files:
  - the 5 hub pages (`[program]`, bba, bca, mba, mca), 3 lines each
  - components/SchemaBlock.tsx
  - new lib/seo/duration.ts
  - audits/FIX-LOG.md
- Nothing else is in the diff, nothing under CMS paths, and the commit adds no em dash.
- The bba page and SchemaBlock only swap their inline first-number parse (already in 911d45c) for the shared helper. The crawl confirms no behaviour change there.
- No new fact. Every value comes from the existing `pd.duration` strings, so no audits/verify row is needed.

## Non-blocking notes

1. A months-first duration would be read as years (section 2). Consider a unit-aware parse or a data gate.
2. Data string `'2 Years (4 Semesters) — extendable up to 4 years'` (Dr MGR MBA, lib/data.ts) contains an em dash. It predates this change and is not emitted in schema.
3. OP Jindal's P1Y is faithful to its data string. Whether the programme really runs 1 year is a data question for a verify row, not a parse question.

## Housekeeping

- Both servers were stopped and ports 3101 and 3102 are free.
- The junctions were removed with `cmd //c rmdir`, and the worktree registrations are pruned.
- The scratchpad still holds leftover untracked files from the three worktree folders, because `rm -rf` was not permitted. They have no junctions and do not touch the repo.
