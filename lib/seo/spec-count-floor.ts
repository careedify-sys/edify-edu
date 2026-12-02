// lib/seo/spec-count-floor.ts
//
// MBA C02 QA F1 (2026-12-02). Removing a specialisation the university does not
// offer can lower a printed count below the university's own official count,
// because the specs it does offer are not in our data yet and the content
// freeze (to 9 Jan 2027) bars adding them. Desh Bhagat University lists 7 online
// MBA specialisations on its programme page (audits/verify/desh-bhagat-university-
// online-mba-2026-11-28.md); after General Management went, our data holds 1.
//
// Heads: the hub and profile metas keep the count they carried before the fix
// (a floor, the same idea as SPEC_TITLE_COUNT_FLOOR). Both stay true because the
// university offers more. Body copy: a count below the official count is not
// printed at all; the list of specs we hold still is.
//
// Remove an entry once Q-C02-7 adds the official specialisations.
//
// C02 QA R1 (2026-12-02): DBU is also in META_MBA_SPEC_COUNT (lib/seo/meta-freeze.ts,
// C01's mechanism), which the metas and the hub QuickAnswers read. This file was
// kept rather than retired because C01's helpers drop the count from the Program
// and Course JSON-LD (main prints "2+") and print "Partial list" labels where C02
// prints none, so moving every call site would change DBU output beyond R1.
// Call sites check this file first, then isPartialMbaSpecList. Remove the DBU
// entries here and in META_MBA_SPEC_COUNT together.

/** Head floor for "{n}+ specialisations" on /universities/{id}/{programme}. */
const PROGRAMME_HEAD_FLOOR: ReadonlyMap<string, number> = new Map([
  ['desh-bhagat-university-online|MBA', 2],
  // Hub facts 2026-12-02 (audits/verify/hub-contradictions-2026-12-02.md, cases
  // 1, 6 and 8). Our spec lists are shorter than, or differ from, the official
  // ones, and the content freeze bars adding specs (each adds a spec route).
  ['central-university-tamil-nadu-online|MBA', 4],
  ['shiv-nadar-university-online|MBA', 4],
  ['gla-university-online|MBA', 8],
])

// Hub facts 2026-12-02: where the verify sheet names the official list, the body
// prints that list and its count instead of hiding the count (the DBU wording,
// "lists more", is for a list we cannot name). Names as the university prints
// them, read 2026-12-02:
//   CUTN   https://www.cutnonline.in/online-mba (Semester 3 Discipline Specific Electives)
//   SNU    https://ace.snu.edu.in/mba-online-admission/ ("4 SPECIALIZATIONS")
//   GLA    https://glaonline.com/program/online-mba (SPECIALIZATIONS block and FAQ)
// lib/data.ts keeps its specs (CUTN 'General', SNU 3, GLA 7) because those arrays
// drive spec routes; replace them after 9 Jan 2027 and delete these entries.
const OFFICIAL_SPEC_NAMES: ReadonlyMap<string, readonly string[]> = new Map([
  ['central-university-tamil-nadu-online|MBA', ['Marketing', 'Finance', 'Operations Management', 'Human Resource Management']],
  ['shiv-nadar-university-online|MBA', ['Data Science and Analytics', 'Digital Finance', 'Human Resources', 'Marketing']],
  ['gla-university-online|MBA', ['Banking and Financial Services', 'Business Analytics', 'Operations Management', 'Supply Chain Management', 'Finance Management', 'Human Resource Management', 'Information Technology Management', 'Marketing Management']],
])

/** Head floor for the profile meta's total "{n}+ specialisations". */
const PROFILE_HEAD_FLOOR: ReadonlyMap<string, number> = new Map([
  ['desh-bhagat-university-online', 6],
])

export function headProgrammeSpecCount(uniId: string, program: string, live: number): number {
  return Math.max(live, PROGRAMME_HEAD_FLOOR.get(`${uniId}|${program}`) ?? 0)
}

export function headProfileSpecCount(uniId: string, live: number): number {
  return Math.max(live, PROFILE_HEAD_FLOOR.get(uniId) ?? 0)
}

/** True when our spec list for this programme is shorter than the university's own list. */
export function specCountBelowOfficial(uniId: string, program: string): boolean {
  return PROGRAMME_HEAD_FLOOR.has(`${uniId}|${program}`)
}

/** The university's own specialisation list, when a verify sheet names it; else undefined. */
export function officialSpecNames(uniId: string, program: string): readonly string[] | undefined {
  return OFFICIAL_SPEC_NAMES.get(`${uniId}|${program}`)
}
