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

/** Head floor for "{n}+ specialisations" on /universities/{id}/{programme}. */
const PROGRAMME_HEAD_FLOOR: ReadonlyMap<string, number> = new Map([
  ['desh-bhagat-university-online|MBA', 2],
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
