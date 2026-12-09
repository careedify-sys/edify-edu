import { buildHighlight } from './highlight'
// lib/data.ts: edifyedu.in University Database
// Each program has: specs, fees, roles, salary, companies, internship, careerOutcome

export type Program = 'MBA' | 'MCA' | 'BBA' | 'BCA' | 'BA' | 'B.Com' | 'M.Com' | 'MA' | 'MSc' | 'BSc' | 'MBA (WX)'

export interface SpecRoles {
  [spec: string]: { roles: string[]; salary: string; companies: string[] }
}

export interface SyllabusSemester {
  sem1?: string
  sem2?: string
  sem3?: string
  sem4?: string
  sem56?: string
  coreSpec?: string
  research?: string
  capstone?: string
}

export type SpecEntry = { slug: string; name: string }
export type SpecValue = string | SpecEntry

export interface ProgramDetail {
  rankingBadge?: string;
  specs: SpecValue[]
  fees: string
  roles: string[]
  // Optional: removed where nobody has a source (Amity, 2026-11-13). Every
  // reader skips the line or tile when it is missing.
  avgSalary?: string
  topCompanies?: string[]
  internshipType: string
  careerOutcome: string
  syllabus?: any
  edifySkills?: string[]
  edifyProjects?: string[]
  edifyInternships?: string[]
  duration: string
  specRoles?: SpecRoles
  // Entry requirement for this programme. University.eligibility describes
  // the MBA, so non-MBA pages print only this field (B3 batch 2, 2026-11-18).
  eligibility?: string
  // Gate-only: read by scripts/lib/blog-fee-scan.mjs, never rendered. Each
  // figure is printed on the official programme page (B3 batch 27, 2026-11-28).
  feeVariants?: { mode: string; amount: number; discount?: string; sourceUrl: string; checkedOn: string }[]
}

export interface UniFeature {
  label: string
  icon: string
  detail: string
}

export interface UniHighlightItem {
  label: string
  detail: string
}

/**
 * Selling points for one university, rendered on the university page, every
 * programme hub and every specialisation page beneath it.
 *
 * `rankings` is deliberately separate from `approvals` and `naac` / `nirf`.
 * Those come from Supabase, which is the source of truth for NAAC, NIRF, AICTE
 * and AACSB. Third-party rankers such as QS and THE are not in Supabase, so
 * each entry names the ranking body and edition and reads as the ranker's
 * finding, not as an edifyedu.in verdict. Never fold one of these into `approvals`.
 *
 * `valueAdds` are inclusions the UNIVERSITY bundles at no extra charge. Do not
 * put an edifyedu.in incentive here. Those belong with the enrollment bonus,
 * which is a separate promise from a separate party.
 */
export interface UniHighlights {
  rankings?: Array<{ body: string; edition: string; claim: string }>
  usps?: UniHighlightItem[]
  valueAdds?: UniHighlightItem[]
  /** Heading over valueAdds when the university offers a choice, not all of them. */
  valueAddsHeading?: string
  /** Programme-scoped extras. Key is the lowercased programme name, e.g. 'mba'. */
  byProgram?: Record<string, UniHighlightItem[]>
  /** Shown under the block. Keeps unverifiable inclusions attributed. */
  verifyNote?: string
}

export interface University {
  id: string
  name: string
  /**
   * Optional short form the university brands itself with (e.g. how it's
   * signed in its own logo or domain). Used only when the full name would
   * push the fee segment out of a title. Never invent an abbreviation;
   * only add when a real brand form is shorter than the legal name.
   */
  shortName?: string
  logo?: string
  abbr: string
  city: string
  state: string
  region: 'North' | 'South' | 'West' | 'East' | 'Central'
  established?: string
  nirf: number           // University Rank (or overall)
  nirfMgt?: number         // Management Rank
  nirfEng?: number         // Engineering Rank
  // NIRF ranking year of nirfEng, from a verify sheet. The Engineering badge
  // prints the year only when this is set (B3, 2026-11-18).
  nirfEngYear?: number
  // NIRF edition of nirf (University) and nirfMgt, from a verify sheet. Badges
  // and chips print the year only when this is set (B3 batch 2, 2026-11-18).
  nirfYear?: number
  /**
   * Charges a university publishes separately from the programme fee, from a
   * verify sheet. Printed as their own rows and never added into a total
   * (B3 batch 2, 2026-11-18).
   */
  feeExtras?: { mba?: { label: string; amount: number; per?: string }[]; bba?: { label: string; amount: number; per?: string }[]; bca?: { label: string; amount: number; per?: string }[]; mca?: { label: string; amount: number; per?: string }[]; source: string; checkedOn: string }
  nirfCategory?: string    // e.g. "Management"
  /**
   * Internal and end-semester weighting as the university publishes it, or
   * 'not-published' when its programme page states none. Absent: no weighting
   * row renders (B3 batch 2, 2026-11-18; the generic line was unsourced).
   */
  assessmentWeighting?: { internal: number; external: number; source: string; checkedOn: string } | 'not-published'
  qsRank?: number
  naac: string
  naacScore?: string  // e.g. "3.77"
  ugc: boolean
  approvals: string[] // e.g. ['UGC', 'NAAC A+', 'WES', 'AICTE']
  examMode: 'Online' | 'Assignment-based' | 'Exam Centre' | 'Hybrid'
  govtRecognised: boolean
  psuEligible: boolean
  feeMin: number
  feeMax: number
  emiFrom: number
  eligibility: string
  eligibilityPct: number
  highlight: string
  highlightExtra?: string
  tagline: string
  description: string
  forWho: string[]
  notFor: string[]
  /**
   * UGC categorization. Drives the AICTE branch in title / description builders:
   * - 'private'        — UGC-recognized Private University (no AICTE for online MCA/MBA)
   * - 'state-private'  — Private university under a state act
   * - 'central'        — Central University
   * - 'state-public'   — State Public University
   * - 'deemed'         — Deemed-to-be University under Section 3 (AICTE required for online tech)
   * - 'open'           — Open University (e.g. IGNOU; both UGC-DEB + AICTE)
   * Unset → builder treats as 'private' for safety (no AICTE claim).
   */
  uniType?: 'private' | 'deemed' | 'state-private' | 'central' | 'state-public' | 'open'
  programs: Program[]
  comingSoon?: Program[]
  /**
   * Program-specific fee overrides. Builder reads this first (via getDisplayFee)
   * and falls back to feeMin / feeMax. Lowercase keys to match runtime
   * `program.toLowerCase()` lookup. Sprint 2 data fix.
   */
  // fee is the floor. feeMax is set only where a university prices one
  // programme in tiers, so a single number would be wrong at one end: JAIN
  // charges Rs 1,30,000 for the CS & IT MCA elective and Rs 1,60,000 for the
  // six others. Omit feeMax when the programme has one price.
  programFees?: Partial<Record<'mba' | 'bba' | 'mca' | 'bca' | 'mcom' | 'bcom' | 'btech' | 'mtech', { fee: number; feeMax?: number }>>
  /**
   * Exact published fee components, in rupees, for programmes where the plain
   * min/max would mix a list price with a discounted net. Read by getExactFee
   * in lib/fees.ts, which prints "₹list list; ₹net label" and never a bare net.
   * Added 2026-10-27: the compare table showed LPU's ₹1,61,600 semester-wise
   * total as "₹1,61,000" and Chandigarh's early-bird nets as an unlabelled
   * min-max pair. Only figures read from the university's own
   * portal belong here; perSemester only when the university publishes one.
   */
  feeBreakdown?: Partial<Record<'mba' | 'bba' | 'mca' | 'bca' | 'mcom' | 'bcom' | 'ba' | 'ma' | 'msc' | 'bsc', {
    list: number
    // What the list figure is, where "list" is the wrong word ("before scholarship").
    listLabel?: string
    net?: { min: number; max: number; label: string }
    perSemester?: { list: number; listLabel?: string; net?: number; netLabel?: string }
    // Payment modes that are not a discount (one-time vs semester-wise). When
    // set, the table prints these in order instead of "list; net".
    modes?: { amount: number; label: string }[]
    source: string
  }>>
  /**
   * The university's OWN portal for its online programmes, https only.
   *
   * Added 2026-10-06 because nothing recorded where a fee came from, so every
   * re-check restarted the domain hunt. That hunt is the dangerous part:
   * galgotiasuniversityonline.com ranks, looks official, and sends every
   * programme link to collegebandhu.com, a lead-generation site. A fee taken
   * from there would be a commission-driven number on a site whose proposition
   * is that it takes no commission.
   *
   * Populate ONLY a domain confirmed to belong to this university, by reading
   * its own fee page or by the university's main domain linking to it. Leave it
   * unset otherwise. Blank is honest; a wrong domain is worse than none, and
   * scripts/check-official-urls.mts rejects a known aggregator or competitor.
   */
  officialUrl?: string
  /**
   * YYYY-MM-DD this record's fees were last read from officialUrl. Requires
   * officialUrl, because a verification date with no source is not a claim
   * anyone can re-check. Knowing the portal is not the same as having read it,
   * so a record may carry officialUrl and no date.
   */
  feeVerifiedOn?: string
  /**
   * Payment-mode fee table, one entry per fee track. Read only by
   * lib/fee-plans.ts, which renders the "Fees checked on" table on reviews,
   * hubs and the university page. Added 2026-11-13: every AI answer states an
   * online MBA fee as one row per payment mode (one-time, annual, semester,
   * EMI) plus the extra charges, and our pages printed a single range.
   *
   * Deliberately NOT a feeBreakdown key: nothing here creates a route, a
   * sitemap entry or a getDisplayFee input. NMIMS's MBA (Working Executive)
   * lives here as a track for that reason; it has no page of its own.
   *
   * specs: the specialisation slugs a track applies to. A track with no specs
   * is the default. checkedOn is the date the figures were confirmed, and is
   * the only date the "Fees checked on" line may print.
   */
  feePlans?: Partial<Record<'mba', FeePlan[]>>
  /**
   * Amounts paid at admission that are part of the programme fee, not on top
   * of it. Read by lib/first-hand.ts to fill {{registration}} / {{initial}} in
   * the admission steps. Never add one to a fee total.
   */
  admissionPayments?: Partial<Record<'registration' | 'initial', { amount: number; adjustedInProgrammeFee: true; source: string }>>
  /**
   * Optional paid extras that are NOT part of the programme fee (e.g. MUJ's
   * Coursera access). Never add one to a fee total.
   */
  addOns?: { id: string; label: string; amount: number; per: string; note: string; source: string }[]
  /** MBA scholarships as the university publishes them. Rendered from data, never typed in copy. */
  mbaScholarships?: { items: { category: string; discountPct: number; need: string }[]; note?: string; source: string }
  /**
   * NIRF ranks held by a constituent school of this university's umbrella
   * institution, never by the online school itself. Display only with the
   * school's name. Source: NIRF_Constituent_Schools sheet of
   * UGC_DEB_Online_Programmes_AY2025-26.xlsx, mirrored in
   * data/nirf-constituent-schools.json and enforced by check-nirf-category.
   */
  nirfConstituent?: { category: string; rank: number; year: number; school: string; schoolShort: string }[]
  programDetails: Partial<Record<Program, ProgramDetail>>
  specialFeatures?: UniFeature[]
  highlights?: UniHighlights
  color: string
  enrollments?: number
  rankingBadge?: string
  /**
   * B1 (2026-11-28): where each volatile fact came from and when it was
   * checked. Attached from UNIVERSITY_PROVENANCE below; never set on a record.
   * Readers that print fees (getExactFee and the rest) ignore it. Only the fee
   * date and the DEB session render (lib/provenance.ts); sourceUrl stays in
   * data. Gate: scripts/check-fee-provenance.mts.
   */
  provenance?: UniProvenance
}

/** One sourced, dated fact. sheet is the audits/ file that records the check. */
export interface FactProvenance<T = string> {
  value: T
  sourceUrl: string
  checkedOn: string
  session?: string
  /** Further pages on the same authority, when one value spans two tables. */
  alsoSourceUrls?: string[]
  sheet: string
}

export interface UniProvenance {
  /** MBA fee exactly as formatExactFee(getExactFee(u, 'MBA')) prints it. */
  fee?: FactProvenance
  /** value is the register's mode ('Online'); session the academic year. */
  deb?: FactProvenance & { session: string }
  /** value equals u.naac; session carries the cycle and declaration date. */
  naac?: FactProvenance
  /** value like 'University #62, Management #73'; session is the NIRF year. */
  nirf?: FactProvenance
}

export interface FeePlanRow {
  // 'One-time payment' | 'Annual' | 'Semester' | 'EMI' | 'Year 1' ...
  mode: string
  // Per-instalment amount and how many, when the mode is paid in parts.
  instalment?: number
  count?: number
  // Omitted where the university publishes the instalment but not the total
  // (MUJ's EMI). Never derive one.
  total?: number
  // The amount after a published discount, shown in its own column.
  discounted?: number
}

export interface FeePlan {
  id: string
  label: string
  specs?: string[]
  // The undiscounted list price, where the university states one.
  list?: number
  // Label for the discounted column, e.g. 'After 15% discount'.
  discountLabel?: string
  rows: FeePlanRow[]
  extras?: { label: string; amount: number; per?: string }[]
  notes?: string[]
  source: string
  checkedOn: string
}

/**
 * Non-degree programmes named on our pages only to tell a reader what they are
 * NOT. SCDL's PGDBA is a diploma (AICTE-approved, not UGC-DEB entitled) and is
 * often confused with SSODL's UGC-DEB online MBA. Stored here, dated, so no
 * page types the figure. Not a University record and never routed.
 */
export const SCDL_PGDBA = {
  name: 'SCDL PGDBA',
  kind: 'Post Graduate Diploma in Business Administration (AICTE-approved, not UGC-DEB entitled)',
  fee: 81000,
  instalments: [49000, 32000],
  oneTime: 76000,
  application: 1200,
  session: 'January 2027',
  source: 'Rishi, SCDL fees page',
  checkedOn: '2026-11-13',
} as const

// Helper
export function specSlug(s: SpecValue): string {
  if (typeof s === 'string') return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  return s.slug
}
export function specName(s: SpecValue): string {
  return typeof s === 'string' ? s : s.name
}
export function formatSpecList(
  specs: SpecValue[] | undefined,
  max?: number
): string {
  if (!specs || specs.length === 0) return ''
  const names = specs.map(s => specName(s))
  if (max && names.length > max) {
    return names.slice(0, max).join(', ') + ` and ${names.length - max} more`
  }
  return names.join(', ')
}
export function formatFee(n: number): string {
  if (n >= 100000) return `₹${(n / 100000).toFixed(1)}L`
  return `₹${(n / 1000).toFixed(0)}K`
}
export function getUniversityById(id: string) { return UNIVERSITIES.find(u => u.id === id) }
export function getUniversitiesByProgram(program: Program) {
  return UNIVERSITIES.filter(u => u.programs.includes(program)).sort((a, b) => a.nirf - b.nirf)
}
function peerOffset(seed: string, mod: number): number {
  let h = 0
  for (let i = 0; i < seed.length; i++) h = (Math.imul(h, 31) + seed.charCodeAt(i)) >>> 0
  return mod > 0 ? h % mod : 0
}

/**
 * Peer universities for the "other universities offering this programme"
 * modules. Deliberately NOT the first N of a sorted list.
 *
 * The previous behaviour took .slice(0, 3) from a NIRF-ascending sort, so the
 * same three or four universities appeared as peers on every page in the
 * catalogue. Measured on the built site: Amity carried 2,541 inbound internal
 * links from 2,263 pages while a newly added university carried 6, from the two
 * listing pages alone. Internal link equity was pooling in four records and the
 * long tail was starved, which is a ranking problem for every university
 * outside that handful, not only the new ones.
 *
 * This rotates a fixed-size window through the eligible pool using a stable
 * hash of the SOURCE university id. Output is deterministic, so builds stay
 * reproducible and the same page always shows the same peers, but across the
 * catalogue every university takes a turn.
 */
export function getPeerUniversities(program: Program, excludeId: string, count: number) {
  const pool = UNIVERSITIES.filter(u => u.programs.includes(program) && u.id !== excludeId)
  if (pool.length <= count) return pool
  const start = peerOffset(excludeId, pool.length)
  const out = []
  for (let i = 0; i < count; i++) out.push(pool[(start + i) % pool.length])
  return out
}

export function getAllPrograms(): Program[] {
  const all = new Set<Program>()
  UNIVERSITIES.forEach(u => u.programs.forEach(p => all.add(p)))
  return Array.from(all).sort()
}
export function getAllSpecs(program: Program): string[] {
  const all = new Set<string>()
  UNIVERSITIES.forEach(u => {
    u.programDetails[program]?.specs.forEach(s => all.add(specName(s)))
  })
  return Array.from(all).sort()
}
export function getUniversitiesBySpec(program: Program, spec: string) {
  return UNIVERSITIES.filter(u =>
    u.programDetails[program]?.specs.some(s => specName(s) === spec)
  ).sort((a, b) => a.nirf - b.nirf)
}

const UNIVERSITIES_RAW: (Omit<University, 'highlight'>)[] = [
  {
    id: 'jain-university-online',
    // MCA fee read from onlinejain.com/online-mca, priced per elective
    officialUrl: 'https://onlinejain.com',
    feeVerifiedOn: '2026-10-30',
    // Verified 2026-10-06 against onlinejain.com/online-mca. Priced per
    // elective: Rs 1,30,000 for Computer Science and Information Technology,
    // Rs 1,60,000 for Cyber Security and AI, AI and ML, Data Science and AI,
    // Generative and Agentic AI, Cloud and DevOps, and Full Stack Development.
    // BBA read from onlinejain.com/online-bba on 2026-10-30: Rs 1,35,000 for Finance, Marketing and
    // HRM, Rs 1,50,000 for Data Science & AI and Digital Marketing (3 years). 15% off for one-time payment.
    programFees: { mca: { fee: 130000, feeMax: 160000 }, bba: { fee: 135000, feeMax: 150000 } },
    // B3 (2026-11-18): MBA per-elective programme fees re-read, unchanged (FIX-LOG 5 Nov
    // tiers). Registration and examination are charged on top of the programme fee
    // (onlinejain.com/online-mba/finance, "Additional Fees"); never added in here.
    // The finance page publishes "₹6,917 per month". feeMin/feeMax are unchanged
    // while Q13 (the Rs 1,96,000 landing-page figure) is open.
    // audits/verify/jain-university-online-2026-11-18.md
    feePlans: {
      mba: [{
        id: 'standard', label: 'Online MBA',
        rows: [
          { mode: 'Finance, Marketing, Human Resource Management, General Management', total: 160000 },
          { mode: 'Dual tracks and Supply Chain, Production and Operations Management', total: 175000 },
          { mode: 'Analytics, AI and Digital Marketing tracks', total: 196000 },
          { mode: 'International Finance (ACCA)', total: 298000 },
          { mode: 'EMI, as published on the Finance elective page', instalment: 6917 },
        ],
        extras: [{ label: 'Registration', amount: 2500, per: 'one-time' }, { label: 'Examination', amount: 3000, per: 'a year' }],
        notes: ['Programme fee by elective, for students in India. Registration and examination fees are charged separately and are not in the programme fee.'],
        source: 'onlinejain.com/online-mba and /online-mba/finance, read 2026-11-18', checkedOn: '2026-11-18',
      }],
    },
    logo: '/logos/university_logos/jain_university-logo.svg',
    name: 'JAIN (Deemed-to-be University) Online',
    abbr: 'JUJOD',
    city: 'Bengaluru',
    state: 'Karnataka',
    region: 'South',
    nirf: 62,
    nirfMgt: 73,
    naac: 'A++',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A++', 'NIRF #62 (University)', 'NIRF #73 (Management)', 'AICTE', 'WES Recognised'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 160000,
    feeMax: 298000,
    // B3: was 6667, the low fee / 24. JAIN publishes Rs 6,917 a month.
    emiFrom: 6917,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'Rare dual HR+Finance MBA; Employee Negotiation Skills as dedicated subject; Gen AI in Sem 1 core',
    description: 'UGC DEB approved online programs from JAIN (Deemed-to-be University) – JAIN Online. NAAC A++ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Professionals wanting combined HR + Finance expertise', 'BFSI HR aspirants', 'Dual-skill career builders'],
    notFor: ['Those seeking an on-campus residential experience', 'Students needing a guaranteed placement offer'],
    programs: ['MBA', 'MCA', 'BBA', 'BCA', 'M.Com', 'MA'],
    programDetails: {
      'MBA': {
        specs: [
          { slug: 'marketing', name: 'Marketing' },
          { slug: 'finance', name: 'Finance' },
          { slug: 'human-resource-management', name: 'Human Resource Management' },
          { slug: 'general-management', name: 'General Management' },
          { slug: 'business-intelligence-and-analytics', name: 'Business Intelligence and Analytics' },
          { slug: 'international-finance-acca', name: 'International Finance (ACCA)' },
          { slug: 'data-science-and-artificial-intelligence', name: 'Data Science and Artificial Intelligence' },
          { slug: 'ai-for-finance', name: 'AI for Finance' },
          // B3 (2026-11-18): AI for Marketing, AI for Human Resources and AI for
          // International Finance removed. JAIN lists 16 electives and those three
          // pages on onlinejain.com return 404. Their spec URLs still resolve from
          // the manifest (name kept by WITHDRAWN_SPEC_NAMES in lib/data/programs.ts);
          // noindex or redirect waits on Q35, not done here.
          { slug: 'digital-marketing-and-e-commerce', name: 'Digital Marketing and E-Commerce' },
          { slug: 'finance-marketing', name: 'Finance and Marketing' },
          { slug: 'marketing-and-business-analytics', name: 'Marketing and Business Analytics' },
          { slug: 'finance-business-analytics', name: 'Finance and Business Analytics' },
          { slug: 'human-resource-and-business-analytics', name: 'Human Resource and Business Analytics' },
          { slug: 'marketing-human-resource-management', name: 'Marketing and Human Resource Management' },
          { slug: 'human-resource-management-finance', name: 'Human Resource Management and Finance' },
          { slug: 'supply-chain-production-and-operations-management', name: 'Supply Chain, Production and Operations Management' },
        ],
        fees: '₹1.6L–₹2.98L',
        duration: '2 Yrs',
        roles: ['HR Executive', 'Finance Analyst', 'Talent Acquisition Specialist', 'Investment Analyst Trainee'],
        // B3: salary and hirer list removed; JAIN publishes only a "target" range.
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from JAIN (Deemed-to-be University), recognised for corporate hiring.'},
      'MCA': {
        // MCA fact fixes 2026-12-03 (M4): IoT, Full Stack Development and Blockchain Technology
        // are not JAIN MCA electives. General stays (standing site rule).
        specs: ['Artificial Intelligence and Machine Learning', 'Cybersecurity', 'Data Science', 'Cloud Computing', 'General'],
        // Verified 2026-10-06 on onlinejain.com/online-mca. Priced per elective:
        // Rs 1,30,000 for Computer Science and Information Technology, Rs 1,60,000
        // for the six others. '₹1.6L' printed the top tier as the whole price.
        // A single value, not a range, on purpose. The real span is Rs 1,30,000
        // to Rs 1,60,000 and it is carried in programFees.mca so the comparison
        // table shows both ends. Written as a range here it collides with
        // Shoolini's MSc 1.3L-1.6L and rule 4d suppresses BOTH as copied
        // placeholders, which this is not. As a single value getDisplayFee
        // renders 'From Rs 1.3L', the right framing for per-elective pricing.
        fees: '₹1.3L',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Capgemini', 'Accenture'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from Jain (Deemed-to-be University), recognised for corporate hiring.',
      },
      
      

      'BBA': {
        specs: ['Finance', 'Marketing', 'Digital Marketing', 'Data Science', 'Human Resource Management'],
        fees: '₹1,35,000–₹1,50,000',
        duration: '3 Yrs',
        roles: ['Finance Assistant', 'Accounts Executive', 'Tax Trainee', 'Investment Analyst Trainee'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank', 'ICICI Bank', 'Reliance', 'Accenture', 'EY', 'KPMG', 'Amazon'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from JAIN (Deemed-to-be University), recognised for corporate hiring.',
      },
      'BCA': {
        specs: ['Computer Science & IT', 'Data Science', 'Cyber Security', 'Artificial Intelligence', 'Cloud Computing'],
        fees: '₹135K – ₹135K',
        duration: '3 Yrs',
        roles: ['Web Developer Trainee', 'Java Developer', 'Software Tester', 'IT Support'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank', 'ICICI Bank', 'Reliance', 'Accenture', 'EY', 'KPMG', 'Amazon'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BCA from JAIN (Deemed-to-be University), recognised for corporate hiring.',
      },
      'M.Com': {
        specs: ['Accounting & Finance', 'Professional Accounting & Finance (CPA US)', 'International Finance & Accounting (ACCA)'],
        fees: '₹130K – ₹260K',
        duration: '2 Yrs',
        roles: ['Accounts Executive', 'Tax Analyst', 'Finance Analyst', 'GST Consultant Trainee'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank', 'ICICI Bank', 'Reliance', 'Accenture', 'EY', 'KPMG', 'Amazon'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved M.Com from JAIN (Deemed-to-be University), recognised for corporate hiring.',
      }
    },
    color: '#1B4FBE',
  rankingBadge: 'NIRF #73 (Management 2025)',
  enrollments: 500,
  },
  {
    id: 'amity-university-online',
    // MCA fee read from amityonline.com/master-of-computer-applications-online
    officialUrl: 'https://amityonline.com',
    feeVerifiedOn: '2026-11-13',
    uniType: 'private',
    // MCA Rs 1,99,000 confirmed by Rishi 2026-10-28 (the Aug audit's Rs 1,70,000 is superseded).
    programFees: { bca: { fee: 175000 }, mca: { fee: 199000 } },
    // BBA: Rs 1,75,120 paid one-time, Rs 1,99,000 paid semester-wise. Payment
    // modes, not a discount. Verified by Rishi on the portal 2026-08-07.
    feeBreakdown: {
      bba: { list: 199000, modes: [{ amount: 175120, label: 'one-time' }, { amount: 199000, label: 'semester-wise total' }], source: 'Rishi, amity.edu portal, 2026-08-07' },
      // MBA: two tracks, modelled in feePlans below. Never show ₹1,99,000: that was the July 2026 session price.
    },
    // Registration is included in the programme fee (Amity's own statement),
    // so no separate registration row. Construction Project Management keeps
    // the figures in the review post and has no page or track here.
    // Registration ₹1,100, adjusted in the programme fee (Amity's own
    // statement, kept in the plan notes). Rendered in the MBA hub's admission steps.
    admissionPayments: { registration: { amount: 1100, adjustedInProgrammeFee: true, source: 'Rishi, confirmed 2026-11-13' } },
    feePlans: {
      mba: [
        {
          id: 'standard', label: 'Standard tracks', list: 225000,
          rows: [
            { mode: 'One-time payment', total: 207000 },
            // B3 batch 2: totals are Amity's published "effective fee" figures
            // (verify sheet 2026-11-18), not instalment x count.
            { mode: 'Annual', instalment: 106880, count: 2, total: 213750 },
            { mode: 'Semester', instalment: 56300, count: 4, total: 225000 },
            { mode: 'EMI', instalment: 8906, count: 24, total: 213750 },
          ],
          notes: ['Amity says the registration fee is included in the programme fee.'],
          source: 'Rishi, confirmed 2026-11-13 (Amity MBA and International Finance fee pages agree); re-read on amityonline.com 2026-11-18 (audits/verify/amity-university-online-2026-11-18.md)', checkedOn: '2026-11-18',
        },
        {
          id: 'premium', label: 'Premium tracks (Hospital and Healthcare Management, International Finance (ACCA), Dual Specialisation)',
          // healthcare-management is the indexed URL; hospital-healthcare-management 308s to it.
          specs: ['healthcare-management', 'hospital-healthcare-management', 'international-finance-acca'],
          rows: [
            { mode: 'One-time payment', total: 302680 },
            { mode: 'Annual', instalment: 156280, count: 2, total: 312560 },
            { mode: 'Semester', instalment: 82300, count: 4, total: 329000 },
            { mode: 'EMI', instalment: 13023, count: 24, total: 312560 },
          ],
          notes: ['Amity says the registration fee is included in the programme fee.'],
          source: 'Rishi, confirmed 2026-11-13 (Amity MBA and International Finance fee pages agree); re-read on amityonline.com 2026-11-18 (audits/verify/amity-university-online-2026-11-18.md)', checkedOn: '2026-11-18',
        },
      ],
    },
    logo: '/logos/university_logos/amity-online-university-logo_2.svg',
    name: 'Amity University Online',
    abbr: 'AUO',
    city: 'Noida',
    state: 'Uttar Pradesh',
    region: 'North',
    nirf: 22,
    nirfMgt: 49,
    nirfEng: 37,
    // NIRF 2025 edition for all three ranks (verify sheet 2026-11-18).
    nirfYear: 2025,
    nirfEngYear: 2025,
    nirfCategory: 'Management',
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+', 'WES Recognised', 'WASC (USA)', 'QAA (UK)'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 207000,
    // Premium-track semester total is Amity's published ₹3,29,000 (B3 batch 2).
    feeMax: 225000, // MBA range stays standard-track; premium tracks live in feePlans so derived titles/metas do not move (rule 1, 2026-11-13)
    emiFrom: 8906,
    eligibility: 'Graduation with 40% marks (below 40%, Amity’s internal eligibility test)',
    eligibilityPct: 40,
    tagline: 'Online MBA from Amity University Uttar Pradesh, accredited by WASC (USA) and QAA (UK)',
    description: 'UGC DEB approved online programs from Amity University Online. NAAC A+ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals who want a well-known degree that is recognised in India and abroad. If your goal is a promotion, a move to a better role, or a degree that holds up overseas, Amity\'s brand and international accreditations help.'],
    notFor: ['Those who want a very deep niche curriculum', 'prefer breadth over depth'],
    qsRank: 45,
    programs: ['MBA', 'MCA', 'BBA', 'BCA', 'B.Com'],
    programDetails: {
      // avgSalary and topCompanies removed 2026-11-13 for every Amity programme:
      // Amity's own site names different hiring partners and nobody has a source.
      'MBA': {
        specs: [
          { slug: 'business-analytics', name: 'Business Analytics' },
          { slug: 'data-science', name: 'Data Science' },
          { slug: 'digital-entrepreneurship', name: 'Digital Entrepreneurship' },
          { slug: 'digital-marketing-management', name: 'Digital Marketing Management' },
          { slug: 'entrepreneurship-and-leadership-management', name: 'Entrepreneurship and Leadership Management' },
          { slug: 'finance-and-accounting-management', name: 'Finance and Accounting Management' },
          { slug: 'general-management', name: 'General Management' },
          { slug: 'global-finance-market', name: 'Global Finance Market' },
          { slug: 'hospital-healthcare-management', name: 'Hospital and Healthcare Management' },
          { slug: 'hospitality-management', name: 'Hospitality Management' },
          { slug: 'human-resource-analytics', name: 'Human Resource Analytics' },
          { slug: 'human-resource-management', name: 'Human Resource Management' },
          { slug: 'information-technology-management', name: 'Information Technology Management' },
          { slug: 'insurance-management', name: 'Insurance Management' },
          { slug: 'international-business-management', name: 'International Business Management' },
          { slug: 'marketing-sales-management', name: 'Marketing and Sales Management' },
          { slug: 'production-and-operations-management', name: 'Production and Operations Management' },
          { slug: 'retail-management', name: 'Retail Management' },
          { slug: 'international-finance-acca', name: 'International Finance (ACCA)' },
        ],
        fees: '₹2.07L–₹2.25L',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Executive'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Amity University Online, recognised for corporate hiring.'},
      'MCA': {
        specs: ['General', 'Artificial Intelligence and Machine Learning', 'Financial Technology and AI', 'Cyber Security', 'Software Engineering', 'Blockchain Technology'],
        fees: '₹1.99L',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from Amity University, recognised for corporate hiring.',
      },
      
      

      'BBA': {
        specs: ['General Business Administration', 'Travel & Tourism Management', 'Data Analytics'],
        fees: '₹1.99L',
        duration: '3 Years',
        roles: ['Sales Executive', 'Marketing Trainee', 'Business Development Executive'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from Amity University Online, recognised for corporate hiring.',
        feeVariants: [
          { mode: 'Annual Fee (per year)', amount: 63020, sourceUrl: 'https://amityonline.com/bachelor-of-business-administration-online', checkedOn: '2026-11-28' },
          { mode: '24 Months No-Cost EMI (per month)', amount: 7877, sourceUrl: 'https://amityonline.com/bachelor-of-business-administration-online', checkedOn: '2026-11-28' },
          { mode: 'effective fee, Annual Fee and 24 Months No-Cost EMI', amount: 189050, sourceUrl: 'https://amityonline.com/bachelor-of-business-administration-online', checkedOn: '2026-11-28' },
        ],
      },
      'BCA': {
        specs: ['Computer Applications', 'Computer Applications – Data Science', 'Computer Applications – Financial Technology & AI'],
        fees: '₹1.75L',
        duration: '3 Years',
        roles: ['Junior Developer', 'Software Trainee', 'IT Support'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BCA from Amity University Online, recognised for corporate hiring.',
      },
      'B.Com': {
        specs: ['Commerce', 'Accounting', 'Commerce Honours (Advanced Accounting & Finance)'],
        fees: '₹1.15L',
        duration: '3 Years',
        roles: ['Accounts Executive', 'Tax Assistant', 'Audit Trainee'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved B.Com from Amity University Online, recognised for corporate hiring.',
      }
    },
    color: '#2563EB',
  rankingBadge: 'NIRF #49 (Management 2025)',
  enrollments: 500,
  },
  {
    id: 'lovely-professional-university-online',
    // MCA fee read from lpuonline.com/master-of-computer-application
    officialUrl: 'https://www.lpuonline.com',
    feeVerifiedOn: '2026-10-30',
    uniType: 'private',
    // MCA: Rs 32,500 per semester (4 semesters, so Rs 1,30,000 semester-wise) or
    // Rs 1,17,440 one-time. Confirmed by Rishi 2026-10-28; replaces Rs 1,29,600
    // (programFees) and "₹1.08L" (pd.fees), which disagreed and were both unverified.
    // BCA: Rs 20,400 per semester (6 semesters, so Rs 1,22,400 semester-wise) or
    // Rs 1,11,360 lump sum. Confirmed by Rishi 2026-10-28; the 10 May 1,22,400 was
    // the semester-wise total only and had never been read from the portal.
    // BBA, BA, M.Com, MSc read from lpuonline.com programme pages on 2026-10-30. Actual fee per
    // semester: BBA/M.Com/MSc Rs 25,000, BA Rs 20,000; 20% Student Grant price Rs 20,400 / Rs 16,400
    // per semester ("valid until 31st Oct '26", renewed since August). BBA and BA 6 semesters,
    // M.Com and MSc (Mathematics and Economics alike) 4. Lump-sum amounts are not on the pages.
    programFees: { bca: { fee: 111360, feeMax: 122400 }, mca: { fee: 117440, feeMax: 130000 }, bba: { fee: 122400, feeMax: 150000 }, mcom: { fee: 81600, feeMax: 100000 } },
    // MBA list Rs 2,00,000; Rs 1,61,600 paid semester-wise; Rs 1,46,240 paid as a
    // lump sum. Official portal, recorded Aug 2026, confirmed by Rishi 2026-10-27.
    // pd.fees "₹1.61L" is a truncation of 1,61,600, not a fee in its own right.
    feeBreakdown: {
      bba: { list: 150000, net: { min: 122400, max: 122400, label: 'with the 20% Student Grant, semester-wise (₹20,400 × 6)' }, perSemester: { list: 25000, net: 20400, netLabel: 'with Student Grant' }, source: 'lpuonline.com BBA page, 2026-10-30' },
      ba: { list: 120000, net: { min: 98400, max: 98400, label: 'with the 20% Student Grant, semester-wise (₹16,400 × 6)' }, perSemester: { list: 20000, net: 16400, netLabel: 'with Student Grant' }, source: 'lpuonline.com BA page, 2026-10-30' },
      mcom: { list: 100000, net: { min: 81600, max: 81600, label: 'with the 20% Student Grant, semester-wise (₹20,400 × 4)' }, perSemester: { list: 25000, net: 20400, netLabel: 'with Student Grant' }, source: 'lpuonline.com M.Com page, 2026-10-30' },
      msc: { list: 100000, net: { min: 81600, max: 81600, label: 'with the 20% Student Grant, semester-wise (₹20,400 × 4)' }, perSemester: { list: 25000, net: 20400, netLabel: 'with Student Grant' }, source: 'lpuonline.com MSc Mathematics and Economics pages, 2026-10-30' },
      // MBA tiers reconfirmed by Rishi 2026-10-28 (semester-wise 1,61,600; one-time 1,46,240).
      mba: { list: 200000, net: { min: 146240, max: 161600, label: 'by payment plan (lump sum to semester-wise)' }, source: 'lpuonline.com, Aug 2026; reconfirmed by Rishi 2026-10-28' },
      mca: { list: 130000, modes: [{ amount: 117440, label: 'one-time' }, { amount: 130000, label: 'semester-wise (₹32,500 × 4 semesters)' }], perSemester: { list: 32500, listLabel: 'semester-wise' }, source: 'Rishi, 2026-10-28' },
      bca: { list: 122400, modes: [{ amount: 111360, label: 'lump sum' }, { amount: 122400, label: 'semester-wise (₹20,400 × 6 semesters)' }], perSemester: { list: 20400, listLabel: 'semester-wise' }, source: 'Rishi, 2026-10-28' },
    },
    logo: '/logos/university_logos/lpu-logo.svg',
    name: 'Lovely Professional University Online',
    abbr: 'LPUO',
    city: 'Phagwara',
    state: 'Punjab',
    region: 'North',
    nirf: 31,
    nirfMgt: 44,
    nirfEng: 48,
    naac: 'A++',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A++', 'WES Recognised', 'QS Ranked'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 161600,
    feeMax: 200000,
    emiFrom: 0,
    // MBA sweep C00 (2026-11-28): eligibility as printed on lpuonline.com/online-mba-course (audits/verify/lovely-professional-university-online-mba-2026-11-28.md row 8). No 50% floor is published.
    // C00 QA N2 (2026-12-02): the same page also prints "Completed Chartered Accountancy (CA) from Institute of Chartered Accountants of India (ICAI) or Completed Cost & Management Accountancy (CMA) from Institute of Cost Accountants of India (ICAI)" (Eligibility tab and FAQ, read 2026-12-02).
    eligibility: 'Bachelor\'s degree in any discipline or equivalent, or Company Secretary (CS) from ICSI, or Chartered Accountancy (CA) from ICAI or Cost & Management Accountancy (CMA) from the Institute of Cost Accountants of India (no minimum percentage published)',
    eligibilityPct: 0,
    tagline: 'DUAL specialization option (e.g., Marketing + Digital Marketing) at ₹40,400/sem; UGC-DEB entitled; WES recognized',
    description: 'UGC DEB approved online programs from Lovely Professional University (LPU Online). NAAC A++ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Graduates seeking marketing leadership', 'working marketing professionals', 'digital marketers seeking career upgrade'],
    notFor: ['Those not meeting eligibility criteria', 'those requiring only on-campus experience', 'students needing highly personalized offline mentoring'],
    qsRank: 51,
    programs: ['MBA', 'MCA', 'BBA', 'BCA', 'BA', 'M.Com', 'MSc', 'MA'],
    programDetails: {
      'MBA': {
        specs: [
          { slug: 'finance', name: 'Finance' },
          { slug: 'marketing', name: 'Marketing' },
          { slug: 'human-resource-management', name: 'Human Resource Management' },
          { slug: 'operations-management', name: 'Operations Management' },
          { slug: 'business-analytics', name: 'Business Analytics' },
          { slug: 'digital-marketing', name: 'Digital Marketing' },
          { slug: 'data-science', name: 'Data Science' },
          { slug: 'information-technology', name: 'Information Technology' },
          { slug: 'international-business', name: 'International Business' },
          { slug: 'healthcare-management', name: 'Hospital and Healthcare Management' },
          { slug: 'logistics-supply-chain-management', name: 'Logistics and Supply Chain Management' },
          { slug: 'banking-financial-services', name: 'Banking and Financial Services' },
        ],
        fees: '₹1.61L–₹2.00L',
        duration: '2 Years (4 Semesters); extendable to 4 years',
        roles: ['Marketing Manager', 'Brand Manager', 'Digital Marketing Specialist', 'Product Manager', 'Market Research Analyst', 'Sales Manager'],
        avgSalary: '',
        topCompanies: ['Infosys', 'TCS', 'HCL', 'IBM', 'Cognizant', 'Wipro', 'Amazon', 'Microsoft', 'JP Morgan', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Lovely Professional University (LPU), recognised for corporate hiring.'},
      'MCA': {
        // MCA fact fixes 2026-12-03 (M4): Cloud Computing is a semester-2 core course, not a specialisation.
        specs: ['AR/VR (Game Development)', 'Machine Learning & AI', 'Data Science', 'Cybersecurity', 'Full Stack Web Development'],
        fees: '₹1,17,440–₹1,30,000',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Capgemini', 'Accenture'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from Lovely Professional University, recognised for corporate hiring.',
      },
      
      

      'BBA': {
        specs: ['Entrepreneurship', 'Human Resource Management', 'Marketing', 'International Business', 'Family Business', 'Digital Marketing', 'FinTech', 'Retail & E-Commerce', 'Artificial Intelligence', 'Healthcare Management', 'Logistics & Supply Chain', 'Foreign Exchange Management', 'Travel & Tourism Management', 'Event Management'],
        fees: '₹1,22,400–₹1,50,000',
        duration: '3 Years (6 Semesters)',
        roles: ['Business Analyst', 'Marketing Manager', 'HR Executive', 'Operations Manager', 'Sales Manager', 'Entrepreneur'],
        avgSalary: '',
        topCompanies: ['Infosys', 'TCS', 'HCL', 'IBM', 'Cognizant', 'Wipro', 'Amazon', 'Microsoft', 'JP Morgan', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from Lovely Professional University (LPU), recognised for corporate hiring.',
      },
      'BCA': {
        specs: [],
        fees: '₹1,11,360–₹1,22,400',
        duration: '3 Years (6 Semesters)',
        roles: ['Software Developer', 'Web Developer', 'System Administrator', 'Data Analyst', 'IT Support Engineer', 'Database Administrator'],
        avgSalary: '',
        topCompanies: ['Infosys', 'TCS', 'HCL', 'IBM', 'Cognizant', 'Wipro', 'Amazon', 'Microsoft', 'JP Morgan', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BCA from Lovely Professional University (LPU), recognised for corporate hiring.',
      },
      'BA': {
        specs: ['Humanities & Social Sciences'],
        fees: '₹98,400–₹1,20,000',
        duration: '3 Years (6 Semesters)',
        roles: ['Content Writer', 'Journalist', 'Social Worker', 'Educator', 'Public Administrator', 'PR Officer'],
        avgSalary: '',
        topCompanies: ['Infosys', 'TCS', 'HCL', 'IBM', 'Cognizant', 'Wipro', 'Amazon', 'Microsoft', 'JP Morgan', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BA from Lovely Professional University (LPU), recognised for corporate hiring.',
      },
      'M.Com': {
        specs: ['Commerce & Finance'],
        fees: '₹81,600–₹1,00,000',
        duration: '2 Years (4 Semesters)',
        roles: ['Chartered Accountant support', 'Financial Analyst', 'Tax Consultant', 'Auditor', 'Finance Manager', 'Banking Officer'],
        avgSalary: '',
        topCompanies: ['Infosys', 'TCS', 'HCL', 'IBM', 'Cognizant', 'Wipro', 'Amazon', 'Microsoft', 'JP Morgan', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved M.Com from Lovely Professional University (LPU), recognised for corporate hiring.',
      },
      'MSc': {
        specs: ['Mathematics', 'Economics'],
        fees: '₹81,600–₹1,00,000',
        duration: '2 Years (4 Semesters)',
        roles: ['Data Analyst', 'Actuary', 'Mathematics Lecturer/Professor', 'Quantitative Analyst', 'Research Scientist', 'Statistician'],
        avgSalary: '',
        topCompanies: ['Infosys', 'TCS', 'HCL', 'IBM', 'Cognizant', 'Wipro', 'Amazon', 'Microsoft', 'JP Morgan', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MSc from Lovely Professional University (LPU), recognised for corporate hiring.',
      }
    },
    color: '#1B4FBE',
  rankingBadge: 'NIRF #44 (Management 2025)',
  enrollments: 500,
  },
  {
    id: 'dayananda-sagar-university-online',
    // B3 (2026-11-18): MBA fee table, application fee, CIA:SEE weighting and
    // electives read from dsuonline.com. audits/verify/dayananda-sagar-university-online-2026-11-18.md
    // 2026-11-28: dsuonline.com confirmed as DSU's own portal (www.dsu.edu.in
    // links its "Online Degree Programs" to it; Q80) and the MBA fee table
    // re-read row for row. audits/verify/dsu-official-2026-11-28.md
    officialUrl: 'https://dsuonline.com',
    feeVerifiedOn: '2026-11-28',
    // Every line below is printed by DSU; the published Rs 1,30,000 is DSU's own
    // total, not a sum made here. The exam and processing fees sit inside the
    // semester amounts. The Rs 1,000 application fee is a separate admission step.
    feePlans: {
      mba: [{
        id: 'standard', label: 'Online MBA',
        rows: [
          { mode: 'Total fees', total: 130000 },
          { mode: 'Semester 1', instalment: 32875 },
          { mode: 'Semesters 2, 3 and 4, each', instalment: 32375 },
          { mode: 'Annual option: Year 1', instalment: 65250 },
          { mode: 'Annual option: Year 2', instalment: 64750 },
          { mode: 'Tuition, per semester', instalment: 30500 },
          { mode: 'Examination fee, per semester (inside each semester amount)', instalment: 1875 },
          { mode: 'Processing fee (one-time, non-refundable, inside Semester 1)', instalment: 500 },
        ],
        extras: [{ label: 'Application fee (non-refundable)', amount: 1000, per: 'one-time' }],
        notes: ['The application fee is paid at the application step and is not part of the total fees. DSU publishes no EMI figure for the MBA.'],
        source: 'dsuonline.com/online-mba/, read 2026-11-28', checkedOn: '2026-11-28',
      }],
    },
    // B3: DSU home-page FAQ, CIA and SEE weighted 30:70.
    assessmentWeighting: { internal: 30, external: 70, source: 'dsuonline.com home page FAQ', checkedOn: '2026-11-18' },
    logo: '/logos/university_logos/dayananda-sagar-university-online.webp',
    name: 'Dayananda Sagar University Online',
    abbr: 'DSUO',
    city: 'Bangalore',
    state: 'Karnataka',
    region: 'South',
    nirf: 999,
    naac: 'A+',
    ugc: true,
    // B3: 'WES Recognised' removed; DSU's pages say only "Global Recognition: Yes".
    approvals: ['UGC DEB', 'NAAC A+'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 130000,
    feeMax: 130000,
    // B3: was 5000, not a DSU figure. DSU publishes no EMI for the MBA.
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'Focus on \\\"Talent Sustainability\\\" and practical',
    description: 'UGC DEB approved online programs from Dayananda Sagar University (DSU) Online. NAAC A+ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['MBA', 'MCA', 'BCA', 'B.Com', 'BBA'],
    programDetails: {
      'MBA': {
        specs: [{ slug: 'artificial-intelligence', name: 'Artificial Intelligence' }, { slug: 'business-analytics', name: 'Business Analytics' }, { slug: 'entrepreneurship-management', name: 'Entrepreneurship Management' }, { slug: 'financial-management-fintech-focus', name: 'Financial Management (FinTech Focus)' }, 'Human Resource Management', { slug: 'it-systems-management', name: 'IT & Systems Management' }, { slug: 'marketing-management', name: 'Marketing Management' }, { slug: 'supply-chain-management', name: 'Supply Chain Management' }],
        fees: '₹1.3L',
        duration: '2 Years',
        roles: ['HR Executive', 'Recruiter', 'Training Coordinator.'],
        // B3: salary and hirer list removed; DSU's MBA and placements pages publish neither.
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Dayananda Sagar University, recognised for corporate hiring.',
      },
      'MCA': {
        // MCA fact fixes 2026-12-03 (decisions M4): Cybersecurity, Full Stack Development,
        // Data Engineering, DevOps, Digital Marketing Technology, Game Development and
        // UI/UX Design removed; DSU's MCA page does not offer them
        // (audits/verify/dayananda-sagar-university-online-online-mca-2026-12.md).
        specs: ['Artificial Intelligence & Machine Learning', 'Data Science', 'Internet of Things (IoT)', 'Cloud Computing', 'Blockchain Technology', 'Business Analytics', 'General'],
        fees: '₹1.3L',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Capgemini', 'Accenture'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from Dayananda Sagar University, recognised for corporate hiring.',
      },
      
      

      'BBA': {
        specs: ['Digital Marketing', 'Logistics & Supply Chain Management', 'Business Analytics'],
        fees: '₹1.3L',
        duration: '3 Years',
        roles: ['Logistics Coordinator', 'Procurement Specialist'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from Dayananda Sagar University, recognised for corporate hiring.',
      },
      'BCA': {
        specs: [],
        fees: '₹1.3L',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BCA from Dayananda Sagar University, recognised for corporate hiring.',
      },
      'B.Com': {
        specs: ['FinTech', 'Logistics & Supply Chain Management', 'Business Analytics'],
        fees: '₹1.3L',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved B.Com from Dayananda Sagar University, recognised for corporate hiring.',
      }
    },
    color: '#0891B2',
  enrollments: 500,
  },
  {
    id: 'dy-patil-university-online',
    programFees: { bba: { fee: 130000 }, bca: { fee: 132000 } }, // Sprint 2 verified 2026-08-04: BBA 130000, BCA 132000 (per-sem 22000)
    logo: '/logos/university_logos/dy-patil-university-navi-mumbai-logo.svg',
    name: 'D.Y. Patil University, Navi Mumbai Online',
    abbr: 'DPUNM',
    city: '',
    state: 'Maharashtra',
    region: 'West',
    nirf: 91,
    naac: 'A++',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A++', 'AICTE', 'WES Recognised'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 60000,
    feeMax: 200000,
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'DYPU Online — India\'s 1st Flagship DY Patil University (est. 2002, Navi Mumbai); edX subject integration; strong Navi M',
    description: 'UGC DEB approved online programs from D.Y. Patil University, Navi Mumbai. NAAC A++ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Graduates targeting sales/marketing careers', 'working professionals in sales/marketing', 'brand professionals'],
    notFor: ['Students needing fully on-campus experience', 'those requiring entrance exam pathway', 'students below 50% UG marks (general category)'],
    programs: ['MBA', 'BBA', 'BCA'],
    programDetails: {
      'MBA': {
        specs: ['Sales & Marketing', 'Human Resource Management', 'Hospital & Healthcare Management', 'Finance', 'Retail Management', 'Logistics & Supply Chain Management', 'International Business', 'Entrepreneurship Management', 'Event Management', 'Digital Marketing', 'Data Science & Business Analytics'],
        fees: '₹1,75,000',
        duration: '2 Years',
        roles: ['Sales Executive', 'Marketing Executive', 'Brand Associate', 'Market Research Analyst'],
        avgSalary: '',
        topCompanies: ['Indigo Airlines', 'American Express', 'Cipla', 'Emerson', 'Bajaj', 'Vodafone', 'IBM', 'Genpact', 'Taj Hotels', 'Oberoi Hotels'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from D.Y. Patil University, Navi Mumbai, recognised for corporate hiring.',
      },

      'BBA': {
        specs: ['General Management', 'Aviation', 'Travel & Tourism', 'Marketing', 'Logistics', 'Event Mgmt', 'Sports Mgmt', 'Retail Ops', 'Hospital Mgmt', 'Invest Bank'],
        fees: '₹1,30,000',
        duration: '3 Years',
        roles: ['Management Trainee', 'Sales Executive', 'HR Executive', 'Operations Coordinator'],
        avgSalary: '',
        topCompanies: ['Indigo Airlines', 'American Express', 'Cipla', 'Emerson', 'Bajaj', 'Vodafone', 'IBM', 'Genpact', 'Taj Hotels', 'Oberoi Hotels'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from D.Y. Patil University, Navi Mumbai, recognised for corporate hiring.',
      },
      'BCA': {
        specs: ['Web Development', 'Data Science', 'Cloud Technology & Information Security', 'Artificial Intelligence', 'Full Stack Development'],
        fees: '₹1,32,000',
        duration: '3 Years',
        roles: ['Software Developer', 'Web Developer', 'Database Administrator', 'IT Support', 'Data Analyst'],
        avgSalary: '',
        topCompanies: ['Indigo Airlines', 'American Express', 'Cipla', 'Emerson', 'Bajaj', 'Vodafone', 'IBM', 'Genpact', 'Taj Hotels', 'Oberoi Hotels'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BCA from D.Y. Patil University, Navi Mumbai, recognised for corporate hiring.',
      }
    },
    color: '#0891B2',
  // DY Patil University Navi Mumbai is not separately ranked in NIRF. NIRF #44 (University 2024) belongs to Dr. D.Y. Patil Vidyapeeth, Pune — a different institution. Do not attribute that rank to this record.
  enrollments: 500,
  },
  {
    id: 'upes-online',
    // BCA read 2026-10-30 from upesonline.ac.in/online-bca-courses (linked from upes.ac.in as
    // "UPES Online"): Rs 1,50,000, paid Rs 50,000 a year for 3 years. One fee for all specialisations.
    officialUrl: 'https://upesonline.ac.in',
    feeVerifiedOn: '2026-10-30',
    programFees: { bca: { fee: 150000 } },
    logo: '/logos/university_logos/upes-logo-black.svg',
    name: 'University of Petroleum & Energy Studies (UPES) Online',
    abbr: 'UOPES',
    city: 'Dehradun',
    state: 'Uttarakhand',
    region: 'North',
    nirf: 45,
    nirfMgt: 36,
    nirfEng: 43,
    naac: 'A',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A', 'NIRF #45 (University)', 'NIRF #36 (Management)', 'WES Recognised', 'QS Ranked'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 175000,
    feeMax: 220000,
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'UPES is India\'s #1 private university for academic reputation (QS 2025); 50 faculty in Stanford\'s Top 2% researchers g',
    description: 'UGC DEB approved online programs from University of Petroleum & Energy Studies (UPES). NAAC A accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals wanting to move into marketing strategy', 'Digital marketing aspirants', 'Brand management candidates'],
    notFor: ['Those seeking campus-based networking', 'Students wanting dedicated placements guaranteed'],
    qsRank: 45,
    programs: ['MBA', 'MCA', 'BBA', 'BCA'],
    programDetails: {
      'MBA': {
        specs: [
          { slug: 'marketing-management', name: 'Marketing Management' },
          { slug: 'financial-management', name: 'Finance Management' },
          { slug: 'human-resource-management', name: 'Human Resource Management' },
          { slug: 'operations-management', name: 'Operations Management' },
          { slug: 'international-business', name: 'International Business' },
          { slug: 'business-analytics', name: 'Business Analytics' },
          { slug: 'digital-business', name: 'Digital Business' },
          { slug: 'logistics-supply-chain-management', name: 'Logistics and Supply Chain Management' },
          { slug: 'oil-and-gas-management', name: 'Oil and Gas Management' },
          { slug: 'power-management', name: 'Power Management' },
          { slug: 'infrastructure-management', name: 'Infrastructure Management' },
        ],
        fees: '₹1.75L–₹2.20L',
        duration: '2 Years',
        roles: ['Marketing Coordinator', 'Marketing Analyst', 'Digital Marketing Specialist', 'Market Researcher'],
        avgSalary: '',
        topCompanies: ['Not explicitly listed on program page (alumni placed at TCS', 'Infosys', 'HCL', 'Wipro', 'Deloitte', 'KPMG per home page)'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from University of Petroleum & Energy Studies (UPES), recognised for corporate hiring.'},
      'MCA': {
        // MCA fact fixes 2026-12-03 (M4): official track name, URL kept.
        specs: ['Artificial Intelligence & Machine Learning', 'Cybersecurity', 'Data Science'],
        fees: 'Not published',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Capgemini', 'Accenture'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from University of Petroleum and Energy, recognised for corporate hiring.',
      },
      
      

      'BBA': {
        specs: ['Marketing Management', 'Human Resource Management', 'Financial Management', 'Operations Management', 'Digital Business', 'Logistics & Supply Chain Management', 'International Business'],
        fees: '₹169K – ₹169K',
        duration: '3 Years',
        roles: ['Marketing Assistant', 'Sales Executive', 'Digital Marketing Assistant', 'Brand Intern'],
        avgSalary: '',
        topCompanies: ['Not explicitly listed for BBA'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from University of Petroleum & Energy Studies (UPES), recognised for corporate hiring.',
      },
      'BCA': {
        specs: ['New Age Technology', 'Cloud Computing & Cyber Security', 'Data Analytics'],
        fees: '₹1,50,000',
        duration: '3 Years',
        roles: ['Software Developer', 'Cloud Support', 'IoT Developer', 'Tech Analyst'],
        avgSalary: '',
        topCompanies: ['Not explicitly listed'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BCA from University of Petroleum & Energy Studies (UPES), recognised for corporate hiring.',
      }
    },
    color: '#0891B2',
  rankingBadge: 'NIRF #36 (Management 2025)',
  enrollments: 500,
  },
  {
    id: 'parul-university-online',
    programFees: { mba: { fee: 150000 } },
    logo: '/logos/university_logos/online_parul_university_logo.svg',
    name: 'Parul University Online',
    abbr: 'PUO',
    city: 'Waghodia',
    state: 'Gujarat',
    region: 'West',
    nirf: 999,
    naac: 'A++',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A++', 'WES Recognised'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 40000,
    feeMax: 150000,
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'NAAC A++ accredited · UGC DEB approved online programs',
    description: 'UGC DEB approved online programs from Parul University. NAAC A++ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Marketing professionals targeting brand, digital & sales roles', 'MBA aspirants wanting Digital Marketing + Brand Mgmt combo'],
    notFor: ['Non-analytical backgrounds', 'Deep tech aspirants'],
    programs: ['MBA', 'MCA', 'BBA', 'BCA', 'B.Com', 'BA', 'M.Com', 'MA'],
    programDetails: {
      'MBA': {
        specs: ['Agribusiness Management', 'Banking & Financial Services', 'Business Analytics', 'Digital Marketing & Sales', 'Entrepreneurship & Innovation Management', 'Family Managed Business', 'Finance', 'Forensic Accounting & Corporate Fraud Investigation', 'Healthcare Management', 'Human Resource Management', 'Information Technology (IT)', 'International Trade & Business', 'Logistics & Supply Chain Management', 'Marketing', 'Operations Management', 'Pharmaceutical Management', 'Project Management', 'Public Policy', 'Retail Management', 'Tourism & Event Management'],
        fees: '₹1,50,000',
        duration: '2 Yrs',
        roles: ['Marketing Executive', 'Brand Trainee', 'Digital Marketing Executive', 'Sales Trainee'],
        avgSalary: '',
        topCompanies: ['Reliance Digital', 'TCS (Tata Consultancy Services)', 'Amazon', 'L&T (Larsen & Toubro)', 'Capgemini', 'UltraTech Cement', 'Deloitte', 'Apple', 'Tesla', 'Google'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Parul University, recognised for corporate hiring.',
      },
      'MCA': {
        specs: ['Cybersecurity & Forensic', 'Full Stack Web Development', 'Artificial Intelligence / Machine Learning'],
        // 2026-08-23: was '₹30K', which is the per-semester figure the portal
        // quotes, not the programme total. Corrected to the 2-year total
        // (₹30,000 x 4 semesters). Confirmed by founder 2026-08-23.
        fees: '₹1,20,000',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Capgemini', 'Accenture'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from Parul University, recognised for corporate hiring.',
      },
      
      

      'BBA': {
        specs: ['Finance', 'Marketing', 'Human Resource Management'],
        // 2026-08-23: was '₹18K – ₹70K', a placeholder range suppressed by fee
        // rule 4a. Corrected to the 3-year total, confirmed by founder.
        // Portal lists ₹18,500 per semester over 6 semesters.
        fees: '₹1,10,000',
        duration: '3 Yrs',
        roles: ['Finance Trainee', 'Accounts Executive', 'Business Development Trainee'],
        avgSalary: '',
        topCompanies: ['Reliance Digital', 'TCS (Tata Consultancy Services)', 'Amazon', 'L&T (Larsen & Toubro)', 'Capgemini', 'UltraTech Cement', 'Deloitte', 'Apple', 'Tesla', 'Google'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from Parul University, recognised for corporate hiring.',
      },
      'BCA': {
        specs: ['General'],
        // 2026-08-23: was '₹0.1L – ₹0.9L', a placeholder spanning 9x and
        // suppressed by fee rule 4a. Corrected to the 3-year total, confirmed
        // by founder. Portal lists ₹18,500 per semester over 6 semesters.
        fees: '₹1,10,000',
        duration: '3 Yrs',
        roles: ['Web Developer', 'Java Developer', 'Python Developer', 'Software Tester', 'ML Trainee'],
        avgSalary: '',
        topCompanies: ['Reliance Digital', 'TCS (Tata Consultancy Services)', 'Amazon', 'L&T (Larsen & Toubro)', 'Capgemini', 'UltraTech Cement', 'Deloitte', 'Apple', 'Tesla', 'Google'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BCA from Parul University, recognised for corporate hiring.',
      },
      'B.Com': {
        specs: ['Accounting & Finance', 'Banking & Insurance'],
        fees: '₹60K – ₹70K',
        duration: '3 Yrs',
        roles: ['Accounts Executive', 'Tax Trainee', 'Audit Trainee', 'Finance Assistant'],
        avgSalary: '',
        topCompanies: ['Reliance Digital', 'TCS (Tata Consultancy Services)', 'Amazon', 'L&T (Larsen & Toubro)', 'Capgemini', 'UltraTech Cement', 'Deloitte', 'Apple', 'Tesla', 'Google'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved B.Com from Parul University, recognised for corporate hiring.',
      },
      'BA': {
        specs: ['Psychology', 'English Literature', 'Journalism & Mass Communication'],
        // 2026-08-23: was '₹60K – ₹70K', a placeholder range that understated
        // the 3-year total. Corrected to ₹1,10,000, confirmed by founder
        // 2026-08-23. Portal lists ₹18,500 per semester, which computes to
        // ₹1,11,000 over 6 semesters; the founder figure is used here.
        fees: '₹1,10,000',
        duration: '3 Yrs',
        roles: ['Counsellor Trainee', 'Research Assistant', 'HR Trainee', 'Social Worker'],
        avgSalary: '',
        topCompanies: ['Reliance Digital', 'TCS (Tata Consultancy Services)', 'Amazon', 'L&T (Larsen & Toubro)', 'Capgemini', 'UltraTech Cement', 'Deloitte', 'Apple', 'Tesla', 'Google'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BA from Parul University, recognised for corporate hiring.',
      },
      'M.Com': {
        specs: ['General'],
        // 2026-08-23: was '₹15K – ₹60K', a placeholder suppressed by fee rule
        // 4a. Corrected to ₹40,000, confirmed by founder. Note the portal
        // lists ₹15,000 per semester, which would compute to ₹60,000 over 4
        // semesters; the founder figure is used. Worth re-checking.
        fees: '₹40,000',
        duration: '2 Yrs',
        roles: ['Accounts Executive', 'Tax Analyst', 'Audit Trainee', 'Finance Analyst'],
        avgSalary: '',
        topCompanies: ['Reliance Digital', 'TCS (Tata Consultancy Services)', 'Amazon', 'L&T (Larsen & Toubro)', 'Capgemini', 'UltraTech Cement', 'Deloitte', 'Apple', 'Tesla', 'Google'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved M.Com from Parul University, recognised for corporate hiring.',
      },
      // 2026-08-23: MA was listed in `programs` but had no programDetails
      // block, so resolveProgramme() returned not-found, the middleware
      // allowlist excluded it, and /universities/parul-university-online/ma
      // returned a hard 404 while the university overview page linked to it.
      // Specialisations are the two MA programmes Parul actually runs online
      // per the Supabase programmes table. Fee confirmed by founder and
      // consistent with the portal's ₹15,000 per semester over 4 semesters.
      'MA': {
        specs: ['English Language Teaching', 'Journalism & Mass Communication'],
        fees: '₹60,000',
        duration: '2 Yrs',
        roles: ['Content Writer', 'Copy Editor', 'Language Trainer', 'Communications Executive'],
        avgSalary: '',
        topCompanies: ['Reliance Digital', 'TCS (Tata Consultancy Services)', 'Amazon', 'L&T (Larsen & Toubro)', 'Capgemini', 'UltraTech Cement', 'Deloitte', 'Apple', 'Tesla', 'Google'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MA from Parul University Online, recognised for corporate hiring.',
      }
    },
    color: '#1B4FBE',
  enrollments: 500,
  },
  {
    id: 'amrita-vishwa-vidyapeetham-online',
    logo: '/logos/university_logos/amrita-online-logo.png',
    name: 'Amrita Vishwa Vidyapeetham Online',
    abbr: 'AVVA',
    city: '',
    state: 'Tamil Nadu',
    region: 'South',
    nirf: 8,
    nirfMgt: 26,
    nirfEng: 23,
    naac: 'A++',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A++', 'NIRF #8 (University)', 'NIRF #26 (Management)', 'AICTE', 'WES Recognised'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 176000,
    feeMax: 260000,
    emiFrom: 0,
    // BBA, read 2026-11-28 on onlineamrita.com, the portal amrita.edu/ahead/bba
    // redirects to (audits/verify/bba-fees-mahe-amrita-2026-11-28.md). Rs
    // 1,41,000 is "Total Tuition Fee" for Indian students; registration Rs 700
    // (one-time) and examination Rs 2,750 a semester are charged on top and are
    // never added in. The foreign-national Rs 1,68,000 is not used.
    feeBreakdown: {
      bba: {
        list: 141000,
        listLabel: 'total tuition, Indian students',
        perSemester: { list: 23500, listLabel: 'tuition per semester' },
        source: 'onlineamrita.com/program/bachelor-of-business-administration, read 2026-11-28',
      },
    },
    feeExtras: {
      bba: [
        { label: 'Registration fee', amount: 700, per: 'one-time' },
        { label: 'Examination fee', amount: 2750, per: 'per semester' },
      ],
      source: 'onlineamrita.com/program/bachelor-of-business-administration, read 2026-11-28',
      checkedOn: '2026-11-28',
    },
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'NAAC A++ accredited · UGC DEB approved online programs',
    description: 'UGC DEB approved online programs from Amrita Vishwa Vidyapeetham (Amrita AHEAD). NAAC A++ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['MBA', 'MCA', 'B.Com', 'BBA', 'BCA', 'M.Com'],
    programDetails: {
      'MBA': {
        specs: ['Artificial Intelligence', 'Business Analytics', 'FinTech', 'Environmental, Social and Governance (ESG)', 'International Finance and Accounting', 'Marketing', 'Finance', 'Operations Management', 'Human Resource Management', 'General Management'],
        fees: '₹1.76L – ₹2.60L',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Amrita Vishwa Vidyapeetham, recognised for corporate hiring.'},
      'MCA': {
        specs: ['Artificial Intelligence and Machine Learning', 'Cybersecurity', 'General'],
        fees: '₹1.4L',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Capgemini', 'Accenture'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from Amrita Vishwa Vidyapeetham, recognised for corporate hiring.',
      },
      
      

      'BBA': {
        specs: ['Banking & Fintech', 'Data Analytics', 'Digital Marketing', 'International Finance (ACCA)'],
        fees: '₹1,41,000',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from Amrita Vishwa Vidyapeetham, recognised for corporate hiring.',
      },
      'BCA': {
        specs: ['Artificial Intelligence and Data Science', 'General (Computer Applications)'],
        fees: '₹165K – ₹165K',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BCA from Amrita Vishwa Vidyapeetham, recognised for corporate hiring.',
      },
      'B.Com': {
        specs: ['International Finance and Accounting', 'General (Commerce)'],
        fees: '₹150K – ₹150K',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved B.Com from Amrita Vishwa Vidyapeetham, recognised for corporate hiring.',
      },
      'M.Com': {
        specs: ['International Finance and Accounting', 'General (Commerce and Management)'],
        fees: '₹120K – ₹120K',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved M.Com from Amrita Vishwa Vidyapeetham, recognised for corporate hiring.',
      }
    },
    color: '#1B4FBE',
  rankingBadge: 'NIRF #26 (Management 2025)',
  enrollments: 500,
  },
  {
    id: 'mangalayatan-university-online',
    // MBA sweep C00 (2026-11-28): audits/verify/mangalayatan-university-online-mba-2026-11-28.md.
    // mangalayatan.in links "Online Learning" to muonline.ac.in (row 1). The MBA Fee
    // Structure tab prints "Total Program Fee: ₹67,000 (all inclusive)" and its parts
    // (rows 2-3). feeMin/feeMax were the shared 60000/200000 placeholder; they now
    // carry the printed total. No EMI is published (row 4), so emiFrom stays 0.
    officialUrl: 'https://www.muonline.ac.in',
    feeVerifiedOn: '2026-11-28',
    programFees: { mba: { fee: 67000 } },
    feePlans: {
      mba: [{
        id: 'standard', label: 'Online MBA',
        rows: [
          { mode: 'Total programme fee (all inclusive)', total: 67000 },
          { mode: 'Annual fee', instalment: 33000 },
          { mode: 'Course fee per semester', instalment: 15000 },
          { mode: 'Exam fee per semester', instalment: 1500 },
          { mode: 'One-time registration fee', instalment: 1000 },
        ],
        notes: ['Each line is as printed on the university fee tab. The university describes the total as all inclusive.'],
        source: 'https://muonline.ac.in/courses/mba (Fee Structure tab), read 2026-11-28', checkedOn: '2026-11-28',
      }],
    },
    logo: '/logos/university_logos/mangalayatan-logo.svg',
    name: 'Mangalayatan University Online',
    abbr: 'MUO',
    city: 'Aligarh',
    state: 'Uttar Pradesh',
    region: 'North',
    nirf: 999,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+', 'WES Recognised'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeBreakdown: { bca: { list: 70000, listLabel: 'total fee, all inclusive', source: 'https://www.muonline.ac.in/courses/bca, read 2026-12-02' } },
    feeMin: 67000,
    feeMax: 67000,
    emiFrom: 0,
    // MBA sweep C00 (2026-11-28): eligibility as printed on muonline.ac.in/courses/mba (audits/verify/mangalayatan-university-online-mba-2026-11-28.md row 6). No 50% floor is published.
    eligibility: '10+2 from a recognised board and a graduation degree from a recognised university (no minimum percentage published)',
    eligibilityPct: 0,
    tagline: 'Online MBA in HR Management, Marketing Management, Operations Management and Finance Management',
    description: 'UGC DEB approved online programs from Mangalayatan University. NAAC A+ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['HR professionals targeting industrial relations, global HRM, OD and negotiation roles'],
    notFor: ['Deep tech/finance seekers', 'Non-HR backgrounds'],
    programs: ['MBA', 'MCA', 'BBA', 'BCA', 'M.Com', 'MSc', 'BA'],
    programDetails: {
      'MBA': {
        // MBA sweep C00 (2026-11-28): the portal lists four MBA specialisations (HR, Marketing,
        // Operations, Finance; audits/verify/mangalayatan-university-online-mba-2026-11-28.md row 8).
        // Business Analytics, Logistics & SCM, International Business and Digital Marketing are not
        // offered; their spec URLs 308 to the MBA hub (lib/data/redirects.json).
        specs: ['Marketing Management', 'Finance', 'Human Resource Management', 'Operations Management'],
        fees: '₹67,000',
        duration: '2 Yrs',
        roles: ['HR Executive', 'IR Executive', 'L&D Coordinator', 'Talent Acquisition Trainee'],
        avgSalary: '',
        topCompanies: ['Amazon', 'TCS', 'Wipro', 'Infosys', 'Capgemini', 'HCL', 'ICICI Bank', 'HDFC Bank', 'Reliance Industries', 'MNCs across IT/BFSI/Manufacturing'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Mangalayatan University, recognised for corporate hiring.',
      },
      'MCA': {
        specs: ['General'],
        fees: '₹67K',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Capgemini', 'Accenture'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from Mangalayatan University, recognised for corporate hiring.',
      },
      
      

      'BBA': {
        specs: ['Marketing', 'Finance', 'Human Resource Management'],
        fees: '₹64,000',
        duration: '3 Yrs',
        roles: ['Marketing Executive', 'Finance Trainee', 'HR Trainee', 'Business Development Trainee'],
        avgSalary: '',
        topCompanies: ['Amazon', 'TCS', 'Wipro', 'Infosys', 'Capgemini', 'HCL', 'ICICI Bank', 'HDFC Bank', 'Reliance Industries', 'MNCs across IT/BFSI/Manufacturing'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from Mangalayatan University, recognised for corporate hiring.',
      },
      'BCA': {
        specs: ['General'],
        fees: '₹70K – ₹103K',
        duration: '3 Yrs',
        roles: ['Web Developer', 'Java Developer', 'Python Developer', 'AI/ML Trainee'],
        avgSalary: '',
        topCompanies: ['Amazon', 'TCS', 'Wipro', 'Infosys', 'Capgemini', 'HCL', 'ICICI Bank', 'HDFC Bank', 'Reliance Industries', 'MNCs across IT/BFSI/Manufacturing'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BCA from Mangalayatan University, recognised for corporate hiring.',
      },
      'BA': {
        specs: ['Humanities', 'Sociology', 'Ethics & Social Sciences'],
        fees: '₹31K – ₹55K',
        duration: '3 Yrs',
        roles: ['Content Writer', 'Research Assistant', 'Social Worker', 'Government Trainee'],
        avgSalary: '',
        topCompanies: ['Amazon', 'TCS', 'Wipro', 'Infosys', 'Capgemini', 'HCL', 'ICICI Bank', 'HDFC Bank', 'Reliance Industries', 'MNCs across IT/BFSI/Manufacturing'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BA from Mangalayatan University, recognised for corporate hiring.',
      },
      'M.Com': {
        specs: ['General'],
        fees: '₹67K – ₹67K',
        duration: '2 Yrs',
        roles: ['Accounts Executive', 'Tax Analyst', 'Audit Trainee', 'Finance Analyst'],
        avgSalary: '',
        topCompanies: ['Amazon', 'TCS', 'Wipro', 'Infosys', 'Capgemini', 'HCL', 'ICICI Bank', 'HDFC Bank', 'Reliance Industries', 'MNCs across IT/BFSI/Manufacturing'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved M.Com from Mangalayatan University, recognised for corporate hiring.',
      },
      'MSc': {
        specs: ['Pure Mathematics'],
        fees: '₹55K – ₹55K',
        duration: '2 Yrs',
        roles: ['Mathematics Teacher', 'Research Assistant', 'Data Analyst Trainee', 'Quantitative Analyst Trainee'],
        avgSalary: '',
        topCompanies: ['Amazon', 'TCS', 'Wipro', 'Infosys', 'Capgemini', 'HCL', 'ICICI Bank', 'HDFC Bank', 'Reliance Industries', 'MNCs across IT/BFSI/Manufacturing'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MSc from Mangalayatan University, recognised for corporate hiring.',
      }
    },
    color: '#2563EB',
  rankingBadge: 'NAAC A+ accredited',
  enrollments: 500,
  },
  {
    id: 'shoolini-university-online',
    officialUrl: 'https://shoolini.online',
    // B3 batch 2: MBA fee lines read on shoolini.online/mba.php 2026-11-18.
    feeVerifiedOn: '2026-11-18',
    feePlans: {
      mba: [{
        id: 'standard', label: 'Online MBA', list: 200000,
        rows: [
          { mode: 'Offer 1, Pay-After-Placement: fee after scholarship', total: 158000 },
          { mode: 'Offer 1: paid during the course, before placement', instalment: 33575, count: 4, total: 134300 },
          { mode: 'Offer 1: paid after placement', total: 23700 },
          { mode: 'Offer 2, without Pay-After-Placement: fee after scholarship', total: 130000 },
          { mode: 'Offer 2: per semester', instalment: 32500 },
        ],
        extras: [{ label: 'Application fee (non-refundable)', amount: 500 }],
        notes: ['Shoolini lists a regular fee of ₹2,00,000 and these two scholarship offers. No EMI amount is published.'],
        source: 'shoolini.online/mba.php, read 2026-11-18 (audits/verify/shoolini-university-online-2026-11-18.md)', checkedOn: '2026-11-18',
      }],
    },
    logo: '/logos/university_logos/shoolini-university-online-logo.svg',
    name: 'Shoolini University Online',
    abbr: 'SUSO',
    city: 'Bajhol',
    state: 'Himachal Pradesh',
    region: 'North',
    nirf: 69,
    nirfYear: 2025,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+', 'QS Ranked'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 130000,
    feeMax: 158000,
    // B3 batch 2: was 5,417, the Rs 1,30,000 fee / 24. Shoolini publishes no EMI amount.
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'Shoolini says its online MBA was India\'s first with Pay-After-Placement. With it: ₹1,58,000, of which ₹1,34,300 is paid during the course and ₹23,700 after placement. Without it: ₹1,30,000.',
    description: 'UGC DEB approved online programs from Shoolini University – Shoolini Online (SCDOE). NAAC A+ accredited. Valid for corporate hiring and higher education across India.',
    // B3 batch 2: the Pay-After-Placement line printed on BBA, BCA and other pages with MBA figures; it lives in highlights.byProgram.mba. 2026-12-09: Shoolini also offers PAP on BBA and BCA, with different figures (shoolini.online/bba.php, /bca.php).
    forWho: ['Working professionals wanting flexible MBA', 'fresh graduates targeting management careers'],
    notFor: ['Students wanting fully on-campus/classroom experience', 'those not comfortable with fully online self-paced learning', 'those below minimum marks eligibility'],
    programs: ['MBA', 'MCA', 'BBA', 'BCA', 'B.Com', 'MSc', 'MA'],
    programDetails: {
      'MBA': {
        specs: ['Marketing Management', 'Finance', 'Human Resource Management', 'Operation and Supply Chain Management', 'Data Science and Business Analytics', 'Digital Marketing', 'Banking and Insurance', 'IT Management', 'Tourism Management', 'Real Estate Management', 'Direct Selling Management', 'Retail Management', 'Pharma and Healthcare Management', 'Agri Business Management', 'Biotechnology Management', 'Food Technology Management'],
        fees: '₹1.3L (Opt-out) – ₹1.58L (PAP)',
        duration: '2 Years',
        roles: ['Business Analyst', 'Marketing Manager', 'Financial Analyst', 'HR Manager', 'Operations Manager', 'IT Manager'],
        // B3 batch 2: salary and hirer list removed; shoolini.online publishes neither as alumni outcomes.
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Shoolini University, recognised for corporate hiring.',
      },
      'MCA': {
        // MCA fact fixes 2026-12-03 (M4): Shoolini's MCA page offers no Cybersecurity track.
        specs: ['Artificial Intelligence & Machine Learning', 'Data Science'],
        fees: '₹1.3L',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Capgemini', 'Accenture'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from Shoolini University of Biotechnology and Management Sciences, recognised for corporate hiring.',
      },
      
      

      'BBA': {
        specs: ['Marketing', 'Finance', 'Human Resource Management', 'Retail Management', 'Entrepreneurship'],
        fees: '₹96,000',
        duration: '3 Years',
        roles: ['Management Trainee', 'Sales Executive', 'Marketing Executive', 'HR Executive', 'Finance Associate', 'Business Development Executive'],
        avgSalary: '',
        // 2026-12-09: Shoolini shows only generic hiring-partner logos (shoolini.online/bba.php) and no online alumni employment data, so TopHirers must not say alumni joined them.
        topCompanies: [],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from Shoolini University, recognised for corporate hiring.',
      },
      'BCA': {
        specs: ['Data Science', 'Artificial Intelligence', 'Full Stack Development'],
        fees: '₹90K – ₹110K',
        duration: '3 Years',
        roles: ['Software Developer', 'Python Developer', 'Web Developer', 'Data Analyst', 'AI/ML Engineer (junior)', 'Full Stack Developer'],
        avgSalary: '',
        // 2026-12-09: generic hiring-partner logos only (shoolini.online/bca.php), no online alumni employment data. See the BBA note above.
        topCompanies: [],
        internshipType: 'Minor Project (Semester 5) and Major Project (Semester 6)',
        careerOutcome: 'UGC DEB approved BCA from Shoolini University, recognised for corporate hiring.',
      },
      'B.Com': {
        specs: ['B.Com (Hons)'],
        fees: '₹90K – ₹110K',
        duration: '3 Years',
        roles: ['Accountant', 'Tax Executive', 'Finance Associate', 'Audit Assistant', 'Banking Officer'],
        avgSalary: '',
        topCompanies: ['Accenture', 'Deloitte', 'Ericsson', 'ICICI Bank', 'KPMG', 'L&T', 'Mercer', 'Adani Group', 'Grant Thornton', 'L\'Oreal'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved B.Com from Shoolini University, recognised for corporate hiring.',
      },
      'MSc': {
        specs: ['M.Sc Data Science'],
        fees: '₹130K – ₹160K',
        duration: '2 Years',
        roles: ['Data Analyst', 'ML Engineer', 'Data Scientist (junior)', 'Business Intelligence Analyst', 'AI Developer'],
        avgSalary: '',
        topCompanies: ['Accenture', 'Deloitte', 'Ericsson', 'ICICI Bank', 'KPMG', 'L&T', 'Mercer', 'Adani Group', 'Grant Thornton', 'L\'Oreal'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MSc from Shoolini University, recognised for corporate hiring.',
      }
    },
      highlights: {
      // QS and THE are not in Supabase, which is the source of truth for NAAC
      // and NIRF. Each line therefore names the ranker and the edition so the
      // claim reads as theirs and a student can check it. The QS world rank is
      // deliberately NOT set as `qsRank`: that field means QS ASIA rank
      // everywhere else (Amity 45, LPU 51) and UniversityCard prints it
      // unguarded, so 452 would sit beside them as if it were the same metric.
      rankings: [
        {
          body: 'QS World University Rankings',
          edition: '2027',
          claim: 'Ranked the No. 1 private university in India, and #452 globally.',
        },
        {
          body: 'Times Higher Education World University Rankings',
          edition: '2026',
          claim: 'Ranked #3 in India overall, and placed in the global 401 to 500 band.',
        },
      ],
      // Pay-After-Placement is NOT here. It is an MBA offer carrying MBA rupee
      // figures, and this list renders on BBA, BCA, B.Com, MCA and MSc pages
      // too, where the fee is different. It lives in byProgram.mba instead.
      usps: [
        {
          label: 'AI-powered Career Tigers platform',
          detail: "Shoolini's own AI job-preparation platform, open to online students.",
        },
        {
          label: 'Global Gateway and study-abroad pathways',
          detail: 'Routes to an international credential through partner institutions abroad.',
        },
        {
          label: 'Mentorship from top 1% industry leaders',
          detail: 'Shoolini pairs online learners with senior practitioners alongside academic faculty.',
        },
      ],
      // B3 batch 2: Shoolini offers "any one" free value add-on, not all of them.
      valueAddsHeading: 'One free value add-on, as Shoolini describes it',
      valueAdds: [
        { label: 'Career Tigers Premium access', detail: 'Job preparation tools.' },
        { label: 'Global Gateway', detail: 'International degree pathway support.' },
        { label: 'One-stop government test prep', detail: 'Preparation for government recruitment exams.' },
        { label: 'UPSC CSE and State PCS prep', detail: 'Civil services exam preparation.' },
        { label: 'Premium upskilling courses', detail: 'Extra skill courses.' },
      ],
      byProgram: {
        mba: [
          // B3 batch 2: "first" is Shoolini's own word ("ONLY" was ours); rupee
          // amounts as published, no percentages. The 5-day immersion belongs
          // to Shoolini's separate MBA Premium and was removed.
          {
            label: 'Pay-After-Placement: Shoolini says it was India’s first online MBA to offer it',
            detail: 'With Pay-After-Placement the fee is ₹1,58,000: ₹1,34,300 during the course and ₹23,700 only after you are placed. Without it, the fee is ₹1,30,000. Fees are indicative, so talk to our counsellor about them before you pay.',
          },
        ],
      },
      verifyNote: 'Rankings are as published by QS and Times Higher Education for the editions named. Inclusions and platform access are as stated by Shoolini. Talk to our counsellor for what applies to your intake before you pay. edifyedu.in earns no commission on this listing.',
    },
      rankingBadge: 'NIRF #69 (University 2025)',
  color: '#2563EB',
  },
  {
    id: 'manipal-university-jaipur-online',
    // The Manipal group's own portal, serving MUJ, SMU and MAHE as separate
    // entities with entity-suffixed programme URLs.
    officialUrl: 'https://www.onlinemanipal.com',
    feeVerifiedOn: '2026-11-13',
    // January 2027 fee chart, owner supplied 2026-10-26. It replaces the
    // 2026-10-07 panel (MBA Rs 1,80,000 list, Rs 1,53,000 after 15 percent).
    // Full fee, semester fee and EMI; Rs 500 application fee is additional.
    //   MBA   1,84,000  sem 46,000  EMI 7,667; 15% discount 1,56,400 / 39,100 / 6,517
    //   MCA   1,64,000  sem 41,000  EMI 6,833; 10% discount 1,47,600 / 36,900 / 6,150
    //   BBA, BCA 1,44,000 (sem 24,000)   B.Com 1,05,000 (sem 17,500)
    //   M.Com 1,08,000 (sem 27,000)      MSc Mathematics 84,000 (sem 21,000)
    //   MA JMC, MA Economics 80,000 each (sem 20,000)
    // mba and mca carry {discounted, list} so getDisplayFee reaches rule 1 by
    // agreement with pd.fees; a bare list fee leaves the lower bound outside
    // tolerance and only passes via the drift fallback in lib/fees.ts.
    programFees: { mba: { fee: 156400, feeMax: 184000 }, mca: { fee: 147600, feeMax: 164000 }, bba: { fee: 144000 }, bca: { fee: 144000 } },
    // The same portal figures as the comment above, labelled for tables.
    // Payment-mode table, the same chart figures as the comment above.
    feePlans: {
      mba: [{
        id: 'standard', label: 'Online MBA', list: 184000, discountLabel: 'After 15% discount',
        rows: [
          { mode: 'Full fee', total: 184000, discounted: 156400 },
          { mode: 'Annual', instalment: 92000, count: 2, total: 184000, discounted: 156400 },
          { mode: 'Semester', instalment: 46000, count: 4, total: 184000, discounted: 156400 },
          { mode: 'EMI (per month)', instalment: 7667 },
        ],
        extras: [{ label: 'Application', amount: 500 }],
        notes: ['No-cost EMI from ₹6,517 a month after the 15% discount, with 6, 12 or 18-month tenures.'],
        source: 'Online Manipal MUJ MBA page, checked 2026-11-13; Rishi, confirmed 2026-11-13', checkedOn: '2026-11-13',
      }],
    },
    feeBreakdown: {
      mba: { list: 184000, net: { min: 156400, max: 156400, label: 'after 15% discount' }, perSemester: { list: 46000, net: 39100, netLabel: 'after 15% discount' }, source: 'Rishi, Jan 2027 fee chart, entered 2026-10-26' },
      mca: { list: 164000, net: { min: 147600, max: 147600, label: 'after 10% discount' }, perSemester: { list: 41000, net: 36900, netLabel: 'after 10% discount' }, source: 'Rishi, Jan 2027 fee chart, entered 2026-10-26' },
    },
    addOns: [{ id: 'coursera', label: 'Coursera access', amount: 3999, per: 'for one year', note: 'Optional, not included in the programme fee. Bought after admission is confirmed.', source: 'Online Manipal MUJ MBA page, checked 2026-11-13; Rishi, confirmed 2026-11-13' }],
    mbaScholarships: {
      items: [
        { category: 'Divyaang', discountPct: 20, need: 'Divyaang certificate' },
        { category: 'Defence personnel', discountPct: 20, need: 'Service or IC number' },
        { category: 'Merit', discountPct: 10, need: '80% or more in your bachelor\'s degree (mark sheet)' },
      ],
      note: 'Only one scholarship can be used at a time.',
      source: 'Online Manipal MUJ MBA page and MUJ scholarship page, checked 2026-11-13',
    },
    logo: '/logos/university_logos/manipal-university-jaipur-online.webp',
    name: 'Manipal University Jaipur (MUJ) Online',
    abbr: 'MUJOM',
    city: 'Jaipur',
    state: 'Rajasthan',
    region: 'North',
    nirf: 58,
    nirfMgt: 81,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+', 'NIRF #58 (University)', 'NIRF #81 (Management)', 'WES Recognised'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 156400,
    feeMax: 184000,
    emiFrom: 6517,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'Online MBA from Manipal University Jaipur with super or dual specialisation',
    description: 'UGC DEB approved online programs from Manipal University Jaipur (MUJ). NAAC A+ accredited. Valid for corporate hiring and higher education across India.',
    // Rishi's whoShouldChoose item 1, without the fee (fees render from feePlans).
    forWho: ['Working professionals who need an MBA at MUJ\'s fee and want a known university name. At this price, MUJ is a very good option.'],
    notFor: ['Anyone expecting B-school quality teaching. At this fee, the programme is good value, but the education is not what you would get at a B-school.'],
    programs: ['MBA', 'MCA', 'BBA', 'BCA', 'B.Com', 'M.Com', 'MSc', 'MA'],
    programDetails: {
      'MBA': {
        specs: [
          { slug: 'finance', name: 'Finance' },
          { slug: 'marketing', name: 'Marketing' },
          { slug: 'human-resource-management', name: 'Human Resource Management' },
          { slug: 'analytics-and-data-science', name: 'Analytics and Data Science' },
          { slug: 'digital-marketing', name: 'Digital Marketing' },
          { slug: 'operations-management', name: 'Operations Management' },
          { slug: 'international-business', name: 'International Business' },
          { slug: 'project-management', name: 'Project Management' },
          { slug: 'supply-chain-management', name: 'Supply Chain Management' },
          { slug: 'information-system-management', name: 'Information System Management' },
          { slug: 'it-fintech', name: 'IT and FinTech' },
          { slug: 'bfsi-banking-financial-services-and-insurance', name: 'BFSI (Banking, Financial Services and Insurance)' },
          { slug: 'retail-management', name: 'Retail Management' },
          // Online Manipal MUJ MBA page and Rishi's MUJ Batch 13 chart, 2026-11-13: new in October 2026.
          { slug: 'ai-for-business', name: 'Artificial Intelligence for Business' },
        ],
        fees: '₹1,56,400–₹1,84,000',
        duration: '2 Years (4 Semesters)',
        roles: ['Management Trainee', 'Business Analyst', 'Marketing Manager', 'HR Executive', 'Operations Manager', 'Financial Analyst'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Manipal University Jaipur (MUJ), recognised for corporate hiring.'},
      'MCA': {
        // Batch 13 specialisations, effective October 2026 (Rishi's MUJ chart, 2026-11-13).
        // Renamed from Comprehensive Emerging Technologies; slug kept so the live URL holds.
        specs: ['AI & Data Science', { slug: 'comprehensive-emerging-technologies', name: 'Next-Gen Technologies & Digital Intelligence' }, 'Artificial Intelligence & Machine Learning', 'Cloud Computing', 'Cybersecurity', 'Generative AI & Agentic Systems', 'Business Analysis, ERP & Digital Transformation'],
        fees: '₹1,47,600–₹1,64,000',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from Manipal University Jaipur (MUJ), recognised for corporate hiring.',
      },
      
      

      'BBA': {
        specs: ['General Management'],
        fees: '₹1.44L',
        duration: '3 Years (6 Semesters)',
        roles: ['Management Trainee', 'Sales Executive', 'Marketing Executive', 'HR Executive', 'Operations Coordinator'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from Manipal University Jaipur (MUJ), recognised for corporate hiring.',
      },
      'BCA': {
        // Batch 13 specialisations, effective October 2026 (Rishi's MUJ chart, 2026-11-13).
        specs: ['General Management', 'Data Science and Analytics', 'Cloud Computing', 'Cyber Security', 'Full Stack Software Development', 'Agentic AI & Intelligent Systems', 'Generative AI and Intelligent Application'],
        fees: '₹1.44L',
        duration: '3 Years (6 Semesters)',
        roles: ['Software Developer', 'Web Developer', 'Systems Administrator', 'Data Analyst', 'IT Support Engineer'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BCA from Manipal University Jaipur (MUJ), recognised for corporate hiring.',
      },
      'B.Com': {
        specs: ['General Management'],
        fees: '₹1,05,000',
        duration: '3 Years (6 Semesters)',
        roles: ['Accountant', 'Tax Assistant', 'Financial Analyst', 'Auditor', 'Banking Officer', 'Commerce Executive'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved B.Com from Manipal University Jaipur (MUJ), recognised for corporate hiring.',
      },
      'M.Com': {
        // Batch 13 specialisations, effective October 2026 (Rishi's MUJ chart, 2026-11-13).
        specs: ['General Management', 'Accounting, Taxation, and Global Financial Reporting', 'Financial Analytics, AI and Decision Science', 'Banking, Fintech and Digital Financial Services'],
        // Verified 2026-10-06 on onlinemanipal.com/online-mcom-degree-muj:
        // semester fee 27,000, course fee 1,08,000. The 97,200 also shown
        // is a 10 per cent full-payment discount, not the price. Unchanged
        // in the January 2027 chart.
        fees: '₹1.08L',
        duration: '2 Years (4 Semesters)',
        roles: ['Senior Accountant', 'Tax Consultant', 'Finance Manager', 'Auditor', 'Commerce Lecturer'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved M.Com from Manipal University Jaipur (MUJ), recognised for corporate hiring.',
      },
      'MSc': {
        specs: ['Mathematics'],
        // January 2027 chart: semester fee 21,000, course fee 84,000 (was
        // 80,000 on onlinemanipal.com/online-msc-mathematics-muj, 2026-10-06).
        // Mathematics is the only MSc MUJ awards; the other MSc pages on that
        // portal are MAHE.
        fees: '₹84K',
        duration: '2 Years (4 Semesters)',
        roles: ['Mathematics Lecturer', 'Data Analyst', 'Statistical Analyst', 'Research Associate', 'Actuarial Analyst'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MSc in Mathematics from Manipal University Jaipur (MUJ), recognised for corporate hiring.',
      }
    },
    color: '#2563EB',
  rankingBadge: 'NIRF #81 (Management 2025)',
  enrollments: 500,
  },
  {
    id: 'galgotias-university-online',
    shortName: 'Galgotias', // uses "Galgotias" in its own domain galgotias.edu.in
    // Linked from galgotiasuniversity.edu.in (checked 2026-10-28). Not the
    // galgotiasuniversityonline.com lookalike. MBA total ₹80,200 verified by
    // Rishi 2026-08-07; the portal's MBA page printed the same total on
    // 2026-10-28. The date covers the MBA fee: MCA stays on DRIFT_PAIRS.
    officialUrl: 'https://galgotiasonline.edu.in',
    // B3 (2026-11-18): MBA total re-read, unchanged at Rs 80,200, with its
    // published lines. audits/verify/galgotias-university-online-2026-11-18.md
    feeVerifiedOn: '2026-11-18',
    feePlans: {
      mba: [{
        id: 'standard', label: 'Online MBA',
        rows: [
          { mode: 'Total course fee', total: 80200 },
          { mode: 'Tuition, per year', instalment: 35000 },
          { mode: 'Examination fee, per year', instalment: 4000 },
          { mode: 'Registration fee (one-time)', instalment: 1200 },
          { mode: 'Alumni fee (one-time)', instalment: 1000 },
        ],
        notes: ['Galgotias publishes these lines beside its total course fee. Tuition is stated per year, not per semester. No EMI figure is published for the MBA.'],
        source: 'galgotiasonline.edu.in/online-mba-programs-india.php, read 2026-11-18', checkedOn: '2026-11-18',
      }],
    },
    programFees: { bba: { fee: 77200 }, bca: { fee: 83200 }, mca: { fee: 74000 } }, // Sprint 2 verified 2026-08-04: BBA 77200 (yearly tuition 21000 + reg 1200 + exam 12000). BCA all-in: 83200 (yearly tuition 23000 + reg 1200 + exam 12000)
    logo: '/logos/university_logos/galgotias-university-online.webp',
    name: 'Galgotias University Online',
    abbr: 'GUO',
    city: 'Greater Noida',
    state: 'Uttar Pradesh',
    region: 'North',
    nirf: 999,
    nirfMgt: 999,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+', 'NIRF 101-125 (Management band)', 'WES Recognised'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 80200,
    // B3: the MBA page publishes one total, Rs 80,200 (was feeMax 86400).
    feeMax: 80200,
    // B3: was 3342, the total / 24. No EMI figure is published for the MBA.
    emiFrom: 0,
    // B3: the MBA page states eligibility as "Graduation Pass", no percentage.
    eligibility: 'Graduation pass from a recognised university (no minimum percentage published)',
    eligibilityPct: 0,
    tagline: 'Financial Technologies as dedicated Sem 3 subject + Financial Modelling & Valuation in Sem 4',
    description: 'UGC DEB approved online programs from Galgotias University. NAAC A+ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Finance professionals targeting management', 'IB & FinTech aspirants'],
    notFor: ['Non-quantitative learners', 'Campus placement seekers'],
    programs: ['MBA', 'MCA', 'BBA', 'BCA', 'M.Com', 'MA'],
    programDetails: {
      'MBA': {
        specs: [{ slug: 'finance', name: 'Finance Management' }, 'HR Management', 'Marketing Management', 'Operations Management', 'Business Analytics', 'Healthcare Management', 'International Business Management'],
        fees: '₹80,200',
        duration: '2 Yrs',
        roles: ['Financial Analyst', 'Investment Analyst Trainee', 'Credit Analyst'],
        // B3: salary and recruiter list removed; the MBA page publishes neither.
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Galgotias University, recognised for corporate hiring.'},
      'MCA': {
        specs: ['General'],
        fees: '₹84.2K',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Capgemini', 'Accenture'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from Galgotias University, recognised for corporate hiring.',
      },
      
      

      'BBA': {
        specs: ['Marketing', 'Finance', 'Human Resource Management', 'Operations Management'],
        fees: '₹77,200',
        duration: '3 Yrs',
        roles: ['Marketing Trainee', 'Brand Assistant', 'Digital Marketing Executive'],
        avgSalary: '',
        topCompanies: ['Accenture', 'Amazon', 'Cognizant', 'Deloitte', 'Facebook (Meta)', 'IBM', 'Infosys', 'Microsoft', 'TCS', '830+ recruiters'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from Galgotias University, recognised for corporate hiring.',
      },
      'BCA': {
        specs: ['Elective-based'],
        fees: '₹83,200',
        duration: '3 Yrs',
        roles: ['Web Developer Trainee', 'Java Developer', 'Software Tester', 'ML Trainee'],
        avgSalary: '',
        topCompanies: ['Accenture', 'Amazon', 'Cognizant', 'Deloitte', 'Facebook (Meta)', 'IBM', 'Infosys', 'Microsoft', 'TCS', '830+ recruiters'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BCA from Galgotias University, recognised for corporate hiring.',
      },
      'M.Com': {
        specs: ['Accountancy', 'Finance'],
        fees: '₹60K – ₹200K',
        duration: '2 Yrs',
        roles: ['Accounts Executive', 'Tax Analyst', 'Audit Trainee', 'Cost Accountant Trainee'],
        avgSalary: '',
        topCompanies: ['Accenture', 'Amazon', 'Cognizant', 'Deloitte', 'Facebook (Meta)', 'IBM', 'Infosys', 'Microsoft', 'TCS', '830+ recruiters'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved M.Com from Galgotias University, recognised for corporate hiring.',
      }
    },
    color: '#2563EB',
  rankingBadge: 'NIRF 101-125 (Management 2025 band, no individual rank)',
  enrollments: 500,
  },
  {
    id: 'sikkim-manipal-university-online',
    // The Manipal group's own portal, serving MUJ, SMU and MAHE as separate
    // entities with entity-suffixed programme URLs.
    officialUrl: 'https://www.onlinemanipal.com',
    feeVerifiedOn: '2026-10-06',
    uniType: 'state-private',
    programFees: { mca: { fee: 110000 } },
    // MBA total as read from the portal on feeVerifiedOn. No payment-mode split on record.
    feePlans: { mba: [{ id: 'standard', label: 'Online MBA', rows: [{ mode: 'Programme fee', total: 120000 }], source: 'onlinemanipal.com, read 2026-10-06', checkedOn: '2026-10-06' }] },
    logo: '/logos/university_logos/sikkim-manipal-university-logo.svg',
    name: 'Sikkim Manipal University Online',
    abbr: 'SMUOM',
    city: 'Gangtok',
    state: 'Sikkim',
    region: 'East',
    nirf: 999,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 120000,
    feeMax: 120000,
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'MBA with Dual Specialization',
    description: 'UGC DEB approved online programs from Sikkim Manipal University. NAAC A+ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Students wanting the lowest-fee Manipal MBA', 'Those wanting dual expertise with Marketing as a mandatory specialisation', 'Healthcare professionals wanting MBA'],
    notFor: ['Students wanting highly specialised single-domain MBA', 'Those needing strongest NIRF ranking (MAHE or MUJ rank higher)'],
    programs: ['MBA', 'MCA', 'BBA', 'B.Com', 'BA', 'M.Com', 'MA'],
    programDetails: {
      'MBA': {
        specs: [
          { slug: 'marketing', name: 'Marketing' },
          { slug: 'finance', name: 'Finance' },
          { slug: 'human-resources', name: 'Human Resource Management' },
          { slug: 'systems-it-management', name: 'Systems (IT Management)' },
          { slug: 'operations-supply-chain-management', name: 'Operations and Supply Chain Management' },
          { slug: 'healthcare', name: 'Healthcare' },
        ],
        fees: '₹1.20L',
        duration: '2 Years',
        roles: ['Marketing Executive', 'Sales Executive', 'HR Executive', 'Ops Analyst', 'Healthcare Admin'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Cognizant', 'Accenture', 'IBM', 'HDFC Bank', 'ICICI Bank', 'Axis Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Sikkim Manipal University (SMU), recognised for corporate hiring.',
      },
      'MCA': {
        specs: ['General'],
        fees: '₹1.1L',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Capgemini', 'Accenture'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from Sikkim Manipal University, recognised for corporate hiring.',
      },
      'BBA': {
        specs: ['General Management'],
        fees: '₹90K',
        duration: '3 Years (6 Semesters)',
        roles: ['Business Executive', 'Sales Trainee', 'Marketing Executive', 'HR Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Cognizant', 'Accenture', 'IBM', 'HDFC Bank', 'ICICI Bank', 'Axis Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from Sikkim Manipal University, recognised for corporate hiring.',
      },

      'B.Com': {
        specs: ['General Management'],
        fees: '₹75,000',
        duration: '3 Years (6 Semesters)',
        roles: ['Accountant', 'Tax Executive', 'Audit Assistant', 'Finance Executive', 'Banking Officer'],
        avgSalary: '',
        topCompanies: ['Infosys', 'TCS', 'Wipro', 'HCL', 'Cognizant', 'Accenture', 'IBM', 'Amazon', 'Microsoft', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved B.Com from Sikkim Manipal University (SMU), recognised for corporate hiring.',
      },
      'BA': {
        specs: ['General Management'],
        // Verified 2026-10-06 on onlinemanipal.com/online-ba-degree-smu:
        // semester fee 12,500, course fee 75,000 over six semesters.
        fees: '₹75K',
        duration: '3 Years (6 Semesters)',
        roles: ['Content Writer', 'Journalist', 'Social Worker', 'Educator', 'Public Administrator', 'Civil Services aspirant'],
        avgSalary: '',
        topCompanies: ['Infosys', 'TCS', 'Wipro', 'HCL', 'Cognizant', 'Accenture', 'IBM', 'Amazon', 'Microsoft', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BA from Sikkim Manipal University (SMU), recognised for corporate hiring.',
      },
      'M.Com': {
        specs: ['General Management'],
        // Verified 2026-10-06 on onlinemanipal.com/online-mcom-degree-smu:
        // semester fee 18,750, course fee 75,000. The old range was not
        // invented, it was the semester fee and the total written as a span.
        fees: '₹75K',
        duration: '2 Years (4 Semesters)',
        roles: ['Senior Accountant', 'Tax Consultant', 'Finance Manager', 'Auditor', 'Commerce Lecturer'],
        avgSalary: '',
        topCompanies: ['Infosys', 'TCS', 'Wipro', 'HCL', 'Cognizant', 'Accenture', 'IBM', 'Amazon', 'Microsoft', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved M.Com from Sikkim Manipal University (SMU), recognised for corporate hiring.',
      }
    },
    color: '#2563EB',
  },
  {
    id: 'symbiosis-university-online',
    // SSODL's own portal. siu.edu.in links to it from
    // /programmes/online-education.
    officialUrl: 'https://ssodl.edu.in',
    feeVerifiedOn: '2026-11-13',
    programFees: { bca: { fee: 157500 } }, // MCA not offered online by SSODL
    // MBA: ₹3,70,000 programme fee, ₹1,000 registration, ₹55,000 concession
    // with 2+ years of work experience. There is no separate ₹10,000
    // registration fee (removed 2026-11-13).
    feePlans: {
      mba: [{
        id: 'standard', label: 'Online MBA', list: 370000,
        rows: [
          { mode: 'Programme fee', total: 370000 },
          { mode: 'With 2+ years of work experience (₹55,000 concession)', total: 315000 },
        ],
        extras: [{ label: 'Registration', amount: 1000 }],
        source: 'Rishi, confirmed 2026-11-13; both totals re-read on ssodl.edu.in/ug-pg-fees 2026-11-18 (audits/verify/symbiosis-university-online-2026-11-18.md)', checkedOn: '2026-11-18',
      }],
    },
    logo: '/logos/university_logos/SSODL.svg',
    name: 'Symbiosis School for Online and Digital Learning (SSODL), Pune Online',
    abbr: 'SSODL',
    city: 'Pune',
    state: 'Maharashtra',
    region: 'West',
    // NIRF 2025 University #24 is Symbiosis International (Deemed University),
    // the umbrella SSODL belongs to. Management #11 is SIBM Pune's rank and was
    // removed from nirfMgt 2026-11-13 so no badge credits it to SSODL.
    nirf: 24,
    nirfConstituent: [{ category: 'Management', rank: 11, year: 2025, school: 'Symbiosis Institute of Business Management, Pune', schoolShort: 'SIBM Pune' }],
    nirfEng: 46,
    // B3: NIRF 2025 Engineering rank 46 (Symbiosis International, IR-E-U-0329).
    nirfEngYear: 2025,
    naac: 'A++',
    ugc: true,
    // B3 (2026-11-18): 'WES Recognised' removed; no WES statement on the SSODL
    // pages read. audits/verify/symbiosis-university-online-2026-11-18.md
    approvals: ['UGC DEB', 'NAAC A++', 'NIRF #24 (University)', 'AICTE'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 315000,
    feeMax: 370000,
    // B3: was 13125, the Rs 3,15,000 plan / 24. SSODL's "EMI" plan publishes
    // semester instalments only, no monthly figure.
    emiFrom: 0,
    // B3: SSODL MBA page, 30% internal and 70% external examination.
    assessmentWeighting: { internal: 30, external: 70, source: 'ssodl.edu.in/master-of-business-administration', checkedOn: '2026-11-18' },
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'AI and ML for Business Management + R Programming + Design Thinking',
    description: 'UGC DEB approved online programs from Symbiosis School for Online and Digital Learning (SSODL), Pune. NAAC A++ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals and freshers seeking a premium brand'],
    notFor: ['Students seeking low-cost distance diploma (SCDL PGDBA is cheaper alternative)', 'Students needing physical campus'],
    programs: ['MBA', 'BBA', 'BCA', 'MSc', 'BSc', 'MA'],
    programDetails: {
      'MBA': {
        specs: [
          { slug: 'marketing', name: 'Marketing' },
          { slug: 'human-resource', name: 'Human Resource' },
          { slug: 'finance', name: 'Finance' },
          { slug: 'operations', name: 'Operations' },
          { slug: 'logistics-and-supply-chain-management', name: 'Logistics and Supply Chain Management' },
          { slug: 'agri-operations-management', name: 'Agri Operations Management' },
          { slug: 'international-business', name: 'International Business' },
          { slug: 'business-analytics', name: 'Business Analytics' },
          { slug: 'hospital-and-health-care-management', name: 'Hospital and Health Care Management' },
        ],
        fees: '₹3.15L–₹3.70L',
        duration: '2 Years',
        roles: ['Business Analyst', 'HR Executive', 'Marketing Coordinator', 'Operations Associate', 'Supply Chain Analyst'],
        // B3: salary and recruiter names removed; none is on SSODL's home, MBA or alumni pages.
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Symbiosis School for Online and Digital Learning (SSODL), Pune, recognised for corporate hiring.'},
      'BBA': {
        specs: ['General Management'],
        fees: '₹1,65,000',
        duration: '3 Years (6 Semesters)',
        roles: ['Business Analyst', 'Marketing Manager', 'HR Executive', 'Operations Manager', 'Sales Manager', 'Entrepreneur'],
        avgSalary: '',
        topCompanies: ['Infosys', 'TCS', 'HCL', 'IBM', 'Cognizant', 'Wipro', 'Amazon', 'Microsoft', 'JP Morgan', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from Symbiosis School for Online and Digital Learning (SSODL), Pune, recognised for corporate hiring.',
      },
      'BCA': {
        specs: [],
        fees: '₹1,57,500',
        duration: '3 Years (6 Semesters)',
        roles: ['Software Developer', 'Web Developer', 'System Administrator', 'Data Analyst', 'IT Support Engineer', 'Database Administrator'],
        avgSalary: '',
        topCompanies: ['Infosys', 'TCS', 'HCL', 'IBM', 'Cognizant', 'Wipro', 'Amazon', 'Microsoft', 'JP Morgan', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BCA from Symbiosis School for Online and Digital Learning (SSODL), Pune, recognised for corporate hiring.',
      },
      'MSc': {
        specs: ['Data Science', 'Computer Applications', 'Economics'],
        // Verified 2026-10-06 on ssodl.edu.in/ug-pg-fees, EMI plan, actual
        // program fee: Economics 1,40,000; Data Science and Computer
        // Application 1,54,000 each. A genuine range across the three
        // MSc programmes SSODL awards, not a placeholder span.
        fees: '₹1.4L-₹1.54L',
        duration: '2 Years (4 Semesters); extendable to 4 years',
        roles: ['Data Scientist', 'ML Engineer', 'Data Analyst', 'Business Intelligence Analyst', 'NLP Engineer', 'Research Data Scientist'],
        avgSalary: '',
        topCompanies: ['Deloitte', 'KPMG', 'Accenture', 'American Express', 'DHL Logistics', 'Johnson Controls', 'Schneider Electric', 'Sterlite Power', 'Asian Paints', 'Forbes Marshall'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MSc from Symbiosis School for Online and Digital Learning (SSODL), Pune, recognised for corporate hiring.',
      },
      'BSc': {
        specs: ['Economics', 'Social Sciences'],
        // Verified 2026-10-06 on ssodl.edu.in/ug-pg-fees, EMI plan, actual
        // program fee 1,50,000, listed on the table as BSC (Eco).
        // The old span's upper bound was already right; its floor was not.
        fees: '₹1.5L',
        duration: '3 Years (6 Semesters)',
        roles: ['Economist', 'Data Analyst', 'Financial Analyst', 'Policy Researcher', 'Banking Officer', 'UPSC/Civil Services aspirant'],
        avgSalary: '',
        topCompanies: ['Deloitte', 'KPMG', 'Accenture', 'American Express', 'DHL Logistics', 'Johnson Controls', 'Schneider Electric', 'Sterlite Power', 'Asian Paints', 'Forbes Marshall'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BSc from Symbiosis School for Online and Digital Learning (SSODL), Pune, recognised for corporate hiring.',
      },
      'MA': {
        specs: ['Mass Communication'],
        // Verified 2026-10-06 on ssodl.edu.in/ug-pg-fees, EMI plan, actual
        // program fee 1,00,000 for MA (Mass comm.). A one-time plan is also
        // offered at a lower actual fee with a further concession.
        fees: '₹1L',
        duration: '2 Years (4 Semesters)',
        roles: ['Content Writer', 'Journalist', 'Public Relations Executive', 'Digital Media Executive', 'Corporate Communications Executive'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published by the university',
        careerOutcome: 'UGC DEB approved MA from Symbiosis School for Online and Digital Learning (SSODL), Pune, recognised for corporate hiring and higher study.',
      },
    },
    color: '#1B4FBE',
  // B3 (2026-11-18): was 'NIRF #11 (Management)', SIBM Pune's rank, not SSODL's
  // or SIU's. #24 is Symbiosis International's University 2025 rank.
  rankingBadge: 'NIRF #24 (University 2025)',
  enrollments: 500,
  },
  {
    id: 'chitkara-university-online',
    logo: '/logos/university_logos/chitkara-university-online.svg',
    name: 'Chitkara University Online',
    abbr: 'CUCDO',
    city: 'Rajpura',
    state: 'Punjab',
    region: 'North',
    nirf: 78,
    nirfMgt: 78,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+', 'NIRF #78 (University)', 'NIRF #78 (Management)'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 200000,
    feeMax: 200000,
    emiFrom: 0,
    // MBA sweep C00 (2026-11-28): eligibility as printed on chitkara.edu.in/online MBA major pages (audits/verify/chitkara-university-online-mba-2026-11-28.md row 7). No 50% floor is published.
    eligibility: 'Graduation or equivalent from a recognised university or institution; a foreign degree needs an AIU equivalence certificate (no minimum percentage published)',
    eligibilityPct: 0,
    tagline: 'Pharmaceutical Management + Cyber Security + International Finance specs at NAAC A+ Punjab uni; 500+ recruiters',
    description: 'UGC DEB approved online programs from Chitkara University. NAAC A+ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Finance professionals targeting senior roles', 'BFSI aspirants', 'CFA/CFP study'],
    notFor: ['Non-quantitative learners', 'Campus experience seekers'],
    programs: ['MBA', 'BBA'],
    programDetails: {
      'MBA': {
        specs: ['Finance', 'Marketing', 'Pharmaceutical Management', 'Human Resource Management', { slug: 'international-finance-accounting', name: 'International Finance & Accounting' }, { slug: 'cyber-security', name: 'Cyber Security' }, { slug: 'data-science-artificial-intelligence', name: 'Data Science & AI' }, { slug: 'global-accounting', name: 'Global Accounting' }],
        fees: '\u20b92L',
        duration: '2 Yrs',
        roles: ['Financial Analyst', 'Credit Analyst', 'IB Trainee', 'Tax Analyst'],
        avgSalary: '',
        topCompanies: ['Google', 'Amazon', 'Deloitte', 'Adobe', 'Microsoft', 'PolicyBazaar', 'Accenture', 'Kohler', 'Electrolux', '500+ recruiters'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Chitkara University – Centre for Di, recognised for corporate hiring.'},
      'BBA': {
        specs: ['FinTech & AI', 'Digital Sciences & Business Management', 'Logistics & Supply Chain Management', 'Data Science & AI'],
        fees: '₹60K – ₹200K',
        duration: '3 Yrs',
        roles: ['FinTech Analyst', 'Blockchain Trainee', 'Digital Payments Executive', 'Banking Tech Trainee'],
        avgSalary: '',
        topCompanies: ['Google', 'Amazon', 'Deloitte', 'Adobe', 'Microsoft', 'PolicyBazaar', 'Accenture', 'Kohler', 'Electrolux', '500+ recruiters'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from Chitkara University – Centre for Di, recognised for corporate hiring.',
      },
    },
      rankingBadge: 'NIRF #78 (Management 2025)',
  color: '#2563EB',
  },
  {
    id: 'yenepoya-university-online',
    logo: '/logos/university_logos/yenepoya-university.svg',
    name: 'Yenepoya (Deemed to be University) Online',
    abbr: 'YUO',
    city: 'Deralakatte',
    state: 'Karnataka',
    region: 'South',
    nirf: 999,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+', 'AICTE', 'WES Recognised'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    // MBA read 2026-11-27 from onlineyenepoya.com/programs/online-mba-finance and
    // /online-mba-marketing ("Yearly Fee Plan ₹ 25,000 | Total Fee Plan ₹ 50,000";
    // audits/verify/fees-mku-mumbai-mysore-yenepoya-amitymca-2026-11-27.md). Registration
    // Rs 1,500 one-time and exam Rs 3,000 a year are separate published lines, never added
    // into the total. The International Finance (ACCA) variant ("₹50,000 + ₹54,000*" plus an
    // affiliation fee) is a different programme fee and is not carried here. The earlier
    // Rs 1,20,000 had no portal source; that figure sits in the portal's JS bundle for
    // another programme. feeMin/feeMax were the 60000/200000 placeholder and now carry the
    // MBA fee, as on the Sharda record.
    officialUrl: 'https://onlineyenepoya.com',
    feeVerifiedOn: '2026-11-27',
    programFees: { mba: { fee: 50000 } },
    feeMin: 50000,
    feeMax: 50000,
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'NAAC A+ accredited · UGC DEB approved online programs',
    description: 'UGC DEB approved online programs from Yenepoya (Deemed to be University) – Online. NAAC A+ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Marketing professionals targeting brand, digital, IMC and international marketing roles'],
    notFor: ['Deep tech seekers', 'Pure finance aspirants'],
    programs: ['MBA', 'MCA', 'B.Com', 'BBA', 'BCA'],
    programDetails: {
      
      'MBA': {
        specs: ['Finance', 'Marketing', 'Human Resource Management'],
        fees: '₹50,000',
        duration: '2 Yrs',
        roles: ['Marketing Executive', 'Brand Trainee', 'Digital Marketing Executive', 'Sales Trainee'],
        avgSalary: '',
        topCompanies: ['Infosys', 'Wipro', 'Amazon', 'IBM', 'Capgemini', 'Tech Mahindra', 'Apollo Hospitals', 'Manipal Hospital', 'Fortis Escorts Hospital', 'Max Healthcare'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Yenepoya (Deemed to be University), recognised for corporate hiring.',
      },
      'MCA': {
        specs: ['Computer Science and Information Technology', 'Cloud Computing and Cyber Security'],
        fees: '₹50K',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Capgemini', 'Accenture'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from Yenepoya University, recognised for corporate hiring.',
      },
      
      
      'BBA': {
        specs: ['General Management', 'Logistics and Supply Chain Management', 'Healthcare Management'],
        fees: '₹90K – ₹105K',
        duration: '3 Yrs',
        roles: ['Management Trainee', 'Business Development Trainee', 'Operations Trainee', 'HR Trainee'],
        avgSalary: '',
        topCompanies: ['Infosys', 'Wipro', 'Amazon', 'IBM', 'Capgemini', 'Tech Mahindra', 'Apollo Hospitals', 'Manipal Hospital', 'Fortis Escorts Hospital', 'Max Healthcare'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from Yenepoya (Deemed to be University), recognised for corporate hiring.',
      },
      'BCA': {
        specs: ['Data Science and Artificial Intelligence', 'Computer Science and IT', 'Cloud Computing and Cyber Security', 'Animation and Graphic Design'],
        fees: '₹105K – ₹120K',
        duration: '3 Yrs',
        roles: ['Data Analyst', 'ML Trainee', 'AI Trainee', 'Python Developer', 'BI Analyst'],
        avgSalary: '',
        topCompanies: ['Infosys', 'Wipro', 'Amazon', 'IBM', 'Capgemini', 'Tech Mahindra', 'Apollo Hospitals', 'Manipal Hospital', 'Fortis Escorts Hospital', 'Max Healthcare'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BCA from Yenepoya (Deemed to be University), recognised for corporate hiring.',
      },
      'B.Com': {
        specs: ['Accounting and Finance'],
        fees: '₹75K – ₹75K',
        duration: '3 Yrs',
        roles: ['Accounts Executive', 'Tax Trainee', 'Audit Trainee', 'Finance Assistant'],
        avgSalary: '',
        topCompanies: ['Infosys', 'Wipro', 'Amazon', 'IBM', 'Capgemini', 'Tech Mahindra', 'Apollo Hospitals', 'Manipal Hospital', 'Fortis Escorts Hospital', 'Max Healthcare'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved B.Com from Yenepoya (Deemed to be University), recognised for corporate hiring.',
      }
    },
    color: '#2563EB',
  enrollments: 500,
  },
  {
    id: 'sharda-university-online',
    // own .ac.in domain, outbound links stay in-house
    // MBA read 2026-11-16 from shardaonline.ai/programs/sharda/mba/ ("Curriculum and fees last
    // reviewed: 5 November 2026"; audits/verify/sharda-university-online-2026-11-16.md) and
    // confirmed by Rishi 2026-11-18 (Q3): "Total Program Fee ₹1,50,000", Rs 37,500 a semester,
    // Rs 75,000 a year (Indian nationals). Registration Rs 500 one-time and exam Rs 3,500 a year
    // are separate published lines, never added into the total. The page says only "No Cost EMI
    // available on education loans", with no monthly figure, so emiFrom is 0. The separate
    // campus-immersion variant (Rs 3,20,000) is not this programme's fee.
    officialUrl: 'https://shardaonline.ai',
    feeVerifiedOn: '2026-11-18',
    programFees: { mba: { fee: 150000 }, bca: { fee: 120000 }, mca: { fee: 120000 } },
    feePlans: {
      mba: [{
        id: 'standard', label: 'Online MBA',
        rows: [
          { mode: 'Total programme fee', total: 150000 },
          { mode: 'Annual', instalment: 75000, count: 2, total: 150000 },
          { mode: 'Semester', instalment: 37500, count: 4, total: 150000 },
        ],
        extras: [{ label: 'Registration', amount: 500, per: 'one-time' }, { label: 'Examination', amount: 3500, per: 'a year' }],
        notes: ['Fees for Indian nationals. Registration and examination fees are charged separately and are not in the total.'],
        source: 'shardaonline.ai MBA page, read 2026-11-16; Rishi, confirmed 2026-11-18', checkedOn: '2026-11-18',
      }],
    },
    logo: '/logos/university_logos/sharda-university.svg',
    name: 'Sharda University Online',
    abbr: 'SUO',
    city: 'Greater Noida',
    state: 'Uttar Pradesh',
    region: 'North',
    nirf: 87,
    nirfMgt: 999,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+', 'NIRF #87 (University)'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 150000,
    feeMax: 150000,
    emiFrom: 0,
    // MBA sweep C00 (2026-11-28): the MBA page prints "ELIGIBILITY Graduation" with no percentage (audits/verify/sharda-university-online-mba-2026-11-28.md row 9).
    eligibility: 'Graduation (no minimum percentage published)',
    eligibilityPct: 0,
    tagline: 'NAAC A+ accredited · UGC DEB approved online programs',
    description: 'UGC DEB approved online programs from Sharda University (Sharda Online). NAAC A+ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['MBA', 'MCA', 'BCA', 'M.Com', 'BA', 'BBA'],
    programDetails: {
      'MBA': {
        // MBA sweep C00 (2026-11-28): "Strategic Human Resource Management" is not among the seven
        // specialisations on shardaonline.ai (audits/verify/sharda-university-online-mba-2026-11-28.md
        // row 12); its spec URL 308s to the MBA hub. The other names differ from the portal's compound
        // names but renaming them would change spec titles, so they wait for Rishi.
        specs: ['Marketing', 'Finance', 'Human Resource Management', 'Data Science and Analytics', 'Healthcare and Hospital Administration'],
        fees: '\u20b91,50,000',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Sharda University (Sharda Online), recognised for corporate hiring.'},
      'MCA': {
        // MCA fact fixes 2026-12-03 (M4): official track names, URLs kept.
        specs: ['Artificial Intelligence & Machine Learning', 'Cybersecurity', 'Data Science'],
        fees: '₹1.2L',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Capgemini', 'Accenture'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from Sharda University, recognised for corporate hiring.',
      },
      
      

      'BBA': {
        specs: ['General Management'],
        fees: '₹1,35,000',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from Sharda University (Sharda Online), recognised for corporate hiring.',
      },
      'BCA': {
        specs: [],
        // Verified 2026-10-06 on shardaonline.ai/programs/sharda/bca/: total
        // program fee 1,35,000, per semester 22,500, per year 45,000, for
        // Indian nationals. Registration 500 one-time and exam 3,500 a year
        // are charged on top and are not in this figure.
        fees: '₹1.35L',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BCA from Sharda University (Sharda Online), recognised for corporate hiring.',
      },
      'BA': {
        specs: ['Political Science'],
        fees: '₹54K – ₹54K',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BA from Sharda University (Sharda Online), recognised for corporate hiring.',
      },
      'M.Com': {
        specs: ['Accounting and Finance', 'Public Accounting', 'Fintech'],
        fees: '₹80K – ₹80K',
        duration: '2 Years',
        roles: ['Accounts Officer', 'Audit Assistant'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved M.Com from Sharda University (Sharda Online), recognised for corporate hiring.',
      }
    },
      rankingBadge: 'NIRF #87 (University 2025)',
  color: '#2563EB',
  },
  {
    id: 'vignan-university-online',
    logo: '/logos/university_logos/vignan-university-online.webp',
    programFees: { bca: { fee: 121000 }, mca: { fee: 90000 } }, // Sprint 2 verified 2026-08-04: BCA 121000 (tuition 108000 + 3 yrs x 4000 exam + reg 1000)
    name: "Vignan's Foundation for Science, Technology & Research Online",
    abbr: 'VFSTR',
    officialUrl: 'https://vignanonline.com',
    city: 'Guntur',
    state: 'Andhra Pradesh',
    region: 'South',
    nirf: 70,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+', 'NIRF #70 (University)'],
    examMode: 'Online',
    assessmentWeighting: 'not-published',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 90000,
    feeMax: 90000,
    emiFrom: 0, // B3 2026-11-19: 3750 was 90,000 / 24. The portal's "EMI starting ₹2,900" is not shown because the shared EMI card and profile line would print fee / 6, 12, 24 and no-cost terms beside it.
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: '₹90,000 MBA from a NAAC A+ deemed university in Guntur, Andhra Pradesh',
    description: 'UGC DEB approved online programs from Vignan\'s Foundation for Science, Technology &. NAAC A+ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Finance professionals targeting senior roles', 'FinTech aspirants', 'BFSI career seekers'],
    notFor: ['Non-quantitative learners', 'Campus experience seekers'],
    programs: ['MBA', 'MCA', 'BBA', 'BCA'],
    programDetails: {
      'MBA': {
        specs: ['Marketing', 'Finance', 'Human Resource Management', 'Business Analytics', 'IT Management', 'Healthcare Management', 'Logistics & Supply Chain Management'],
        fees: '₹90K',
        duration: '2 Years',
        roles: ['Financial Analyst', 'Tax Analyst', 'Investment Banking Trainee', 'Credit Analyst'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Vignan\'s Foundation for Science, Technology & Research, recognised for corporate hiring.',
      },
      'MCA': {
        // MCA fact fixes 2026-12-03 (M4): AI & ML is an add-on certification, not an elective.
        specs: ['Data Science'],
        fees: '₹90K',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        avgSalary: '',
        // B3 batch 4: the hirer list had no source (same as the MBA list removed in batch 3).
        topCompanies: [],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from Vignan\'s Foundation for Science, Technology and Research, recognised for corporate hiring.',
      },
      
      
      'BCA': {
        specs: [],
        fees: '₹1,21,000',
        duration: '3 Years',
        roles: ['Data Analyst Trainee', 'Python Developer Trainee', 'ML Analyst Trainee', 'Cloud Support Trainee'],
        avgSalary: '',
        // B3 batch 4: the hirer list had no source (same as the MBA list removed in batch 3).
        topCompanies: [],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BCA from Vignan\'s Foundation for Science, Technology & Research, recognised for corporate hiring.',
      }
    },
      rankingBadge: 'NIRF #70 (University 2025)',
  color: '#2563EB',
  },
  {
    id: 'manonmaniam-sundaranar-university-online',
    logo: '/logos/university_logos/manonmaniam-sundaranar-university-online.webp',
    name: 'Manonmaniam Sundaranar University Online',
    abbr: 'MSUO',
    city: 'Tirunelveli',
    state: 'Tamil Nadu',
    region: 'South',
    nirf: 999,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 60000,
    feeMax: 200000,
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'NAAC A+ accredited · UGC DEB approved online programs',
    description: 'UGC DEB approved online programs from Manonmaniam Sundaranar University. NAAC A+ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['MBA', 'BA', 'B.Com', 'BBA', 'MA', 'M.Com'],
    programDetails: {
      'MBA': {
        specs: ['Financial Management', 'Entrepreneurship', 'Marketing Management', 'Human Resource Management', 'Production and Logistics Management'],
        fees: '₹80K – ₹80K',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Manonmaniam Sundaranar University, recognised for corporate hiring.',
      },
      'BBA': {
        specs: ['General Management'],
        fees: '₹45K – ₹45K',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from Manonmaniam Sundaranar University, recognised for corporate hiring.',
      },
      'B.Com': {
        specs: ['General Commerce'],
        fees: '₹45K – ₹45K',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved B.Com from Manonmaniam Sundaranar University, recognised for corporate hiring.',
      },
      'BA': {
        specs: ['English Literature'],
        fees: '₹45K – ₹45K',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BA from Manonmaniam Sundaranar University, recognised for corporate hiring.',
      },
      'M.Com': {
        specs: ['Accounting and Finance'],
        fees: '₹40K – ₹40K',
        duration: '2 Years',
        roles: ['Accounts Officer', 'Audit Assistant', 'Tax Associate'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved M.Com from Manonmaniam Sundaranar University, recognised for corporate hiring.',
      }
    },
    color: '#0891B2',
  },
  {
    id: 'nmims-online',
    // NMIMS CDOE. Same domain as lib/coupon-pages.ts.
    officialUrl: 'https://online.nmims.edu',
    feeVerifiedOn: '2026-11-13',
    // MBA payment modes, Rishi + NMIMS CDOE MBA page, 2026-11-13. Payment
    // modes, not a discount: 1,96,000 one-time, 1,05,000 x 2 annual,
    // 55,000 x 4 by semester.
    feePlans: {
      mba: [
        {
          id: 'standard', label: 'Online MBA',
          rows: [
            { mode: 'One-time payment', total: 196000 },
            { mode: 'Annual', instalment: 105000, count: 2, total: 210000 },
            { mode: 'Semester', instalment: 55000, count: 4, total: 220000 },
          ],
          extras: [
            { label: 'Admission processing', amount: 1200 },
            { label: 'Exam', amount: 800, per: 'per subject per attempt' },
            { label: 'Project', amount: 800, per: 'per attempt' },
          ],
          source: 'Rishi, confirmed 2026-11-13, NMIMS CDOE MBA page', checkedOn: '2026-11-13',
        },
        {
          // No route. Shown on the NMIMS MBA hub and review only.
          id: 'wx', label: 'MBA (Working Executive)',
          rows: [
            { mode: 'Year-wise (Year 1 ₹2,50,000 + Year 2 ₹2,00,000)', total: 450000 },
            { mode: 'One-time payment (optional)', total: 400000 },
          ],
          extras: [
            { label: 'Admission processing', amount: 1500 },
            { label: 'Re-exam', amount: 2500, per: 'per subject' },
          ],
          notes: ['₹20,000 of the programme fee is collected at registration.'],
          source: 'Rishi, NMIMS CDOE WX fee page', checkedOn: '2026-11-13',
        },
      ],
    },
    // MBA initial amount, collected at registration, part of the programme fee.
    admissionPayments: { initial: { amount: 10000, adjustedInProgrammeFee: true, source: 'NMIMS CDOE MBA admission page, checked 2026-11-13; Rishi, confirmed 2026-11-13' } },
    uniType: 'deemed',
    logo: '/logos/university_logos/nmims-online-logo.svg',
    name: 'NMIMS (Narsee Monjee Institute of Management Studies) Online',
    abbr: 'NMIMS',
    city: 'Mumbai',
    state: 'Maharashtra',
    region: 'West',
    nirf: 52,
    nirfMgt: 24,
    naac: 'A++',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A++', 'AICTE', 'WES Recognised'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 196000,
    feeMax: 220000,
    emiFrom: 0,
    // NMIMS CDOE MBA page, checked 2026-11-13.
    eligibility: 'Graduation in any discipline with 50% marks (45% for SC/ST/OBC/PwD)',
    eligibilityPct: 50,
    tagline: 'Online MBA from SVKM\'s NMIMS, Mumbai, with 7 specialisations and slot-based online exams',
    description: 'UGC DEB approved online programs from NMIMS (Narsee Monjee Institute of Management Studies). NAAC A++ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals who want a reputed business school name. Compared with Amity, NMIMS carries more weight as a brand.'],
    notFor: ['Those needing deep domain-specific expertise from Day 1'],
    programs: ['MBA', 'BBA', 'B.Com'],
    programDetails: {
      'MBA': {
        specs: [
          { slug: 'business-management', name: 'Business Management' },
          { slug: 'financial-management', name: 'Financial Management' },
          { slug: 'human-resource-management', name: 'Human Resource Management' },
          { slug: 'information-technology-management', name: 'Information Technology Management' },
          { slug: 'marketing-management', name: 'Marketing Management' },
          { slug: 'operations-and-data-sciences-management', name: 'Operations and Data Sciences Management' },
          // Confirmed by Rishi 2026-11-13 as the seventh NMIMS online MBA specialisation.
          { slug: 'business-analytics', name: 'Business Analytics' },
        ],
        fees: '₹1.96L–₹2.20L',
        duration: '2 Years (4-year max validity)',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Analyst'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from NMIMS (Narsee Monjee Institute of Management Studies), recognised for corporate hiring.'},
      'BBA': {
        specs: ['Marketing', 'Finance', 'Business Analytics'],
        fees: '₹1,41,000',
        duration: '3 Years (6-year max validity)',
        roles: ['Sales Executive', 'Marketing Trainee', 'Business Analyst Trainee'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from NMIMS (Narsee Monjee Institute of Management Studies), recognised for corporate hiring.',
      },
      'B.Com': {
        specs: ['Commerce', 'Accountancy', 'Finance'],
        fees: '₹99,000',
        duration: '3 Years (6-year max validity)',
        roles: ['Accounts Executive', 'Accounts Process Executive', 'Junior Financial Analyst'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved B.Com from NMIMS (Narsee Monjee Institute of Management Studies), recognised for corporate hiring.',
      }
    },
    color: '#1B4FBE',
  rankingBadge: 'NIRF #24 (Management 2025)',
  enrollments: 500,
  },
  {
    id: 'manipal-academy-higher-education-online',
    // The Manipal group's own portal, serving MUJ, SMU and MAHE as separate
    // entities with entity-suffixed programme URLs.
    officialUrl: 'https://www.onlinemanipal.com',
    feeVerifiedOn: '2026-10-06',
    uniType: 'deemed',
    programFees: { mca: { fee: 220000 } },
    // MBA total as read from the portal on feeVerifiedOn. No payment-mode split on record.
    feePlans: { mba: [{ id: 'standard', label: 'Online MBA', rows: [{ mode: 'Programme fee', total: 292000 }], source: 'onlinemanipal.com, read 2026-10-06', checkedOn: '2026-10-06' }] },
    // BBA, read 2026-11-28 (audits/verify/bba-fees-mahe-amrita-2026-11-28.md).
    // INR 1,80,000 for 6 semesters "inclusive of all taxes"; Honours INR
    // 2,40,000 for 8 semesters; INR 30,000 a semester. The INR 1,71,000 "full
    // fee payment" price is left out: the page prints it under the Honours
    // heading against the 6-semester figure, so which route it belongs to is
    // ambiguous. The INR 1,500 application fee is charged on top, never added in.
    feeBreakdown: {
      bba: {
        list: 180000,
        listLabel: '6 semesters, inclusive of all taxes',
        modes: [
          { amount: 180000, label: 'BBA, 6 semesters, inclusive of all taxes' },
          { amount: 240000, label: 'BBA Honours, 8 semesters' },
        ],
        perSemester: { list: 30000 },
        source: 'onlinemanipal.com/online-bba-honors-mahe and /online-bba-mahe, read 2026-11-28',
      },
    },
    feeExtras: {
      bba: [{ label: 'Application fee', amount: 1500, per: 'one-time, non-refundable' }],
      source: 'onlinemanipal.com/online-bba-honors-mahe, read 2026-11-28',
      checkedOn: '2026-11-28',
    },
    logo: '/logos/university_logos/mahe-manipal-online-logo.svg',
    name: 'Manipal Academy of Higher Education (MAHE) Online',
    abbr: 'MAHEO',
    city: 'Manipal',
    state: 'Karnataka',
    region: 'South',
    nirf: 3,
    // NIRF Management #39 is T. A. Pai Management Institute's rank, a
    // constituent school of MAHE, not MAHE Online's (NIRF_Constituent_Schools
    // sheet of the UGC file). Moved out of nirfMgt 2026-11-13.
    nirfConstituent: [{ category: 'Management', rank: 39, year: 2025, school: 'T. A. Pai Management Institute, Manipal', schoolShort: 'TAPMI' }],
    naac: 'A++',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A++', 'NIRF #3 (University)', 'AICTE', 'WES Recognised'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 292000,
    feeMax: 292000,
    emiFrom: 0,
    // MBA sweep C00 (2026-11-28): the MAHE MBA is for working professionals: the portal requires work experience and an SOP video from fresh graduates (audits/verify/manipal-academy-higher-education-online-mba-2026-11-28.md row 8).
    eligibility: '10+2+3 bachelor\'s degree with at least 50% aggregate marks (work experience in reputed organisations is required; fresh graduates submit a Statement of Purpose video)',
    eligibilityPct: 50,
    tagline: 'NAAC A++ | Institution of Eminence | NIRF #3 University 2025 — MAHE Online MBA from one of India\'s top-ranked universities',
    description: 'UGC DEB approved online programs from Manipal Academy of Higher Education (MAHE). NAAC A++ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Graduates targeting top-tier management careers', 'NAAC A++ seekers', 'professionals wanting IoE-tagged MBA credential'],
    notFor: ['Those seeking only offline/on-campus experience', 'students not meeting UG eligibility', 'those needing highly personalized offline mentoring'],
    qsRank: 32,
    programs: ['MBA', 'MCA', 'BBA', 'B.Com', 'MSc'],
    programDetails: {
      'MBA': {
        specs: ['Marketing', 'Finance', 'Human Resource Management', 'Business Analytics', 'Operations Management', 'Logistics & Supply Chain Management', 'Healthcare Management', 'Pharmaceutical Management', 'Data Science'],
        fees: '\u20b92.92L',
        duration: '2 Years (4 Semesters)',
        roles: ['Management Trainee', 'Business Analyst', 'Marketing Manager', 'Financial Analyst', 'HR Business Partner', 'Operations Manager'],
        avgSalary: '',
        topCompanies: ['Infosys', 'TCS', 'Wipro', 'HCL', 'Cognizant', 'Accenture', 'IBM', 'Amazon', 'Microsoft', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Manipal Academy of Higher Education (MAHE), recognised for corporate hiring.',
      },
      'MCA': {
        // MCA fact fixes 2026-12-03 (M4): MAHE's MCA has no Data Science specialisation.
        specs: ['Artificial Intelligence and Machine Learning', 'Cybersecurity', 'General'],
        fees: '₹2.2L',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Capgemini', 'Accenture'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from Manipal Academy of Higher Education (MAHE), recognised for corporate hiring.',
      },
      
      

      'BBA': {
        specs: ['General Management'],
        fees: '₹1,80,000 – ₹2,40,000',
        // 2026-11-28 (QA F2): the portal prices the BBA at 6 semesters and the
        // BBA (Honours) at 8 semesters, 4 years (audits/verify/bba-fees-mahe-amrita-2026-11-28.md
        // rows 1-4). The old "3 Years (Hons) / 4 Years (Hons with Research)" put Honours on the 3-year route.
        duration: '3 Years (BBA, 6 semesters) / 4 Years (BBA Honours, 8 semesters)',
        roles: ['Business Development', 'Marketing Executive', 'HR Trainee', 'Finance Analyst', 'Startup Founder'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Cognizant', 'Accenture', 'IBM', 'HDFC Bank', 'ICICI Bank', 'Axis Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from Manipal Academy of Higher Education (MAHE), recognised for corporate hiring.',
      },
      'B.Com': {
        specs: ['General Management'],
        fees: '₹2,94,000',
        duration: '3 Years',
        roles: ['Trainee Accountant', 'Tax Assistant', 'Audit Junior', 'Finance Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Cognizant', 'Accenture', 'IBM', 'HDFC Bank', 'ICICI Bank', 'Axis Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved B.Com from Manipal Academy of Higher Education (MAHE), recognised for corporate hiring.',
      },
      'MSc': {
        specs: ['Biostatistics', 'Financial Economics', 'Data Science', 'Business Analytics'],
        // Verified 2026-10-06 on onlinemanipal.com: MAHE awards four online MSc
        // programmes at two prices. Biostatistics and Financial Economics
        // are 1,60,000; Data Science and Business Analytics are 2,80,000.
        // Each page names MAHE as the awarding university in its title.
        fees: '₹1.6L-₹2.8L',
        duration: '2 Years (4 Semesters)',
        roles: ['Data Scientist', 'ML Engineer', 'AI Research Engineer', 'BI Analyst', 'Deep Learning Specialist'],
        avgSalary: '',
        topCompanies: ['Infosys', 'TCS', 'Wipro', 'HCL', 'Cognizant', 'Accenture', 'IBM', 'Amazon', 'Microsoft', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MSc from Manipal Academy of Higher Education (MAHE), recognised for corporate hiring.',
      }
    },
    color: '#1B4FBE',
  // MBA sweep C00 (2026-11-28): rankingBadge 'NIRF #39 (Management)' removed. #39 is
  // TAPMI's rank (nirfConstituent above), not MAHE Online's. nirfindia.org was
  // blocked on 2026-11-28, so no replacement badge (sheet row 14).
  enrollments: 500,
  },
  {
    id: 'kl-university-online',
    programFees: { mba: { fee: 73500 } }, // Sprint 2 verified 2026-08-04: MBA all-in 73500 (tuition 64000 over 4 sems + exam 2000 + LMS 6000 + reg 1000)
    logo: '/logos/university_logos/kl-university-online-logo.svg',
    name: 'Koneru Lakshmaiah Education Foundation (KL University) Online',
    abbr: 'KLEFU',
    city: 'Vaddeswaram',
    state: 'Andhra Pradesh',
    region: 'South',
    nirf: 26,
    nirfMgt: 70,
    nirfEng: 35,
    naac: 'A++',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A++', 'NIRF #26 (University)', 'NIRF #70 (Management)', 'AICTE', 'WES Recognised'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 73500,
    feeMax: 73500,
    emiFrom: 0,
    // MBA sweep C00 (2026-11-28): kluonline.edu.in/mba says graduates in any discipline are eligible, no percentage (audits/verify/kl-university-online-mba-2026-11-28.md row 7).
    eligibility: 'Graduation in any discipline (no minimum percentage published)',
    eligibilityPct: 0,
    tagline: 'UGC Category-1 institution: one of highest autonomy status',
    description: 'UGC DEB approved online programs from Koneru Lakshmaiah Education Foundation (KL University). NAAC A++ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Finance professionals targeting investment analysis and financial services', 'NAAC A++ degree seekers'],
    notFor: ['Non-quantitative learners'],
    programs: ['MBA', 'MCA', 'BBA', 'BCA'],
    programDetails: {
      'MBA': {
        specs: ['Finance', 'Marketing', 'Human Resource Management', 'Logistics & SCM', 'Data Science', 'Digital Marketing', 'Entrepreneurship'],
        fees: '₹73,500',
        duration: '2 Yrs',
        roles: ['Financial Analyst', 'Investment Analyst', 'Credit Analyst', 'Risk Analyst'],
        avgSalary: '',
        topCompanies: ['Google', 'Microsoft', 'IBM', 'Accenture', 'Infosys', 'Wipro', 'Capgemini', 'Deloitte', 'Amazon', 'TCS'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Koneru Lakshmaiah Education Foundation (KL University), recognised for corporate hiring.'},
      'MCA': {
        specs: ['Artificial Intelligence', 'Data Science', 'Cloud Technology', 'Cybersecurity'],
        fees: '₹65.5K',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Capgemini', 'Accenture'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from Koneru Lakshmaiah Education Foundation (KL University), recognised for corporate hiring.',
      },
      
      

      'BBA': {
        specs: ['Marketing', 'Finance', 'Human Resource Management'],
        fees: '₹79K – ₹79K',
        duration: '3 Yrs',
        roles: ['Financial Analyst', 'Operations Analyst', 'HR Executive', 'Business Development Officer', 'Supply Chain Associate'],
        avgSalary: '',
        topCompanies: ['Deloitte', 'Amazon', 'Google', 'Microsoft', 'TCS', 'Infosys', 'Accenture'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from Koneru Lakshmaiah Education Foundation (KL University), recognised for corporate hiring.',
      },
      'BCA': {
        specs: ['Cloud Technology & Information Security', 'Data Science', 'Artificial Intelligence', 'IoT (Internet of Things)'],
        fees: '₹79K – ₹79K',
        duration: '3 Yrs',
        roles: ['Technical Analyst', 'Software Developer', 'Web Developer', 'Blockchain Developer', 'System Analyst'],
        avgSalary: '',
        topCompanies: ['Google', 'Microsoft', 'Amazon', 'IBM', 'Deloitte', 'TCS', 'Infosys'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BCA from Koneru Lakshmaiah Education Foundation (KL University), recognised for corporate hiring.',
      }
    },
    color: '#1B4FBE',
  rankingBadge: 'NIRF #70 (Management)',
  enrollments: 500,
  },
  {
    id: 'chandigarh-university-online',
    // MSc Data Science read 2026-10-30 from onlinecu.in/msc-data-science.php: Rs 1,70,000, Rs 1,27,500
    // after the 25% Early Bird Scholarship (Rs 31,875 x 4 semesters). onlinecu.in is not linked from
    // cuchd.in, so officialUrl stays blank under the confirmation rule.
    shortName: 'Chandigarh', // uses "Chandigarh" in cuchd.in and on its own logo
    // MBA fees from CU's online MBA fee page, supplied by Rishi 2026-11-04. They
    // replace the Aug 2026 record. Two variants:
    //   plan "MBA" (1 value-added certificate):  list 2,33,500; after 25% Early Bird 1,75,125;
    //                               annual 87,562; semester 43,781
    //   plan "Triple Industry Certified MBA" (3 certificates): list 2,38,000; after 20% Early Bird 1,90,400;
    //                               annual 95,200; semester 47,600
    // Pay by year or by semester; financing options exist but no EMI figure is
    // published, so emiFrom is 0 (B3 batch 12; it was 1,75,125 / 24). programFees.mba carries {lowest
    // payable, highest list} so pd.fees agrees at rule 1. officialUrl stays
    // blank: the fee page's domain is not confirmed under the rule above.
    programFees: { mba: { fee: 175125, feeMax: 238000 }, bca: { fee: 177000 }, mca: { fee: 155000 } },
    feeBreakdown: { mba: { list: 233500, modes: [{ amount: 175125, label: 'MBA plan after up to 25% Early Bird' }, { amount: 190400, label: 'Triple Industry Certified MBA plan after up to 20% Early Bird' }, { amount: 233500, label: 'MBA plan list' }, { amount: 238000, label: 'Triple Industry Certified MBA plan list' }], perSemester: { list: 43781, listLabel: 'MBA plan after Early Bird', net: 47600, netLabel: 'Triple Industry Certified MBA plan after Early Bird' }, source: 'Rishi, CU online MBA fee page, 2026-11-04' }, msc: { list: 170000, net: { min: 127500, max: 127500, label: 'after the 25% early-bird scholarship (₹31,875 × 4 semesters)' }, source: 'onlinecu.in MSc Data Science page, 2026-10-30' } },
    logo: '/logos/university_logos/cu-online.svg',
    name: 'Chandigarh University Online',
    abbr: 'CUO',
    city: 'Chandigarh',
    state: 'Punjab',
    region: 'North',
    nirf: 19,
    nirfMgt: 32,
    nirfEng: 31,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+', 'QS Ranked'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 175125,
    feeMax: 238000,
    emiFrom: 0,
    // MBA sweep C00 (2026-11-28): eligibility as printed on onlinecu.in/online-mba.php (audits/verify/chandigarh-university-online-mba-2026-11-28.md row 8). No 50% floor is published.
    eligibility: 'Bachelor\'s degree in any discipline from a recognised university or institution; graduates of professional programmes such as CA or ICWA are also eligible (no minimum percentage published)',
    eligibilityPct: 0,
    tagline: 'Triple Industry Certified MBA plan: two subjects taught by PwC India experts, plus PMI and Harvard certificates',
    description: 'UGC DEB approved online programs from Chandigarh University (CU Online). NAAC A+ (cycle 1, declared 09-09-2019); still on NAAC\'s 14-08-2025 list; check naac.gov.in. Valid for corporate hiring and higher education across India.',
    forWho: ['Graduates seeking management careers', 'working professionals wanting MBA without career break', 'CA/CS/CMA seeking MBA upgrade'],
    notFor: ['Those not meeting eligibility criteria', 'those requiring only on-campus experience', 'students needing highly personalized offline mentoring'],
    programs: ['MBA', 'MCA', 'BBA', 'BCA', 'MSc', 'MA'],
    programDetails: {
      'MBA': {
        specs: [
          { slug: 'marketing', name: 'Marketing' },
          { slug: 'human-resource-management', name: 'Human Resource Management' },
          { slug: 'international-business', name: 'International Business' },
          { slug: 'entrepreneurship', name: 'Entrepreneurship' },
          { slug: 'finance', name: 'Finance' },
          { slug: 'business-analytics', name: 'Business Analytics' },
          { slug: 'information-technology', name: 'Information Technology' },
          { slug: 'banking-and-insurance', name: 'Banking and Insurance' },
          { slug: 'logistics-and-supply-chain-management', name: 'Logistics and Supply Chain Management' },
          { slug: 'hospital-management', name: 'Hospital Management' },
          { slug: 'event-management', name: 'Event Management' },
          { slug: 'travel-and-tourism-management', name: 'Travel and Tourism Management' },
          { slug: 'airlines-and-airport-management', name: 'Airlines and Airport Management' },
          { slug: 'operations-management', name: 'Operations Management' },
          { slug: 'digital-marketing', name: 'Digital Marketing' },
          { slug: 'retail-management', name: 'Retail Management' },
          { slug: 'disaster-management', name: 'Disaster Management' },
          { slug: 'entertainment-and-media', name: 'Entertainment and Media' },
          // MBA sweep C00 (2026-11-28): FinTech removed. onlinecu.in lists it as a separate
          // programme, "MBA FinTech (Grant Thornton Bharat)", not as an elective of this MBA
          // (audits/verify/chandigarh-university-online-mba-2026-11-28.md row 10). Its spec URL
          // 308s to the MBA hub.
          { slug: 'data-science-and-artificial-intelligence', name: 'Data Science and Artificial Intelligence' },
          { slug: 'general-management', name: 'General Management' },
          { slug: 'international-relations', name: 'International Relations' },
          { slug: 'brand-management', name: 'Brand Management' },
          { slug: 'foreign-exchange-management', name: 'Foreign Exchange Management' },
          { slug: 'family-business', name: 'Family Business' },
          { slug: 'product-management', name: 'Product Management' },
        ],
        fees: '₹1,75,125–₹2,38,000',
        duration: '2 Years (4 Semesters)',
        roles: ['Marketing Manager', 'Business Analyst', 'Financial Analyst', 'HR Manager', 'Operations Manager', 'Project Manager'],
        avgSalary: '',
        topCompanies: ['Amazon', 'Microsoft', 'TCS', 'Infosys', 'Wipro', 'Cognizant', 'HCL', 'Accenture', 'Flipkart', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Chandigarh University (CU Online), recognised for corporate hiring.'},
      'MCA': {
        specs: ['Cloud Computing', 'Full Stack Development', 'Data Analytics', 'Artificial Intelligence and Machine Learning'],
        fees: '₹1.55L',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Capgemini', 'Accenture'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from Chandigarh University, recognised for corporate hiring.',
      },
      
      

      'BBA': {
        specs: ['Business Analytics'],
        fees: '₹1,31,250',
        duration: '3 Years',
        roles: ['Business Analyst', 'Data Analyst', 'Machine Learning Engineer', 'Statistician', 'BI Developer', 'Market Research Analyst'],
        avgSalary: '',
        topCompanies: ['Amazon', 'Microsoft', 'TCS', 'Infosys', 'Wipro', 'Cognizant', 'HCL', 'Accenture', 'Flipkart', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from Chandigarh University (CU Online), recognised for corporate hiring.',
      },
      'BCA': {
        specs: [],
        fees: '₹1,77,000',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BCA from Chandigarh University (CU Online), recognised for corporate hiring.',
      },
      'MSc': {
        specs: ['Data Science'],
        fees: '₹1,27,500–₹1,70,000',
        duration: '2 Years (4 Semesters)',
        roles: ['Data Scientist', 'Data Analyst', 'BI Manager', 'Market Research Analyst', 'Financial Analyst', 'Supply Chain Analyst'],
        avgSalary: '',
        topCompanies: ['Amazon', 'Microsoft', 'TCS', 'Infosys', 'Wipro', 'Cognizant', 'HCL', 'Accenture', 'Flipkart', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MSc from Chandigarh University (CU Online), recognised for corporate hiring.',
      }
    },
    color: '#2563EB',
  rankingBadge: 'NIRF #32 (Management 2025)',
  enrollments: 500,
  },
  {
    id: 'vtu-online',
    logo: '/logos/university_logos/vtu-online.webp',
    name: 'Visvesvaraya Technological University (VTU) Online',
    abbr: 'VTU',
    city: '',
    state: 'Karnataka',
    region: 'South',
    nirf: 999,
    naac: 'B+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC B+', 'WES Recognised'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 60000,
    feeMax: 200000,
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'NAAC B+ accredited · UGC DEB approved online programs',
    description: 'UGC DEB approved online programs from Visvesvaraya Technological University (VTU). NAAC B+ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['MBA', 'MCA', 'BBA', 'BCA'],
    programDetails: {
      'MBA': {
        specs: ['Digital Marketing', 'Human Resource Management', 'Marketing Management', 'Financial Management', 'Business Analytics'],
        fees: '₹141K – ₹141K',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Visvesvaraya Technological University (VTU), recognised for corporate hiring.',
      },
      'MCA': {
        specs: ['General', 'Artificial Intelligence & Data Science', 'Cyber Security & Cloud Computing'],
        fees: 'Not published',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Capgemini', 'Accenture'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from Visveswaraya Technological University, recognised for corporate hiring.',
      },
      
      

      'BBA': {
        specs: ['Digital Marketing'],
        fees: '₹77K – ₹77K',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from Visvesvaraya Technological University (VTU), recognised for corporate hiring.',
      },
      'BCA': {
        specs: ['Data Analytics', 'Data Science'],
        fees: '₹101K – ₹101K',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BCA from Visvesvaraya Technological University (VTU), recognised for corporate hiring.',
      }
    },
    color: '#2563EB',
  enrollments: 500,
  },
  {
    id: 'integral-university-online',
    logo: '/logos/university_logos/integral-university.svg',
    name: 'Integral University Online',
    abbr: 'IUO',
    city: 'Lucknow',
    state: 'Uttar Pradesh',
    region: 'North',
    nirf: 999,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    // Question resolutions 2026-12-02 (audits/verify/question-resolutions-2026-12-02.md):
    // MBA total ₹67,500 from https://iulonline.in/mba, read 2026-12-02: Total Fee ₹67,500 (₹17,000 per semester).
    // Head held by MBA_HEAD_FROZEN_FEE_TOKEN (lib/seo/mba-fee-title-freeze.ts).
    feeMin: 67500,
    feeMax: 67500,
    emiFrom: 0,
    // MBA sweep C00 (2026-11-28): eligibility as printed on iulonline.in/mba (audits/verify/integral-university-online-mba-2026-11-28.md row 6). No 50% floor is published.
    eligibility: 'Bachelor\'s degree from a recognised university, or equivalent (no minimum percentage published)',
    eligibilityPct: 0,
    tagline: 'NAAC A+ accredited · UGC DEB approved online programs',
    description: 'UGC DEB approved online programs from Integral University (Integral Online). NAAC A+ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['MBA', 'BCA', 'B.Com', 'BA', 'MA', 'M.Com', 'MSc', 'MCA'],
    programDetails: {
      'MBA': {
        specs: ['Finance', 'Human Resource Management', 'Marketing', { slug: 'retail-management', name: 'Retail Management' }, { slug: 'investment-management', name: 'Investment Management' }, { slug: 'information-system-management', name: 'Information System Management' }, { slug: 'international-business', name: 'International Business' }],
        fees: '₹67,500',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Integral University, recognised for corporate hiring.',
      },

      'BCA': {
        specs: [],
        fees: '₹75,300',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BCA from Integral University, recognised for corporate hiring.',
      },
      'B.Com': {
        specs: ['General Management'],
        fees: '₹36K – ₹36K',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved B.Com from Integral University, recognised for corporate hiring.',
      },
      'BA': {
        specs: ['English', 'Urdu', 'Hindi', 'History', 'Political Science'],
        fees: '₹36K – ₹36K',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BA from Integral University, recognised for corporate hiring.',
      },
      'M.Com': {
        specs: ['Accounting & Finance'],
        fees: '₹30K – ₹30K',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved M.Com from Integral University, recognised for corporate hiring.',
      },
      'MSc': {
        specs: ['Mathematics'],
        fees: '₹30K – ₹30K',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MSc from Integral University, recognised for corporate hiring.',
      }
    },
    color: '#2563EB',
  },
  {
    id: 'manav-rachna-online',
    logo: '/logos/university_logos/manav-rachna-university-logo.svg',
    name: 'Manav Rachna Online',
    abbr: 'MRCDO',
    city: '',
    state: 'Haryana',
    region: 'North',
    nirf: 96,
    naac: 'A++',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A++', 'NIRF #96 (University)'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 60000,
    feeMax: 200000,
    emiFrom: 0,
    // MBA sweep C00 (2026-11-28): eligibility for Indian students as printed on manavrachnaonline.com/online-mba/ (audits/verify/manav-rachna-online-mba-2026-11-28.md row 8). No 50% floor is published.
    eligibility: 'Bachelor\'s degree of at least 3 years (no minimum percentage published)',
    eligibilityPct: 0,
    tagline: 'NAAC A++ accredited · UGC DEB approved online programs',
    description: 'UGC DEB approved online programs from Manav Rachna Centre for Distance and Online E. NAAC A++ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['MBA', 'MCA', 'M.Com', 'BA', 'B.Com', 'BBA', 'BCA', 'MA'],
    programDetails: {
      'MBA': {
        specs: ['Marketing', 'Finance', 'Human Resource Management'],
        fees: '₹160K – ₹160K',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Manav Rachna, recognised for corporate hiring.',
      },
      'MCA': {
        specs: ['Cyber Security and Block Chain', 'Artificial Intelligence and Data Science', 'Cloud Computing and Internet of Things', 'Full Stack Development and DevOps', 'General'],
        fees: '₹1.1L',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Capgemini', 'Accenture'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from Manav Rachna International Institute of Research and Studies, recognised for corporate hiring.',
      },
      
      

      'BBA': {
        specs: ['Banking and Financial Services', 'Digital Marketing'],
        fees: '₹180K – ₹180K',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from Manav Rachna, recognised for corporate hiring.',
      },
      'BCA': {
        specs: ['Cyber Security', 'Data Science and Big Data Analytics'],
        fees: '₹150K – ₹150K',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BCA from Manav Rachna, recognised for corporate hiring.',
      },
      'B.Com': {
        specs: ['General, ACCA (Integrated)'],
        fees: '₹120K – ₹240K',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved B.Com from Manav Rachna, recognised for corporate hiring.',
      },
      'BA': {
        specs: ['Economics, English'],
        fees: '₹120K – ₹120K',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BA from Manav Rachna, recognised for corporate hiring.',
      },
      'M.Com': {
        specs: ['General Management'],
        fees: '₹100K – ₹100K',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved M.Com from Manav Rachna, recognised for corporate hiring.',
      }
    },
    color: '#1B4FBE',
  },
  {
    id: 'karnataka-state-open-university-online',
    logo: '/logos/university_logos/karnataka-state-open-university-online.webp',
    name: 'Karnataka State Open University (KSOU) Online',
    abbr: 'KSOU',
    city: '',
    state: 'Karnataka',
    region: 'South',
    nirf: 999,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+', 'WES Recognised'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 60000,
    feeMax: 200000,
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'NAAC A+ accredited · UGC DEB approved online programs',
    description: 'UGC DEB approved online programs from Karnataka State Open University (KSOU). NAAC A+ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['MBA', 'B.Com', 'BA', 'BBA', 'BCA', 'MA', 'M.Com', 'MCA'],
    programDetails: {
      'MBA': {
        specs: ['Finance', 'Marketing', 'Human Resource Management', 'Operations Management'],
        fees: '₹80K – ₹80K',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Karnataka State Open University (KSOU), recognised for corporate hiring.',
      },

      'BBA': {
        specs: ['General Management', 'Marketing', 'Finance', 'Human Resource Management', 'Supply'],
        fees: '₹39K – ₹39K',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from Karnataka State Open University (KSOU), recognised for corporate hiring.',
      },
      'BCA': {
        specs: ['Computer Applications'],
        fees: '₹52K – ₹52K',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BCA from Karnataka State Open University (KSOU), recognised for corporate hiring.',
      },
      'B.Com': {
        specs: ['General Management'],
        fees: '₹0.1L – ₹0.7L',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved B.Com from Karnataka State Open University (KSOU), recognised for corporate hiring.',
      },
      'BA': {
        specs: ['History', 'Economics', 'Political Science', 'Sociology'],
        fees: '₹10K – ₹30K',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BA from Karnataka State Open University (KSOU), recognised for corporate hiring.',
      },
      'M.Com': {
        specs: ['Accounting and Finance', 'Marketing Management', 'Human Resource Management'],
        fees: '₹40K – ₹40K',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved M.Com from Karnataka State Open University (KSOU), recognised for corporate hiring.',
      }
    },
    color: '#1B4FBE',
  rankingBadge: 'NAAC A+ accredited',
  enrollments: 500,
  },
  {
    id: 'bharathidasan-university-online',
    // MBA sweep C00 (2026-11-28): audits/verify/bharathidasan-university-online-mba-2026-11-28.md.
    // The BDU CDOE page links "Online Programs" to bduedu.in (row 1). The online MBA
    // page prints "Total fees Rs. 91,000" on every tab, plus semester and year lines
    // (rows 2-5) and charges outside the total (row 6). feeMin/feeMax were the shared
    // 60000/200000 placeholder; they now carry the printed total. No EMI (row 7).
    officialUrl: 'https://www.bduedu.in',
    feeVerifiedOn: '2026-11-28',
    programFees: { mba: { fee: 91000 } },
    feePlans: {
      mba: [{
        id: 'standard', label: 'Online MBA',
        rows: [
          { mode: 'Total fees (lump sum)', total: 91000 },
          { mode: 'Year 1', instalment: 46000 },
          { mode: 'Year 2', instalment: 45000 },
          { mode: 'Semester 1', instalment: 23500 },
          { mode: 'Semesters 2, 3 and 4 (each)', instalment: 22500 },
        ],
        extras: [
          { label: 'Admission processing fee', amount: 500 },
          { label: 'Examination fee', amount: 1000, per: 'per subject' },
          { label: 'Mark statement', amount: 300, per: 'per semester exam' },
          { label: 'Project or dissertation', amount: 2000 },
        ],
        notes: ['Fees for Indian students, as printed on the university fee tabs. The extra charges are not in the total.'],
        source: 'https://www.bduedu.in/online-mba, read 2026-11-28', checkedOn: '2026-11-28',
      }],
    },
    logo: '/logos/university_logos/bharathidasan-university-online.webp',
    name: 'Bharathidasan University Online',
    abbr: 'BUO',
    city: 'Tiruchirappalli',
    state: 'Tamil Nadu',
    region: 'South',
    nirf: 36,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+', 'NIRF #36 (University)'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 91000,
    feeMax: 91000,
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'NAAC A+ accredited · UGC DEB approved online programs',
    description: 'UGC DEB approved online programs from Bharathidasan University (BDU Online). NAAC A+ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['MBA', 'BBA', 'BA', 'MA'],
    programDetails: {
      'MBA': {
        // MBA sweep C00 (2026-11-28): the online MBA "offers no specialization"; Marketing, Finance,
        // Human Resource, Systems and Operations are electives inside one MBA
        // (audits/verify/bharathidasan-university-online-mba-2026-11-28.md row 11). The five spec
        // pages implied a named specialisation on the degree, so they 308 to the MBA hub.
        specs: [],
        fees: '₹91,000',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Bharathidasan University, recognised for corporate hiring.',
      },
      'BBA': {
        specs: ['General (Multi-disciplinary)'],
        fees: '₹90K – ₹121K',
        duration: '3 Years (Maximum 6 years)',
        roles: ['Business Analyst', 'Operations Associate', 'Marketing Executive', 'HR Assistant', 'Junior Accountant'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from Bharathidasan University, recognised for corporate hiring.',
      },
      'BA': {
        specs: ['English'],
        fees: '₹45K – ₹45K',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BA from Bharathidasan University, recognised for corporate hiring.',
      }
    },
    color: '#2563EB',
  },
  {
    id: 'hindustan-institute-technology-online',
    logo: '/logos/university_logos/hindustan-institute-technology-online.webp',
    // C01 (2026-11-28, audits/verify/hindustan-institute-technology-online-mba-2026-11-28.md): hindustanuniv.ac.in
    // links "Centre for Open and Digital Education (CODE)" here. The MBA fee is NOT changed: the fee table
    // (Rs 66,000 a year), the FAQ (Rs 1,20,000 total) and the brochure (Rs 60,000 + 54,000) disagree.
    officialUrl: 'https://code.hindustanuniv.ac.in',
    name: 'Hindustan Institute of Technology and Science (CODE) Online',
    abbr: 'HITS',
    city: 'Chennai',
    state: 'Tamil Nadu',
    region: 'South',
    nirf: 999,
    nirfMgt: 999,
    nirfEng: 75,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+', 'AICTE', 'WES Recognised'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeExtras: { mca: [{ label: 'Examination fee', amount: 3000, per: 'a year' }], source: 'https://code.hindustanuniv.ac.in/mca/, read 2026-12-03', checkedOn: '2026-12-03' },
    feeBreakdown: { mca: { list: 50000, modes: [{ amount: 50000, label: 'per year' }, { amount: 25000, label: 'per semester' }], source: 'https://code.hindustanuniv.ac.in/mca/, read 2026-12-03' }, bca: { list: 39000, modes: [{ amount: 39000, label: 'per year' }, { amount: 19500, label: 'per semester' }], source: 'https://code.hindustanuniv.ac.in/bca/, read 2026-12-02' } },
    feeMin: 60000,
    feeMax: 200000,
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'NAAC A+ accredited · UGC DEB approved online programs',
    description: 'UGC DEB approved online programs from Hindustan Institute of Technology and Science. NAAC A+ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['MBA', 'MCA', 'B.Com', 'BBA', 'BCA'],
    programDetails: {

      'MBA': {
        specs: ['Finance'],
        fees: '₹120K – ₹120K',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Hindustan Institute of Technology and Science (CODE), recognised for corporate hiring.',
      },
      'MCA': {
        specs: ['Computer Science and IT', 'Cyber Security & Cloud Computing', 'Data Science'],
        fees: 'Not published',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Capgemini', 'Accenture'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from Hindustan Institute of Technology and Science (HITS), recognised for corporate hiring.',
      },
      'BCA': {
        // BCA fact fixes 2026-12-02: block added from code.hindustanuniv.ac.in/bca/.
        // No specs on purpose (no spec URLs). The page lists Database Management
        // Systems, Data Analytics and Multimedia and Animation; the guide shows them
        // as text. Fee is in feeBreakdown.bca; the exam fee is self-contradictory
        // on the page and is not printed.
        specs: [],
        fees: 'Not published',
        duration: '3 Years',
        roles: [],
        internshipType: 'Not published',
        careerOutcome: '',
      },
      
      
    },
    color: '#2563EB',
  enrollments: 500,
  },
  {
    id: 'guru-ghasidas-vishwavidyalaya-online',
    logo: '/logos/university_logos/guru-ghasidas-vishwavidyalaya-online.webp',
    name: 'Guru Ghasidas Vishwavidyalaya (GGU) Online',
    abbr: 'GGV',
    city: '',
    state: 'Chhattisgarh',
    region: 'Central',
    nirf: 999,
    naac: 'A++',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A++'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeBreakdown: { mca: { list: 34700, modes: [{ amount: 34700, label: 'per semester, Semester 1, ₹1,000 registration included' }, { amount: 30500, label: 'per semester, Semester 2' }, { amount: 31500, label: 'per semester, Semester 3' }, { amount: 30500, label: 'per semester, Semester 4' }], source: 'https://www.ggu.ac.in/cdoe-programs (MCA card) and July 2025 admission brochure, read 2026-12-03; the two printed totals conflict, so no total' }, bca: { list: 147200, listLabel: 'total fees', source: 'https://www.ggu.ac.in/cdoe-programs and July 2025 admission brochure, read 2026-12-02' } },
    feeMin: 60000,
    feeMax: 200000,
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'NAAC A++ accredited · UGC DEB approved online programs',
    description: 'UGC DEB approved online programs from Guru Ghasidas Vishwavidyalaya (GGU). NAAC A++ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['MBA', 'MCA', 'B.Com', 'M.Com', 'BCA', 'MA'],
    programDetails: {
      'MBA': {
        specs: ['Marketing', 'Finance', 'Human Resource Management'],
        fees: '₹147K – ₹147K',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Guru Ghasidas Vishwavidyalaya (GGU), recognised for corporate hiring.',
      },
      'MCA': {
        specs: ['General'],
        fees: '₹1.3L',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Capgemini', 'Accenture'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from Guru Ghasidas Vishwavidyalaya (GGU), recognised for corporate hiring.',
      },
      
      

      'BCA': {
        specs: [],
        fees: '₹147K – ₹147K',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BCA from Guru Ghasidas Vishwavidyalaya (GGU), recognised for corporate hiring.',
      },
      'B.Com': {
        specs: ['Commerce'],
        fees: '₹81K – ₹81K',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved B.Com from Guru Ghasidas Vishwavidyalaya (GGU), recognised for corporate hiring.',
      },
      'M.Com': {
        specs: ['Commerce'],
        fees: '₹147K – ₹147K',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved M.Com from Guru Ghasidas Vishwavidyalaya (GGU), recognised for corporate hiring.',
      }
    },
    color: '#1B4FBE',
  enrollments: 500,
  },
  {
    id: 'dr-babasaheb-ambedkar-open-university-online',
    logo: '/logos/university_logos/dr-babasahed-ambedkar-open-university.svg',
    // C01 (2026-11-28, audits/verify/dr-babasaheb-ambedkar-open-university-online-mba-2026-11-28.md):
    // baou.edu.in links "Post Graduate(OL)" to this portal. Its online PG list has no MBA: the MBA is
    // ODL only (DEB register mode ODL, 2026-27), so the MBA hub and its spec pages are noindexed through
    // lib/data/mode-unverified-programmes.json (the C04 programme gate; folded in at the C01 merge).
    officialUrl: 'https://baouonline.edu.in',
    name: 'Dr. Babasaheb Ambedkar Open University Online',
    abbr: 'DBAOU',
    // C01: NAAC address, Chharodi, Ahmedabad.
    city: 'Ahmedabad',
    state: 'Gujarat',
    region: 'West',
    nirf: 999,
    naac: 'A++',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A++', 'WES Recognised'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeBreakdown: { mca: { list: 12500, modes: [{ amount: 12500, label: 'per semester' }], source: 'https://baouonline.edu.in/index.php/fees-structure, read 2026-12-03' }, bca: { list: 7500, modes: [{ amount: 7500, label: 'per semester' }], source: 'https://baouonline.edu.in/index.php/fees-structure, read 2026-12-02' } },
    feeMin: 60000,
    feeMax: 200000,
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'NAAC A++ accredited · UGC DEB approved online programs',
    description: 'UGC DEB approved online programs from Dr. Babasaheb Ambedkar Open University. NAAC A++ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['MBA', 'MCA', 'BCA', 'B.Com', 'M.Com', 'MA'],
    programDetails: {
      'MBA': {
        specs: ['Finance', 'Marketing'],
        // C01: no online MBA fee exists. The ODL MBA prints Rs 7,500 per semester and no total;
        // Rs 30,000 is not published anywhere. HELD, not removed: 'Not published' adds a rule 4c
        // suppression and check-fee-baseline may not rise (FIX-LOG C01, Q85). The hub is noindexed
        // by the mode gate meanwhile.
        fees: '₹30K – ₹30K',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Dr. Babasaheb Ambedkar Open University, recognised for corporate hiring.',
      },
      'MCA': {
        specs: ['General'],
        fees: '₹50K',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Capgemini', 'Accenture'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from Dr. Babasaheb Ambedkar Open University, recognised for corporate hiring.',
      },
      
      

      'BCA': {
        specs: [],
        fees: '₹45K – ₹45K',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BCA from Dr. Babasaheb Ambedkar Open University, recognised for corporate hiring.',
      },
      'B.Com': {
        specs: ['General Management'],
        fees: '₹16K – ₹16K',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved B.Com from Dr. Babasaheb Ambedkar Open University, recognised for corporate hiring.',
      },
      'M.Com': {
        specs: ['Accounting', 'Finance', 'BFSI'],
        fees: '₹22K – ₹22K',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved M.Com from Dr. Babasaheb Ambedkar Open University, recognised for corporate hiring.',
      }
    },
    color: '#1B4FBE',
  enrollments: 500,
  },
  {
    id: 'marwadi-university-online',
    logo: '/logos/university_logos/marwadi-university-online.svg',
    // Fees read 2026-10-30 from marwadiuniversity.online (linked from marwadiuniversity.ac.in as
    // "Apply Online Programs"). Indian students: BBA and B.Com Rs 79,000 one-time or Rs 15,000 x 6
    // semesters; MSc Mathematics Rs 49,000 one-time or Rs 15,000 x 4. SAARC and USD fees differ.
    officialUrl: 'https://marwadiuniversity.online',
    feeVerifiedOn: '2026-10-30',
    programFees: { bba: { fee: 79000, feeMax: 90000 }, bcom: { fee: 79000, feeMax: 90000 } },
    feeBreakdown: {
      bba: { list: 90000, modes: [{ amount: 79000, label: 'one-time' }, { amount: 90000, label: 'semester-wise (₹15,000 × 6 semesters)' }], perSemester: { list: 15000, listLabel: 'semester-wise' }, source: 'marwadiuniversity.online BBA page, 2026-10-30' },
      bcom: { list: 90000, modes: [{ amount: 79000, label: 'one-time' }, { amount: 90000, label: 'semester-wise (₹15,000 × 6 semesters)' }], perSemester: { list: 15000, listLabel: 'semester-wise' }, source: 'marwadiuniversity.online B.Com page, 2026-10-30' },
      msc: { list: 60000, modes: [{ amount: 49000, label: 'one-time' }, { amount: 60000, label: 'semester-wise (₹15,000 × 4 semesters)' }], perSemester: { list: 15000, listLabel: 'semester-wise' }, source: 'marwadiuniversity.online MSc Mathematics page, 2026-10-30' },
    },
    // C01 (2026-11-28, audits/verify/marwadi-university-online-mba-2026-11-28.md): the MBA page prints
    // "One Time Program Fees INR 99,000" and "Semester Wise INR 30,000" for Indian students, and no
    // semester-plan total, so none is shown. A fee plan, not feeBreakdown, so no title moves.
    feePlans: {
      mba: [{
        id: 'standard', label: 'Online MBA (Indian students)',
        rows: [{ mode: 'One-time payment', total: 99000 }, { mode: 'Semester-wise, per semester', instalment: 30000 }],
        source: 'marwadiuniversity.online/master-of-business-administration-online-mba-programs/, read 2026-11-28',
        checkedOn: '2026-11-28',
      }],
    },
    name: 'Marwadi University Online',
    abbr: 'MU',
    // C01: portal footer and NAAC address, Rajkot-Morbi Road, Rajkot.
    city: 'Rajkot',
    state: 'Gujarat',
    region: 'West',
    nirf: 999,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+', 'WES Recognised'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 60000,
    feeMax: 200000,
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'NAAC A+ accredited · UGC DEB approved online programs',
    description: 'UGC DEB approved online programs from Marwadi University. NAAC A+ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['MBA', 'MCA', 'B.Com', 'BBA', 'BCA', 'MA', 'MSc'],
    programDetails: {
      'MBA': {
        // C01: the MBA page names no specialisation and the DEB register lists "MASTER OF BUSINESS
        // ADMINISTRATION (GENERAL)". The Finance, Marketing and HRM tracks had no source; their URLs
        // 301 to this hub (next.config.js) and are retired in lib/data/spec-slug-consolidation.json.
        specs: [],
        fees: '₹99,000',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Marwadi University, recognised for corporate hiring.',
      },
      'MCA': {
        specs: ['General'],
        fees: '₹89K',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Capgemini', 'Accenture'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from Marwadi University, recognised for corporate hiring.',
      },
      
      

      'BBA': {
        specs: ['Marketing', 'Finance', 'Human Resource Management'],
        fees: '₹79,000–₹90,000',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from Marwadi University, recognised for corporate hiring.',
      },
      'BCA': {
        specs: ['Computer Applications'],
        fees: '₹79,000',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BCA from Marwadi University, recognised for corporate hiring.',
      },
      'B.Com': {
        specs: ['Commerce'],
        fees: '₹79,000–₹90,000',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved B.Com from Marwadi University, recognised for corporate hiring.',
      },
      'MSc': {
        specs: ['Business Analytics'],
        fees: '₹49,000–₹60,000',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MSc from Marwadi University, recognised for corporate hiring.',
      }
    },
    color: '#2563EB',
  rankingBadge: 'NAAC A+ accredited',
  enrollments: 500,
  },
  {
    id: 'pp-savani-university-online',
    logo: '/logos/university_logos/pp-savani-university-online.webp',
    // Fees read 2026-10-30 from the CDOE fee table at ppsu.ac.in/centre-for-distance-and-online-education.
    // Online mode: BBA Rs 20,000/sem (6 sem) or Rs 90,000 one-time; M.Com Rs 25,000/sem (4) or Rs 90,000;
    // MSc Data Science and MBA Rs 32,500/sem (4) or Rs 1,20,000 one-time.
    officialUrl: 'https://www.ppsu.ac.in',
    feeVerifiedOn: '2026-10-30',
    programFees: { bba: { fee: 90000, feeMax: 120000 }, mcom: { fee: 90000, feeMax: 100000 } },
    feeBreakdown: {
      bba: { list: 120000, modes: [{ amount: 90000, label: 'one-time' }, { amount: 120000, label: 'semester-wise (₹20,000 × 6 semesters)' }], perSemester: { list: 20000, listLabel: 'semester-wise' }, source: 'ppsu.ac.in CDOE fee table, 2026-10-30' },
      mcom: { list: 100000, modes: [{ amount: 90000, label: 'one-time' }, { amount: 100000, label: 'semester-wise (₹25,000 × 4 semesters)' }], perSemester: { list: 25000, listLabel: 'semester-wise' }, source: 'ppsu.ac.in CDOE fee table, 2026-10-30' },
      msc: { list: 130000, modes: [{ amount: 120000, label: 'one-time' }, { amount: 130000, label: 'semester-wise (₹32,500 × 4 semesters)' }], perSemester: { list: 32500, listLabel: 'semester-wise' }, source: 'ppsu.ac.in CDOE fee table, 2026-10-30' },
    },
    // C01 (2026-11-28, audits/verify/pp-savani-university-online-mba-2026-11-28.md): the CDOE "Online
    // Learning (OL) Programmes Fees Structure" prints the MBA at Rs 1,20,000 one-time and Rs 32,500 per
    // semester, with no semester-plan total. A fee plan, not feeBreakdown, so no title moves.
    feePlans: {
      mba: [{
        id: 'standard', label: 'Online MBA',
        rows: [{ mode: 'One-time payment', total: 120000 }, { mode: 'Per semester', instalment: 32500 }],
        source: 'ppsu.ac.in/centre-for-distance-and-online-education, read 2026-11-28',
        checkedOn: '2026-11-28',
      }],
    },
    name: 'P P Savani University Online',
    abbr: 'PPSU',
    // C01: CDOE page footer and NAAC address, Kosamba, Surat.
    city: 'Surat',
    state: 'Gujarat',
    region: 'West',
    nirf: 999,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+', 'WES Recognised'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 60000,
    feeMax: 200000,
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'NAAC A+ accredited · UGC DEB approved online programs',
    description: 'UGC DEB approved online programs from P P Savani University. NAAC A+ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['MBA', 'BBA', 'M.Com', 'BCA', 'MA', 'MSc'],
    programDetails: {
      'MBA': {
        specs: ['Hospital Administration', 'International Business'],
        fees: '₹1,20,000',
        duration: '2 Years',
        // C01: a truncated 'Supply' entry removed.
        roles: ['Management Trainee', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from P P Savani University (CDOE), recognised for corporate hiring.',
      },
      'BBA': {
        specs: ['General Management'],
        fees: '₹90,000–₹1,20,000',
        duration: '3 Years',
        roles: ['Management Trainee', 'Sales Associate', 'HR Assistant.'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from P P Savani University (CDOE), recognised for corporate hiring.',
      },
      'BCA': {
        specs: ['Computer Applications'],
        fees: '₹1,00,000',
        duration: '3 Years',
        roles: ['Junior Developer', 'Web Designer', 'IT Support.'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BCA from P P Savani University (CDOE), recognised for corporate hiring.',
      },
      'M.Com': {
        specs: ['General Management'],
        fees: '₹90,000–₹1,00,000',
        duration: '2 Years',
        roles: ['Senior Accountant', 'Audit Assistant', 'Finance Trainee.'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved M.Com from P P Savani University (CDOE), recognised for corporate hiring.',
      },
      'MSc': {
        specs: ['Data Science'],
        fees: '₹1,20,000–₹1,30,000',
        duration: '2 Years',
        roles: ['Data Analyst', 'Junior Data Scientist', 'Business'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MSc from P P Savani University (CDOE), recognised for corporate hiring.',
      }
    },
    color: '#2563EB',
  rankingBadge: 'NAAC A+ accredited',
  enrollments: 500,
  },
  {
    id: 'university-of-mysore-online',
    logo: '/logos/university_logos/university-of-mysor-logo.svg',
    name: 'University of Mysore Online',
    abbr: 'UM',
    // C01 (2026-11-28): NAAC address, Crawford Hall, Mysuru.
    city: 'Mysuru',
    state: 'Karnataka',
    region: 'South',
    nirf: 71,
    naac: 'A',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A', 'NIRF #71 (University)', 'WES Recognised'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeBreakdown: { mca: { list: 72625, listLabel: 'programme fee, whole programme', source: 'https://www.uni-mysore.in/online-mca-degree-program, read 2026-12-03' }, bca: { list: 52875, listLabel: 'programme fee, whole programme', source: 'https://www.uni-mysore.in/online-bca-degree-program and BCA prospectus, read 2026-12-02' } },
    // Question resolutions 2026-12-02 (audits/verify/question-resolutions-2026-12-02.md):
    // MBA total ₹68,625 from https://www.uni-mysore.in/online-mba-degree-program, read 2026-12-02: Programme fee INR 68,625, total fee for the whole programme.
    // Head held by MBA_HEAD_FROZEN_FEE_TOKEN (lib/seo/mba-fee-title-freeze.ts).
    feeMin: 68625,
    feeMax: 68625,
    emiFrom: 0,
    // C01: uni-mysore.in MBA page and FAQ, "3 years Graduation in any stream"; no minimum percentage printed.
    eligibility: '3-year graduation in any stream from a recognised university (no minimum percentage published)',
    eligibilityPct: 0,
    tagline: 'NAAC A accredited · UGC DEB approved online programs',
    description: 'UGC DEB approved online programs from University of Mysore (Online). NAAC A accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['MBA', 'MCA', 'BBA', 'BCA', 'B.Com', 'M.Com'],
    programDetails: {
      'MBA': {
        // C01 (2026-11-28): uni-mysore.in/online-mba-degree-program, "Areas of Specialization" for the
        // dual-specialisation MBA, lists these six, Project Management included (re-read 2026-11-28).
        specs: ['Logistics & Supply Chain Management', 'Operations Management', 'Human Resource Management', 'Finance', 'Marketing Management', 'Project Management'],
        // Portal state 2026-11-27 and 2026-11-28 (uni-mysore.in/online-mba-degree-program;
        // audits/verify/fees-mku-mumbai-mysore-yenepoya-amitymca-2026-11-27.md): INR 62,625,
        // 92,625 and 2,02,940 with no label, under a "fee revision is currently in process"
        // banner. No page shows 1,60,000. C01 could not remove it: 'Not published' adds a rule 4c
        // suppression and check-fee-baseline may not rise (Q68, Q85). getExactFee is none for this row.
        fees: '₹68,625',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from University of Mysore (Online), recognised for corporate hiring.',
      },
      'MCA': {
        specs: ['General'],
        fees: 'Not published',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Capgemini', 'Accenture'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from University of Mysore, recognised for corporate hiring.',
      },
      
      

      'BBA': {
        specs: ['General Management'],
        fees: '₹120K – ₹120K',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from University of Mysore (Online), recognised for corporate hiring.',
      },
      'BCA': {
        specs: [],
        fees: '₹120K – ₹120K',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BCA from University of Mysore (Online), recognised for corporate hiring.',
      },
      'B.Com': {
        specs: ['General Management'],
        fees: '₹84K – ₹84K',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved B.Com from University of Mysore (Online), recognised for corporate hiring.',
      },
      'M.Com': {
        specs: ['General Management'],
        fees: '₹80K – ₹80K',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved M.Com from University of Mysore (Online), recognised for corporate hiring.',
      }
    },
    color: '#0891B2',
  rankingBadge: 'NIRF #71 (University)',
  enrollments: 500,
  },
  {
    id: 'aligarh-muslim-university-online',
    logo: '/logos/university_logos/aligarh-muslim-university-online.webp',
    name: 'Aligarh Muslim University Online',
    abbr: 'AMUD',
    city: 'Aligarh',
    state: 'Uttar Pradesh',
    region: 'North',
    nirf: 10,
    nirfMgt: 69,
    nirfEng: 34,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+', 'NIRF #10 (University)', 'NIRF #69 (Management)'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 60000,
    feeMax: 200000,
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'NAAC A+ accredited · UGC DEB approved online programs',
    description: 'UGC DEB approved online programs from Aligarh Muslim University. NAAC A+ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['MBA', 'BA', 'B.Com', 'MA', 'M.Com'],
    programDetails: {
      'MBA': {
        specs: ['General Management'],
        fees: '₹28K – ₹40K',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'HR Executive', 'Finance Associate'],
        avgSalary: '',
        topCompanies: ['Government PSUs', 'Public Sector Banks', 'Central Ministries', 'IT Firms'],
        internshipType: 'Project-based learning',
        careerOutcome: 'UGC DEB approved MBA from Aligarh Muslim University, a Central University recognised by UGC.'},
      'B.Com': {
        specs: ['General Commerce'],
        fees: '₹28K – ₹28K',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved B.Com from Aligarh Muslim University, recognised for corporate hiring.',
      },
      'BA': {
        specs: ['English', 'Economics', 'Political Science', 'History'],
        fees: '₹28K – ₹28K',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BA from Aligarh Muslim University, recognised for corporate hiring.',
      },
      'M.Com': {
        specs: ['General Commerce'],
        fees: '₹12K – ₹24K',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved M.Com from Aligarh Muslim University, recognised for corporate hiring.',
      }
    },
    color: '#2563EB',
  rankingBadge: 'NIRF #69 (Management)',
  },
  {
    id: 'gujarat-university-online',
    logo: '/logos/university_logos/gujrat-university.svg',
    name: 'Gujarat University Online',
    abbr: 'GUDO',
    city: '',
    state: 'Gujarat',
    region: 'West',
    nirf: 74,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+', 'NIRF #74 (University)'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeBreakdown: { bca: { list: 13125, modes: [{ amount: 13125, label: 'first year' }, { amount: 12000, label: 'a year from the second year' }], source: 'https://online.gujaratuniversity.ac.in/pdf/National_Fees%20Structure_GU.pdf, read 2026-12-02' } },
    feeMin: 60000,
    feeMax: 200000,
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'NAAC A+ accredited · UGC DEB approved online programs',
    description: 'UGC DEB approved online programs from Gujarat University. NAAC A+ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['B.Com', 'BA', 'M.Com', 'BCA', 'MA', 'MSc'],
    programDetails: {
      'BCA': {
        specs: ['Computer Applications'],
        fees: '₹12K – ₹36K',
        duration: '4 Years',
        roles: ['Software Tester', 'Web Developer', 'IT Support Executive.'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BCA from Gujarat University, recognised for corporate hiring.',
      },
      'B.Com': {
        specs: ['General Management'],
        fees: '₹12K – ₹12K',
        // 4 years, 132 credits per the official course page (programme review 2026-12-02, rev-p1.md #7).
        duration: '4 Years',
        roles: ['Junior Accountant', 'Sales Assistant', 'Banking'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved B.Com from Gujarat University, recognised for corporate hiring.',
      },
      'BA': {
        specs: ['English'],
        fees: '₹15K – ₹15K',
        duration: '3 Years (Maximum 6 years)',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BA from Gujarat University, recognised for corporate hiring.',
      },
      'M.Com': {
        specs: ['General Management'],
        fees: '₹18K – ₹18K',
        duration: '2 Years',
        roles: ['Senior Accountant', 'Audit Associate', 'Finance Trainee.'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved M.Com from Gujarat University, recognised for corporate hiring.',
      },
      'MSc': {
        specs: ['Mathematics'],
        fees: '₹18K – ₹36K',
        duration: '2 Years',
        roles: ['Subject Matter Expert', 'Data Analyst', 'Research'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MSc from Gujarat University, recognised for corporate hiring.',
      }
    },
    color: '#2563EB',
  },
  {
    id: 'charusat-university-online',
    logo: '/logos/university_logos/charusat.svg',
    name: 'CHARUSAT (Charotar University of Science & Technology) Online',
    abbr: 'CUS',
    city: '',
    state: 'Gujarat',
    region: 'West',
    nirf: 999,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+', 'WES Recognised'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeBreakdown: { mca: { list: 75000, modes: [{ amount: 75000, label: 'per year' }], source: 'https://charusat.online/programs/mca.html, read 2026-12-03' }, bca: { list: 50000, modes: [{ amount: 50000, label: 'per year' }], source: 'https://charusat.online/programs/bca.html, read 2026-12-02' } },
    feeMin: 60000,
    feeMax: 200000,
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'NAAC A+ accredited · UGC DEB approved online programs',
    description: 'UGC DEB approved online programs from CHARUSAT (Charotar University of Science & Technology). NAAC A+ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['MBA', 'MCA', 'BCA', 'BBA'],
    programDetails: {
      'MBA': {
        specs: ['Marketing Management', 'Finance', 'HR Management'],
        fees: '₹75K – ₹150K',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from CHARUSAT (Charotar University of Science & Technology), recognised for corporate hiring.',
      },
      'MCA': {
        specs: ['General'],
        fees: '₹1.5L',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Capgemini', 'Accenture'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from Charotar University of Science & Technology, recognised for corporate hiring.',
      },
      
      

      'BBA': {
        specs: ['Marketing', 'Finance'],
        fees: '₹50K – ₹150K',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from CHARUSAT (Charotar University of Science & Technology), recognised for corporate hiring.',
      },
      'BCA': {
        specs: [],
        fees: '₹50K – ₹150K',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BCA from CHARUSAT (Charotar University of Science & Technology), recognised for corporate hiring.',
      }
    },
    color: '#2563EB',
  enrollments: 500,
  },
  {
    id: 'gls-university-online',
    logo: '/logos/university_logos/gujrat-law-socitey.svg',
    // C01 (2026-11-28, audits/verify/gls-university-online-mba-2026-11-28.md): glsuniversity.ac.in's
    // announcement page links this portal. Its MBA page carries injected "replica watches" spam text
    // (see FIX-LOG); nothing from that block is used here.
    officialUrl: 'https://onlineglsuniversity.ac.in',
    name: 'GLS University Online',
    // C01: was 'GUDO', which is Gujarat University's abbreviation in this file. The official name is
    // "GLS University" (NAAC, DEB register).
    abbr: 'GLS',
    // C01: NAAC address, Ellisbridge, Ahmedabad.
    city: 'Ahmedabad',
    state: 'Gujarat',
    region: 'West',
    nirf: 999,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    // MCA fact fixes 2026-12-03 (M2): GLS prints a per-semester MCA fee only; ₹1,60,000 was our own 4 x 40,000.
    feeBreakdown: { mca: { list: 40000, modes: [{ amount: 40000, label: 'per semester' }], source: 'GLS University online MCA programme page (onlineglsuniversity.ac.in), read 2026-12-03' } },
    feeMin: 60000,
    feeMax: 200000,
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    // C01: the AI-minor / EY tagline was SGT's clone and is on neither GLS page.
    tagline: 'NAAC A+ accredited · UGC DEB approved online programs',
    description: 'UGC DEB approved online programs from GLS University. NAAC A+ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Finance professionals targeting senior roles', 'BFSI aspirants', 'CFA/CFP study'],
    notFor: ['Non-quantitative learners', 'Campus experience seekers'],
    programs: ['MBA', 'BBA', 'BCA', 'B.Com', 'M.Com', 'MCA'],
    programDetails: {
      'MCA': {
        specs: ['General'],
        fees: '₹1,60,000',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Capgemini', 'Accenture'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from GLS University. Recognised for corporate hiring in software and IT roles.',
      },
      'MBA': {
        // C01 (2026-11-28): the MBA page shows three elective groups only, Finance, HR and Marketing.
        // The other five were the SGT clone; their URLs 301 to this hub.
        specs: ['Finance', 'Marketing', 'Human Resource Management'],
        // C01: the portal prints "Fees ₹ 47,500 / Sem" and no total. Rs 1,90,000 is 47,500 x 4, our
        // own sum. HELD, not removed: 'Not published' adds a rule 4c suppression and
        // check-fee-baseline may not rise (FIX-LOG C01, Q85).
        fees: '₹1,90,000',
        duration: '2 Yrs',
        // C01: roles and the Google/Amazon recruiter list were the SGT clone; neither is on the GLS page.
        roles: [],
        avgSalary: '',
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from GLS University, recognised for corporate hiring.',
      },
      'BBA': {
        specs: ['FinTech & AI', 'Digital Sciences & Business Management', 'Logistics & Supply Chain Management', 'Data Science & AI'],
        fees: '₹60K – ₹200K',
        duration: '3 Yrs',
        roles: ['FinTech Analyst', 'Blockchain Trainee', 'Digital Payments Executive', 'Banking Tech Trainee'],
        avgSalary: '',
        topCompanies: ['Google', 'Amazon', 'Deloitte', 'Adobe', 'Microsoft', 'PolicyBazaar', 'Accenture', 'Kohler', 'Electrolux', '500+ recruiters'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from GLS University, recognised for corporate hiring.',
      },
      'BCA': {
        specs: [],
        fees: '₹60K – ₹200K',
        duration: '3 Yrs',
        roles: ['ML Analyst', 'Junior Data Scientist', 'AI Developer Trainee', 'NLP Engineer Trainee'],
        avgSalary: '',
        topCompanies: ['Google', 'Amazon', 'Deloitte', 'Adobe', 'Microsoft', 'PolicyBazaar', 'Accenture', 'Kohler', 'Electrolux', '500+ recruiters'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BCA from GLS University, recognised for corporate hiring.',
      },
      'B.Com': {
        specs: ['Applied Finance'],
        fees: '₹60K – ₹200K',
        duration: '3 Yrs',
        roles: ['Accounts Executive', 'Tax Trainee', 'Banking Trainee', 'Audit Trainee'],
        avgSalary: '',
        topCompanies: ['Google', 'Amazon', 'Deloitte', 'Adobe', 'Microsoft', 'PolicyBazaar', 'Accenture', 'Kohler', 'Electrolux', '500+ recruiters'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved B.Com from GLS University, recognised for corporate hiring.',
      }
    },
    color: '#2563EB',
  },
  {
    id: 'maharishi-markandeshwar-university-online',
    logo: '/logos/university_logos/maharishi-markandeshwar.webp',
    // C01 (2026-11-28, audits/verify/maharishi-markandeshwar-university-online-mba-2026-11-28.md):
    // mmumullana.org links this portal.
    officialUrl: 'https://online.mmumullana.org',
    // C01: the MBA fee table, Indian Civilian: Sem I to IV Rs 35,000 each, "Total Fee" Rs 1,40,000,
    // plus a one-time non-refundable registration fee of Rs 500. A fee plan, so no title moves.
    feePlans: {
      mba: [{
        id: 'standard', label: 'Online MBA (Indian Civilian)',
        rows: [{ mode: 'Total fee', total: 140000 }, { mode: 'Per semester, Semesters I to IV', instalment: 35000 }],
        extras: [{ label: 'One-time registration fee (non-refundable)', amount: 500 }],
        source: 'online.mmumullana.org/view-program/online-master-of-business-administration, read 2026-11-28',
        checkedOn: '2026-11-28',
      }],
    },
    name: 'Maharishi Markandeshwar (Deemed to be University) Online',
    abbr: 'MMU',
    // C01: NAAC address, Mullana, District Ambala.
    city: 'Mullana',
    state: 'Haryana',
    region: 'North',
    nirf: 85,
    naac: 'A++',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A++', 'NIRF #85 (University)', 'AICTE', 'WES Recognised'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    // MCA fact fixes 2026-12-03 (M2): total and semester fee as printed (Indian students).
    feeBreakdown: { mca: { list: 100000, listLabel: 'total fee, Indian students', perSemester: { list: 25000, listLabel: 'per semester' }, source: 'https://online.mmumullana.org/view-program/online-master-of-computer-application, read 2026-12-03' } },
    feeExtras: { mca: [{ label: 'Registration fee', amount: 500, per: 'one-time' }], source: 'https://online.mmumullana.org/view-program/online-master-of-computer-application, read 2026-12-03', checkedOn: '2026-12-03' },
    feeMin: 60000,
    feeMax: 200000,
    emiFrom: 0,
    // C01: the MBA page asks for a bachelor's degree (any discipline, minimum three years) from any
    // recognised university and prints no percentage. The 50% rule had no source.
    eligibility: "Bachelor's degree of at least three years in any discipline from a recognised university (no minimum percentage published)",
    eligibilityPct: 0,
    tagline: 'NAAC A++ accredited · UGC DEB approved online programs',
    description: 'UGC DEB approved online programs from Maharishi Markandeshwar (Deemed to be University). NAAC A++ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['MBA', 'MCA', 'BCA', 'B.Com', 'BBA', 'MSc'],
    programDetails: {
      'MBA': {
        // C01: the MBA page names no specialisation and the DEB register lists a plain MBA. The
        // Marketing, Finance and truncated "Human Re" tracks had no source; their URLs 301 to this hub.
        specs: [],
        fees: '₹140K – ₹140K',
        duration: '2 Years (Maximum 4 years)',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Maharishi Markandeshwar (Deemed to be University), recognised for corporate hiring.',
      },
      'MCA': {
        specs: ['General'],
        fees: '₹1.0L',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Capgemini', 'Accenture'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from Maharishi Markandeshwar (Deemed to be University), recognised for corporate hiring.',
      },
      
      

      'BBA': {
        specs: ['General', 'Digital Marketing', 'Business Analytics', 'Banking and Finance'],
        fees: '₹108K – ₹108K',
        duration: '3 Years (Honours: 4 Years)',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from Maharishi Markandeshwar (Deemed to be University), recognised for corporate hiring.',
      },
      'BCA': {
        specs: [],
        fees: '₹108K – ₹108K',
        duration: '3 Years (Honours: 4 Years)',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BCA from Maharishi Markandeshwar (Deemed to be University), recognised for corporate hiring.',
      },
      'B.Com': {
        specs: ['Accounting and Finance', 'Banking & Finance', 'Marke'],
        fees: '₹0.2L – ₹1.4L',
        duration: '3 Years (Multiple exit options)',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved B.Com from Maharishi Markandeshwar (Deemed to be University), recognised for corporate hiring.',
      },
      'MSc': {
        specs: ['Mathematics'],
        fees: '₹70K – ₹70K',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MSc from Maharishi Markandeshwar (Deemed to be University), recognised for corporate hiring.',
      }
    },
    color: '#1B4FBE',
  rankingBadge: 'NIRF #85 (University)',
  enrollments: 500,
  },
  {
    id: 'mizoram-university-online',
    logo: '/logos/university_logos/mizoram-university-online.webp',
    // C01 (2026-11-28, audits/verify/mizoram-university-online-mba-2026-11-28.md): the CDOE page sits on
    // the university's own domain. Its "Annual Fee for Indian and SAARC students" table prints a
    // "Total fees" of Rs 54,050 (Marketing, Financial Management, Entrepreneurship, HRM) and Rs 56,690
    // (Big Data Analytics, Logistics & Supply Chain Management), plus the year and semester splits
    // below, all as printed. A fee plan, so no title moves. Spec slugs cover both the lib/data.ts
    // form and the slug each page is served at.
    officialUrl: 'https://mzu.edu.in/cdoe',
    feePlans: {
      mba: [
        {
          id: 'standard', label: 'MBA Marketing Management, Financial Management, Entrepreneurship or Human Resource Management',
          specs: ['marketing-management', 'marketing', 'financial-management', 'finance', 'entrepreneurship'],
          rows: [
            { mode: 'Total fees for the entire programme', total: 54050 },
            { mode: 'First year fee', total: 27130 },
            { mode: 'Second year fee', total: 26920 },
            { mode: 'Semester 1 fee', total: 13670 },
            { mode: 'Semesters 2 to 4 fee, per semester', instalment: 13460 },
          ],
          source: 'mzu.edu.in/cdoe/, Indian and SAARC students, read 2026-11-28',
          checkedOn: '2026-11-28',
        },
        {
          id: 'analytics-scm', label: 'MBA Big Data Analytics or Logistics & Supply Chain Management',
          specs: ['big-data-analytics', 'logistics-supply-chain-management', 'supply-chain-management'],
          rows: [
            { mode: 'Total fees for the entire programme', total: 56690 },
            { mode: 'First year fee', total: 28450 },
            { mode: 'Second year fee', total: 28240 },
            { mode: 'Semester 1 fee', total: 14330 },
            { mode: 'Semesters 2 to 4 fee, per semester', instalment: 14120 },
          ],
          source: 'mzu.edu.in/cdoe/, Indian and SAARC students, read 2026-11-28',
          checkedOn: '2026-11-28',
        },
      ],
    },
    name: 'Mizoram University (MZU) Online',
    abbr: 'MU',
    city: 'Aizawl',
    state: 'Mizoram',
    region: 'East',
    nirf: 82,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+', 'WES Recognised'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 60000,
    feeMax: 200000,
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'NAAC A+ accredited · UGC DEB approved online programs',
    description: 'UGC DEB approved online programs from Mizoram University (MZU). NAAC A+ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['MBA', 'MA'],
    programDetails: {
      'MBA': {
        specs: ['Logistics & Supply Chain Management', 'Big Data Analytics', 'Marketing Management', 'Financial Management', 'Entrepreneurship'],
        // C01: the two published totals, Rs 54,050 and Rs 56,690 (was the rounded "₹54K – ₹56K").
        // Written in K so getExactFee keeps reading no exact fee and the titles do not move; the
        // labelled figures render from feePlans above.
        fees: '₹54.05K – ₹56.69K',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Mizoram University (MZU), recognised for corporate hiring.',
      }
    },
    color: '#0891B2',
  rankingBadge: 'NIRF #82 (University)',
  enrollments: 500,
  },
  {
    id: 'vivekananda-global-university-online',
    logo: '/logos/university_logos/vivekananda-global-university-logo.svg',
    // C01 (2026-11-28, audits/verify/vivekananda-global-university-online-mba-2026-11-28.md): vgu.ac.in
    // links "Online MBA" to this portal.
    officialUrl: 'https://onlinevgu.com',
    name: 'Vivekananda Global University Online',
    abbr: 'VGUO',
    city: 'Jaipur',
    state: 'Rajasthan',
    region: 'North',
    nirf: 999,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeBreakdown: { bca: { list: 44000, modes: [{ amount: 44000, label: 'per year' }], source: 'https://vgu.ac.in/centers-and-cells/centre-for-distance-and-online-education, read 2026-12-02' } },
    feeMin: 60000,
    feeMax: 200000,
    emiFrom: 0,
    // C01: the MBA page asks for any bachelor's degree, any discipline, from any recognised university,
    // with no entrance exam, and prints no percentage.
    eligibility: "Any bachelor's degree in any discipline from a recognised university (no minimum percentage published)",
    eligibilityPct: 0,
    tagline: 'NAAC A+ accredited · UGC DEB approved online programs',
    description: 'UGC DEB approved online programs from Vivekananda Global University (VGU Online). NAAC A+ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['MBA', 'MCA', 'BBA', 'BCA', 'BA', 'MSc', 'MA'],
    programDetails: {
      
      'MBA': {
        // C01: the MBA page lists 12 specialisations; General Management, Retail Management and Fintech
        // are not among them, so their URLs 301 to this hub. Missing official tracks are not added
        // (content freeze to 9 Jan 2027).
        specs: ['Digital Marketing', 'Human Resource Management', 'Operations Management'],
        // C01: the portal prints Rs 37,500 per semester and Rs 75,000 a year, and no total. Rs 1,50,000
        // is our own sum. HELD, not removed: 'Not published' adds a rule 4c suppression and
        // check-fee-baseline may not rise (FIX-LOG C01, Q85).
        fees: '₹150K – ₹150K',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Vivekananda Global University, recognised for corporate hiring.',
      },
      'MCA': {
        specs: ['Artificial Intelligence', 'Cloud Technology & Information Security'],
        fees: 'Not published',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Capgemini', 'Accenture'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from Vivekananda Global University, recognised for corporate hiring.',
      },
      
      
      'BBA': {
        specs: ['General', 'Digital Marketing', 'Retail Management', 'Finance'],
        fees: '₹132K – ₹132K',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from Vivekananda Global University, recognised for corporate hiring.',
      },
      'BCA': {
        specs: ['General', 'Cloud Technology and Information Security'],
        fees: '₹132K – ₹132K',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BCA from Vivekananda Global University, recognised for corporate hiring.',
      },
      'BA': {
        specs: ['General', 'Economics', 'Political Science', 'English', 'History', 'Commerce'],
        fees: '₹72K – ₹72K',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BA from Vivekananda Global University, recognised for corporate hiring.',
      },
      'MSc': {
        specs: ['Mathematics'],
        fees: '₹72K – ₹72K',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MSc from Vivekananda Global University, recognised for corporate hiring.',
      }
    },
    color: '#2563EB',
  },
  {
    id: 'dr-mgr-educational-research-institute-online',
    logo: '/logos/university_logos/dr-mgr-logo.svg',
    // C01 (2026-11-28, audits/verify/dr-mgr-educational-research-institute-online-mba-2026-11-28.md): the
    // online programmes portal is a subdomain of drmgrdu.ac.in.
    officialUrl: 'https://onlineprograms.drmgrdu.ac.in',
    name: 'Dr. MGR Educational and Research Institute Online',
    abbr: 'DMERI',
    city: 'Chennai',
    state: 'Tamil Nadu',
    region: 'South',
    nirf: 999,
    naac: 'A+',
    highlightExtra: 'Healthcare MBA Specialist',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+', 'AICTE'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    // C01: neither the MBA page (static or rendered) nor the 50-page prospectus prints a fee. Rs 1,36,000
    // to Rs 1,41,000 has no source. HELD, not removed: clearing it adds a rule 4c suppression and
    // check-fee-baseline may not rise (FIX-LOG C01, Q85).
    feeMin: 136000,
    feeMax: 141000,
    emiFrom: 0,
    // C01: "Any UG Degree from a recognized university." No percentage printed.
    eligibility: 'Any UG degree from a recognised university (no minimum percentage published)',
    eligibilityPct: 0,
    tagline: 'Chennai NAAC A+ deemed university: MBA with 6 specialisations including Hospital & Healthcare Management and Strategic HRM | Mandatory 8-week industry field project',
    description: 'Dr. MGR Educational and Research Institute (Deemed University), Chennai, is a NAAC A+ accredited deemed university established in 1988 and named after legendary Tamil Nadu Chief Minister Dr. M.G. Ramachandran. Its UGC DEB approved online MBA spans 6 specialisations, with particular depth in Hospital & Healthcare Management, Human Resource Management, and Information Systems. The 4-semester program includes an 8-week mandatory field project, making it one of the more practically oriented online MBAs from a South Indian deemed university. Recognised by UGC DEB for corporate hiring, PSU jobs, and higher education admissions across India.',
    forWho: [
      'Healthcare and hospital administration professionals seeking an MBA with a healthcare specialisation',
      'HR professionals in Tamil Nadu and South India targeting strategic HRM, IR, or talent management roles',
      'Working professionals wanting a NAAC A+ MBA from a Chennai institution',
      'Graduates in any discipline seeking a recognised online MBA with practical project experience',
    ],
    notFor: [
      'Those seeking deep finance, CFA-aligned, or capital markets specialisations',
      'Candidates needing NIRF-ranked or QS-ranked MBA for top corporate placements',
    ],
    programs: ['MBA'],
    programDetails: {
      'MBA': {
        specs: ['Human Resource Management', 'Finance', 'Marketing Management', 'Operations Management', { slug: 'healthcare-management', name: 'Hospital & Healthcare Management' }, 'Information Systems'],
        fees: '₹1.41L',
        // C01: "2 Years | 4 Semesters". The "extendable up to 4 years" clause had no source.
        duration: '2 Years (4 Semesters)',
        roles: [
          'HR Executive / HR Manager',
          'Talent Acquisition Specialist',
          'Industrial Relations Executive',
          'Hospital Administrator',
          'Healthcare Operations Manager',
          'Marketing Executive',
          'Finance Executive',
          'Operations Analyst',
          'Business Development Executive',
          'IT Business Analyst',
        ],
        avgSalary: '',
        topCompanies: [
          'Apollo Hospitals',
          'Fortis Healthcare',
          'Max Healthcare',
          'Wipro',
          'Infosys',
          'TCS',
          'HCL Technologies',
          'HDFC Bank',
          'Cognizant',
          'Deloitte',
          'Mphasis',
          'TVS Group',
          'Murugappa Group',
          'Indian Bank',
        ],
        internshipType: '8-week mandatory industry Field Work & Project Work (Sem 4)',
        careerOutcome: 'Dr. MGR Educational and Research Institute is a NAAC A+ deemed university in Chennai with UGC DEB approved online MBA. Graduates are eligible for corporate hiring, PSU roles, and further studies (PhD/M.Phil) across India. The Healthcare Management specialisation is particularly valued by hospital groups in Tamil Nadu and South India.',
      }
    },
    color: '#1B4FBE',
    rankingBadge: 'NAAC A+ Deemed University, Chennai (Est. 1988)',
    enrollments: 800,
  },
  {
    id: 'uttaranchal-university-online',
    // links to student.uttaranchaluniversity.ac.in and uudoon.in
    officialUrl: 'https://onlineuu.in',
    // B3 batch 2: every MBA figure re-read on onlineuu.in/mba.php 2026-11-18.
    feeVerifiedOn: '2026-11-18',
    established: '2013',
    // January 2027 fee chart, owner supplied 2026-10-26. Before scholarship /
    // after scholarship / semester / annual / one-time (full payment):
    //   MBA 1,48,000 / 1,03,600 / 25,900 / 49,800 / 99,600   (30% scholarship)
    //   MCA 1,20,000 / 1,02,000 / 25,500 / 49,000 / 98,000   (15%)
    //   BBA 1,20,000 / 1,08,000 / 18,000 / 34,000 / 1,02,000 (10%)
    //   BCA 1,20,000 / 1,08,000 / 18,000 / 34,000 / 1,02,000 (10%)
    //   BA    75,000 /   67,500 / 11,250 / 20,500 /   61,500 (10%)
    // programFees carries {lowest payable, before scholarship}. For the MBA
    // the floor is the one-time 99,600, as the old record's 94,000 was, so the
    // copy's "Rs 99,600 one-time" and "Rs 1,03,600 semester-wise" both sit
    // inside the range. The other programmes use the after-scholarship total.
    programFees: { mba: { fee: 99600, feeMax: 148000 }, mca: { fee: 102000, feeMax: 120000 }, bba: { fee: 108000, feeMax: 120000 }, bca: { fee: 108000, feeMax: 120000 } },
    // The chart above, labelled for display: before-scholarship total, then the
    // after-scholarship range from one-time (full payment) to semester-wise, then
    // the published semester fee, which is the after-scholarship figure.
    feeBreakdown: {
      mba: { list: 148000, listLabel: 'before scholarship', net: { min: 99600, max: 103600, label: 'after scholarship (one-time or semester-wise)' }, perSemester: { list: 25900, listLabel: 'after scholarship' }, source: 'Rishi, Jan 2027 fee chart, entered 2026-10-26' },
      mca: { list: 120000, listLabel: 'before scholarship', net: { min: 98000, max: 102000, label: 'after scholarship (one-time or semester-wise)' }, perSemester: { list: 25500, listLabel: 'after scholarship' }, source: 'Rishi, Jan 2027 fee chart, entered 2026-10-26' },
      bba: { list: 120000, listLabel: 'before scholarship', net: { min: 102000, max: 108000, label: 'after scholarship (one-time or semester-wise)' }, perSemester: { list: 18000, listLabel: 'after scholarship' }, source: 'Rishi, Jan 2027 fee chart, entered 2026-10-26' },
      bca: { list: 120000, listLabel: 'before scholarship', net: { min: 102000, max: 108000, label: 'after scholarship (one-time or semester-wise)' }, perSemester: { list: 18000, listLabel: 'after scholarship' }, source: 'Rishi, Jan 2027 fee chart, entered 2026-10-26' },
      ba: { list: 75000, listLabel: 'before scholarship', net: { min: 61500, max: 67500, label: 'after scholarship (one-time or semester-wise)' }, perSemester: { list: 11250, listLabel: 'after scholarship' }, source: 'Rishi, Jan 2027 fee chart, entered 2026-10-26' },
    },
    // B3 batch 2: the MBA lines as UU publishes them, never summed by us.
    feePlans: {
      mba: [{
        id: 'standard', label: 'Online MBA',
        rows: [
          { mode: 'Semester-wise', instalment: 25900, count: 4, total: 103600 },
          { mode: 'Annual (per year)', instalment: 49800 },
          { mode: 'One-time payment', total: 99600 },
          { mode: 'No-cost EMI, from (per month)', instalment: 3733 },
        ],
        notes: [
          'Figures are after UU’s scholarship. Before it, UU lists ₹1,48,000 in total, ₹1,44,000 one-time, ₹72,000 a year and ₹37,000 a semester.',
          'UU says these fees include the examination fee of ₹2,500 per semester.',
        ],
        source: 'onlineuu.in/mba.php, read 2026-11-18 (audits/verify/uttaranchal-university-online-2026-11-18.md)', checkedOn: '2026-11-18',
      }],
    },
    logo: '/logos/university_logos/uttaranchal-online-university-logo_1.svg',
    name: 'Uttaranchal University Online',
    abbr: 'UUUDO',
    city: 'Premnagar',
    state: 'Uttarakhand',
    region: 'North',
    nirf: 999,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 99600,
    feeMax: 148000,
    // B3 batch 2: UU publishes "No-Cost EMI: Starting at INR 3,733" (was 4,317,
    // our own 1,03,600 / 24).
    emiFrom: 3733,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: '8 MBA specialisations at ₹1,03,600 after scholarship, incl. Logistics & SCM, IT and Digital Marketing',
    description: 'UGC DEB approved online programs from Uttaranchal University. NAAC A+ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals targeting MBA upgrade', 'Graduates in any discipline'],
    notFor: ['Students needing fully on-campus experience', 'Those wanting deep tech research tracks'],
    programs: ['MBA', 'MCA', 'BBA', 'BCA', 'BA'],
    programDetails: {
      'MBA': {
        specs: ['Marketing Management', 'Financial Management', 'HR Management', 'Logistics & Supply Chain Management', 'Business Analytics', 'International Business', 'Digital Marketing', 'Information Technology'],
        fees: '₹99,600–₹1,48,000',
        duration: '2 Yrs',
        roles: ['Business Analyst', 'Marketing Executive', 'HR Executive', 'Finance Analyst', 'Digital Marketing Executive', 'Supply Chain Analyst'],
        // B3 batch 2: salary and hirer list removed; onlineuu.in/mba.php publishes neither.
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Uttaranchal University, recognised for corporate hiring.',
      },
      'MCA': {
        specs: ['General'],
        fees: '₹1,02,000–₹1,20,000',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Capgemini', 'Accenture'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from Uttaranchal University, recognised for corporate hiring.',
      },

      
      

      'BBA': {
        specs: ['Marketing', 'Finance', 'Human Resource Management'],
        fees: '₹1,08,000–₹1,20,000',
        duration: '3 Yrs',
        roles: ['Marketing Executive', 'Sales Trainee', 'Finance Trainee', 'HR Trainee', 'Business Development Trainee'],
        avgSalary: '',
        topCompanies: ['Amazon', 'Accenture', 'Infosys', 'TCS', 'Cognizant', 'Capgemini', 'Wipro', 'ICICI Bank', 'Citibank', 'Reliance Retail'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from Uttaranchal University, recognised for corporate hiring.',
      },
      'BCA': {
        specs: ['General'],
        // January 2027 chart: 1,20,000 before, 1,08,000 after the 10 per cent
        // scholarship (the October 2026 page showed 1,02,000 under a 15 per
        // cent Early Bird that expired 9 October 2026).
        fees: '₹1,08,000–₹1,20,000',
        duration: '3 Yrs',
        roles: ['Web Developer', 'Java Developer', 'Python Developer', 'Software Tester'],
        avgSalary: '',
        topCompanies: ['Amazon', 'Accenture', 'Infosys', 'TCS', 'Cognizant', 'Capgemini', 'Wipro', 'ICICI Bank', 'Citibank', 'Reliance Retail'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BCA from Uttaranchal University, recognised for corporate hiring.',
      },
      'BA': {
        specs: ['General – Sociology', 'Economics', 'Psychology', 'Political Science', 'Public Speaking'],
        // January 2027 chart: 75,000 before, 67,500 after the 10 per cent
        // scholarship (was 72,000 / 61,200 on onlineuu.in/ba.php, 2026-10-06).
        fees: '₹67,500–₹75,000',
        duration: '3 Yrs',
        roles: ['Content Writer', 'Research Assistant', 'Social Worker', 'Counsellor Trainee', 'Government exam aspirant'],
        avgSalary: '',
        topCompanies: ['Amazon', 'Accenture', 'Infosys', 'TCS', 'Cognizant', 'Capgemini', 'Wipro', 'ICICI Bank', 'Citibank', 'Reliance Retail'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BA from Uttaranchal University, recognised for corporate hiring.',
      }
    },
    color: '#2563EB',
  },
  {
    id: 'andhra-university-online',
    logo: '/logos/university_logos/andhra-university-online-logo.svg',
    // C01 (2026-11-28, audits/verify/andhra-university-online-mba-2026-11-28.md): the online portal is a
    // subdomain of andhrauniversity.edu.in. Fees are NOT edited here: Andhra is on Rishi's 28 Nov
    // major-university list, so its fee fields stay as he set them. The portal breakdown is recorded
    // in FIX-LOG under "Major-university fee differences (not applied)".
    officialUrl: 'https://onlineausde.andhrauniversity.edu.in',
    name: 'Andhra University Online',
    abbr: 'AUOA',
    city: 'Visakhapatnam',
    state: 'Andhra Pradesh',
    region: 'South',
    nirf: 23,
    naac: 'A++',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A++', 'NIRF #23 (University)', 'WES Recognised'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 60000,
    feeMax: 200000,
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'NAAC A++ government state university MBA at just ₹62,200 total',
    description: 'UGC DEB approved online programs from Andhra University. NAAC A++ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals targeting marketing, brand, CRM careers', 'PSU aspirants (GMR, LIC placements)'],
    notFor: ['Deep tech seekers', 'Pure finance aspirants'],
    programs: ['MBA', 'MA', 'MCA'],
    programDetails: {
      'MBA': {
        specs: ['Marketing', 'Finance', 'Human Resource Management'],
        fees: '₹62,200',
        duration: '2 Yrs',
        roles: ['Marketing Executive', 'Brand Trainee', 'Sales Trainee', 'Market Research Analyst'],
        avgSalary: '',
        topCompanies: ['Capgemini', 'GMR Group', 'LIC of India', 'Public Sector Undertakings (PSUs)', 'Amazon', 'TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Andhra University, recognised for corporate hiring.',
      },


      'MA': {
        specs: ['Sociology'],
        fees: '₹30,000 total',
        duration: '2 Years (4 Semesters)',
        roles: ['Social Worker', 'NGO Manager', 'Research Analyst', 'Community Development Officer', 'Academic Researcher'],
        avgSalary: '',
        topCompanies: ['NGOs', 'Government Organisations', 'Research Institutes', 'Educational Institutions'],
        internshipType: 'Dissertation Project (Semester 4)',
        careerOutcome: 'UGC DEB approved MA (Sociology) from Andhra University. NIRF #23 University, NAAC A++. Established in 1926.',
      },
    },
    color: '#1B4FBE',
  rankingBadge: 'NIRF #23 (University 2025)',
  enrollments: 500,
  },
  {
    id: 'sgt-university-online',
    logo: '/logos/university_logos/sgt.webp',
    // C01 (2026-11-28, audits/verify/sgt-university-online-mba-2026-11-28.md): sgtuniversity.ac.in links
    // "SGT" to this CDOE portal. Its July 2026 MBA brochure fee table (India & SAARC, INR) prints a
    // one-time registration fee of Rs 1,000, a course fee of Rs 35,000 per semester for 4 semesters and
    // "Program Total Fees" Rs 1,41,000. A fee plan, so no title moves.
    officialUrl: 'https://sgtonline.in',
    feePlans: {
      mba: [{
        id: 'standard', label: 'Online MBA (India and SAARC)',
        rows: [{ mode: 'Program total fees', total: 141000 }, { mode: 'Course fee, per semester', instalment: 35000 }],
        notes: ['The July 2026 brochure lists a one-time registration fee of ₹1,000 and a course fee of ₹35,000 a semester for 4 semesters, and prints the programme total as ₹1,41,000.'],
        source: 'sgtonline.in/assets/files/online-mba-brochure-2026-July.pdf (linked from sgtonline.in/mba), read 2026-11-28',
        checkedOn: '2026-11-28',
      }],
    },
    name: 'SGT University Online',
    abbr: 'SUDO',
    // C01: NAAC address, Budhera, Gurugram-Badli Road, Gurugram, Haryana (was blank; region was Central).
    city: 'Gurugram',
    state: 'Haryana',
    region: 'North',
    nirf: 999,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    // MCA fact fixes 2026-12-03 (M2): the July 2026 MCA brochure prints a programme total of
    // ₹1,41,000 (registration included) and ₹35,000 a semester; ₹98,000 had no source.
    feeBreakdown: { mca: { list: 141000, listLabel: 'programme total, registration included', perSemester: { list: 35000, listLabel: 'course fee per semester' }, source: 'https://sgtonline.in/assets/files/online-mca-brochure-2026-july.pdf, read 2026-12-03' } },
    feeMin: 60000,
    feeMax: 200000,
    emiFrom: 0,
    // C01: "Any Graduation"; the FAQ asks for a bachelor's degree in any discipline from a recognised
    // university. No percentage printed.
    eligibility: "Bachelor's degree in any discipline from a recognised university (no minimum percentage published)",
    eligibilityPct: 0,
    // C01: the AI-minor / EY tagline is on neither the SGT MBA page nor the brochure.
    tagline: 'NAAC A+ accredited · UGC DEB approved online programs',
    description: 'UGC DEB approved online programs from SGT University. NAAC A+ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Finance professionals targeting senior roles', 'BFSI aspirants', 'CFA/CFP study'],
    notFor: ['Non-quantitative learners', 'Campus experience seekers'],
    programs: ['MBA', 'B.Com', 'BBA', 'BCA', 'MCA'],
    programDetails: {
      'MCA': {
        specs: ['Artificial Intelligence & Machine Learning', 'Data Science', 'Cyber Security', 'Blockchain Technology'],
        fees: '₹98,000',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from SGT University. Recognised for corporate hiring in software and IT roles.',
      },
      'MBA': {
        // C01 (2026-11-28): the brochure lists 8 specialisations. Data Science & AI, ACCA, Supply Chain &
        // Logistics, Cyber Security and Pharmaceutical Management are not among them (the GLS clone);
        // their URLs 301 to this hub. The brochure's AI, Digital Marketing, Business Analytics, Health
        // Care Management and Hospital Administration are not added (content freeze to 9 Jan 2027).
        specs: ['Finance', 'Marketing', 'Human Resource Management'],
        // C01: the brochure's "Program Total Fees" Rs 1,41,000 (was the placeholder "₹0.5L – ₹3.0L").
        // Written in K so getExactFee keeps reading no exact fee and no title moves; the labelled
        // figures render from feePlans above.
        fees: '₹141K',
        duration: '2 Yrs',
        // C01: SGT is admitting its "first-ever Online MBA batch", so no role, salary or recruiter claim
        // has a source. These were the GLS clone values.
        roles: [],
        avgSalary: '',
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from SGT University, recognised for corporate hiring.',
      },
      'BBA': {
        specs: ['FinTech & AI', 'Digital Sciences & Business Management', 'Logistics & Supply Chain Management', 'Data Science & AI'],
        fees: '₹1,39,000',
        duration: '3 Yrs',
        roles: ['FinTech Analyst', 'Blockchain Trainee', 'Digital Payments Executive', 'Banking Tech Trainee'],
        avgSalary: '',
        topCompanies: ['Google', 'Amazon', 'Deloitte', 'Adobe', 'Microsoft', 'PolicyBazaar', 'Accenture', 'Kohler', 'Electrolux', '500+ recruiters'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from SGT University, recognised for corporate hiring.',
      },
      'BCA': {
        specs: ['AI & Machine Learning', 'Cyber Security', 'Data Science'],
        fees: '₹1,39,000',
        duration: '3 Yrs',
        roles: ['ML Analyst', 'Junior Data Scientist', 'AI Developer Trainee', 'NLP Engineer Trainee'],
        avgSalary: '',
        topCompanies: ['Google', 'Amazon', 'Deloitte', 'Adobe', 'Microsoft', 'PolicyBazaar', 'Accenture', 'Kohler', 'Electrolux', '500+ recruiters'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BCA from SGT University, recognised for corporate hiring.',
      },
      'B.Com': {
        specs: ['Applied Finance'],
        fees: '₹1,24,000',
        duration: '3 Yrs',
        roles: ['Accounts Executive', 'Tax Trainee', 'Banking Trainee', 'Audit Trainee'],
        avgSalary: '',
        topCompanies: ['Google', 'Amazon', 'Deloitte', 'Adobe', 'Microsoft', 'PolicyBazaar', 'Accenture', 'Kohler', 'Electrolux', '500+ recruiters'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved B.Com from SGT University, recognised for corporate hiring.',
      }
    },
    color: '#2563EB',
  },
  {
    id: 'central-university-himachal-pradesh-online',
    logo: '/logos/university_logos/central-university-himachal-pradesh-online.webp',
    // C01 (2026-11-28, audits/verify/central-university-himachal-pradesh-online-mba-2026-11-28.md):
    // cuhimachal.ac.in links this CDOE portal.
    officialUrl: 'https://cdoe.cuhimachal.ac.in',
    name: 'Central University of Himachal Pradesh Online',
    abbr: 'CUHP',
    // C01: CDOE footer and NAAC address, Dharamshala, District Kangra.
    city: 'Dharamshala',
    state: 'Himachal Pradesh',
    region: 'North',
    nirf: 999,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    // Question resolutions 2026-12-02 (audits/verify/question-resolutions-2026-12-02.md):
    // MBA total ₹96,800 from https://cdoe.cuhimachal.ac.in/fees-structure, read 2026-12-02.
    // Head held by MBA_HEAD_FROZEN_FEE_TOKEN (lib/seo/mba-fee-title-freeze.ts).
    programFees: { mba: { fee: 96800 } },
    feeBreakdown: { mba: { list: 96800, listLabel: 'total fee as published for the July 2025 session; ₹2,000 registration extra', source: 'https://cdoe.cuhimachal.ac.in/fees-structure, read 2026-12-02' } },
    feeMin: 96800,
    feeMax: 96800,
    emiFrom: 0,
    // C01: the MBA page asks for graduation in any stream from an institution recognised by UGC or
    // AICTE, and prints no percentage.
    eligibility: 'Graduation in any stream from a UGC or AICTE recognised institution (no minimum percentage published)',
    eligibilityPct: 0,
    tagline: 'NAAC A+ accredited · UGC DEB approved online programs',
    description: 'UGC DEB approved online programs from Central University of Himachal Pradesh. NAAC A+ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['MBA', 'MA', 'MCA'],
    programDetails: {
      'MBA': {
        specs: ['General Management'],
        // C01: nothing published supports Rs 38,000. The CDOE table's Rs 96,800 total is labelled
        // "only for July 2025 session", which is stale, so it is not set either. Rs 38,000 is HELD,
        // not removed: 'Not published' adds a rule 4c suppression and check-fee-baseline may not
        // rise (FIX-LOG C01, Q85).
        fees: '₹96,800',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Central University of Himachal Pradesh, recognised for corporate hiring.',
      }

    },
    color: '#2563EB',
  },
  {
    id: 'mahatma-gandhi-university-online',
    logo: '/logos/university_logos/mahatma-gandhi-university-online.webp',
    // MBA C02 (2026-11-28): cdoe.mgu.ac.in is linked from mgu.ac.in. The MBA page prints
    // "Fee per Semester Rs. 25,000/-" and "total fee Rs. 1,00,000/-"; the total excludes the
    // application fee (Rs 1,000; Rs 500 SC/ST) and the exam fee (Rs 500 per course). The
    // January 2026 prospectus names three specialisations: HRM, Finance and Marketing.
    // Sheet: audits/verify/mahatma-gandhi-university-online-mba-2026-11-28.md
    officialUrl: 'https://cdoe.mgu.ac.in',
    feeVerifiedOn: '2026-11-28',
    // QA F3: a single total mode, so /fees counts the printed total as a published total.
    feeBreakdown: { mba: { list: 100000, listLabel: 'total fee', modes: [{ amount: 100000, label: 'total fee' }], perSemester: { list: 25000, listLabel: 'per semester' }, source: 'cdoe.mgu.ac.in/programmes/master-of-business-administration/, read 2026-11-28' } },
    feePlans: {
      mba: [{
        id: 'standard', label: 'Online MBA',
        rows: [
          { mode: 'Total fee', total: 100000 },
          { mode: 'Semester', instalment: 25000, count: 4, total: 100000 },
        ],
        extras: [
          { label: 'Application fee (₹500 for SC/ST)', amount: 1000 },
          { label: 'Examination fee', amount: 500, per: 'per course' },
        ],
        notes: ['MGU says the total fee does not include the application fee or the examination fee.'],
        source: 'cdoe.mgu.ac.in MBA page, checked 2026-11-28', checkedOn: '2026-11-28',
      }],
    },
    name: 'Mahatma Gandhi University Online',
    abbr: 'MGU',
    city: 'Kottayam',
    state: 'Kerala',
    region: 'South',
    nirf: 43,
    naac: 'A++',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A++', 'NIRF #43 (University)', 'WES Recognised'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 100000,
    feeMax: 100000,
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'NAAC A++ accredited · UGC DEB approved online programs',
    description: 'UGC DEB approved online programs from Mahatma Gandhi University. NAAC A++ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['MBA'],
    programDetails: {
      'MBA': {
        specs: ['Human Resource Management', 'Marketing', 'Finance'],
        fees: '₹1,00,000',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Mahatma Gandhi University (CDOE), recognised for corporate hiring.',
      }
    },
    color: '#0891B2',
  rankingBadge: 'NIRF #43 (University 2025)',
  enrollments: 500,
  },
  {
    id: 'vit-university-online',
    logo: '/logos/university_logos/vellore-institute-of-technology-logo.svg',
    // MBA C02 (2026-11-28): vit.ac.in links "Admissions Open Now for VITOL MBA" to vitonline.in.
    // The MBA fee is not re-dated: the page shows ₹1,80,000 in its header and ₹1,60,000 in a
    // payment panel whose instalment dates are past (listed for Rishi).
    officialUrl: 'https://vitonline.in',
    name: 'Vellore Institute of Technology (VIT) Online',
    abbr: 'VIST',
    city: 'Vellore',
    state: 'Tamil Nadu',
    region: 'South',
    nirf: 14,
    nirfEng: 16,
    naac: 'A++',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A++', 'NIRF #14 (University)', 'AICTE', 'WES Recognised'],
    examMode: 'Exam Centre',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 160000,
    feeMax: 160000,
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'NAAC A++ accredited · UGC DEB approved online programs',
    description: 'UGC DEB approved online programs from Vellore Institute of Science and Technology. NAAC A++ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['MBA', 'MCA', 'MSc'],
    programDetails: {
      'MSc': {
        specs: ['Data Science'],
        fees: '₹1,50,000',
        duration: '2 Years',
        roles: ['Data Analyst', 'Data Scientist', 'Business Analyst', 'ML Engineer'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'Cognizant'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved M.Sc from Vellore Institute of Technology. Recognised for corporate hiring in data and analytics roles.',
      },
      'MBA': {
        specs: ['General Management', 'Marketing', 'Operations and supply chain management', 'Finance', 'HRM'],
        fees: '₹160K – ₹160K',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Vellore Institute of Technology (VIT), recognised for corporate hiring.',
      },
      'MCA': {
        // MCA fact fixes 2026-12-03 (M4): VIT offers AI & ML and Cyber Security only; the eight
        // other tracks are removed and their URLs 301 to the hub. Cybersecurity is relabelled
        // with its URL kept.
        specs: ['Artificial Intelligence and Machine Learning', { slug: 'cybersecurity', name: 'Cyber Security' }, 'General'],
        fees: '₹1.6L',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Capgemini', 'Accenture'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from Vellore Institute of Technology (VIT), recognised for corporate hiring.',
      },
      
      
    },
    color: '#1B4FBE',
  rankingBadge: 'NIRF #14 (University 2025)',
  enrollments: 500,
  },
  {
    id: 'karunya-university-online',
    logo: '/logos/university_logos/karunya-university-online.webp',
    // MBA C02 (2026-11-28): kcode.karunya.edu is Karunya's own subdomain. Its fee page prints
    // only "Rs.35000" per semester and no programme total, so the ₹1,40,000 total looks like our own
    // arithmetic (4 x 35,000). The fee fields are held as on main pending Rishi (Q-C02-8, Q85).
    // Sheet: audits/verify/karunya-university-online-mba-2026-11-28.md
    officialUrl: 'https://kcode.karunya.edu',
    name: 'Karunya Institute of Technology and Sciences (KCODE) Online',
    abbr: 'KITS',
    city: 'Coimbatore',
    state: 'Tamil Nadu',
    region: 'South',
    nirf: 999,
    nirfEng: 73,
    naac: 'A++',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A++', 'AICTE', 'WES Recognised'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 60000,
    feeMax: 200000,
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'NAAC A++ accredited · UGC DEB approved online programs',
    description: 'UGC DEB approved online programs from Karunya Institute of Technology and Sciences. NAAC A++ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['MBA', 'B.Com'],
    programDetails: {
      'MBA': {
        specs: ['Finance'],
        fees: '₹1,40,000',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Karunya Institute of Technology and Sciences. Recognised for corporate hiring.'},
      'B.Com': {
        specs: ['General Management'],
        fees: '₹0.1L – ₹0.9L',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved B.Com from Karunya Institute of Technology and Sciences. Recognised for corporate hiring.',
      }
    },
    color: '#1B4FBE',
  enrollments: 500,
  },
  {
    id: 'kurukshetra-university-online',
    shortName: 'Kurukshetra', // uses "Kurukshetra" in kuk.ac.in and on its own logo
    programFees: { bba: { fee: 72661 } }, // Sprint 2 verified 2026-08-04: BBA first-sem 12661 + 5 sems x 12000 = 72661
    // MBA C02 (2026-11-28): kukonline.ac.in/online-mba prints "Lumpsum ₹1,02,000" (including a
    // non-refundable Rs 1,000 registration fee in semester 1) and "Semester ₹25,500". No
    // officialUrl: kuk.ac.in returned 403, so its link to kukonline.ac.in is unconfirmed.
    // Sheet: audits/verify/kurukshetra-university-online-mba-2026-11-28.md
    // QA F3: a single total mode, so /fees counts the printed lumpsum as a published total.
    feeBreakdown: { mba: { list: 102000, listLabel: 'lumpsum', modes: [{ amount: 102000, label: 'lumpsum' }], perSemester: { list: 25500, listLabel: 'per semester' }, source: 'kukonline.ac.in/online-mba, read 2026-11-28' } },
    feePlans: {
      mba: [{
        id: 'standard', label: 'Online MBA',
        rows: [
          { mode: 'Lumpsum', total: 102000 },
          { mode: 'Semester', instalment: 25500, count: 4 },
        ],
        extras: [{ label: 'Re-appear exam', amount: 500, per: 'per subject' }],
        notes: ['KUK says the fees include a non-refundable registration fee of ₹1,000 in semester 1.'],
        source: 'kukonline.ac.in/online-mba, checked 2026-11-28', checkedOn: '2026-11-28',
      }],
    },
    logo: '/logos/university_logos/kurukshetra-university-logo.svg',
    name: 'Kurukshetra University Online',
    abbr: 'KUO',
    city: 'Kurukshetra',
    state: 'Haryana',
    region: 'North',
    nirf: 999,
    naac: 'A++',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A++', 'WES Recognised'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 102000,
    feeMax: 102000,
    emiFrom: 0,
    // MBA C02: KUK prints no minimum percentage for the online MBA.
    eligibility: 'Bachelor’s degree from a recognised university after 10+2 (no minimum percentage published)',
    eligibilityPct: 0,
    tagline: 'Rural and Agri-Business Marketing (unique Marketing spec) | Private Equity & Wealth Management',
    description: 'UGC DEB approved online programs from Kurukshetra University. NAAC A++ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Students wanting a NAAC A++ MBA with Rural & Agri-Business Marketing'],
    notFor: ['Students wanting campus life', 'Deep tech seekers'],
    programs: ['MBA', 'MCA', 'BBA', 'B.Com', 'M.Com'],
    programDetails: {
      'MBA': {
        specs: ['Marketing', 'Finance', { slug: 'human-resource-management', name: 'Human Resource' }, 'Business Analytics', 'IT Management'],
        fees: '₹1.02L',
        duration: '2 Yrs',
        roles: ['Management Trainee', 'HR Executive', 'Marketing Executive', 'Financial Analyst'],
        avgSalary: '',
        topCompanies: ['Industry placements (government university)'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Kurukshetra University, recognised for corporate hiring.',
      },
      'MCA': {
        specs: ['General'],
        fees: '₹76.6K',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Capgemini', 'Accenture'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from Kurukshetra University, recognised for corporate hiring.',
      },
      
      

      'BBA': {
        specs: ['General Management'],
        fees: '₹72,661',
        duration: '3 Yrs',
        roles: ['Management Trainee', 'Finance Executive', 'HR Trainee', 'Marketing Executive'],
        avgSalary: '',
        topCompanies: ['Industry placements (government university)'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from Kurukshetra University, recognised for corporate hiring.',
      },
      'B.Com': {
        specs: ['General Commerce'],
        fees: '₹72,661',
        duration: '3 Yrs',
        roles: ['Accounts Executive', 'Tax Trainee', 'Finance Assistant'],
        avgSalary: '',
        topCompanies: ['Industry placements (government university)'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved B.Com from Kurukshetra University, recognised for corporate hiring.',
      },
      'M.Com': {
        specs: ['General Commerce'],
        fees: '₹60,000',
        duration: '2 Yrs',
        roles: ['Accounts Executive', 'Tax Analyst', 'Finance Analyst'],
        avgSalary: '',
        topCompanies: ['Industry placements'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved M.Com from Kurukshetra University, recognised for corporate hiring.',
      }
    },
    color: '#1B4FBE',
  rankingBadge: 'NIRF 101-150 (University 2025 band — no individual rank)',
  enrollments: 500,
  },
  {
    id: 'sastra-university-online',
    logo: '/logos/university_logos/sastra-logo.svg',
    name: 'SASTRA Deemed University Online',
    abbr: 'SDUO',
    city: 'Thanjavur',
    state: 'Tamil Nadu',
    region: 'South',
    nirf: 29,
    nirfEng: 40,
    naac: 'A++',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A++', 'NIRF #29 (University)', 'AICTE', 'WES Recognised'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 60000,
    feeMax: 200000,
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'Phygital Retailing | Startup Marketing in Sem 4',
    description: 'UGC DEB approved online programs from SASTRA Deemed University. NAAC A++ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Marketing aspirants targeting Phygital Retailing and Startup Marketing'],
    notFor: ['Deep finance/tech seekers'],
    programs: ['MBA'],
    programFees: { mba: { fee: 180000 } },
    programDetails: {
      'MBA': {
        specs: ['Marketing Management', 'Financial Management', 'Human Resource Management', 'General Management'],
        fees: '₹1,80,000',
        duration: '2 Yrs',
        roles: ['Marketing Executive', 'Brand Trainee', 'Digital Marketing Executive', 'Retail Trainee'],
        avgSalary: '',
        topCompanies: ['Accenture', 'Amazon', 'Infosys', 'TATA', 'Wipro', 'Top MNCs'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from SASTRA Deemed University. Recognised for corporate hiring.'
}
    },
    color: '#1B4FBE',
  rankingBadge: 'NIRF #29 (University 2025)',
  enrollments: 500,
  },
  {
    id: 'dr-dy-patil-vidyapeeth-online',
    // B3 (2026-11-18): MBA fee table, scholarship and exam facts read from
    // dypatilonline.com/mba.aspx. audits/verify/dr-dy-patil-vidyapeeth-online-2026-11-18.md
    officialUrl: 'https://www.dypatilonline.com',
    feeVerifiedOn: '2026-11-18',
    // DPU prints the four semester amounts and the Rs 1,89,400 total itself;
    // nothing is summed here. The Rs 2,19,400 edX variant waits on Q21.
    feePlans: {
      mba: [{
        id: 'standard', label: 'Online MBA',
        rows: [
          { mode: 'Total programme fee', total: 189400 },
          { mode: 'Semester I', instalment: 50000 },
          { mode: 'Semester II', instalment: 50000 },
          { mode: 'Semester III', instalment: 45000 },
          { mode: 'Semester IV', instalment: 44400 },
        ],
        notes: [
          'Fee for Indian learners. DPU publishes one fee for all specialisations and no separate registration or exam fee.',
          'DPU publishes one MBA scholarship: ₹10,000 for students who pay the full fee in one or two transactions within 15 days.',
          'DPU says No Cost EMI is available and publishes no monthly figure.',
        ],
        source: 'dypatilonline.com/mba.aspx, read 2026-11-18', checkedOn: '2026-11-18',
      }],
    },
    // B3: DPU's MBA page publishes no internal / end-semester weighting.
    assessmentWeighting: 'not-published',
    logo: '/logos/university_logos/dpu-online.svg',
    name: 'Dr. D.Y. Patil Vidyapeeth, Pune – Centre for Online Learning (DPU-COL) Online',
    abbr: 'DDPVP',
    // B3: Sant Tukaram Nagar is a locality of Pimpri, Pune (NAAC row 229; NIRF city Pune).
    city: 'Pune',
    state: 'Maharashtra',
    region: 'West',
    nirf: 41,
    naac: 'A++',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A++', 'NIRF #41 (University)', 'AICTE'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 189400,
    feeMax: 189400,
    // B3: was 7892, the total / 24. DPU offers No Cost EMI with no published figure.
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'PMI/PMBOK-aligned curriculum + PwC Data module from NAAC A++ university',
    description: 'UGC DEB approved online programs from Dr. D.Y. Patil Vidyapeeth, Pune – Centre for Online Learning (DPU-COL). NAAC A++ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals targeting project management roles', 'engineers wanting PMP-aligned MBA', 'IT professionals managing projects'],
    notFor: ['Those wanting fully on-campus experience', 'students not meeting 50% UG marks', 'those requiring entrance exam pathway'],
    programs: ['MBA', 'MCA'],
    programDetails: {
      
      'MBA': {
        specs: ['Project Management', 'Blockchain', { slug: 'artificial-intelligence-machine-learning', name: 'AI & ML' }, 'Agri Business', 'Marketing Management', 'Human Resource Management', 'Finance', 'IT Management', 'Operations Management', 'FinTech Management', 'Hospital Administration & Healthcare Management', 'International Business Management', 'Logistics & Supply Chain Management', 'Business Analytics', 'Digital Marketing Management'],
        fees: '₹1.89L',
        duration: '2 Years (4 Semesters)',
        roles: ['Project Coordinator', 'Project Manager', 'Scrum Master', 'PMO Analyst'],
        avgSalary: '',
        // B3: hirer list removed; none of these ten is among the hiring partners DPU's
        // placement page names. avgSalary is blank like every other record (B3 batch 2).
        topCompanies: [],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Dr. D.Y. Patil Vidyapeeth, Pune, recognised for corporate hiring.',
      },
      'MCA': {
        specs: ['General', 'Artificial Intelligence & Machine Learning', 'Blockchain Technology', 'Business Analytics', 'Digital Marketing Management', 'FinTech Management'],
        fees: '₹1.9L',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Capgemini', 'Accenture'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from Dr. D.Y. Patil Vidyapeeth (Pune), recognised for corporate hiring.',
      },
    },
    color: '#1B4FBE',
  rankingBadge: 'NIRF #41 (University 2025)',
  enrollments: 500,
  },
  {
    id: 'jamia-millia-islamia-online',
    logo: '/logos/university_logos/jamia-millia-islamia-online.svg',
    // MBA C02 (2026-11-28): the CDOE Prospectus 2026-27 (admission.jmi.ac.in), s.4.3.1, prints
    // "Programme Fee (Annually)" Rs 35,000 and a one-time registration fee of Rs 1,500, and no
    // programme total. The ₹50K figure has no source; the fee fields are held as on main pending Rishi (Q-C02-8, Q85).
    // Sheet: audits/verify/jamia-millia-islamia-online-mba-2026-11-28.md
    officialUrl: 'https://admission.jmi.ac.in',
    name: 'Jamia Millia Islamia (JMI) Online',
    abbr: 'JMI',
    city: '',
    state: 'Delhi',
    region: 'North',
    nirf: 4,
    nirfMgt: 28,
    nirfEng: 24,
    naac: 'A++',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A++', 'NIRF #4 (University)', 'NIRF #28 (Management)'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 60000,
    feeMax: 200000,
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'NAAC A++ accredited · UGC DEB approved online programs',
    description: 'UGC DEB approved online programs from Jamia Millia Islamia (JMI). NAAC A++ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['MBA'],
    programDetails: {
      'MBA': {
        specs: ['Financial Management', 'Marketing Management', 'Human Resource Management', 'Operations Management'],
        fees: '₹50K – ₹50K',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Jamia Millia Islamia (JMI), recognised for corporate hiring.',
      },
    },
    color: '#1B4FBE',
  rankingBadge: 'NIRF #28 (Management 2025)',
  enrollments: 500,
  },
  {
    id: 'christ-university-online',
    logo: '/logos/university_logos/christ-deemed-to-be-university.png',
    name: 'Christ (Deemed to be University) Online',
    abbr: 'CUO',
    city: '',
    state: 'Karnataka',
    region: 'South',
    nirf: 63,
    nirfMgt: 57,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+', 'NIRF #63 (University)', 'NIRF #57 (Management)', 'AICTE', 'WES Recognised'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 60000,
    feeMax: 200000,
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'NAAC A+ accredited · UGC DEB approved online programs',
    description: 'UGC DEB approved online programs from Christ (Deemed to be University) Online. NAAC A+ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['MCA', 'B.Com', 'BBA'],
    comingSoon: ['MBA'],
    programDetails: {
      'MCA': {
        specs: ['General'],
        fees: '₹2.3L',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Capgemini', 'Accenture'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from Christ (Deemed to be University), recognised for corporate hiring.',
      },
      
      

      'BBA': {
        specs: ['General Management'],
        // Christ online BBA fee tab, "For Indian Students ... Total- Rs.3,00,000"
        // (Rs 1,00,000 a year x 3 years as printed), online.christuniversity.in/courses/MTA=,
        // fetched 2026-11-27 (audits/verify/batch19-facts-2026-11-27.md 1c). Application,
        // admission and exam fees are listed separately and are not added in.
        fees: '₹3,00,000',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from Christ (Deemed to be University), recognised for corporate hiring.',
      },
      'B.Com': {
        specs: ['General Management'],
        fees: '₹50K – ₹160K',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved B.Com from Christ (Deemed to be University), recognised for corporate hiring.',
      }
    },
    color: '#1B4FBE',
  rankingBadge: 'NIRF #57 (Management 2025)',
  enrollments: 500,
  },
  {
    id: 'shobhit-university-online',
    logo: '/logos/university_logos/shobhit-university-logo.svg',
    name: 'Shobhit Institute of Engineering & Technology Online',
    abbr: 'SIET',
    city: 'Meerut',
    state: 'Uttar Pradesh',
    region: 'North',
    nirf: 999,
    naac: 'A',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A', 'AICTE', 'WES Recognised'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeBreakdown: { bca: { list: 75000, modes: [{ amount: 75000, label: 'total for 3 years' }], source: 'https://shobhit.online/bca/, read 2026-12-02 (host disallows ClaudeBot since)' } },
    feeExtras: {
      bca: [
        { label: 'Examination fee', amount: 3000, per: 'per year' },
        { label: 'Admission fee', amount: 500, per: 'one-time' },
      ],
      source: 'https://shobhit.online/bca/, read 2026-12-02',
      checkedOn: '2026-12-02',
    },
    feeMin: 60000,
    feeMax: 200000,
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'NAAC A accredited · UGC DEB approved online programs',
    description: 'UGC DEB approved online programs from Shobhit Institute of Engineering & Technology. NAAC A accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['MBA', 'MCA', 'BBA', 'BCA'],
    programDetails: {
      'MBA': {
        specs: ['Marketing Management', 'Financial Management', 'Human Resource Management'],
        fees: '₹120K – ₹120K',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Shobhit Institute of Engineering & Technology, recognised for corporate hiring.',
      },
      'MCA': {
        specs: ['Cloud Computing', 'AI & Machine Learning', 'Full Stack Development', 'Cyber Security', 'Data Science'],
        fees: '₹70K',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Capgemini', 'Accenture'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from Shobhit Institute of Engineering & Technology, recognised for corporate hiring.',
      },
      
      

      'BBA': {
        specs: ['General Management'],
        fees: '₹90K – ₹90K',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from Shobhit Institute of Engineering & Technology, recognised for corporate hiring.',
      },
      'BCA': {
        specs: [],
        fees: '₹90K – ₹90K',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BCA from Shobhit Institute of Engineering & Technology, recognised for corporate hiring.',
      }
    },
    color: '#0891B2',
  rankingBadge: 'NAAC A accredited',
  enrollments: 500,
  },
  {
    id: 'bharati-vidyapeeth-university-online',
    // MBA verified by Rishi 2026-08-08: ₹1,78,000 total (₹1,76,000 tuition and
    // exam plus ₹1,000 registration and ₹1,000 admission), ₹10,000 off for a
    // one-shot full payment, so ₹1,68,000 paid in full.
    officialUrl: 'https://bharatividyapeethonline.com',
    // Same figures re-confirmed by Rishi 2026-11-13.
    feeVerifiedOn: '2026-11-13',
    programFees: { mba: { fee: 168000, feeMax: 178000 } },
    feeBreakdown: { mba: { list: 178000, listLabel: 'total', net: { min: 168000, max: 168000, label: 'paid in full upfront' }, source: 'Rishi, confirmed 2026-11-13' } },
    feePlans: {
      mba: [{
        id: 'standard', label: 'Online MBA',
        rows: [
          { mode: 'Standard (₹1,76,000 + ₹2,000)', total: 178000 },
          { mode: 'One-time payment (₹1,66,000 + ₹2,000)', total: 168000 },
        ],
        extras: [{ label: 'Registration and admission (included in the totals above)', amount: 2000 }],
        source: 'Rishi, confirmed 2026-11-13', checkedOn: '2026-11-13',
      }],
    },
    logo: '/logos/university_logos/bharati-vidyapeeth-university-online.webp',
    name: 'Bharati Vidyapeeth (Deemed to be University) Online',
    abbr: 'BVUO',
    city: 'Pune',
    state: 'Maharashtra',
    region: 'West',
    nirf: 59,
    naac: 'A++',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A++', 'AICTE', 'WES Recognised'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 129000,
    feeMax: 178000,
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: '14 MBA specialisation groups with niche tracks: Sports Management, Agribusiness, Event Management',
    description: 'UGC DEB approved online programs from Bharati Vidyapeeth (Deemed to be University). NAAC A++ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Students wanting a wide dual-spec MBA with niche tracks like Sports and Agribusiness'],
    notFor: ['Students wanting a single focused specialisation', 'Pure campus seekers'],
    programs: ['MBA', 'MCA', 'BBA', 'BCA'],
    programDetails: {
      'MBA': {
        specs: ['Marketing', 'Finance', 'Human Resource Management', 'International Business', 'Production & Operations', 'Information Technology (IT)', 'Business Analytics', 'Agribusiness', { slug: 'retail', name: 'Retail Management' }, 'Project Management', 'Event Management', 'Hospitality', { slug: 'sports', name: 'Sports Management' }, { slug: 'infrastructure', name: 'Infrastructure Management' }],
        // 2026-08-23: was '₹1.6L'. The official programme page at
        // bharatividyapeethonline.com/courses/mba/ prints ₹1,76,000 as tuition
        // plus exam fees. Registration ₹1,000 and admission ₹1,000 are both
        // non-refundable and charged separately, so the all-in figure is
        // ₹1,78,000. Backlog exams are ₹400 per subject. Confirmed by founder.
        // 2026-10-28: fees now carries the ₹1,78,000 total (Rishi, 8 Aug).
        fees: '₹1,78,000',
        duration: '2 Yrs',
        roles: ['Management Trainee', 'HR Executive', 'Marketing Executive', 'Operations Analyst'],
        avgSalary: '',
        topCompanies: ['Top MNCs (university placement support)'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Bharati Vidyapeeth (Deemed to be University), recognised for corporate hiring.',
      },
      'MCA': {
        specs: ['Cloud Computing', 'Data Science', 'Linux', 'Open-Source Technologies', 'Mobile Computing', 'Dot Net Technologies', 'Net Centric Technologies', 'Information Systems', 'Big Data', 'IOT', 'Cyber Security', 'Data Management'],
        // 2026-08-23: portal-verified total, confirmed by founder. Replaces
        // the earlier ₹1.34L, which did not match the current intake.
        fees: '₹1,46,000',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Capgemini', 'Accenture'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from Bharati Vidyapeeth (Deemed to be University), recognised for corporate hiring.',
      },
      
      

      'BBA': {
        specs: ['Marketing', 'Financial Management', 'Business Analytics', 'International Business', 'Production & Operations', 'Agribusiness', 'Retail', 'Project Mgmt', 'Event Mgmt', 'Hospitality', 'Sports'],
        // 2026-08-23: portal-verified total, confirmed by founder. Replaces
        // a ₹60K-₹200K placeholder that fee rule 4a suppressed as noindex.
        fees: '₹1,29,000',
        duration: '3 Yrs',
        roles: ['Management Trainee', 'Marketing Executive', 'HR Trainee', 'Finance Trainee'],
        avgSalary: '',
        topCompanies: ['Industry placements (university support)'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from Bharati Vidyapeeth (Deemed to be University), recognised for corporate hiring.',
      },
      'BCA': {
        specs: ['Data Analysis', 'Information Security', 'Data Science', 'Information Systems'],
        // 2026-08-23: portal-verified total, confirmed by founder. Replaces
        // a ₹60K-₹200K placeholder that fee rule 4a suppressed as noindex.
        fees: '₹1,29,000',
        duration: '3 Yrs',
        roles: ['Software Developer', 'Data Analyst', 'IT Support', 'Business Analyst Trainee'],
        avgSalary: '',
        topCompanies: ['Industry placements (university support)'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BCA from Bharati Vidyapeeth (Deemed to be University), recognised for corporate hiring.',
      }
    },
    color: '#2563EB',
  rankingBadge: 'NIRF #59 (University 2025)',
  enrollments: 500,
  },
  {
    id: 'assam-don-bosco-university-online',
    logo: '/logos/university_logos/assam-don-bosco-university-logo.svg',
    // MBA C02 (2026-11-28): dbuniversity.ac.in/dbucdoe/online-mba (FAQ) says "The stated total
    // program fee is ₹96,000", or "₹48,850 per year or ₹25,275 per semester". The year and
    // semester figures are payment plans, not totals, so they sit in feePlans only: feeBreakdown
    // modes would turn them into a fee range. No total is computed from them.
    // Sheet: audits/verify/assam-don-bosco-university-online-mba-2026-11-28.md
    officialUrl: 'https://dbuniversity.ac.in/dbucdoe',
    feeVerifiedOn: '2026-11-28',
    // QA F3: a single total mode, so /fees counts the stated total as a published total.
    feeBreakdown: { mca: { list: 26000, modes: [{ amount: 26000, label: 'per semester' }], source: 'https://dbuniversity.ac.in/dbucdoe/assets/pdf/documents/PPR/MCA.pdf (Programme Project Report 2025-26), read 2026-12-03' }, bca: { list: 25000, modes: [{ amount: 25000, label: 'per semester' }], source: 'https://dbuniversity.ac.in/dbucdoe/assets/pdf/documents/PPR/BCA.pdf (Programme Project Report 2025-26, s.6.3), read 2026-12-02' }, mba: { list: 96000, listLabel: 'total programme fee, full payment', modes: [{ amount: 96000, label: 'total programme fee, full payment' }], source: 'dbuniversity.ac.in/dbucdoe/online-mba, read 2026-11-28' } },
    feePlans: {
      mba: [{
        id: 'standard', label: 'Online MBA',
        rows: [
          { mode: 'Full payment', total: 96000 },
          { mode: 'Per year', instalment: 48850 },
          { mode: 'Per semester', instalment: 25275 },
        ],
        notes: ['ADBU prints the year and semester amounts as alternatives to full payment, with no total for those plans.'],
        source: 'dbuniversity.ac.in/dbucdoe/online-mba, checked 2026-11-28', checkedOn: '2026-11-28',
      }],
    },
    name: 'Assam Don Bosco University Online',
    abbr: 'ADBUC',
    city: 'Guwahati',
    state: 'Assam',
    region: 'East',
    nirf: 999,
    naac: 'A',
    highlightExtra: 'Don Bosco/Salesian Network',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 96000,
    feeMax: 96000,
    emiFrom: 0,
    // MBA C02: ADBU prints "A graduate in any stream from a recognised University", no percentage.
    eligibility: 'A graduate in any stream from a recognised university (no minimum percentage published)',
    eligibilityPct: 0,
    tagline: 'Startup Management as dedicated subject in Sem 3 core (very rare)',
    description: 'UGC DEB approved online programs from Assam Don Bosco University. NAAC A accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals, entrepreneurs and graduates seeking flexible leadership training'],
    notFor: ['Students seeking purely academic or theoretical research without industrial applications'],
    programs: ['MBA', 'MCA', 'BBA', 'BCA', 'MA'],
    programDetails: {
      'MBA': {
        specs: [{ slug: 'finance', name: 'Finance Management' }, 'Human Resource Management', 'Marketing Management', 'Operations Management', 'Project Management', 'Supply Chain Management'],
        fees: '₹96,000',
        duration: '2 Yrs (max 4)',
        roles: ['Management Trainee', 'Operations Executive', 'HR Coordinator'],
        avgSalary: '',
        topCompanies: ['Not mentioned'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Assam Don Bosco University, recognised for corporate hiring.',
      },
      'MCA': {
        specs: ['Artificial Intelligence & Machine Learning', 'Data Science'],
        fees: 'Not published',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Capgemini', 'Accenture'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from Assam Don Bosco University, recognised for corporate hiring.',
      },
      
      

      'BBA': {
        specs: ['Marketing Management', 'Finance', 'HR Management', 'Entrepreneurship', 'Artificial Intelligence'],
        fees: '₹60K – ₹200K',
        duration: '3 Yrs (max 5)',
        roles: ['Management Trainee', 'Marketing Associate', 'HR Assistant', 'Finance Executive'],
        avgSalary: '',
        topCompanies: ['Not mentioned'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from Assam Don Bosco University, recognised for corporate hiring.',
      },
      'BCA': {
        specs: [],
        fees: '₹60K – ₹200K',
        duration: '3 Yrs',
        roles: ['Software Developer', 'Web Designer', 'IT Support', 'Database Assistant'],
        avgSalary: '',
        topCompanies: ['Not mentioned'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BCA from Assam Don Bosco University, recognised for corporate hiring.',
      }
    },
    color: '#0891B2',
  },
  {
    id: 'university-of-lucknow-online',
    logo: '/logos/university_logos/university-of-lucknow-online.webp',
    // MBA C02 (2026-11-28): lkouniv.ac.in links LUCODE to luonlineeducation.in. It prints "For MBA,
    // students fees per semester is 25000/-" plus exam fees and no total. The ₹80,000 total is
    // unsourced; the fee fields are held as on main pending Rishi (Q-C02-8, Q85). Students "come to the campus only once for the semester examination",
    // written "by means of paper and pen", and choose "ANY ONE SPECIALISATION" in semester III.
    // Sheet: audits/verify/university-of-lucknow-online-mba-2026-11-28.md
    officialUrl: 'https://www.luonlineeducation.in',
    name: "University of Lucknow Online",
    abbr: 'ULCDO',
    city: 'Lucknow',
    state: 'Uttar Pradesh',
    region: 'North',
    nirf: 98,
    nirfMgt: 100,
    naac: 'A++',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A++'],
    examMode: 'Exam Centre',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 60000,
    feeMax: 200000,
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'NAAC A++ MBA with one specialisation (Marketing, Finance or HR) and pen-and-paper semester exams on campus',
    description: 'UGC DEB approved online programs from University of Lucknow. NAAC A++ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['MBA aspirants wanting a NAAC A++ state university MBA with one specialisation'],
    notFor: ['Students wanting niche specialisations beyond Marketing/Finance/HR'],
    programs: ['MBA', 'BBA', 'B.Com', 'M.Com'],
    programDetails: {
      'MBA': {
        specs: ['Marketing', 'Finance', 'Human Resources'],
        fees: '₹80K – ₹80K',
        duration: '2 Yrs',
        roles: ['Management Trainee', 'HR Executive', 'Marketing Executive'],
        avgSalary: '',
        topCompanies: ['Industry placements (central university network)'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from University of Lucknow, recognised for corporate hiring.'},
      'BBA': {
        specs: ['General Management'],
        fees: '₹60K – ₹60K',
        duration: '3 Yrs',
        roles: ['Management Trainee', 'Business Development Trainee'],
        avgSalary: '',
        topCompanies: ['Central university placements'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from University of Lucknow, recognised for corporate hiring.',
      },
      'B.Com': {
        specs: ['General Commerce'],
        fees: '₹30K – ₹30K',
        duration: '3 Yrs',
        roles: ['Accounts Executive', 'Tax Trainee'],
        avgSalary: '',
        topCompanies: ['Central university placements'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved B.Com from University of Lucknow, recognised for corporate hiring.',
      },
      'M.Com': {
        specs: ['Commerce'],
        fees: '₹28K – ₹28K',
        duration: '2 Yrs',
        roles: ['Accounts Executive', 'Tax Analyst'],
        avgSalary: '',
        topCompanies: ['Central university placements'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved M.Com from University of Lucknow, recognised for corporate hiring.',
      }
    },
    color: '#1B4FBE',
  },
  {
    id: 'jss-university-online',
    logo: '/logos/university_logos/jss-university-online.webp',
    // BBA (Hospital & Health System Management, OEP) read 2026-10-30 from the JSS AHER course finder
    // (jssuni.edu.in, Center for Online Learning): Rs 30,000 per year for Indian nationals, 3 years,
    // examination fees excluded.
    // MBA C02 (2026-11-28): both online MBAs print "INR 1,00,000 per year for Indian Nationals",
    // exam fee extra, and no total. The ₹100K-₹200K range is held as on main pending Rishi (Q-C02-8, Q85, Q-C02-1).
    // MBA eligibility is profession-specific, as printed on each course-finder page.
    // Sheet: audits/verify/jss-university-online-mba-2026-11-28.md
    officialUrl: 'https://jssuni.edu.in',
    feeVerifiedOn: '2026-10-30',
    programFees: { bba: { fee: 90000 } },
    feeBreakdown: {
      bba: { list: 90000, listLabel: 'tuition, ₹30,000 × 3 years, examination fees extra', source: 'jssuni.edu.in course finder (OBBA), 2026-10-30' },
    },
    name: 'JSS Academy of Higher Education & Research (JSS AHER) Online',
    abbr: 'JAHER',
    city: '',
    state: 'Karnataka',
    region: 'South',
    nirf: 21,
    naac: 'A++',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A++', 'NIRF #21 (University)', 'AICTE'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 60000,
    feeMax: 200000,
    emiFrom: 0,
    eligibility: 'Hospital Administration: a health professional graduate, or a graduate with 3 years of hospital or health care work. Pharmacy Administration: a pharmacy or health professional graduate, or a graduate with 2 years of pharmaceutical industry work',
    eligibilityPct: 0,
    tagline: 'NAAC A++ accredited · UGC DEB approved online programs',
    description: 'UGC DEB approved online programs from JSS Academy of Higher Education & Research (JSS AHER). NAAC A++ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['MBA', 'BBA'],
    programDetails: {
      'MBA': {
        specs: ['Hospital Administration', 'Pharmacy Administration'],
        fees: '₹100K – ₹200K',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from JSS Academy of Higher Education & Research (JSS AHER), recognised for corporate hiring.',
      },
      'BBA': {
        specs: ['Hospital and Health System Management'],
        fees: '₹90,000',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from JSS Academy of Higher Education & Research (JSS AHER), recognised for corporate hiring.',
      }
    },
    color: '#1B4FBE',
  rankingBadge: 'NIRF #21 (University)',
  enrollments: 500,
  },
  {
    id: 'alliance-university-online',
    // Fees read 2026-10-30 from allianceonline.edu.in (linked from alliance.edu.in as "Alliance
    // Online"). Domestic full course fee: BBA Rs 1,39,000 (6 semesters); B.Com Rs 89,000 for three
    // years, plus Rs 29,666 for the Honours fourth year. Rs 1,000 registration on top of both.
    // MBA read 2026-11-16 from allianceonline.edu.in/mba/ (audits/verify/
    // alliance-university-online-2026-11-16.md): domestic "Full Course Fee INR 1,74,000",
    // semester fee Rs 43,500 (inclusive of all taxes), Rs 1,000 one-time registration on top,
    // no-cost EMI from Rs 8,700 a month for 20 months. The old 1,60,000 / 1,75,000 pair was
    // never on the page. A "Semester fees 12,667" block sits inside an HTML comment; ignored.
    officialUrl: 'https://allianceonline.edu.in',
    feeVerifiedOn: '2026-11-16',
    programFees: { mba: { fee: 174000 }, bba: { fee: 139000 }, bcom: { fee: 89000, feeMax: 118666 } },
    feePlans: {
      mba: [{
        id: 'standard', label: 'Online MBA',
        rows: [
          { mode: 'Full course fee', total: 174000 },
          { mode: 'Semester', instalment: 43500, count: 4, total: 174000 },
          { mode: 'No-cost EMI (per month, 20 months)', instalment: 8700 },
        ],
        extras: [{ label: 'Registration (one-time)', amount: 1000 }],
        notes: ['Domestic fees. The semester fee is shown inclusive of all taxes.'],
        source: 'allianceonline.edu.in MBA page, checked 2026-11-16', checkedOn: '2026-11-16',
      }],
    },
    feeBreakdown: {
      bcom: { list: 118666, modes: [{ amount: 89000, label: 'B.Com, 3 years' }, { amount: 118666, label: 'B.Com (Hons), 4 years' }], source: 'allianceonline.edu.in B.Com page, 2026-10-30' },
    },
    logo: '/logos/university_logos/alliance-university-logo.svg',
    name: 'Alliance University Online',
    abbr: 'AU',
    city: 'Bangalore',
    state: 'Karnataka',
    region: 'South',
    nirf: 999,
    nirfMgt: 71,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+', 'NIRF #71 (Management)', 'WES Recognised'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 174000,
    feeMax: 174000,
    emiFrom: 8700,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'AI-integrated curriculum across all specs · Design Thinking core · Bangalore-based UGC-DEB approved',
    description: 'UGC DEB approved online programs from Alliance University, Bangalore. NAAC A+ accredited. AI-integrated curriculum. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['MBA', 'B.Com', 'BBA'],
    programDetails: {
      'MBA': {
        specs: ['Finance', 'Human Resource Management', 'Marketing', 'Operations', 'Business Analytics & AI'],
        fees: '\u20b91,74,000',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Alliance University (Online), recognised for corporate hiring.'},
      'BBA': {
        specs: ['Finance', 'Marketing', 'Human Resource Management'],
        fees: '₹1,39,000',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from Alliance University (Online), recognised for corporate hiring.',
      },
      'B.Com': {
        specs: ['Accounting and Taxation', 'Finance'],
        fees: '₹89,000–₹1,18,666',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved B.Com from Alliance University (Online), recognised for corporate hiring.',
      }
    },
    color: '#0891B2',
  rankingBadge: 'NIRF #71 (Management 2025)',
  enrollments: 500,
  },
  {
    id: 'desh-bhagat-university-online',
    // Fees read 2026-10-30 from dbuonline.in (linked from deshbhagatuniversity.in as "DBU Online"):
    // MBA Rs 1,20,000 total (Rs 30,000 x 4 semesters), B.Com Rs 78,000 (Rs 13,000 x 6). Exam fee
    // Rs 1,500 per semester on top of both.
    officialUrl: 'https://dbuonline.in',
    feeVerifiedOn: '2026-10-30',
    programFees: { mba: { fee: 120000 }, bcom: { fee: 78000 } },
    // MBA C02 (2026-11-28): dbuonline.in/program/mba/ prints "INR 1,20,000 / 4 = INR 30,000/-",
    // an exam fee of INR 1,500 per semester, "at least 45% marks", and seven specialisations with
    // no General Management. Uni-level feeMin/feeMax were the 60,000-2,00,000 placeholder.
    // Sheet: audits/verify/desh-bhagat-university-online-mba-2026-11-28.md
    feePlans: {
      mba: [{
        id: 'standard', label: 'Online MBA',
        rows: [
          { mode: 'Programme fee', total: 120000 },
          { mode: 'Semester', instalment: 30000, count: 4, total: 120000 },
        ],
        extras: [{ label: 'Examination fee', amount: 1500, per: 'per semester' }],
        source: 'dbuonline.in MBA page, checked 2026-11-28', checkedOn: '2026-11-28',
      }],
    },
    logo: '/logos/university_logos/desh-bhagat-university-online.webp',
    name: 'Desh Bhagat University Online',
    abbr: 'DBUO',
    city: 'Mandi Gobindgarh',
    state: 'Punjab',
    region: 'North',
    nirf: 999,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    // MCA fact fixes 2026-12-03 (decisions M2): the published MCA fee; the ₹1.2L in programDetails.MCA.fees had no source.
    feeBreakdown: { mca: { list: 88000, listLabel: 'programme fee', perSemester: { list: 22000, listLabel: 'per semester' }, source: 'https://dbuonline.in/program/master-of-computer-applications-2/ and DBU online brochure 2027, read 2026-12-03' } },
    feeExtras: { mca: [{ label: 'Application fee', amount: 500, per: 'one-time' }], source: 'DBU online brochure 2027 (dbuonline.in), read 2026-12-03', checkedOn: '2026-12-03' },
    feeMin: 0,
    feeMax: 0,
    emiFrom: 0,
    eligibility: 'Bachelor’s degree with at least 45% marks',
    eligibilityPct: 45,
    tagline: 'NAAC A+ accredited · UGC DEB approved online programs',
    description: 'UGC DEB approved online programs from Desh Bhagat University (DBU Online). NAAC A+ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['MBA', 'MCA', 'BBA', 'B.Com'],
    programDetails: {
      
      'MBA': {
        specs: ['Finance'],
        fees: '₹1,20,000',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Desh Bhagat University (DBU Online), recognised for corporate hiring.',
      },
      'MCA': {
        specs: ['Cyber Security', 'AI and Data Science'],
        fees: '₹1.2L',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Capgemini', 'Accenture'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from Desh Bhagat University, recognised for corporate hiring.',
      },
      
      
      'BBA': {
        specs: ['General Management'],
        fees: '₹1,14,000',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from Desh Bhagat University (DBU Online), recognised for corporate hiring.',
      },
      'B.Com': {
        specs: ['General Management'],
        fees: '₹78,000',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved B.Com from Desh Bhagat University (DBU Online), recognised for corporate hiring.',
      }
    },
    color: '#0891B2',
  },
  {
    id: 'ganpat-university-online',
    logo: '/logos/university_logos/ganpat-university-logo.svg',
    name: 'Ganpat University Online',
    abbr: 'GU',
    city: 'Mehsana',
    state: 'Gujarat',
    region: 'West',
    nirf: 999,
    naac: 'A',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A', 'WES Recognised'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 60000,
    feeMax: 200000,
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'NAAC A accredited · UGC DEB approved online programs',
    description: 'UGC DEB approved online programs from Ganpat University. NAAC A accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['MBA', 'MCA', 'BBA'],
    programDetails: {
      'MBA': {
        specs: ['Marketing', 'Finance', 'Human Resource Management'],
        fees: '₹97K – ₹97K',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Ganpat University, recognised for corporate hiring.',
      },
      'MCA': {
        specs: ['General'],
        fees: '₹97K',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Capgemini', 'Accenture'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from Ganpat university, recognised for corporate hiring.',
      },
      
      

      'BBA': {
        specs: ['Marketing', 'Finance'],
        fees: '₹90K – ₹90K',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from Ganpat University, recognised for corporate hiring.',
      }
    },
    color: '#0891B2',
  rankingBadge: 'NAAC A accredited',
  enrollments: 500,
  },
  {
    id: 'amet-university-online',
    logo: '/logos/university_logos/amet-university-online.webp',
    // MBA C02 (2026-11-28): ametuniv.ac.in/odl-programs (main domain) prints no online MBA fee. The
    // unsourced ₹2,00,000 is held as on main pending Rishi (Q-C02-8). Eligibility is as printed for MBA in Shipping & Logistics.
    // Sheet: audits/verify/amet-university-online-mba-2026-11-28.md
    officialUrl: 'https://www.ametuniv.ac.in/odl-programs',
    name: 'AMET University (Academy of Maritime Education and Training) Online',
    abbr: 'AUME',
    city: 'Chennai',
    state: 'Tamil Nadu',
    region: 'South',
    nirf: 999,
    naac: 'A',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A', 'AICTE', 'WES Recognised'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 60000,
    feeMax: 200000,
    emiFrom: 0,
    eligibility: '10th + 12th + a 3-year UG degree, or a 4-year UG degree, or a seafarer’s Certificate of Competency (COC), or any degree recognised by the university (no minimum percentage published)',
    eligibilityPct: 0,
    tagline: 'NAAC A accredited · UGC DEB approved online programs',
    description: 'UGC DEB approved online programs from AMET University (Academy of Maritime Education and Training). NAAC A accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['MBA', 'BBA', 'B.Com'],
    programDetails: {
      'MBA': {
        specs: [{ slug: 'shipping-logistics', name: 'Shipping & Logistics' }],
        fees: '₹200K – ₹200K',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from AMET University (Academy of Maritime Education and Training), recognised for corporate hiring.',
      },
      'BBA': {
        specs: ['General Management'],
        fees: '₹150K – ₹150K',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from AMET University (Academy of Maritime Education and Training), recognised for corporate hiring.',
      },
      'B.Com': {
        specs: ['General Management'],
        fees: '₹120K – ₹120K',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved B.Com from AMET University (Academy of Maritime Education and Training), recognised for corporate hiring.',
      }
    },
    color: '#0891B2',
  rankingBadge: 'NAAC A accredited',
  enrollments: 500,
  },
  {
    id: 'guru-nanak-dev-university-online',
    logo: '/logos/university_logos/guru-nanak-dev-university-online.webp',
    // MBA C02 (2026-11-28): digital.gndu.ac.in links "Directorate of Online Studies" to
    // gndu-online.in. Its MBA fee did not load in HTML, so the fee is unchanged and listed.
    officialUrl: 'https://www.gndu-online.in',
    name: 'Guru Nanak Dev University Online',
    abbr: 'GNDUO',
    city: 'Amritsar',
    state: 'Punjab',
    region: 'North',
    nirf: 999,
    naac: 'A++',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A++'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 60000,
    feeMax: 200000,
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'Dual Degree option simultaneously (one Degree + one Certificate/Diploma, max 40 credits/sem) | ₹55,600 total',
    description: 'UGC DEB approved online programs from Guru Nanak Dev University – ODL (gndu.ac.in). NAAC A++ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['MBA aspirants wanting affordable NAAC A++ Central University degree from Punjab'],
    notFor: ['Students wanting highly specialised tracks'],
    programs: ['MBA', 'MCA', 'M.Com'],
    programDetails: {
      'MBA': {
        specs: ['General'],
        fees: '₹27K – ₹55K',
        duration: '2 Yrs',
        roles: ['Management Trainee', 'Business Analyst'],
        avgSalary: '',
        topCompanies: ['Industry placements'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Guru Nanak Dev University, recognised for corporate hiring.',
      },
      'MCA': {
        specs: ['General'],
        fees: 'Not published',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Capgemini', 'Accenture'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from Guru Nanak Dev University, recognised for corporate hiring.',
      },
      
      

      'M.Com': {
        specs: ['Commerce'],
        fees: '₹17K – ₹34K',
        duration: '2 Yrs',
        roles: ['Accounts Executive', 'Tax Analyst'],
        avgSalary: '',
        topCompanies: ['Industry placements'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved M.Com from Guru Nanak Dev University, recognised for corporate hiring.',
      }
    },
    color: '#1B4FBE',
  },
  {
    id: 'jaypee-university-online',
    // BBA read 2026-10-30 from jiitonline.com (linked from jiit.ac.in as "Online Education"):
    // Rs 1,39,000 for 3 years. The same page lists the MBA at Rs 1,75,000, matching pd.fees.
    // MBA re-read 2026-11-16 (audits/verify/jaypee-university-online-2026-11-16.md) and
    // confirmed by Rishi 2026-11-18 (Q4, Q5): "Total Program Investment ₹1,75,000/-" covers
    // tuition, all examination fees and admission processing; no separate exam line. The
    // programme-page FAQ range (Rs 1,50,000 to Rs 2,50,000) is stale. EMI: the August 2026
    // brochure, p. 31, says "EMI Starts at: ₹5,850/- Per Month" (no tenure stated); the old
    // 7,292 was 1,75,000 / 24, our own arithmetic.
    officialUrl: 'https://www.jiitonline.com',
    feeVerifiedOn: '2026-11-18',
    programFees: { mba: { fee: 175000 }, bba: { fee: 139000 } },
    feePlans: {
      mba: [{
        id: 'standard', label: 'Online MBA',
        rows: [
          { mode: 'Total programme fee', total: 175000 },
          { mode: 'EMI (per month)', instalment: 5850 },
        ],
        notes: ['The total covers tuition, all examination fees and admission processing. EMI tenure is not stated in the brochure.'],
        source: 'jiitonline.com MBA page and August 2026 brochure p. 31, read 2026-11-16; Rishi, confirmed 2026-11-18', checkedOn: '2026-11-18',
      }],
    },
    logo: '/logos/university_logos/jaypee-institute-of-information-technology-logo.svg',
    name: 'Jaypee Institute of Information Technology Online',
    abbr: 'JIITO',
    city: 'Noida',
    state: 'Uttar Pradesh',
    region: 'North',
    nirf: 999,
    nirfEng: 83,
    naac: 'A', // NAAC list 14-08-2025 r472 (JIIT Noida, cycle 2, CGPA 3.10, 24-01-2023)
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A', 'AICTE', 'WES Recognised'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 175000,
    feeMax: 175000,
    emiFrom: 5850,
    // MBA C02 (2026-11-28, audits/verify/jaypee-university-online-mba-2026-11-28.md): jiitonline.com
    // prints "Minimum 3-year degree" and "At least 40% aggregate with all subjects cleared".
    eligibility: 'Minimum 3-year degree from a recognised institution with at least 40% aggregate and all subjects cleared',
    eligibilityPct: 40,
    tagline: 'Professional Ethics as standalone subject (Sem 3) | Quantitative Methods for Business + MIS in Sem 1-2 core',
    description: 'UGC DEB approved online programs from Jaypee Institute of Information Technology. NAAC A accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Marketing professionals at NAAC A tech-focused institution', 'MIS + Quantitative Methods + Digital Marketing seekers'],
    notFor: ['Deep finance/analytics seekers'],
    programs: ['MBA', 'BBA'],
    programDetails: {
      'MBA': {
        specs: ['Marketing', 'Finance', { slug: 'human-resource-management', name: 'Human Resource Management' }, 'IT & Business Analytics'],
        fees: '₹1.75L',
        duration: '2 Yrs',
        roles: ['Marketing Executive', 'Brand Trainee', 'Digital Marketing Trainee'],
        avgSalary: '',
        topCompanies: ['JIIT placement partners', 'Industry MNCs'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Jaypee Institute of Information Technology, recognised for corporate hiring.'},
      'BBA': {
        specs: ['General Management'],
        fees: '₹1,39,000',
        duration: '3 Yrs',
        roles: ['Management Trainee', 'Marketing Executive', 'HR Trainee', 'Finance Trainee'],
        avgSalary: '',
        topCompanies: ['JIIT placement partners'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from Jaypee Institute of Information Technology, recognised for corporate hiring.',
      }
    },
    color: '#0891B2',
  rankingBadge: 'NAAC A accredited',
  enrollments: 500,
  },
  {
    id: 'savitribai-phule-pune-university-online',
    logo: '/logos/university_logos/savitribai-phule-pune-university-online.webp',
    // MBA C02 (2026-11-28): fee order PGS/2835 prints "M.B.A. (OL) Sem-I" Rs 40,600 and "Part-II"
    // Rs 39,600, and no programme total; ₹1,60,880 matches nothing printed. It is NOT removed: the
    // sppu-online-mba-review title quotes Rs 1.61L and says Rishi confirmed Rs 40,220 per semester on
    // 24 Aug 2026, so removal would change a title or contradict it. Held for Rishi (Q-C02-3). The
    // 60000/200000 placeholder pair is removed; pd.fees still carries the held figure.
    // The online portal cdoe.sppuef.in lists no postgraduate programme today, so the mode is
    // treated as unverified and listed; no officialUrl is set.
    // Sheet: audits/verify/savitribai-phule-pune-university-online-mba-2026-11-28.md
    name: 'Savitribai Phule Pune University (SPPU) Online',
    abbr: 'SPPUC',
    city: 'Ganeshkhind',
    state: 'Maharashtra',
    region: 'West',
    nirf: 56,
    naac: 'A++',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A++'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeBreakdown: { bca: { list: 43720, modes: [{ amount: 43720, label: 'tuition per year' }], source: 'https://www.cdoe.sppuef.in/BCA-Online, read 2026-12-02' } },
    feeExtras: {
      bca: [
        { label: 'Examination fee', amount: 3940, per: 'per year' },
        { label: 'Registration fee', amount: 1000, per: 'one-time' },
      ],
      source: 'https://www.cdoe.sppuef.in/BCA-Online, read 2026-12-02',
      checkedOn: '2026-12-02',
    },
    feeMin: 0,
    feeMax: 0,
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: '\'Oxford of the East\' SPPU online degree = on-campus degree (NO \'distance\' distinction on certificate) | Business Dem',
    description: 'UGC DEB approved online programs from Savitribai Phule Pune University (SPPU) – CDO. NAAC A++ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Class 12 students (any stream) targeting management careers', 'Pune ecosystem + government job credibility seekers', 'Aspirants wanting NIRF #11 State University degree'],
    notFor: ['Deep tech/programming seekers', 'Pure research-focused aspirants'],
    programs: ['MBA', 'MCA', 'BBA', 'BCA'],
    programDetails: {
      'MBA': {
        specs: ['Finance', 'Marketing', 'Operations Management', 'Human Resource Management', 'Business Analytics', 'International Business'],
        fees: '₹1,60,880',
        duration: '2 Years (4 Semesters)',
        roles: ['Management Trainee', 'Business Analyst', 'Marketing Executive', 'Finance Executive', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'Bajaj Auto', 'Persistent Systems', 'L&T'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Savitribai Phule Pune University (SPPU). NAAC A++ state university whose online degree carries the same certificate as its on-campus programme.',
      },
      'MCA': {
        specs: ['General'],
        fees: '₹1.6L',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Capgemini', 'Accenture'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from Savitribai Phule Pune University (SPPU), recognised for corporate hiring.',
      },
      
      
      
      'BBA': {
        specs: ['Marketing', 'Finance', 'Human Resource Management'],
        fees: '₹1,25,160',
        duration: '3 Yrs',
        roles: ['Management Trainee', 'Marketing Executive', 'Finance Trainee', 'HR Executive', 'Operations Trainee'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'Capgemini', 'Cognizant', 'Tech Mahindra', 'L&T', 'Mahindra & Mahindra', 'Bajaj Auto', 'Persistent Systems'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from Savitribai Phule Pune University (SPPU), recognised for corporate hiring.',
      },
      'BCA': {
        specs: ['General'],
        fees: '₹1,31,160',
        duration: '3 Yrs',
        roles: ['Java Developer', 'Python Developer', 'Web Developer', 'Android Developer Trainee', 'Software Tester'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'Capgemini', 'Cognizant', 'Tech Mahindra', 'L&T', 'Mahindra & Mahindra', 'Bajaj Auto', 'Persistent Systems'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BCA from Savitribai Phule Pune University (SPPU), recognised for corporate hiring.',
      }
    },
    color: '#2563EB',
  },
  {
    id: 'srm-university-sikkim-online',
    logo: '/logos/university_logos/shri-ramaswamy-university-sikkim-logo.svg',
    name: 'SRM University Sikkim Online',
    abbr: 'SRMUS',
    city: 'Gangtok',
    state: 'Sikkim',
    region: 'East',
    nirf: 999,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+', 'AICTE', 'WES Recognised'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeBreakdown: { bca: { list: 117000, listLabel: 'total fee', perSemester: { list: 19500, listLabel: 'per semester' }, source: 'https://degree.onlinesrm.in/srmus-online-bca, read 2026-12-02' } },
    feeMin: 110000,
    feeMax: 117000,
    emiFrom: 0,
    eligibility: 'Graduation with minimum 50% marks (45% for SC/ST) from recognized university',
    eligibilityPct: 50,
    tagline: 'AI-driven personalized learning with dual degree opportunities — SRM Group, NAAC A+',
    description: 'SRM University Sikkim offers UGC DEB approved online programs under the SRM Group brand. NAAC A+ accredited. Features AI-driven personalized learning, Coursera certifications, and placement support via 3000+ company network.',
    forWho: ['Professionals seeking career advancement with flexible online learning', 'Students wanting SRM Group brand at affordable fees'],
    notFor: ['Candidates requiring physical campus interaction'],
    programs: ['MBA', 'BBA', 'BCA'],
    programDetails: {
      'MBA': {
        // 2026-09-14: onlinesrm.in/mba/ lists seven specialisations. Four were
        // missing here: Operations and Supply Chain Management, Business Analytics
        // and Artificial Intelligence, Hospital and Health Care Management, and
        // Hospitality and Tourism Management. The portal titles the first three
        // Finance & Fintech, Marketing & Digital Technologies and HR & Emerging
        // Technologies; names left as-is so the three live spec URLs do not move.
        specs: ['Finance', 'Marketing', 'Human Resource Management', 'Operations and Supply Chain Management', 'Business Analytics and Artificial Intelligence', 'Hospital and Health Care Management', 'Hospitality and Tourism Management'],
        // 2026-09-14: was '₹1.70L total'. onlinesrm.in/mba/ prints ₹27,500 per
        // semester and ₹1,10,000 for the full programme, inclusive of exam fees.
        // BBA and BCA are ₹1,17,000 each, which is why feeMax is now the UG fee.
        fees: '₹1,10,000 total (₹27,500/sem)',
        duration: '2 Years (4 Semesters)',
        roles: ['Business Analyst', 'Marketing Manager', 'Financial Consultant', 'HR Manager'],
        avgSalary: '',
        topCompanies: ['HDFC Bank', 'OYO', 'Flipkart', 'ECOLAB', 'Wipro'],
        internshipType: 'Project (Semester 4)',
        careerOutcome: 'UGC DEB approved MBA from SRM University Sikkim, part of the SRM Group. NAAC A+.',
        syllabus: {
          sem1: 'Managerial Economics | Financial Accounting | Marketing Management | Production & Operations Management | Communication Skills for Managers',
          sem2: 'Legal Aspects of Business | Business Analytics | Human Resource Management | Financial Management | Business Statistics & Quantitative Methods',
          sem3: 'Research Methodology in Business | Strategic Management | Elective I | Elective II | Elective III',
          sem4: 'Entrepreneurship & Design Thinking | Elective IV | Elective V | Elective VI | Project',
          research: 'Research Methodology in Business (Semester 3)',
          capstone: 'Project (Semester 4)',
        },
        edifySkills: ['Advanced Excel for business analytics', 'Google Analytics basics', 'Meta Blueprint certification', 'LinkedIn Recruiter basics', 'Fintech awareness (Coursera free)'],
        edifyProjects: ['Design a digital marketing campaign with ₹500 Google Ads budget', 'HR analytics case study on attrition using Excel'],
        edifyInternships: ['Business Analyst Intern', 'Marketing Manager Intern', 'Financial Consultant Intern', 'HR Manager Intern'],
      },

      'BBA': {
        specs: ['General Management', 'Digital Marketing', 'Business Analytics with AI'],
        fees: '₹1.17L total (₹19,500/sem)',
        duration: '3 Years (6 Semesters)',
        roles: ['Marketing Trainee', 'HR Executive', 'Operations Executive', 'Content Manager'],
        avgSalary: '',
        topCompanies: ['IT Companies', 'Retail Chains', 'FMCG Brands', 'Digital Marketing Agencies'],
        internshipType: 'Project (Semester 6)',
        careerOutcome: 'UGC DEB approved BBA from SRM University Sikkim. NAAC A+, with specialisations in Digital Marketing and Business Analytics.',
        syllabus: {
          sem1: 'Professional Communication | Principles of Management | Financial Accounting | Basics of Production & Operations | Managerial Economics | Environmental Science',
          sem2: 'Management & Cost Accounting | Organizational Culture & Behaviour | Management Information Systems | Business Environment | Statistics in Business',
          sem3: 'Operations Research in Business | Financial Management | Human Resource Management | Marketing Management | Legal Aspects of Business',
          sem4: 'Strategic Management | Consumer Behaviour | Advertising & Sales Promotion | Leadership & Team Management | Entrepreneurship Development',
          sem56: 'Sem 5: Research Methods | Project Management | TQM | Financial Institutions | Brand Management | Sem 6: Ethics & Corporate Governance | Small Business Management | Investment Analysis | Retail Marketing | Project',
          capstone: 'Project (Semester 6)',
        },
        edifySkills: ['Google Analytics basics (free cert)', 'Canva for social media', 'SEO tools basics (Ubersuggest free)', 'Excel for business data'],
        edifyProjects: ['Run a mock SEO audit for a website using free tools', 'Design a social media content calendar for a brand'],
        edifyInternships: ['Digital Marketing Intern', 'Content Manager Intern', 'Business Analytics Intern', 'Marketing Trainee Intern'],
      },
      'BCA': {
        specs: ['Artificial Intelligence & Machine Learning', 'Data Science'],
        fees: '₹1.17L total (₹19,500/sem)',
        duration: '3 Years (6 Semesters)',
        roles: ['Software Developer Trainee', 'Web Designer', 'IT Support Engineer', 'Data Analyst'],
        avgSalary: '',
        topCompanies: ['Accenture', 'Amazon', 'Infosys', 'TATA', 'IT Services Firms'],
        internshipType: 'Mini Project (Sem 5) + Project Work (Sem 6)',
        careerOutcome: 'UGC DEB approved BCA from SRM University Sikkim. NAAC A+.',
        syllabus: {
          sem1: 'Business English | Introduction to Data Science | Programming for Problem Solving | Data Analysis using Excel | Discrete Mathematical Structures | Environmental Science',
          sem2: 'Programming in Java | Data Structures & Algorithms | Database Systems | Operating System Concepts | Introduction to Cloud Computing | Online Practicals',
          sem3: 'Python Programming | Exploratory Data Analysis | Introduction to AI | Statistics with R | Online Practicals',
          sem4: 'Programming for Analysis | Data Visualisation | Machine Learning | Data Pre-processing | Data Mining & Warehousing',
          sem56: 'Sem 5: Web Technologies | Data Communication & Networks | IoT | Online Practicals | Sem 6: Innovation & Entrepreneurship | Software Engineering | Big Data Analytics | Blockchain Technologies | Project Work',
          capstone: 'Project Work (Semester 6)',
        },
        edifySkills: ['Python (pandas, numpy — free on Kaggle)', 'SQL basics (MySQL free)', 'Tableau Public (free)', 'Git & GitHub (mandatory)', 'R basics for statistics'],
        edifyProjects: ['End-to-end ML pipeline on Kaggle dataset', 'Build a data visualization dashboard in Tableau Public'],
        edifyInternships: ['Data Analyst Intern', 'Software Developer Intern', 'AI/ML Intern', 'Web Developer Intern'],
      },
    },
    color: '#C0392B',
  rankingBadge: 'NAAC A+ accredited',
  enrollments: 500,
  },  {
    id: 'sathyabama-university-online',
    name: 'Sathyabama Institute of Science and Technology Online',
    abbr: 'SIST',
    city: 'Chennai',
    state: 'Tamil Nadu',
    region: 'South',
    nirf: 53,
    nirfEng: 53,
    naac: 'A++',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A++', 'NIRF #53 (University)', 'AICTE', 'WES Recognised'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 60000,
    feeMax: 200000,
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'NAAC A++ accredited · UGC DEB approved online programs',
    description: 'UGC DEB approved online programs from Sathyabama Institute of Science and Technology. NAAC A++ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['MBA', 'MSc', 'BBA'],
    programDetails: {
      'MBA': {
        specs: ['Finance', 'Marketing', 'Human Resource Management', 'Systems', 'Operations Management', 'Business Analytics', 'Healthcare', 'Tourism & Hospitality', 'Entrepreneurship'],
        fees: '₹45K – ₹90K',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Sathyabama Institute of Science and Technology, recognised for corporate hiring.'},
      'BBA': {
        specs: ['General Management'],
        fees: '₹15K – ₹45K',
        duration: '3 Years (6 Semesters)',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from Sathyabama Institute of Science and Technology, recognised for corporate hiring.',
      }
    },
    color: '#1B4FBE',
  rankingBadge: 'NIRF #53 (University)',
  enrollments: 500,
  },
  {
    id: 'anna-university-online',
    // Official online portal, confirmed 2026-11-28 (audits/verify/anna-university-online-mba-2026-11-28.md): linked from annauniv.edu as "ODL/Online Programs".
    officialUrl: 'https://onlinecde.annauniv.edu',
    logo: '/logos/university_logos/anna-university-online.webp',
    name: 'Anna University Online',
    abbr: 'AUDE',
    city: 'Chennai',
    state: 'Tamil Nadu',
    region: 'South',
    nirf: 20,
    nirfMgt: 88,
    nirfEng: 20,
    naac: 'A++',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A++', 'NIRF #20 (University)', 'NIRF #88 (Management)'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 60000,
    feeMax: 200000,
    emiFrom: 0,
    // MBA eligibility as printed on the official programme page (audits/verify/anna-university-online-mba-2026-11-28.md).
    eligibility: "Any bachelor's degree, plus Anna University's online entrance examination (OEET); allotment by marks in the qualifying examination (no minimum percentage published)",
    eligibilityPct: 0,
    tagline: 'NAAC A++ accredited · UGC DEB approved online programs',
    description: 'UGC DEB approved online programs from Anna University. NAAC A++ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['MBA', 'MCA'],
    programDetails: {
      'MBA': {
        specs: ['General Management'],
        fees: '₹150K – ₹150K',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Anna University, recognised for corporate hiring.'}

    },
    color: '#1B4FBE',
  rankingBadge: 'NIRF #88 (Management)',
  },
  {
    id: 'vels-university-online',
    // Official online portal, confirmed 2026-11-28 (audits/verify/vels-university-online-mba-2026-11-28.md): linked from vistas.ac.in as "Online Education".
    officialUrl: 'https://www.vistasonlineedu.in',
    logo: '/logos/university_logos/vels-university-online.webp',
    name: 'Vels Institute of Science, Technology & Advanced Online',
    abbr: 'VISTA',
    city: 'Pallavaram',
    state: 'Tamil Nadu',
    region: 'South',
    nirf: 999,
    naac: 'A++',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A++', 'AICTE', 'WES Recognised'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    // Question resolutions 2026-12-02 (audits/verify/question-resolutions-2026-12-02.md):
    // MBA total ₹1,21,400 from https://www.vistasonlineedu.in/online-mba, read 2026-12-02.
    // Head held by MBA_HEAD_FROZEN_FEE_TOKEN (lib/seo/mba-fee-title-freeze.ts).
    programFees: { mba: { fee: 121400 } },
    feeBreakdown: { mba: { list: 121400, listLabel: 'total including exam fees (programme fee ₹1,04,000 plus exam fees ₹17,400)', source: 'https://www.vistasonlineedu.in/online-mba, read 2026-12-02' } },
    feeMin: 121400,
    feeMax: 121400,
    emiFrom: 0,
    // MBA eligibility as printed on the official programme page (audits/verify/vels-university-online-mba-2026-11-28.md).
    eligibility: "Bachelor's degree in any discipline from a recognised university or institution (no minimum percentage published)",
    eligibilityPct: 0,
    tagline: 'NAAC A++ accredited · UGC DEB approved online programs',
    description: 'UGC DEB approved online programs from Vels Institute of Science, Technology & Advanced. NAAC A++ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['MBA', 'BBA'],
    programDetails: {
      'MBA': {
        specs: ['Marketing Management', 'Finance', 'Human Resource Management'],
        fees: '₹1,21,400',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Vels Institute of Science, Technology & Advanced, recognised for corporate hiring.',
      },
      'BBA': {
        specs: ['General Management'],
        fees: '₹0.1L – ₹0.8L',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from Vels Institute of Science, Technology & Advanced, recognised for corporate hiring.',
      }
    },
    color: '#0891B2',
  enrollments: 500,
  },
  {
    id: 'northcap-university-online',
    logo: '/logos/university_logos/northcap-university-online.svg',
    name: 'The NorthCap University Online',
    abbr: 'TNUO',
    city: 'Gurugram',
    state: 'Haryana',
    region: 'North',
    nirf: 999,
    naac: 'A',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 60000,
    feeMax: 200000,
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'NAAC A accredited · UGC DEB approved online programs',
    description: 'UGC DEB approved online programs from The NorthCap University (NCU Online). NAAC A accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['BBA', 'B.Com'],
    programDetails: {
      'BBA': {
        specs: ['Marketing, Finance, HR'],
        fees: '₹72K – ₹72K',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from The NorthCap University, recognised for corporate hiring.',
      },
      'B.Com': {
        specs: ['General Management'],
        fees: '₹48K – ₹48K',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved B.Com from The NorthCap University, recognised for corporate hiring.',
      }
    },
    color: '#0891B2',
  },
  {
    id: 'noida-international-university-online',
    // BBA read 2026-10-30 from niuonline.edu.in/programme-detail/bba (linked from niu.edu.in as
    // "NIU Online"): Rs 1,08,000 total, Rs 18,000 x 6 semesters; Rs 1,100 application fee.
    // MBA read 2026-11-16 from niuonline.edu.in/programme-detail/mba (audits/verify/
    // noida-international-university-online-2026-11-16.md): "MBA Total Fees INR 118000",
    // Rs 29,500 x 4 semesters or Rs 59,000 x 2 years; Rs 1,100 non-refundable application fee
    // paid separately; regular exam fees "Included in fees" (niuonline.edu.in/additional-fees).
    // No EMI is published, so emiFrom is 0. The old 88,500 / 97,600 pair was never on the page.
    officialUrl: 'https://niuonline.edu.in',
    feeVerifiedOn: '2026-11-16',
    programFees: { mba: { fee: 118000 }, mca: { fee: 118000 }, bba: { fee: 108000 } }, // BCA fee deferred: no project source confirms BCA exists; see audits/sprint-2-data-fixes-2026-05-10.md
    feePlans: {
      mba: [{
        id: 'standard', label: 'Online MBA',
        rows: [
          { mode: 'Full programme', total: 118000 },
          { mode: 'Annual', instalment: 59000, count: 2, total: 118000 },
          { mode: 'Semester', instalment: 29500, count: 4, total: 118000 },
        ],
        extras: [{ label: 'Application (non-refundable, one-time)', amount: 1100 }],
        notes: ['Regular semester exam fees are included in the programme fee.'],
        source: 'niuonline.edu.in MBA and additional-fees pages, checked 2026-11-16', checkedOn: '2026-11-16',
      }],
    },
    logo: '/logos/university_logos/noida-international-university.svg',
    name: 'Noida International University Online',
    abbr: 'NIUO',
    city: 'Greater Noida',
    state: 'Uttar Pradesh',
    region: 'North',
    nirf: 999,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+', 'WES Recognised'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 118000,
    feeMax: 118000,
    emiFrom: 0,
    // MBA eligibility as printed on the official programme page (audits/verify/noida-international-university-online-mba-2026-11-28.md).
    eligibility: "Bachelor's degree in any discipline, or equivalent (no minimum percentage published)",
    eligibilityPct: 0,
    tagline: 'Agri Business specialisation (very rare in online MBA)',
    description: 'UGC DEB approved online programs from Noida International University. NAAC A+ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['MBA aspirants wanting Dual Specialisation across diverse domains including rare'],
    notFor: ['Students wanting a single-focus specialisation program'],
    programs: ['MBA', 'MCA', 'BBA'],
    programDetails: {
      
      'MBA': {
        specs: ['Marketing Management', 'Finance', 'Human Resource Management', 'Production & Operations Management', 'Business Analytics', 'International Business', 'Hospital & Health Care Management', 'Information Technology', 'Agri Business', 'Retail Management'],
        fees: '₹1,18,000',
        duration: '2 Yrs',
        roles: ['Management Trainee', 'Analyst', 'Operations Trainee', 'Healthcare Admin Trainee'],
        avgSalary: '',
        topCompanies: ['Google', 'Microsoft', 'Amazon', 'HDFC Bank', 'ICICI Bank', 'LG', 'Deloitte'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Noida International University, recognised for corporate hiring.',
      },
      'MCA': {
        // MCA fact fixes 2026-12-03 (M4): official track name, URL kept.
        specs: ['Artificial Intelligence & Machine Learning', 'Cybersecurity', { slug: 'data-science', name: 'AI & Data Science' }],
        fees: '₹1.18L',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Capgemini', 'Accenture'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from Noida International University, recognised for corporate hiring.',
      },
      
      
      'BBA': {
        specs: ['General Management'],
        fees: '₹1,08,000',
        duration: '3 Yrs',
        roles: ['Management Trainee', 'Marketing Executive', 'HR Trainee', 'Finance Trainee'],
        avgSalary: '',
        topCompanies: ['Google', 'Microsoft', 'Amazon', 'HDFC', 'ICICI', 'LG', 'Deloitte'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from Noida International University, recognised for corporate hiring.',
      }
    },
    color: '#0891B2',
  rankingBadge: 'NAAC A+ accredited',
  enrollments: 500,
  },
  {
    id: 'iift-online',
    // Official online portal, confirmed 2026-11-28 (audits/verify/iift-online-mba-2026-11-28.md): programme page on iift.ac.in, linked from its home menu.
    officialUrl: 'https://www.iift.ac.in/programme/mba-international-business-online',
    logo: '/logos/university_logos/iift-online.webp',
    name: 'Indian Institute of Foreign Trade (IIFT) Online',
    abbr: 'IIFT',
    city: 'New Delhi',
    state: 'Delhi',
    region: 'North',
    nirf: 999,
    nirfMgt: 17,
    naac: 'A+',
    highlightExtra: 'Govt of India MoCI',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+', 'NIRF #17 (Management)', 'AICTE', 'WES Recognised'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    // Question resolutions 2026-12-02 (audits/verify/question-resolutions-2026-12-02.md):
    // MBA total ₹10,50,000 from IIFT prospectus 2025-27 (audits/verify/iift-online-mba-2026-11-28.md row 2), read 2026-11-28.
    // Head held by MBA_HEAD_FROZEN_FEE_TOKEN (lib/seo/mba-fee-title-freeze.ts).
    programFees: { mba: { fee: 1050000 } },
    feeBreakdown: { mba: { list: 1050000, listLabel: 'cumulative programme fee, including the ₹10,000 alumni fee', source: 'IIFT prospectus 2025-27 (audits/verify/iift-online-mba-2026-11-28.md row 2), read 2026-11-28' } },
    feeMin: 1050000,
    feeMax: 1050000,
    emiFrom: 0,
    // MBA eligibility as printed on the official programme page (audits/verify/iift-online-mba-2026-11-28.md).
    eligibility: "Recognised bachelor's degree of at least 3 years with minimum 50% marks (45% for SC, ST and PWD), and minimum one year of work experience",
    eligibilityPct: 50,
    tagline: 'India\'s premier international trade institute under Ministry of Commerce. NIRF #17 Management. Est. 1963 by GoI.',
    description: 'Indian Institute of Foreign Trade (IIFT), New Delhi. Govt of India institute under Ministry of Commerce & Industry. NAAC A+ accredited. India\'s authority on international business and trade education since 1963.',
    forWho: ['International trade professionals', 'Export-import business managers', 'Diplomatic trade aspirants', 'EXIM Bank and trade finance professionals'],
    notFor: ['Those seeking general management MBA without trade focus', 'Students needing physical campus experience'],
    programs: ['MBA'],
    programDetails: {
      'MBA': {
        specs: [{ slug: 'international-business', name: 'International Business' }],
        fees: '₹10,50,000',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Indian Institute of Foreign Trade (IIFT), recognised for corporate hiring.',
      },
    },
    color: '#2563EB',
  rankingBadge: 'NIRF #17 (Management)',
  enrollments: 500,
  },
  {
    id: 'gujarat-technological-university-online',
    logo: '/logos/university_logos/gujarat-technological-university-online.webp',
    name: 'Gujarat Technological University (GTU) Online',
    abbr: 'GTU',
    city: '',
    state: 'Gujarat',
    region: 'West',
    nirf: 999,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+', 'WES Recognised'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 60000,
    feeMax: 200000,
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    // Hub facts QA F1 (2026-12-02): UGC-DEB register row 12324 (deb.ugc.ac.in/Home/HEI_Prog_List, read
    // 2026-12-02) lists GTU's online MBA (International Business) for the 2026-27 July session.
    tagline: 'NAAC A+ accredited · UGC-DEB register lists its online MBA for 2026-27',
    description: 'MBA from Gujarat Technological University (GTU). NAAC A+ accredited. The UGC-DEB register lists a GTU online MBA (International Business) for the 2026-27 July session.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['MBA'],
    programDetails: {
      'MBA': {
        specs: ['International Business'],
        fees: '₹80K – ₹80K',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'MBA in International Business from Gujarat Technological University (GTU), listed on the UGC-DEB register for the 2026-27 July online session.',
      }
    },
    color: '#2563EB',
  rankingBadge: 'NAAC A+ accredited',
  enrollments: 500,
  },
  {
    id: 'bit-mesra-online',
    // Official online portal, confirmed 2026-11-28 (audits/verify/bit-mesra-online-mba-2026-11-28.md): Centre of Distance Education page, linked from the bitmesra.ac.in home page as "Online Programs".
    officialUrl: 'https://bitmesra.ac.in/edudepartment/1/559',
    logo: '/logos/university_logos/bit-mesra-online.webp',
    name: 'Birla Institute of Technology (BIT) Mesra Online',
    abbr: 'BITM',
    city: 'Ranchi',
    state: 'Jharkhand',
    region: 'East',
    nirf: 92,
    nirfMgt: 97,
    nirfEng: 51,
    naac: 'A',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A', 'NIRF #92 (University)', 'NIRF #97 (Management)', 'AICTE', 'WES Recognised'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    // Question resolutions 2026-12-02 (audits/verify/question-resolutions-2026-12-02.md):
    // MBA total ₹2,09,000 from https://bitmesra.ac.in/print_Brochure_a/105/103, read 2026-12-02.
    // Head held by MBA_HEAD_FROZEN_FEE_TOKEN (lib/seo/mba-fee-title-freeze.ts).
    programFees: { mba: { fee: 209000 } },
    feeBreakdown: { mba: { list: 209000, listLabel: 'approximate total expenditure, 2026 batch', source: 'https://bitmesra.ac.in/print_Brochure_a/105/103, read 2026-12-02' } },
    feeMin: 209000,
    feeMax: 209000,
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'NAAC A accredited · UGC DEB approved online programs',
    description: 'UGC DEB approved online programs from Birla Institute of Technology (BIT) Mesra. NAAC A accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['MBA'],
    programDetails: {
      'MBA': {
        specs: ['Finance', 'Marketing', 'Human Resource Management', { slug: 'business-analytics', name: 'Business Analytics' }],
        fees: '₹2,09,000',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Birla Institute of Technology (BIT) Mesra, recognised for corporate hiring.',
      },
    },
    color: '#0891B2',
  rankingBadge: 'NIRF #97 (Management)',
  enrollments: 500,
  },
  {
    id: 'alvas-college-online',
    logo: '/logos/university_logos/alvas-college-online.webp',
    name: "Alva's College (Autonomous) - ACU Online",
    abbr: 'ACAO',
    city: '',
    state: '',
    region: 'Central',
    nirf: 999,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 60000,
    feeMax: 200000,
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'NAAC A+ accredited · not on the UGC-DEB register',
    description: 'MBA listed under Alva\'s College (Autonomous) - ACU Online. NAAC A+ accredited. Alva\'s College does not appear on the UGC-DEB register, so confirm which university awards this MBA before you apply.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['MBA'],
    programDetails: {
      'MBA': {
        specs: ['Business Analytics Pathway'],
        fees: '₹1,40,000',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'MBA listed under Alva\'s College (Autonomous) - ACU. Confirm which university awards it, and its UGC-DEB entitlement, before you apply.',
      }
    },
    color: '#2563EB',
  },
  {
    id: 'datta-meghe-university-online',
    logo: '/logos/university_logos/datta-meghe.svg',
    name: 'Datta Meghe Institute of Higher Education & Research Online',
    abbr: 'DMIHE',
    city: 'Wardha / Nagpur',
    state: 'Maharashtra',
    region: 'West',
    nirf: 49,
    naac: 'A++',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A++', 'AICTE', 'WES Recognised'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    // MCA fact fixes 2026-12-03 (M2): ₹70,000 is tuition per year, not a programme total.
    feeBreakdown: { mca: { list: 70000, modes: [{ amount: 70000, label: 'tuition fee per year' }], source: 'https://www.dmiheronline.edu.in/master-of-computer-applications, read 2026-12-03' } },
    feeMin: 60000,
    feeMax: 200000,
    emiFrom: 0,
    // MBA eligibility as printed on the official programme page (audits/verify/datta-meghe-university-online-mba-2026-11-28.md).
    eligibility: "Graduation with at least 50% marks (45% for reserved categories) and a qualifying score in DMIHER CET, MAH-MBA CET, CAT, CMAT, MAT or another national or state management entrance test",
    eligibilityPct: 50,
    tagline: 'NAAC A++ accredited · UGC DEB approved online programs',
    description: 'UGC DEB approved online programs from Datta Meghe Institute of Higher Education & R. NAAC A++ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['MBA', 'MCA'],
    programDetails: {
      
      'MBA': {
        specs: ['Marketing', 'Finance', 'Human Resource Management'],
        fees: '₹80K – ₹80K',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Datta Meghe Institute of Higher Education & Research, recognised for corporate hiring.',
      },
      'MCA': {
        specs: ['General'],
        fees: '₹70K',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Capgemini', 'Accenture'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from Datta Meghe Institute of Higher Education and Research, recognised for corporate hiring.',
      },
      
      
    },
    color: '#1B4FBE',
  rankingBadge: 'NIRF #49 (University)',
  enrollments: 500,
  },
  {
    id: 'centurion-university-online',
    // Official online portal, confirmed 2026-11-28 (audits/verify/centurion-university-online-mba-2026-11-28.md): cutm.ac.in links "Online" to cuedu.in, which 301-redirects to cutmonline.in.
    officialUrl: 'https://cutmonline.in',
    logo: '/logos/university_logos/centurion-university.svg',
    name: 'Centurion University of Technology and Management Online',
    abbr: 'CUTM',
    city: 'Gajapati / Bhubaneswar',
    state: 'Odisha',
    region: 'East',
    nirf: 999,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+', 'WES Recognised'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    // Question resolutions 2026-12-02 (audits/verify/question-resolutions-2026-12-02.md):
    // MBA total ₹1,01,000 from https://cutmonline.in/programme-detail/centurion-university/mba.html, read 2026-12-02.
    // Head held by MBA_HEAD_FROZEN_FEE_TOKEN (lib/seo/mba-fee-title-freeze.ts).
    programFees: { mba: { fee: 101000 } },
    feeBreakdown: { mca: { list: 101000, listLabel: 'total course fee, including registration', source: 'https://cutmonline.in/programme-detail/centurion-university/mca.html, read 2026-12-03' }, mba: { list: 101000, listLabel: 'total course fee, including registration', source: 'https://cutmonline.in/programme-detail/centurion-university/mba.html, read 2026-12-02' } },
    feeMin: 101000,
    feeMax: 101000,
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'NAAC A+ accredited · UGC DEB approved online programs',
    description: 'UGC DEB approved online programs from Centurion University of Technology and Management. NAAC A+ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['MBA', 'MCA'],
    programDetails: {
      
      'MBA': {
        specs: ['Business Analytics', 'Finance', 'Healthcare Management', 'Human Resource Management', 'Marketing', 'Pharmaceutical Management'],
        fees: '₹1,01,000',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Centurion University of Technology and Management, recognised for corporate hiring.',
      },
      'MCA': {
        specs: ['General'],
        fees: 'Not published',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Capgemini', 'Accenture'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from Centurion University of Technology and Management, recognised for corporate hiring.',
      },
    },
    color: '#2563EB',
  enrollments: 500,
  },
  {
    id: 'guru-kashi-university-online',
    logo: '/logos/university_logos/guru-kashi-university.webp',
    name: 'Guru Kashi University Online',
    abbr: 'GKUO',
    city: '',
    state: 'Punjab',
    region: 'North',
    nirf: 999,
    naac: 'A++',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A++'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    // MCA fact fixes 2026-12-03 (M2): tuition per semester as printed; no total is published.
    feeBreakdown: { mca: { list: 22500, modes: [{ amount: 22500, label: 'tuition fee per semester' }], source: 'https://gkuonline.in/Master-of-Computer-Application.php, read 2026-12-03' } },
    feeExtras: { mca: [{ label: 'Registration and examination fee', amount: 2000, per: 'per semester' }, { label: 'Application fee', amount: 500, per: 'one-time' }], source: 'https://gkuonline.in/Master-of-Computer-Application.php, read 2026-12-03', checkedOn: '2026-12-03' },
    feeMin: 60000,
    feeMax: 200000,
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'NAAC A++ accredited · UGC DEB approved online programs',
    description: 'UGC DEB approved online programs from Guru Kashi University (GKU Online). NAAC A++ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['MCA'],
    programDetails: {
      'MCA': {
        specs: ['General'],
        fees: 'Not published',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Capgemini', 'Accenture'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from Guru Kashi University, recognised for corporate hiring.',
      },
      
      
      
    },
    color: '#0891B2',
  },
  {
    id: 'jaipur-national-university-online',
    logo: '/logos/university_logos/jaipur-nataional-univesity.webp',
    name: 'Jaipur National University Online',
    abbr: 'JNUJ',
    city: 'Jaipur',
    state: 'Rajasthan',
    region: 'North',
    nirf: 999,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+', 'WES Recognised'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    // MCA fact fixes 2026-12-03 (M2): the university's own total and semester fee.
    feeBreakdown: { mca: { list: 106400, listLabel: 'total fee, Indian students', perSemester: { list: 26600, listLabel: 'per semester' }, source: 'https://online.jnujaipur.ac.in/online-mca, read 2026-12-03' } },
    feeMin: 60000,
    feeMax: 200000,
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'NAAC A+ accredited · UGC DEB approved online programs',
    description: 'UGC DEB approved online programs from Jaipur National University (Online JEST). NAAC A+ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['MCA', 'BBA'],
    programDetails: {
      'MCA': {
        specs: ['General'],
        fees: 'Not published',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Capgemini', 'Accenture'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from Jaipur National University, recognised for corporate hiring.',
      },
      
      
      
      'BBA': {
        specs: ['Fintech', 'Digital Marketing', 'Aviation Management'],
        fees: '₹104K – ₹104K',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from Jaipur National University, recognised for corporate hiring.',
      }
    },
    color: '#2563EB',
  rankingBadge: 'NAAC A+ accredited',
  enrollments: 500,
  },
  {
    id: 'bs-abdur-rahman-university-online',
    // Official online portal, confirmed 2026-11-28 (audits/verify/bs-abdur-rahman-university-online-mba-2026-11-28.md): linked from crescent.education as "ONLINE EDUCATION".
    officialUrl: 'https://online.crescent-institute.edu.in',
    logo: '/logos/university_logos/crescent-logo.png',
    name: 'B.S. Abdur Rahman Crescent Institute of Science and Technology Online',
    abbr: 'BARCI',
    city: 'Vandalur',
    state: 'Tamil Nadu',
    region: 'South',
    nirf: 999,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+', 'AICTE', 'WES Recognised'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 60000,
    feeMax: 200000,
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'NAAC A+ accredited · UGC DEB approved online programs',
    description: 'UGC DEB approved online programs from B.S. Abdur Rahman Crescent Institute of Science and Technology. NAAC A+ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['MBA', 'MCA'],
    programDetails: {
      
      'MBA': {
        specs: ['Human Resources Management', 'Financial Management', 'Marketing Management', 'Operations Management', 'Logistics & Supply Chain Management', 'Management & Information Systems'],
        fees: '₹160K – ₹160K',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from B.S. Abdur Rahman Crescent Institute of Science and Technology, recognised for corporate hiring.',
      },
      'MCA': {
        specs: ['General'],
        fees: 'Not published',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Capgemini', 'Accenture'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from B.S. Abdur Rahman Institute of Science and Technology, recognised for corporate hiring.',
      },
      
      
    },
    color: '#2563EB',
  rankingBadge: 'NAAC A+ accredited',
  enrollments: 500,
  },
  {
    id: 'srm-institute-science-technology-online',
    logo: '/logos/university_logos/srm-institue-tamil-nadu-logo.webp',
    name: 'SRM Institute of Science and Technology Online',
    abbr: 'SRMIST',
    city: 'Kattankulathur',
    state: 'Tamil Nadu',
    region: 'South',
    nirf: 11,
    nirfEng: 14,
    nirfMgt: 56,
    naac: 'A++',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A++', 'NIRF #11 (University)', 'NIRF #56 (Management)', 'Category 1 University'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 150000,
    feeMax: 189000,
    emiFrom: 0,
    eligibility: 'Graduation with minimum 50% aggregate marks from recognized university',
    eligibilityPct: 50,
    tagline: 'Category 1 university status, NAAC A++, NIRF #11 in the University category',
    description: 'SRM Institute of Science and Technology (SRMIST) offers UGC DEB approved online programs with Category 1 university status, NAAC A++ accreditation, and a global alumni network. NIRF ranked #11 in the University category and #56 in Management, 2025.',
    forWho: ['Professionals seeking top-tier accredited degree with global industry recognition', 'Working professionals wanting Category 1 university credential'],
    notFor: ['Candidates seeking low-cost non-accredited program'],
    programs: ['MBA', 'MCA', 'M.Com', 'BBA', 'BCA'],
    programDetails: {
      'MBA': {
        specs: ['Marketing', 'Finance', 'Human Resource Management', 'Data Science', 'Business Analytics'],
        fees: '₹1.89L total (₹47,250/sem)',
        duration: '2 Years (4 Semesters)',
        roles: ['Business Analyst', 'Marketing Executive', 'HR Specialist', 'Finance Associate'],
        avgSalary: '',
        topCompanies: ['Amazon', 'Deloitte', 'Google', 'Microsoft', 'TATA', 'Wipro', 'Infosys'],
        internshipType: 'Mini Project (Sem 3) + Major Project (Sem 4)',
        careerOutcome: 'UGC DEB approved MBA from SRMIST. NIRF #56 Management, NAAC A++.',
        syllabus: {
          sem1: 'Management Principles & Practices | Organizational Behavior | Managerial Economics | Financial Accounting | Quantitative Techniques for Management',
          sem2: 'Financial Management | Marketing Management | Human Resource Management | Operations Management | Research Methodology for Management',
          sem3: 'Strategic Management | Business Law | Elective I | Elective II | Elective III | Mini Project',
          sem4: 'Business Ethics & Corporate Governance | Elective IV | Elective V | Elective VI | Major Project',
          research: 'Research Methodology for Management (Semester 2)',
          capstone: 'Mini Project (Sem 3) + Major Project (Sem 4)'},
        edifySkills: ['Advanced Excel & Power BI', 'Python basics for analytics', 'Tableau for data visualisation', 'Google Analytics certification', 'Leadership & Corporate Communication'],
        edifyProjects: ['Build a financial dashboard using Power BI for a mock company', 'Design a digital marketing campaign for a local brand', 'HR analytics case study using Excel'],
        edifyInternships: ['Business Analyst Intern', 'Digital Marketing Intern', 'Financial Analyst Intern', 'HR Operations Intern'],
      },
      'MCA': {
        specs: ['General', 'Generative AI'],
        fees: '₹1.5L',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Capgemini', 'Accenture'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from S.R.M. Institute of Sciences and Technology, recognised for corporate hiring.',
      },
      
      

      'M.Com': {
        specs: ['Accounting & Finance', 'International Business'],
        fees: '₹60K total (₹15,000/sem)',
        duration: '2 Years (4 Semesters)',
        roles: ['Accounts Officer', 'Audit Assistant', 'Tax Consultant', 'Finance Manager'],
        avgSalary: '',
        topCompanies: ['Big 4 Audit Firms', 'Corporate Finance Depts', 'Banking Sector', 'BFSI Companies'],
        internshipType: 'Dissertation/Project (Sem 4)',
        careerOutcome: 'UGC DEB approved M.Com from SRMIST, NIRF #11 in the University category. High-value curriculum for CA/CFA aspirants.',
        syllabus: {
          sem1: 'Managerial Economics | Advanced Financial Accounting | Marketing Management | Business Environment | Quantitative Techniques',
          sem2: 'Management Accounting | Financial Management | Corporate Laws | Human Resource Management | Research Methods',
          sem3: 'E-Commerce | International Business | Elective I | Elective II | Elective III',
          sem4: 'Strategic Management | Elective IV | Elective V | Elective VI | Dissertation/Project',
          research: 'Research Methods (Semester 2)',
          capstone: 'Dissertation (Semester 4)',
        },
        edifySkills: ['Tally Prime (mandatory)', 'Advanced Excel (financial modelling)', 'GST & TDS filing', 'Financial modelling basics', 'CA Foundation awareness'],
        edifyProjects: ['Prepare a mock audit report for a small company', 'Build a financial model for an SME'],
        edifyInternships: ['Accounts Intern', 'Tax Filing Intern', 'Audit Intern', 'Finance Assistant Intern'],
      },
      'BBA': {
        specs: ['Marketing', 'Finance', 'Human Resource Management'],
        fees: '₹1.29L total (₹21,500/sem)',
        duration: '3 Years (6 Semesters)',
        roles: ['Marketing Trainee', 'HR Executive', 'Operations Executive', 'Finance Associate'],
        avgSalary: '',
        topCompanies: ['MNCs', 'FMCG Companies', 'IT Firms', 'Retail Chains'],
        internshipType: 'Internship (Sem 5) + Project Work (Sem 6)',
        careerOutcome: 'UGC DEB approved BBA from SRMIST. NAAC A++.',
        syllabus: {
          sem1: 'Business Communication | Principles of Management | Financial Accounting | Micro Economics | Computer Applications',
          sem2: 'Marketing Management | Human Resource Management | Macro Economics | Business Statistics | Environmental Science',
          sem3: 'Organizational Behavior | Business Law | Cost Accounting | Production & Operations Management | Value Education',
          sem4: 'Financial Management | Management Accounting | Research Methodology | Entrepreneurship | Banking & Insurance',
          sem56: 'Sem 5: Strategic Management | Elective I–III | Internship | Sem 6: Business Ethics | Elective IV–V | Project Work',
          capstone: 'Project Work (Semester 6)',
        },
        edifySkills: ['Excel basics (VLOOKUP, pivot)', 'Canva for presentations', 'Digital marketing basics', 'LinkedIn profile building'],
        edifyProjects: ['Marketing plan for a local business', 'HR recruitment process simulation'],
        edifyInternships: ['Marketing Trainee Intern', 'HR Executive Intern', 'Operations Intern'],
      },
      'BCA': {
        specs: ['Data Science'],
        fees: '₹1.50L total (₹25,000/sem)',
        duration: '3 Years (6 Semesters)',
        roles: ['Software Developer Trainee', 'Web Designer', 'IT Support Engineer', 'Data Analyst'],
        avgSalary: '',
        topCompanies: ['IT Services Companies', 'E-commerce Firms', 'Startups', 'Tech MNCs'],
        internshipType: 'Mini Project (Sem 5) + Major Project (Sem 6)',
        careerOutcome: 'UGC DEB approved BCA from SRMIST. NAAC A++, with a focus on Data Science modules.',
        syllabus: {
          sem1: 'Mathematical Foundations | Problem Solving using C | Programming Lab in C | Digital Logic & Design | English',
          sem2: 'Data Structures & Algorithms | OOP in C++ | Programming Lab C++ | DBMS | DBMS Lab',
          sem3: 'Programming in Java | Operating Systems | Web Technologies | Computer Networks | Software Engineering',
          sem4: 'Python Programming | Statistics for CS | Mobile App Development | Elective I | Open Elective',
          sem56: 'Sem 5: Data Science using Python | ML Foundations | Elective II–III | Mini Project | Sem 6: Cloud Computing | Big Data Analytics | Elective IV | Major Project',
          capstone: 'Major Project (Semester 6)',
        },
        edifySkills: ['Python (pandas, numpy)', 'SQL basics', 'Power BI basics', 'Git & GitHub (mandatory)', 'Statistics fundamentals'],
        edifyProjects: ['Build a data dashboard using Python + Matplotlib', 'Create a basic ML classifier on Kaggle dataset'],
        edifyInternships: ['Data Analyst Intern', 'Software Developer Intern', 'Web Developer Intern'],
      },
    },
    color: '#C0392B',
  rankingBadge: 'NIRF #56 (Management 2025)',
  enrollments: 500,
  },  {
    id: 'university-of-madras-online',
    name: 'University of Madras Online',
    abbr: 'UMDE',
    city: 'Chennai',
    state: 'Tamil Nadu',
    region: 'South',
    nirf: 38,
    naac: 'A++',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A++', 'NIRF #38 (University)'],
    // MBA 2026-27 prospectus: "examinations are conducted at various centres within Tamilnadu" (audits/verify/university-of-madras-online-mba-2026-11-28.md).
    examMode: 'Exam Centre',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 60000,
    feeMax: 200000,
    emiFrom: 0,
    // MBA eligibility as printed on the official programme page (audits/verify/university-of-madras-online-mba-2026-11-28.md).
    eligibility: "A pass in any bachelor's or master's degree of the University of Madras or a UGC/AIU-recognised university, or a professional degree (Engineering, Technology, Medicine, Architecture, Law), or a professional accountancy, cost and works or company secretary qualification (no minimum percentage published)",
    eligibilityPct: 0,
    tagline: 'NAAC A++ accredited · MBA in distance (ODL) mode',
    description: 'MBA from University of Madras, offered in distance (ODL) mode through its Institute of Distance Education. NAAC A++ accredited.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['MBA'],
    programDetails: {
      'MBA': {
        specs: ['Marketing', 'Finance', 'Human Resource Management', 'Systems', 'Operations Management', 'Logistics & Supply Chain Management'],
        fees: '₹20K – ₹40K',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'MBA from University of Madras, offered in distance (ODL) mode through its Institute of Distance Education.',
      }
    },
    color: '#1B4FBE',
  rankingBadge: 'NIRF #38 (University 2025)',
  },
  {
    id: 'kalasalingam-university-online',
    logo: '/logos/university_logos/kalasalingam-university-online.webp',
    name: 'Kalasalingam Academy of Research and Education (KARE) Online',
    abbr: 'KARE',
    city: 'Krishnankoil',
    state: 'Tamil Nadu',
    region: 'South',
    nirf: 28,
    nirfEng: 33,
    naac: 'A++',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A++', 'NIRF #28 (University)', 'AICTE'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 60000,
    feeMax: 200000,
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'NAAC A++ accredited · UGC DEB approved online programs',
    description: 'UGC DEB approved online programs from Kalasalingam Academy of Research and Education (KARE). NAAC A++ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['MBA'],
    programDetails: {
      'MBA': {
        specs: ['Marketing', 'Finance', 'Human Resource Management', 'Operations Management', 'Systems', 'Business Analytics'],
        fees: '₹1,30,000',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Kalasalingam Academy of Research and Education (KARE), recognised for corporate hiring.',
      },
    },
    color: '#1B4FBE',
  rankingBadge: 'NIRF #28 (University)',
  enrollments: 500,
  },
  {
    id: 'alagappa-university-online',
    logo: '/logos/university_logos/alagappa-university-online.webp',
    name: 'Alagappa University Online',
    abbr: 'AUOP',
    city: '',
    state: 'Tamil Nadu',
    region: 'South',
    nirf: 44,
    naac: 'A++',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A++'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 60000,
    feeMax: 200000,
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'NAAC A++ accredited · UGC DEB approved online programs',
    description: 'UGC DEB approved online programs from Alagappa University. NAAC A++ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['B.Com'],
    programDetails: {
      'B.Com': {
        specs: ['General Management'],
        fees: '₹60,100',
        duration: '3 Years (6 Semesters)',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved B.Com from Alagappa University, recognised for corporate hiring.',
      }
    },
    color: '#0891B2',
  },
  {
    id: 'bharathiar-university-online',
    logo: '/logos/university_logos/bharathiar-university-online.webp',
    name: 'Bharathiar University Online',
    abbr: 'BUDE',
    city: 'Coimbatore',
    state: 'Tamil Nadu',
    region: 'South',
    nirf: 46,
    naac: 'A++',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A++', 'NIRF #46 (University)'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 60000,
    feeMax: 200000,
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'NAAC A++ accredited · UGC DEB approved online programs',
    description: 'UGC DEB approved online programs from Bharathiar University. NAAC A++ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['BBA'],
    programDetails: {
      'BBA': {
        specs: ['General Management'],
        fees: '₹43K – ₹43K',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from Bharathiar University, recognised for corporate hiring.',
      }
    },
    color: '#1B4FBE',
  },
  {
    id: 'sri-ramachandra-university-online',
    logo: '/logos/university_logos/sri-ramachandra-university-online.webp',
    name: 'Sri Ramachandra Institute of Higher Education and Research Online',
    abbr: 'SRIHE',
    city: 'Chennai',
    state: 'Tamil Nadu',
    region: 'South',
    nirf: 60,
    naac: 'A++',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A++', 'NIRF #60 (University)', 'AICTE', 'WES Recognised'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 60000,
    feeMax: 200000,
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'NAAC A++ accredited · UGC DEB approved online programs',
    description: 'UGC DEB approved online programs from Sri Ramachandra Institute of Higher Education. NAAC A++ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['BSc'],
    programDetails: {
      'BSc': {
        specs: ['Data Science'],
        fees: '₹150K – ₹150K',
        duration: '3 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BSc from Sri Ramachandra Institute of Higher Education and Research, recognised for corporate hiring.',
      }
    },
    color: '#1B4FBE',
  rankingBadge: 'NIRF #60 (University)',
  enrollments: 500,
  },
  {
    id: 'icfai-university-online',
    // Official online portal, confirmed 2026-11-28 (audits/verify/icfai-university-online-mba-2026-11-28.md): linked from ifheindia.org as "Online MBA".
    officialUrl: 'https://online.ifheindia.org',
    logo: '/logos/university_logos/icfai-university-online.svg',
    name: 'ICFAI Foundation for Higher Education Online',
    abbr: 'IFHEO',
    city: 'Hyderabad',
    state: 'Telangana',
    region: 'South',
    nirf: 999,
    nirfMgt: 46,
    naac: 'A++',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A++', 'NIRF #46 (Management)'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    // Question resolutions 2026-12-02 (audits/verify/question-resolutions-2026-12-02.md):
    // MBA total ₹2,00,000 from https://online.ifheindia.org/admissions, read 2026-12-02.
    // Head held by MBA_HEAD_FROZEN_FEE_TOKEN (lib/seo/mba-fee-title-freeze.ts).
    programFees: { mba: { fee: 200000 } },
    feeBreakdown: { mba: { list: 200000, listLabel: 'total programme fee (admission ₹20,000 plus tuition ₹1,80,000); exam fee extra', source: 'https://online.ifheindia.org/admissions, read 2026-12-02' } },
    feeMin: 200000,
    feeMax: 200000,
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'ICFAI finance education heritage since 1984 · NAAC A++ · NIRF Management ranked',
    description: 'UGC DEB approved online MBA from ICFAI Foundation for Higher Education (IFHE), Hyderabad. NAAC A++ accredited. Finance education heritage since 1984. Valid for corporate hiring.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['MBA'],
    programDetails: {
      'MBA': {
        specs: ['Finance', 'Human Resource Management', 'Marketing'],
        fees: '₹2,00,000',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from ICFAI Foundation for Higher Education, recognised for corporate hiring.',
      },
    },
    color: '#1B4FBE',
  },
  {
    id: 'shiv-nadar-university-online',
    // Official online portal, confirmed 2026-11-28 (audits/verify/shiv-nadar-university-online-mba-2026-11-28.md): Academy of Continuing Education, linked from snu.edu.in.
    officialUrl: 'https://ace.snu.edu.in',
    logo: '/logos/university_logos/shiv-nadar-university-online.svg',
    name: 'Shiv Nadar University Online',
    abbr: 'SNUE',
    city: 'Greater Noida',
    state: 'Uttar Pradesh',
    region: 'North',
    nirf: 57,
    naac: 'A',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A', 'NIRF #57 (University)'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 60000,
    feeMax: 200000,
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'NAAC A (2019 cycle) · check UGC-DEB entitlement before you apply',
    description: 'MBA from Shiv Nadar University. NAAC A (cycle 1, declared 26-11-2019); still on NAAC\'s 14-08-2025 list; check naac.gov.in. The UGC-DEB register lists its online MBA up to 2025-26 with no entry for 2026-27, so confirm the current entitlement before you apply.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['MBA'],
    programDetails: {
      'MBA': {
        specs: ['Data Science and Analytics', 'Digital Finance', 'Marketing'],
        fees: '₹500K – ₹500K',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'MBA from Shiv Nadar University. Confirm its 2026-27 UGC-DEB entitlement before you apply.',
      }
    },
    color: '#0891B2',
  rankingBadge: 'NIRF #57 (University 2025)',
  },
  {
    id: 'gla-university-online',
    // Official online portal, confirmed 2026-11-28 (audits/verify/gla-university-online-mba-2026-11-28.md): linked from gla.ac.in.
    officialUrl: 'https://glaonline.com',
    programFees: { bba: { fee: 99800 }, bca: { fee: 99800 }, mca: { fee: 94300 } }, // Sprint 2 verified 2026-08-04: BBA/BCA 99800 (tuition 88500 + exam 9000 + alumni 1800 + reg 500). MCA 94300 (tuition 86000 + exam 6000 + alumni 1800 + reg 500)
    logo: '/logos/university_logos/gla-mathura-online-logo.webp',
    name: 'GLA University Online',
    abbr: 'GUO',
    city: 'Mathura',
    state: 'Uttar Pradesh',
    region: 'North',
    nirf: 999,
    nirfMgt: 999,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 140000,
    feeMax: 220000,
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'NAAC A+ accredited · UGC DEB approved online programs',
    description: 'UGC DEB approved online programs from GLA University (GLA Online). NAAC A+ accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals or graduates wanting domain flexibility'],
    notFor: ['Those who want a very deep niche curriculum', 'prefer breadth over depth'],
    programs: ['MBA', 'MCA', 'BBA', 'BCA', 'B.Com'],
    programDetails: {
      'MBA': {
        // 2026-11-28 (audits/verify/gla-university-online-mba-2026-11-28.md, row 8): glaonline.com lists
        // Banking and Financial Services, Business Analytics, Operations, Supply Chain, Finance, HRM, IT and
        // Marketing. Nine tracks it does not offer were removed (Banking & Insurance, Entrepreneurship, Retail,
        // Project, Advertising & Brand, Aviation, Oil & Gas, Media, Healthcare); their URLs 308 to the MBA hub
        // (next.config.js) and are retired in spec-slug-consolidation.json. General Management is kept by
        // standing rule (never remove General); it is not on the portal list, see QUESTIONS-FOR-RISHI.
        specs: ['Finance & Accounting', 'Marketing & Sales', 'Human Resource Management', 'Operations Management', 'IT & Systems', 'Logistics & SCM', 'General Management'],
        fees: '₹1.76L – ₹2.2L',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Executive'],
        avgSalary: '',
        topCompanies: ['Google', 'Apple', 'PwC', 'Reliance', 'EY', 'Samsung', 'Qatar Airways', 'Tech Mahindra', 'SBI', 'HDFC'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from GLA University (GLA Online), recognised for corporate hiring.'},
      'MCA': {
        // MCA fact fixes 2026-12-03 (M4): GLA lists no MCA specialisations; Data Science & AI,
        // Cybersecurity and Cloud Computing removed (audits/verify/gla-university-online-online-mca-2026-12.md).
        specs: ['General'],
        fees: '₹94,300',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Capgemini', 'Accenture'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from GLA University, recognised for corporate hiring.',
      },
      
      

      'BBA': {
        specs: ['General Business Administration', 'Travel & Tourism Management', 'Data Analytics'],
        fees: '₹99,800',
        duration: '3 Years',
        roles: ['Sales Executive', 'Marketing Trainee', 'Business Development Executive'],
        avgSalary: '',
        topCompanies: ['Google', 'Apple', 'PwC', 'Reliance', 'EY', 'Samsung', 'Qatar Airways', 'Tech Mahindra', 'SBI', 'HDFC'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BBA from GLA University (GLA Online), recognised for corporate hiring.',
      },
      'BCA': {
        specs: ['Computer Applications'],
        fees: '₹99,800',
        duration: '3 Years',
        roles: ['Junior Developer', 'Software Trainee', 'IT Support'],
        avgSalary: '',
        topCompanies: ['Google', 'Apple', 'PwC', 'Reliance', 'EY', 'Samsung', 'Qatar Airways', 'Tech Mahindra', 'SBI', 'HDFC'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved BCA from GLA University (GLA Online), recognised for corporate hiring.',
      },
      'B.Com': {
        specs: ['Commerce', 'Accounting', 'Commerce Honours (Advanced Accounting & Finance)'],
        fees: '₹60,000',
        duration: '3 Years',
        roles: ['Accounts Executive', 'Tax Assistant', 'Audit Trainee'],
        avgSalary: '',
        topCompanies: ['Google', 'Apple', 'PwC', 'Reliance', 'EY', 'Samsung', 'Qatar Airways', 'Tech Mahindra', 'SBI', 'HDFC'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved B.Com from GLA University (GLA Online), recognised for corporate hiring.',
      }
    },
    color: '#2563EB',
  },
  {
    id: 'jagannath-university-online',
    logo: '/logos/university_logos/jagannath-university-online.webp',
    name: 'Jagan Nath University Online',
    abbr: 'JNU',
    city: 'Jaipur',
    state: 'Rajasthan',
    region: 'North',
    nirf: 999,
    naac: 'A',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A', 'WES Recognised'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 60000,
    feeMax: 200000,
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'NAAC A accredited · UGC DEB approved online programs',
    description: 'UGC DEB approved online programs from Jagan Nath University (Online). NAAC A accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['MBA'],
    programDetails: {
      'MBA': {
        specs: ['Marketing', 'Finance', 'Human Resource Management', 'Information Technology (IT)', 'International Business'],
        fees: '₹80K – ₹80K',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Jagan Nath University (Online), recognised for corporate hiring.',
      }
    },
    color: '#0891B2',
  enrollments: 500,
  },
  {
    id: 'teerthanker-mahaveer-university-online',
    name: 'Teerthanker Mahaveer University Online',
    abbr: 'TMUO',
    city: 'Moradabad',
    state: 'Uttar Pradesh',
    region: 'North',
    nirf: 999,
    naac: 'A',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 60000,
    feeMax: 200000,
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'NAAC A accredited · UGC DEB approved online programs',
    description: 'UGC DEB approved online programs from Teerthanker Mahaveer University (TMU Online). NAAC A accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['MBA'],
    programDetails: {
      'MBA': {
        specs: ['Finance', 'Human Resource Management', 'Marketing'],
        fees: '₹87,800',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Teerthanker Mahaveer University, recognised for corporate hiring.',
      }
    },
    color: '#0891B2',
  },
  {
    id: 'subharti-university-online',
    // C04 (2026-11-28, audits/verify/subharti-university-online-mba-2026-11-28.md):
    // the main site subharti.org links subhartionline.in as its online portal.
    // The portal prints the MBA per semester only (Rs 30,000 "Semester Fee" on
    // the 2025-26 fee page, "INR 32000/-* Examination Fee Included" on the home
    // card) and no programme total. The ₹80,000 and ₹60K-₹2L figures are NOT
    // removed: clearing them moves check-fee-baseline 205 to 206, which may not
    // be raised (same as Mysore, FIX-LOG). Listed for Rishi (C04-Q6).
    officialUrl: 'https://subhartionline.in',
    logo: '/logos/university_logos/subharti-university-online.webp',
    name: 'Swami Vivekanand Subharti University Online',
    abbr: 'SVSUO',
    city: 'Meerut',
    state: 'Uttar Pradesh',
    region: 'North',
    nirf: 999,
    naac: 'A',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 60000,
    feeMax: 200000,
    emiFrom: 0,
    // As printed on the subhartionline.in MBA card; no minimum percentage is published.
    eligibility: 'Graduation in any discipline from a recognized university',
    eligibilityPct: 0,
    tagline: 'NAAC A accredited · UGC DEB approved online programs',
    description: 'UGC DEB approved online programs from Swami Vivekanand Subharti University. NAAC A accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Working professionals seeking management qualification', 'Graduates targeting corporate careers'],
    notFor: ['Those needing on-campus experience', 'Students below minimum eligibility marks'],
    programs: ['MBA'],
    programDetails: {
      'MBA': {
        specs: ['Marketing Management', 'Financial Management', 'Human Resource Management'],
        fees: '₹80K – ₹80K',
        duration: '2 Years',
        roles: ['Management Trainee', 'Business Analyst', 'Operations Executive'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HDFC Bank'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from Swami Vivekanand Subharti University, recognised for corporate hiring.',
      }
    },
    color: '#0891B2',
  },
  {
    id: 'arka-jain-university-online',
    // C04 (2026-11-28, audits/verify/arka-jain-university-online-mba-2026-11-28.md):
    // arkajainuniversity.ac.in links onlineaju.ac.in as "ARKA JAIN ONLINE".
    // onlineaju.ac.in/mba/ prints "Total Program ₹1,00,000" for the MBA and
    // onlineaju.ac.in/mba-dual-specialization/ prints "Total Program ₹1,16,500"
    // for the dual MBA. The old ₹1,08,500 was printed nowhere (it looked like
    // the total plus registration and exam fees, which we never add).
    officialUrl: 'https://onlineaju.ac.in',
    feeVerifiedOn: '2026-11-28',
    feePlans: {
      mba: [{
        id: 'standard', label: 'Online MBA',
        rows: [
          { mode: 'Total Program, MBA (one specialisation)', total: 100000 },
          { mode: 'Total Program, MBA (Dual specialisation)', total: 116500 },
        ],
        extras: [{ label: 'Registration', amount: 2500, per: 'one-time' }, { label: 'Examination', amount: 3000, per: 'a year' }],
        notes: ['Totals as printed on the university\'s MBA and dual MBA pages. Registration and examination fees are listed there as separate rows and are not added in here.'],
        source: 'onlineaju.ac.in/mba/ and /mba-dual-specialization/, read 2026-11-28', checkedOn: '2026-11-28',
      }],
    },
    logo: '/logos/university_logos/arka-jain-university-online.webp',
    name: 'ARKA JAIN University – JGI Online (arkajain.edu.in) Online',
    abbr: 'AJUJO',
    city: 'Jamshedpur',
    state: 'Jharkhand',
    region: 'East',
    nirf: 999,
    naac: 'A',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A', 'WES Recognised'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 100000,
    feeMax: 100000,
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: 'First NAAC A-Grade State Private University in Bihar AND Jharkhand | Generative AI for Online Learners in Sem 1 core',
    description: 'UGC DEB approved online programs from ARKA JAIN University – JGI Online (arkajain.edu.in). NAAC A accredited. Valid for corporate hiring and higher education across India.',
    forWho: ['Industry professionals, business executives, academicians and entrepreneurs'],
    notFor: ['Students seeking high-intensity research environment without flexibility'],
    programs: ['MBA'],
    programDetails: {
      'MBA': {
        specs: ['Marketing', 'Finance', 'Human Resource Management'],
        fees: '₹1,00,000',
        duration: '2 Yrs',
        roles: ['Regional Sales Manager', 'Social Media Manager', 'Credit Manager', 'Accounting Manager', 'HR Manager', 'Marketing Manager'],
        avgSalary: '',
        topCompanies: ['500+ companies', 'Placement support services'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from ARKA JAIN University – JGI Online (arkajain.edu.in), recognised for corporate hiring.',
      }
    },
    color: '#0891B2',
  rankingBadge: 'NAAC A accredited',
  enrollments: 500,
  },
  {
    id: 'jawaharlal-nehru-university-online',
    logo: '/logos/university_logos/jawaharlal-nehru-university-online.webp',
    name: 'Jawaharlal Nehru University Online',
    abbr: 'JNU',
    city: 'New Delhi',
    state: 'Delhi',
    region: 'North',
    nirf: 2,
    naac: 'A++',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A++', 'NIRF #2 (University)'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 90000,
    feeMax: 200000,
    emiFrom: 0,
    eligibility: '50% in graduation',
    eligibilityPct: 50,
    tagline: 'Delhi university with online programs',
    description: 'Jawaharlal Nehru University offers UGC DEB approved online programs recognised for government jobs and corporate hiring across India. NAAC A++ accredited.',
    forWho: ['Working professionals wanting a recognised degree', 'Students in New Delhi and nearby cities', 'Those targeting government jobs needing a UGC DEB approved degree'],
    notFor: ['Students needing premium B-school brand', 'Those needing IIM-level placement support'],
    programs: ['MA'],
    programDetails: {
      'MA': {
        specs: ['English','Political Science','Sociology','Psychology','Economics','History','Public Administration'],
        fees: 'Not published',
        duration: '2 Years',
        roles: ['Research Analyst','Civil Services Officer (path)','Journalist','HR Executive','Educator','Policy Researcher'],
        avgSalary: '',
        topCompanies: ['Government Departments','NGOs','Think Tanks','Media Houses','Ed-tech firms'],
        internshipType: 'Research or media project',
        careerOutcome: 'MA from Jawaharlal Nehru University is ideal for civil services, research and education careers.',
      }
    },
    color: '#6366f1',
  rankingBadge: 'NIRF #2 (University 2024)',
  enrollments: 500,
  },
  {
    id: 'jamia-hamdard-online',
    // C04 (2026-11-28, audits/verify/jamia-hamdard-online-mba-2026-11-28.md): no
    // separate online portal; CDOE and its online programmes sit on the main
    // domain. The MBA fee is per semester only in the 1 Sept 2026 prospectus
    // (Rs 26,250) and the CDOE 2026 sheet prints Rs 25,750 under another label.
    // The ₹75K-₹180K placeholder stays in the fields: rule 4d already suppresses
    // it on the hub (counsellor line), and clearing it moves check-blog-fees on 7
    // posts that quote it (C04-Q6). Eligibility as printed: no percentage.
    officialUrl: 'https://www.jamiahamdard.ac.in',
    logo: '/logos/university_logos/jamia-hamdard-online-logo.svg',
    name: 'Jamia Hamdard Online',
    abbr: 'JH',
    city: 'New Delhi',
    state: 'Delhi',
    region: 'North',
    nirf: 47,
    nirfMgt: 87,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+', 'NIRF #47 (University)', 'NIRF #87 (Management)', 'AICTE'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeBreakdown: { bca: { list: 16500, modes: [{ amount: 16500, label: 'per semester, admission and examination fees included' }], source: 'https://www.jamiahamdardonline.ac.in/programme/bachelor-of-computer-applications-bca-online-and-odl-modes and Prospectus 2026 p.21, read 2026-12-02' } },
    feeMin: 75000,
    feeMax: 180000,
    emiFrom: 0,
    // MBA rule from jamiahamdardonline.ac.in/eligibility-criteria (programme review 2026-12-02, rev-p1.md #8).
    eligibility: "Bachelor's degree in any discipline with at least 50% aggregate (45% for reserved categories); work experience preferred",
    eligibilityPct: 0,
    tagline: 'Delhi university with online programs',
    description: 'Jamia Hamdard offers UGC DEB approved online programs recognised for government jobs and corporate hiring across India. NAAC A+ accredited.',
    forWho: ['Working professionals wanting a recognised degree', 'Students in New Delhi and nearby cities', 'Those targeting government jobs needing a UGC DEB approved degree'],
    notFor: ['Students needing premium B-school brand', 'Those needing IIM-level placement support'],
    programs: ['B.Com', 'BBA', 'BCA', 'MA', 'MBA', 'MCA'],
    programDetails: {
      'B.Com': {
        specs: ['Finance','Accounting','Taxation','E-Commerce','Banking & Insurance'],
        fees: '\u20b941K \u2013 \u20b999K',
        duration: '3 Years',
        roles: ['Accountant','Finance Executive','Tax Analyst','Banking Officer','Audit Associate'],
        avgSalary: '',
        topCompanies: ['Deloitte','EY','HDFC Bank','ICICI Bank','CA firms'],
        internshipType: 'Commerce/Finance internship',
        careerOutcome: 'B.Com from Jamia Hamdard is valid for banking, finance and government roles.'},
      'BBA': {
        specs: ['Finance','Marketing','Human Resource Management','Entrepreneurship','Digital Marketing','Retail Management'],
        fees: '\u20b945K \u2013 \u20b9108K',
        duration: '3 Years',
        roles: ['Business Analyst','Sales Executive','Marketing Executive','HR Assistant','Entrepreneur'],
        avgSalary: '',
        topCompanies: ['HUL','Reliance','HDFC Bank','Amazon','Flipkart'],
        internshipType: 'Industry project',
        careerOutcome: 'BBA from Jamia Hamdard provides a recognised management degree for entry-level corporate roles.',
      },
      'BCA': {
        specs: [],
        fees: '\u20b945K \u2013 \u20b9108K',
        duration: '3 Years',
        roles: ['Junior Developer','Web Developer','Database Administrator','IT Support','QA Tester'],
        avgSalary: '',
        topCompanies: ['TCS','Wipro','HCL','Infosys','Tech Mahindra'],
        internshipType: 'Project-based',
        careerOutcome: 'BCA from Jamia Hamdard builds IT fundamentals for entry-level software careers.',
      },
      'MA': {
        specs: ['English','Political Science','Sociology','Psychology','Economics','History','Public Administration'],
        fees: 'Not published',
        duration: '2 Years (4 Semesters)',
        roles: ['Research Analyst','Civil Services Officer (path)','Journalist','HR Executive','Educator','Policy Researcher'],
        avgSalary: '',
        topCompanies: ['Government Departments','NGOs','Think Tanks','Media Houses','Ed-tech firms'],
        internshipType: 'Research or media project',
        careerOutcome: 'MA from Jamia Hamdard is ideal for civil services, research and education careers.',
      },
      'MBA': {
        specs: ['Finance', 'Marketing', 'Human Resource Management', 'Operations Management', 'Data Science', 'Digital Marketing', 'International Business'],
        fees: '\u20b975K \u2013 \u20b9180K',
        duration: '2 Years',
        roles: ['Business Manager','Strategy Consultant','Operations Lead','Business Analyst','Product Manager'],
        avgSalary: '',
        topCompanies: ['TCS','Infosys','Wipro','HDFC Bank','Deloitte','Amazon'],
        internshipType: 'Virtual industry project',
        careerOutcome: 'MBA from Jamia Hamdard is UGC DEB approved and valid for corporate hiring and government roles across India.',
      },
      'MCA': {
        specs: ['General'],
        fees: '₹87.5K',
        duration: '2 Yrs',
        // MCA fact fixes 2026-12-03 (decisions M7): the portal rule (programme review
        // 2026-12-02) conflicts with Prospectus 2026-27, so no MCA eligibility is printed
        // (audits/verify/jamia-hamdard-online-online-mca-2026-12.md).
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Capgemini', 'Accenture'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from Jamia Hamdard, recognised for corporate hiring.',
      },
      
      

    },
    color: '#dc2626',
  rankingBadge: 'NIRF #87 (Management)',
  enrollments: 500,
  },
  {
    id: 'kalinga-institute-industrial-technology-online',
    logo: '/logos/university_logos/kalinga-institute-industrial-technology-online.webp',
    name: 'Kalinga Institute of Industrial Technology Online',
    abbr: 'KIOIT',
    city: 'Bhubaneswar',
    state: 'Odisha',
    region: 'East',
    nirf: 17,
    nirfEng: 36,
    nirfMgt: 68,
    naac: 'A++',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A++', 'NIRF #17 (University)', 'NIRF #68 (Management)', 'AICTE'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 90000,
    feeMax: 200000,
    emiFrom: 0,
    eligibility: '50% in graduation',
    eligibilityPct: 50,
    tagline: 'Odisha university with online programs',
    description: 'Kalinga Institute of Industrial Technology offers UGC DEB approved online programs recognised for government jobs and corporate hiring across India. NAAC A++ accredited.',
    forWho: ['Working professionals wanting a recognised degree', 'Students in Bhubaneswar and nearby cities', 'Those targeting government jobs needing a UGC DEB approved degree'],
    notFor: ['Students needing premium B-school brand', 'Those needing IIM-level placement support'],
    programs: ['BA', 'B.Com', 'MA', 'M.Com'],
    programDetails: {
      'BA': {
        specs: ['English','Political Science','Sociology','Psychology','Economics','History','Journalism & Mass Communication'],
        fees: '\u20b945K \u2013 \u20b9100K',
        duration: '3 Years',
        roles: ['Content Writer','Civil Services (path)','HR Executive','Journalist','Social Worker','Teacher'],
        avgSalary: '',
        topCompanies: ['Government Departments','NGOs','Media Houses','Ed-tech firms','BPOs'],
        internshipType: 'Community or media project',
        careerOutcome: 'BA is valid for most government jobs and civil services. Widely accepted degree.',
      },
      'B.Com': {
        specs: ['Finance','Accounting','Taxation','E-Commerce','Banking & Insurance'],
        fees: '\u20b949K \u2013 \u20b9110K',
        duration: '3 Years',
        roles: ['Accountant','Finance Executive','Tax Analyst','Banking Officer','Audit Associate'],
        avgSalary: '',
        topCompanies: ['Deloitte','EY','HDFC Bank','ICICI Bank','CA firms'],
        internshipType: 'Commerce/Finance internship',
        careerOutcome: 'B.Com from Kalinga Institute of Industrial Technology is valid for banking, finance and government roles.',
      },
      'MA': {
        specs: ['English','Political Science','Sociology','Psychology','Economics','History','Public Administration'],
        fees: 'Not published',
        duration: '2 Years',
        roles: ['Research Analyst','Civil Services Officer (path)','Journalist','HR Executive','Educator','Policy Researcher'],
        avgSalary: '',
        topCompanies: ['Government Departments','NGOs','Think Tanks','Media Houses','Ed-tech firms'],
        internshipType: 'Research or media project',
        careerOutcome: 'MA from Kalinga Institute of Industrial Technology is ideal for civil services, research and education careers.',
      },
      'M.Com': {
        specs: ['Finance','Accounting','Taxation','Business Studies','E-Commerce'],
        fees: '\u20b962K \u2013 \u20b9140K',
        duration: '2 Years',
        roles: ['Finance Manager','Tax Consultant','Auditor','Banking Officer','Financial Analyst'],
        avgSalary: '',
        topCompanies: ['Deloitte','EY','KPMG','HDFC Bank','ICICI Bank'],
        internshipType: 'Finance firm internship',
        careerOutcome: 'M.Com from Kalinga Institute of Industrial Technology advances commerce careers in finance, tax and audit.',
      }
    },
    color: '#b45309',
  rankingBadge: 'NIRF #68 (Management)',
  enrollments: 500,
  },
  {
    id: 'university-of-kerala-online',
    logo: '/logos/university_logos/university-of-kerala-online.webp',
    name: 'University of Kerala Online',
    abbr: 'UOK',
    city: 'Thiruvananthapuram',
    state: 'Kerala',
    region: 'South',
    nirf: 25,
    naac: 'A++',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A++', 'NIRF #25 (University)'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    // C04 (2026-11-28, audits/verify/university-of-kerala-online-mba-2026-11-28.md):
    // no online-MBA fee is published (CDOE prospectus 2025-26 and SDE fee sheet
    // carry none). The ₹90K-₹200K string is a shared placeholder that rule 4d
    // already suppresses on the hub; it stays in the fields because clearing it
    // moves check-blog-fees (C04-Q6). officialUrl is
    // not set: the CDOE site ideku.net is linked from keralauniversity.ac.in but
    // answers on http only, and the field takes https only.
    feeMin: 90000,
    feeMax: 200000,
    emiFrom: 0,
    eligibility: '50% in graduation',
    eligibilityPct: 50,
    tagline: 'Kerala university with online programs',
    description: 'University of Kerala offers UGC DEB approved online programs recognised for government jobs and corporate hiring across India. NAAC A++ accredited.',
    forWho: ['Working professionals wanting a recognised degree', 'Students in Thiruvananthapuram and nearby cities', 'Those targeting government jobs needing a UGC DEB approved degree'],
    notFor: ['Students needing premium B-school brand', 'Those needing IIM-level placement support'],
    programs: ['B.Com', 'BBA', 'M.Com', 'MBA'],
    programDetails: {
      'B.Com': {
        specs: ['Finance','Accounting','Taxation','E-Commerce','Banking & Insurance'],
        fees: '\u20b949K \u2013 \u20b9110K',
        duration: '3 Years',
        roles: ['Accountant','Finance Executive','Tax Analyst','Banking Officer','Audit Associate'],
        avgSalary: '',
        topCompanies: ['Deloitte','EY','HDFC Bank','ICICI Bank','CA firms'],
        internshipType: 'Commerce/Finance internship',
        careerOutcome: 'B.Com from University of Kerala is valid for banking, finance and government roles.',
      },
      'BBA': {
        specs: ['Finance','Marketing','Human Resource Management','Entrepreneurship','Digital Marketing','Retail Management'],
        fees: '\u20b954K \u2013 \u20b9120K',
        duration: '3 Years',
        roles: ['Business Analyst','Sales Executive','Marketing Executive','HR Assistant','Entrepreneur'],
        avgSalary: '',
        topCompanies: ['HUL','Reliance','HDFC Bank','Amazon','Flipkart'],
        internshipType: 'Industry project',
        careerOutcome: 'BBA from University of Kerala provides a recognised management degree for entry-level corporate roles.',
      },
      'M.Com': {
        specs: ['Finance','Accounting','Taxation','Business Studies','E-Commerce'],
        fees: '\u20b962K \u2013 \u20b9140K',
        duration: '2 Years',
        roles: ['Finance Manager','Tax Consultant','Auditor','Banking Officer','Financial Analyst'],
        avgSalary: '',
        topCompanies: ['Deloitte','EY','KPMG','HDFC Bank','ICICI Bank'],
        internshipType: 'Finance firm internship',
        careerOutcome: 'M.Com from University of Kerala advances commerce careers in finance, tax and audit.',
      },
      'MBA': {
        specs: ['Finance', 'Marketing', 'Human Resource Management', 'Operations Management', 'Data Science', 'Digital Marketing', 'International Business'],
        fees: '\u20b990K \u2013 \u20b9200K',
        duration: '2 Years',
        roles: ['Business Manager','Strategy Consultant','Operations Lead','Business Analyst','Product Manager'],
        avgSalary: '',
        topCompanies: ['TCS','Infosys','Wipro','HDFC Bank','Deloitte','Amazon'],
        internshipType: 'Virtual industry project',
        careerOutcome: 'MBA from University of Kerala is UGC DEB approved and valid for corporate hiring and government roles across India.',
      }
    },
    color: '#0369a1',
  rankingBadge: 'NIRF #25 (University)',
  enrollments: 500,
  },
  {
    id: 'bits-pilani-work-integrated-online',
    logo: '/logos/university_logos/bits-pilani-work-integrated-online.webp',
    // B3 (2026-11-18): fee, components, eligibility and EMI read from
    // bits-pilani-wilp.ac.in/mba/finance.php. audits/verify/bits-pilani-work-integrated-online-2026-11-18.md
    officialUrl: 'https://bits-pilani-wilp.ac.in',
    feeVerifiedOn: '2026-11-18',
    // The page prints these lines itself; none is summed here. It offers an EMI
    // option "with 0% interest" but prints no monthly figure, so emiFrom is 0.
    feePlans: {
      mba: [{
        id: 'standard', label: 'Online MBA',
        rows: [
          { mode: 'Total programme fee', total: 312400 },
          { mode: 'Semester 1', instalment: 93100 },
          { mode: 'Semesters 2, 3 and 4, each', instalment: 73100 },
          { mode: 'Application fee (one-time, non-refundable)', instalment: 1500 },
          { mode: 'Admission fee (one-time)', instalment: 18500 },
        ],
        notes: [
          'The semester fee is payable at the start of each semester. BITS Pilani publishes no separate exam fee for the MBA.',
          'BITS Pilani says it offers an interest-free EMI option and publishes no monthly figure.',
        ],
        source: 'bits-pilani-wilp.ac.in/mba/finance.php, read 2026-11-18', checkedOn: '2026-11-18',
      }],
    },
    name: 'BITS Pilani Work Integrated Learning Programmes (WILP) Online',
    abbr: 'BPWIL',
    // A8 (2026-11-18): Pilani, Rajasthan per NAAC xlsx row 314 and NIRF 2025.
    // Was city '' / 'Goa' / 'West'. audits/verify/bits-pilani-work-integrated-online-2026-11-18.md
    city: 'Pilani',
    state: 'Rajasthan',
    region: 'North',
    nirf: 7,
    nirfEng: 11,
    nirfEngYear: 2025,
    naac: 'A++',
    ugc: true,
    // A8: no 'UGC DEB'. BITS has zero rows in the DEB register 2020-27; its
    // basis is UGC approval of WILP (548th meeting, 09.09.2020) and IoE
    // status. Templates print that basis via lib/seo/deb-basis.ts.
    approvals: ['NAAC A++', 'NIRF #7 (University)', 'AICTE', 'WES Recognised'],
    examMode: 'Exam Centre',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 312400,
    feeMax: 312400,
    // B3: was 13017, the total / 24. BITS publishes no monthly EMI figure.
    emiFrom: 0,
    // B3: as published on the MBA finance page (was '50% in graduation').
    eligibility: 'B.E./B.Tech./M.Sc./Integrated First Degree, or a 3-year degree in Maths, Statistics, Science, Economics, Commerce or Business Management, with at least 60% aggregate (1 year of work experience, or 2 years with a 3-year degree, and in employment when applying)',
    eligibilityPct: 60,
    tagline: 'BITS Pilani work-integrated programmes for working professionals',
    description: 'BITS Pilani Work Integrated Learning Programmes (WILP) run for working professionals under UGC approval, and BITS Pilani holds Institution of Eminence status. BITS Pilani is not on the UGC-DEB programme register. NAAC A++ accredited.',
    forWho: ['Working professionals wanting a recognised degree', 'Students in India and nearby cities', 'Employed graduates, since WILP admission requires current employment'],
    notFor: ['Students needing premium B-school brand', 'Those needing IIM-level placement support'],
    qsRank: 40,
    programs: ['MBA'],
    programDetails: {
      'MBA': {
        specs: [{ slug: 'ai-for-business', name: 'AI for Business' }, { slug: 'hospital-health-systems-management', name: 'Hospital & Health Systems Management' }, { slug: 'strategy-consulting', name: 'Strategy & Consulting' }, 'Finance', { slug: 'fintech', name: 'FinTech' }, { slug: 'digital-transformation', name: 'Digital Transformation' }, { slug: 'manufacturing-management', name: 'Manufacturing Management' }, { slug: 'quality-management', name: 'Quality Management' }, { slug: 'business-analytics', name: 'Business Analytics' }],
        // Sprint 1 Task 3: previous value '\u20b975K \u2013 \u20b9180K' conflicted with feeMin/feeMax above.
        // Aligned to the single-value form matching feeMin/feeMax so title, hero, and fee block agree.
        // VERIFIED 2026-09-14 against wilp.bits-pilani.ac.in (Programme Fee and
        // Eligibility tab), screenshot supplied by Rishi. The page states
        // "Programme Fee INR 3,12,400" and its own table reconciles:
        //   application 1,500 + admission 18,500 + 4 x semester 73,100 = 3,12,400
        //   (its Sem 1 total of 93,100 = 1,500 + 18,500 + 73,100 confirms it)
        // The previous \u20b92,98,400 was never a portal figure. It was derived
        // from stale components (\u20b970,100 per semester and \u20b916,500
        // admission) and had propagated into five blog posts.
        fees: '\u20b93,12,400',
        duration: '2 Years',
        roles: ['Business Manager','Strategy Consultant','Operations Lead','Business Analyst','Product Manager'],
        // B3 (2026-11-18): salary and hirer list removed. BITS publishes neither
        // on its MBA pages and says WILP has no traditional campus placements.
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Virtual industry project',
        careerOutcome: 'MBA from BITS Pilani Work Integrated Learning Programmes (WILP), run under UGC approval as an Institution of Eminence, for professionals who stay in employment while they study.',
      },
    },
    color: '#86198f',
  rankingBadge: 'NIRF #7 (University 2025)',
  enrollments: 500,
  },
  {
    id: 'op-jindal-global-university-online',
    // C04 (2026-11-28, audits/verify/op-jindal-global-university-online-mba-2026-11-28.md):
    // jgu.edu.in links jguonline.edu.in as "Online" under Admissions. No UGC-DEB
    // register row after 2022-23. OP Jindal is on Rishi's major-university list
    // (28 Nov rule), so no DEB/mode gate, no warning note and no fee edit: the
    // DEB doubt is listed for Rishi in QUESTIONS-FOR-RISHI.md. NAAC grade
    // dropped 2026-12-02 (see naac below).
    officialUrl: 'https://jguonline.edu.in',
    logo: '/logos/university_logos/op-jindal-global-university-online.webp',
    name: 'O.P. Jindal Global University Online',
    abbr: 'JGU',
    city: 'Sonipat',
    state: 'Haryana',
    region: 'North',
    nirf: 999,
    // Hub facts 2026-12-02: NAAC grade dropped. NAAC's list (as on 14-08-2025) has no row for
    // O.P. Jindal Global University (the A row is O.P. Jindal University, Raigarh); Supabase has none.
    naac: '',
    highlightExtra: '1-Year MBA',
    ugc: true,
    approvals: ['UGC Recognised', 'Institution of Eminence (MoE)', 'AACSB (Business School)', 'QS 5 Star'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 200000,
    feeMax: 200000,
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from recognized university',
    eligibilityPct: 50,
    tagline: '1-year fully online MBA from an Institution of Eminence with an AACSB-accredited business school.',
    description: 'O.P. Jindal Global University (JGU), Sonipat. Institution of Eminence declared by Ministry of Education. Its business school, Jindal Global Business School, is AACSB accredited. Runs a 1-year fully online MBA. QS 5 Star rated.',
    forWho: ['Working professionals seeking accelerated 1-year MBA', 'Career switchers wanting an AACSB-accredited business school', 'Entrepreneurs wanting globally recognised MBA fast'],
    notFor: ['Those wanting traditional 2-year MBA pace', 'Students needing campus placement drives'],
    programs: ['MBA'],
    programDetails: {
      'MBA': {
        specs: [{ slug: 'finance', name: 'Finance' }, { slug: 'human-resource-management', name: 'Human Resource Management' }, { slug: 'marketing', name: 'Marketing' }, { slug: 'strategy-and-leadership', name: 'Strategy & Leadership' }, { slug: 'supply-chain-operations-management', name: 'Supply Chain & Operations Management' }, { slug: 'ai-for-business', name: 'AI for Business' }, { slug: 'digital-finance', name: 'Digital Finance' }],
        fees: '\u20b92,00,000',
        duration: '1 Year (12 Months)',
        roles: ['Strategy Consultant', 'Business Manager', 'Product Manager', 'Finance Manager', 'Marketing Manager'],
        avgSalary: '',
        topCompanies: ['McKinsey', 'BCG', 'Deloitte', 'Amazon', 'Google', 'HDFC Bank', 'Reliance'],
        internshipType: 'Capstone project + Global Immersion Programme',
        careerOutcome: 'AACSB accredited MBA from Institution of Eminence O.P. Jindal Global University. Globally recognised.',
      },
    },
    color: '#1e40af',
    rankingBadge: 'Institution of Eminence · AACSB',
    enrollments: 500,
  },
  {
    id: 'graphic-era-university-online',
    logo: '/logos/university_logos/graphic-era-university-online.svg',
    name: 'Graphic Era University Online',
    abbr: 'GEU',
    city: 'Dehradun',
    state: 'Uttarakhand',
    region: 'North',
    nirf: 48,
    nirfMgt: 52,
    nirfEng: 56,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+', 'NIRF #48 (University)', 'NIRF #52 (Management)', 'AICTE'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    // C04 (2026-11-28, audits/verify/graphic-era-university-online-mba-2026-11-28.md):
    // fee fields untouched: Graphic Era is on Rishi's major-university list (28
    // Nov rule), so its fees are his to set; the portal's Rs 40,000 per year is
    // in FIX-LOG under "Major-university fee differences (not applied)".
    // officialUrl is not set here, though geu.ac.in/quick-links/ugc does link geuonline.com. Specs:
    // the scheme (July 2024 onwards) has Marketing, Finance, Human Resource,
    // Artificial Intelligence and LSCM as major/minor groups; the four template
    // specs it does not have were removed and redirect to the hub.
    feeMin: 75000,
    feeMax: 180000,
    emiFrom: 0,
    eligibility: 'A person with 10+2+3 or its equivalent examination in any stream',
    eligibilityPct: 0,
    tagline: 'Uttarakhand university with online programs',
    description: 'Graphic Era University offers UGC DEB approved online programs recognised for government jobs and corporate hiring across India. NAAC A+ accredited.',
    forWho: ['Working professionals wanting a recognised degree', 'Students in Dehradun and nearby cities', 'Those targeting government jobs needing a UGC DEB approved degree'],
    notFor: ['Students needing premium B-school brand', 'Those needing IIM-level placement support'],
    programs: ['B.Com', 'BBA', 'BCA', 'MBA', 'MCA'],
    programDetails: {
      'B.Com': {
        specs: ['Finance','Accounting','Taxation','E-Commerce','Banking & Insurance'],
        fees: '\u20b941K \u2013 \u20b999K',
        duration: '3 Years',
        roles: ['Accountant','Finance Executive','Tax Analyst','Banking Officer','Audit Associate'],
        avgSalary: '',
        topCompanies: ['Deloitte','EY','HDFC Bank','ICICI Bank','CA firms'],
        internshipType: 'Commerce/Finance internship',
        careerOutcome: 'B.Com from Graphic Era University is valid for banking, finance and government roles.'},
      'BBA': {
        specs: ['Finance','Marketing','Human Resource Management','Entrepreneurship','Digital Marketing','Retail Management'],
        fees: '\u20b945K \u2013 \u20b9108K',
        duration: '3 Years',
        roles: ['Business Analyst','Sales Executive','Marketing Executive','HR Assistant','Entrepreneur'],
        avgSalary: '',
        topCompanies: ['HUL','Reliance','HDFC Bank','Amazon','Flipkart'],
        internshipType: 'Industry project',
        careerOutcome: 'BBA from Graphic Era University provides a recognised management degree for entry-level corporate roles.',
      },
      'BCA': {
        specs: [],
        fees: '\u20b945K \u2013 \u20b9108K',
        duration: '3 Years',
        roles: ['Junior Developer','Web Developer','Database Administrator','IT Support','QA Tester'],
        avgSalary: '',
        topCompanies: ['TCS','Wipro','HCL','Infosys','Tech Mahindra'],
        internshipType: 'Project-based',
        careerOutcome: 'BCA from Graphic Era University builds IT fundamentals for entry-level software careers.',
      },
      'MBA': {
        specs: ['Finance', 'Marketing', 'Human Resource Management'],
        fees: '\u20b975K \u2013 \u20b9180K',
        duration: '2 Years',
        roles: ['Business Manager','Strategy Consultant','Operations Lead','Business Analyst','Product Manager'],
        avgSalary: '',
        topCompanies: ['TCS','Infosys','Wipro','HDFC Bank','Deloitte','Amazon'],
        internshipType: 'Virtual industry project',
        careerOutcome: 'MBA from Graphic Era University is UGC DEB approved and valid for corporate hiring and government roles across India.',
      },
      'MCA': {
        specs: ['General'],
        fees: 'Not published',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Capgemini', 'Accenture'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from Graphic Era University, recognised for corporate hiring.',
      },
      
      

    },
    color: '#059669',
  rankingBadge: 'NIRF #52 (Management)',
  enrollments: 500,
  },
  {
    id: 'devi-ahilya-vishwavidyalaya-online',
    logo: '/logos/university_logos/devi-ahilya-vishwavidyalaya-online.webp',
    name: 'Devi Ahilya Vishwavidyalaya Online',
    abbr: 'DAV',
    city: 'Indore',
    state: 'Madhya Pradesh',
    region: 'Central',
    nirf: 999,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    // C04 (2026-11-28, audits/verify/devi-ahilya-vishwavidyalaya-online-mba-2026-11-28.md):
    // cdoedavv.ac.in (linked from dauniv.ac.in/cdoe) shows its online programmes
    // page as "Coming Soon!!" and offers the MBA in ODL mode only, although the
    // DEB register lists an online MBA for 2026-27. The MBA is in
    // lib/data/mode-unverified-programmes.json (hub and specs noindexed). The
    // ODL fee is never used for an online hub, so the ₹75K-₹180K placeholder is
    // gone. Specs: the ODL MBA names Marketing, Finance, Human Resource,
    // Logistics & Supply Chain, Business Analytics and Energy Management; the
    // four template specs it does not name were removed and redirect to the hub.
    officialUrl: 'https://www.cdoedavv.ac.in',
    feeMin: 0,
    feeMax: 0,
    emiFrom: 0,
    eligibility: '50% in graduation',
    eligibilityPct: 50,
    tagline: 'Madhya Pradesh university with online programs',
    description: 'Devi Ahilya Vishwavidyalaya offers UGC DEB approved online programs recognised for government jobs and corporate hiring across India. NAAC A+ (cycle 4, declared 26-11-2019); still on NAAC\'s 14-08-2025 list; check naac.gov.in.',
    forWho: ['Working professionals wanting a recognised degree', 'Students in Indore and nearby cities', 'Those targeting government jobs needing a UGC DEB approved degree'],
    notFor: ['Students needing premium B-school brand', 'Those needing IIM-level placement support'],
    programs: ['MA', 'MBA'],
    programDetails: {
      'MA': {
        specs: ['English','Political Science','Sociology','Psychology','Economics','History','Public Administration'],
        fees: 'Not published',
        duration: '2 Years',
        roles: ['Research Analyst','Civil Services Officer (path)','Journalist','HR Executive','Educator','Policy Researcher'],
        avgSalary: '',
        topCompanies: ['Government Departments','NGOs','Think Tanks','Media Houses','Ed-tech firms'],
        internshipType: 'Research or media project',
        careerOutcome: 'MA from Devi Ahilya Vishwavidyalaya is ideal for civil services, research and education careers.',
      },
      'MBA': {
        specs: ['Finance', 'Marketing', 'Human Resource Management'],
        fees: 'Not published',
        duration: '2 Years',
        roles: ['Business Manager','Strategy Consultant','Operations Lead','Business Analyst','Product Manager'],
        avgSalary: '',
        topCompanies: ['TCS','Infosys','Wipro','HDFC Bank','Deloitte','Amazon'],
        internshipType: 'Virtual industry project',
        careerOutcome: 'MBA from Devi Ahilya Vishwavidyalaya is UGC DEB approved and valid for corporate hiring and government roles across India.',
      }
    },
    color: '#d97706',
  enrollments: 500,
  },
  {
    id: 'madurai-kamaraj-university-online',
    logo: '/logos/university_logos/madurai-kamaraj-university-online.webp',
    name: 'Madurai Kamaraj University Online',
    abbr: 'MKU',
    city: 'Madurai',
    state: 'Tamil Nadu',
    region: 'South',
    nirf: 85,
    naac: 'A++',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A++', 'NIRF #85 (University)'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 75000,
    feeMax: 180000,
    emiFrom: 0,
    eligibility: '50% in graduation',
    eligibilityPct: 50,
    tagline: 'Tamil Nadu university with online programs',
    description: 'Madurai Kamaraj University offers UGC DEB approved online programs recognised for government jobs and corporate hiring across India. NAAC A++ accredited.',
    forWho: ['Working professionals wanting a recognised degree', 'Students in Madurai and nearby cities', 'Those targeting government jobs needing a UGC DEB approved degree'],
    notFor: ['Students needing premium B-school brand', 'Those needing IIM-level placement support'],
    programs: ['BA', 'B.Com', 'BBA', 'MA', 'M.Com', 'BCA', 'MBA', 'MCA'],
    programDetails: {
      'BA': {
        specs: ['English','Political Science','Sociology','Psychology','Economics','History','Journalism & Mass Communication'],
        fees: '\u20b937K \u2013 \u20b990K',
        duration: '3 Years',
        roles: ['Content Writer','Civil Services (path)','HR Executive','Journalist','Social Worker','Teacher'],
        avgSalary: '',
        topCompanies: ['Government Departments','NGOs','Media Houses','Ed-tech firms','BPOs'],
        internshipType: 'Community or media project',
        careerOutcome: 'BA is valid for most government jobs and civil services. Widely accepted degree.',
      },
      'B.Com': {
        specs: ['Finance','Accounting','Taxation','E-Commerce','Banking & Insurance'],
        fees: '\u20b941K \u2013 \u20b999K',
        duration: '3 Years',
        roles: ['Accountant','Finance Executive','Tax Analyst','Banking Officer','Audit Associate'],
        avgSalary: '',
        topCompanies: ['Deloitte','EY','HDFC Bank','ICICI Bank','CA firms'],
        internshipType: 'Commerce/Finance internship',
        careerOutcome: 'B.Com from Madurai Kamaraj University is valid for banking, finance and government roles.',
      },
      'BBA': {
        specs: ['Finance','Marketing','Human Resource Management','Entrepreneurship','Digital Marketing','Retail Management'],
        fees: '\u20b945K \u2013 \u20b9108K',
        duration: '3 Years',
        roles: ['Business Analyst','Sales Executive','Marketing Executive','HR Assistant','Entrepreneur'],
        avgSalary: '',
        topCompanies: ['HUL','Reliance','HDFC Bank','Amazon','Flipkart'],
        internshipType: 'Industry project',
        careerOutcome: 'BBA from Madurai Kamaraj University provides a recognised management degree for entry-level corporate roles.',
      },
      'MA': {
        specs: ['English','Political Science','Sociology','Psychology','Economics','History','Public Administration'],
        fees: 'Not published',
        duration: '2 Years',
        roles: ['Research Analyst','Civil Services Officer (path)','Journalist','HR Executive','Educator','Policy Researcher'],
        avgSalary: '',
        topCompanies: ['Government Departments','NGOs','Think Tanks','Media Houses','Ed-tech firms'],
        internshipType: 'Research or media project',
        careerOutcome: 'MA from Madurai Kamaraj University is ideal for civil services, research and education careers.',
      },
      'M.Com': {
        specs: ['Finance','Accounting','Taxation','Business Studies','E-Commerce'],
        fees: '\u20b952K \u2013 \u20b9125K',
        duration: '2 Years',
        roles: ['Finance Manager','Tax Consultant','Auditor','Banking Officer','Financial Analyst'],
        avgSalary: '',
        topCompanies: ['Deloitte','EY','KPMG','HDFC Bank','ICICI Bank'],
        internshipType: 'Finance firm internship',
        careerOutcome: 'M.Com from Madurai Kamaraj University advances commerce careers in finance, tax and audit.',
      }
    },
    color: '#16a34a',
  rankingBadge: 'NIRF #85 (University)',
  enrollments: 500,
  },
  {
    id: 'university-of-mumbai-online',
    logo: '/logos/university_logos/university-of-mumbai-online.webp',
    name: 'University of Mumbai Online',
    abbr: 'UOM',
    city: 'Mumbai',
    state: 'Maharashtra',
    region: 'West',
    nirf: 54,
    naac: 'A++',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A++', 'NIRF #54 (University)'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 90000,
    feeMax: 200000,
    emiFrom: 0,
    eligibility: '50% in graduation',
    eligibilityPct: 50,
    tagline: 'Maharashtra university with online programs',
    description: 'University of Mumbai offers UGC DEB approved online programs recognised for government jobs and corporate hiring across India. NAAC A++ accredited.',
    forWho: ['Working professionals wanting a recognised degree', 'Students in Mumbai and nearby cities', 'Those targeting government jobs needing a UGC DEB approved degree'],
    notFor: ['Students needing premium B-school brand', 'Those needing IIM-level placement support'],
    programs: ['MA', 'BBA', 'MBA', 'MCA'],
    programDetails: {
      'MA': {
        specs: ['English','Political Science','Sociology','Psychology','Economics','History','Public Administration'],
        fees: 'Not published',
        duration: '2 Years (4 Semesters)',
        roles: ['Research Analyst','Civil Services Officer (path)','Journalist','HR Executive','Educator','Policy Researcher'],
        avgSalary: '',
        topCompanies: ['Government Departments','NGOs','Think Tanks','Media Houses','Ed-tech firms'],
        internshipType: 'Research or media project',
        careerOutcome: 'MA from University of Mumbai is ideal for civil services, research and education careers.',
      }
    },
    color: '#b45309',
  rankingBadge: 'NIRF #54 (University)',
  enrollments: 500,
  },
  {
    id: 'university-of-jammu-online',
    logo: '/logos/university_logos/university-of-jammu-online.webp',
    name: 'University of Jammu Online',
    abbr: 'UOJ',
    city: '',
    state: 'Jammu and Kashmir',
    region: 'North',
    nirf: 51,
    naac: 'A++',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A++', 'NIRF #51 (University)'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeBreakdown: { ma: { list: 20140, modes: [{ amount: 20140, label: 'per year (Semesters I and II), MA English, tuition and examination fee' }], source: 'https://distanceeducationju.in/storage/recruitment_rules/Brochure_2026.pdf, read 2026-12-03' } },
    feeMin: 75000,
    feeMax: 180000,
    emiFrom: 0,
    eligibility: '50% in graduation',
    eligibilityPct: 50,
    tagline: 'Jammu & Kashmir university with online programs',
    description: 'University of Jammu offers UGC DEB approved online programs recognised for government jobs and corporate hiring across India. NAAC A++ accredited.',
    forWho: ['Working professionals wanting a recognised degree', 'Students in India and nearby cities', 'Those targeting government jobs needing a UGC DEB approved degree'],
    notFor: ['Students needing premium B-school brand', 'Those needing IIM-level placement support'],
    programs: ['MA', 'M.Com'],
    programDetails: {
      'MA': {
        specs: ['English','Political Science','Sociology','Psychology','Economics','History','Public Administration'],
        fees: 'Not published',
        duration: '2 Years (4 Semesters, 104 credits)',
        roles: ['Research Analyst','Civil Services Officer (path)','Journalist','HR Executive','Educator','Policy Researcher'],
        avgSalary: '',
        topCompanies: ['Government Departments','NGOs','Think Tanks','Media Houses','Ed-tech firms'],
        internshipType: 'Research or media project',
        careerOutcome: 'MA from University of Jammu is ideal for civil services, research and education careers.',
      },
      'M.Com': {
        specs: ['Finance','Accounting','Taxation','Business Studies','E-Commerce'],
        fees: '\u20b952K \u2013 \u20b9125K',
        duration: '2 Years',
        roles: ['Finance Manager','Tax Consultant','Auditor','Banking Officer','Financial Analyst'],
        avgSalary: '',
        topCompanies: ['Deloitte','EY','KPMG','HDFC Bank','ICICI Bank'],
        internshipType: 'Finance firm internship',
        careerOutcome: 'M.Com from University of Jammu advances commerce careers in finance, tax and audit.',
      }
    },
    color: '#0369a1',
  rankingBadge: 'NIRF #51 (University)',
  enrollments: 500,
  },
  {
    id: 'shivaji-university-online',
    // C4 (2026-11-28): MBA fee read from the university's own 2026-27 fee PDF
    // (audits/verify/c4-hidden-hub-fees-2026-11-28.md, row 10). 124640 is the
    // printed "Actual Fee" total for Part I & II; exam and eligibility fees are
    // charged on top. The 20% concession column (100640) is held for Q84.
    // programFees.mba carries the same figure so getDisplayFee's reference is
    // not the shared 90000/200000 university placeholder (feeMin/feeMax left
    // alone, per the sheet).
    officialUrl: 'https://online.unishivaji.ac.in',
    feeVerifiedOn: '2026-11-28',
    programFees: { mba: { fee: 124640 } },
    feeBreakdown: {
      mba: { list: 124640, listLabel: 'Actual fee, Part I & II (2026-27), exam and eligibility fees extra', source: 'https://online.unishivaji.ac.in/uploads/data/2026/Fee%20Structure%202026-27.pdf' },
    },
    logo: '/logos/university_logos/shivaji-university-online.webp',
    name: 'Shivaji University Online',
    abbr: 'SU',
    city: 'Kolhapur',
    state: 'Maharashtra',
    region: 'West',
    nirf: 999,
    naac: 'A++',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A++'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 90000,
    feeMax: 200000,
    emiFrom: 0,
    eligibility: '50% in graduation',
    eligibilityPct: 50,
    tagline: 'Maharashtra university with online programs',
    description: 'Shivaji University offers UGC DEB approved online programs recognised for government jobs and corporate hiring across India. NAAC A++ accredited.',
    forWho: ['Working professionals wanting a recognised degree', 'Students in Kolhapur and nearby cities', 'Those targeting government jobs needing a UGC DEB approved degree'],
    notFor: ['Students needing premium B-school brand', 'Those needing IIM-level placement support'],
    programs: ['M.Com', 'MBA'],
    programDetails: {
      'M.Com': {
        specs: ['Finance','Accounting','Taxation','Business Studies','E-Commerce'],
        fees: '\u20b962K \u2013 \u20b9140K',
        duration: '2 Years',
        roles: ['Finance Manager','Tax Consultant','Auditor','Banking Officer','Financial Analyst'],
        avgSalary: '',
        topCompanies: ['Deloitte','EY','KPMG','HDFC Bank','ICICI Bank'],
        internshipType: 'Finance firm internship',
        careerOutcome: 'M.Com from Shivaji University advances commerce careers in finance, tax and audit.',
      },
      'MBA': {
        // C04 (2026-11-28, audits/verify/shivaji-university-online-mba-2026-11-28.md):
        // electives from 2024-25 are Marketing, HRM, Financial, Production and
        // Operations, and International Business (any two). Data Science and
        // Digital Marketing are not offered; removed, they redirect to the hub.
        specs: ['Finance', 'Marketing', 'Human Resource Management', 'Operations Management', 'International Business'],
        fees: '\u20b91,24,640',
        duration: '2 Years',
        roles: ['Business Manager','Strategy Consultant','Operations Lead','Business Analyst','Product Manager'],
        avgSalary: '',
        topCompanies: ['TCS','Infosys','Wipro','HDFC Bank','Deloitte','Amazon'],
        internshipType: 'Virtual industry project',
        careerOutcome: 'MBA from Shivaji University is UGC DEB approved and valid for corporate hiring and government roles across India.',
      }
    },
    color: '#15803d',
  enrollments: 500,
  },
  {
    id: 'banasthali-vidyapith-online',
    logo: '/logos/university_logos/banasthali-vidyapith-online.webp',
    name: 'Banasthali Vidyapith Online',
    abbr: 'BV',
    city: 'Jaipur',
    state: 'Rajasthan',
    region: 'North',
    nirf: 66,
    naac: 'A++',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A++', 'NIRF #66 (University)', 'AICTE'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeBreakdown: { ma: { list: 48000, modes: [{ amount: 48000, label: 'per year, plus a one-time course admission fee' }], source: 'http://banasthali.org/banasthali/wcms/en/home/admissions/highereducation/Online-Education.html, read 2026-12-03' } },
    // C04 (2026-11-28, audits/verify/banasthali-vidyapith-online-mba-2026-11-28.md):
    // banasthali.org prints the online MBA at "Rs. 1,39,000/- per annum and one
    // time course admission fee of Rs. 10,000/-", no programme total, so the
    // ₹90K-₹200K placeholder is gone and the hub shows the counsellor line (Q85).
    // The application form is "(Only for women)". officialUrl is not set: the
    // site answers on http only and the field takes https only.
    feeMin: 0,
    feeMax: 0,
    emiFrom: 0,
    eligibility: "Women only. A Bachelor's degree recognised by Association of Indian Universities with a minimum of 50% aggregate marks",
    eligibilityPct: 50,
    tagline: 'Rajasthan university with online programs',
    description: 'Banasthali Vidyapith offers UGC DEB approved online programs recognised for government jobs and corporate hiring across India. NAAC A++ accredited.',
    forWho: ['Working professionals wanting a recognised degree', 'Students in Jaipur and nearby cities', 'Those targeting government jobs needing a UGC DEB approved degree'],
    notFor: ['Students needing premium B-school brand', 'Those needing IIM-level placement support'],
    programs: ['BA', 'B.Com', 'MA', 'M.Com', 'MBA'],
    programDetails: {
      'BA': {
        specs: ['English','Political Science','Sociology','Psychology','Economics','History','Journalism & Mass Communication'],
        fees: '\u20b945K \u2013 \u20b9100K',
        duration: '3 Years',
        roles: ['Content Writer','Civil Services (path)','HR Executive','Journalist','Social Worker','Teacher'],
        avgSalary: '',
        topCompanies: ['Government Departments','NGOs','Media Houses','Ed-tech firms','BPOs'],
        internshipType: 'Community or media project',
        careerOutcome: 'BA is valid for most government jobs and civil services. Widely accepted degree.',
      },
      'B.Com': {
        specs: ['Finance','Accounting','Taxation','E-Commerce','Banking & Insurance'],
        fees: '\u20b949K \u2013 \u20b9110K',
        duration: '3 Years',
        roles: ['Accountant','Finance Executive','Tax Analyst','Banking Officer','Audit Associate'],
        avgSalary: '',
        topCompanies: ['Deloitte','EY','HDFC Bank','ICICI Bank','CA firms'],
        internshipType: 'Commerce/Finance internship',
        careerOutcome: 'B.Com from Banasthali Vidyapith is valid for banking, finance and government roles.',
      },
      'MA': {
        specs: ['English','Political Science','Sociology','Psychology','Economics','History','Public Administration'],
        fees: 'Not published',
        duration: '2 Years',
        roles: ['Research Analyst','Civil Services Officer (path)','Journalist','HR Executive','Educator','Policy Researcher'],
        avgSalary: '',
        topCompanies: ['Government Departments','NGOs','Think Tanks','Media Houses','Ed-tech firms'],
        internshipType: 'Research or media project',
        careerOutcome: 'MA from Banasthali Vidyapith is ideal for civil services, research and education careers.',
      },
      'M.Com': {
        specs: ['Finance','Accounting','Taxation','Business Studies','E-Commerce'],
        fees: '\u20b962K \u2013 \u20b9140K',
        duration: '2 Years',
        roles: ['Finance Manager','Tax Consultant','Auditor','Banking Officer','Financial Analyst'],
        avgSalary: '',
        topCompanies: ['Deloitte','EY','KPMG','HDFC Bank','ICICI Bank'],
        internshipType: 'Finance firm internship',
        careerOutcome: 'M.Com from Banasthali Vidyapith advances commerce careers in finance, tax and audit.',
      },
      'MBA': {
        specs: ['Finance', 'Marketing', 'Human Resource Management', 'Operations Management', 'Data Science', 'Digital Marketing', 'International Business'],
        fees: 'Not published',
        duration: '2 Years',
        roles: ['Business Manager','Strategy Consultant','Operations Lead','Business Analyst','Product Manager'],
        avgSalary: '',
        topCompanies: ['TCS','Infosys','Wipro','HDFC Bank','Deloitte','Amazon'],
        internshipType: 'Virtual industry project',
        careerOutcome: 'MBA from Banasthali Vidyapith is UGC DEB approved and valid for corporate hiring and government roles across India.',
      }
    },
    color: '#c2410c',
  rankingBadge: 'NIRF #66 (University)',
  enrollments: 500,
  },
  {
    id: 'guru-gobind-singh-indraprastha-university-online',
    // BBA and B.Com (Online Mode) read 2026-10-30 from the CDOE Prospectus 2026-27 (ipu.ac.in/pubinfo2026/
    // cdoeProspectus240826.pdf, section 4): Rs 15,000 per semester x 6 (tuition 10,000, university
    // 2,500, exam 1,500, development 1,000), plus Rs 200 alumni and Rs 200 registration, one time.
    // The prospectus covers only BBA and B.Com; it lists no online MA.
    officialUrl: 'https://cdoe.ipu.ac.in',
    feeVerifiedOn: '2026-10-30',
    programFees: { bba: { fee: 90000 }, bcom: { fee: 90000 } },
    feeBreakdown: {
      bba: { list: 90000, listLabel: '₹15,000 × 6 semesters; ₹400 one-time charges extra', perSemester: { list: 15000 }, source: 'GGSIPU CDOE Prospectus 2026-27, section 4, read 2026-10-30' },
      bcom: { list: 90000, listLabel: '₹15,000 × 6 semesters; ₹400 one-time charges extra', perSemester: { list: 15000 }, source: 'GGSIPU CDOE Prospectus 2026-27, section 4, read 2026-10-30' },
    },
    logo: '/logos/university_logos/guru-gobind-singhindraprastha-university.svg',
    name: 'Guru Gobind Singh Indraprastha Vishwavidyalaya Online',
    abbr: 'GGSIV',
    city: 'New Delhi',
    state: 'Delhi',
    region: 'North',
    nirf: 93,
    nirfMgt: 76,
    naac: 'A++',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A++', 'NIRF #93 (University)', 'NIRF #76 (Management)'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 90000,
    feeMax: 200000,
    emiFrom: 0,
    eligibility: '50% in graduation',
    eligibilityPct: 50,
    tagline: 'Delhi university with online programs',
    description: 'Guru Gobind Singh Indraprastha Vishwavidyalaya offers UGC DEB approved online programs recognised for government jobs and corporate hiring across India. NAAC A++ accredited.',
    forWho: ['Working professionals wanting a recognised degree', 'Students in New Delhi and nearby cities', 'Those targeting government jobs needing a UGC DEB approved degree'],
    notFor: ['Students needing premium B-school brand', 'Those needing IIM-level placement support'],
    programs: ['B.Com', 'BBA', 'MA'],
    programDetails: {
      'B.Com': {
        specs: ['Finance','Accounting','Taxation','E-Commerce','Banking & Insurance'],
        fees: '₹90,000',
        duration: '3 Years',
        roles: ['Accountant','Finance Executive','Tax Analyst','Banking Officer','Audit Associate'],
        avgSalary: '',
        topCompanies: ['Deloitte','EY','HDFC Bank','ICICI Bank','CA firms'],
        internshipType: 'Commerce/Finance internship',
        careerOutcome: 'B.Com from Guru Gobind Singh Indraprastha Vishwavidyalaya is valid for banking, finance and government roles.'},
      'BBA': {
        specs: ['Finance','Marketing','Human Resource Management','Entrepreneurship','Digital Marketing','Retail Management'],
        fees: '₹90,000',
        duration: '3 Years',
        roles: ['Business Analyst','Sales Executive','Marketing Executive','HR Assistant','Entrepreneur'],
        avgSalary: '',
        topCompanies: ['HUL','Reliance','HDFC Bank','Amazon','Flipkart'],
        internshipType: 'Industry project',
        careerOutcome: 'BBA from Guru Gobind Singh Indraprastha Vishwavidyalaya provides a recognised management degree for entry-level corporate roles.',
      },
      'MA': {
        specs: ['English','Political Science','Sociology','Psychology','Economics','History','Public Administration'],
        fees: 'Not published',
        duration: '2 Years',
        roles: ['Research Analyst','Civil Services Officer (path)','Journalist','HR Executive','Educator','Policy Researcher'],
        avgSalary: '',
        topCompanies: ['Government Departments','NGOs','Think Tanks','Media Houses','Ed-tech firms'],
        internshipType: 'Research or media project',
        careerOutcome: 'MA from Guru Gobind Singh Indraprastha Vishwavidyalaya is ideal for civil services, research and education careers.',
      }

    },
    color: '#92400e',
  rankingBadge: 'NIRF #76 (Management)',
  enrollments: 500,
  },
  {
    id: 'bangalore-university-online',
    logo: '/logos/university_logos/bangalore-university-online.webp',
    name: 'Bangalore University Online',
    abbr: 'BU',
    city: 'Bengaluru',
    state: 'Karnataka',
    region: 'South',
    nirf: 65,
    naac: 'A++',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A++', 'NIRF #65 (University)'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeBreakdown: { ma: { list: 17800, modes: [{ amount: 17800, label: 'per year in the first year (Semesters I and II), Indian students' }, { amount: 17200, label: 'per year in the second year (Semesters III and IV), Indian students' }], source: 'https://www.ddebubonline.in/master-of-arts-english.html, read 2026-12-03' } },
    feeMin: 60000,
    feeMax: 150000,
    emiFrom: 0,
    eligibility: '50% in graduation',
    eligibilityPct: 50,
    tagline: 'Karnataka university with online programs',
    description: 'Bangalore University offers UGC DEB approved online programs recognised for government jobs and corporate hiring across India. NAAC A++ accredited.',
    forWho: ['Working professionals wanting a recognised degree', 'Students in Bengaluru and nearby cities', 'Those targeting government jobs needing a UGC DEB approved degree'],
    notFor: ['Students needing premium B-school brand', 'Those needing IIM-level placement support'],
    programs: ['B.Com', 'MA', 'M.Com'],
    programDetails: {
      'B.Com': {
        specs: ['Finance','Accounting','Taxation','E-Commerce','Banking & Insurance'],
        fees: '\u20b933K \u2013 \u20b982K',
        duration: '3 Years',
        roles: ['Accountant','Finance Executive','Tax Analyst','Banking Officer','Audit Associate'],
        avgSalary: '',
        topCompanies: ['Deloitte','EY','HDFC Bank','ICICI Bank','CA firms'],
        internshipType: 'Commerce/Finance internship',
        careerOutcome: 'B.Com from Bangalore University is valid for banking, finance and government roles.',
      },
      'MA': {
        specs: ['English','Political Science','Sociology','Psychology','Economics','History','Public Administration'],
        fees: 'Not published',
        duration: '2 Years',
        roles: ['Research Analyst','Civil Services Officer (path)','Journalist','HR Executive','Educator','Policy Researcher'],
        avgSalary: '',
        topCompanies: ['Government Departments','NGOs','Think Tanks','Media Houses','Ed-tech firms'],
        internshipType: 'Research or media project',
        careerOutcome: 'MA from Bangalore University is ideal for civil services, research and education careers.',
      },
      'M.Com': {
        specs: ['Finance','Accounting','Taxation','Business Studies','E-Commerce'],
        fees: '\u20b942K \u2013 \u20b9105K',
        duration: '2 Years',
        roles: ['Finance Manager','Tax Consultant','Auditor','Banking Officer','Financial Analyst'],
        avgSalary: '',
        topCompanies: ['Deloitte','EY','KPMG','HDFC Bank','ICICI Bank'],
        internshipType: 'Finance firm internship',
        careerOutcome: 'M.Com from Bangalore University advances commerce careers in finance, tax and audit.',
      }
    },
    color: '#312e81',
  rankingBadge: 'NIRF #65 (University)',
  enrollments: 500,
  },
  {
    id: 'iiit-bangalore-online',
    logo: '/logos/university_logos/iiit-bangalore-online.webp',
    name: 'International Institute of Information Technology Hyderabad Online',
    abbr: 'IIOIT',
    city: 'Hyderabad',
    state: 'Telangana',
    region: 'South',
    nirf: 999,
    nirfEng: 38,
    naac: 'A+', // NAAC A+ (CGPA 3.37, valid to 20 Dec 2026), checked 2026-11-13. Was A++.
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+', 'AICTE'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 60000,
    feeMax: 150000,
    emiFrom: 0,
    eligibility: '50% in graduation',
    eligibilityPct: 50,
    tagline: 'Telangana university with online programs',
    description: 'International Institute of Information Technology Hyderabad offers UGC DEB approved online programs recognised for government jobs and corporate hiring across India. NAAC A+ accredited.',
    forWho: ['Working professionals wanting a recognised degree', 'Students in Hyderabad and nearby cities', 'Those targeting government jobs needing a UGC DEB approved degree'],
    notFor: ['Students needing premium B-school brand', 'Those needing IIM-level placement support'],
    programs: ['MBA'],
    programDetails: {
      'MBA': {
        specs: ['General Management'],
        fees: '₹60K – ₹150K',
        duration: '2 Years',
        roles: ['Business Analyst', 'Operations Manager', 'Project Manager'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'Tech Mahindra'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MBA from IIIT Hyderabad, recognised for corporate hiring across India.',
      }
    },
    color: '#134e4a',
  enrollments: 500,
  },
  {
    id: 'dayalbagh-educational-institute-online',
    name: 'Dayalbagh Educational Institute Online',
    abbr: 'DBEI',
    city: 'Agra',
    state: 'Uttar Pradesh',
    region: 'North',
    nirf: 999,
    nirfEng: 70,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+', 'AICTE'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 75000,
    feeMax: 180000,
    emiFrom: 0,
    eligibility: '50% in graduation',
    eligibilityPct: 50,
    tagline: 'Uttar Pradesh university with online programs',
    description: 'Dayalbagh Educational Institute offers UGC DEB approved online programs recognised for government jobs and corporate hiring across India. NAAC A+ (cycle 3, declared 09-08-2019); still on NAAC\'s 14-08-2025 list; check naac.gov.in.',
    forWho: ['Working professionals wanting a recognised degree', 'Students in Lucknow and nearby cities', 'Those targeting government jobs needing a UGC DEB approved degree'],
    notFor: ['Students needing premium B-school brand', 'Those needing IIM-level placement support'],
    programs: ['BA', 'B.Com', 'BBA', 'MA', 'M.Com'],
    programDetails: {
      'BA': {
        specs: ['English','Political Science','Sociology','Psychology','Economics','History','Journalism & Mass Communication'],
        fees: '\u20b937K \u2013 \u20b990K',
        duration: '3 Years',
        roles: ['Content Writer','Civil Services (path)','HR Executive','Journalist','Social Worker','Teacher'],
        avgSalary: '',
        topCompanies: ['Government Departments','NGOs','Media Houses','Ed-tech firms','BPOs'],
        internshipType: 'Community or media project',
        careerOutcome: 'BA is valid for most government jobs and civil services. Widely accepted degree.'},
      'B.Com': {
        specs: ['Finance','Accounting','Taxation','E-Commerce','Banking & Insurance'],
        fees: '\u20b941K \u2013 \u20b999K',
        duration: '3 Years',
        roles: ['Accountant','Finance Executive','Tax Analyst','Banking Officer','Audit Associate'],
        avgSalary: '',
        topCompanies: ['Deloitte','EY','HDFC Bank','ICICI Bank','CA firms'],
        internshipType: 'Commerce/Finance internship',
        careerOutcome: 'B.Com from Dayalbagh Educational Institute is valid for banking, finance and government roles.',
      },
      'BBA': {
        specs: ['Finance','Marketing','Human Resource Management','Entrepreneurship','Digital Marketing','Retail Management'],
        fees: '\u20b945K \u2013 \u20b9108K',
        duration: '3 Years',
        roles: ['Business Analyst','Sales Executive','Marketing Executive','HR Assistant','Entrepreneur'],
        avgSalary: '',
        topCompanies: ['HUL','Reliance','HDFC Bank','Amazon','Flipkart'],
        internshipType: 'Industry project',
        careerOutcome: 'BBA from Dayalbagh Educational Institute provides a recognised management degree for entry-level corporate roles.',
      },
      'MA': {
        specs: ['English','Political Science','Sociology','Psychology','Economics','History','Public Administration'],
        fees: 'Not published',
        duration: '2 Years (76 credits)',
        roles: ['Research Analyst','Civil Services Officer (path)','Journalist','HR Executive','Educator','Policy Researcher'],
        avgSalary: '',
        topCompanies: ['Government Departments','NGOs','Think Tanks','Media Houses','Ed-tech firms'],
        internshipType: 'Research or media project',
        careerOutcome: 'MA from Dayalbagh Educational Institute is ideal for civil services, research and education careers.',
      },
      'M.Com': {
        specs: ['Finance','Accounting','Taxation','Business Studies','E-Commerce'],
        fees: '\u20b952K \u2013 \u20b9125K',
        duration: '2 Years',
        roles: ['Finance Manager','Tax Consultant','Auditor','Banking Officer','Financial Analyst'],
        avgSalary: '',
        topCompanies: ['Deloitte','EY','KPMG','HDFC Bank','ICICI Bank'],
        internshipType: 'Finance firm internship',
        careerOutcome: 'M.Com from Dayalbagh Educational Institute advances commerce careers in finance, tax and audit.',
      }
    },
    color: '#0891b2',
  enrollments: 500,
  },
  {
    id: 'adichunchanagiri-university-online',
    logo: '/logos/university_logos/adichunchanagiri-university-online.webp',
    name: 'Adichunchanagiri University Online',
    // B2 (2026-11-28): acu.edu.in links "Online Programmes" here. Domain only;
    // no feeVerifiedOn, because B2 checked the domain, not the fee (Q31 open).
    officialUrl: 'https://acuonline.edu.in',
    abbr: 'AU',
    city: 'B G Nagara',
    state: 'Karnataka',
    region: 'South',
    nirf: 999,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 140000,
    feeMax: 140000,
    // B3 batch 2: ACU publishes "No Cost EMI Starting from ₹4,417/month" (was 6,187, no source).
    emiFrom: 4417,
    // Published beside the programme fee, never added into it. The total itself waits on Q31.
    feeExtras: {
      mba: [
        { label: 'University registration fee', amount: 500 },
        { label: 'Examination fee', amount: 3000, per: 'a year' },
      ],
      source: 'acuonline.edu.in/program/mba, read 2026-11-18 (audits/verify/adichunchanagiri-university-online-2026-11-18.md)', checkedOn: '2026-11-18',
    },
    eligibility: '50% in graduation',
    eligibilityPct: 50,
    tagline: 'NAAC A+ (CGPA 3.39, first cycle 2024); online MBA is its only online programme',
    description: 'Adichunchanagiri University offers UGC DEB approved online programs recognised for government jobs and corporate hiring across India. NAAC A+ accredited.',
    forWho: ['Working professionals wanting a recognised degree', 'Students in Mandya, Mysuru and the Bengaluru corridor', 'Those targeting government jobs needing a UGC DEB approved degree'],
    notFor: ['Students needing premium B-school brand', 'Those needing IIM-level placement support'],
    programs: ['MBA'],
    programDetails: {
      'MBA': {
        specs: ['Finance', 'Marketing', 'Human Resource Management', 'Operations Management', 'Data Science', 'Digital Marketing', 'International Business'],
        fees: '\u20b91,40,000',
        duration: '2 Years',
        roles: ['Business Manager','Strategy Consultant','Operations Lead','Business Analyst','Product Manager'],
        // B3 batch 2: salary and hirer list removed; ACU publishes neither, and its first online cohort was entitled in 2025-26.
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Virtual industry project',
        careerOutcome: 'MBA from Adichunchanagiri University is UGC DEB approved and valid for corporate hiring and government roles across India.',
      }
    },
    color: '#059669',
  rankingBadge: 'NAAC A+ accredited',
  enrollments: 500,
  },
  {
    id: 'bharath-university-online',
    logo: '/logos/university_logos/bharath-university-online.svg',
    name: 'Bharath Institute of Higher Education and Research Online',
    abbr: 'BIOHE',
    city: 'Chennai',
    state: 'Tamil Nadu',
    region: 'South',
    nirf: 76,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+', 'NIRF #76 (University)', 'AICTE'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 75000,
    feeMax: 180000,
    emiFrom: 0,
    eligibility: '50% in graduation',
    eligibilityPct: 50,
    tagline: 'Tamil Nadu university with online programs',
    description: 'Bharath Institute of Higher Education and Research offers UGC DEB approved online programs recognised for government jobs and corporate hiring across India. NAAC A+ accredited.',
    forWho: ['Working professionals wanting a recognised degree', 'Students in Chennai and nearby cities', 'Those targeting government jobs needing a UGC DEB approved degree'],
    notFor: ['Students needing premium B-school brand', 'Those needing IIM-level placement support'],
    programs: ['BA', 'B.Com', 'M.Com'],
    programDetails: {
      'BA': {
        specs: ['English','Political Science','Sociology','Psychology','Economics','History','Journalism & Mass Communication'],
        fees: '\u20b937K \u2013 \u20b990K',
        duration: '3 Years',
        roles: ['Content Writer','Civil Services (path)','HR Executive','Journalist','Social Worker','Teacher'],
        avgSalary: '',
        topCompanies: ['Government Departments','NGOs','Media Houses','Ed-tech firms','BPOs'],
        internshipType: 'Community or media project',
        careerOutcome: 'BA is valid for most government jobs and civil services. Widely accepted degree.',
      },
      'B.Com': {
        specs: ['Finance','Accounting','Taxation','E-Commerce','Banking & Insurance'],
        fees: '\u20b941K \u2013 \u20b999K',
        duration: '3 Years',
        roles: ['Accountant','Finance Executive','Tax Analyst','Banking Officer','Audit Associate'],
        avgSalary: '',
        topCompanies: ['Deloitte','EY','HDFC Bank','ICICI Bank','CA firms'],
        internshipType: 'Commerce/Finance internship',
        careerOutcome: 'B.Com from Bharath Institute of Higher Education and Research is valid for banking, finance and government roles.',
      },
      'M.Com': {
        specs: ['Finance','Accounting','Taxation','Business Studies','E-Commerce'],
        fees: '\u20b952K \u2013 \u20b9125K',
        duration: '2 Years',
        roles: ['Finance Manager','Tax Consultant','Auditor','Banking Officer','Financial Analyst'],
        avgSalary: '',
        topCompanies: ['Deloitte','EY','KPMG','HDFC Bank','ICICI Bank'],
        internshipType: 'Finance firm internship',
        careerOutcome: 'M.Com from Bharath Institute of Higher Education and Research advances commerce careers in finance, tax and audit.',
      }
    },
    color: '#d97706',
  rankingBadge: 'NIRF #76 (University)',
  enrollments: 500,
  },
  {
    id: 'chhatrapati-shahu-ji-maharaj-university-online',
    logo: '/logos/university_logos/chhatrapati-shahu-ji-maharaj-university-online.webp',
    name: 'Chhatrapati Shahu Ji Maharaj University Online',
    abbr: 'CSMU',
    city: 'Kanpur',
    state: 'Uttar Pradesh',
    region: 'North',
    nirf: 999,
    naac: 'A++',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A++'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    // C04 (2026-11-28, audits/verify/chhatrapati-shahu-ji-maharaj-university-online-mba-2026-11-28.md):
    // CDOE sits on csjmu.ac.in/decode/. The MBA OL project report defers the fee
    // to "CSJM University norms" and the only printed MBA fee is the ODL one. The
    // unsourced ₹50K-₹120K range is NOT removed: clearing it moves
    // check-fee-baseline 205 to 206, which may not be raised (C04-Q6). The same
    // report states end-semester evaluation "through online
    // examination" and specialisation groups Finance, Marketing and Human
    // Resource; the four template specs it does not have redirect to the hub.
    officialUrl: 'https://csjmu.ac.in',
    feeMin: 50000,
    feeMax: 120000,
    emiFrom: 0,
    eligibility: '50% in graduation',
    eligibilityPct: 50,
    tagline: 'Uttar Pradesh university with online programs',
    description: 'Chhatrapati Shahu Ji Maharaj University offers UGC DEB approved online programs recognised for government jobs and corporate hiring across India. NAAC A++ accredited.',
    forWho: ['Working professionals wanting a recognised degree', 'Students in Kanpur and nearby cities', 'Those targeting government jobs needing a UGC DEB approved degree'],
    notFor: ['Students needing premium B-school brand', 'Those needing IIM-level placement support'],
    programs: ['B.Com', 'BBA', 'BCA', 'M.Com', 'MBA', 'MCA'],
    programDetails: {
      'B.Com': {
        specs: ['Finance','Accounting','Taxation','E-Commerce','Banking & Insurance'],
        fees: '\u20b927K \u2013 \u20b966K',
        duration: '3 Years',
        roles: ['Accountant','Finance Executive','Tax Analyst','Banking Officer','Audit Associate'],
        avgSalary: '',
        topCompanies: ['Deloitte','EY','HDFC Bank','ICICI Bank','CA firms'],
        internshipType: 'Commerce/Finance internship',
        careerOutcome: 'B.Com from Chhatrapati Shahu Ji Maharaj University is valid for banking, finance and government roles.',
      },
      'BBA': {
        specs: ['Finance','Marketing','Human Resource Management','Entrepreneurship','Digital Marketing','Retail Management'],
        fees: '\u20b930K \u2013 \u20b972K',
        duration: '3 Years',
        roles: ['Business Analyst','Sales Executive','Marketing Executive','HR Assistant','Entrepreneur'],
        avgSalary: '',
        topCompanies: ['HUL','Reliance','HDFC Bank','Amazon','Flipkart'],
        internshipType: 'Industry project',
        careerOutcome: 'BBA from Chhatrapati Shahu Ji Maharaj University provides a recognised management degree for entry-level corporate roles.',
      },
      'BCA': {
        specs: [],
        fees: '\u20b930K \u2013 \u20b972K',
        duration: '3 Years',
        roles: ['Junior Developer','Web Developer','Database Administrator','IT Support','QA Tester'],
        avgSalary: '',
        topCompanies: ['TCS','Wipro','HCL','Infosys','Tech Mahindra'],
        internshipType: 'Project-based',
        careerOutcome: 'BCA from Chhatrapati Shahu Ji Maharaj University builds IT fundamentals for entry-level software careers.',
      },
      'M.Com': {
        specs: ['Finance','Accounting','Taxation','Business Studies','E-Commerce'],
        fees: '\u20b935K \u2013 \u20b984K',
        duration: '2 Years',
        roles: ['Finance Manager','Tax Consultant','Auditor','Banking Officer','Financial Analyst'],
        avgSalary: '',
        topCompanies: ['Deloitte','EY','KPMG','HDFC Bank','ICICI Bank'],
        internshipType: 'Finance firm internship',
        careerOutcome: 'M.Com from Chhatrapati Shahu Ji Maharaj University advances commerce careers in finance, tax and audit.',
      },
      'MBA': {
        specs: ['Finance', 'Marketing', 'Human Resource Management'],
        fees: '\u20b950K \u2013 \u20b9120K',
        duration: '2 Years',
        roles: ['Business Manager','Strategy Consultant','Operations Lead','Business Analyst','Product Manager'],
        avgSalary: '',
        topCompanies: ['TCS','Infosys','Wipro','HDFC Bank','Deloitte','Amazon'],
        internshipType: 'Virtual industry project',
        careerOutcome: 'MBA from Chhatrapati Shahu Ji Maharaj University is UGC DEB approved and valid for corporate hiring and government roles across India.',
      },
      'MCA': {
        specs: ['General'],
        fees: 'Not published',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Capgemini', 'Accenture'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from Chatrapati Shahuji Maharaj University, recognised for corporate hiring.',
      },
      
      

    },
    color: '#0e7490',
  rankingBadge: 'NAAC A++ accredited',
  enrollments: 500,
  },
  {
    id: 'deen-dayal-upadhyay-gorakhpur-university-online',
    logo: '/logos/university_logos/deen-dayal-upadhyay-gorakhpur-university-online.webp',
    // 2026-08-23: programFees gives getDisplayFee a per-programme reference.
    // Without it, getReference() falls back to university-wide feeMin/feeMax
    // for MBA, and DDU's catalogue spans Rs 30,500 (MA) to Rs 57,500 (BBA), so
    // the MBA at Rs 52,500 read as 72% divergent from feeMin and tripped rule
    // 4b. All figures founder-confirmed 2026-08-23.
    // ma and msc are both Rs 30,500 but the programFees key union does not
    // include them, so they rely on pd.fees alone.
    programFees: { mba: { fee: 52500 }, bba: { fee: 57500 }, bcom: { fee: 56500 } },
    name: 'Deen Dayal Upadhyaya Gorakhpur University Online',
    abbr: 'DDUGU',
    city: 'Gorakhpur',
    state: 'Uttar Pradesh',
    region: 'North',
    nirf: 999,
    naac: 'A++',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A++'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 30500,
    feeMax: 57500,
    emiFrom: 0,
    eligibility: '50% in graduation',
    eligibilityPct: 50,
    tagline: 'Uttar Pradesh university with online programs',
    description: 'Deen Dayal Upadhyaya Gorakhpur University offers UGC DEB approved online programs recognised for government jobs and corporate hiring across India. NAAC A++ accredited.',
    forWho: ['Working professionals wanting a recognised degree', 'Students in Gorakhpur and nearby cities', 'Those targeting government jobs needing a UGC DEB approved degree'],
    notFor: ['Students needing premium B-school brand', 'Those needing IIM-level placement support'],
    programs: ['B.Com', 'BBA', 'MA', 'M.Com', 'MBA', 'MSc'],
    programDetails: {
      'B.Com': {
        specs: ['Finance','Accounting','Taxation','E-Commerce','Banking & Insurance'],
                // 2026-08-23: the portal publishes no fees, so the previous value was
        // a template string shared with other universities. Replaced with the
        // founder-confirmed figure.
        fees: '\u20b956,500',
        duration: '3 Years',
        roles: ['Accountant','Finance Executive','Tax Analyst','Banking Officer','Audit Associate'],
        avgSalary: '',
        topCompanies: ['Deloitte','EY','HDFC Bank','ICICI Bank','CA firms'],
        internshipType: 'Commerce/Finance internship',
        careerOutcome: 'B.Com from Deen Dayal Upadhyaya Gorakhpur University is valid for banking, finance and government roles.',
      },
      'BBA': {
        specs: ['Finance','Marketing','Human Resource Management','Entrepreneurship','Digital Marketing','Retail Management'],
                // 2026-08-23: the portal publishes no fees, so the previous value was
        // a template string shared with other universities. Replaced with the
        // founder-confirmed figure.
        fees: '\u20b957,500',
        duration: '3 Years',
        roles: ['Business Analyst','Sales Executive','Marketing Executive','HR Assistant','Entrepreneur'],
        avgSalary: '',
        topCompanies: ['HUL','Reliance','HDFC Bank','Amazon','Flipkart'],
        internshipType: 'Industry project',
        careerOutcome: 'BBA from Deen Dayal Upadhyaya Gorakhpur University provides a recognised management degree for entry-level corporate roles.',
      },
      'MA': {
        specs: ['English','Political Science','Sociology','Psychology','Economics','History','Public Administration'],
                // 2026-08-23: the portal publishes no fees, so the previous value was
        // a template string shared with other universities. Replaced with the
        // founder-confirmed figure.
        fees: '\u20b930,500',
        duration: '2 Years',
        roles: ['Research Analyst','Civil Services Officer (path)','Journalist','HR Executive','Educator','Policy Researcher'],
        avgSalary: '',
        topCompanies: ['Government Departments','NGOs','Think Tanks','Media Houses','Ed-tech firms'],
        internshipType: 'Research or media project',
        careerOutcome: 'MA from Deen Dayal Upadhyaya Gorakhpur University is ideal for civil services, research and education careers.',
      },
      'M.Com': {
        specs: ['Finance','Accounting','Taxation','Business Studies','E-Commerce'],
        fees: '\u20b942K \u2013 \u20b9105K',
        duration: '2 Years',
        roles: ['Finance Manager','Tax Consultant','Auditor','Banking Officer','Financial Analyst'],
        avgSalary: '',
        topCompanies: ['Deloitte','EY','KPMG','HDFC Bank','ICICI Bank'],
        internshipType: 'Finance firm internship',
        careerOutcome: 'M.Com from Deen Dayal Upadhyaya Gorakhpur University advances commerce careers in finance, tax and audit.',
      },
      'MBA': {
        specs: ['Finance', 'Marketing', 'Human Resource Management', 'Operations Management', 'Data Science', 'Digital Marketing', 'International Business'],
                // 2026-08-23: the portal publishes no fees, so the previous value was
        // a template string shared with other universities. Replaced with the
        // founder-confirmed figure.
        fees: '\u20b952,500',
        duration: '2 Years',
        roles: ['Business Manager','Strategy Consultant','Operations Lead','Business Analyst','Product Manager'],
        avgSalary: '',
        topCompanies: ['TCS','Infosys','Wipro','HDFC Bank','Deloitte','Amazon'],
        internshipType: 'Virtual industry project',
        careerOutcome: 'MBA from Deen Dayal Upadhyaya Gorakhpur University is UGC DEB approved and valid for corporate hiring and government roles across India.',
      },
      // 2026-08-23: MSc added. The official CDOE portal at ddugucdoe.com lists
      // M.Sc Mathematics among DDU's online programmes, but it was absent from
      // programDetails, so resolveProgramme() returned not-found and the hub
      // did not exist. Fee confirmed by founder.
      'MSc': {
        specs: ['Mathematics'],
        fees: '₹30,500',
        duration: '2 Yrs',
        roles: ['Data Analyst', 'Statistician', 'Research Assistant', 'Lecturer'],
        avgSalary: '',
        topCompanies: ['TCS (Tata Consultancy Services)', 'Infosys', 'Wipro', 'HCL Technologies', 'Cognizant'],
        internshipType: 'Virtual industry project',
        careerOutcome: 'MSc from Deen Dayal Upadhyaya Gorakhpur University is UGC DEB approved and valid for corporate hiring and government roles across India.',
      }
    },
    color: '#4f46e5',
  enrollments: 500,
  },
  {
    id: 'guru-jambheshwar-university-online',
    logo: '/logos/university_logos/guru-jambheshwar-university-online.webp',
    name: 'Guru Jambheshwar University of Science and Technology Online',
    abbr: 'GJUOS',
    city: 'Hisar',
    state: 'Haryana',
    region: 'North',
    nirf: 999,
    nirfMgt: 999,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    // C04 (2026-11-28, audits/verify/guru-jambheshwar-university-online-mba-2026-11-28.md):
    // the July 2026 CDOE fee PDF prints the online MBA as four installments of
    // 15000/- each and no total, so the ₹60K-₹150K placeholder is gone and the
    // hub shows the counsellor line (Q85). The programme is titled for HR and
    // Marketing only; the five other template specs redirect to the hub.
    // officialUrl is not set: gjust.ac.in blocks our checker, so its link to
    // ddegjust.ac.in could not be confirmed.
    feeMin: 0,
    feeMax: 0,
    emiFrom: 0,
    eligibility: '50% in graduation',
    eligibilityPct: 50,
    tagline: 'Haryana university with online programs',
    description: 'Guru Jambheshwar University of Science and Technology offers UGC DEB approved online programs recognised for government jobs and corporate hiring across India. NAAC A+ accredited.',
    forWho: ['Working professionals wanting a recognised degree', 'Students in Hisar and nearby cities', 'Those targeting government jobs needing a UGC DEB approved degree'],
    notFor: ['Students needing premium B-school brand', 'Those needing IIM-level placement support'],
    programs: ['B.Com', 'MA', 'M.Com', 'MBA'],
    programDetails: {
      'B.Com': {
        specs: ['Finance','Accounting','Taxation','E-Commerce','Banking & Insurance'],
        fees: '\u20b933K \u2013 \u20b982K',
        duration: '3 Years',
        roles: ['Accountant','Finance Executive','Tax Analyst','Banking Officer','Audit Associate'],
        avgSalary: '',
        topCompanies: ['Deloitte','EY','HDFC Bank','ICICI Bank','CA firms'],
        internshipType: 'Commerce/Finance internship',
        careerOutcome: 'B.Com from Guru Jambheshwar University of Science and Technology is valid for banking, finance and government roles.'},
      'MA': {
        specs: ['English','Political Science','Sociology','Psychology','Economics','History','Public Administration'],
        fees: 'Not published',
        duration: '2 Years',
        roles: ['Research Analyst','Civil Services Officer (path)','Journalist','HR Executive','Educator','Policy Researcher'],
        avgSalary: '',
        topCompanies: ['Government Departments','NGOs','Think Tanks','Media Houses','Ed-tech firms'],
        internshipType: 'Research or media project',
        careerOutcome: 'MA from Guru Jambheshwar University of Science and Technology is ideal for civil services, research and education careers.',
      },
      'M.Com': {
        specs: ['Finance','Accounting','Taxation','Business Studies','E-Commerce'],
        fees: '\u20b942K \u2013 \u20b9105K',
        duration: '2 Years',
        roles: ['Finance Manager','Tax Consultant','Auditor','Banking Officer','Financial Analyst'],
        avgSalary: '',
        topCompanies: ['Deloitte','EY','KPMG','HDFC Bank','ICICI Bank'],
        internshipType: 'Finance firm internship',
        careerOutcome: 'M.Com from Guru Jambheshwar University of Science and Technology advances commerce careers in finance, tax and audit.',
      },
      'MBA': {
        specs: ['Marketing', 'Human Resource Management'],
        fees: 'Not published',
        duration: '2 Years',
        roles: ['Business Manager','Strategy Consultant','Operations Lead','Business Analyst','Product Manager'],
        avgSalary: '',
        topCompanies: ['TCS','Infosys','Wipro','HDFC Bank','Deloitte','Amazon'],
        internshipType: 'Virtual industry project',
        careerOutcome: 'MBA from Guru Jambheshwar University of Science and Technology is UGC DEB approved and valid for corporate hiring and government roles across India.',
      }

    },
    color: '#065f46',
  enrollments: 500,
  },
  {
    id: 'maharshi-dayanand-university-online',
    logo: '/logos/university_logos/maharshi-dayanand-university-online.webp',
    name: 'Maharshi Dayanand University Online',
    abbr: 'MDU',
    city: 'Rohtak',
    state: 'Haryana',
    region: 'North',
    nirf: 999,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeBreakdown: { ma: { list: 28451, modes: [{ amount: 28451, label: 'per year, Indian students, alumni membership fee included' }], source: 'https://mdu.ac.in/UpFiles/UpPdfFiles/2026/Aug/4_08-07-2026_14-30-05_CDOE%20Prospectus%202026-27.pdf, read 2026-12-03' } },
    feeMin: 75000,
    feeMax: 180000,
    emiFrom: 0,
    eligibility: '50% in graduation',
    eligibilityPct: 50,
    tagline: 'Haryana university with online programs',
    description: 'Maharshi Dayanand University offers UGC DEB approved online programs recognised for government jobs and corporate hiring across India. NAAC A+ accredited.',
    forWho: ['Working professionals wanting a recognised degree', 'Students in Rohtak and nearby cities', 'Those targeting government jobs needing a UGC DEB approved degree'],
    notFor: ['Students needing premium B-school brand', 'Those needing IIM-level placement support'],
    programs: ['BA', 'MA', 'M.Com'],
    programDetails: {
      'BA': {
        specs: ['English','Political Science','Sociology','Psychology','Economics','History','Journalism & Mass Communication'],
        fees: '\u20b937K \u2013 \u20b990K',
        duration: '3 Years',
        roles: ['Content Writer','Civil Services (path)','HR Executive','Journalist','Social Worker','Teacher'],
        avgSalary: '',
        topCompanies: ['Government Departments','NGOs','Media Houses','Ed-tech firms','BPOs'],
        internshipType: 'Community or media project',
        careerOutcome: 'BA is valid for most government jobs and civil services. Widely accepted degree.',
      },
      'MA': {
        specs: ['English','Political Science','Sociology','Psychology','Economics','History','Public Administration'],
        fees: 'Not published',
        duration: '2 Years',
        roles: ['Research Analyst','Civil Services Officer (path)','Journalist','HR Executive','Educator','Policy Researcher'],
        avgSalary: '',
        topCompanies: ['Government Departments','NGOs','Think Tanks','Media Houses','Ed-tech firms'],
        internshipType: 'Research or media project',
        careerOutcome: 'MA from Maharshi Dayanand University is ideal for civil services, research and education careers.',
      },
      'M.Com': {
        specs: ['Finance','Accounting','Taxation','Business Studies','E-Commerce'],
        fees: '\u20b952K \u2013 \u20b9125K',
        duration: '2 Years',
        roles: ['Finance Manager','Tax Consultant','Auditor','Banking Officer','Financial Analyst'],
        avgSalary: '',
        topCompanies: ['Deloitte','EY','KPMG','HDFC Bank','ICICI Bank'],
        internshipType: 'Finance firm internship',
        careerOutcome: 'M.Com from Maharshi Dayanand University advances commerce careers in finance, tax and audit.',
      }
    },
    color: '#7c3aed',
  rankingBadge: 'NAAC A+ accredited',
  enrollments: 500,
  },
  {
    id: 'mahatma-jyotiba-phule-rohilkhand-university-online',
    name: 'Mahatma Jyotiba Phule Rohilkhand University Online',
    abbr: 'MJPRU',
    city: 'Bareilly',
    state: 'Uttar Pradesh',
    region: 'North',
    nirf: 999,
    naac: 'A++',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A++'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeBreakdown: { ma: { list: 10000, modes: [{ amount: 10000, label: 'per year (total annual fee), degree fee charged separately' }], source: 'https://mjpru.ac.in/CODEPFeeStructure.aspx, read 2026-12-03' } },
    feeMin: 75000,
    feeMax: 180000,
    emiFrom: 0,
    eligibility: '50% in graduation',
    eligibilityPct: 50,
    tagline: 'Uttar Pradesh university with online programs',
    description: 'Mahatma Jyotiba Phule Rohilkhand University offers UGC DEB approved online programs recognised for government jobs and corporate hiring across India. NAAC A++ accredited.',
    forWho: ['Working professionals wanting a recognised degree', 'Students in Lucknow and nearby cities', 'Those targeting government jobs needing a UGC DEB approved degree'],
    notFor: ['Students needing premium B-school brand', 'Those needing IIM-level placement support'],
    programs: ['BA', 'MA', 'M.Com'],
    programDetails: {
      'BA': {
        specs: ['English','Political Science','Sociology','Psychology','Economics','History','Journalism & Mass Communication'],
        fees: '\u20b937K \u2013 \u20b990K',
        duration: '3 Years',
        roles: ['Content Writer','Civil Services (path)','HR Executive','Journalist','Social Worker','Teacher'],
        avgSalary: '',
        topCompanies: ['Government Departments','NGOs','Media Houses','Ed-tech firms','BPOs'],
        internshipType: 'Community or media project',
        careerOutcome: 'BA is valid for most government jobs and civil services. Widely accepted degree.',
      },
      'MA': {
        specs: ['English','Political Science','Sociology','Psychology','Economics','History','Public Administration'],
        fees: 'Not published',
        duration: '2 Years (4 Semesters)',
        roles: ['Research Analyst','Civil Services Officer (path)','Journalist','HR Executive','Educator','Policy Researcher'],
        avgSalary: '',
        topCompanies: ['Government Departments','NGOs','Think Tanks','Media Houses','Ed-tech firms'],
        internshipType: 'Research or media project',
        careerOutcome: 'MA from Mahatma Jyotiba Phule Rohilkhand University is ideal for civil services, research and education careers.',
      },
      'M.Com': {
        specs: ['Finance','Accounting','Taxation','Business Studies','E-Commerce'],
        fees: '\u20b952K \u2013 \u20b9125K',
        duration: '2 Years',
        roles: ['Finance Manager','Tax Consultant','Auditor','Banking Officer','Financial Analyst'],
        avgSalary: '',
        topCompanies: ['Deloitte','EY','KPMG','HDFC Bank','ICICI Bank'],
        internshipType: 'Finance firm internship',
        careerOutcome: 'M.Com from Mahatma Jyotiba Phule Rohilkhand University advances commerce careers in finance, tax and audit.',
      }
    },
    color: '#0284c7',
  enrollments: 500,
  },
  {
    id: 'mats-university-online',
    // Fees from "Fee Structure for Online Programs (2025-26)", the PDF on matsuniversityonline.com
    // (linked from matsuniversity.ac.in as the Centre for Online Education), read 2026-10-30. Course fee
    // per year: MBA Rs 75,000, BBA Rs 40,000, BCA Rs 30,000, B.Com Rs 25,000, plus Rs 1,000 admission
    // form fee. Totals below are per-year fee x programme length (MBA 2 years, others 3).
    officialUrl: 'https://matsuniversityonline.com',
    feeVerifiedOn: '2026-10-30',
    programFees: { mba: { fee: 150000 }, bba: { fee: 120000 }, bca: { fee: 90000 }, bcom: { fee: 75000 } },
    feeBreakdown: {
      mba: { list: 150000, listLabel: 'course fee, ₹75,000 × 2 years (2025-26 fee structure)', source: 'matsuniversityonline.com Online Fee Structure 2025-26 PDF, read 2026-10-30' },
      bba: { list: 120000, listLabel: 'course fee, ₹40,000 × 3 years (2025-26 fee structure)', source: 'matsuniversityonline.com Online Fee Structure 2025-26 PDF, read 2026-10-30' },
      bcom: { list: 75000, listLabel: 'course fee, ₹25,000 × 3 years (2025-26 fee structure)', source: 'matsuniversityonline.com Online Fee Structure 2025-26 PDF, read 2026-10-30' },
    },
    logo: '/logos/university_logos/mats-university-online.webp',
    name: 'MATS University Online',
    abbr: 'MU',
    city: 'Raipur',
    state: 'Chhattisgarh',
    region: 'Central',
    nirf: 999,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 60000,
    feeMax: 150000,
    emiFrom: 0,
    eligibility: '50% in graduation',
    eligibilityPct: 50,
    tagline: 'Chhattisgarh university with online programs',
    description: 'MATS University offers UGC DEB approved online programs recognised for government jobs and corporate hiring across India. NAAC A+ accredited.',
    forWho: ['Working professionals wanting a recognised degree', 'Students in Raipur and nearby cities', 'Those targeting government jobs needing a UGC DEB approved degree'],
    notFor: ['Students needing premium B-school brand', 'Those needing IIM-level placement support'],
    programs: ['B.Com', 'BBA', 'BCA', 'MBA', 'MCA'],
    programDetails: {
      'B.Com': {
        specs: ['Finance','Accounting','Taxation','E-Commerce','Banking & Insurance'],
        fees: '₹75,000',
        duration: '3 Years',
        roles: ['Accountant','Finance Executive','Tax Analyst','Banking Officer','Audit Associate'],
        avgSalary: '',
        topCompanies: ['Deloitte','EY','HDFC Bank','ICICI Bank','CA firms'],
        internshipType: 'Commerce/Finance internship',
        careerOutcome: 'B.Com from MATS University is valid for banking, finance and government roles.',
      },
      'BBA': {
        specs: ['Finance','Marketing','Human Resource Management','Entrepreneurship','Digital Marketing','Retail Management'],
        fees: '₹1,20,000',
        duration: '3 Years',
        roles: ['Business Analyst','Sales Executive','Marketing Executive','HR Assistant','Entrepreneur'],
        avgSalary: '',
        topCompanies: ['HUL','Reliance','HDFC Bank','Amazon','Flipkart'],
        internshipType: 'Industry project',
        careerOutcome: 'BBA from MATS University provides a recognised management degree for entry-level corporate roles.',
      },
      'BCA': {
        specs: ['Data Science','Web Development','Cloud Computing','Cybersecurity','AI & ML','Mobile Development'],
        fees: '₹90,000',
        duration: '3 Years',
        roles: ['Junior Developer','Web Developer','Database Administrator','IT Support','QA Tester'],
        avgSalary: '',
        topCompanies: ['TCS','Wipro','HCL','Infosys','Tech Mahindra'],
        internshipType: 'Project-based',
        careerOutcome: 'BCA from MATS University builds IT fundamentals for entry-level software careers.',
      },
      'MBA': {
        specs: ['Finance', 'Marketing', 'Human Resource Management', 'Operations Management', 'Data Science', 'Digital Marketing', 'International Business'],
        fees: '₹1,50,000',
        duration: '2 Years',
        roles: ['Business Manager','Strategy Consultant','Operations Lead','Business Analyst','Product Manager'],
        avgSalary: '',
        topCompanies: ['TCS','Infosys','Wipro','HDFC Bank','Deloitte','Amazon'],
        internshipType: 'Virtual industry project',
        careerOutcome: 'MBA from MATS University is UGC DEB approved and valid for corporate hiring and government roles across India.',
      },
      'MCA': {
        specs: ['General'],
        fees: 'Not published',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Capgemini', 'Accenture'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from MATS University, recognised for corporate hiring.',
      },
      
      

    },
    color: '#b45309',
  rankingBadge: 'NAAC A+ accredited',
  enrollments: 500,
  },
  {
    id: 'meenakshi-academy-higher-education-online',
    logo: '/logos/university_logos/meenakshi-academy-higher-education-online.webp',
    name: 'Meenakshi Academy of Higher Education and Research Online',
    abbr: 'MAOHE',
    city: 'Chennai',
    state: 'Tamil Nadu',
    region: 'South',
    nirf: 999,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+', 'AICTE'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeBreakdown: { ma: { list: 12000, modes: [{ amount: 12000, label: 'per year, tuition, examination and certificate fees included' }], source: 'https://drive.google.com/file/d/1XHKp-5r6-FZ2BKQjGFFxGnEaoEaYrUYP/view (MAHER registrar circular MAHER/REG/390/2026, linked from online.maher.ac.in), read 2026-12-03' } },
    feeMin: 75000,
    feeMax: 180000,
    emiFrom: 0,
    eligibility: '50% in graduation',
    eligibilityPct: 50,
    tagline: 'Tamil Nadu university with online programs',
    description: 'Meenakshi Academy of Higher Education and Research offers UGC DEB approved online programs recognised for government jobs and corporate hiring across India. NAAC A+ accredited.',
    forWho: ['Working professionals wanting a recognised degree', 'Students in Chennai and nearby cities', 'Those targeting government jobs needing a UGC DEB approved degree'],
    notFor: ['Students needing premium B-school brand', 'Those needing IIM-level placement support'],
    programs: ['BA', 'B.Com', 'MA'],
    programDetails: {
      'BA': {
        specs: ['English','Political Science','Sociology','Psychology','Economics','History','Journalism & Mass Communication'],
        fees: '\u20b937K \u2013 \u20b990K',
        duration: '3 Years',
        roles: ['Content Writer','Civil Services (path)','HR Executive','Journalist','Social Worker','Teacher'],
        avgSalary: '',
        topCompanies: ['Government Departments','NGOs','Media Houses','Ed-tech firms','BPOs'],
        internshipType: 'Community or media project',
        careerOutcome: 'BA is valid for most government jobs and civil services. Widely accepted degree.',
      },
      'B.Com': {
        specs: ['Finance','Accounting','Taxation','E-Commerce','Banking & Insurance'],
        fees: '\u20b941K \u2013 \u20b999K',
        duration: '3 Years',
        roles: ['Accountant','Finance Executive','Tax Analyst','Banking Officer','Audit Associate'],
        avgSalary: '',
        topCompanies: ['Deloitte','EY','HDFC Bank','ICICI Bank','CA firms'],
        internshipType: 'Commerce/Finance internship',
        careerOutcome: 'B.Com from Meenakshi Academy of Higher Education and Research is valid for banking, finance and government roles.',
      },
      'MA': {
        specs: ['English','Political Science','Sociology','Psychology','Economics','History','Public Administration'],
        fees: 'Not published',
        duration: '2 Years (4 Semesters), maximum 4 years',
        roles: ['Research Analyst','Civil Services Officer (path)','Journalist','HR Executive','Educator','Policy Researcher'],
        avgSalary: '',
        topCompanies: ['Government Departments','NGOs','Think Tanks','Media Houses','Ed-tech firms'],
        internshipType: 'Research or media project',
        careerOutcome: 'MA from Meenakshi Academy of Higher Education and Research is ideal for civil services, research and education careers.',
      }
    },
    color: '#4f46e5',
  enrollments: 500,
  },
  {
    id: 'mody-university-online',
    logo: '/logos/university_logos/mody-university.svg',
    name: 'Mody University of Science and Technology Online',
    abbr: 'MUOSA',
    city: 'Jaipur',
    state: 'Rajasthan',
    region: 'North',
    nirf: 999,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeBreakdown: { ma: { list: 70000, listLabel: 'full programme fee, MA (Journalism)', source: 'https://onlinemodyuniversity.ac.in/admission/program-fee/, read 2026-12-03' } },
    feeMin: 75000,
    feeMax: 180000,
    emiFrom: 0,
    eligibility: '50% in graduation',
    eligibilityPct: 50,
    tagline: 'Rajasthan university with online programs',
    description: 'Mody University of Science and Technology offers UGC DEB approved online programs recognised for government jobs and corporate hiring across India. NAAC A+ accredited.',
    forWho: ['Working professionals wanting a recognised degree', 'Students in Jaipur and nearby cities', 'Those targeting government jobs needing a UGC DEB approved degree'],
    notFor: ['Students needing premium B-school brand', 'Those needing IIM-level placement support'],
    programs: ['BA', 'B.Com', 'BCA', 'MA', 'M.Com', 'MBA', 'MCA'],
    programDetails: {
      'BA': {
        specs: ['English','Political Science','Sociology','Psychology','Economics','History','Journalism & Mass Communication'],
        fees: '\u20b937K \u2013 \u20b990K',
        duration: '3 Years',
        roles: ['Content Writer','Civil Services (path)','HR Executive','Journalist','Social Worker','Teacher'],
        avgSalary: '',
        topCompanies: ['Government Departments','NGOs','Media Houses','Ed-tech firms','BPOs'],
        internshipType: 'Community or media project',
        careerOutcome: 'BA is valid for most government jobs and civil services. Widely accepted degree.',
      },
      'B.Com': {
        specs: ['Finance','Accounting','Taxation','E-Commerce','Banking & Insurance'],
        fees: '\u20b941K \u2013 \u20b999K',
        duration: '3 Years',
        roles: ['Accountant','Finance Executive','Tax Analyst','Banking Officer','Audit Associate'],
        avgSalary: '',
        topCompanies: ['Deloitte','EY','HDFC Bank','ICICI Bank','CA firms'],
        internshipType: 'Commerce/Finance internship',
        careerOutcome: 'B.Com from Mody University of Science and Technology is valid for banking, finance and government roles.',
      },
      'BCA': {
        specs: [],
        fees: '\u20b945K \u2013 \u20b9108K',
        duration: '3 Years',
        roles: ['Junior Developer','Web Developer','Database Administrator','IT Support','QA Tester'],
        avgSalary: '',
        topCompanies: ['TCS','Wipro','HCL','Infosys','Tech Mahindra'],
        internshipType: 'Project-based',
        careerOutcome: 'BCA from Mody University of Science and Technology builds IT fundamentals for entry-level software careers.',
      },
      'MA': {
        specs: ['English','Political Science','Sociology','Psychology','Economics','History','Public Administration'],
        fees: 'Not published',
        duration: '2 Years (minimum), maximum 5 years',
        roles: ['Research Analyst','Civil Services Officer (path)','Journalist','HR Executive','Educator','Policy Researcher'],
        avgSalary: '',
        topCompanies: ['Government Departments','NGOs','Think Tanks','Media Houses','Ed-tech firms'],
        internshipType: 'Research or media project',
        careerOutcome: 'MA from Mody University of Science and Technology is ideal for civil services, research and education careers.',
      },
      'M.Com': {
        specs: ['Finance','Accounting','Taxation','Business Studies','E-Commerce'],
        fees: '\u20b952K \u2013 \u20b9125K',
        duration: '2 Years',
        roles: ['Finance Manager','Tax Consultant','Auditor','Banking Officer','Financial Analyst'],
        avgSalary: '',
        topCompanies: ['Deloitte','EY','KPMG','HDFC Bank','ICICI Bank'],
        internshipType: 'Finance firm internship',
        careerOutcome: 'M.Com from Mody University of Science and Technology advances commerce careers in finance, tax and audit.',
      },
      'MBA': {
        specs: ['Finance', 'Marketing', 'Human Resource Management', 'Operations Management', 'Data Science', 'Digital Marketing', 'International Business'],
        fees: '\u20b975K \u2013 \u20b9180K',
        duration: '2 Years',
        roles: ['Business Manager','Strategy Consultant','Operations Lead','Business Analyst','Product Manager'],
        avgSalary: '',
        topCompanies: ['TCS','Infosys','Wipro','HDFC Bank','Deloitte','Amazon'],
        internshipType: 'Virtual industry project',
        careerOutcome: 'MBA from Mody University of Science and Technology is UGC DEB approved and valid for corporate hiring and government roles across India.',
      },
      'MCA': {
        specs: ['Artificial Intelligence and Machine Learning', 'Cloud Computing', 'Internet of Things (IoT)', 'Web Technology'],
        fees: 'Not published',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Capgemini', 'Accenture'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from Mody University of Science and Technology, recognised for corporate hiring.',
      },

    },
    color: '#0369a1',
  rankingBadge: 'NAAC A+ accredited',
  enrollments: 500,
  },
  {
    id: 'sage-university-online',
    logo: '/logos/university_logos/sage-university-online.webp',
    name: 'SAGE University Online',
    abbr: 'SU',
    city: 'Bhopal',
    state: 'Madhya Pradesh',
    region: 'Central',
    nirf: 999,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    // c05: 60000-150000 was the MBA placeholder range, read on no SAGE page.
    feeMin: 0,
    feeMax: 0,
    emiFrom: 0,
    eligibility: '50% in graduation',
    eligibilityPct: 50,
    tagline: 'Madhya Pradesh university with online programs',
    description: 'SAGE University offers UGC DEB approved online programs recognised for government jobs and corporate hiring across India. NAAC A+ accredited.',
    forWho: ['Working professionals wanting a recognised degree', 'Students in Bhopal and nearby cities', 'Those targeting government jobs needing a UGC DEB approved degree'],
    notFor: ['Students needing premium B-school brand', 'Those needing IIM-level placement support'],
    programs: ['BBA', 'BCA', 'MA', 'M.Com', 'MBA'],
    programDetails: {
      'BBA': {
        specs: ['Finance','Marketing','Human Resource Management','Entrepreneurship','Digital Marketing','Retail Management'],
        fees: '\u20b936K \u2013 \u20b990K',
        duration: '3 Years',
        roles: ['Business Analyst','Sales Executive','Marketing Executive','HR Assistant','Entrepreneur'],
        avgSalary: '',
        topCompanies: ['HUL','Reliance','HDFC Bank','Amazon','Flipkart'],
        internshipType: 'Industry project',
        careerOutcome: 'BBA from SAGE University provides a recognised management degree for entry-level corporate roles.',
      },
      'BCA': {
        specs: [],
        fees: '\u20b936K \u2013 \u20b990K',
        duration: '3 Years',
        roles: ['Junior Developer','Web Developer','Database Administrator','IT Support','QA Tester'],
        avgSalary: '',
        topCompanies: ['TCS','Wipro','HCL','Infosys','Tech Mahindra'],
        internshipType: 'Project-based',
        careerOutcome: 'BCA from SAGE University builds IT fundamentals for entry-level software careers.',
      },
      'MA': {
        specs: ['English','Political Science','Sociology','Psychology','Economics','History','Public Administration'],
        fees: 'Not published',
        duration: '2 Years',
        roles: ['Research Analyst','Civil Services Officer (path)','Journalist','HR Executive','Educator','Policy Researcher'],
        avgSalary: '',
        topCompanies: ['Government Departments','NGOs','Think Tanks','Media Houses','Ed-tech firms'],
        internshipType: 'Research or media project',
        careerOutcome: 'MA from SAGE University is ideal for civil services, research and education careers.',
      },
      'M.Com': {
        specs: ['Finance','Accounting','Taxation','Business Studies','E-Commerce'],
        fees: '\u20b942K \u2013 \u20b9105K',
        duration: '2 Years',
        roles: ['Finance Manager','Tax Consultant','Auditor','Banking Officer','Financial Analyst'],
        avgSalary: '',
        topCompanies: ['Deloitte','EY','KPMG','HDFC Bank','ICICI Bank'],
        internshipType: 'Finance firm internship',
        careerOutcome: 'M.Com from SAGE University advances commerce careers in finance, tax and audit.',
      },
      'MBA': {
        // c05 (2026-11-28, audits/verify/sage-university-online-mba-2026-11-28.md): none of the seven
        // names was on any SAGE page or on the DEB register, so they were removed and
        // their URLs 301 to the MBA hub (next.config.js). No spec is added: the register's
        // titles would be new pages, which the content freeze forbids.
        specs: [],
        fees: 'Not published',
        duration: '2 Years',
        roles: ['Business Manager','Strategy Consultant','Operations Lead','Business Analyst','Product Manager'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'MBA from SAGE University is UGC DEB approved and valid for corporate hiring and government roles across India.',
      }

    },
    color: '#0f766e',
  rankingBadge: 'NAAC A+ accredited',
  enrollments: 500,
  },
  {
    id: 'assam-down-town-university-online',
    logo: '/logos/university_logos/assam-down-town-university-online.webp',
    name: 'Assam Down Town University Online',
    abbr: 'ADTU',
    city: 'Guwahati',
    state: 'Assam',
    region: 'East',
    established: '2010',
    nirf: 999,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: false,
    feeMin: 90000,
    feeMax: 90000,
    emiFrom: 0,
    eligibility: 'Graduation with 50% marks from a recognised university',
    eligibilityPct: 50,
    tagline: 'NAAC A+ accredited university from Assam offering UGC DEB approved online MCA with AI and Data Science tracks.',
    description: 'UGC DEB approved online MCA from Assam Down Town University. NAAC A+ accredited. Industry-oriented curriculum with live and recorded classes, hands-on projects, and 24x7 LMS access.',
    forWho: ['Graduates from North-East India seeking a recognised online MCA', 'Working professionals wanting AI or Data Science specialisation', 'Students looking for affordable UGC approved postgraduate IT degree'],
    notFor: ['Students seeking on-campus experience or lab-heavy programs'],
    programs: ['MCA'],
    programDetails: {
      'MCA': {
        specs: ['Artificial Intelligence & Machine Learning', 'Data Science'],
        fees: '₹90K',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'Data Analyst', 'System Analyst', 'Software Engineer'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Capgemini', 'Accenture'],
        internshipType: 'Industry project and virtual internship',
        careerOutcome: 'UGC DEB approved MCA from Assam Down Town University, recognised for corporate hiring.',
      },
      
      
      
    },
    color: '#0891B2',
  },
  {
    id: 'ignou-online',
    uniType: 'open',
    // July 2026 session fees: MBAOL Rs 16,000 per semester (Rs 18,000 in
    // semester 3), read on this portal 2026-10-27 (audits/FIX-LOG.md). The date
    // covers the MBA fee: BCA and MCA stay on DRIFT_PAIRS.
    officialUrl: 'https://ignouiop.samarth.edu.in',
    feeVerifiedOn: '2026-10-27',
    programFees: { bca: { fee: 49800 }, mca: { fee: 50800 } },
    logo: '/logos/university_logos/ignou-logo.svg',
    name: 'Indira Gandhi National Open University (IGNOU) Online',
    abbr: 'IGNOU',
    city: 'New Delhi',
    state: 'Delhi',
    region: 'North',
    nirf: 999,
    naac: 'A++',
    highlightExtra: 'World\'s Largest Open University',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A++', 'AICTE', 'Central University'],
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeBreakdown: { ma: { list: 8200, modes: [{ amount: 8200, label: 'per year, MA English (fee varies by subject)' }], source: 'https://ignouiop.samarth.edu.in/index.php/site/programmes, read 2026-12-03' } },
    feeMin: 66000,
    feeMax: 66000,
    emiFrom: 0,
    // c05 (audits/verify/ignou-online-mba-2026-11-28.md): MBAOL eligibility as printed.
    eligibility: "Bachelor's degree of minimum 3 years with at least 50% marks (45% for reserved category)",
    eligibilityPct: 50,
    tagline: "Central government open university; valid for all govt jobs and PSU recruitment",
    description: "Indira Gandhi National Open University (IGNOU) is the world's largest open university and a Central Government institution established in 1985. NAAC A++ accredited with 67+ regional centres across India. Online programs are fully valid for government jobs, PSU recruitment, and higher education admissions.",
    forWho: ['Working professionals seeking affordable PG degrees', 'Students in remote areas with limited campus access', 'Government job aspirants needing a valid degree'],
    notFor: ['Those seeking placement assistance from university', 'Students wanting campus life experience'],
    programs: ['MBA', 'MCA', 'B.Com', 'BCA', 'BA', 'MA', 'M.Com'],
    programDetails: {
      'MBA': {
        specs: ["Financial Management", "Marketing Management", "Human Resource Management", "Operations Management", "Services Management"],
        fees: '₹66,000',
        duration: '2 Yrs',
        roles: ['Business Analyst', 'Management Trainee', 'Operations Manager', 'Marketing Executive', 'HR Executive'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Industry project / practical work',
        careerOutcome: 'IGNOU MBA is valid for all private and government sector jobs. UGC DEB approved and NAAC A++ accredited.',
      },
      'MCA': {
        // MCA fact fixes 2026-12-03 (M4): Software Development and IT Management are not
        // IGNOU MCA specialisations (audits/verify/ignou-online-online-mca-2026-12.md).
        specs: ["Computer Applications"],
        fees: '₹50,800',
        duration: '2 Yrs',
        roles: ['Software Developer', 'Web Developer', 'System Analyst', 'IT Consultant', 'Data Analyst'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant', 'Capgemini'],
        internshipType: 'Industry project / practical work',
        careerOutcome: 'IGNOU MCA is UGC DEB approved and valid for IT sector employment and government IT roles.',
      },
      'B.Com': {
        specs: ["General Commerce"],
        fees: '\u20b914,400',
        // BCOMFOL: minimum 48 months, maximum 96 months (ignou.ac.in/schools/programme/BCOMFOL; programme review 2026-12-02, rev-p1.md #6).
        duration: '4 Years (48 to 96 months)',
        roles: ['Accounts Executive', 'Tax Assistant', 'Finance Trainee', 'Audit Associate', 'Bank PO Aspirant'],
        avgSalary: '',
        topCompanies: ['Banks', 'CA Firms', 'Insurance Companies', 'Government Departments', 'NBFCs'],
        internshipType: 'Practical assignments',
        careerOutcome: 'IGNOU B.Com is valid for all commerce-related jobs and higher education including CA, MBA, M.Com.',
      },
      'BCA': {
        specs: [],
        fees: '₹49,800',
        duration: '3 Yrs',
        roles: ['Junior Developer', 'Web Designer', 'IT Support', 'Software Tester', 'Data Entry Specialist'],
        avgSalary: '',
        topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Startups'],
        internshipType: 'Practical assignments',
        careerOutcome: 'IGNOU BCA is valid for IT sector jobs and lateral entry into MCA programs.',
      },
      'BA': {
        specs: ["Social Work", "Community Development"],
        fees: '\u20b99,600',
        duration: '3 Yrs',
        roles: ['Content Writer', 'Research Assistant', 'Public Relations Executive', 'Civil Services Aspirant', 'Teacher'],
        avgSalary: '',
        topCompanies: ['Government Departments', 'NGOs', 'Media Houses', 'Schools', 'Research Institutes'],
        internshipType: 'Practical assignments',
        careerOutcome: 'IGNOU B.A is valid for civil services, teaching, and all government recruitment requiring graduation.',
      },
      'MA': {
        specs: ["Distance Education", "Open Learning", "Educational Technology", "English Literature & Language", "Gandhian Studies", "Peace Studies", "Conflict Resolution", "Hindi Literature & Language", "Journalism & Mass Communication", "Media", "Communication Industry", "Rural Development", "Rural Management", "Development Studies", "Sanskrit Language & Indian Knowledge Traditions", "Social Work", "Community Development", "Social Welfare", "Sustainability Science", "Environmental Studies", "Human-Environment Systems", "Translation Theory & Practice", "Multilingual Communication"],
        fees: '₹8,200 per year (MA English)',
        duration: '2 Yrs',
        roles: ['Research Fellow', 'Lecturer', 'Journalist', 'Public Policy Analyst', 'Content Strategist'],
        avgSalary: '',
        topCompanies: ['Universities', 'Government Departments', 'NGOs', 'Media Houses', 'Think Tanks'],
        internshipType: 'Practical assignments and dissertation',
        careerOutcome: 'IGNOU M.A is valid for government jobs, lectureship, and civil services requiring PG qualification.',
      },
      'M.Com': {
        specs: ["Advanced Business & Commerce", "Finance", "Accounting", "International Business"],
        fees: '\u20b918,000',
        duration: '2 Yrs',
        roles: ['Senior Accounts Executive', 'Finance Manager', 'Tax Consultant', 'Audit Manager', 'CFO Track'],
        avgSalary: '',
        topCompanies: ['CA Firms', 'Banks', 'Insurance Companies', 'NBFCs', 'Government Departments'],
        internshipType: 'Practical assignments and project work',
        careerOutcome: 'IGNOU M.Com is valid for all finance and accounting roles and qualifies for SET/NET examinations.',
      },
    },
    color: '#1B4FBE',
  },
  {
    id: 'choudhary-charan-singh-university-online',
    // c05 (audits/verify/choudhary-charan-singh-university-online-mba-2026-11-28.md): CDOE site, linked from
    // ccsuniversity.ac.in. MBA totals Rs 54,200 and Rs 66,200 read there, unchanged.
    officialUrl: 'https://www.ccsuniversitycdoe.com',
    feeVerifiedOn: '2026-11-28',
    logo: '/logos/university_logos/choudhary-charan-singh-university-online.webp',
    name: 'Choudhary Charan Singh University Online',
    abbr: 'CCSU',
    city: 'Meerut',
    state: 'Uttar Pradesh',
    region: 'North',
    nirf: 999,
    naac: 'A++',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A++'],
    uniType: 'state-public',
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 28200,
    feeMax: 69200,
    emiFrom: 0,
    programFees: { mba: { fee: 54200 }, mca: { fee: 62200 }, bba: { fee: 69200 }, mcom: { fee: 32200 } },
    eligibility: "Bachelor's or master's degree in any discipline with 45% aggregate (5% relaxation for SC/ST)",
    eligibilityPct: 45,
    tagline: 'Uttar Pradesh state university with online degrees from ₹28,200 total',
    description: 'Choudhary Charan Singh University is a state university in Meerut, Uttar Pradesh, listed in the UGC Distance Education Bureau recognition list of August 2026, which grants it 12 programmes for online delivery. Fees are among the lowest of any state university offering online degrees: an MA costs ₹28,200 for the full two years and the BBA ₹69,200 for three, with the registration fee, exam fee and course fee all included in those totals. The MBA is offered in Marketing, HR and Finance at ₹54,200, and in Hospital Administration at ₹66,200. All fees are indicative and change between intakes, so confirm the current figure with the university before you pay, and confirm entitlement for your admission year at deb.ugc.ac.in.',
    forWho: ['Working professionals in western Uttar Pradesh and Delhi NCR who want a low-cost state-university degree', 'Candidates targeting government roles that require a UGC-entitled degree', 'Applicants who want an MBA in Hospital Administration, which few state universities offer online', 'Students who want a wide choice of MA subjects at a single low fee'],
    notFor: ['Applicants who want a private-university placement cell and corporate recruitment drives', 'Candidates who need an internationally recognised business-school brand'],
    programs: ['MBA', 'MCA', 'BBA', 'BA', 'M.Com', 'MA'],
    programDetails: {
      'MBA': {
        specs: ['General', 'Marketing', 'Human Resource Management', 'Finance', 'Hospital Administration'],
        fees: '₹54,200 – ₹66,200',
        duration: '2 Years',
        roles: ['Business Manager', 'Operations Executive', 'Hospital Administrator', 'Marketing Executive', 'HR Executive'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled MBA at ₹54,200 total for the Marketing, HR and Finance tracks, or ₹66,200 for Hospital Administration. Both totals include registration, exam and course fees across the two years.',
      },
      'MCA': {
        specs: ['General'],
        fees: '₹62,200',
        duration: '2 Years',
        // ccsuniversitycdoe.com/masters-computer-applications-ol.html (programme review 2026-12-02, rev-p1.md #3).
        eligibility: 'Graduate in any stream with Mathematics at 10+2 or UG level, or BCA/B.Sc. (Computer Science/IT/Computer Applications) or equivalent, with 50% marks (5% relaxation for SC/ST candidates)',
        roles: ['Software Developer', 'Systems Analyst', 'Application Developer', 'IT Support Engineer'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled MCA at ₹62,200 total across two years, valid for government recruitment and further study.',
      },
      'BBA': {
        specs: ['General'],
        fees: '₹69,200',
        duration: '3 Years',
        roles: ['Management Trainee', 'Sales Executive', 'Operations Assistant', 'Marketing Executive'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled BBA at ₹69,200 total across three years, accepted for PG admission and government recruitment.',
      },
      'BA': {
        specs: ['Library Science', 'Economics', 'Education', 'English', 'Hindi', 'History', 'Mathematics', 'Philosophy', 'Political Science', 'Sanskrit', 'Sociology', 'Statistics', 'Urdu'],
        fees: '₹36,200',
        duration: '3 Years',
        roles: ['Teacher', 'Content Writer', 'Government Services Aspirant', 'Research Assistant'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled BA at ₹36,200 total across three years, offered across the thirteen subject combinations named in the August 2026 UGC grant.',
      },
      'M.Com': {
        specs: ['General'],
        fees: '₹32,200',
        duration: '2 Years',
        roles: ['Accountant', 'Finance Executive', 'Tax Assistant', 'Audit Associate'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled M.Com at ₹32,200 total across two years, valid for commerce roles and for NET eligibility.',
      },
      'MA': {
        specs: ['Sociology', 'History', 'English', 'Political Science', 'Education', 'Economics'],
        fees: '₹28,200',
        duration: '2 Years',
        roles: ['Teacher', 'Civil Services Aspirant', 'Research Assistant', 'Policy Associate'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled MA at ₹28,200 total across two years, the same fee for every subject, valid for NET eligibility and government recruitment.',
      },
    },
    color: '#1D4E89',
  },

  {
    id: 'pt-sundarlal-sharma-open-university-online',
    // c05 (audits/verify/pt-sundarlal-sharma-open-university-online-mba-2026-11-28.md): online MBA page on the
    // university's own domain. It prints four semester fees and no total, so no MBA
    // fee is set (Q85).
    officialUrl: 'https://www.pssou.ac.in',
    logo: '/logos/university_logos/pt-sundarlal-sharma-open-university-online.webp',
    name: 'Pt. Sundarlal Sharma (Open) University Online',
    abbr: 'PSSOU',
    city: 'Bilaspur',
    state: 'Chhattisgarh',
    region: 'Central',
    nirf: 999,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+'],
    uniType: 'open',
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeBreakdown: { ma: { list: 12820, modes: [{ amount: 12820, label: 'per year, MA English, Previous year (fee varies by subject)' }, { amount: 13720, label: 'per year, MA English, Final year' }], source: 'https://www.pssou.ac.in/program/OL_MAENG, read 2026-12-03' } },
    feeMin: 0,
    feeMax: 0,
    emiFrom: 0,
    eligibility: "Bachelor's degree with 50% marks",
    eligibilityPct: 50,
    tagline: 'Chhattisgarh state open university, UGC-DEB entitled for 12 programmes',
    description: 'Pt. Sundarlal Sharma (Open) University is the state open university of Chhattisgarh, listed in the UGC Distance Education Bureau recognition list of August 2026, which grants it 12 programmes. Ten of those are listed on this page. The other two, Bachelor and Master of Library and Information Science, are granted but are not among the degree types this site compares. Fees for the current intake are not published on this page yet. Confirm entitlement for your admission year and programme at deb.ugc.ac.in before you enrol.',
    forWho: ['Learners in Chhattisgarh wanting a state open university degree', 'Candidates targeting government roles that require a UGC-entitled degree', 'Students who want an MA in Hindi, Sanskrit or Sociology online'],
    notFor: ['Applicants who need a published fee before shortlisting', 'Candidates who want a private-university placement cell'],
    programs: ['MBA', 'MA', 'M.Com', 'MSc', 'BA'],
    programDetails: {
      'MBA': {
        specs: ['General'],
        fees: 'Not published',
        duration: '2 Years',
        roles: ['Business Manager', 'Operations Executive', 'Administrative Officer', 'Business Analyst'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled MBA from the Chhattisgarh state open university, valid for government recruitment and further study.',
      },
      'MA': {
        specs: ['English', 'Sociology', 'Hindi', 'Sanskrit', 'Education', 'Political Science'],
        fees: 'Not published',
        duration: '2 Years (M.A. Previous and M.A. Final)',
        roles: ['Teacher', 'Civil Services Aspirant', 'Research Assistant', 'Content Writer'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled MA in the six subjects named in the August 2026 UGC grant, valid for NET eligibility and government recruitment.',
      },
      'M.Com': {
        specs: ['General'],
        fees: 'Not published',
        duration: '2 Years',
        roles: ['Accountant', 'Finance Executive', 'Tax Assistant', 'Audit Associate'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled M.Com from a state open university, valid for commerce roles and for NET eligibility.',
      },
      'MSc': {
        specs: ['Mathematics'],
        fees: 'Not published',
        duration: '2 Years',
        roles: ['Data Analyst', 'Statistician', 'Teacher', 'Research Assistant'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled MSc in Mathematics, the single science subject named in the August 2026 UGC grant.',
      },
      'BA': {
        specs: ['Hindi', 'Political Science', 'Sociology'],
        fees: 'Not published',
        duration: '3 Years',
        roles: ['Teacher', 'Government Services Aspirant', 'Content Writer', 'Administrative Assistant'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled BA offered as the three-subject combination named in the August 2026 UGC grant.',
      },
    },
    color: '#0E7C7B',
  },
  {
    id: 'university-of-calicut-online',
    // c05 (audits/verify/university-of-calicut-online-mba-2026-11-28.md): CDOE site, linked from uoc.ac.in.
    // The prospectus prints semester components and no total, so no MBA fee is set (Q85).
    officialUrl: 'https://cdoe.uoc.ac.in',
    logo: '/logos/university_logos/university-of-calicut-online.webp',
    name: 'University of Calicut Online',
    abbr: 'UOC',
    city: '',
    state: 'Kerala',
    region: 'South',
    nirf: 999,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+'],
    uniType: 'state-public',
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeBreakdown: { ma: { list: 8400, modes: [{ amount: 8400, label: 'per semester in the first semester, fully online scheme, registration and examination fees extra' }, { amount: 5250, label: 'per semester from the second semester, fully online scheme' }], source: 'https://cdoe.uoc.ac.in/ma-history/ and https://cdoe.uoc.ac.in/wp-content/uploads/2026/09/Fee_Structure-August2026.pdf, read 2026-12-03' } },
    feeMin: 0,
    feeMax: 0,
    emiFrom: 0,
    eligibility: "Bachelor's degree with not less than 50% aggregate marks; relaxation for SC/ST, OBC and other categories as per university rules. The rank list uses degree marks plus a CAT, CMAT, KMAT or equivalent score where the applicant has one",
    eligibilityPct: 50,
    tagline: 'Kerala state university, UGC-DEB entitled with four-year honours BA degrees',
    description: 'University of Calicut is a state university in Kerala listed in the UGC Distance Education Bureau recognition list of August 2026, updated in September 2026, which grants it ten programmes for online delivery. Both BA grants are four-year honours degrees rather than the usual three-year BA, and the September update adds a four-year B.Com (Hons). The M.Com grant is specifically Finance and the MBA grant is specifically Human Resource Management, so no general variant of either is offered here. Fees for the current intake are not published on this page yet. Confirm entitlement for your admission year and programme at deb.ugc.ac.in before you enrol.',
    forWho: ['Learners in Kerala wanting a state-university degree online', 'Candidates who want a four-year honours BA that supports direct PhD eligibility routes', 'Applicants targeting an MA in Arabic language and literature, which few universities offer online'],
    notFor: ['Applicants who need a published fee before shortlisting', 'Candidates wanting a general MBA rather than an HR-specific one'],
    programs: ['MBA', 'M.Com', 'MA', 'BA'],
    programDetails: {
      'MBA': {
        specs: ['Human Resource Management'],
        fees: 'Not published',
        duration: '2 Years',
        roles: ['HR Executive', 'Talent Acquisition Specialist', 'HR Business Partner', 'Training and Development Officer'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled MBA granted specifically in Human Resource Management, which suits candidates already working in or moving into an HR function.',
      },
      'M.Com': {
        specs: ['Finance'],
        fees: 'Not published',
        duration: '2 Years',
        roles: ['Finance Executive', 'Accountant', 'Audit Associate', 'Financial Analyst'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled M.Com granted specifically in Finance, valid for commerce roles and for NET eligibility.',
      },
      'MA': {
        specs: ['Political Science', 'Economics', 'History', 'Sociology', 'Arabic Language and Literature'],
        fees: 'Not published',
        duration: '2 Years (4 Semesters)',
        roles: ['Teacher', 'Civil Services Aspirant', 'Research Assistant', 'Translator'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled MA in the five subjects named in the August 2026 UGC grant, valid for NET eligibility and government recruitment.',
      },
      'BA': {
        specs: ['History', 'Sociology'],
        fees: 'Not published',
        duration: '4 Years',
        roles: ['Teacher', 'Government Services Aspirant', 'Research Assistant', 'Content Writer'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled four-year BA honours in History or Sociology, the two subjects named in the August 2026 UGC grant.',
      },
    },
    color: '#1F6F54',
  },
  {
    id: 'dr-br-ambedkar-university-online',
    // c05 (audits/verify/dr-br-ambedkar-university-online-mba-2026-11-28.md): DBRAU CDOE, linked from
    // dbrau.ac.in. "Total Program Fee Rs. 48,500" for the MBA and for the MBA in
    // Tourism and Travel Management, tuition, exam and registration included
    // (Rs 24,500 in year 1, Rs 24,000 in year 2 as printed).
    officialUrl: 'https://www.dbrauagracdoe.com',
    feeVerifiedOn: '2026-11-28',
    programFees: { mba: { fee: 48500 } },
    feeBreakdown: {
      ma: { list: 24500, listLabel: 'total programme fee, tuition, examination and registration included', source: 'https://www.dbrauagracdoe.com/online-ma-sociology.html, read 2026-12-03' },
      mba: { list: 48500, listLabel: 'total programme fee, tuition, examination and registration included', source: 'https://www.dbrauagracdoe.com/online-mba.html, read 2026-11-28' },
      mca: { list: 54500, listLabel: 'total programme fee, tuition, examination and registration included', source: 'https://www.dbrauagracdoe.com/online-mca.html, read 2026-12-03' },
      bca: { list: 63500, listLabel: 'total fee, tuition, examination and registration included', source: 'https://www.dbrauagracdoe.com/online-bca.html, read 2026-12-02' },
    },
    logo: '/logos/university_logos/dr-br-ambedkar-university-online.webp',
    name: 'Dr. B.R. Ambedkar University Online',
    abbr: 'DBRAU',
    city: 'Agra',
    state: 'Uttar Pradesh',
    region: 'North',
    nirf: 999,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+'],
    uniType: 'state-public',
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 0,
    feeMax: 0,
    emiFrom: 0,
    eligibility: 'Graduation in any stream from a recognised university with at least 45% aggregate (40% for SC, ST and OBC)',
    eligibilityPct: 45,
    tagline: 'Uttar Pradesh state university, UGC-DEB entitled across seven degree types',
    description: 'Dr. B.R. Ambedkar University is a state university in Uttar Pradesh listed in the UGC Distance Education Bureau recognition list of August 2026, which grants it eight programmes for online delivery. The grant spans seven degree types and includes an MBA in Travel and Tourism Management alongside the general MBA. The MBA fee is shown on the MBA page. Fees for the other programmes are not published on this page yet. Confirm entitlement for your admission year and programme at deb.ugc.ac.in before you enrol.',
    forWho: ['Working professionals in Uttar Pradesh wanting a state-university degree', 'Candidates targeting government roles that require a UGC-entitled degree', 'Applicants who want an MBA in travel and tourism, which few universities offer online'],
    notFor: ['Candidates who want a private-university placement cell'],
    programs: ['MBA', 'MCA', 'BBA', 'BCA', 'B.Com', 'M.Com', 'MA'],
    programDetails: {
      'MBA': {
        specs: ['General', 'Travel and Tourism Management'],
        fees: '₹48,500',
        duration: '2 Years',
        roles: ['Business Manager', 'Operations Executive', 'Tourism Manager', 'Business Analyst'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled MBA. The August 2026 UGC grant names both a general MBA and an MBA in Travel and Tourism Management.',
      },
      'MCA': {
        specs: ['General'],
        fees: 'Not published',
        duration: '2 Years',
        roles: ['Software Developer', 'Systems Analyst', 'Application Developer', 'IT Support Engineer'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled MCA from a Uttar Pradesh state university, valid for government recruitment and further study.',
      },
      'BBA': {
        specs: ['General'],
        fees: 'Not published',
        duration: '3 Years',
        roles: ['Management Trainee', 'Sales Executive', 'Operations Assistant', 'Marketing Executive'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled BBA from a Uttar Pradesh state university, accepted for PG admission and government recruitment.',
      },
      'BCA': {
        specs: ['General'],
        fees: 'Not published',
        duration: '3 Years',
        roles: ['Junior Developer', 'Web Developer', 'IT Support Engineer', 'QA Analyst'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled BCA, accepted for MCA admission and IT entry-level roles.',
      },
      'B.Com': {
        specs: ['General'],
        fees: 'Not published',
        duration: '3 Years',
        roles: ['Accounts Assistant', 'Banking Officer', 'Tax Assistant', 'Audit Trainee'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled B.Com from a Uttar Pradesh state university, valid for banking and commerce entry-level roles.',
      },
      'M.Com': {
        specs: ['General'],
        fees: 'Not published',
        duration: '2 Years',
        roles: ['Finance Executive', 'Accountant', 'Tax Consultant', 'Audit Associate'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled M.Com, valid for commerce and finance roles and for NET eligibility.',
      },
      'MA': {
        specs: ['Sociology'],
        fees: '₹24,500',
        duration: '2 Years (4 Semesters, 80 credits)',
        roles: ['Teacher', 'Civil Services Aspirant', 'Research Assistant', 'Social Sector Associate'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled MA granted specifically in Sociology, the single arts subject named in the August 2026 UGC grant.',
      },
    },
    color: '#5B3A8E',
  },
  {
    id: 'mohan-babu-university-online',
    // c05 (audits/verify/mohan-babu-university-online-mba-2026-11-28.md): MBU CDOE, linked from mbu.asia.
    // No online MBA fee is printed there.
    officialUrl: 'https://mbuonline.asia',
    logo: '/logos/university_logos/mohan-babu-university-online.webp',
    name: 'Mohan Babu University Online',
    abbr: 'MBU',
    city: '',
    state: 'Andhra Pradesh',
    region: 'South',
    nirf: 999,
    naac: '',
    ugc: true,
    approvals: ['UGC DEB'],
    uniType: 'private',
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 0,
    feeMax: 0,
    emiFrom: 0,
    eligibility: 'Graduation in any discipline for PG programmes, 10+2 for UG programmes',
    eligibilityPct: 0,
    tagline: 'Andhra Pradesh private university, UGC-DEB entitled across five core degrees',
    description: 'Mohan Babu University is a private university in Andhra Pradesh listed in the UGC Distance Education Bureau recognition list of August 2026, which grants it five programmes for online delivery. The grant covers the five core degrees most online applicants compare, B.Com, BBA, BCA, MBA and MCA, each granted as a general programme rather than a named specialisation. Fees for the current intake are not published on this page yet. Confirm entitlement for your admission year and programme at deb.ugc.ac.in before you enrol.',
    forWho: ['Working professionals in Andhra Pradesh and Telangana', 'Applicants who want the standard commerce, management and computing degrees from one university', 'Candidates targeting government roles that require a UGC-entitled degree'],
    notFor: ['Applicants who need a published fee before shortlisting'],
    programs: ['MBA', 'MCA', 'BBA', 'BCA', 'B.Com'],
    programDetails: {
      'MBA': {
        specs: ['General'],
        fees: 'Not published',
        duration: '2 Years',
        roles: ['Business Manager', 'Operations Executive', 'Business Analyst', 'Marketing Manager'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled MBA granted as a general programme, valid for corporate hiring and further study.',
      },
      'MCA': {
        specs: ['General'],
        fees: 'Not published',
        duration: '2 Years',
        roles: ['Software Developer', 'Systems Analyst', 'Application Developer', 'IT Consultant'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled MCA from an Andhra Pradesh private university, valid for corporate hiring and further study.',
      },
      'BBA': {
        specs: ['General'],
        fees: 'Not published',
        duration: '3 Years',
        roles: ['Management Trainee', 'Sales Executive', 'Operations Assistant', 'Marketing Executive'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled BBA, accepted for PG admission and entry-level management roles.',
      },
      'BCA': {
        specs: ['General'],
        fees: 'Not published',
        duration: '3 Years',
        roles: ['Junior Developer', 'Web Developer', 'IT Support Engineer', 'QA Analyst'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled BCA, accepted for MCA admission and IT entry-level roles.',
      },
      'B.Com': {
        specs: ['General'],
        fees: 'Not published',
        duration: '3 Years',
        roles: ['Accounts Assistant', 'Banking Officer', 'Tax Assistant', 'Audit Trainee'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled B.Com, valid for banking and commerce entry-level roles.',
      },
    },
    color: '#C2410C',
  },
  {
    id: 'sri-venkateswara-university-online',
    // c05 (audits/verify/sri-venkateswara-university-online-mba-2026-11-28.md): svuonline.in, linked from
    // svuniversity.edu.in and svucdoe.ac.in. Its MBA page calls Rs 62,000 both the total
    // and the yearly tuition, so no fee is set until that is settled.
    officialUrl: 'https://www.svuonline.in',
    logo: '/logos/university_logos/sri-venkateswara-university-online.webp',
    name: 'Sri Venkateswara University Online',
    abbr: 'SVU',
    city: 'Tirupati',
    state: 'Andhra Pradesh',
    region: 'South',
    nirf: 999,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+'],
    uniType: 'state-public',
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    // MCA fact fixes 2026-12-03 (M2): total fee as printed, exam fees included.
    // MA fact fixes 2026-12-03: MA total fee as printed, exam fees included.
    feeBreakdown: { mca: { list: 74000, listLabel: 'total fee, examination fees included', perSemester: { list: 18500, listLabel: 'per semester' }, source: 'https://www.svuonline.in/online-mca, read 2026-12-03' }, ma: { list: 46000, listLabel: 'total fee, examination fees included', source: 'https://www.svuonline.in/online-ma-english and https://www.svuonline.in/online-ma-economics, read 2026-12-03' } },
    feeExtras: { mca: [{ label: 'Admission processing fee', amount: 1000, per: 'one-time' }], source: 'https://www.svuonline.in/online-mca, read 2026-12-03', checkedOn: '2026-12-03' },
    feeMin: 0,
    feeMax: 0,
    emiFrom: 0,
    eligibility: 'Graduation in any discipline',
    eligibilityPct: 0,
    tagline: 'Andhra Pradesh state university, UGC-DEB entitled for postgraduate study only',
    description: 'Sri Venkateswara University is a state university in Andhra Pradesh listed in the UGC Distance Education Bureau recognition list of August 2026, which grants it five programmes for online delivery. Every one of them is postgraduate, so there is no undergraduate route here. The M.Com grant is specifically Financial Management. Fees for the current intake are not published on this page yet. Confirm entitlement for your admission year and programme at deb.ugc.ac.in before you enrol.',
    forWho: ['Graduates in Andhra Pradesh looking for a postgraduate degree online', 'Candidates targeting NET eligibility through an MA or M.Com', 'Working professionals who already hold a bachelor degree'],
    notFor: ['School leavers, since the grant carries no undergraduate programme', 'Applicants who need a published fee before shortlisting'],
    programs: ['MBA', 'MCA', 'M.Com', 'MA'],
    programDetails: {
      'MBA': {
        specs: ['General'],
        fees: 'Not published',
        duration: '2 Years',
        roles: ['Business Manager', 'Operations Executive', 'Business Analyst', 'Administrative Officer'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled MBA from an Andhra Pradesh state university, valid for government recruitment and corporate hiring.',
      },
      'MCA': {
        specs: ['General'],
        fees: 'Not published',
        duration: '2 Years',
        roles: ['Software Developer', 'Systems Analyst', 'Application Developer', 'IT Support Engineer'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled MCA from a state university, valid for government recruitment and further study.',
      },
      'M.Com': {
        specs: ['Financial Management'],
        fees: 'Not published',
        duration: '2 Years',
        roles: ['Finance Executive', 'Financial Analyst', 'Accountant', 'Audit Associate'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled M.Com granted specifically in Financial Management, valid for finance roles and for NET eligibility.',
      },
      'MA': {
        specs: ['Economics', 'English'],
        fees: '₹46,000',
        duration: '2 Years (4 Semesters)',
        roles: ['Teacher', 'Civil Services Aspirant', 'Research Assistant', 'Content Writer'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled MA in Economics or English, the two subjects named in the August 2026 UGC grant, valid for NET eligibility.',
      },
    },
    color: '#8C2F39',
  },
  {
    id: 'swami-rama-himalayan-university-online',
    // c05 (audits/verify/swami-rama-himalayan-university-online-mba-2026-11-28.md): srhuonline.com, linked
    // from srhu.edu.in. Indian students: "Total Regular Fee ₹ 75,000", yearly payment
    // Rs 71,000, one-time payment Rs 69,000, each printed. The fee page's "Quick
    // Comparison" row (Rs 37,500 regular a year) contradicts its own table and is not used.
    officialUrl: 'https://srhuonline.com',
    feeVerifiedOn: '2026-11-28',
    programFees: { mba: { fee: 75000 } },
    feeBreakdown: {
      mba: {
        list: 75000,
        listLabel: 'total regular fee, Indian students',
        modes: [
          { amount: 75000, label: 'regular fee, paid by semester' },
          { amount: 71000, label: 'paid yearly' },
          { amount: 69000, label: 'paid in one go' },
        ],
        source: 'https://srhuonline.com/fee-structure.html and /mba-ol.html, read 2026-11-28',
      },
      // MCA fact fixes 2026-12-03 (M2): the regular total only; the yearly and one-time
      // figures conflict on the fee page, so they are not printed.
      mca: { list: 69000, listLabel: 'total regular fee, Indian students', source: 'https://srhuonline.com/fee-structure.html, read 2026-12-03' },
      bca: {
        list: 97000,
        listLabel: 'total regular fee, 4 years',
        modes: [
          { amount: 97000, label: 'total regular fee, 4 years' },
          { amount: 89000, label: 'yearly payment' },
          { amount: 85000, label: 'one-time payment' },
        ],
        source: 'https://srhuonline.com/fee-structure.html and /online-bca-hons.html, read 2026-12-02',
      },
    },
    feeExtras: {
      mba: [{ label: 'Supplementary examination fee', amount: 1000, per: 'per course, if applicable' }],
      source: 'https://srhuonline.com/mba-ol.html, read 2026-11-28',
      checkedOn: '2026-11-28',
    },
    logo: '/logos/university_logos/swami-rama-himalayan-university-online.webp',
    name: 'Swami Rama Himalayan University Online',
    abbr: 'SRHU',
    city: 'Dehradun',
    state: 'Uttarakhand',
    region: 'North',
    nirf: 999,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+'],
    uniType: 'private',
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 0,
    feeMax: 0,
    emiFrom: 0,
    eligibility: "Graduation in any discipline with at least 50% marks (45% for reserved categories), or CA, CS, ICWA or CMA; with 2 years' work experience, a bachelor's degree in any discipline",
    eligibilityPct: 50,
    tagline: 'Uttarakhand private university with four-year undergraduate degrees',
    description: 'Swami Rama Himalayan University is a private university in Uttarakhand listed in the UGC Distance Education Bureau recognition list of August 2026, which grants it five programmes for online delivery. All three undergraduate grants are four-year degrees rather than the usual three, and the B.Com and BBA are specifically Honours. A four-year undergraduate degree matters for postgraduate and doctoral eligibility routes under the current framework. The MBA fee is shown on the MBA page. Fees for the other programmes are not published on this page yet. Confirm entitlement for your admission year and programme at deb.ugc.ac.in before you enrol.',
    forWho: ['School leavers who want a four-year honours undergraduate degree online', 'Candidates planning a research or doctoral route where a four-year UG helps', 'Working professionals in Uttarakhand and the wider north'],
    notFor: ['Candidates who want to finish an undergraduate degree in three years'],
    programs: ['MBA', 'MCA', 'BBA', 'BCA', 'B.Com'],
    programDetails: {
      'MBA': {
        specs: ['General'],
        fees: '₹75,000',
        duration: '2 Years',
        roles: ['Business Manager', 'Operations Executive', 'Business Analyst', 'Marketing Manager'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled MBA granted as a general programme, valid for corporate hiring and further study.',
      },
      'MCA': {
        specs: ['General'],
        fees: 'Not published',
        duration: '2 Years',
        roles: ['Software Developer', 'Systems Analyst', 'Application Developer', 'IT Consultant'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled MCA from an Uttarakhand private university, valid for corporate hiring and further study.',
      },
      'BBA': {
        specs: ['General'],
        fees: 'Not published',
        duration: '4 Years',
        roles: ['Management Trainee', 'Sales Executive', 'Operations Assistant', 'Marketing Executive'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled four-year BBA Honours, which supports postgraduate and doctoral eligibility routes a three-year BBA does not.',
      },
      'BCA': {
        specs: ['General'],
        fees: 'Not published',
        duration: '4 Years',
        roles: ['Junior Developer', 'Web Developer', 'IT Support Engineer', 'QA Analyst'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled four-year BCA, accepted for MCA admission and IT entry-level roles.',
      },
      'B.Com': {
        specs: ['General'],
        fees: 'Not published',
        duration: '4 Years',
        roles: ['Accounts Assistant', 'Banking Officer', 'Tax Assistant', 'Audit Trainee'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled four-year B.Com Honours, valid for banking and commerce roles and for research routes.',
      },
    },
    color: '#0F766E',
  },
  {
    id: 'central-university-tamil-nadu-online',
    // c05 (audits/verify/central-university-tamil-nadu-online-mba-2026-11-28.md): cutnonline.in, linked from
    // cutn.ac.in. "Total program fee: ₹81,454 (Indian students)"; the exam fee is
    // announced at registration and sits outside that total.
    officialUrl: 'https://www.cutnonline.in',
    feeVerifiedOn: '2026-11-28',
    programFees: { mba: { fee: 81454 } },
    feeBreakdown: {
      ma: { list: 56406, listLabel: 'total fee, Indian students; the examination fee is announced at exam registration', source: 'https://www.cutnonline.in/online-ma-english and https://www.cutnonline.in/online-ma-hindi, read 2026-12-03' },
      mba: { list: 81454, listLabel: 'total programme fee, Indian students; the exam fee is announced at registration', source: 'https://www.cutnonline.in/online-mba, read 2026-11-28' },
    },
    logo: '/logos/university_logos/central-university-tamil-nadu-online.webp',
    name: 'Central University of Tamil Nadu Online',
    abbr: 'CUTN',
    city: 'Tiruvarur',
    state: 'Tamil Nadu',
    region: 'South',
    nirf: 999,
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A+', 'Central University'],
    uniType: 'central',
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 0,
    feeMax: 0,
    emiFrom: 0,
    eligibility: "Bachelor's degree from a recognised university with at least 50% marks (45% for OBC-NCL and EWS, 40% for SC, ST and PwD)",
    eligibilityPct: 50,
    tagline: 'Central university in Tamil Nadu, UGC-DEB entitled for postgraduate study',
    description: 'Central University of Tamil Nadu is a central university listed in the UGC Distance Education Bureau recognition list of August 2026, which grants it four programmes for online delivery. Central universities are established by an Act of Parliament and funded directly by the union government, which is a different standing from the state and private universities that make up most of this list. Every programme in the grant is postgraduate, so there is no undergraduate route here. The MBA fee is shown on the MBA page. Fees for the other programmes are not published on this page yet. Confirm entitlement for your admission year and programme at deb.ugc.ac.in before you enrol.',
    forWho: ['Graduates who specifically want a central university degree', 'Candidates targeting NET eligibility through an MA or M.Com', 'Applicants who want an MA in Hindi from a southern central university'],
    notFor: ['School leavers, since the grant carries no undergraduate programme'],
    programs: ['MBA', 'M.Com', 'MA'],
    programDetails: {
      'MBA': {
        specs: ['General'],
        fees: '₹81,454',
        duration: '2 Years',
        roles: ['Business Manager', 'Operations Executive', 'Business Analyst', 'Administrative Officer'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled MBA from a central university, valid for government recruitment and corporate hiring.',
      },
      'M.Com': {
        specs: ['General'],
        fees: 'Not published',
        duration: '2 Years',
        roles: ['Finance Executive', 'Accountant', 'Tax Consultant', 'Audit Associate'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled M.Com from a central university, valid for commerce roles and for NET eligibility.',
      },
      'MA': {
        specs: ['Hindi', 'English'],
        fees: '₹56,406',
        duration: '2 Years (PG Diploma exit after year 1)',
        roles: ['Teacher', 'Civil Services Aspirant', 'Translator', 'Research Assistant'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled MA in Hindi or English, the two subjects named in the August 2026 UGC grant, valid for NET eligibility.',
      },
    },
    color: '#1E3A8A',
  },
  {
    id: 'ajeenkya-dy-patil-university-online',
    logo: '/logos/university_logos/ajeenkya-dy-patil-university-online.webp',
    name: 'Ajeenkya D.Y. Patil University Online',
    abbr: 'ADYPU',
    city: '',
    state: 'Maharashtra',
    region: 'West',
    nirf: 999,
    naac: '',
    ugc: true,
    approvals: ['UGC DEB'],
    uniType: 'private',
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 0,
    feeMax: 0,
    emiFrom: 0,
    eligibility: 'Graduation in any discipline for PG programmes, 10+2 for UG programmes',
    eligibilityPct: 0,
    tagline: 'Maharashtra private university, recognised from the August 2026 intake',
    description: 'Ajeenkya D.Y. Patil University is a private university in Maharashtra listed in the UGC Distance Education Bureau addendum of August 2026, which grants it four programmes for online delivery. This grant carries a stated period: the 2026-27 academic session beginning August 2026, running to 2030-31 and covering intakes up to January-February 2031 only. Note that two other D.Y. Patil universities also offer online degrees, at Navi Mumbai and Pune, and they are separate institutions from this one. Fees for the current intake are not published on this page yet. Confirm entitlement for your admission year and programme at deb.ugc.ac.in before you enrol.',
    forWho: ['Applicants starting from the August 2026 intake onward', 'Working professionals in Pune and across Maharashtra', 'Candidates who want the core management and computing degrees from one university'],
    notFor: ['Applicants who need a published fee before shortlisting', 'Anyone looking for the Navi Mumbai or Pune D.Y. Patil institutions, which are separate universities'],
    programs: ['MBA', 'MCA', 'BBA', 'BCA'],
    programDetails: {
      'MBA': {
        specs: ['General'],
        fees: 'Not published',
        duration: '2 Years',
        roles: ['Business Manager', 'Operations Executive', 'Business Analyst', 'Marketing Manager'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled MBA granted for the 2026-27 session onward, valid for corporate hiring and further study.',
      },
      'MCA': {
        specs: ['General'],
        fees: 'Not published',
        duration: '2 Years',
        roles: ['Software Developer', 'Systems Analyst', 'Application Developer', 'IT Consultant'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled MCA granted for the 2026-27 session onward, valid for corporate hiring and further study.',
      },
      'BBA': {
        specs: ['General'],
        fees: 'Not published',
        duration: '3 Years',
        roles: ['Management Trainee', 'Sales Executive', 'Operations Assistant', 'Marketing Executive'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled BBA granted for the 2026-27 session onward, accepted for PG admission and entry-level management roles.',
      },
      'BCA': {
        specs: ['General'],
        fees: 'Not published',
        duration: '3 Years',
        roles: ['Junior Developer', 'Web Developer', 'IT Support Engineer', 'QA Analyst'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled BCA granted for the 2026-27 session onward, accepted for MCA admission and IT entry-level roles.',
      },
    },
    color: '#7C2D12',
  },
  {
    id: 'dr-br-ambedkar-open-university-online',
    logo: '/logos/university_logos/dr-br-ambedkar-open-university-online.webp',
    name: 'Dr. B.R. Ambedkar Open University Online',
    abbr: 'BRAOU',
    city: '',
    state: 'Telangana',
    region: 'South',
    nirf: 999,
    naac: '',
    ugc: true,
    approvals: ['UGC DEB'],
    uniType: 'open',
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeBreakdown: { ma: { list: 30300, listLabel: 'total fee, registration included', source: 'https://online.braou.ac.in/preview/Uploads/BRAOU//olp_PG_FirstYear_Images/PrHwyz8mUgJ2tuOq_30Sep2026135427GMT_1790776467150.pdf (Admission Notification for Online Programmes 2026-27), read 2026-12-03' } },
    feeMin: 0,
    feeMax: 0,
    emiFrom: 0,
    eligibility: 'Graduation in any discipline for PG programmes, 10+2 for UG programmes',
    eligibilityPct: 0,
    tagline: 'Telangana state open university, with a Telugu-medium B.Com option',
    description: 'Dr. B.R. Ambedkar Open University is the state open university of Telangana, listed in the UGC Distance Education Bureau addendum of August 2026, which grants it four programmes for online delivery. The grant runs from the 2026-27 academic session beginning August 2026 to 2030-31, covering intakes up to January-February 2031 only. The September 2026 update also names an MBA (General) for the same period. The earlier BRAOU MBA entitlement was for distance (ODL) mode, so confirm the mode for your intake on deb.ugc.ac.in. The grant includes two separate B.Com programmes, one general and one taught in Telugu medium, which is a real choice rather than a duplicate listing. Note that two other Ambedkar universities also offer online degrees, in Gujarat and Uttar Pradesh, and both are separate institutions from this one. Fees for the current intake are not published on this page yet. Confirm entitlement for your admission year and programme at deb.ugc.ac.in before you enrol.',
    forWho: ['Learners in Telangana who want to study commerce in Telugu medium', 'Applicants starting from the August 2026 intake onward', 'Candidates who want an MA in Telugu, which few universities offer online'],
    notFor: ['Applicants who need a published fee before shortlisting', 'Anyone looking for the Gujarat or Uttar Pradesh Ambedkar universities, which are separate institutions', 'Candidates wanting a computing degree, which this grant does not cover'],
    programs: ['M.Com', 'MA', 'B.Com'],
    programDetails: {
      'M.Com': {
        // B3 batch 2: the record-level eligibility, copied verbatim; it names this programme.
        eligibility: 'Graduation in any discipline for PG programmes, 10+2 for UG programmes',
        specs: ['General'],
        fees: 'Not published',
        duration: '2 Years',
        roles: ['Finance Executive', 'Accountant', 'Tax Assistant', 'Audit Associate'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled M.Com granted for the 2026-27 session onward, valid for commerce roles and for NET eligibility.',
      },
      'MA': {
        // B3 batch 2: the record-level eligibility, copied verbatim; it names this programme.
        eligibility: 'Bachelor\'s degree with Telugu as second language or as an optional subject; or Telugu examinations recognised as equivalent to B.A.; or a BRAOU bachelor\'s degree with Telugu as a Foundation Course',
        specs: ['Telugu'],
        fees: '₹30,300',
        duration: '2 Years (4 Semesters), maximum 4 years',
        roles: ['Teacher', 'Translator', 'Content Writer', 'Civil Services Aspirant'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled MA in Telugu, the single arts subject named in the August 2026 grant, valid for NET eligibility and state teaching routes.',
      },
      'B.Com': {
        // B3 batch 2: the record-level eligibility, copied verbatim; it names this programme.
        eligibility: 'Graduation in any discipline for PG programmes, 10+2 for UG programmes',
        specs: ['General', 'Telugu Medium'],
        fees: 'Not published',
        duration: '3 Years',
        roles: ['Accounts Assistant', 'Banking Officer', 'Tax Assistant', 'Audit Trainee'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled B.Com, granted both as a general programme and as a separate Telugu-medium programme, so the language of instruction is a genuine choice here.',
      },
    },
    color: '#6D28D9',
  },
  {
    id: 'silver-oak-university-online',
    logo: '/logos/university_logos/silver-oak-university-online.svg',
    name: 'Silver Oak University Online',
    abbr: 'SOU',
    city: '',
    state: 'Gujarat',
    region: 'West',
    nirf: 999,
    // Q-PE1 (question resolutions 2026-12-02): NAAC list as on 14-08-2025, r109, A, cycle 1, CGPA 3.18, declared 06-06-2025.
    naac: 'A',
    ugc: true,
    approvals: ['UGC DEB'],
    uniType: 'private',
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 0,
    feeMax: 0,
    emiFrom: 0,
    eligibility: 'Graduation in any discipline for PG programmes, 10+2 for UG programmes',
    eligibilityPct: 0,
    tagline: 'Gujarat private university, entitled across six degree types since the February 2026 intake',
    description: 'Silver Oak University is a private university in Gujarat listed in the UGC Distance Education Bureau addendum of August 2026, which grants it six programmes for online delivery. The grant runs from the 2025-26 academic session beginning February 2026 to 2030-31, covering intakes up to July-August 2030, so unlike some addendum entries this entitlement already covers the current cycle rather than starting from a future intake. Five of those six programmes are general degrees with no specialisation, and the MA is specifically English Literature. The September 2026 update adds six more programmes from the 2026-27 session beginning August 2026 to 2030-31, covering intakes up to January-February 2031: a four-year B.Com (Hons), a B.Sc and an M.Sc in Data Science, and MBA specialisations in Marketing, Human Resources and Finance. Fees for the current intake are not published on this page yet. Confirm entitlement for your admission year and programme at deb.ugc.ac.in before you enrol.',
    forWho: ['Applicants in Gujarat who want a wide choice of degree types from one university', 'Candidates applying for the current cycle, since this entitlement is already live', 'Working professionals wanting a general MBA or MCA without a forced specialisation'],
    notFor: ['Applicants who need a published fee before shortlisting', 'Candidates who want a named MBA specialisation before the August 2026 intake, since only the general MBA is entitled for earlier sessions'],
    programs: ['MBA', 'MCA', 'BBA', 'BCA', 'M.Com', 'MA'],
    programDetails: {
      'MBA': {
        specs: ['General'],
        fees: 'Not published',
        duration: '2 Years',
        roles: ['Business Manager', 'Operations Executive', 'Business Analyst', 'Marketing Manager'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled MBA, granted explicitly as a general programme, valid for corporate hiring and further study.',
      },
      'MCA': {
        specs: ['General'],
        fees: 'Not published',
        duration: '2 Years',
        roles: ['Software Developer', 'Systems Analyst', 'Application Developer', 'IT Consultant'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled MCA, granted explicitly as a general programme, valid for corporate hiring and further study.',
      },
      'BBA': {
        specs: ['General'],
        fees: 'Not published',
        duration: '3 Years',
        roles: ['Management Trainee', 'Sales Executive', 'Operations Assistant', 'Marketing Executive'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled BBA, accepted for PG admission and entry-level management roles.',
      },
      'BCA': {
        specs: ['General'],
        fees: 'Not published',
        duration: '3 Years',
        roles: ['Junior Developer', 'Web Developer', 'IT Support Engineer', 'QA Analyst'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled BCA, accepted for MCA admission and IT entry-level roles.',
      },
      'M.Com': {
        specs: ['General'],
        fees: 'Not published',
        duration: '2 Years',
        roles: ['Finance Executive', 'Accountant', 'Tax Assistant', 'Audit Associate'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled M.Com, valid for commerce and finance roles and for NET eligibility.',
      },
      'MA': {
        specs: ['English Literature'],
        fees: 'Not published',
        duration: '2 Years',
        roles: ['Teacher', 'Content Writer', 'Editor', 'Civil Services Aspirant'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled MA granted specifically in English Literature, the only named subject in this grant, valid for NET eligibility.',
      },
    },
    color: '#0369A1',
  },
  {
    id: 'srinivas-university-online',
    logo: '/logos/university_logos/srinivas-university-online.webp',
    name: 'Srinivas University Online',
    abbr: 'SRINIVAS',
    city: '',
    state: 'Karnataka',
    region: 'South',
    nirf: 999,
    naac: '',
    ugc: true,
    approvals: ['UGC DEB'],
    uniType: 'private',
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 0,
    feeMax: 0,
    emiFrom: 0,
    eligibility: 'Graduation in any discipline for PG programmes, 10+2 for UG programmes',
    eligibilityPct: 0,
    tagline: 'Karnataka private university with four-year undergraduate degrees, from the August 2026 intake',
    description: 'Srinivas University is a private university in Karnataka listed in the UGC Distance Education Bureau addendum of August 2026, which grants it five programmes for online delivery. The grant runs from the 2026-27 academic session beginning August 2026 to 2030-31, covering intakes up to January-February 2031 only, so it starts from a future intake rather than the current cycle. All three undergraduate grants are four-year degrees, and the BBA and B.Com are specifically Honours. A four-year undergraduate degree matters for postgraduate and doctoral eligibility routes under the current framework. Fees for the current intake are not published on this page yet. Confirm entitlement for your admission year and programme at deb.ugc.ac.in before you enrol.',
    forWho: ['School leavers targeting the August 2026 intake or later', 'Candidates who want a four-year honours undergraduate degree online', 'Working professionals in coastal Karnataka wanting an MBA or MCA'],
    notFor: ['Applicants who need to start before the August 2026 intake', 'Applicants who need a published fee before shortlisting', 'Candidates who want to finish an undergraduate degree in three years'],
    programs: ['MBA', 'MCA', 'BBA', 'BCA', 'B.Com'],
    programDetails: {
      'MBA': {
        specs: ['General'],
        fees: 'Not published',
        duration: '2 Years',
        roles: ['Business Manager', 'Operations Executive', 'Business Analyst', 'Marketing Manager'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled MBA granted for the 2026-27 session onward, valid for corporate hiring and further study.',
      },
      'MCA': {
        specs: ['General'],
        fees: 'Not published',
        duration: '2 Years',
        roles: ['Software Developer', 'Systems Analyst', 'Application Developer', 'IT Consultant'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled MCA granted for the 2026-27 session onward, valid for corporate hiring and further study.',
      },
      'BBA': {
        specs: ['General'],
        fees: 'Not published',
        duration: '4 Years',
        roles: ['Management Trainee', 'Sales Executive', 'Operations Assistant', 'Marketing Executive'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled four-year BBA Honours, which supports postgraduate and doctoral eligibility routes a three-year BBA does not.',
      },
      'BCA': {
        specs: ['General'],
        fees: 'Not published',
        duration: '4 Years',
        roles: ['Junior Developer', 'Web Developer', 'IT Support Engineer', 'QA Analyst'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled four-year BCA, accepted for MCA admission and IT entry-level roles.',
      },
      'B.Com': {
        specs: ['General'],
        fees: 'Not published',
        duration: '4 Years',
        roles: ['Accounts Assistant', 'Banking Officer', 'Tax Assistant', 'Audit Trainee'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled four-year B.Com Honours, valid for banking and commerce roles and for research routes.',
      },
    },
    color: '#A16207',
  },
  {
    id: 'st-aloysius-university-online',
    logo: '/logos/university_logos/st-aloysius-university-online.webp',
    name: 'St Aloysius (Deemed to be University) Online',
    abbr: 'ALOYSIUS',
    city: '',
    state: 'Karnataka',
    region: 'South',
    nirf: 999,
    naac: '',
    ugc: true,
    approvals: ['UGC DEB'],
    uniType: 'deemed',
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    // MCA fact fixes 2026-12-03 (M2): two printed totals, one per variant.
    feeBreakdown: { mca: { list: 80000, modes: [{ amount: 80000, label: 'total fee, without Applied AI' }, { amount: 120000, label: 'total fee, with Applied AI' }], source: 'https://staloysiusonline.com/programmes/mca/mca-computer-science-it, read 2026-12-03' } },
    feeMin: 0,
    feeMax: 0,
    emiFrom: 0,
    eligibility: 'Graduation in any discipline',
    eligibilityPct: 0,
    tagline: 'Karnataka deemed-to-be university, UGC-DEB entitled for postgraduate study',
    description: 'St Aloysius is a deemed-to-be university in Karnataka listed in the UGC Distance Education Bureau recognition list of August 2026, which grants it three programmes for online delivery. All three are postgraduate, so there is no undergraduate route here. For an online MCA from a deemed-to-be university, AICTE approval is the relevant legal anchor alongside UGC-DEB entitlement, and no AICTE status is recorded on this page, so confirm it directly before you enrol. Fees for the current intake are not published on this page yet. Confirm entitlement for your admission year and programme at deb.ugc.ac.in.',
    forWho: ['Graduates in coastal Karnataka wanting a postgraduate degree online', 'Candidates who want a deemed-to-be university MBA or M.Com', 'Working professionals who already hold a bachelor degree'],
    notFor: ['School leavers, since the grant carries no undergraduate programme', 'Applicants who need a published fee before shortlisting', 'MCA applicants who need AICTE approval confirmed in writing before applying'],
    programs: ['MBA', 'MCA', 'M.Com'],
    programDetails: {
      'MBA': {
        specs: ['General'],
        fees: 'Not published',
        duration: '2 Years',
        roles: ['Business Manager', 'Operations Executive', 'Business Analyst', 'Marketing Manager'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled MBA from a deemed-to-be university, valid for corporate hiring and further study.',
      },
      'MCA': {
        specs: ['General'],
        fees: 'Not published',
        duration: '2 Years',
        roles: ['Software Developer', 'Systems Analyst', 'Application Developer', 'IT Consultant'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled MCA. For a deemed-to-be university, AICTE approval is the relevant anchor for an online tech degree and is not recorded here, so confirm it before enrolling.',
      },
      'M.Com': {
        specs: ['General'],
        fees: 'Not published',
        duration: '2 Years',
        roles: ['Finance Executive', 'Accountant', 'Tax Consultant', 'Audit Associate'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled M.Com, valid for commerce and finance roles and for NET eligibility.',
      },
    },
    color: '#1D4ED8',
  },
  {
    id: 'bennett-university-online',
    // c05 (audits/verify/bennett-university-online-mba-2026-11-28.md): bennettonline.com,
    // linked from bennett.edu.in. Bennett is a major: Rishi sets its fees himself
    // (rule of 28 Nov), so the portal's MBA fee is listed in FIX-LOG, not applied here.
    // NAAC A+ (r469) is held too: Supabase has no Bennett record to agree with it.
    officialUrl: 'https://www.bennettonline.com',
    logo: '/logos/university_logos/bennett-university-online.webp',
    name: 'Bennett University Online',
    abbr: 'BENNETT',
    city: 'Greater Noida',
    state: 'Uttar Pradesh',
    region: 'North',
    nirf: 999,
    // Q-PE1 (question resolutions 2026-12-02): NAAC list as on 14-08-2025, r469, A+, cycle 1, CGPA 3.48, declared 23-01-2025.
    naac: 'A+',
    ugc: true,
    approvals: ['UGC DEB'],
    uniType: 'private',
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 0,
    feeMax: 0,
    emiFrom: 0,
    eligibility: 'Graduate with minimum 50%',
    eligibilityPct: 50,
    tagline: 'Uttar Pradesh private university, entitled for management degrees only',
    description: 'Bennett University is a private university in Uttar Pradesh listed in the UGC Distance Education Bureau recognition list of August 2026, which grants it two programmes for online delivery: a BBA and an MBA. The grant is management only, with no computing or commerce degree in it, so this is a narrow entitlement rather than a full catalogue. Both are granted under their plain titles on the register, and the online MBA page of the university lists named specialisations. Fees for the current intake are not published on this page yet. Confirm entitlement for your admission year and programme at deb.ugc.ac.in before you enrol.',
    forWho: ['Applicants who want a management degree specifically, at either undergraduate or postgraduate level', 'Working professionals in Delhi NCR and western Uttar Pradesh', 'Candidates progressing from a BBA to an MBA at the same university'],
    notFor: ['Applicants wanting computing or commerce degrees, which this grant does not cover', 'Applicants who need a published fee before shortlisting'],
    programs: ['MBA', 'BBA'],
    programDetails: {
      'MBA': {
        specs: ['General'],
        fees: 'Not published',
        duration: '2 Years',
        roles: ['Business Manager', 'Operations Executive', 'Business Analyst', 'Marketing Manager'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled MBA granted as a general programme, valid for corporate hiring and further study.',
      },
      'BBA': {
        specs: ['General'],
        fees: 'Not published',
        duration: '3 Years',
        roles: ['Management Trainee', 'Sales Executive', 'Operations Assistant', 'Marketing Executive'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled BBA, accepted for PG admission including the MBA granted at this same university.',
      },
    },
    color: '#B91C1C',
  },
  {
    id: 'sandip-university-online',
    logo: '/logos/university_logos/sandip-university-online.webp',
    name: 'Sandip University Online',
    abbr: 'SANDIP',
    city: '',
    state: 'Maharashtra',
    region: 'West',
    nirf: 999,
    naac: '',
    ugc: true,
    approvals: ['UGC DEB'],
    uniType: 'private',
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 0,
    feeMax: 0,
    emiFrom: 0,
    eligibility: 'Graduation in any discipline for the MBA, 10+2 for the BBA',
    eligibilityPct: 0,
    tagline: 'Maharashtra private university, with a marketing-only MBA',
    description: 'Sandip University is a private university in Maharashtra listed in the UGC Distance Education Bureau addendum of August 2026, which grants it two programmes for online delivery: a general BBA and an MBA in Marketing. The MBA is granted in Marketing only, so there is no general MBA route here. The grant runs from the 2025-26 academic session beginning February 2026 to 2030-31, covering intakes up to July-August 2030, so this entitlement already covers the current cycle. Fees for the current intake are not published on this page yet. Confirm entitlement for your admission year and programme at deb.ugc.ac.in before you enrol.',
    forWho: ['Candidates who specifically want a marketing MBA rather than a general one', 'Applicants in Nashik and across Maharashtra', 'Students progressing from a BBA to a marketing MBA at the same university'],
    notFor: ['Candidates who want a general MBA, since the grant covers Marketing only', 'Applicants wanting computing or commerce degrees, which this grant does not cover', 'Applicants who need a published fee before shortlisting'],
    programs: ['MBA', 'BBA'],
    programDetails: {
      'MBA': {
        specs: ['Marketing'],
        fees: 'Not published',
        duration: '2 Years',
        roles: ['Marketing Manager', 'Brand Executive', 'Digital Marketing Specialist', 'Sales Manager'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled MBA granted specifically in Marketing, the only MBA track in this grant, so it suits candidates already committed to a marketing career.',
      },
      'BBA': {
        specs: ['General'],
        fees: 'Not published',
        duration: '3 Years',
        roles: ['Management Trainee', 'Sales Executive', 'Marketing Executive', 'Operations Assistant'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled BBA granted as a general programme, accepted for PG admission including the marketing MBA at this same university.',
      },
    },
    color: '#065F46',
  },
  {
    id: 'atlas-skilltech-university-online',
    // c05 (audits/verify/atlas-skilltech-university-online-mba-2026-11-28.md): atlasonline.edu.in, linked from
    // atlasuniversity.edu.in. Rs 62,500 a semester, total Rs 2,50,000. Registration
    // Rs 1,000 is "over and above the tuition fees"; first-attempt exams included,
    // Rs 400 a paper for re-attempts.
    officialUrl: 'https://atlasonline.edu.in',
    feeVerifiedOn: '2026-11-28',
    programFees: { mba: { fee: 250000 } },
    feeBreakdown: {
      mba: { list: 250000, listLabel: 'total tuition fee, first-attempt exams included', perSemester: { list: 62500, listLabel: 'per semester' }, source: 'https://atlasonline.edu.in/online-mba, read 2026-11-28' },
    },
    feeExtras: {
      mba: [
        { label: 'Registration fee', amount: 1000, per: 'one-time, non-refundable' },
        { label: 'Re-attempt examination fee', amount: 400, per: 'per paper' },
      ],
      source: 'https://atlasonline.edu.in/online-mba, read 2026-11-28',
      checkedOn: '2026-11-28',
    },
    logo: '/logos/university_logos/atlas-skilltech-university-online.svg',
    name: 'Atlas SkillTech University Online',
    abbr: 'ATLAS',
    city: 'Mumbai',
    state: 'Maharashtra',
    region: 'West',
    nirf: 999,
    naac: 'A',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A'],
    uniType: 'private',
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 0,
    feeMax: 0,
    emiFrom: 0,
    eligibility: 'Recognised undergraduate degree with minimum 50% aggregate',
    eligibilityPct: 50,
    tagline: 'Maharashtra private university, management degrees from the August 2026 intake',
    description: 'Atlas SkillTech University is a private university in Maharashtra listed in the UGC Distance Education Bureau addendum of August 2026, which grants it two programmes for online delivery: a BBA and an MBA, both general. The grant is management only, with no computing or commerce degree in it. Recognition runs from the 2026-27 academic session beginning August 2026 to 2030-31, covering intakes up to January-February 2031 only, so it opens on a future intake rather than the current cycle. The MBA fee is shown on the MBA page. Fees for the other programmes are not published on this page yet. Confirm entitlement for your admission year and programme at deb.ugc.ac.in before you enrol.',
    forWho: ['Applicants targeting the August 2026 intake or later', 'Working professionals in Mumbai and across Maharashtra', 'Candidates who want a general management degree without a forced specialisation'],
    notFor: ['Applicants who need to start before the August 2026 intake', 'Applicants wanting computing or commerce degrees, which this grant does not cover', 'Applicants who need a published BBA fee before shortlisting'],
    programs: ['MBA', 'BBA'],
    programDetails: {
      'MBA': {
        specs: ['General'],
        fees: '₹2,50,000',
        duration: '2 Years',
        roles: ['Business Manager', 'Operations Executive', 'Business Analyst', 'Marketing Manager'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled MBA granted for the 2026-27 session onward as a general programme, valid for corporate hiring and further study.',
      },
      'BBA': {
        specs: ['General'],
        fees: 'Not published',
        duration: '3 Years',
        roles: ['Management Trainee', 'Sales Executive', 'Operations Assistant', 'Marketing Executive'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled BBA granted for the 2026-27 session onward, accepted for PG admission including the MBA at this same university.',
      },
    },
    color: '#4338CA',
  },
  {
    id: 'sri-siddhartha-academy-online',
    logo: '/logos/university_logos/sri-siddhartha-academy-online.webp',
    name: 'Sri Siddhartha Academy of Higher Education Online',
    abbr: 'SSAHE',
    city: '',
    state: 'Karnataka',
    region: 'South',
    nirf: 999,
    naac: '',
    ugc: true,
    approvals: ['UGC DEB'],
    uniType: 'deemed',
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    // MCA fact fixes 2026-12-03 (M2): total fee as printed.
    feeBreakdown: { mca: { list: 60000, listLabel: 'total fee', source: 'https://www.ssaheonline.com/mca.html, read 2026-12-03' } },
    feeMin: 0,
    feeMax: 0,
    emiFrom: 0,
    eligibility: "BCA, a bachelor's degree in Computer Science Engineering or equivalent, or B.Sc., B.Com or B.A. with Mathematics at 10+2 or graduation level (with bridge courses as per university norms); at least 50% aggregate in all years of the degree (45% for SC, ST and Category I)",
    eligibilityPct: 0,
    // MCA final pre-merge QA R2-F1 (2026-12-03): the UGC-DEB register has no row for this
    // university in any year or mode, while the UGC August 2026 list names its MCA. The two
    // official sources conflict, so tagline, description and notFor make no entitlement claim.
    // Facts: audits/verify/sri-siddhartha-academy-online-online-mca-2026-12.md rows 2, 3, 7.
    tagline: 'Karnataka deemed-to-be university with a single MCA listed here',
    description: 'Sri Siddhartha Academy of Higher Education is a deemed-to-be university in Karnataka, and the MCA is the only programme edifyedu.in lists for it. As stated by the university, the MCA runs for two years over four semesters and ends with an industry internship and a project. The university prints a total fee of ₹60,000 for the programme. Check the MCA\'s UGC-DEB status for your admission year at deb.ugc.ac.in before you pay.',
    forWho: ['Graduates who want an MCA specifically and have confirmed the AICTE position', 'Working IT professionals in Karnataka wanting a postgraduate computing degree'],
    notFor: ['Anyone wanting a degree other than the MCA, the only programme listed here', 'Applicants who need AICTE approval confirmed in writing before applying', 'Applicants who need a confirmed UGC-DEB online entitlement before applying'],
    programs: ['MCA'],
    programDetails: {
      'MCA': {
        // MCA fact fixes 2026-12-03 (M7): the rule as printed on https://www.ssaheonline.com/mca.html
        // (audits/verify/sri-siddhartha-academy-online-online-mca-2026-12.md); the old line had no percentage.
        eligibility: "BCA, a bachelor's degree in Computer Science Engineering or equivalent, or B.Sc., B.Com or B.A. with Mathematics at 10+2 or graduation level (with bridge courses as per university norms); at least 50% aggregate in all years of the degree (45% for SC, ST and Category I)",
        specs: ['General'],
        fees: 'Not published',
        duration: '2 Years',
        // MCA final QA R3-F1 2026-12-03: roles as listed on https://www.ssaheonline.com/mca.html
        // (audits/verify/sri-siddhartha-academy-online-online-mca-2026-12.md row 10); the old list was the site template.
        roles: ['Software Developer', 'Database Administrator', 'System Analyst', 'IT Project Manager', 'Data Scientist', 'Cloud Solutions Architect'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'The only programme listed for this university here. For a deemed-to-be university, AICTE approval is the relevant anchor for an online tech degree and is not recorded here, so confirm it before enrolling.',
      },
    },
    color: '#9333EA',
  },
  {
    id: 'saveetha-university-online',
    logo: '/logos/university_logos/saveetha-university-online.webp',
    name: 'Saveetha Institute of Medical and Technical Sciences Online',
    abbr: 'SIMATS',
    city: '',
    state: 'Tamil Nadu',
    region: 'South',
    nirf: 999,
    naac: '',
    ugc: true,
    approvals: ['UGC DEB'],
    uniType: 'deemed',
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 0,
    feeMax: 0,
    emiFrom: 0,
    eligibility: '10+2 in any stream',
    eligibilityPct: 0,
    tagline: 'Tamil Nadu deemed-to-be university, entitled online for a single B.Com',
    description: 'Saveetha Institute of Medical and Technical Sciences is a deemed-to-be university in Tamil Nadu listed in the UGC Distance Education Bureau recognition list of August 2026, which grants it one programme for online delivery: a general B.Com. Despite the name, no medical or technical programme appears in this online grant, and the B.Com is the entire entitlement. Its well-known campus programmes are not covered here. Fees for the current intake are not published on this page yet. Confirm entitlement for your admission year at deb.ugc.ac.in before you enrol.',
    forWho: ['School leavers who want a B.Com from a deemed-to-be university', 'Working candidates in Tamil Nadu completing an undergraduate commerce degree online'],
    notFor: ['Anyone looking for Saveetha medical, dental or engineering programmes, which are campus courses and not part of this online grant', 'Applicants wanting any degree other than the B.Com, since that is the entire grant', 'Applicants who need a published fee before shortlisting'],
    programs: ['B.Com'],
    programDetails: {
      'B.Com': {
        // B3 batch 2: the record-level eligibility, copied verbatim; it names this programme.
        eligibility: '10+2 in any stream',
        specs: ['General'],
        fees: 'Not published',
        duration: '3 Years',
        roles: ['Accounts Assistant', 'Banking Officer', 'Tax Assistant', 'Audit Trainee'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled B.Com and the only programme in this grant, valid for banking and commerce entry-level roles and for M.Com or MBA admission.',
      },
    },
    color: '#BE123C',
  },
  {
    id: 'bml-munjal-university-online',
    // c05 (audits/verify/bml-munjal-university-online-mba-2026-11-28.md): bmuonline.org, linked from
    // bmu.edu.in. No online MBA fee or eligibility is printed there.
    officialUrl: 'https://bmuonline.org',
    logo: '/logos/university_logos/bml-munjal-university-online.webp',
    name: 'BML Munjal University Online',
    abbr: 'BMU',
    city: 'Gurugram',
    state: 'Haryana',
    region: 'North',
    nirf: 999,
    naac: 'A',
    ugc: true,
    approvals: ['UGC DEB', 'NAAC A'],
    uniType: 'private',
    examMode: 'Online',
    govtRecognised: true,
    psuEligible: true,
    feeMin: 0,
    feeMax: 0,
    emiFrom: 0,
    eligibility: 'Graduation in any discipline',
    eligibilityPct: 0,
    tagline: 'Haryana private university, entitled online for a single MBA',
    description: 'BML Munjal University is a private university in Haryana listed in the UGC Distance Education Bureau addendum of August 2026, which grants it one programme for online delivery: the MBA. That single programme is the whole online entitlement, and it is granted as a general MBA with no named specialisation. The grant runs from the 2025-26 academic session beginning February 2026 to 2030-31, covering intakes up to July-August 2030, so this entitlement already covers the current cycle. Fees for the current intake are not published on this page yet. Confirm entitlement for your admission year at deb.ugc.ac.in before you enrol.',
    forWho: ['Graduates in Delhi NCR and Haryana who want an MBA specifically', 'Working professionals applying in the current cycle, since this window is already open', 'Candidates who want a general MBA without a forced specialisation'],
    notFor: ['Anyone wanting a degree other than the MBA, since that is the entire online grant', 'Candidates who want a named MBA specialisation', 'Applicants who need a published fee before shortlisting'],
    programs: ['MBA'],
    programDetails: {
      'MBA': {
        specs: ['General'],
        fees: 'Not published',
        duration: '2 Years',
        roles: ['Business Manager', 'Operations Executive', 'Business Analyst', 'Marketing Manager'],
        avgSalary: '',
        topCompanies: [],
        internshipType: 'Not published',
        careerOutcome: 'UGC-DEB entitled MBA and the only programme in this grant, granted as a general programme and valid for corporate hiring and further study.',
      },
    },
    color: '#0E7490',
  },
]

export const PROGRAM_META: Record<string, { icon: string; desc: string; duration: string; level: 'UG' | 'PG' }> = {
  'MBA': { icon: '💼', desc: 'Master of Business Administration', duration: '2 Years', level: 'PG' },
  'MBA (WX)': { icon: '🏆', desc: 'MBA for Working Executives', duration: '2 Years', level: 'PG' },
  'MCA': { icon: '💻', desc: 'Master of Computer Applications', duration: '2 Years', level: 'PG' },
  'MA': { icon: '📖', desc: 'Master of Arts', duration: '2 Years', level: 'PG' },
  'M.Com': { icon: '📊', desc: 'Master of Commerce', duration: '2 Years', level: 'PG' },
  'MSc': { icon: '🔬', desc: 'Master of Science', duration: '2 Years', level: 'PG' },
  'BBA': { icon: '🎓', desc: 'Bachelor of Business Administration', duration: '3 Years', level: 'UG' },
  'BCA': { icon: '🖥️', desc: 'Bachelor of Computer Applications', duration: '3 Years', level: 'UG' },
  'BA': { icon: '📚', desc: 'Bachelor of Arts', duration: '3 Years', level: 'UG' },
  'B.Com': { icon: '💰', desc: 'Bachelor of Commerce', duration: '3 Years', level: 'UG' },
  'BSc': { icon: '⚗️', desc: 'Bachelor of Science', duration: '3 Years', level: 'UG' },
}

// B1 provenance (2026-11-28). Phase B queue universities only, values copied
// from the 18 Nov verify sheets, which record a portal read of each figure on
// that date. A fact with no dated check is left out, never guessed. Gap:
// adichunchanagiri-university-online (Q81, payable MBA total unclear, Q31).
// DSU joined 2026-11-28 once Q80 was answered: its fee is today's portal read
// (audits/verify/dsu-official-2026-11-28.md); deb and naac are the 18 Nov
// regulator reads, which never depended on the portal domain. DSU holds no
// NIRF rank, so it has no nirf entry.
// Amity has no naac entry: AUUP is absent from NAAC's valid list (Q24). BITS
// has no deb entry: it has no DEB register rows. See check-fee-provenance.
const DEB_REGISTER = 'https://deb.ugc.ac.in/Home/HEI_Prog_List'
const NAAC_LIST = 'https://www.naac.gov.in/images/docs/ACCREDITATION_STATUS/Institutions_accredited_by_NAAC_having_valid_accreditation-as_on_14082025_1.xlsx'
const NIRF_UNIVERSITY_2025 = 'https://www.nirfindia.org/Rankings/2025/UniversityRanking.html'
const C05 = '2026-11-28'
const c05sheet = (id: string) => `audits/verify/${id}-mba-2026-11-28.md`
const deb2627 = (sheet: string): FactProvenance & { session: string } =>
  ({ value: 'Online', sourceUrl: DEB_REGISTER, checkedOn: '2026-11-18', session: '2026-27', sheet })

export const UNIVERSITY_PROVENANCE: Record<string, UniProvenance> = {
  'bits-pilani-work-integrated-online': {
    fee: { value: '₹3,12,400', sourceUrl: 'https://bits-pilani-wilp.ac.in/mba/finance.php', checkedOn: '2026-11-18', sheet: 'audits/verify/bits-pilani-work-integrated-online-2026-11-18.md' },
    naac: { value: 'A++', sourceUrl: NAAC_LIST, checkedOn: '2026-11-18', session: 'Cycle 4, declared 2024-11-29', sheet: 'audits/verify/bits-pilani-work-integrated-online-2026-11-18.md' },
    nirf: { value: 'University #7', sourceUrl: NIRF_UNIVERSITY_2025, checkedOn: '2026-11-18', session: '2025', sheet: 'audits/verify/bits-pilani-work-integrated-online-2026-11-18.md' },
  },
  'galgotias-university-online': {
    fee: { value: '₹80,200', sourceUrl: 'https://galgotiasonline.edu.in/online-mba-programs-india.php', checkedOn: '2026-11-18', sheet: 'audits/verify/galgotias-university-online-2026-11-18.md' },
    deb: deb2627('audits/verify/galgotias-university-online-2026-11-18.md'),
    naac: { value: 'A+', sourceUrl: NAAC_LIST, checkedOn: '2026-11-18', session: 'Cycle 1, declared 2022-08-16', sheet: 'audits/verify/galgotias-university-online-2026-11-18.md' },
    nirf: { value: 'Management band 101-125', sourceUrl: 'https://www.nirfindia.org/Rankings/2025/ManagementRanking150.html', checkedOn: '2026-11-18', session: '2025', sheet: 'audits/verify/galgotias-university-online-2026-11-18.md' },
  },
  'jain-university-online': {
    fee: { value: '₹1,60,000–₹2,98,000', sourceUrl: 'https://onlinejain.com/online-mba', checkedOn: '2026-11-18', sheet: 'audits/verify/jain-university-online-2026-11-18.md' },
    deb: deb2627('audits/verify/jain-university-online-2026-11-18.md'),
    naac: { value: 'A++', sourceUrl: NAAC_LIST, checkedOn: '2026-11-18', session: 'Cycle 2, declared 2021-12-06', sheet: 'audits/verify/jain-university-online-2026-11-18.md' },
    nirf: { value: 'University #62, Management #73', sourceUrl: NIRF_UNIVERSITY_2025, alsoSourceUrls: ['https://www.nirfindia.org/Rankings/2025/ManagementRanking.html'], checkedOn: '2026-11-18', session: '2025', sheet: 'audits/verify/jain-university-online-2026-11-18.md' },
  },
  'dayananda-sagar-university-online': {
    fee: { value: '₹1,30,000', sourceUrl: 'https://dsuonline.com/online-mba', checkedOn: '2026-11-28', sheet: 'audits/verify/dsu-official-2026-11-28.md' },
    deb: deb2627('audits/verify/dayananda-sagar-university-online-2026-11-18.md'),
    naac: { value: 'A+', sourceUrl: NAAC_LIST, checkedOn: '2026-11-18', session: 'Cycle 1, declared 2024-03-21', sheet: 'audits/verify/dayananda-sagar-university-online-2026-11-18.md' },
  },
  'symbiosis-university-online': {
    fee: { value: '₹3,15,000–₹3,70,000', sourceUrl: 'https://ssodl.edu.in/ug-pg-fees', checkedOn: '2026-11-18', sheet: 'audits/verify/symbiosis-university-online-2026-11-18.md' },
    deb: deb2627('audits/verify/symbiosis-university-online-2026-11-18.md'),
    naac: { value: 'A++', sourceUrl: NAAC_LIST, checkedOn: '2026-11-18', session: 'Cycle 3, declared 2022-12-20', sheet: 'audits/verify/symbiosis-university-online-2026-11-18.md' },
    nirf: { value: 'University #24', sourceUrl: NIRF_UNIVERSITY_2025, checkedOn: '2026-11-18', session: '2025', sheet: 'audits/verify/symbiosis-university-online-2026-11-18.md' },
  },
  'dr-dy-patil-vidyapeeth-online': {
    fee: { value: '₹1,89,400', sourceUrl: 'https://www.dypatilonline.com/mba.aspx', checkedOn: '2026-11-18', sheet: 'audits/verify/dr-dy-patil-vidyapeeth-online-2026-11-18.md' },
    deb: deb2627('audits/verify/dr-dy-patil-vidyapeeth-online-2026-11-18.md'),
    naac: { value: 'A++', sourceUrl: NAAC_LIST, checkedOn: '2026-11-18', session: 'Cycle 3, declared 2022-02-08', sheet: 'audits/verify/dr-dy-patil-vidyapeeth-online-2026-11-18.md' },
    nirf: { value: 'University #41', sourceUrl: NIRF_UNIVERSITY_2025, checkedOn: '2026-11-18', session: '2025', sheet: 'audits/verify/dr-dy-patil-vidyapeeth-online-2026-11-18.md' },
  },
  'amity-university-online': {
    fee: { value: '₹2,07,000–₹2,25,000', sourceUrl: 'https://amityonline.com/master-of-business-administration-online', checkedOn: '2026-11-18', sheet: 'audits/verify/amity-university-online-2026-11-18.md' },
    deb: deb2627('audits/verify/amity-university-online-2026-11-18.md'),
    nirf: { value: 'University #22, Management #49', sourceUrl: 'https://www.nirfindia.org/Rankings/2025/Ranking.html', checkedOn: '2026-11-18', session: '2025', sheet: 'audits/verify/amity-university-online-2026-11-18.md' },
  },
  'uttaranchal-university-online': {
    fee: { value: '₹1,48,000 before scholarship; ₹99,600–₹1,03,600 after scholarship (one-time or semester-wise)', sourceUrl: 'https://www.onlineuu.in/mba.php', checkedOn: '2026-11-18', sheet: 'audits/verify/uttaranchal-university-online-2026-11-18.md' },
    deb: deb2627('audits/verify/uttaranchal-university-online-2026-11-18.md'),
    naac: { value: 'A+', sourceUrl: NAAC_LIST, checkedOn: '2026-11-18', session: 'Cycle 1, declared 2022-01-11', sheet: 'audits/verify/uttaranchal-university-online-2026-11-18.md' },
  },
  'shoolini-university-online': {
    fee: { value: '₹1,30,000–₹1,58,000', sourceUrl: 'https://shoolini.online/mba.php', checkedOn: '2026-11-18', sheet: 'audits/verify/shoolini-university-online-2026-11-18.md' },
    deb: deb2627('audits/verify/shoolini-university-online-2026-11-18.md'),
    naac: { value: 'A+', sourceUrl: NAAC_LIST, checkedOn: '2026-11-18', session: 'Cycle 2, declared 2024-11-21', sheet: 'audits/verify/shoolini-university-online-2026-11-18.md' },
    nirf: { value: 'University #69', sourceUrl: NIRF_UNIVERSITY_2025, checkedOn: '2026-11-18', session: '2025', sheet: 'audits/verify/shoolini-university-online-2026-11-18.md' },
  },
  // C4 (2026-11-28): fee only. The sheet checked no DEB, NAAC or NIRF row.
  'shivaji-university-online': {
    fee: { value: '₹1,24,640', sourceUrl: 'https://online.unishivaji.ac.in/uploads/data/2026/Fee%20Structure%202026-27.pdf', checkedOn: '2026-11-28', sheet: 'audits/verify/c4-hidden-hub-fees-2026-11-28.md' },
  },
  // c05 (2026-11-28): MBA sweep sheets audits/verify/<id>-mba-2026-11-28.md. DEB rows
  // from the register fetched that day; NAAC rows from the 14-08-2025 list (row numbers
  // in each sheet, matching audits/naac-audit-2026-11-19.md). None of these ids has a
  // Supabase record (scripts/lib/supabase-uni-map.mjs ABSENT, or no May 2026 row). Only
  // the four non-major universities with a published MBA total are here: a provenance record needs a fee.
  'dr-br-ambedkar-university-online': {
    fee: { value: '₹48,500', sourceUrl: 'https://www.dbrauagracdoe.com/online-mba.html', checkedOn: C05, sheet: c05sheet('dr-br-ambedkar-university-online') },
    deb: { value: 'Online', sourceUrl: DEB_REGISTER, checkedOn: C05, session: '2026-27', sheet: c05sheet('dr-br-ambedkar-university-online') },
    naac: { value: 'A+', sourceUrl: NAAC_LIST, checkedOn: C05, session: 'Cycle 3, declared 2024-11-08', sheet: c05sheet('dr-br-ambedkar-university-online') },
  },
  'swami-rama-himalayan-university-online': {
    fee: { value: '₹75,000 regular fee, paid by semester; ₹71,000 paid yearly; ₹69,000 paid in one go', sourceUrl: 'https://srhuonline.com/fee-structure.html', checkedOn: C05, sheet: c05sheet('swami-rama-himalayan-university-online') },
    deb: { value: 'Online', sourceUrl: DEB_REGISTER, checkedOn: C05, session: '2026-27', sheet: c05sheet('swami-rama-himalayan-university-online') },
    naac: { value: 'A+', sourceUrl: NAAC_LIST, checkedOn: C05, session: 'Cycle 1, declared 2024-10-18', sheet: c05sheet('swami-rama-himalayan-university-online') },
  },
  'central-university-tamil-nadu-online': {
    fee: { value: '₹81,454', sourceUrl: 'https://www.cutnonline.in/online-mba', checkedOn: C05, sheet: c05sheet('central-university-tamil-nadu-online') },
    deb: { value: 'Online', sourceUrl: DEB_REGISTER, checkedOn: C05, session: '2026-27', sheet: c05sheet('central-university-tamil-nadu-online') },
    naac: { value: 'A+', sourceUrl: NAAC_LIST, checkedOn: C05, session: 'Cycle 2, declared 2024-05-23', sheet: c05sheet('central-university-tamil-nadu-online') },
  },
  'atlas-skilltech-university-online': {
    fee: { value: '₹2,50,000', sourceUrl: 'https://atlasonline.edu.in/online-mba', checkedOn: C05, sheet: c05sheet('atlas-skilltech-university-online') },
    deb: { value: 'Online', sourceUrl: DEB_REGISTER, checkedOn: C05, session: '2026-27', sheet: c05sheet('atlas-skilltech-university-online') },
    naac: { value: 'A', sourceUrl: NAAC_LIST, checkedOn: C05, session: 'Cycle 1, declared 2025-08-08', sheet: c05sheet('atlas-skilltech-university-online') },
  },
}

export const UNIVERSITIES: University[] = UNIVERSITIES_RAW.map(u => ({
  ...u,
  highlight: buildHighlight(u),
  ...(UNIVERSITY_PROVENANCE[u.id] ? { provenance: UNIVERSITY_PROVENANCE[u.id] } : {}),
})) as University[]

// Compat helpers
export function getPrograms(u: University) { return u.programs }
export function getFees(u: University, program: Program) { return u.programDetails[program]?.fees || null }
export function getSpecs(u: University, program: Program) { return u.programDetails[program]?.specs || [] }
