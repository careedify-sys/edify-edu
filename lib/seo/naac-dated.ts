// lib/seo/naac-dated.ts
//
// Hub facts 2026-12-02 (audits/verify/hub-contradictions-2026-12-02.md, case 3b
// and "Lapsed NAAC grades"). For these four universities the validTill in
// data/naac-verified.json has passed. That date is the declaration date plus 7
// years, computed by our own script; NAAC publishes no end date. NAAC's
// accreditation-status page, read 2026-12-02, still offers only the list "as on
// 14-08-2025", and all four are on it. So no surface may say the grade is held
// now, and none may print our computed end date as NAAC's. Each surface states
// the cycle and the declaration date and sends the reader to naac.gov.in.
//
// Rows: NAAC list as on 14-08-2025 (row numbers from audits/naac-audit-2026-11-19.md).
// An entry applies only while lib/data.ts carries the same grade, so a later
// grade change falls back to the plain grade instead of a stale sentence.

type Dated = { grade: string; cycle: number; declared: string }

const NAAC_DATED: Record<string, Dated> = {
  'chandigarh-university-online': { grade: 'A+', cycle: 1, declared: '09-09-2019' }, // r303
  'dayalbagh-educational-institute-online': { grade: 'A+', cycle: 3, declared: '09-08-2019' }, // r439
  'shiv-nadar-university-online': { grade: 'A', cycle: 1, declared: '26-11-2019' }, // r444
  'devi-ahilya-vishwavidyalaya-online': { grade: 'A+', cycle: 4, declared: '26-11-2019' }, // r254
}

function dated(id: string, naac?: string | null): Dated | undefined {
  const d = NAAC_DATED[id]
  return d && naac === d.grade ? d : undefined
}

/** "A+ (cycle 1, declared 09-09-2019); still on NAAC's 14-08-2025 list; check naac.gov.in", or null. */
export function naacDatedGrade(id: string, naac?: string | null): string | null {
  const d = dated(id, naac)
  return d ? `${d.grade} (cycle ${d.cycle}, declared ${d.declared}); still on NAAC's 14-08-2025 list; check naac.gov.in` : null
}

/** Short form for metas, where the full sentence does not fit: "A+ (2019 cycle)", or null. */
export function naacDatedShort(id: string, naac?: string | null): string | null {
  const d = dated(id, naac)
  return d ? `${d.grade} (${d.declared.slice(-4)} cycle)` : null
}

/** Sub-line under a NAAC grade tile: "Cycle 1, declared 09-09-2019; check naac.gov.in", or null. */
export function naacDatedNote(id: string, naac?: string | null): string | null {
  const d = dated(id, naac)
  return d ? `Cycle ${d.cycle}, declared ${d.declared}; check naac.gov.in` : null
}

/** ", NAAC A+ (2019 cycle)" for a description, else the plain ", NAAC A+" (or "" with no grade). Titles keep naacSegment. */
export function naacSegmentForDescription(id: string, naac?: string | null): string {
  if (!naac) return ''
  return `, NAAC ${naacDatedShort(id, naac) ?? naac}`
}

/** " NAAC A+ (cycle 1, ...; check naac.gov.in)." for JSON-LD prose, else " NAAC A+ accredited." (or ""). */
export function naacAccreditedFor(id: string, naac?: string | null): string {
  if (!naac) return ''
  const g = naacDatedGrade(id, naac)
  return g ? ` NAAC ${g}.` : ` NAAC ${naac} accredited.`
}
