/**
 * lib/syllabus.ts
 * Unified syllabus lookup — manifest-first, MASTER_SYLLABUS fallback.
 *
 * Primary source: lib/data/syllabus-manifest.json (built from xlsx, 61 unis, 369 specs)
 * Fallback:       MASTER_SYLLABUS in lib/content.ts (244 legacy entries)
 */

import syllabusManifest from './data/syllabus-manifest.json'
import { getMasterSyllabus, getUniversitySyllabus } from './content'

export interface SyllabusData {
  sem1?: string
  sem2?: string
  sem3?: string
  sem4?: string
  sem56?: string
  coreSpec?: string
  research?: string
  capstone?: string
}

// Convert manifest [{sem, subjects}] → SyllabusData with ' | ' joining
function semestersToData(semesters: Array<{ sem: number; subjects: string[] }>): SyllabusData {
  const result: SyllabusData = {}
  semesters.forEach(s => {
    if (s.sem >= 1 && s.sem <= 4) {
      const key = `sem${s.sem}` as keyof SyllabusData
      ;(result as Record<string, string>)[key] = s.subjects.join(' | ')
    } else if (s.sem === 5 || s.sem === 6) {
      result.sem56 = result.sem56
        ? result.sem56 + ' | ' + s.subjects.join(' | ')
        : s.subjects.join(' | ')
    }
  })
  return result
}

// Normalize a string to match manifest keys: lowercase, non-alnum → hyphen
function slugify(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

// Normalise slug for fuzzy matching:
//   'logistics-and-supply-chain-management' and 'logistics-supply-chain-management'
//   should match because '&' → '' in data.ts but 'and' stays in xlsx slugs.
function normalise(s: string): string {
  return s.replace(/-and-/g, '-').replace(/-or-/g, '-').replace(/-/g, '')
}

// Try to find a manifest key that's close enough to the incoming specSlug.
// Precedence:
//   1. Exact match
//   2. URL slug contains manifest key (e.g. 'human-resource-management' ⊇ 'human-resource')
//      → prefer shortest manifest key to avoid 'agri-operations-management' stealing 'operations-management'
//   3. Manifest key contains URL slug (less preferred)
//   4. Normalised equality after stripping '-and-'/'-or-' (handles '&' vs 'and')
//   5. null
function findSpecKey(progData: Record<string, any>, specSlug: string): string | null {
  if (specSlug in progData) return specSlug
  const keys = Object.keys(progData).filter(k => k !== '_core')

  // Pass 2: URL slug contains manifest key — prefer shortest (most specific) key
  const subsetCandidates = keys.filter(k => specSlug.includes(k))
  if (subsetCandidates.length) {
    return subsetCandidates.reduce((a, b) => (b.length > a.length ? b : a))
  }

  // Pass 3: manifest key contains URL slug
  const supersetMatch = keys.find(k => k.includes(specSlug))
  if (supersetMatch) return supersetMatch

  // Pass 4: normalised equality (strips 'and'/'or' — handles '&' vs 'and' in slugs)
  const normSlug = normalise(specSlug)
  return keys.find(k => normalise(k) === normSlug) || null
}

/**
 * getSyllabus(uniId, program, spec?)
 *
 * @param uniId   - university slug, e.g. 'amity-university-online'
 * @param program - 'MBA' | 'MCA' | 'BBA' | 'BCA' | …  (or lowercase — handled internally)
 * @param spec    - specialisation display name OR slug (optional)
 * @returns SyllabusData or null if no data available
 */
export function getSyllabus(
  uniId: string,
  program: string,
  spec?: string,
  opts?: { legacy?: boolean }
): SyllabusData | null {
  const manifest = syllabusManifest as Record<string, Record<string, any>>
  const uniData  = manifest[uniId]
  const progKey  = program.toLowerCase()
  const progData = uniData?.[progKey]

  if (progData) {
    if (spec) {
      // Try slug of the incoming spec (could be display name or already a slug)
      const specSlug = slugify(spec)
      const matchedKey = findSpecKey(progData, specSlug)
      if (matchedKey) {
        const specData = progData[matchedKey]
        if (specData?.semesters?.length) {
          return semestersToData(specData.semesters)
        }
      }
      // Spec not found in manifest — fall back to _core for this spec page
    }

    // No spec, or spec not found → use _core
    if (progData._core?.semesters?.length) {
      return semestersToData(progData._core.semesters)
    }

    // _core missing — use first spec's sem1/sem2 as approximate core for program page
    if (!spec) {
      const firstKey = Object.keys(progData).find(k => k !== '_core')
      if (firstKey) {
        const sems = progData[firstKey].semesters?.filter((s: any) => s.sem <= 2) || []
        if (sems.length) return semestersToData(sems)
      }
    }
  }

  // ── Fallback to legacy MASTER_SYLLABUS (content.ts) ─────────────────────────
  // Keys are like 'amity-university-online||MBA'
  const programUpper = program.toUpperCase()
  // MCA fact fixes 2026-12-03 (M11): callers pass { legacy: false } to skip the
  // unsourced MASTER_SYLLABUS row (UniSpecBody does this for MCA where a
  // sourced guide syllabus exists or the sheet shows the row wrong).
  const master = opts?.legacy === false ? null : getMasterSyllabus(uniId, programUpper)
  // BCA (P0, 2 Dec 2026): the legacy BCA rows store sem5/sem6 (this path only
  // copied sem56, so semesters 5 and 6 vanished), split "&amp;" into fake
  // subjects ("Object Oriented Concepts &amp | Programming - I"), and carry
  // placeholders ("Not Mentioned (Standard BCA core subjects)"). BCA only.
  if (master && programUpper === 'BCA') {
    const out = bcaLegacySyllabus(master as unknown as Record<string, unknown>)
    if (out) return out
    return null
  } else if (master) {
    const { sem1, sem2, sem3, sem4, sem56, research, capstone } = master as any
    const base: SyllabusData = {}
    if (sem1)     base.sem1     = sem1
    if (sem2)     base.sem2     = sem2
    if (sem3)     base.sem3     = sem3
    if (sem4)     base.sem4     = sem4
    if (sem56)    base.sem56    = sem56
    if (research) base.research = research
    if (capstone) base.capstone = capstone

    if (spec && master.specSyllabus) {
      const specSlug    = slugify(spec)
      const specVariant = master.specSyllabus[spec] || master.specSyllabus[specSlug]
      if (specVariant) return { ...base, ...specVariant }
    }
    if (Object.values(base).some(Boolean)) return base
  }

  // B.Com / B.A / M.A etc. from UNIVERSITY_SYLLABUS
  const uni = getUniversitySyllabus(uniId, programUpper)
  if (uni) {
    const { sem1, sem2, sem3, sem4, sem56, research, capstone } = uni as any
    const base: SyllabusData = {}
    if (sem1)     base.sem1     = sem1
    if (sem2)     base.sem2     = sem2
    if (sem3)     base.sem3     = sem3
    if (sem4)     base.sem4     = sem4
    if (sem56)    base.sem56    = sem56
    if (research) base.research = research
    if (capstone) base.capstone = capstone
    if (Object.values(base).some(Boolean)) return base
  }

  return null
}

// BCA legacy rows (MASTER_SYLLABUS): keep semesters 5 and 6, rejoin "&amp |"
// splits and drop "standard ... subjects" filler. A row with a placeholder cell
// ("Not Mentioned ...") is withheld whole, as getManifestCoreSyllabus withholds
// a truncated one: a syllabus with missing semesters reads as complete. Returns
// null then, so the page shows the request card.
const BCA_PLACEHOLDER_CELL_RE = /not mentioned/i
const BCA_FILLER_SUBJECT_RE = /standard .* subjects/i
function bcaLegacyCell(v: unknown): string | undefined {
  if (typeof v !== 'string' || !v.trim() || BCA_PLACEHOLDER_CELL_RE.test(v)) return undefined
  const subjects = v
    .replace(/\s*&amp;?\s*\|\s*/g, ' & ')
    .replace(/&amp;/g, '&')
    .split('|')
    .map(x => x.trim().replace(/\.$/, ''))
    .filter(x => x && !BCA_FILLER_SUBJECT_RE.test(x))
  return subjects.length ? subjects.join(' | ') : undefined
}
function bcaLegacySyllabus(m: Record<string, unknown>): SyllabusData | null {
  if (Object.values(m).some(v => typeof v === 'string' && BCA_PLACEHOLDER_CELL_RE.test(v))) return null
  const out: SyllabusData = {}
  for (const k of ['sem1', 'sem2', 'sem3', 'sem4', 'research', 'capstone'] as const) {
    const c = bcaLegacyCell(m[k])
    if (c) out[k] = c
  }
  const late = [bcaLegacyCell(m.sem56), bcaLegacyCell(m.sem5), bcaLegacyCell(m.sem6)].filter((x): x is string => !!x)
  if (late.length) out.sem56 = late.join(' | ')
  return Object.values(out).some(Boolean) ? out : null
}

/** Convenience check — true if getSyllabus would return non-null data */
export function hasSyllabusData(uniId: string, program: string, spec?: string): boolean {
  return getSyllabus(uniId, program, spec) !== null
}

/**
 * A subject string that looks cut off by the importer: it ends on a joining
 * word or punctuation ("Management Information and", "Business Ethics,"), or
 * still carries UTF-8 mojibake ("â€"). Detection only; text is never repaired.
 */
export function looksTruncatedSubject(s: string): boolean {
  const t = s.trim()
  if (!t) return true
  if (/â€|Ã|Â/.test(t)) return true
  return /(\s(of|and|or|in|for|the|&)|[,/\-–(])$/i.test(t)
}

/**
 * getManifestCoreSyllabus(uniId, program)
 *
 * Hub syllabus for /universities/{id}/{program}: ONLY the `_core` entry of
 * lib/data/syllabus-manifest.json for this university and programme. No
 * first-spec, MASTER_SYLLABUS or UNIVERSITY_SYLLABUS fallback: those carry
 * importer-truncated cells (BITS rendered "Management Principles & Practices,
 * Organizational"), and PAGE-STANDARDS M7 says "or no syllabus". Returns null
 * when there is no `_core`, or when any `_core` subject looks truncated
 * (the whole syllabus is withheld, not patched). A9 QA F1, 2026-11-18.
 */
export function getManifestCoreSyllabus(uniId: string, program: string): SyllabusData | null {
  const manifest = syllabusManifest as Record<string, Record<string, any>>
  const core = manifest[uniId]?.[program.toLowerCase()]?._core
  const semesters: Array<{ sem: number; subjects: string[] }> | undefined = core?.semesters
  if (!semesters?.length) return null
  if (semesters.some(s => !s.subjects?.length || s.subjects.some(looksTruncatedSubject))) return null
  const data = semestersToData(semesters)
  return Object.values(data).some(Boolean) ? data : null
}
