// lib/bca-guides.ts
//
// Sourced BCA guide sections for /universities/{id}/bca and its spec pages.
//
// Source files: data/bca-guides/<id>.json, written by the team from the
// official-source verify sheets (audits/verify/<id>-online-bca-2026-12.md and
// audits/verify/bca/<id>.json). Schema: the 2 Dec 2026 BCA guide brief.
// Every section is optional:
//   overview, structure, syllabus, learning, specialisations, eligibility,
//   examMode, fit, careers, faqs
//
// With no file for a university, getBcaGuide() returns null and the hub and
// spec pages render exactly as they did before this module existed (the
// callers add no extra JSX children, same pattern as lib/university-profiles.ts).
//
// Read at build time with fs. Server-only.
//
// Validation is lossy at runtime (a bad item is dropped and logged) and
// BLOCKING in scripts/check-bca-guides.mjs, which runs this same validator, so
// a dropped item is a data bug to fix before commit, never a silent feature.
//
// 3 Dec 2026: the validator and the page helpers moved to
// lib/programme-guide-core.ts so the MCA guides (lib/mca-guides.ts) reuse them.
// This module keeps every name it exported before, and BCA passes no optional
// hook to the core, so its output is unchanged (FIX-LOG 3 Dec, before/after
// dump of all data/bca-guides files).
import path from 'path'
import { getUniversityById } from './data'
import type { SpecValue } from './data'
import type { ResolvedProgramme } from './university-profiles'
import { examUnknownLine } from './exam-mode'
import {
  validateProgrammeGuide, guideTextProblem, guideHasContent, officialDomainsFor as coreOfficialDomainsFor,
  foldProfileForGuide, appendGuideFaqs, guideSpecFor, guideFaqsForSpec, guideBacksLiveSessions,
  validateProfileEligibility, readProfileEligibility, PROFILE_DIR,
} from './programme-guide-core'
import type { GuideFitBasis, RawProgrammeGuide, GuideSpec, ResolvedProgrammeGuide, GuideProblem, ProfileEligibility, GuideProgrammeConfig } from './programme-guide-core'
import fs from 'fs'

export { isSharedHost, registrableRoot, isAllowedSourceHost, normaliseSpecName, faqKey } from './programme-guide-core'

// ── Types (same names as before the extraction) ───────────────────────────────

export type BcaFitBasis = GuideFitBasis
export type RawBcaGuide = RawProgrammeGuide
export type BcaGuideSpec = GuideSpec
export type ResolvedBcaGuide = ResolvedProgrammeGuide
export type BcaProblem = GuideProblem
export type BcaProfileEligibility = ProfileEligibility

export interface BcaGuideContext {
  /** lib/data.ts u.programs includes 'BCA'. */
  offersBca: boolean
  /** lib/data.ts programDetails.BCA.specs */
  specs: SpecValue[]
  /** lib/data.ts programDetails.BCA.duration */
  duration: string | null
  /** lib/data.ts programDetails.BCA.eligibility */
  eligibility: string | null
  /** Official domains for this university: profile officialSite/onlinePortal/programmes.*.pageUrl and lib/data.ts officialUrl. */
  allowedDomains: string[]
  /**
   * Gate only: the verify sheet text, used to cross-check officialDomains.
   * undefined = do not check (runtime); null = the sheet file is missing.
   */
  verifySheetText?: string | null
}

/** BCA: no optional hook, so the core runs the 2 Dec 2026 BCA rules exactly. */
const BCA_CONFIG: GuideProgrammeConfig = { program: 'BCA' }

/**
 * Text rules for every rendered BCA guide string. claimTagged: the string renders
 * under the "As stated by the university" label (learning, careers.support), which
 * is its attribution, so the count-attribution rule (QA F2) does not apply to it;
 * every other rule does.
 */
export function bcaTextProblem(raw: string, maxSentences?: number, claimTagged = false): string | null {
  return guideTextProblem(raw, maxSentences, claimTagged)
}

/**
 * Validate a raw guide. Returns the renderable guide (invalid items dropped),
 * every blocking problem, and soft warnings (the gate prints warnings and
 * passes). expectedId is the file name.
 */
export function validateBcaGuide(raw: unknown, expectedId: string, ctx: BcaGuideContext): { guide: ResolvedBcaGuide | null; problems: BcaProblem[]; warnings: BcaProblem[]; notOnSite: string[] } {
  const { offersBca, ...rest } = ctx
  return validateProgrammeGuide(raw, expectedId, { offers: offersBca, ...rest }, BCA_CONFIG)
}

// ── Context from lib/data.ts and the profile file ─────────────────────────────

export const PROFILE_DIR_FOR_BCA = PROFILE_DIR

/** Official domains for a university, from its profile file and lib/data.ts officialUrl. */
export function officialDomainsFor(id: string, officialUrl?: string | null, profileDir = PROFILE_DIR_FOR_BCA): string[] {
  return coreOfficialDomainsFor(id, officialUrl, profileDir)
}

export function bcaGuideContext(id: string): BcaGuideContext {
  const u = getUniversityById(id)
  const pd = u?.programDetails?.BCA
  return {
    offersBca: !!u && u.programs.includes('BCA'),
    specs: pd?.specs ?? [],
    duration: pd?.duration ?? null,
    eligibility: pd?.eligibility ?? null,
    allowedDomains: officialDomainsFor(id, u?.officialUrl ?? null),
  }
}

// ── Loader ────────────────────────────────────────────────────────────────────

export const BCA_GUIDE_DIR = path.join(process.cwd(), 'data', 'bca-guides')
const cache = new Map<string, ResolvedBcaGuide | null>()

export function getBcaGuide(id: string): ResolvedBcaGuide | null {
  if (cache.has(id)) return cache.get(id)!
  if (!/^[a-z0-9-]+$/.test(id)) { cache.set(id, null); return null }
  const file = path.join(BCA_GUIDE_DIR, `${id}.json`)
  if (!fs.existsSync(file)) { cache.set(id, null); return null }
  let raw: unknown
  try {
    raw = JSON.parse(fs.readFileSync(file, 'utf-8'))
  } catch (err) {
    throw new Error(`bca-guides: ${id}.json is not valid JSON: ${err instanceof Error ? err.message : err}`)
  }
  const { guide, problems } = validateBcaGuide(raw, id, bcaGuideContext(id))
  if (problems.length) {
    console.warn(`[bca-guides] ${id}.json: ${problems.length} item(s) dropped or invalid: ${problems.map(p => `${p.path} (${p.reason})`).join('; ')}`)
  }
  const useful = guideHasContent(guide) ? guide : null
  cache.set(id, useful)
  return useful
}

// ── Helpers for the page templates ────────────────────────────────────────────

/**
 * The profile's programme block, minus the parts the BCA guide replaces, so
 * one fact never shows twice on a BCA hub. A guide `learning` section replaces
 * the profile's "curriculum notes" (both describe how the BCA is taught); a
 * guide `careers.support` list replaces the profile's career support list.
 * The guide wins because it is newer and programme-specific. Returns the same
 * object when nothing changes, and null when nothing is left.
 */
export function foldProfileForBcaGuide(prog: ResolvedProgramme | null, guide: ResolvedBcaGuide | null): ResolvedProgramme | null {
  return foldProfileForGuide(prog, guide)
}

/** Existing FAQ list plus the guide FAQs whose question it does not already ask. Same array back without a guide. */
export function appendBcaGuideFaqs<T extends { q: string; a: string }>(list: T[], extra: { q: string; a: string }[] | null | undefined): (T | { q: string; a: string })[] {
  return appendGuideFaqs(list, extra)
}

/** The guide's specialisation entry for one spec page, by slug, then by name. */
export function bcaGuideSpecFor(guide: ResolvedBcaGuide | null, pageSpecSlug: string, pageSpecName: string): BcaGuideSpec | null {
  return guideSpecFor(guide, pageSpecSlug, pageSpecName)
}

/** Guide FAQs that apply to every spec: drops any that names another guide specialisation. */
export function bcaGuideFaqsForSpec(guide: ResolvedBcaGuide | null, pageSpecName: string): { q: string; a: string }[] {
  return guideFaqsForSpec(guide, pageSpecName)
}

// ── BCA page rules (P0 cleanup, 2 Dec 2026) ───────────────────────────────────
//
// audits/bca-inventory-2026-12-02.md sections 2-4. BCA pages print only what a
// source backs: eligibility from the guide or the profile's sourced BCA value,
// an exam mode only from the guide (Rishi's sources-only rule, R1 in
// audits/bca-decisions-2026-12-02.md). Every other programme is untouched:
// callers branch on isBcaPage(program) before calling these.

export const isBcaPage = (program: string | null | undefined): boolean => program === 'BCA'

/**
 * Pure check of a profile's programmes.BCA.eligibility for the BCA pages. The
 * profile validator does not render eligibility (lib/university-profiles.ts),
 * so this is the only gate on it: a value, not a placeholder, passing the BCA
 * text rules (which include the profile reviewer-note rule), with a source on
 * an official domain for the university.
 */
export function validateBcaProfileEligibility(
  raw: { value?: unknown; source?: unknown } | null | undefined,
  allowedDomains: string[],
): { value: string; source: string } | { problem: string } | null {
  return validateProfileEligibility(raw, allowedDomains)
}

const profileEligCache = new Map<string, BcaProfileEligibility | null>()

/** The profile's sourced BCA eligibility, or null. Build time, server only. */
export function getBcaProfileEligibility(id: string): BcaProfileEligibility | null {
  if (profileEligCache.has(id)) return profileEligCache.get(id)!
  const out = readProfileEligibility(id, 'bca', () => bcaGuideContext(id).allowedDomains)
  profileEligCache.set(id, out)
  return out
}

/** No sourced eligibility: point the reader at the university, with no percentage. */
export const bcaEligibilityNeutralLine = (cleanName: string): string =>
  `${cleanName} sets the Class 12 (10+2) requirement for this BCA. Confirm the stream, subject and minimum-marks rule with the university before you apply.`

/** The BCA eligibility answer: the guide, then the profile, then the neutral line. */
export function bcaEligibilityAnswer(id: string, cleanName: string, guide: ResolvedBcaGuide | null): string {
  const t = guide?.eligibility?.text ?? getBcaProfileEligibility(id)?.text
  return t ? `Eligibility as ${cleanName} publishes it: ${t}${/[.)]$/.test(t) ? '' : '.'}` : bcaEligibilityNeutralLine(cleanName)
}

/** The BCA exam line: the guide's sourced exam mode, else the neutral line. Never u.examMode. */
export function bcaExamLine(u: { id: string }, guide: ResolvedBcaGuide | null): string {
  const v = guide?.examMode?.value
  return v ? `${v}${/[.)]$/.test(v) ? '' : '.'}` : examUnknownLine(u)
}

/**
 * BCA final QA N2 (2026-12-03): true when the guide's sourced learning section
 * says the BCA has live sessions. SectionClasses prints its "Live online
 * sessions with faculty" line on a BCA page only then. A guide with no learning
 * section, or one that says there are no live classes, does not back the line
 * (DBAOU's guide says the page mentions no live online classes).
 */
export function bcaGuideBacksLiveSessions(guide: ResolvedBcaGuide | null): boolean {
  return guideBacksLiveSessions(guide)
}
