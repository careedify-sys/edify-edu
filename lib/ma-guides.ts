// lib/ma-guides.ts
//
// Sourced MA guide sections for /universities/{id}/ma and its subject pages
// (/universities/{id}/ma/{spec}). Modelled on lib/bca-guides.ts, and it reuses
// that module's text, domain and FAQ helpers rather than copying them, so a
// rule tightened for BCA tightens here too.
//
// Source files: data/ma-guides/<id>.json, written by the team from the
// official-source verify sheets (audits/verify/<id>-online-ma-2026-12.md or
// audits/verify/ma/<id>.json). Every section is optional:
//   overview, structure, syllabus, learning, subjects, eligibility,
//   examMode, fit, careers, faqs
//
// What differs from BCA, and why:
//   - An MA is offered BY SUBJECT (English, Economics, Sociology ...) and the
//     UGC-DEB register (deb.ugc.ac.in/Home/HEI_Prog_List) lists MA rows by
//     subject, with a mode column. So `specialisations` is replaced by
//     `subjects`, and every subject carries its own register reading
//     (deb: { online, row, source }). A university can hold an online MA in
//     English and only an ODL MA in History; one programme-level flag cannot
//     say that.
//   - A subject the register shows no online row for still renders (the
//     university lists it), but only as its name plus one fixed line, never
//     linked, never with a description or syllabus. Its spec page is kept out
//     of the index by lib/seo/ma-deb-subjects.ts.
//   - Each subject may carry its own semester syllabus. A university that
//     publishes one common MA syllabus uses the top-level `syllabus`; a file
//     may not give both for the same subject (two syllabi would disagree).
//   - MA eligibility is a graduation rule, so the neutral line and the
//     eligibility warning talk about graduation, never Class 12.
//
// With no file for a university, getMaGuide() returns null and the hub and
// subject pages render exactly as they did before this module existed.
//
// Read at build time with fs. Server-only. Validation is lossy at runtime (a
// bad item is dropped and logged) and BLOCKING in scripts/check-ma-guides.mjs,
// which runs this same validator.
import fs from 'fs'
import path from 'path'
import { getUniversityById, specName, specSlug as libSpecSlug } from './data'
import type { SpecValue } from './data'
import { sourceDomain } from './university-profiles'
import type { ResolvedProgramme } from './university-profiles'
import { examUnknownLine } from './exam-mode'
import {
  bcaTextProblem, isAllowedSourceHost, isSharedHost, officialDomainsFor, normaliseSpecName, faqKey,
  appendBcaGuideFaqs, validateBcaProfileEligibility,
} from './bca-guides'

// ── Raw schema (what the writers produce) ─────────────────────────────────────

export type MaFitBasis = 'eligibility' | 'structure' | 'learning' | 'subjects' | 'examMode' | 'syllabus'
type RawSemester = { semester?: number | null; subjects?: string[] | null; source?: string | null }
export interface RawMaSubject {
  name?: string | null
  specSlug?: string | null
  notOnSite?: boolean | null
  text?: string | null
  source?: string | null
  deb?: { online?: boolean | null; row?: string | null; source?: string | null } | null
  syllabus?: RawSemester[] | null
}
export interface RawMaGuide {
  id: string
  checkedOn: string
  /** audits/verify/<id>-online-ma-2026-12.md or audits/verify/ma/<id>.json */
  verifySheet: string
  /** Extra official domains (a second portal). The gate requires each one to appear in the verify sheet. */
  officialDomains?: string[] | null
  /** Development fixture marker. The gate refuses a fixture under data/ma-guides/. */
  fixture?: boolean
  sections: {
    overview?: { text?: string | null; sources?: string[] | null } | null
    structure?: { text?: string | null; items?: { label?: string | null; value?: string | null; source?: string | null }[] | null; sources?: string[] | null } | null
    /** One common MA syllabus for every subject. Use subjects[].syllabus instead when it differs by subject. */
    syllabus?: RawSemester[] | null
    learning?: { text?: string | null; items?: { text?: string | null; source?: string | null }[] | null; sources?: string[] | null } | null
    subjects?: RawMaSubject[] | null
    eligibility?: { text?: string | null; source?: string | null } | null
    examMode?: { value?: string | null; source?: string | null } | null
    fit?: { suits?: { text?: string | null; basis?: string | null }[] | null; skip?: { text?: string | null; basis?: string | null }[] | null } | null
    careers?: { text?: string | null; roles?: string[] | null; support?: { text?: string | null; source?: string | null }[] | null; sources?: string[] | null } | null
    faqs?: { q?: string | null; a?: string | null; source?: string | null }[] | null
  }
}

// ── Resolved shape (what the pages render) ────────────────────────────────────

export type MaSyllabus = { semesters: { semester: number; subjects: string[] }[]; domains: string[] }
export interface MaGuideSubject {
  name: string
  /** lib/data.ts programDetails.MA spec slug, or null for a notOnSite subject. */
  specSlug: string | null
  /** null whenever debOnline is false: such a subject renders its name and the fixed register line only. */
  text: string | null
  onSite: boolean
  source: string
  /** The UGC-DEB register shows an online row for this MA subject. */
  debOnline: boolean
  /** null whenever debOnline is false. */
  syllabus: MaSyllabus | null
}
export interface ResolvedMaGuide {
  id: string
  checkedOn: string
  checkedOnText: string
  overview: { text: string; domains: string[] } | null
  structure: { text: string | null; items: { label: string; value: string }[]; domains: string[] } | null
  syllabus: MaSyllabus | null
  learning: { text: string | null; items: string[]; domains: string[] } | null
  subjects: { items: MaGuideSubject[]; domains: string[] } | null
  eligibility: { text: string; domains: string[] } | null
  examMode: { value: string; domains: string[] } | null
  fit: { suits: string[]; skip: string[]; domains: string[] } | null
  careers: { text: string | null; roles: string[]; support: string[]; domains: string[] } | null
  faqs: { items: { q: string; a: string; source: string }[]; domains: string[] } | null
}

export interface MaGuideContext {
  /** lib/data.ts u.programs includes 'MA'. */
  offersMa: boolean
  /** lib/data.ts programDetails.MA.specs */
  specs: SpecValue[]
  /** lib/data.ts programDetails.MA.duration */
  duration: string | null
  /** lib/data.ts programDetails.MA.eligibility */
  eligibility: string | null
  /** Official domains for this university: profile officialSite/onlinePortal/programmes.*.pageUrl and lib/data.ts officialUrl. */
  allowedDomains: string[]
  /** Gate only: the verify sheet text. undefined = do not check (runtime); null = the sheet file is missing. */
  verifySheetText?: string | null
}

export type MaProblem = { path: string; reason: string }

// ── Fixed lines ───────────────────────────────────────────────────────────────

/** Printed for a subject with deb.online false, and nothing else is printed for it. */
// The words live in lib/seo/ma-deb-lines.ts (import-free) so the DEB basis on
// hero, badges and schema prints the same line (QA F2, 3 Dec 2026).
export { MA_SUBJECT_NOT_DEB_ONLINE_LINE, MA_NO_ONLINE_MA_LINE, MA_GATED_VALIDITY_ANSWER } from './seo/ma-deb-lines'
/** Printed for a subject with deb.online true. States the register reading only, never an approval year. */
export const MA_SUBJECT_DEB_ONLINE_LINE = 'The UGC-DEB register lists an online entry for this MA subject.'
export const MA_DEB_SOURCE_DOMAIN = 'deb.ugc.ac.in'

// ── Small local helpers (private in lib/bca-guides.ts) ────────────────────────

const CLAIM_SUFFIX_RE = /[,;]?\s*(?:as\s+stated\s+by\s+the\s+university|as\s+the\s+university\s+states)\s*[.!]?\s*$/i
const DURATION_LIMIT_RE = /\b(?:max(?:imum)?|min(?:imum)?|up\s*to|within|extend|validity)\b/i
const GRADUATION_RE = /\bgraduat|\bbachelor|\bdegree\b|\bUG\b/i

// The shared URL rule (lib/university-profiles.ts URL_RE) misses a short label
// under a second-level Indian suffix: "uoc.ac.in" and "ignou.ac.in" passed on
// 3 Dec 2026, and MA guides are mostly state and open universities on .ac.in.
// MA text adds this check on top; the shared rule is not loosened or changed.
const SECOND_LEVEL_DOMAIN_RE = /\b[a-z0-9-]+(?:\.[a-z0-9-]+)*\.(?:ac|edu|gov|nic|org|co|res|net)\.in\b/i
/** Every BCA guide text rule, plus the second-level .in domain check. */
export function maTextProblem(raw: string, maxSentences?: number, claimTagged = false): string | null {
  return bcaTextProblem(raw, maxSentences, claimTagged) ?? (SECOND_LEVEL_DOMAIN_RE.test(raw) ? 'contains a URL or domain' : null)
}

function clean(s: unknown): string | null {
  if (typeof s !== 'string') return null
  const t = s.replace(/﻿/g, '').replace(/\s+/g, ' ').trim()
  return t ? t : null
}
function isUrl(s: unknown): s is string {
  return typeof s === 'string' && /^https?:\/\/[^\s/]+\.[^\s/]+/i.test(s.trim())
}
function domainsOf(sources: string[]): string[] {
  return Array.from(new Set(sources.map(sourceDomain).filter((d): d is string => !!d))).sort()
}
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
function dateText(iso: string): string | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso)
  if (!m) return null
  const mo = Number(m[2])
  if (mo < 1 || mo > 12) return null
  return `${Number(m[3])} ${MONTHS[mo - 1]} ${m[1]}`
}
function slugify(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}
function yearsIn(t: string): number | null {
  const y = /(\d+(?:\.\d+)?)[\s-]*(?:years?|yrs?)\b/i.exec(t)
  if (y) return Number(y[1])
  const m = /(\d+)[\s-]*months?\b/i.exec(t)
  return m ? Number(m[1]) / 12 : null
}
function semestersIn(t: string): number | null {
  const s = /(\d+)[\s-]*semesters?\b/i.exec(t)
  return s ? Number(s[1]) : null
}
function isDebHost(u: string): boolean {
  const h = sourceDomain(u.trim())
  return !!h && (h === MA_DEB_SOURCE_DOMAIN || h.endsWith('.' + MA_DEB_SOURCE_DOMAIN))
}

const FIT_BASES: MaFitBasis[] = ['eligibility', 'structure', 'learning', 'subjects', 'examMode', 'syllabus']
const SECTION_KEYS = ['overview', 'structure', 'syllabus', 'learning', 'subjects', 'eligibility', 'examMode', 'fit', 'careers', 'faqs']

/** The verify sheet path an MA guide must name. */
export function maVerifySheetOk(sheet: unknown, id: string): boolean {
  return typeof sheet === 'string' && (sheet === `audits/verify/${id}-online-ma-2026-12.md` || sheet === `audits/verify/ma/${id}.json`)
}

// ── Validator ─────────────────────────────────────────────────────────────────

/**
 * Validate a raw MA guide. Returns the renderable guide (invalid items
 * dropped), every blocking problem, soft warnings, the notOnSite subject names
 * and the subjects whose register reading is not online (for the
 * MA_SUBJECT_NOT_DEB_ONLINE cross-check). expectedId is the file name.
 */
export function validateMaGuide(raw: unknown, expectedId: string, ctx: MaGuideContext): {
  guide: ResolvedMaGuide | null
  problems: MaProblem[]
  warnings: MaProblem[]
  notOnSite: string[]
  notDebOnline: { name: string; specSlug: string | null }[]
} {
  const problems: MaProblem[] = []
  const warnings: MaProblem[] = []
  const notOnSite: string[] = []
  const notDebOnline: { name: string; specSlug: string | null }[] = []
  const out = (guide: ResolvedMaGuide | null) => ({ guide, problems, warnings, notOnSite, notDebOnline })
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) { problems.push({ path: '$', reason: 'not an object' }); return out(null) }
  const r = raw as RawMaGuide
  if (typeof r.id !== 'string' || !r.id) problems.push({ path: 'id', reason: 'missing' })
  else if (r.id !== expectedId) problems.push({ path: 'id', reason: `"${r.id}" does not match file name "${expectedId}"` })
  if (!ctx.offersMa) problems.push({ path: 'id', reason: `${expectedId} is not a lib/data.ts university with 'MA' in u.programs` })
  const checkedOnText = typeof r.checkedOn === 'string' ? dateText(r.checkedOn) : null
  if (!checkedOnText) problems.push({ path: 'checkedOn', reason: 'missing or not YYYY-MM-DD' })
  if (!maVerifySheetOk(r.verifySheet, expectedId)) problems.push({ path: 'verifySheet', reason: `missing, or not audits/verify/${expectedId}-online-ma-2026-12.md or audits/verify/ma/${expectedId}.json` })
  else if (ctx.verifySheetText === null) problems.push({ path: 'verifySheet', reason: `${r.verifySheet} does not exist` })
  if (!r.sections || typeof r.sections !== 'object' || Array.isArray(r.sections)) problems.push({ path: 'sections', reason: 'missing or not an object' })
  if (problems.length) return out(null)

  // Official domains: the university's own (no shared host), plus officialDomains backed by the verify sheet.
  const allowed = ctx.allowedDomains.filter(d => !isSharedHost(d))
  if (r.officialDomains != null && !Array.isArray(r.officialDomains)) problems.push({ path: 'officialDomains', reason: 'not an array' })
  ;(Array.isArray(r.officialDomains) ? r.officialDomains : []).forEach((d, i) => {
    const dom = typeof d === 'string' ? d.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/\/.*$/, '').replace(/^www\./, '') : ''
    if (!/^[a-z0-9-]+(?:\.[a-z0-9-]+)+$/.test(dom)) { problems.push({ path: `officialDomains[${i}]`, reason: 'not a domain' }); return }
    if (typeof ctx.verifySheetText === 'string' && !ctx.verifySheetText.toLowerCase().includes(dom)) {
      problems.push({ path: `officialDomains[${i}]`, reason: `${dom} does not appear in the verify sheet` }); return
    }
    allowed.push(dom)
  })

  const sourceProblem = (s: unknown): string | null => {
    if (!isUrl(s)) return 'no source URL'
    const host = sourceDomain(s.trim())
    if (!host) return 'source is not a valid URL'
    if (!isAllowedSourceHost(host, allowed)) return `source domain ${host} is not an official domain for this university`
    return null
  }
  const sourceList = (list: unknown, at: string): string[] => {
    if (list == null) return []
    if (!Array.isArray(list)) { problems.push({ path: at, reason: 'not an array' }); return [] }
    const good: string[] = []
    list.forEach((s, i) => {
      const bad = sourceProblem(s)
      if (bad) problems.push({ path: `${at}[${i}]`, reason: bad })
      else good.push((s as string).trim())
    })
    return good
  }
  const untag = (t: string | null, at: string): string | null => {
    if (!t) return t
    const o = t.replace(CLAIM_SUFFIX_RE, '').trim()
    if (o === t) return t
    warnings.push({ path: at, reason: 'ends with "as stated by the university"; the page already prints that label, so the phrase is dropped' })
    return /[.!?]$/.test(o) ? o : o + '.'
  }
  const text = (v: unknown, at: string, max = 4, claimTagged = false): string | null => {
    if (v != null && typeof v !== 'string') { problems.push({ path: at, reason: 'not a string' }); return null }
    const t = clean(v)
    if (!t) return null
    const bad = maTextProblem(t, max, claimTagged) ?? (employerProblem(t) ? EMPLOYER_HINT : null)
    if (bad) { problems.push({ path: at, reason: bad }); return null }
    return t
  }

  const sec = r.sections
  const corpus = new Map<string, string[]>()
  const cite = (src: string, ...texts: (string | null | undefined)[]) => {
    const arr = corpus.get(src) ?? []
    for (const t of texts) if (t) arr.push(t)
    corpus.set(src, arr)
  }

  /** A semester list (top-level or one subject's). */
  const semesterList = (list: unknown, at: string): MaSyllabus | null => {
    if (list == null) return null
    if (!Array.isArray(list)) { problems.push({ path: at, reason: 'not an array' }); return null }
    const sems: { semester: number; subjects: string[] }[] = []
    const srcs: string[] = []
    const seen = new Set<number>()
    ;(list as RawSemester[]).forEach((it, i) => {
      const p = `${at}[${i}]`
      const n = it?.semester
      if (typeof n !== 'number' || !Number.isInteger(n) || n < 1 || n > 8) { problems.push({ path: p, reason: 'semester is not an integer 1 to 8' }); return }
      if (seen.has(n)) { problems.push({ path: p, reason: `semester ${n} listed twice` }); return }
      const sp = sourceProblem(it?.source)
      if (sp) { problems.push({ path: p, reason: sp }); return }
      if (!Array.isArray(it?.subjects) || !it.subjects.length) { problems.push({ path: p, reason: 'no subjects' }); return }
      if (it.subjects.length > 15) { problems.push({ path: p, reason: 'more than 15 subjects' }); return }
      const subjects: string[] = []
      it.subjects.forEach((s, j) => {
        const t = clean(s)
        const bad = t ? (maTextProblem(t, 1) ?? (employerProblem(t) ? EMPLOYER_HINT : null)) : 'empty subject'
        if (bad) problems.push({ path: `${p}.subjects[${j}]`, reason: bad })
        else subjects.push(t!)
      })
      if (!subjects.length) return
      seen.add(n)
      sems.push({ semester: n, subjects })
      srcs.push(it.source!.trim())
      cite(it.source!.trim(), `Semester ${n}`, ...subjects)
    })
    return sems.length ? { semesters: sems.sort((a, b) => a.semester - b.semester), domains: domainsOf(srcs) } : null
  }

  // overview
  let overview: ResolvedMaGuide['overview'] = null
  if (sec.overview != null) {
    const t = text(sec.overview.text, 'sections.overview.text')
    const srcs = sourceList(sec.overview.sources, 'sections.overview.sources')
    if (t && !srcs.length) problems.push({ path: 'sections.overview', reason: 'no source URL' })
    else if (t) { overview = { text: t, domains: domainsOf(srcs) }; srcs.forEach(s => cite(s, t)) }
  }

  // structure (duration agrees with lib/data.ts programDetails.MA.duration)
  let structure: ResolvedMaGuide['structure'] = null
  if (sec.structure != null) {
    const st = sec.structure
    const srcs = sourceList(st.sources, 'sections.structure.sources')
    const t = text(st.text, 'sections.structure.text')
    const items: { label: string; value: string }[] = []
    const itemSrcs: string[] = []
    if (st.items != null && !Array.isArray(st.items)) problems.push({ path: 'sections.structure.items', reason: 'not an array' })
    ;(Array.isArray(st.items) ? st.items : []).forEach((it, i) => {
      const p = `sections.structure.items[${i}]`
      const label = clean(it?.label), value = clean(it?.value)
      if (!label || !value) { problems.push({ path: p, reason: 'empty label or value' }); return }
      const sp = sourceProblem(it?.source)
      if (sp) { problems.push({ path: p, reason: sp }); return }
      const bad = maTextProblem(label, 1) ?? maTextProblem(value, 2) ?? (employerProblem(`${label} ${value}`) ? EMPLOYER_HINT : null)
      if (bad) { problems.push({ path: p, reason: bad }); return }
      if (/duration|length/i.test(label) && !DURATION_LIMIT_RE.test(label) && !DURATION_LIMIT_RE.test(value) && ctx.duration) {
        const gy = yearsIn(value), ly = yearsIn(ctx.duration)
        const gs = semestersIn(value), ls = semestersIn(ctx.duration)
        if ((gy != null && ly != null && gy !== ly) || (gs != null && ls != null && gs !== ls)) {
          problems.push({ path: p, reason: `duration "${value}" contradicts lib/data.ts "${ctx.duration}"` }); return
        }
      }
      if (/^semesters?$/i.test(label) && ctx.duration) {
        const gs = semestersIn(value) ?? (/^\d+$/.test(value) ? Number(value) : null), ls = semestersIn(ctx.duration)
        if (gs != null && ls != null && gs !== ls) { problems.push({ path: p, reason: `semesters "${value}" contradicts lib/data.ts "${ctx.duration}"` }); return }
      }
      items.push({ label, value })
      itemSrcs.push(it!.source!.trim())
      cite(it!.source!.trim(), label, value)
    })
    if (t && ctx.duration) {
      const ly = yearsIn(ctx.duration)
      for (const s of t.split(/(?<=[.!?])\s+/)) {
        if (DURATION_LIMIT_RE.test(s)) continue
        const gy = yearsIn(s)
        if (gy != null && ly != null && gy !== ly) problems.push({ path: 'sections.structure.text', reason: `"${s}" contradicts lib/data.ts duration "${ctx.duration}"` })
      }
    }
    const textOk = t && srcs.length ? t : null
    if (t && !srcs.length) problems.push({ path: 'sections.structure.text', reason: 'no source URL (sections.structure.sources)' })
    srcs.forEach(s => cite(s, textOk))
    if (textOk || items.length) structure = { text: textOk, items, domains: domainsOf([...(textOk ? srcs : []), ...itemSrcs]) }
  }

  // common syllabus
  const syllabus: ResolvedMaGuide['syllabus'] = semesterList(sec.syllabus, 'sections.syllabus')
  const hasTopSyllabus = Array.isArray(sec.syllabus) && sec.syllabus.length > 0

  // learning (university claims: rendered with the "as stated" label)
  let learning: ResolvedMaGuide['learning'] = null
  if (sec.learning != null) {
    const l = sec.learning
    const srcs = sourceList(l.sources, 'sections.learning.sources')
    const t = untag(text(l.text, 'sections.learning.text', 4, true), 'sections.learning.text')
    const items: string[] = []
    const itemSrcs: string[] = []
    if (l.items != null && !Array.isArray(l.items)) problems.push({ path: 'sections.learning.items', reason: 'not an array' })
    ;(Array.isArray(l.items) ? l.items : []).forEach((it, i) => {
      const p = `sections.learning.items[${i}]`
      const sp = sourceProblem(it?.source)
      if (sp) { problems.push({ path: p, reason: sp }); return }
      const v = untag(text(it?.text, p, 2, true), p)
      if (!v) { if (!clean(it?.text)) problems.push({ path: p, reason: 'empty text' }); return }
      items.push(v)
      itemSrcs.push(it!.source!.trim())
      cite(it!.source!.trim(), v)
    })
    if (items.length > 8) { problems.push({ path: 'sections.learning.items', reason: 'more than 8 items' }); items.length = 8 }
    const textOk = t && (srcs.length || items.length) ? t : null
    if (t && !textOk) problems.push({ path: 'sections.learning.text', reason: 'no source URL' })
    srcs.forEach(s => cite(s, textOk))
    if (textOk || items.length) learning = { text: textOk, items, domains: domainsOf([...srcs, ...itemSrcs]) }
  }

  // subjects (MA is offered by subject; each carries its own register reading)
  let subjects: ResolvedMaGuide['subjects'] = null
  if (sec.subjects != null) {
    if (!Array.isArray(sec.subjects)) problems.push({ path: 'sections.subjects', reason: 'not an array' })
    else {
      const items: MaGuideSubject[] = []
      const doms: string[] = []
      const seenNames = new Set<string>()
      sec.subjects.forEach((it, i) => {
        const p = `sections.subjects[${i}]`
        const name = clean(it?.name)
        if (!name) { problems.push({ path: p, reason: 'empty name' }); return }
        if (seenNames.has(normaliseSpecName(name))) { problems.push({ path: p, reason: `subject "${name}" listed twice` }); return }
        const sp = sourceProblem(it?.source)
        if (sp) { problems.push({ path: p, reason: sp }); return }
        const nameBad = maTextProblem(name, 1) ?? (employerProblem(name) ? EMPLOYER_HINT : null)
        if (nameBad) { problems.push({ path: p, reason: nameBad }); return }
        // The register reading. Its source must be the register itself.
        const deb = it?.deb
        if (!deb || typeof deb !== 'object' || Array.isArray(deb)) { problems.push({ path: `${p}.deb`, reason: 'missing: every MA subject needs its UGC-DEB register reading { online, row, source }' }); return }
        if (typeof deb.online !== 'boolean') { problems.push({ path: `${p}.deb.online`, reason: 'not true or false' }); return }
        if (!clean(deb.row)) { problems.push({ path: `${p}.deb.row`, reason: 'empty: name the register row (session, mode, row) the reading rests on' }); return }
        if (!isUrl(deb.source) || !isDebHost(deb.source)) { problems.push({ path: `${p}.deb.source`, reason: 'not a deb.ugc.ac.in URL (the register at https://deb.ugc.ac.in/Home/HEI_Prog_List)' }); return }
        const desc = text(it?.text, `${p}.text`, 3)
        if (clean(it?.text) && !desc) return
        const given = clean(it?.specSlug)
        if (given && !ctx.specs.some(s => libSpecSlug(s) === given)) { problems.push({ path: p, reason: `specSlug "${given}" is not an MA spec slug in lib/data.ts` }); return }
        const lib = ctx.specs.find(s => normaliseSpecName(specName(s)) === normaliseSpecName(name) || (given && libSpecSlug(s) === given) || libSpecSlug(s) === slugify(name))
        if (!lib && it?.notOnSite !== true) { problems.push({ path: p, reason: `"${name}" is not in lib/data.ts programDetails.MA.specs; flag it "notOnSite": true to render it as text only` }); return }
        if (lib && it?.notOnSite === true) warnings.push({ path: p, reason: `"${name}" is flagged notOnSite but lib/data.ts lists it` })
        // Per-subject syllabus, never alongside a common one.
        let subSyl: MaSyllabus | null = null
        if (it?.syllabus != null) {
          if (hasTopSyllabus) { problems.push({ path: `${p}.syllabus`, reason: 'the file has a top-level syllabus and a per-subject syllabus for this subject; keep one' }); return }
          subSyl = semesterList(it.syllabus, `${p}.syllabus`)
        }
        seenNames.add(normaliseSpecName(name))
        if (!lib) notOnSite.push(name)
        const slug = lib ? libSpecSlug(lib) : null
        const online = deb.online === true
        if (!online) {
          notDebOnline.push({ name, specSlug: slug })
          if (desc || subSyl) warnings.push({ path: p, reason: 'deb.online is false, so only the name and the fixed register line render; the text and syllabus are not printed' })
        }
        items.push({ name, specSlug: slug, text: online ? desc : null, onSite: !!lib, source: it!.source!.trim(), debOnline: online, syllabus: online ? subSyl : null })
        doms.push(it!.source!.trim(), deb.source!.trim())
        if (online && subSyl) subSyl.domains.forEach(d => doms.push('https://' + d))
        cite(it!.source!.trim(), name, desc)
      })
      if (items.length) subjects = { items, domains: domainsOf(doms) }
    }
  }

  // eligibility (MA needs graduation)
  let eligibility: ResolvedMaGuide['eligibility'] = null
  if (sec.eligibility != null) {
    const sp = sourceProblem(sec.eligibility.source)
    const t = text(sec.eligibility.text, 'sections.eligibility.text')
    if (t && sp) problems.push({ path: 'sections.eligibility', reason: sp })
    else if (t) {
      eligibility = { text: t, domains: domainsOf([sec.eligibility.source!.trim()]) }
      cite(sec.eligibility.source!.trim(), t)
      if (!GRADUATION_RE.test(t)) warnings.push({ path: 'sections.eligibility.text', reason: 'an MA needs graduation, but the text names no graduation, bachelor or degree rule' })
    }
  }

  // examMode
  let examMode: ResolvedMaGuide['examMode'] = null
  if (sec.examMode != null) {
    const sp = sourceProblem(sec.examMode.source)
    const v = text(sec.examMode.value, 'sections.examMode.value', 1)
    if (v && sp) problems.push({ path: 'sections.examMode', reason: sp })
    else if (v && v.length > 120) problems.push({ path: 'sections.examMode.value', reason: 'longer than 120 characters; keep it to the mode itself' })
    else if (v) { examMode = { value: v, domains: domainsOf([sec.examMode.source!.trim()]) }; cite(sec.examMode.source!.trim(), v) }
  }

  // careers
  let careers: ResolvedMaGuide['careers'] = null
  if (sec.careers != null) {
    const c = sec.careers
    const srcs = sourceList(c.sources, 'sections.careers.sources')
    // text() refuses employer names in every guide string (QA F1, 3 Dec 2026).
    const t = text(c.text, 'sections.careers.text')
    const roles: string[] = []
    if (c.roles != null && !Array.isArray(c.roles)) problems.push({ path: 'sections.careers.roles', reason: 'not an array' })
    ;(Array.isArray(c.roles) ? c.roles : []).forEach((ro, i) => {
      const v = clean(ro)
      const bad = v ? (maTextProblem(v, 1) ?? (employerProblem(v) ? EMPLOYER_HINT : null)) : 'empty role'
      if (bad) problems.push({ path: `sections.careers.roles[${i}]`, reason: bad })
      else roles.push(v!)
    })
    const support: string[] = []
    const supSrcs: string[] = []
    if (c.support != null && !Array.isArray(c.support)) problems.push({ path: 'sections.careers.support', reason: 'not an array' })
    ;(Array.isArray(c.support) ? c.support : []).forEach((it, i) => {
      const p = `sections.careers.support[${i}]`
      const sp = sourceProblem(it?.source)
      if (sp) { problems.push({ path: p, reason: sp }); return }
      const v = untag(text(it?.text, p, 2, true), p)
      if (!v) { if (!clean(it?.text)) problems.push({ path: p, reason: 'empty text' }); return }
      support.push(v)
      supSrcs.push(it!.source!.trim())
      cite(it!.source!.trim(), v)
    })
    const backed = srcs.length > 0 || support.length > 0
    if ((t || roles.length) && !backed) problems.push({ path: 'sections.careers', reason: 'no source URL for text or roles' })
    const textOk = backed ? t : null
    const rolesOk = backed ? roles : []
    srcs.forEach(s => cite(s, textOk, ...rolesOk))
    if (textOk || rolesOk.length || support.length) careers = { text: textOk, roles: rolesOk, support, domains: domainsOf([...(textOk ? srcs : []), ...supSrcs]) }
  }

  // fit: each bullet names the section it rests on.
  let fit: ResolvedMaGuide['fit'] = null
  const anySubjectSyllabus = !!subjects?.items.some(s => s.syllabus)
  if (sec.fit != null) {
    const examItem = !!structure?.items.some(i => /exam|assessment/i.test(i.label))
    const present: Record<MaFitBasis, boolean> = {
      eligibility: !!eligibility, structure: !!structure, learning: !!learning, subjects: !!subjects,
      syllabus: !!syllabus || anySubjectSyllabus, examMode: !!examMode || examItem,
    }
    const bases = new Set<MaFitBasis>()
    const bullets = (list: unknown, at: string): string[] => {
      if (list == null) return []
      if (!Array.isArray(list)) { problems.push({ path: at, reason: 'not an array' }); return [] }
      const res: string[] = []
      list.forEach((it: { text?: unknown; basis?: unknown }, i) => {
        const p = `${at}[${i}]`
        const basis = it?.basis
        if (typeof basis !== 'string' || !FIT_BASES.includes(basis as MaFitBasis)) { problems.push({ path: p, reason: `no basis, or basis not one of ${FIT_BASES.join('|')}` }); return }
        if (!present[basis as MaFitBasis]) { problems.push({ path: p, reason: `basis "${basis}" names a section this file does not have` }); return }
        const v = text(it?.text, p, 2)
        if (!v) { if (!clean(it?.text)) problems.push({ path: p, reason: 'empty text' }); return }
        bases.add(basis as MaFitBasis)
        res.push(v)
      })
      return res
    }
    const suits = bullets(sec.fit.suits, 'sections.fit.suits')
    const skip = bullets(sec.fit.skip, 'sections.fit.skip')
    if (suits.length || skip.length) {
      const doms = new Set<string>()
      bases.forEach(b => {
        if (b === 'examMode') { examMode?.domains.forEach(d => doms.add(d)); if (examItem) structure?.domains.forEach(d => doms.add(d)); return }
        if (b === 'syllabus') {
          syllabus?.domains.forEach(d => doms.add(d))
          subjects?.items.forEach(s => s.syllabus?.domains.forEach(d => doms.add(d)))
          return
        }
        const s = ({ eligibility, structure, learning, subjects } as Record<string, { domains: string[] } | null>)[b]
        s?.domains.forEach(d => doms.add(d))
      })
      fit = { suits, skip, domains: Array.from(doms).sort() }
    }
  }

  // faqs
  let faqs: ResolvedMaGuide['faqs'] = null
  if (sec.faqs != null) {
    if (!Array.isArray(sec.faqs)) problems.push({ path: 'sections.faqs', reason: 'not an array' })
    else {
      const items: { q: string; a: string; source: string }[] = []
      const seenQ = new Set<string>()
      sec.faqs.forEach((it, i) => {
        const p = `sections.faqs[${i}]`
        const sp = sourceProblem(it?.source)
        if (sp) { problems.push({ path: p, reason: sp }); return }
        const q = text(it?.q, `${p}.q`, 1)
        const a = text(it?.a, `${p}.a`, 3)
        if (!q || !a) { if (!clean(it?.q) || !clean(it?.a)) problems.push({ path: p, reason: 'empty question or answer' }); return }
        const key = faqKey(q)
        if (seenQ.has(key)) { problems.push({ path: p, reason: 'duplicate question' }); return }
        seenQ.add(key)
        const src = it!.source!.trim()
        const cited = corpus.get(src)
        if (!cited) warnings.push({ path: p, reason: 'no section of this file cites the FAQ source URL' })
        else {
          const nums = a.match(/\d+(?:[.,]\d+)*/g) ?? []
          const hay = cited.join(' ')
          const missing = nums.filter(n => !hay.includes(n))
          if (missing.length) warnings.push({ path: `${p}.a`, reason: `number(s) ${missing.join(', ')} not found in the section citing ${src}` })
        }
        items.push({ q, a, source: src })
      })
      if (items.length) faqs = { items, domains: domainsOf(items.map(f => f.source)) }
    }
  }

  for (const k of Object.keys(sec)) {
    if (!SECTION_KEYS.includes(k)) problems.push({ path: `sections.${k}`, reason: k === 'specialisations' ? 'unknown section (an MA guide lists "subjects", each with its UGC-DEB reading)' : 'unknown section' })
  }

  return out({
    id: r.id, checkedOn: r.checkedOn, checkedOnText: checkedOnText!,
    overview, structure, syllabus, learning, subjects, eligibility, examMode, fit, careers, faqs,
  })
}

/**
 * Employer names and hiring-partner lists, the same rule the BCA careers check
 * applies (lib/bca-guides.ts EMPLOYER_RE is private). MA careers add media,
 * publishing and consulting names an MA careers line tends to reach for.
 */
const EMPLOYER_RE = /\b(?:TCS|Tata Consultancy|Infosys|Wipro|HCL(?:Tech)?|Tech Mahindra|Accenture|Cognizant|Capgemini|Deloitte|KPMG|Ernst & Young|PwC|Genpact|Mphasis|LTIMindtree|Larsen & Toubro|Mindtree|Hexaware|Zoho|Flipkart|Paytm|Byju'?s|HDFC Bank|ICICI Bank|Axis Bank|Kotak|Reliance|Persistent Systems|Cyient|Mu Sigma|Concentrix|Teleperformance|Sutherland|Amazon|Google|Microsoft|IBM|Times of India|Hindustan Times|NDTV|India Today|The Hindu|Penguin|HarperCollins|Oxford University Press|EY|McKinsey|BCG|Bain)(?!\s*(?:Azure|Cloud|Web Services|Workspace|Office|Excel|Power|SQL|Dynamics|Ads|Analytics|Firebase|Watson|Db2|certified|certification|Scholar|Classroom))\b|\b(?:[Hh]iring|[Rr]ecruit(?:ing|ment)|[Pp]lacement|[Cc]orporate)\s+partners?\b|\b(?:[Rr]ecruiters|[Ee]mployers|[Cc]ompanies|[Ff]irms|[Oo]rganisations|[Oo]rganizations)\s+(?:such\s+as|like|include|including)\b|\b(?:[Pp]laced|[Hh]ired)\s+(?:at|with|by)\s+[A-Z][A-Za-z&]+/
function employerProblem(t: string): boolean { return EMPLOYER_RE.test(t) }
/**
 * Applied to EVERY rendered MA guide string (overview, structure, subjects,
 * syllabus courses, learning, eligibility, examMode, fit, careers, FAQ q/a),
 * not careers only: an employer name in a FAQ answer reaches FAQPage JSON-LD
 * (QA F1, 3 Dec 2026). The lookahead in EMPLOYER_RE keeps tool names such as
 * "Microsoft Excel" and "Google Scholar" legal in course titles.
 */
const EMPLOYER_HINT = 'names an employer or a hiring-partner list (guide text states the programme, not companies)'

// ── Context from lib/data.ts and the profile file ─────────────────────────────

export function maGuideContext(id: string): MaGuideContext {
  const u = getUniversityById(id)
  const pd = u?.programDetails?.MA
  return {
    offersMa: !!u && u.programs.includes('MA'),
    specs: pd?.specs ?? [],
    duration: pd?.duration ?? null,
    eligibility: pd?.eligibility ?? null,
    allowedDomains: officialDomainsFor(id, u?.officialUrl ?? null),
  }
}

// ── Loader ────────────────────────────────────────────────────────────────────

export const MA_GUIDE_DIR = path.join(process.cwd(), 'data', 'ma-guides')
const cache = new Map<string, ResolvedMaGuide | null>()

export function getMaGuide(id: string): ResolvedMaGuide | null {
  if (cache.has(id)) return cache.get(id)!
  if (!/^[a-z0-9-]+$/.test(id)) { cache.set(id, null); return null }
  const file = path.join(MA_GUIDE_DIR, `${id}.json`)
  if (!fs.existsSync(file)) { cache.set(id, null); return null }
  let raw: unknown
  try {
    raw = JSON.parse(fs.readFileSync(file, 'utf-8'))
  } catch (err) {
    throw new Error(`ma-guides: ${id}.json is not valid JSON: ${err instanceof Error ? err.message : err}`)
  }
  const { guide, problems } = validateMaGuide(raw, id, maGuideContext(id))
  if (problems.length) {
    console.warn(`[ma-guides] ${id}.json: ${problems.length} item(s) dropped or invalid: ${problems.map(p => `${p.path} (${p.reason})`).join('; ')}`)
  }
  const useful = guide && (guide.overview || guide.structure || guide.syllabus || guide.learning || guide.subjects || guide.eligibility || guide.examMode || guide.fit || guide.careers || guide.faqs) ? guide : null
  cache.set(id, useful)
  return useful
}

// ── Helpers for the page templates ────────────────────────────────────────────

/**
 * The profile's programme block, minus the parts the MA guide replaces (the
 * guide's learning replaces the profile's curriculum notes; careers.support
 * replaces careerSupport), so one fact never shows twice on an MA hub. Same
 * object back when nothing changes, null when nothing is left.
 */
export function foldProfileForMaGuide(prog: ResolvedProgramme | null, guide: ResolvedMaGuide | null): ResolvedProgramme | null {
  if (!prog || !guide) return prog
  const dropCurriculum = !!guide.learning && prog.curriculum.length > 0
  const dropCareer = !!guide.careers?.support.length && prog.careerSupport.length > 0
  if (!dropCurriculum && !dropCareer) return prog
  const curriculum = dropCurriculum ? [] : prog.curriculum
  const careerSupport = dropCareer ? [] : prog.careerSupport
  if (!prog.copy && !prog.highlights.length && !curriculum.length && !careerSupport.length) return null
  return { ...prog, curriculum, careerSupport, sourceDomains: domainsOf([...prog.highlights, ...curriculum, ...careerSupport].map(c => c.source)) }
}

/** Existing FAQ list plus the guide FAQs it does not already ask. Same array back without a guide. */
export const appendMaGuideFaqs = appendBcaGuideFaqs

/** The guide's subject entry for one MA spec page, by slug, then by name. */
export function maGuideSubjectFor(guide: ResolvedMaGuide | null, pageSpecSlug: string, pageSpecName: string): MaGuideSubject | null {
  if (!guide?.subjects) return null
  const items = guide.subjects.items
  return items.find(s => s.specSlug === pageSpecSlug)
    ?? items.find(s => normaliseSpecName(s.name) === normaliseSpecName(pageSpecName) || slugify(s.name) === pageSpecSlug)
    ?? null
}

/** Guide FAQs that apply to this subject page: drops any that names another guide subject. */
export function maGuideFaqsForSubject(guide: ResolvedMaGuide | null, pageSpecName: string): { q: string; a: string }[] {
  if (!guide?.faqs) return []
  const others = (guide.subjects?.items ?? []).map(s => s.name).filter(n => normaliseSpecName(n) !== normaliseSpecName(pageSpecName))
  return guide.faqs.items
    .filter(f => !others.some(n => new RegExp(`\\b${n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').test(f.q + ' ' + f.a)))
    .map(f => ({ q: f.q, a: f.a }))
}

/**
 * The spec-page FAQ answer to "What syllabus is covered in {spec}?". Only from
 * the guide's own semester list for this subject (an online subject). Without
 * one, a neutral pointer to the university, never generic topic lists.
 */
export function maSubjectSyllabusAnswer(cleanName: string, spec: string, entry: MaGuideSubject | null): string {
  const syl = entry?.debOnline ? entry.syllabus : null
  if (!syl) return `Ask ${cleanName} for the current semester-wise course list for the MA in ${spec}.`
  const courses = syl.semesters.flatMap(s => s.subjects).slice(0, 5)
  return `${cleanName} lists ${syl.semesters.length} semester${syl.semesters.length === 1 ? '' : 's'} of courses for the MA in ${spec}, including ${courses.join(', ')}.`
}

// ── MA page rules (same rules as the BCA P0 cleanup) ──────────────────────────

export const isMaPage = (program: string | null | undefined): boolean => program === 'MA'

export interface MaProfileEligibility { text: string; domains: string[]; checkedOnText: string }

const profileEligCache = new Map<string, MaProfileEligibility | null>()
export const PROFILE_DIR_FOR_MA = path.join(process.cwd(), 'data', 'university-profiles')

/**
 * Pure check of a profile's programmes.MA.eligibility: the BCA check
 * (lib/bca-guides.ts validateBcaProfileEligibility: a value, no placeholder,
 * the guide text rules, an official source), reused as is.
 */
export const validateMaProfileEligibility = validateBcaProfileEligibility

/** The profile's sourced MA eligibility, or null. Build time, server only. */
export function getMaProfileEligibility(id: string): MaProfileEligibility | null {
  if (profileEligCache.has(id)) return profileEligCache.get(id)!
  let res: MaProfileEligibility | null = null
  if (/^[a-z0-9-]+$/.test(id)) {
    const file = path.join(PROFILE_DIR_FOR_MA, `${id}.json`)
    if (fs.existsSync(file)) {
      let raw: { checkedOn?: unknown; programmes?: Record<string, { eligibility?: { value?: unknown; source?: unknown } | null } | null> | null } | null = null
      try { raw = JSON.parse(fs.readFileSync(file, 'utf-8')) } catch { raw = null }
      const progs = raw?.programmes && typeof raw.programmes === 'object' ? raw.programmes : {}
      const key = Object.keys(progs).find(k => k.toLowerCase().replace(/[^a-z0-9]/g, '') === 'ma')
      const checked = typeof raw?.checkedOn === 'string' ? dateText(raw.checkedOn) : null
      const v = key ? validateMaProfileEligibility(progs[key]?.eligibility, maGuideContext(id).allowedDomains) : null
      if (v && 'value' in v && checked) res = { text: v.value, domains: domainsOf([v.source]), checkedOnText: checked }
    }
  }
  profileEligCache.set(id, res)
  return res
}

/** No sourced eligibility: point the reader at the university, with no percentage. */
export const maEligibilityNeutralLine = (cleanName: string): string =>
  `${cleanName} sets the graduation requirement for this MA. Confirm the subject background and minimum-marks rule with the university before you apply.`

/** The MA eligibility answer: the guide, then the profile, then the neutral line. Never u.eligibility (the MBA rule). */
export function maEligibilityAnswer(id: string, cleanName: string, guide: ResolvedMaGuide | null): string {
  const t = guide?.eligibility?.text ?? getMaProfileEligibility(id)?.text
  return t ? `Eligibility as ${cleanName} publishes it: ${t}${/[.)]$/.test(t) ? '' : '.'}` : maEligibilityNeutralLine(cleanName)
}

/** The MA exam line: the guide's sourced exam mode, else the neutral line. Never u.examMode. */
export function maExamLine(u: { id: string }, guide: ResolvedMaGuide | null): string {
  const v = guide?.examMode?.value
  return v ? `${v}${/[.)]$/.test(v) ? '' : '.'}` : examUnknownLine(u)
}

/** True when the guide's sourced learning section says the MA has live sessions. */
export function maGuideBacksLiveSessions(guide: ResolvedMaGuide | null): boolean {
  const l = guide?.learning
  if (!l) return false
  const t = [l.text ?? '', ...l.items].join(' ')
  return /\blive\b/i.test(t) && !/\bno live\b/i.test(t)
}
