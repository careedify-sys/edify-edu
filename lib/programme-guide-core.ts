// lib/programme-guide-core.ts
//
// The programme-parameterised core behind the sourced programme guides:
// lib/bca-guides.ts (data/bca-guides/<id>.json, 2 Dec 2026) and
// lib/mca-guides.ts (data/mca-guides/<id>.json, 3 Dec 2026). Extracted from
// lib/bca-guides.ts on 3 Dec 2026 so MCA reuses the same validator instead of
// a second 800-line copy that would drift. The BCA config passes no optional
// hook, so BCA output is byte-identical to the pre-extraction module (proven
// with a before/after JSON dump of every data/bca-guides file, FIX-LOG 3 Dec).
//
// Schema (every section optional):
//   overview, structure, syllabus, learning, specialisations, eligibility,
//   examMode, fit, careers, faqs
//
// Text rules: everything lib/university-profiles.ts rejects (fee, URL or
// domain, em/en dash, filler word, ranking, accreditor, superlative, record
// claim, salary, competitor name, reviewer note, homoglyph), run with no NAAC
// grade and no MATCH-backed body on record, so any NAAC/AICTE/NBA mention
// fails here (the approvals block prints those from lib/data.ts). On top:
// package/CTC/LPA/per annum figures, placement percentages, "guaranteed",
// "assured job", "100% placement", the old brand name, "Furthermore,"-style
// starters, and paragraph length.
//
// Server-only (fs).
import fs from 'fs'
import path from 'path'
import { specName, specSlug as libSpecSlug } from './data'
import type { SpecValue } from './data'
import { sharedProfileCopyProblem, sharedProfileTextProblem, sourceDomain } from './university-profiles'
import type { ResolvedProgramme } from './university-profiles'

// ── Raw schema (what the writers produce) ─────────────────────────────────────

export type GuideFitBasis = 'eligibility' | 'structure' | 'learning' | 'specialisations' | 'examMode' | 'syllabus'
export interface RawProgrammeGuide {
  id: string
  checkedOn: string
  verifySheet: string
  /** Extra official domains (a second portal). The gate requires each one to appear in the verify sheet. */
  officialDomains?: string[] | null
  /** Development fixture marker. The gate refuses a fixture under data/<programme>-guides/. */
  fixture?: boolean
  sections: {
    overview?: { text?: string | null; sources?: string[] | null } | null
    structure?: { text?: string | null; items?: { label?: string | null; value?: string | null; source?: string | null }[] | null; sources?: string[] | null } | null
    syllabus?: { semester?: number | null; subjects?: string[] | null; source?: string | null }[] | null
    learning?: { text?: string | null; items?: { text?: string | null; source?: string | null }[] | null; sources?: string[] | null } | null
    specialisations?: { name?: string | null; specSlug?: string | null; text?: string | null; source?: string | null; notOnSite?: boolean | null }[] | null
    /**
     * anyDisciplineAsPrinted (MCA only): the writer confirms the university
     * prints an any-discipline graduation rule with no maths or computing
     * subject. Without it the MCA gate refuses an MBA-style eligibility line.
     */
    eligibility?: { text?: string | null; source?: string | null; anyDisciplineAsPrinted?: boolean | null } | null
    /** The exam mode the university publishes for the programme (or for all its online programmes). The only exam mode the page prints. */
    examMode?: { value?: string | null; source?: string | null } | null
    fit?: { suits?: { text?: string | null; basis?: string | null }[] | null; skip?: { text?: string | null; basis?: string | null }[] | null } | null
    careers?: { text?: string | null; roles?: string[] | null; support?: { text?: string | null; source?: string | null }[] | null; sources?: string[] | null } | null
    faqs?: { q?: string | null; a?: string | null; source?: string | null }[] | null
  }
}

// ── Resolved shape (what the pages render) ────────────────────────────────────

export interface GuideSpec { name: string; specSlug: string | null; text: string | null; onSite: boolean; source: string }
export interface ResolvedProgrammeGuide {
  id: string
  checkedOn: string
  checkedOnText: string
  overview: { text: string; domains: string[] } | null
  structure: { text: string | null; items: { label: string; value: string }[]; domains: string[] } | null
  syllabus: { semesters: { semester: number; subjects: string[] }[]; domains: string[] } | null
  learning: { text: string | null; items: string[]; domains: string[] } | null
  specialisations: { items: GuideSpec[]; domains: string[] } | null
  eligibility: { text: string; domains: string[] } | null
  examMode: { value: string; domains: string[] } | null
  fit: { suits: string[]; skip: string[]; domains: string[] } | null
  /** rolesFromUniversity: MCA only (lib/mca-guides.ts), the roles are the university's own list. */
  careers: { text: string | null; roles: string[]; support: string[]; domains: string[]; rolesFromUniversity?: true } | null
  faqs: { items: { q: string; a: string; source: string }[]; domains: string[] } | null
}

export interface ProgrammeGuideContext {
  /** lib/data.ts u.programs includes the programme. */
  offers: boolean
  /** lib/data.ts programDetails[PROGRAM].specs */
  specs: SpecValue[]
  /** lib/data.ts programDetails[PROGRAM].duration */
  duration: string | null
  /** lib/data.ts programDetails[PROGRAM].eligibility */
  eligibility: string | null
  /** Official domains for this university: profile officialSite/onlinePortal/programmes.*.pageUrl and lib/data.ts officialUrl. */
  allowedDomains: string[]
  /**
   * Gate only: the verify sheet text, used to cross-check officialDomains.
   * undefined = do not check (runtime); null = the sheet file is missing.
   */
  verifySheetText?: string | null
}

export type GuideProblem = { path: string; reason: string }

/**
 * Per-programme settings. Every hook is optional; a config with none of them
 * (BCA) runs exactly the rules lib/bca-guides.ts ran before the extraction.
 */
export interface GuideProgrammeConfig {
  /** 'BCA' or 'MCA': used in problem messages only. */
  program: string
  /** Regulator domains allowed for this programme on top of deb.ugc.ac.in, ugc.gov.in, naac.gov.in. */
  extraRegulatorDomains?: string[]
  /** A blocking problem with an eligibility text that passed the text rules, or null. */
  eligibilityProblem?: (text: string, raw: { anyDisciplineAsPrinted?: unknown }) => string | null
  /** Extra soft warnings comparing the guide eligibility with lib/data.ts, after the maths check. */
  eligibilityWarnings?: (text: string, libEligibility: string | null) => string[]
  /** A blocking problem with one careers role that passed the text rules, or null. */
  roleProblem?: (role: string) => string | null
  /** Semesters implied by a lib/data.ts duration that names none ("2 Yrs" -> 4), for the duration and semesters item checks. */
  impliedSemesters?: (duration: string) => number | null
  /** Extra soft warnings on the resolved syllabus (semester count against lib/data.ts duration). */
  syllabusWarnings?: (semesters: number[], duration: string | null) => string[]
}

// ── Rules ─────────────────────────────────────────────────────────────────────

// Regulator domains are allowed for any university.
const REGULATOR_DOMAINS = ['deb.ugc.ac.in', 'ugc.gov.in', 'naac.gov.in']
// Second-level suffixes, so the registrable root of www.xyz.ac.in is xyz.ac.in.
const MULTI_SUFFIX = new Set(['ac.in', 'edu.in', 'co.in', 'gov.in', 'nic.in', 'org.in', 'res.in', 'net.in', 'ernet.in', 'co.uk', 'ac.uk', 'edu.au', 'com.au'])
// Hosting platforms: an official site on one of these allows its exact host only.
// QA 2026-12-02 F5 added the CDN, object-storage and shared ERP roots: with
// upeswebsitecdn-....azurefd.net official for UPES, evil.azurefd.net passed.
const SHARED_HOST_ROOTS = new Set([
  'google.com', 'googleusercontent.com', 'googleapis.com', 'appspot.com', 'web.app', 'firebaseapp.com',
  'blogspot.com', 'wordpress.com', 'wixsite.com', 'wixstatic.com', 'squarespace.com', 'weebly.com', 'webflow.io', 'medium.com',
  'github.io', 'gitlab.io', 'vercel.app', 'netlify.app', 'pages.dev', 'workers.dev', 'r2.dev', 'herokuapp.com', 'onrender.com', 'fly.dev',
  'amazonaws.com', 'cloudfront.net', 'azurefd.net', 'azureedge.net', 'azurewebsites.net', 'windows.net', 'akamaized.net', 'digitaloceanspaces.com',
  'sharepoint.com', 'dropbox.com', 'box.com',
  'samarth.edu.in', 'samarth.ac.in',
  'linkedin.com', 'youtube.com', 'facebook.com', 'instagram.com', 'twitter.com', 'x.com',
])

/** True when the host sits on a shared hosting root (only an exact host can be official). */
export function isSharedHost(host: string): boolean {
  return SHARED_HOST_ROOTS.has(registrableRoot(host))
}

export function registrableRoot(host: string): string {
  const parts = host.toLowerCase().replace(/^www\./, '').split('.')
  const last2 = parts.slice(-2).join('.')
  return MULTI_SUFFIX.has(last2) && parts.length >= 3 ? parts.slice(-3).join('.') : last2
}

/** extraRegulators: programme-specific regulator domains (aicte-india.org for MCA). */
export function isAllowedSourceHost(host: string, allowed: string[], extraRegulators: string[] = []): boolean {
  const h = host.toLowerCase().replace(/^www\./, '')
  if ([...REGULATOR_DOMAINS, ...extraRegulators].some(d => h === d || h.endsWith('.' + d))) return true
  return allowed.some(a => {
    const d = a.toLowerCase().replace(/^www\./, '')
    const root = registrableRoot(d)
    if (SHARED_HOST_ROOTS.has(root)) return h === d
    return h === root || h.endsWith('.' + root)
  })
}

// Package, CTC, LPA and per annum figures (salary claims beyond the shared
// SALARY_RE). "office packages" with no amount is a syllabus topic and passes.
const SALARY_FIGURE_RE = /\bCTC\b|\bLPA\b|\bper\s+annum\b|\bp\.\s?a\.(?=\s|$)|\bpackages?\s+(?:of\s+|up\s*to\s+|worth\s+|around\s+)?(?:rs\.?\s*|inr\s*|₹\s*)?\d|\d[\d.,]*\s*(?:lakhs?|lacs?|LPA|k|L)?\s+(?:average\s+|median\s+|highest\s+)?packages?\b/i
// A percentage next to placement wording, either order, same clause.
const PLACEMENT_PCT_RE = /\d+(?:\.\d+)?\s*(?:%|per\s?cent)[^.;]{0,40}\b(?:placement|placements|placed|hired|recruited|jobs?)\b|\b(?:placement|placements|placed|hired|recruited)\b[^.;]{0,40}\d+(?:\.\d+)?\s*(?:%|per\s?cent)/i
// A money-sized number with no currency marker next to a fee period (QA F3):
// "20,400 per semester", "75000 one-time", "1,35,000 total". Indian or western
// grouping, or 4+ plain digits; small counts ("20 per semester" credits) pass.
const BARE_FEE_RE = /(?<![\d.,])(?:\d{1,3}(?:,\d{2})*,\d{3}|\d{1,3}(?:,\d{3})+|\d{4,})(?:\.\d+)?\s*(?:\/-\s*)?(?:(?:per|a|an|each|every)\s+(?:semester|sem|year|yr|annum|month|term)\b|p\.?\s?a\.?(?=\s|$|[,;])|one[\s-]?time\b|total\b|in\s+total\b|yearly\b|annually\b|semester[\s-]?wise\b)/i
// A spelled-out placement percentage (QA F3): "Ninety percent of learners were placed".
const NUM_WORD = '(?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred)'
const SPELLED_PCT = `\\b${NUM_WORD}(?:[\\s-]+${NUM_WORD})*\\s+(?:per\\s?cent|percent)\\b`
const PLACEMENT_WORD = '\\b(?:placement|placements|placed|hired|recruited|jobs?|employed)\\b'
const SPELLED_PLACEMENT_PCT_RE = new RegExp(`${SPELLED_PCT}[^.;]{0,40}${PLACEMENT_WORD}|${PLACEMENT_WORD}[^.;]{0,40}${SPELLED_PCT}`, 'i')
// Employer names in careers text and roles (QA F2). Profiles name employers only
// as sourced partner rows, never in prose; a guide has no partner section, so a
// company name or a hiring-partner list in careers is refused.
const EMPLOYER_RE = /\b(?:TCS|Tata Consultancy|Infosys|Wipro|HCL(?:Tech)?|Tech Mahindra|Accenture|Cognizant|Capgemini|Deloitte|KPMG|Ernst & Young|PwC|Genpact|Mphasis|LTIMindtree|Larsen & Toubro|Mindtree|Hexaware|Zoho|Flipkart|Paytm|Byju'?s|HDFC Bank|ICICI Bank|Axis Bank|Kotak|Reliance|Persistent Systems|Cyient|Mu Sigma|Concentrix|Teleperformance|Sutherland|Amazon|Google|Microsoft|IBM)(?!\s*(?:Azure|Cloud|Web Services|Workspace|Office|Excel|Power|SQL|Dynamics|Ads|Analytics|Firebase|Watson|Db2|certified|certification))\b|\b(?:[Hh]iring|[Rr]ecruit(?:ing|ment)|[Pp]lacement|[Cc]orporate)\s+partners?\b|\b(?:[Rr]ecruiters|[Ee]mployers|[Cc]ompanies|[Ff]irms|[Oo]rganisations|[Oo]rganizations)\s+(?:such\s+as|like|include|including)\b|\b(?:[Pp]laced|[Hh]ired)\s+(?:at|with|by)\s+[A-Z][A-Za-z&]+/
const GUARANTEE_RE = /\bguarantee(?:d|s)?\b|\b100\s*(?:%|per\s?cent)\s*(?:placement|job)|\bassured\s+(?:jobs?|placements?|employment)\b|\bjob\s+assurance\b/i
// The brand is "edifyedu.in" (28 Nov 2026), and a domain never renders here.
const BRAND_RE = /\bedify(?:\s?edu)?\b/i
const STARTER_RE = /(?:^|[.!?]\s+)(?:Furthermore|Moreover|Additionally),/
// Programme names that look like domains to URL_RE (ASP.NET, VB.NET).
const DOTNET_RE = /\b(ASP|VB|ADO)\.NET\b/gi
// "over 3 years" in a guide is a duration, kept out of the count rule.
const DURATION_YEARS_RE = /\b(over|more than)\s+(\d+(?:\.\d+)?\s*(?:years?|yrs?)\b)/gi
const DURATION_PLUS_RE = /\b(\d+)\s?\+\s*(years?|yrs?)\b/gi
// A trailing claim phrase that duplicates the ClaimTag label (QA F8).
const CLAIM_SUFFIX_RE = /[,;]?\s*(?:as\s+stated\s+by\s+the\s+university|as\s+the\s+university\s+states)\s*[.!]?\s*$/i

function sentenceCount(t: string): number {
  // Abbreviations and degree names (e.g., B.Sc, No.) are not sentence ends,
  // and a new sentence starts with a capital, a digit, a quote or a bracket.
  const masked = t
    .replace(/\b(?:e\.g|i\.e|etc|vs|approx|Dr|Mr|Ms|Mrs|No|St)\./gi, m => m.replace(/\./g, '\u0000'))
    .replace(/\b([A-Za-z])\.(?=[A-Za-z])/g, '$1\u0000')
  return masked.split(/(?<=[.!?])\s+(?=[A-Z0-9"'(“])/).filter(s => s.trim()).length
}

/**
 * Text rules for every rendered guide string. claimTagged: the string renders
 * under the "As stated by the university" label (learning, careers.support), which
 * is its attribution, so the count-attribution rule (QA F2) does not apply to it;
 * every other rule does.
 */
export function guideTextProblem(raw: string, maxSentences?: number, claimTagged = false): string | null {
  // A duration ("over 3 years") is not a marketing count; the profile count rule
  // already skips months, weeks, days and semesters.
  const masked = raw.replace(DOTNET_RE, '$1 NET').replace(DURATION_YEARS_RE, '$1 a span of $2').replace(DURATION_PLUS_RE, 'a span of $1 or more $2')
  const shared = claimTagged ? sharedProfileTextProblem(masked) : sharedProfileCopyProblem(masked)
  if (shared) return shared
  const t = raw.normalize('NFKC')
  if (BARE_FEE_RE.test(t)) return 'looks like a fee (a money-sized number next to per semester, per year, one-time or total)'
  if (SPELLED_PLACEMENT_PCT_RE.test(t)) return 'states a placement percentage'
  if (SALARY_FIGURE_RE.test(t)) return 'mentions a salary package, CTC, LPA or per annum figure'
  if (PLACEMENT_PCT_RE.test(t)) return 'states a placement percentage'
  if (GUARANTEE_RE.test(t)) return 'promises a job or placement (guaranteed, assured job, 100% placement)'
  if (BRAND_RE.test(t)) return 'names the old brand (the brand is edifyedu.in, and it never renders in guide text)'
  if (STARTER_RE.test(t)) return 'starts a sentence with Furthermore, Moreover or Additionally'
  if (maxSentences && sentenceCount(t) > maxSentences) return `paragraph longer than ${maxSentences} sentences`
  return null
}

export function clean(s: unknown): string | null {
  if (typeof s !== 'string') return null
  const t = s.replace(/﻿/g, '').replace(/\s+/g, ' ').trim()
  return t ? t : null
}

export function isUrl(s: unknown): s is string {
  return typeof s === 'string' && /^https?:\/\/[^\s/]+\.[^\s/]+/i.test(s.trim())
}

export function domainsOf(sources: string[]): string[] {
  return Array.from(new Set(sources.map(sourceDomain).filter((d): d is string => !!d))).sort()
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
export function dateText(iso: string): string | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso)
  if (!m) return null
  const mo = Number(m[2])
  if (mo < 1 || mo > 12) return null
  return `${Number(m[3])} ${MONTHS[mo - 1]} ${m[1]}`
}

/** "Cloud Computing", "cloud-computing", "Cloud & Computing" all map to one key. */
export function normaliseSpecName(s: string): string {
  return s.toLowerCase().replace(/&/g, ' and ').replace(/\bspeciali[sz]ation\b/g, '').replace(/[^a-z0-9]/g, '')
}
export function slugify(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

export function yearsIn(t: string): number | null {
  const y = /(\d+(?:\.\d+)?)[\s-]*(?:years?|yrs?)\b/i.exec(t)
  if (y) return Number(y[1])
  const m = /(\d+)[\s-]*months?\b/i.exec(t)
  return m ? Number(m[1]) / 12 : null
}
export function semestersIn(t: string): number | null {
  const s = /(\d+)[\s-]*semesters?\b/i.exec(t)
  return s ? Number(s[1]) : null
}
// A maximum or minimum duration is a different fact from the programme length.
const DURATION_LIMIT_RE = /\b(?:max(?:imum)?|min(?:imum)?|up\s*to|within|extend|validity)\b/i

const FIT_BASES: GuideFitBasis[] = ['eligibility', 'structure', 'learning', 'specialisations', 'examMode', 'syllabus']

/**
 * Validate a raw guide. Returns the renderable guide (invalid items dropped),
 * every blocking problem, and soft warnings (the gate prints warnings and
 * passes). expectedId is the file name.
 */
export function validateProgrammeGuide(raw: unknown, expectedId: string, ctx: ProgrammeGuideContext, cfg: GuideProgrammeConfig): { guide: ResolvedProgrammeGuide | null; problems: GuideProblem[]; warnings: GuideProblem[]; notOnSite: string[] } {
  const P = cfg.program
  const problems: GuideProblem[] = []
  const warnings: GuideProblem[] = []
  const notOnSite: string[] = []
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return { guide: null, problems: [{ path: '$', reason: 'not an object' }], warnings, notOnSite }
  const r = raw as RawProgrammeGuide
  if (typeof r.id !== 'string' || !r.id) problems.push({ path: 'id', reason: 'missing' })
  else if (r.id !== expectedId) problems.push({ path: 'id', reason: `"${r.id}" does not match file name "${expectedId}"` })
  if (!ctx.offers) problems.push({ path: 'id', reason: `${expectedId} is not a lib/data.ts university with '${P}' in u.programs` })
  const checkedOnText = typeof r.checkedOn === 'string' ? dateText(r.checkedOn) : null
  if (!checkedOnText) problems.push({ path: 'checkedOn', reason: 'missing or not YYYY-MM-DD' })
  if (typeof r.verifySheet !== 'string' || !/^audits\/verify\/[\w./-]+\.(?:md|json)$/.test(r.verifySheet)) problems.push({ path: 'verifySheet', reason: 'missing or not an audits/verify/ .md or .json path' })
  else if (ctx.verifySheetText === null) problems.push({ path: 'verifySheet', reason: `${r.verifySheet} does not exist` })
  if (!r.sections || typeof r.sections !== 'object' || Array.isArray(r.sections)) problems.push({ path: 'sections', reason: 'missing or not an object' })
  if (problems.length) return { guide: null, problems, warnings, notOnSite }

  // Official domains: the university's own, plus officialDomains backed by the verify sheet.
  // A shared-host entry (azurefd.net, samarth.edu.in ...) counts only when the
  // guide lists that exact host in officialDomains (QA 2026-12-02 F5).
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

  const extraRegs = cfg.extraRegulatorDomains ?? []
  /** A source URL that is official for this university, or a problem. */
  const sourceProblem = (s: unknown): string | null => {
    if (!isUrl(s)) return 'no source URL'
    const host = sourceDomain(s.trim())
    if (!host) return 'source is not a valid URL'
    if (!isAllowedSourceHost(host, allowed, extraRegs)) return `source domain ${host} is not an official domain for this university`
    return null
  }
  /** A list of section-level sources: every entry must pass; returns the good ones. */
  const sourceList = (list: unknown, at: string): string[] => {
    if (list == null) return []
    if (!Array.isArray(list)) { problems.push({ path: at, reason: 'not an array' }); return [] }
    const out: string[] = []
    list.forEach((s, i) => {
      const bad = sourceProblem(s)
      if (bad) problems.push({ path: `${at}[${i}]`, reason: bad })
      else out.push((s as string).trim())
    })
    return out
  }
  /**
   * Claim-tagged text (learning, careers.support): the component prints "As
   * stated by the university" above it, so a trailing copy of the phrase is
   * dropped here and the gate warns (QA 2026-12-02 F8).
   */
  const untag = (t: string | null, at: string): string | null => {
    if (!t) return t
    const out = t.replace(CLAIM_SUFFIX_RE, '').trim()
    if (out === t) return t
    warnings.push({ path: at, reason: 'ends with "as stated by the university"; the page already prints that label, so the phrase is dropped' })
    return /[.!?]$/.test(out) ? out : out + '.'
  }
  /** One text field; null when empty or invalid (invalid is a problem). */
  const text = (v: unknown, at: string, max = 4, claimTagged = false): string | null => {
    if (v != null && typeof v !== 'string') { problems.push({ path: at, reason: 'not a string' }); return null }
    const t = clean(v)
    if (!t) return null
    const bad = guideTextProblem(t, max, claimTagged)
    if (bad) { problems.push({ path: at, reason: bad }); return null }
    return t
  }

  const sec = r.sections
  // Corpus of rendered text per source URL, for the FAQ number check.
  const corpus = new Map<string, string[]>()
  const cite = (src: string, ...texts: (string | null | undefined)[]) => {
    const arr = corpus.get(src) ?? []
    for (const t of texts) if (t) arr.push(t)
    corpus.set(src, arr)
  }

  // overview
  let overview: ResolvedProgrammeGuide['overview'] = null
  if (sec.overview != null) {
    const t = text(sec.overview.text, 'sections.overview.text')
    const srcs = sourceList(sec.overview.sources, 'sections.overview.sources')
    if (t && !srcs.length) problems.push({ path: 'sections.overview', reason: 'no source URL' })
    else if (t) { overview = { text: t, domains: domainsOf(srcs) }; srcs.forEach(s => cite(s, t)) }
  }

  // structure
  let structure: ResolvedProgrammeGuide['structure'] = null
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
      const bad = guideTextProblem(label, 1) ?? guideTextProblem(value, 2)
      if (bad) { problems.push({ path: p, reason: bad }); return }
      // Duration must agree with lib/data.ts programDetails[PROGRAM].duration.
      if (/duration|length/i.test(label) && !DURATION_LIMIT_RE.test(label) && !DURATION_LIMIT_RE.test(value) && ctx.duration) {
        const gy = yearsIn(value), ly = yearsIn(ctx.duration)
        const gs = semestersIn(value), ls = semestersIn(ctx.duration) ?? (cfg.impliedSemesters ? cfg.impliedSemesters(ctx.duration) : null)
        if ((gy != null && ly != null && gy !== ly) || (gs != null && ls != null && gs !== ls)) {
          problems.push({ path: p, reason: `duration "${value}" contradicts lib/data.ts "${ctx.duration}"` }); return
        }
      }
      if (/^semesters?$/i.test(label) && ctx.duration) {
        const gs = semestersIn(value) ?? (/^\d+$/.test(value) ? Number(value) : null), ls = semestersIn(ctx.duration) ?? (cfg.impliedSemesters ? cfg.impliedSemesters(ctx.duration) : null)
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

  // syllabus
  let syllabus: ResolvedProgrammeGuide['syllabus'] = null
  if (sec.syllabus != null) {
    if (!Array.isArray(sec.syllabus)) problems.push({ path: 'sections.syllabus', reason: 'not an array' })
    else {
      const sems: { semester: number; subjects: string[] }[] = []
      const srcs: string[] = []
      const seen = new Set<number>()
      sec.syllabus.forEach((it, i) => {
        const p = `sections.syllabus[${i}]`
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
          const bad = t ? guideTextProblem(t, 1) : 'empty subject'
          if (bad) problems.push({ path: `${p}.subjects[${j}]`, reason: bad })
          else subjects.push(t!)
        })
        if (!subjects.length) return
        seen.add(n)
        sems.push({ semester: n, subjects })
        srcs.push(it.source!.trim())
        cite(it.source!.trim(), `Semester ${n}`, ...subjects)
      })
      if (sems.length) syllabus = { semesters: sems.sort((a, b) => a.semester - b.semester), domains: domainsOf(srcs) }
      if (sems.length && cfg.syllabusWarnings) for (const w of cfg.syllabusWarnings(sems.map(s => s.semester), ctx.duration)) warnings.push({ path: 'sections.syllabus', reason: w })
    }
  }

  // learning (university claims: rendered with the "as stated" label)
  let learning: ResolvedProgrammeGuide['learning'] = null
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
    // The lead text needs a source: its own list, or the items it introduces.
    const textOk = t && (srcs.length || items.length) ? t : null
    if (t && !textOk) problems.push({ path: 'sections.learning.text', reason: 'no source URL' })
    srcs.forEach(s => cite(s, textOk))
    if (textOk || items.length) learning = { text: textOk, items, domains: domainsOf([...srcs, ...itemSrcs]) }
  }

  // specialisations
  let specialisations: ResolvedProgrammeGuide['specialisations'] = null
  if (sec.specialisations != null) {
    if (!Array.isArray(sec.specialisations)) problems.push({ path: 'sections.specialisations', reason: 'not an array' })
    else {
      const out: GuideSpec[] = []
      sec.specialisations.forEach((it, i) => {
        const p = `sections.specialisations[${i}]`
        const name = clean(it?.name)
        if (!name) { problems.push({ path: p, reason: 'empty name' }); return }
        const sp = sourceProblem(it?.source)
        if (sp) { problems.push({ path: p, reason: sp }); return }
        const nameBad = guideTextProblem(name, 1)
        if (nameBad) { problems.push({ path: p, reason: nameBad }); return }
        const desc = text(it?.text, `${p}.text`, 3)
        if (clean(it?.text) && !desc) return
        const given = clean(it?.specSlug)
        const lib = ctx.specs.find(s => normaliseSpecName(specName(s)) === normaliseSpecName(name) || (given && libSpecSlug(s) === given) || libSpecSlug(s) === slugify(name))
        if (given && !ctx.specs.some(s => libSpecSlug(s) === given)) { problems.push({ path: p, reason: `specSlug "${given}" is not a ${P} spec slug in lib/data.ts` }); return }
        if (!lib && it?.notOnSite !== true) { problems.push({ path: p, reason: `"${name}" is not in lib/data.ts programDetails.${P}.specs; flag it "notOnSite": true to render it as text only` }); return }
        if (lib && it?.notOnSite === true) warnings.push({ path: p, reason: `"${name}" is flagged notOnSite but lib/data.ts lists it` })
        if (!lib) notOnSite.push(name)
        out.push({ name, specSlug: lib ? libSpecSlug(lib) : null, text: desc, onSite: !!lib, source: it!.source!.trim() })
        cite(it!.source!.trim(), name, desc)
      })
      if (out.length) specialisations = { items: out, domains: domainsOf(out.map(o => o.source)) }
    }
  }

  // eligibility
  let eligibility: ResolvedProgrammeGuide['eligibility'] = null
  if (sec.eligibility != null) {
    const sp = sourceProblem(sec.eligibility.source)
    const t = text(sec.eligibility.text, 'sections.eligibility.text')
    const progBad = t && cfg.eligibilityProblem ? cfg.eligibilityProblem(t, sec.eligibility) : null
    if (t && sp) problems.push({ path: 'sections.eligibility', reason: sp })
    else if (progBad) problems.push({ path: 'sections.eligibility.text', reason: progBad })
    else if (t) {
      eligibility = { text: t, domains: domainsOf([sec.eligibility.source!.trim()]) }
      cite(sec.eligibility.source!.trim(), t)
      if (ctx.eligibility && /\bmath/i.test(ctx.eligibility) !== /\bmath/i.test(t)) {
        warnings.push({ path: 'sections.eligibility.text', reason: `maths requirement differs from lib/data.ts eligibility "${ctx.eligibility}"` })
      }
      if (cfg.eligibilityWarnings) for (const w of cfg.eligibilityWarnings(t, ctx.eligibility)) warnings.push({ path: 'sections.eligibility.text', reason: w })
    }
  }

  // examMode: one short value, one source. Pages print it as a sentence.
  let examMode: ResolvedProgrammeGuide['examMode'] = null
  if (sec.examMode != null) {
    const sp = sourceProblem(sec.examMode.source)
    const v = text(sec.examMode.value, 'sections.examMode.value', 1)
    if (v && sp) problems.push({ path: 'sections.examMode', reason: sp })
    else if (v && v.length > 120) problems.push({ path: 'sections.examMode.value', reason: 'longer than 120 characters; keep it to the mode itself' })
    else if (v) {
      examMode = { value: v, domains: domainsOf([sec.examMode.source!.trim()]) }
      cite(sec.examMode.source!.trim(), v)
    }
  }

  // careers (support items are university claims)
  let careers: ResolvedProgrammeGuide['careers'] = null
  if (sec.careers != null) {
    const c = sec.careers
    const srcs = sourceList(c.sources, 'sections.careers.sources')
    let t = text(c.text, 'sections.careers.text')
    if (t && EMPLOYER_RE.test(t)) { problems.push({ path: 'sections.careers.text', reason: 'names an employer or a hiring-partner list (careers text states roles, not companies)' }); t = null }
    const roles: string[] = []
    if (c.roles != null && !Array.isArray(c.roles)) problems.push({ path: 'sections.careers.roles', reason: 'not an array' })
    ;(Array.isArray(c.roles) ? c.roles : []).forEach((ro, i) => {
      const v = clean(ro)
      const bad = v ? (guideTextProblem(v, 1) ?? (EMPLOYER_RE.test(v) ? 'names an employer or a hiring-partner list (careers text states roles, not companies)' : null) ?? (cfg.roleProblem ? cfg.roleProblem(v) : null)) : 'empty role'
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
    // Text and roles need a source: the section list, or the support items.
    const backed = srcs.length > 0 || support.length > 0
    if ((t || roles.length) && !backed) problems.push({ path: 'sections.careers', reason: 'no source URL for text or roles' })
    const textOk = backed ? t : null
    const rolesOk = backed ? roles : []
    srcs.forEach(s => cite(s, textOk, ...rolesOk))
    // BCA final QA N7 (2026-12-03): roles are general programme roles, not taken
    // from the university, so the sources note names only the pages behind
    // careers.text and careers.support. With roles alone the note is not printed.
    if (textOk || rolesOk.length || support.length) careers = { text: textOk, roles: rolesOk, support, domains: domainsOf([...(textOk ? srcs : []), ...supSrcs]) }
  }

  // fit: no sources of its own; each bullet names the section it rests on.
  let fit: ResolvedProgrammeGuide['fit'] = null
  if (sec.fit != null) {
    const present: Record<GuideFitBasis, boolean> = {
      eligibility: !!eligibility, structure: !!structure, learning: !!learning, specialisations: !!specialisations, syllabus: !!syllabus,
      // The examMode section, or a structure item labelled "exam".
      examMode: !!examMode || !!structure?.items.some(i => /exam|assessment/i.test(i.label)),
    }
    const bases = new Set<GuideFitBasis>()
    const bullets = (list: unknown, at: string): string[] => {
      if (list == null) return []
      if (!Array.isArray(list)) { problems.push({ path: at, reason: 'not an array' }); return [] }
      const out: string[] = []
      list.forEach((it: { text?: unknown; basis?: unknown }, i) => {
        const p = `${at}[${i}]`
        const basis = it?.basis
        if (typeof basis !== 'string' || !FIT_BASES.includes(basis as GuideFitBasis)) { problems.push({ path: p, reason: `no basis, or basis not one of ${FIT_BASES.join('|')}` }); return }
        if (!present[basis as GuideFitBasis]) { problems.push({ path: p, reason: `basis "${basis}" names a section this file does not have` }); return }
        const v = text(it?.text, p, 2)
        if (!v) { if (!clean(it?.text)) problems.push({ path: p, reason: 'empty text' }); return }
        bases.add(basis as GuideFitBasis)
        out.push(v)
      })
      return out
    }
    const suits = bullets(sec.fit.suits, 'sections.fit.suits')
    const skip = bullets(sec.fit.skip, 'sections.fit.skip')
    if (suits.length || skip.length) {
      const doms = new Set<string>()
      bases.forEach(b => {
        if (b === 'examMode' && examMode) examMode.domains.forEach(d => doms.add(d))
        const s = b === 'examMode' ? (structure?.items.some(i => /exam|assessment/i.test(i.label)) ? structure : null) : ({ eligibility, structure, learning, specialisations, syllabus } as Record<string, { domains: string[] } | null>)[b]
        s?.domains.forEach(d => doms.add(d))
      })
      fit = { suits, skip, domains: Array.from(doms).sort() }
    }
  }

  // faqs
  let faqs: ResolvedProgrammeGuide['faqs'] = null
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
        // Soft: every number in the answer should appear in a section that cites the same URL.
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
    if (!['overview', 'structure', 'syllabus', 'learning', 'specialisations', 'eligibility', 'examMode', 'fit', 'careers', 'faqs'].includes(k)) problems.push({ path: `sections.${k}`, reason: 'unknown section' })
  }

  const guide: ResolvedProgrammeGuide = {
    id: r.id, checkedOn: r.checkedOn, checkedOnText: checkedOnText!,
    overview, structure, syllabus, learning, specialisations, eligibility, examMode, fit, careers, faqs,
  }
  return { guide, problems, warnings, notOnSite }
}

export function faqKey(q: string): string {
  return q.trim().toLowerCase().replace(/[?.!\s]+$/, '').replace(/\s+/g, ' ')
}

/** True when the guide has at least one section to render. */
export function guideHasContent(guide: ResolvedProgrammeGuide | null): boolean {
  return !!guide && !!(guide.overview || guide.structure || guide.syllabus || guide.learning || guide.specialisations || guide.eligibility || guide.examMode || guide.fit || guide.careers || guide.faqs)
}

// ── Context from the profile file ─────────────────────────────────────────────

export const PROFILE_DIR = path.join(process.cwd(), 'data', 'university-profiles')

/** Official domains for a university, from its profile file and lib/data.ts officialUrl. */
export function officialDomainsFor(id: string, officialUrl?: string | null, profileDir = PROFILE_DIR): string[] {
  const urls: string[] = []
  if (officialUrl) urls.push(officialUrl)
  const file = path.join(profileDir, `${id}.json`)
  if (/^[a-z0-9-]+$/.test(id) && fs.existsSync(file)) {
    try {
      const p = JSON.parse(fs.readFileSync(file, 'utf-8'))
      for (const u of [p?.officialSite, p?.onlinePortal]) if (typeof u === 'string') urls.push(u)
      for (const pr of Object.values(p?.programmes ?? {}) as { pageUrl?: unknown }[]) if (typeof pr?.pageUrl === 'string') urls.push(pr.pageUrl)
    } catch { /* the profile gate reports a broken profile file */ }
  }
  return Array.from(new Set(urls.map(u => sourceDomain(u)).filter((d): d is string => !!d)))
}

// ── Helpers for the page templates ────────────────────────────────────────────

/**
 * The profile's programme block, minus the parts the guide replaces, so one
 * fact never shows twice on a hub. A guide `learning` section replaces the
 * profile's "curriculum notes"; a guide `careers.support` list replaces the
 * profile's career support list. The guide wins because it is newer and
 * programme-specific. Returns the same object when nothing changes, and null
 * when nothing is left.
 */
export function foldProfileForGuide(prog: ResolvedProgramme | null, guide: ResolvedProgrammeGuide | null): ResolvedProgramme | null {
  if (!prog || !guide) return prog
  const dropCurriculum = !!guide.learning && prog.curriculum.length > 0
  const dropCareer = !!guide.careers?.support.length && prog.careerSupport.length > 0
  if (!dropCurriculum && !dropCareer) return prog
  const curriculum = dropCurriculum ? [] : prog.curriculum
  const careerSupport = dropCareer ? [] : prog.careerSupport
  if (!prog.copy && !prog.highlights.length && !curriculum.length && !careerSupport.length) return null
  return { ...prog, curriculum, careerSupport, sourceDomains: domainsOf([...prog.highlights, ...curriculum, ...careerSupport].map(c => c.source)) }
}

/** Existing FAQ list plus the guide FAQs whose question it does not already ask. Same array back without a guide. */
export function appendGuideFaqs<T extends { q: string; a: string }>(list: T[], extra: { q: string; a: string }[] | null | undefined): (T | { q: string; a: string })[] {
  if (!extra || !extra.length) return list
  const asked = new Set(list.map(f => faqKey(f.q ?? '')))
  const add = extra.filter(f => !asked.has(faqKey(f.q))).map(f => ({ q: f.q, a: f.a }))
  return add.length ? [...list, ...add] : list
}

/** The guide's specialisation entry for one spec page, by slug, then by name. */
export function guideSpecFor(guide: ResolvedProgrammeGuide | null, pageSpecSlug: string, pageSpecName: string): GuideSpec | null {
  if (!guide?.specialisations) return null
  const items = guide.specialisations.items
  return items.find(s => s.specSlug === pageSpecSlug)
    ?? items.find(s => normaliseSpecName(s.name) === normaliseSpecName(pageSpecName) || slugify(s.name) === pageSpecSlug)
    ?? null
}

/** Guide FAQs that apply to every spec: drops any that names another guide specialisation. */
export function guideFaqsForSpec(guide: ResolvedProgrammeGuide | null, pageSpecName: string): { q: string; a: string }[] {
  if (!guide?.faqs) return []
  const others = (guide.specialisations?.items ?? []).map(s => s.name).filter(n => normaliseSpecName(n) !== normaliseSpecName(pageSpecName))
  return guide.faqs.items
    .filter(f => !others.some(n => (f.q + ' ' + f.a).toLowerCase().includes(n.toLowerCase())))
    .map(f => ({ q: f.q, a: f.a }))
}

/**
 * True when the guide's sourced learning section says the programme has live
 * sessions (BCA final QA N2, 2026-12-03). A guide with no learning section, or
 * one that says there are no live classes, does not back the line.
 */
export function guideBacksLiveSessions(guide: ResolvedProgrammeGuide | null): boolean {
  const l = guide?.learning
  if (!l) return false
  const t = [l.text ?? '', ...l.items].join(' ')
  return /\blive\b/i.test(t) && !/\bno live\b/i.test(t)
}

// ── Profile programmes.<KEY>.eligibility ──────────────────────────────────────

/** A value a writer left as a placeholder ("NOT FOUND in page text", "not stated"). */
const PLACEHOLDER_RE = /\bnot\s+(?:found|stated|published|available|mentioned)\b|^n\/?a$|^none$|^unknown$/i

export interface ProfileEligibility { text: string; domains: string[]; checkedOnText: string }

/**
 * Pure check of a profile's programmes.<KEY>.eligibility for the programme
 * pages. The profile validator does not render eligibility
 * (lib/university-profiles.ts), so this is the only gate on it: a value, not a
 * placeholder, passing the guide text rules (which include the profile
 * reviewer-note rule), with a source on an official domain for the university.
 */
export function validateProfileEligibility(
  raw: { value?: unknown; source?: unknown } | null | undefined,
  allowedDomains: string[],
  extraRegulators: string[] = [],
): { value: string; source: string } | { problem: string } | null {
  if (raw == null) return null
  const value = clean(raw.value)
  if (!value) return null
  if (PLACEHOLDER_RE.test(value)) return { problem: `placeholder value "${value}"` }
  const bad = guideTextProblem(value, 2)
  if (bad) return { problem: bad }
  if (!isUrl(raw.source)) return { problem: 'no source URL' }
  const host = sourceDomain(raw.source.trim())
  if (!host) return { problem: 'source is not a valid URL' }
  if (!isAllowedSourceHost(host, allowedDomains, extraRegulators)) return { problem: `source domain ${host} is not an official domain for this university` }
  return { value, source: raw.source.trim() }
}

/**
 * The profile's sourced eligibility for one programme key ('bca', 'mca'), or
 * null. Build time, server only.
 */
export function readProfileEligibility(id: string, programKey: string, allowedDomains: () => string[], extraRegulators: string[] = [], field: 'eligibility' | 'examMode' = 'eligibility'): ProfileEligibility | null {
  let out: ProfileEligibility | null = null
  if (/^[a-z0-9-]+$/.test(id)) {
    const file = path.join(PROFILE_DIR, `${id}.json`)
    if (fs.existsSync(file)) {
      let raw: { checkedOn?: unknown; programmes?: Record<string, { eligibility?: { value?: unknown; source?: unknown } | null; examMode?: { value?: unknown; source?: unknown } | null } | null> | null } | null = null
      try { raw = JSON.parse(fs.readFileSync(file, 'utf-8')) } catch { raw = null }
      const progs = raw?.programmes && typeof raw.programmes === 'object' ? raw.programmes : {}
      const key = Object.keys(progs).find(k => k.toLowerCase().replace(/[^a-z0-9]/g, '') === programKey)
      const checked = typeof raw?.checkedOn === 'string' ? dateText(raw.checkedOn) : null
      const v = key ? validateProfileEligibility(progs[key]?.[field], allowedDomains(), extraRegulators) : null
      if (v && 'value' in v && checked) out = { text: v.value, domains: domainsOf([v.source]), checkedOnText: checked }
    }
  }
  return out
}
