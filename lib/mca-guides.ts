// lib/mca-guides.ts
//
// Sourced MCA guide sections for /universities/{id}/mca and its generic spec
// pages (3 Dec 2026). Same model as lib/bca-guides.ts and the same validator
// (lib/programme-guide-core.ts), with MCA settings:
//   - aicte-india.org is an allowed source domain (MCA validity explainers only);
//   - an MBA-style eligibility line ("graduation with 50% in any discipline",
//     no maths or computing subject) is refused unless the file says the
//     university prints exactly that (eligibility.anyDisciplineAsPrinted: true);
//   - soft warnings when the guide eligibility and lib/data.ts
//     programDetails.MCA.eligibility disagree on maths (core rule) or on the
//     minimum percentage, and when the syllabus lists more semesters than
//     programDetails.MCA.duration implies;
//   - careers roles that are management or MBA roles are refused.
//
// Source files: data/mca-guides/<id>.json, written from the official-source
// verify sheets (audits/verify/<id>-online-mca-2026-12.md and
// audits/verify/mca/<id>.json). Every section is optional:
//   overview, structure, syllabus, learning, specialisations, eligibility,
//   examMode, fit, careers, faqs
//
// With no file for a university, getMcaGuide() returns null and the MCA hub
// and spec pages render exactly as they did before (callers add no children).
// Lossy at runtime (a bad item is dropped and logged), BLOCKING in
// scripts/check-mca-guides.mjs. Server-only (fs).
import fs from 'fs'
import path from 'path'
import { getUniversityById } from './data'
import { examUnknownLine } from './exam-mode'
import type { ResolvedProgramme } from './university-profiles'
import {
  validateProgrammeGuide, guideHasContent, guideTextProblem, officialDomainsFor, yearsIn, semestersIn,
  foldProfileForGuide, appendGuideFaqs, guideSpecFor, guideFaqsForSpec, guideBacksLiveSessions,
  validateProfileEligibility, readProfileEligibility, domainsOf,
} from './programme-guide-core'
import type { GuideSpec, ResolvedProgrammeGuide, GuideProblem, ProfileEligibility, GuideProgrammeConfig, ProgrammeGuideContext } from './programme-guide-core'

export type McaGuideSpec = GuideSpec
export type ResolvedMcaGuide = ResolvedProgrammeGuide
export type McaProblem = GuideProblem
export type McaProfileEligibility = ProfileEligibility
export type McaGuideContext = ProgrammeGuideContext

/** MCA only: AICTE explains MCA validity (Rishi, brief of 3 Dec 2026). */
export const MCA_REGULATOR_DOMAINS = ['aicte-india.org']

// A graduation rule (bachelor's, graduate, degree) with no maths, statistics,
// computing or IT subject and no bridge course: the MBA rule. Most MCA
// admissions name a maths requirement, so this line is usually the MBA rule
// copied onto an MCA page.
const GRADUATION_RE = /\b(?:graduat\w*|bachelor'?s?|degree|UG)\b/i
const MCA_SUBJECT_RE = /\bmath|\bstatistic|\bcomputer|\bcomputing|\bBCA\b|\bB\.?\s?Sc\b|\binformation technology|\bB\.?\s?Tech\b|\bB\.\s?E\b|\bengineering\b|\bbridge\b|\bprogramming\b/i
// Case-sensitive: "IT" the subject, not the pronoun "it".
const IT_RE = /\bIT\b/
export function isMbaStyleEligibility(text: string): boolean {
  return GRADUATION_RE.test(text) && !MCA_SUBJECT_RE.test(text) && !IT_RE.test(text)
}

// A writer's note in brackets ("(summary tile)", "(no further detail in page
// text)", "(as printed)"). Eight profile MCA eligibility values carried one on
// 3 Dec 2026 and the shared reviewer-note rule let them through; on an MCA page
// they would print as if the university wrote them.
const REVIEWER_PAREN_RE = /\([^)]*\b(?:page|printed|tile|summary|detail|excerpt|scraped|portal|verbatim|truncated|cut off|FAQ|wide|says|stated|guidelines)\b[^)]*\)/i
export function hasReviewerNote(text: string): boolean {
  return REVIEWER_PAREN_RE.test(text)
}

// Management and MBA roles. An MCA careers list names computing roles.
const MANAGEMENT_ROLE_RE = /\b(?:marketing|sales|HR|human resources?|finance|financial analyst|accountant|accounts|brand|business development|relationship manager|management trainee|operations manager|banking|retail|hospitality|supply chain|logistics|general manager|branch manager|investment)\b/i

/** Minimum percentages in an eligibility line ("50%", "45 per cent"). */
function percentagesIn(t: string): number[] {
  return Array.from(t.matchAll(/(\d{2}(?:\.\d+)?)\s*(?:%|per\s?cent|percent)/gi)).map(m => Number(m[1]))
}

/** Semesters implied by a lib/data.ts duration: "4 semesters", else 2 per year ("2 Yrs" -> 4). */
export function semestersImplied(duration: string | null): number | null {
  if (!duration) return null
  const s = semestersIn(duration)
  if (s != null) return s
  const y = yearsIn(duration)
  return y != null ? Math.round(y * 2) : null
}

const MCA_CONFIG: GuideProgrammeConfig = {
  program: 'MCA',
  extraRegulatorDomains: MCA_REGULATOR_DOMAINS,
  eligibilityProblem: (text, raw) =>
    hasReviewerNote(text)
      ? 'contains a writer\'s note in brackets ("summary tile", "as printed", "page text"); print only the rule itself'
      : isMbaStyleEligibility(text) && raw?.anyDisciplineAsPrinted !== true
      ? 'MBA-style eligibility (graduation with no maths, statistics, computing or IT subject); MCA admissions usually name one. Keep it only if the university prints exactly that, and then set "anyDisciplineAsPrinted": true'
      : null,
  eligibilityWarnings: (text, lib) => {
    if (!lib) return []
    const g = percentagesIn(text), l = percentagesIn(lib)
    if (!g.length && !l.length) return []
    const gMax = g.length ? Math.max(...g) : null, lMax = l.length ? Math.max(...l) : null
    return gMax === lMax ? [] : [`minimum percentage differs from lib/data.ts eligibility "${lib}" (guide ${gMax ?? 'none'}, lib/data.ts ${lMax ?? 'none'})`]
  },
  impliedSemesters: semestersImplied,
  roleProblem: role => (MANAGEMENT_ROLE_RE.test(role) ? 'a management or MBA role, not an MCA role' : null),
  syllabusWarnings: (semesters, duration) => {
    const implied = semestersImplied(duration)
    const max = Math.max(...semesters)
    return implied != null && max > implied ? [`lists semester ${max}, more than the ${implied} semesters lib/data.ts duration "${duration}" implies`] : []
  },
}

/**
 * Validate a raw MCA guide. Returns the renderable guide (invalid items
 * dropped), every blocking problem, and soft warnings. expectedId is the file name.
 */
export function validateMcaGuide(raw: unknown, expectedId: string, ctx: McaGuideContext): { guide: ResolvedMcaGuide | null; problems: McaProblem[]; warnings: McaProblem[]; notOnSite: string[] } {
  const out = validateProgrammeGuide(raw, expectedId, ctx, MCA_CONFIG)
  applyRolesFromUniversity(raw, ctx, out)
  return out
}

/**
 * MCA final pre-merge QA F5 (3 Dec 2026). careers.rolesFromUniversity: true says
 * the roles are the university's own list (Galgotias, GLS, Guru Kashi, Silver
 * Oak, each checked against its official MCA page). The section then names its
 * source, and the page says the university lists the roles instead of "general
 * MCA roles". Anything but true is refused, and so is the flag with no roles or
 * no careers.sources URL on an official domain.
 */
function applyRolesFromUniversity(raw: unknown, ctx: McaGuideContext, out: { guide: ResolvedMcaGuide | null; problems: McaProblem[] }): void {
  const c = (raw as { sections?: { careers?: { rolesFromUniversity?: unknown; sources?: unknown } | null } } | null)?.sections?.careers
  if (!c || c.rolesFromUniversity === undefined) return
  const path = 'sections.careers.rolesFromUniversity'
  if (c.rolesFromUniversity !== true) { out.problems.push({ path, reason: 'must be true when present' }); return }
  const srcs = Array.isArray(c.sources) ? c.sources.filter((x): x is string => typeof x === 'string' && x.trim() !== '').map(x => x.trim()) : []
  const domains = domainsOf(srcs)
  const official = domains.filter(d => ctx.allowedDomains.some(a => d === a || d.endsWith(`.${a}`)))
  if (!official.length) { out.problems.push({ path, reason: 'needs a careers.sources URL on an official university domain' }); return }
  const careers = out.guide?.careers
  if (!careers || !careers.roles.length) { out.problems.push({ path, reason: 'set, but the guide prints no careers roles' }); return }
  careers.rolesFromUniversity = true
  careers.domains = Array.from(new Set([...careers.domains, ...official]))
}

export function mcaGuideContext(id: string): McaGuideContext {
  const u = getUniversityById(id)
  const pd = u?.programDetails?.MCA
  return {
    offers: !!u && u.programs.includes('MCA'),
    specs: pd?.specs ?? [],
    duration: pd?.duration ?? null,
    eligibility: pd?.eligibility ?? null,
    allowedDomains: officialDomainsFor(id, u?.officialUrl ?? null),
  }
}

// ── Loader ────────────────────────────────────────────────────────────────────

export const MCA_GUIDE_DIR = path.join(process.cwd(), 'data', 'mca-guides')
const cache = new Map<string, ResolvedMcaGuide | null>()

export function getMcaGuide(id: string): ResolvedMcaGuide | null {
  if (cache.has(id)) return cache.get(id)!
  if (!/^[a-z0-9-]+$/.test(id)) { cache.set(id, null); return null }
  const file = path.join(MCA_GUIDE_DIR, `${id}.json`)
  if (!fs.existsSync(file)) { cache.set(id, null); return null }
  let raw: unknown
  try {
    raw = JSON.parse(fs.readFileSync(file, 'utf-8'))
  } catch (err) {
    throw new Error(`mca-guides: ${id}.json is not valid JSON: ${err instanceof Error ? err.message : err}`)
  }
  const { guide, problems } = validateMcaGuide(raw, id, mcaGuideContext(id))
  if (problems.length) {
    console.warn(`[mca-guides] ${id}.json: ${problems.length} item(s) dropped or invalid: ${problems.map(p => `${p.path} (${p.reason})`).join('; ')}`)
  }
  const useful = guideHasContent(guide) ? guide : null
  cache.set(id, useful)
  return useful
}

// ── Helpers for the page templates ────────────────────────────────────────────

export function foldProfileForMcaGuide(prog: ResolvedProgramme | null, guide: ResolvedMcaGuide | null): ResolvedProgramme | null {
  return foldProfileForGuide(prog, guide)
}
export function appendMcaGuideFaqs<T extends { q: string; a: string }>(list: T[], extra: { q: string; a: string }[] | null | undefined): (T | { q: string; a: string })[] {
  return appendGuideFaqs(list, extra)
}
export function mcaGuideSpecFor(guide: ResolvedMcaGuide | null, pageSpecSlug: string, pageSpecName: string): McaGuideSpec | null {
  return guideSpecFor(guide, pageSpecSlug, pageSpecName)
}
export function mcaGuideFaqsForSpec(guide: ResolvedMcaGuide | null, pageSpecName: string): { q: string; a: string }[] {
  return guideFaqsForSpec(guide, pageSpecName)
}

// ── MCA page rules (P0 cleanup, 3 Dec 2026) ───────────────────────────────────
//
// Mirrors the BCA P0 cleanup (840bb450). MCA pages print only what a source
// backs: eligibility from the guide or the profile's sourced MCA value, else a
// neutral line; an exam mode only from the guide, else examUnknownLine. Every
// other programme is untouched: callers branch on program === 'MCA'.

export const isMcaPage = (program: string | null | undefined): boolean => program === 'MCA'

/** Pure check of a profile's programmes.MCA.eligibility (same rules as BCA, plus aicte-india.org). */
export function validateMcaProfileEligibility(
  raw: { value?: unknown; source?: unknown } | null | undefined,
  allowedDomains: string[],
): { value: string; source: string } | { problem: string } | null {
  const r = validateProfileEligibility(raw, allowedDomains, MCA_REGULATOR_DOMAINS)
  if (r && 'value' in r && hasReviewerNote(r.value)) return { problem: `contains a writer's note in brackets: "${r.value}"` }
  return r
}

const profileEligCache = new Map<string, McaProfileEligibility | null>()

/** The profile's sourced MCA eligibility, or null. Build time, server only. */
export function getMcaProfileEligibility(id: string): McaProfileEligibility | null {
  if (profileEligCache.has(id)) return profileEligCache.get(id)!
  const read = readProfileEligibility(id, 'mca', () => mcaGuideContext(id).allowedDomains, MCA_REGULATOR_DOMAINS)
  // Same refusal as validateMcaProfileEligibility: a bracketed writer's note never prints.
  const out = read && !hasReviewerNote(read.text) ? read : null
  profileEligCache.set(id, out)
  return out
}

/** No sourced eligibility: point the reader at the university, with no percentage. */
export const mcaEligibilityNeutralLine = (cleanName: string): string =>
  `${cleanName} asks for a bachelor's degree for this MCA. Confirm the subject, maths and minimum-marks rules with the university before you apply.`

/** The MCA eligibility answer: the guide, then the profile, then the neutral line. */
export function mcaEligibilityAnswer(id: string, cleanName: string, guide: ResolvedMcaGuide | null): string {
  const t = guide?.eligibility?.text ?? getMcaProfileEligibility(id)?.text
  return t ? `Eligibility as ${cleanName} publishes it: ${t}${/[.)]$/.test(t) ? '' : '.'}` : mcaEligibilityNeutralLine(cleanName)
}

// A profile exam mode prints only as one short sentence about the mode itself:
// no bracketed writer's note, no placeholder ("NOT FOUND", "not stated"), at
// most 120 characters, the guide text rules, an official source.
const examCache = new Map<string, McaProfileEligibility | null>()

/** The profile's sourced programmes.MCA.examMode, or null. Build time, server only. */
export function getMcaProfileExamMode(id: string): McaProfileEligibility | null {
  if (examCache.has(id)) return examCache.get(id)!
  const read = readProfileEligibility(id, 'mca', () => mcaGuideContext(id).allowedDomains, MCA_REGULATOR_DOMAINS, 'examMode')
  const out = read && !hasReviewerNote(read.text) && read.text.length <= 120 && !/\bnot\s+(?:stated|said|named|given)\b/i.test(read.text) && !guideTextProblem(read.text, 1) ? read : null
  examCache.set(id, out)
  return out
}

/** The MCA exam mode value: the guide's, else the profile's sourced one, else null. */
export function mcaExamValue(id: string, guide: ResolvedMcaGuide | null): string | null {
  return guide?.examMode?.value ?? getMcaProfileExamMode(id)?.text ?? null
}

/** The MCA exam line: the guide's sourced exam mode, else the profile's, else the neutral line. Never u.examMode. */
export function mcaExamLine(u: { id: string }, guide: ResolvedMcaGuide | null): string {
  const v = mcaExamValue(u.id, guide)
  return v ? `${v}${/[.)]$/.test(v) ? '' : '.'}` : examUnknownLine(u)
}

/** True when the guide's sourced learning section says the MCA has live sessions. */
export function mcaGuideBacksLiveSessions(guide: ResolvedMcaGuide | null): boolean {
  return guideBacksLiveSessions(guide)
}
