// lib/university-profiles.ts
//
// Official-site profile data for /universities/{id} and its programme hubs.
//
// Source files: data/university-profiles/<id>.json. Each one is a reviewed copy
// of a scraper sheet in audits/verify/profiles/<id>.json (schema: the 28 Nov
// 2026 profile scrape brief) plus an optional `copy` object of short prose
// paragraphs: { intro, usps, learning, career, faculty }.
//
// With no file for a university, getUniversityProfile() returns null and every
// page renders exactly as it did before this module existed.
//
// Read at build time with fs, like lib/data/page-content.ts. Server-only: the
// profile page and UniProgramBody call it and pass the result down as props.
//
// Validation is deliberately lossy. The page must never print a fee from this
// data (fees are hand-set in lib/data.ts and lib/fee-plans.ts), so any item
// whose text looks like a fee is dropped, as is any item with no source URL.
// scripts/check-university-profiles.mjs runs the same validator and BLOCKS a
// commit that would rely on the dropping, so a dropped item is a data bug to
// fix, not a silent feature.
import fs from 'fs'
import path from 'path'
import { getUniversityById } from './data'

// ── Raw schema (what the scraper and reviewer write) ──────────────────────────

export interface ProfileSourced { value?: string | null; source?: string | null }
export interface ProfileClaim { claim?: string | null; excerpt?: string | null; source?: string | null; kind?: string | null }
export interface ProfilePerson { name?: string | null; designation?: string | null; qualification?: string | null; area?: string | null; programme?: string | null; source?: string | null }
export interface ProfileRecognition { name?: string | null; value?: string | null; source?: string | null; regulatorCheck?: string | null }
export interface ProfilePartner { name?: string | null; what?: string | null; source?: string | null }
export interface ProfileProgramme {
  pageUrl?: string | null
  highlights?: ProfileClaim[] | null
  curriculum?: ProfileClaim[] | null
  eligibility?: ProfileSourced | null
  duration?: ProfileSourced | null
  examMode?: ProfileSourced | null
  careerSupport?: ProfileClaim[] | null
  /** Writer prose: a 2-3 sentence programme intro, the lead of "Programme highlights". */
  copy?: string | null
  /** Date this programme block was checked, when later than the file-level checkedOn. */
  checkedOn?: string | null
}
export interface ProfileCopy { intro?: string | null; usps?: string | null; learning?: string | null; career?: string | null; faculty?: string | null }

export interface RawUniversityProfile {
  id: string
  checkedOn: string
  officialSite?: string | null
  onlinePortal?: string | null
  portalOfficialEvidence?: string | null
  established?: ProfileSourced | null
  type?: ProfileSourced | null
  campus?: { city?: string | null; state?: string | null; source?: string | null } | null
  leadership?: ProfilePerson[] | null
  faculty?: ProfilePerson[] | null
  learning?: ProfileClaim[] | null
  careerSupport?: ProfileClaim[] | null
  usps?: ProfileClaim[] | null
  recognitions?: ProfileRecognition[] | null
  partners?: ProfilePartner[] | null
  programmes?: Record<string, ProfileProgramme> | null
  blocked?: unknown
  conflictsWithOurSite?: unknown
  notes?: string | null
  copy?: ProfileCopy | null
}

// ── Resolved shape (what the pages render). Plain JSON, safe to pass to a client component.

export interface ResolvedClaim { text: string; universityClaim: boolean; source: string }
export interface ResolvedPerson { name: string; designation: string | null; qualification: string | null; area: string | null; source: string }
export interface ResolvedRecognition { name: string; value: string | null; source: string }
export interface ResolvedPartner { name: string; what: string | null; source: string }
export interface ResolvedProgramme { copy: string | null; highlights: ResolvedClaim[]; curriculum: ResolvedClaim[]; careerSupport: ResolvedClaim[]; sourceDomains: string[]; checkedOnText: string }
export interface ResolvedCopy { intro: string | null; usps: string | null; learning: string | null; career: string | null; faculty: string | null }

export interface ResolvedUniversityProfile {
  id: string
  checkedOn: string
  checkedOnText: string
  usps: ResolvedClaim[]
  learning: ResolvedClaim[]
  careerSupport: ResolvedClaim[]
  people: ResolvedPerson[]
  recognitions: ResolvedRecognition[]
  partners: ResolvedPartner[]
  programmes: Record<string, ResolvedProgramme>
  copy: ResolvedCopy
  /** Source domains behind the university-level sections, plain text. */
  sourceDomains: string[]
}

// ── Rules ─────────────────────────────────────────────────────────────────────

// A fee in any of the forms the site has seen: a ₹ or Rs or INR amount, a lakh
// figure, or the words fee, EMI, instalment, payment plan. Salary-looking lakh
// figures are dropped too; that is the safe side for an unreviewed number.
const FEE_RE = /₹|\bRs\.?\s*\d|\bINR\s*\d|\d\s*(?:lakhs?|lacs?|L)\b|\bfees?\b|\bEMIs?\b|\binstal+ments?\b|\bpayment plans?\b/i
// No visible links to official sites: a URL or bare domain in rendered text.
// Three or more characters before the dot so "B.Com" and "M.Com" are not domains.
const URL_RE = /https?:\/\/|www\.|\b[a-z0-9-]{3,}\.(?:com|in|edu|org|net)(?:\.in)?\b/i
// House style.
const EM_DASH_RE = /[\u2013\u2014]/
const FILLER_RE = /\b(delve|comprehensive|testament|pivotal|landscape|navigate|robust|holistic|seamless|synergy|unlock|showcase|journey|realm)\b|in today's rapidly evolving|it is important to note|in conclusion/i
// NAAC, NIRF and UGC-DEB already render from lib/data.ts (the Supabase-checked
// record) in ApprovalBadges. A second, scraped copy on the same page can only
// disagree with it, so those recognitions are never rendered from here.
const REGULATOR_NAME_RE = /\b(AICTE|NAAC|NIRF|UGC|DEB)\b/i
// Every rule below runs on norm(t), never on the raw string (QA rerun 3,
// 2026-12-02). NFKC folds fullwidth letters and digits (fullwidth AICTE, a
// fullwidth #1) to ASCII; removing \p{Cf} drops soft hyphens, zero-width
// characters, the word joiner and the BOM, so AICTE split by a zero-width space
// is read as AICTE. Cyrillic and Greek letters then fail outright (SCRIPT_RE in
// textProblem), because a homoglyph A survives NFKC. Devanagari and curly quotes
// are untouched. The full NAAC name becomes NAAC so the NAAC rules see it.
// Built with new RegExp: the app tsconfig target rejects the u flag on a literal.
const FORMAT_CHAR_RE = new RegExp('\\p{Cf}', 'gu')
function norm(t: string): string {
  return t.normalize('NFKC').replace(FORMAT_CHAR_RE, '').replace(/National Assessment and Accreditation Council/gi, 'NAAC')
}
const SCRIPT_RE = new RegExp('[\\p{Script=Cyrillic}\\p{Script=Greek}]', 'u')
// Rankings and accreditor or recognition-body names, in ANY rendered text. QA
// (audits/qa/2026-12-02-profile-enrichment-premerge.md) found 31 universities
// rendering QS, THE, AACSB, WASC, IoE, NIRF, Outlook-ICARE, I-Gauge, WES and
// IACBE claims that no regulator check confirmed. Acronyms are case-sensitive so
// "the", "outlook" and "Ambala" do not match; checked against all 103 files.
const RANK_RE = /\b(QS|THE|AACSB|WASC|AMBA|EQUIS|NIRF|ICARE|ACBSP|IACBE|WES|Outlook|OUTLOOK)\b|Times Higher|I-?Gauge|\b[Rr]ank(?:s|ed|ings?)?\b/
// Multi-word ranking names and "number one" forms in ANY case, with hyphens,
// dots or spaces inside: India Today, Institution(s) of Eminence, I-o-E, IOE,
// I.o.E., #1, #1st, number-1. Any leftover "eminence" fails too.
const RANK_CI_RE = /india[\s-]*today|institutions?[\s-]+of[\s-]+eminence|\bI[\s.-]?o[\s.-]?E\b|\beminence\b|(?:#|\bnumber)[\s-]*1(?:st)?\b/i
// "No. 1" (QA rerun 7): the English word "no" before a number is not a claim
// ("no 1-year exit", "no 1:1 mentoring", "no 1st-year internship"). So "No"
// must be capitalised or "no" must carry a dot, and the 1 must not run on
// into a hyphen, colon or slash. "No. 1" / "no. 1" after a numbering noun
// ("Paper No. 1", "Module No 1", "Form no. 1") is a numbering, not a claim
// (QA reruns 4, 5 and 7; "form" added in rerun 7 for "Form no. 1 of the kit").
const NO1_RE = /(?:\bNo\.?|\bno\.)\s?1(?:st)?\b(?![-:/])/g
const NUMBERING_NOUN_BEFORE_RE = /\b(?:paper|module|unit|course|semester|sem|term|part|section|block|volume|assignment|lab|case[\s-]+study|form)\s+$/i
// A dotless "no1" / "no 1" in any case is still a claim when an institution or
// programme noun follows ("no1 university", "no 1 online university", "the
// no1 choice"; QA rerun 7 follow-up). The numbering exemption applies here too,
// so "module no 1 online university systems" passes.
const NO1_NOUN_RE = /\bno\s?1\s+(?:online\s+)?(?:university|universities|institute|college|choice|brand|mba|programme|program|b-school)\b/gi
function no1Claim(t: string): boolean {
  for (const re of [NO1_RE, NO1_NOUN_RE]) {
    re.lastIndex = 0
    let m: RegExpExecArray | null
    while ((m = re.exec(t))) {
      if (!NUMBERING_NOUN_BEFORE_RE.test(t.slice(0, m.index))) return true
    }
  }
  return false
}
// A possessive or article before "No. 1" always fails ("India's No. 1",
// "the No 1", "a No. 1"), even after a numbering noun.
const NO1_POSSESSIVE_RE = /(?:'s|\bthe|\ban?)\s+no\.?[\s-]*1(?:st)?\b/i
// "No. 1" + an institution or choice noun (QA reruns 5 to 7). A lower-case
// "no" respects the numbering exemption ("module no 1 online university
// systems" passes, since it never reaches here). A capital "No" followed by a
// lower-case institution noun is claim styling, not a title, so "Term No 1
// online university in the state" still fails; Title Case syllabus titles
// ("Unit No. 1 Online University Systems") pass.
const NO1_CLAIM_RE = /\bNo\.?[\s-]*1(?:st)?\s+(?:(?:online|private|state|deemed|central)\s+)*(?:universit(?:y|ies)|institutes?|institutions?|colleges?|schools?|b-schools?|choice|providers?|destination|brand)\b/
// Placement and rating claims with no "rank" word (QA rerun 4): "Placed 12th",
// "positioned 3rd", "ranked 5th", "Rated 4.5 stars", "secured 5th position".
const PLACED_RATED_RE = /\b(?:placed|positioned|ranked)\s+\d+(?:st|nd|rd|th)\b|\brated\s+\d(?:\.\d)?\s*(?:stars?|out\s+of|\/)|\b(?:secured|bagged|achieved|got)\s+(?:the\s+)?\d+(?:st|nd|rd|th)\s+(?:position|place|spot|rank)\b/i
// Letter grades (QA rerun 5): upper-case grade with a closing boundary, so
// "rated by learners" passes but "Rated AAA" and "RATED A++" fail. A lower-case
// grade fails only with a plus ("rated a+"), which no English word forms.
const RATED_GRADE_RE = /\b(?:rated|Rated|RATED)\s+[A-D]{1,3}\+*(?![a-z])/
const RATED_GRADE_PLUS_RE = /\brated\s+[a-d]{1,3}\++/i
// A score out of 5 or 10 is a rating claim only near rating or review wording,
// in either order, within 30 characters and no sentence break (QA rerun 6):
// "Learners rate the MBA 4.5/5", "a 4.2 out of 5 rating". QA rerun 7 added
// satisfaction, feedback, score and review-site names to the wording.
// Grading and syllabus counts pass: a score with an exempt noun (CGPA, marks,
// credits, electives, scale, range ...) within two words either side is not a
// rating, and nor is either end of a range ("from 1/5 to 5/5").
const SCORE_NUM_RE = /\b\d(?:\.\d)?\s*(?:out\s+of|\/)\s*(?:5|10)\b/g
const SCORE_WORD = String.raw`\b(?:rat(?:e|es|ed|ing|ings)|review(?:s|ed)?|stars?|scored\s+by|satisfaction|feedback|scores?|trustpilot|google|glassdoor|mouthshut|justdial)\b`
const SCORE_WORD_BEFORE_RE = new RegExp(SCORE_WORD + String.raw`[^.;!?]{0,30}$`, 'i')
const SCORE_WORD_AFTER_RE = new RegExp(String.raw`^[^.;!?]{0,30}?` + SCORE_WORD, 'i')
const SCORE_EXEMPT_NOUN = String.raw`(?:c?gpa|grade[\s-]+points?|marks?|credits?|electives?|modules?|courses?|papers?|attempts?|weeks?|scales?|ranges?)`
const SCORE_EXEMPT_BEFORE_RE = new RegExp(String.raw`\b` + SCORE_EXEMPT_NOUN + String.raw`\b\W*(?:\w+\W+){0,2}$`, 'i')
const SCORE_EXEMPT_AFTER_RE = new RegExp(String.raw`^\W*(?:\w+\W+){0,2}?` + SCORE_EXEMPT_NOUN + String.raw`\b`, 'i')
const SCORE_RANGE_BEFORE_RE = /\d\s*(?:(?:out\s+of|\/)\s*\d+)?\s+to\s+$/i
const SCORE_RANGE_AFTER_RE = /^\s+to\s+\d/i
function scoreClaim(t: string): boolean {
  SCORE_NUM_RE.lastIndex = 0
  let m: RegExpExecArray | null
  while ((m = SCORE_NUM_RE.exec(t))) {
    const before = t.slice(0, m.index)
    const after = t.slice(m.index + m[0].length)
    if (!SCORE_WORD_BEFORE_RE.test(before) && !SCORE_WORD_AFTER_RE.test(after)) continue
    if (SCORE_EXEMPT_BEFORE_RE.test(before) || SCORE_EXEMPT_AFTER_RE.test(after)) continue
    if (SCORE_RANGE_BEFORE_RE.test(before) || SCORE_RANGE_AFTER_RE.test(after)) continue
    return true
  }
  return false
}
// CLAUDE.md competitor blacklist: never cited, never named, in rendered text.
// Matched on a squashed copy (lower case, no spaces, hyphens or dots), so
// "College Dekho", "college-dekho" and "CollegeDekho" all fail. "Shiksha" is
// also an ordinary Hindi word, so named Hindi phrases that contain it (a
// university's own "Panchmukhi Shiksha" concept, government schemes) are
// removed before the squash; the brand on its own still fails.
// The squash runs per sentence, so it never joins words across a full stop
// ("management careers. 360-degree feedback", QA rerun 5).
const COMPETITORS = ['collegevidya', 'careers360', 'jaroeducation', 'padhaao', 'admissiondiy', 'kollegeapply', 'pwmedharthi', 'distanceeducation360', 'collegedekho']
// Four names are ordinary words when spaced ("online universities",
// "distance education school", "MBA distance education", IGNOU's "Samarth
// edu" platform). Squashing the spaces would block legitimate copy, so these
// match only when written joined, or joined by a hyphen, dot or underscore
// (the brand and domain forms).
const COMPETITOR_PHRASE_NAMES = ['distanceeducationschool', 'mbadistanceeducation', 'onlineuniversities', 'samarthedu']
// "Shiksha" is matched as a whole word on the unsquashed text (QA rerun 5), so
// "Shikshan" (Rayat Shikshan Sanstha, Lok Shikshan Mandal) passes. Named Hindi
// phrases that contain it are removed first; the brand on its own still fails.
const SHIKSHA_BRAND_RE = /\bshiksha(?:\.com)?\b/
const SHIKSHA_PHRASE_RE = /\b(?:panch[\s-]*mukhi|samagra|rashtriya|uchchatar|uchch)\s+shiksha\b|\bshiksha\s+(?:mantralaya|abhiyan|niti)\b/gi
function competitorNamed(t: string): string | null {
  const lower = t.replace(SHIKSHA_PHRASE_RE, ' ').toLowerCase()
  if (SHIKSHA_BRAND_RE.test(lower)) return 'shiksha'
  for (const sentence of lower.split(/[.!?;]\s+/)) {
    const squashed = sentence.replace(/[\s.\-_]/g, '')
    const joined = sentence.replace(/[.\-_]/g, '')
    const hit = COMPETITORS.find(c => squashed.includes(c)) ?? COMPETITOR_PHRASE_NAMES.find(c => joined.includes(c))
    if (hit) return hit
  }
  return null
}
// One university's legal name contains "Institution of Eminence". The portal
// uses it as a name (ace.snu.edu.in, checked 2026-12-02). The mask applies
// only in the shiv-nadar-university-online file, only to whole sentences that
// end "alumni status of Shiv Nadar Institution of Eminence." (case-sensitive),
// and only when EVERY sentence of the item is such a sentence. One extra
// sentence of any kind ("That Status came from the MoE in 2022.") leaves the
// whole item unmasked, so RANK_CI_RE fails it.
const LEGAL_NAME_ID = 'shiv-nadar-university-online'
const LEGAL_NAME_SENTENCE_RE = /^[^.;!?]*\balumni status of Shiv Nadar Institution of Eminence\.$/
const LEGAL_NAME = 'Shiv Nadar Institution of Eminence'
function maskLegalName(t: string): string {
  if (currentId !== LEGAL_NAME_ID) return t
  const sentences = t.split(/(?<=[.!?;])\s+/)
  if (!sentences.every(s => LEGAL_NAME_SENTENCE_RE.test(s))) return t
  return sentences.map(s => s.replace(LEGAL_NAME, 'the university')).join(' ')
}
// Accreditor and approval-body claims (QA rerun 2026-12-02): AICTE, NBA, SAQS
// and ACCA as an accreditor. Each fails in rendered text unless a
// recognition naming that body carries regulatorCheck MATCH (see backedBodies).
// ACCA as a qualification or partner ("prepares for ACCA papers") is not a claim.
const ACCREDITOR_RULES: { body: string; text: RegExp; name: RegExp }[] = [
  { body: 'AICTE', text: /\bAICTE\b|\bA\.I\.C\.T\.E\b|All India Council (?:for|of) Technical Education/i, name: /\bAICTE\b|\bA\.I\.C\.T\.E\b|All India Council (?:for|of) Technical Education/i },
  { body: 'NBA', text: /\bNBA\b|National Board of Accreditation/i, name: /\bNBA\b|National Board of Accreditation/i },
  { body: 'SAQS', text: /\bSAQS\b|South Asian Quality Assurance/i, name: /\bSAQS\b|South Asian Quality Assurance/i },
  { body: 'ACCA', text: /\bACCA[\s-]*(?:accredited|accreditation|approved|recogni[sz]ed|recognition|endorsed|endorsement)\b|\b(?:accredited|approved|recogni[sz]ed|endorsed)\s+by\s+(?:the\s+)?ACCA\b/i, name: /\bACCA\b/i },
]
// India Today is a magazine ranking, not an accreditor, so it sits in RANK_CI_RE
// above and no recognition can back it (same as a MATCH QS row).
// "Accredited" in a sentence that does not name NAAC is an accreditor claim too.
const ACCREDITED_RE = /\baccredit(?:ed|ation|s)?\b/i
// Superlatives (house style), salary claims and internal reviewer notes.
// "top up" / "top-up" (credits, a degree) is not a superlative (QA rerun 4).
const TOP_BEST_RE = /\b(?:top(?![\s-]?up\b)|best)\b/i
// "Leading", "renowned" style superlatives. "leading to" (a degree) is a route,
// not praise; "1st semester" is a term, but "1st choice" is a claim.
const SUPERLATIVE_RE = /\b(?:leading(?!\s+to\b)|renowned|eminent|prestigious|reputed|premier|world[\s-]?class|finest|foremost|acclaimed|esteemed|elite|unparalleled|unmatched|coveted|largest|pioneer(?:s|ing)?|number[\s-]+one|numero[\s-]+uno|(?:1st|first)[\s-]+choice|biggest|greatest|highest[\s-]+(?:rated|ranked|number|placement|package)|most[\s-]+trusted|unrivall?ed|second[\s-]+to[\s-]+none|award[\s-]+winning)\b/i
// "highest" alone is ordinary copy ("highest qualification", "highest marks"),
// so only the claim forms above fail (QA rerun 5).
// Record claims are superlatives even when attributed (QA round 7, Hindustan
// "International Book of Records entry for most online lessons completed").
// "recorded lectures", "records for exams" and "a record for each learner" stay
// legal, so "record" fails only as "record for the most" or a named record
// form (QA rerun 6). "Most learners completed the
// MBA" is a plain statement; "(for) the most ... completed" and "most ...
// completed in a day" are record claims (QA rerun 5).
const RECORD_CLAIM_RE = /\bbook[\s-]+of[\s-]+records?\b|\b(?:limca|guinness)\b|\brecords?\s+for\s+(?:the\s+)?most\b|\bworld[\s-]+records?\b|\brecord[\s-]+(?:breaking|breaker|holders?|holding|setting|setter)\b|\b(?:the|for)\s+most\s+(?:[a-z]+[\s-]+){1,4}completed\b|\bmost\s+(?:[a-z]+[\s-]+){1,4}completed\s+(?:in\s+(?:a|an|one|a\s+single)\s+(?:day|week|month|year|hour|session|semester)|ever)\b/i
// A NAAC sentence may credit NAAC only. Captured tokens count as a second
// accreditor only when they look like a body: an all-caps acronym, or a phrase
// with a body noun. "Karnataka", "JAIN runs" and "the University Grants
// Commission lists it" are not accreditor claims (QA rerun 3 false positives).
// UGC and DEB are the regulator; a MATCH-backed body passes.
const BODY_NOUN_RE = /\b(?:Accreditation|Board|Council|Agency|Organi[sz]ation|Association|Commission|Society|Service|Bureau|Authority|Network|Institute|Alliance|Federation|System)\b/
const TOKEN = String.raw`([A-Za-z][\w&-]*(?:\s+(?:of|for|and|[A-Z][\w-]*))*)`
const NAAC_CHAIN_RES: { re: RegExp; anyToken: boolean }[] = [
  // "accredited by X" / "accreditation from the X"
  { re: new RegExp(String.raw`\b[Aa]ccredit\w*\s+(?:by|from)\s+(?:the\s+)?` + TOKEN, 'g'), anyToken: false },
  // "NAAC ... and X" / "plus X" / "also X", close to NAAC
  { re: new RegExp(String.raw`\bNAAC\b[^.;,]{0,25}?\s(?:and|&|plus|also)\s+(?:by\s+|from\s+)?(?:the\s+)?` + TOKEN, 'g'), anyToken: false },
  // a list after a comma: ", AMDISA and ABET", ", AMDISA too", ", also IACBE"
  { re: new RegExp(String.raw`,\s*(?:and\s+|also\s+)?(?:by\s+|from\s+)?(?:the\s+)?` + TOKEN + String.raw`(?=\s*(?:,|\.|;|\(|\)|$|\band\b|\btoo\b|\balso\b))`, 'g'), anyToken: false },
  // "and by X" / "and from X": any token at all, in any case ("and by amdisa")
  { re: /\band\s+(?:by|from)\s+(?:the\s+)?([\w&-]+)/gi, anyToken: true },
  // "AMDISA-accredited", "ABET accredited"
  { re: /\b([A-Z][A-Z&]{1,})[\s-]+accredit/g, anyToken: false },
]
// Programme names in a list ("its online MBA, MCA, BBA, BCA and MA") are not bodies.
const PROGRAMME_ACRONYM_RE = /^(?:MBA|MCA|BBA|BCA|BA|MA|BSC|MSC|BCOM|MCOM|PGDM|PGDBA|PHD|BTECH|MTECH|LLB|LLM|BED|MED|UG|PG)$/i
function naacSentenceAccreditorProblem(sentence: string): string | null {
  const s = sentence.replace(/University Grants Commission/g, 'UGC')
  const allowed = (b: string) => /^(?:NAAC|UGC|DEB|UGC-DEB)$/i.test(b) || ACCREDITOR_RULES.some(r => backedBodies.has(r.body) && r.name.test(b))
  const looksLikeBody = (b: string) => {
    const first = b.split(/\s+/)[0]
    if (PROGRAMME_ACRONYM_RE.test(first)) return false
    return /^[A-Z][A-Z&-]{1,}$/.test(first) || BODY_NOUN_RE.test(b)
  }
  if ((s.match(/accredit/gi) || []).length > 1) return 'a NAAC sentence says "accredited" twice, so it names a second accreditor'
  for (const { re, anyToken } of NAAC_CHAIN_RES) for (const m of Array.from(s.matchAll(re))) {
    const tok = m[1].trim()
    const first = tok.split(/\s+/)[0]
    if (allowed(first) || allowed(tok)) continue
    if (anyToken || looksLikeBody(tok)) return `a NAAC sentence also credits ${tok} as an accreditor, and no MATCH recognition backs it`
  }
  return null
}
const SALARY_RE = /\b(salar(?:y|ies)|hikes?)\b/i
const REVIEWER_NOTE_RE = /verify sheet|\bnot opened\b|\bnot read\b|\btitle only\b|\bsee top-level\b|\basterisk(?:ed)?\b|\bnot repeated\b|\bnot verified\b|\bper the (?:prior|earlier)\b|\bnot World\b|\bNOC linked\b|\bdegree not stated\b/i
// A NAAC grade token next to "NAAC" (either order).
const NAAC_GRADE_AFTER = /NAAC[^.;]{0,30}?(?<![\w+])(A\+\+|A\+|A|B\+\+|B\+|B|C)(?![\w+])/g
const NAAC_GRADE_BEFORE = /(?<![\w+])(A\+\+|A\+|B\+\+|B\+)(?![\w+])[^.;]{0,30}?NAAC/g
// A marketing count in copy prose ("450+ partners", "over 1,700 modules") must
// carry an attribution in the same sentence. QA found six stated as plain fact.
// "10+2" is an eligibility, not a count; durations ("over 24 months") are not
// counts either. Percentages are left out: most are assessment weightings.
const COPY_COUNT_RE = /\d[\d,]*\s?\+(?!\s?\d)|\b(?:over|more than)\s+\d[\d,]*(?![\d,])(?!\s*(?:months?|weeks?|days?|semesters?)\b)/i
const ATTRIBUTION_RE = /\b(?:states?|stated|says?|said|reports?|claims?|advertises|lists|describes|cites|puts|account|count|according|calls|pitches|points)\b/i

// The university's NAAC grade in lib/data.ts, set for the duration of one
// validateUniversityProfile call. Profile text may state a NAAC grade only when
// it equals this; with none on record, profile text may not mention NAAC at all,
// because the approvals block on the same page shows no grade (QA section 5).
let recordNaac: string | null = null
// Accreditor bodies backed by a recognition with regulatorCheck MATCH, set per
// validateUniversityProfile call like recordNaac.
let backedBodies: Set<string> = new Set()
// The profile id being validated; the Shiv Nadar name mask applies only there.
let currentId: string | null = null

export type ProfileProblem = { path: string; reason: string }

function isSource(s: unknown): s is string {
  return typeof s === 'string' && /^https?:\/\/[^\s/]+\.[^\s/]+/i.test(s.trim())
}

// confirmedRow: a recognition row that already passed regulatorCheck MATCH. Its
// own name may be an accreditation body ("National Board of Accreditation").
function textProblem(raw: string, confirmedRow = false): string | null {
  const t = norm(raw)
  if (SCRIPT_RE.test(t)) return 'contains a Cyrillic or Greek letter (possible homoglyph)'
  if (FEE_RE.test(t)) return 'looks like a fee (₹/Rs/INR/lakh amount or fee/EMI/instalment wording)'
  if (URL_RE.test(t)) return 'contains a URL or domain'
  if (EM_DASH_RE.test(t)) return 'contains an em dash'
  if (FILLER_RE.test(t)) return 'contains a house-style filler word'
  const unmasked = maskLegalName(t)
  if (RANK_RE.test(unmasked) || RANK_CI_RE.test(unmasked) || no1Claim(unmasked) || NO1_POSSESSIVE_RE.test(unmasked) || NO1_CLAIM_RE.test(unmasked) || PLACED_RATED_RE.test(unmasked) || RATED_GRADE_RE.test(unmasked) || RATED_GRADE_PLUS_RE.test(unmasked) || scoreClaim(unmasked)) return 'mentions a ranking or an accreditor (QS, THE, AACSB, NIRF, IoE, WES, India Today, rank, No. 1, placed 12th, rated A+ ...)'
  const competitor = competitorNamed(t)
  if (competitor) return `names a blacklisted competitor (${competitor})`
  for (const r of ACCREDITOR_RULES) {
    if (r.text.test(t) && !backedBodies.has(r.body)) return `names ${r.body} as an accreditor or approver, and no recognition with regulatorCheck MATCH backs it`
  }
  if (!confirmedRow) for (const sentence of t.split(/(?<=[.!?;])\s+/)) {
    if (!ACCREDITED_RE.test(sentence)) continue
    if (/\bNAAC\b/i.test(sentence)) {
      const bad = naacSentenceAccreditorProblem(sentence)
      if (bad) return bad
      continue
    }
    if (ACCREDITOR_RULES.some(r => backedBodies.has(r.body) && r.name.test(sentence))) continue
    return 'says "accredited" outside a NAAC statement or a MATCH-backed accreditor'
  }
  if (TOP_BEST_RE.test(t)) return 'uses top/best wording'
  if (SUPERLATIVE_RE.test(t)) return 'uses a superlative (leading, renowned, reputed, largest, pioneer, number one ...)'
  if (RECORD_CLAIM_RE.test(t)) return 'claims a record (Book of Records, Limca, Guinness, world record, record for the most, most ... completed)'
  if (SALARY_RE.test(t)) return 'mentions salary or a hike'
  if (REVIEWER_NOTE_RE.test(t)) return 'contains an internal reviewer note'
  return naacProblem(t)
}

// t is already norm()-ed by textProblem, so a fullwidth or zero-width-split NAAC
// is read as NAAC and its grade is compared with lib/data.ts.
function naacProblem(t: string): string | null {
  if (!/\bNAAC\b/i.test(t)) return null
  if (!recordNaac) return 'mentions NAAC but lib/data.ts has no NAAC grade for this university'
  // Array.from, not spread: the app tsconfig target does not iterate matchAll.
  const grades = Array.from(t.matchAll(NAAC_GRADE_AFTER)).concat(Array.from(t.matchAll(NAAC_GRADE_BEFORE))).map(m => m[1])
  const wrong = grades.find(g => g !== recordNaac)
  return wrong ? `states NAAC ${wrong} but lib/data.ts has ${recordNaac}` : null
}

/**
 * BCA guides (lib/bca-guides.ts) reuse every text rule above with no per-file
 * context: no NAAC grade on record (so any NAAC mention fails), no
 * MATCH-backed accreditor (so AICTE, NBA, SAQS and "accredited" fail) and no
 * legal-name mask. The module-level context is saved and restored, so a call
 * in the middle of validateUniversityProfile cannot change its result.
 */
export function sharedProfileTextProblem(t: string): string | null {
  const saved = { recordNaac, backedBodies, currentId }
  recordNaac = null
  backedBodies = new Set()
  currentId = null
  try {
    return textProblem(t)
  } finally {
    recordNaac = saved.recordNaac
    backedBodies = saved.backedBodies
    currentId = saved.currentId
  }
}

/**
 * BCA guides: copyProblem (the text rules plus the attributed-count rule) with
 * the same context reset as sharedProfileTextProblem. QA 2026-12-02 F2: a guide
 * line "300+ recruiters hire from the programme" passed because the guide gate
 * ran textProblem only.
 */
export function sharedProfileCopyProblem(t: string): string | null {
  const saved = { recordNaac, backedBodies, currentId }
  recordNaac = null
  backedBodies = new Set()
  currentId = null
  try {
    return copyProblem(t)
  } finally {
    recordNaac = saved.recordNaac
    backedBodies = saved.backedBodies
    currentId = saved.currentId
  }
}

/** Copy prose: the text rules, plus every marketing count must be attributed. */
function copyProblem(t: string): string | null {
  const bad = textProblem(t)
  if (bad) return bad
  for (const sentence of t.split(/(?<=[.!?])\s+/)) {
    if (COPY_COUNT_RE.test(sentence) && !ATTRIBUTION_RE.test(sentence)) return `count without "the university states" attribution: "${sentence.slice(0, 80)}"`
  }
  return null
}

function clean(s: unknown): string | null {
  if (typeof s !== 'string') return null
  // JS \s includes U+FEFF, so a BOM inside a word ("Ind<BOM>ia") would turn
  // into a space here and dodge norm(). Drop it first; other \p{Cf} characters
  // are not \s and reach norm() intact.
  const t = s.replace(/﻿/g, '').replace(/\s+/g, ' ').trim()
  return t ? t : null
}

export function sourceDomain(url: string): string | null {
  try { return new URL(url).host.toLowerCase().replace(/^www\./, '') } catch { return null }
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

/** Digits in a career claim make it a number the university states about itself. */
function isUniversityClaim(kind: unknown, text: string): boolean {
  return kind === 'university-claim' || /\d/.test(text)
}

function claims(list: unknown, at: string, problems: ProfileProblem[], max = 8): ResolvedClaim[] {
  if (list == null) return []
  if (!Array.isArray(list)) { problems.push({ path: at, reason: 'not an array' }); return [] }
  const out: ResolvedClaim[] = []
  list.forEach((it: ProfileClaim, i) => {
    const p = `${at}[${i}]`
    const text = clean(it?.claim)
    if (!text) { problems.push({ path: p, reason: 'empty claim' }); return }
    if (!isSource(it?.source)) { problems.push({ path: p, reason: 'no source URL' }); return }
    // The excerpt is never rendered, but a fee in it means the item is about a fee.
    const bad = textProblem(text) ?? (clean(it?.excerpt) && FEE_RE.test(clean(it.excerpt)!) ? 'excerpt looks like a fee' : null)
    if (bad) { problems.push({ path: p, reason: bad }); return }
    out.push({ text, universityClaim: isUniversityClaim(it?.kind, text), source: it.source!.trim() })
  })
  if (out.length > max) problems.push({ path: at, reason: `more than ${max} items` })
  return out.slice(0, max)
}

function people(list: unknown, at: string, problems: ProfileProblem[]): ResolvedPerson[] {
  if (list == null) return []
  if (!Array.isArray(list)) { problems.push({ path: at, reason: 'not an array' }); return [] }
  const out: ResolvedPerson[] = []
  list.forEach((it: ProfilePerson, i) => {
    const p = `${at}[${i}]`
    const name = clean(it?.name)
    if (!name) { problems.push({ path: p, reason: 'empty name' }); return }
    if (!isSource(it?.source)) { problems.push({ path: p, reason: 'no source URL' }); return }
    const fields = { designation: clean(it?.designation), qualification: clean(it?.qualification), area: clean(it?.area) }
    const bad = [name, ...Object.values(fields)].map(v => (v ? textProblem(v) : null)).find(Boolean)
    if (bad) { problems.push({ path: p, reason: bad }); return }
    out.push({ name, ...fields, source: it.source!.trim() })
  })
  return out
}

/**
 * Validate a raw profile. Returns the renderable profile (invalid items dropped)
 * and every problem found. The check script fails on any problem; the loader
 * renders the cleaned profile and logs the problems.
 */
export function validateUniversityProfile(raw: unknown, expectedId?: string, ctx: { naac?: string | null } = {}): { profile: ResolvedUniversityProfile | null; problems: ProfileProblem[] } {
  recordNaac = ctx.naac || null
  backedBodies = new Set()
  // The file's own id (the check script passes the file name); falls back to the
  // id inside the JSON only when no expected id is given.
  currentId = expectedId ?? (raw && typeof raw === 'object' && typeof (raw as { id?: unknown }).id === 'string' ? (raw as { id: string }).id : null)
  const problems: ProfileProblem[] = []
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return { profile: null, problems: [{ path: '$', reason: 'not an object' }] }
  const r = raw as RawUniversityProfile
  // Only a recognition NAMED for the body, with a confirmed regulator check,
  // backs a claim about it. A MATCH on another row (say UGC-DEB) whose value
  // happens to mention AICTE does not.
  for (const it of Array.isArray(r.recognitions) ? r.recognitions : []) {
    if (it?.regulatorCheck !== 'MATCH' || !isSource(it?.source)) continue
    const name = clean(it?.name) ?? ''
    for (const rule of ACCREDITOR_RULES) if (rule.name.test(name)) backedBodies.add(rule.body)
  }
  if (typeof r.id !== 'string' || !r.id) problems.push({ path: 'id', reason: 'missing' })
  else if (expectedId && r.id !== expectedId) problems.push({ path: 'id', reason: `"${r.id}" does not match file name "${expectedId}"` })
  const checkedOnText = typeof r.checkedOn === 'string' ? dateText(r.checkedOn) : null
  if (!checkedOnText) problems.push({ path: 'checkedOn', reason: 'missing or not YYYY-MM-DD' })
  if (problems.length) return { profile: null, problems }

  const usps = claims(r.usps, 'usps', problems)
  const learning = claims(r.learning, 'learning', problems)
  const careerSupport = claims(r.careerSupport, 'careerSupport', problems)
  // Leadership first, then faculty; one list, deduped by name, at most 10.
  const allPeople = [...people(r.leadership, 'leadership', problems), ...people(r.faculty, 'faculty', problems)]
  const seenNames = new Set<string>()
  const peopleOut = allPeople.filter(pp => {
    const k = pp.name.toLowerCase()
    if (seenNames.has(k)) return false
    seenNames.add(k)
    return true
  })
  if (peopleOut.length > 10) problems.push({ path: 'faculty', reason: 'more than 10 people with leadership' })

  const recognitions: ResolvedRecognition[] = []
  if (r.recognitions != null && !Array.isArray(r.recognitions)) problems.push({ path: 'recognitions', reason: 'not an array' })
  ;(Array.isArray(r.recognitions) ? r.recognitions : []).forEach((it, i) => {
    const p = `recognitions[${i}]`
    const name = clean(it?.name)
    if (!name) { problems.push({ path: p, reason: 'empty name' }); return }
    if (!isSource(it?.source)) { problems.push({ path: p, reason: 'no source URL' }); return }
    // AICTE, NAAC, NIRF and UGC-DEB render from lib/data.ts (ApprovalBadges), never from here.
    if (REGULATOR_NAME_RE.test(name)) return
    // Anything else renders only when a regulator check confirmed it. QA found
    // all 114 rendered rows were NOT CHECKED, so the list was unconfirmed.
    if (it?.regulatorCheck !== 'MATCH') { problems.push({ path: p, reason: `regulatorCheck is ${it?.regulatorCheck ?? 'missing'}, not MATCH` }); return }
    const value = clean(it?.value)
    const bad = [name, value].map(v => (v ? textProblem(v, true) : null)).find(Boolean)
    if (bad) { problems.push({ path: p, reason: bad }); return }
    recognitions.push({ name, value, source: it.source!.trim() })
  })

  const partners: ResolvedPartner[] = []
  if (r.partners != null && !Array.isArray(r.partners)) problems.push({ path: 'partners', reason: 'not an array' })
  ;(Array.isArray(r.partners) ? r.partners : []).forEach((it, i) => {
    const p = `partners[${i}]`
    const name = clean(it?.name)
    if (!name) { problems.push({ path: p, reason: 'empty name' }); return }
    if (!isSource(it?.source)) { problems.push({ path: p, reason: 'no source URL' }); return }
    const what = clean(it?.what)
    const bad = [name, what].map(v => (v ? textProblem(v) : null)).find(Boolean)
    if (bad) { problems.push({ path: p, reason: bad }); return }
    partners.push({ name, what, source: it.source!.trim() })
  })

  const programmes: Record<string, ResolvedProgramme> = {}
  if (r.programmes != null && (typeof r.programmes !== 'object' || Array.isArray(r.programmes))) problems.push({ path: 'programmes', reason: 'not an object' })
  else for (const [key, pr] of Object.entries(r.programmes ?? {})) {
    const at = `programmes.${key}`
    const highlights = claims(pr?.highlights, `${at}.highlights`, problems)
    const curriculum = claims(pr?.curriculum, `${at}.curriculum`, problems)
    const career = claims(pr?.careerSupport, `${at}.careerSupport`, problems)
    let progCopy: string | null = null
    if (pr?.copy != null && typeof pr.copy !== 'string') problems.push({ path: `${at}.copy`, reason: 'not a string or null' })
    else {
      const t = clean(pr?.copy)
      const bad = t ? copyProblem(t) : null
      if (bad) problems.push({ path: `${at}.copy`, reason: bad })
      else progCopy = t
    }
    // A programme block loaded after the file date carries its own checkedOn,
    // so its "Sources checked on" note does not claim the older file date.
    let progDate: string | null = null
    if (pr?.checkedOn != null) {
      const d = typeof pr.checkedOn === 'string' ? dateText(pr.checkedOn) : null
      if (!d) problems.push({ path: `${at}.checkedOn`, reason: 'not YYYY-MM-DD' })
      else if (pr.checkedOn > new Date().toISOString().slice(0, 10)) problems.push({ path: `${at}.checkedOn`, reason: 'in the future' })
      else progDate = d
    }
    // eligibility, duration and examMode are not resolved here. MBA hubs print
    // eligibility, duration and exam mode from lib/data.ts, and two sources on
    // one page can disagree. That is not true for every programme: no BCA
    // record has a programme eligibility, so BCA pages read
    // programmes.BCA.eligibility through lib/bca-guides.ts
    // getBcaProfileEligibility (2 Dec 2026). Profile examMode is never printed:
    // a BCA exam mode comes only from data/bca-guides/<id>.json.
    if (progCopy || highlights.length || curriculum.length || career.length) {
      programmes[normaliseProgrammeKey(key)] = {
        copy: progCopy, highlights, curriculum, careerSupport: career,
        sourceDomains: domainsOf([...highlights, ...curriculum, ...career].map(c => c.source)),
        checkedOnText: progDate ?? checkedOnText!,
      }
    }
  }

  const copy: ResolvedCopy = { intro: null, usps: null, learning: null, career: null, faculty: null }
  if (r.copy != null) {
    if (typeof r.copy !== 'object' || Array.isArray(r.copy)) problems.push({ path: 'copy', reason: 'not an object' })
    else for (const k of Object.keys(copy) as (keyof ResolvedCopy)[]) {
      const t = clean(r.copy[k])
      if (!t) continue
      const bad = copyProblem(t)
      if (bad) { problems.push({ path: `copy.${k}`, reason: bad }); continue }
      copy[k] = t
    }
    for (const k of Object.keys(r.copy)) if (!(k in copy)) problems.push({ path: `copy.${k}`, reason: 'unknown copy field' })
  }

  const profile: ResolvedUniversityProfile = {
    id: r.id,
    checkedOn: r.checkedOn,
    checkedOnText: checkedOnText!,
    usps, learning, careerSupport,
    people: peopleOut.slice(0, 10),
    recognitions, partners, programmes, copy,
    sourceDomains: domainsOf([
      ...usps, ...learning, ...careerSupport, ...peopleOut.slice(0, 10), ...recognitions, ...partners,
    ].map(x => x.source)),
  }
  return { profile, problems }
}

/** "MBA", "B.Com", "b com", "M.Sc" all map to one key. */
export function normaliseProgrammeKey(k: string): string {
  return k.toLowerCase().replace(/[^a-z0-9]/g, '')
}

export function profileHasUniversitySections(p: ResolvedUniversityProfile): boolean {
  return !!(p.usps.length || p.learning.length || p.careerSupport.length || p.people.length || p.recognitions.length || p.partners.length)
}

// ── Loader ────────────────────────────────────────────────────────────────────

export const PROFILE_DIR = path.join(process.cwd(), 'data', 'university-profiles')
const cache = new Map<string, ResolvedUniversityProfile | null>()

export function getUniversityProfile(id: string): ResolvedUniversityProfile | null {
  if (cache.has(id)) return cache.get(id)!
  // Ids come from lib/data.ts, but never let one walk out of the directory.
  if (!/^[a-z0-9-]+$/.test(id)) { cache.set(id, null); return null }
  const file = path.join(PROFILE_DIR, `${id}.json`)
  if (!fs.existsSync(file)) { cache.set(id, null); return null }
  let raw: unknown
  try {
    raw = JSON.parse(fs.readFileSync(file, 'utf-8'))
  } catch (err) {
    // Fail the build: a silent null would hide a broken file (see the 35
    // page-content files in scripts/check-page-content-json.mjs).
    throw new Error(`university-profiles: ${id}.json is not valid JSON: ${err instanceof Error ? err.message : err}`)
  }
  const { profile, problems } = validateUniversityProfile(raw, id, { naac: getUniversityById(id)?.naac ?? null })
  if (problems.length) {
    console.warn(`[university-profiles] ${id}.json: ${problems.length} item(s) dropped or invalid: ${problems.map(p => `${p.path} (${p.reason})`).join('; ')}`)
  }
  cache.set(id, profile)
  return profile
}

export function getProgrammeProfile(id: string, program: string): ResolvedProgramme | null {
  const p = getUniversityProfile(id)
  return p?.programmes[normaliseProgrammeKey(program)] ?? null
}
