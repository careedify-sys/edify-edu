// lib/seo/c05-head-freeze.ts
//
// Title and meta freeze (2026-11-28, c05). The c05 batch corrected NAAC grades,
// cities, MBA fees and Sage's MBA specialisations from the 28 Nov fact-checker
// sheets (audits/verify/<id>-mba-2026-11-28.md). The head templates build titles,
// descriptions and keywords from those fields, so the fix alone would rewrite
// the heads of about 60 pages. A title or meta change needs Rishi's sign-off;
// until he gives it, generateMetadata reads these universities through
// headView(), which returns those fields exactly as they stood on origin/main
// (5ccbe37) before c05. Page bodies, schema and robots read the real record.
//
// The values below are what the head printed before; they are NOT facts to show
// anywhere else (Sage's range and specs have no official source, see FIX-LOG).
// Remove an id to let its head follow the real record.
import type { University } from '@/lib/data'

type Before = {
  naac?: string
  city?: string
  /** MBA fee was 'Not published' with no programFees or feeBreakdown. */
  mbaFeeless?: true
  feeMin?: number
  feeMax?: number
  mbaFees?: string
  mbaSpecs?: string[]
  /**
   * NAAC grade for TITLES only (2026-12-02). headView prints it in every head;
   * descView puts the record's grade back for descriptions.
   */
  titleNaac?: string
}

const BEFORE_C05: Record<string, Before> = {
  'choudhary-charan-singh-university-online': { naac: '' },
  'pt-sundarlal-sharma-open-university-online': { naac: '', city: '' },
  'university-of-calicut-online': { naac: '' },
  'dr-br-ambedkar-university-online': { naac: '', city: '', mbaFeeless: true },
  'sri-venkateswara-university-online': { naac: '', city: '' },
  'swami-rama-himalayan-university-online': { naac: '', city: '', mbaFeeless: true },
  'central-university-tamil-nadu-online': { naac: '', city: '', mbaFeeless: true },
  // Q-PE1 (2026-12-02): Bennett gained NAAC A+ in lib/data.ts; its titles keep the grade-less form.
  'bennett-university-online': { city: '', titleNaac: '' },
  'atlas-skilltech-university-online': { naac: '', city: '', mbaFeeless: true },
  'bml-munjal-university-online': { naac: '', city: '' },
  // Hub facts 2026-12-02 (audits/verify/hub-contradictions-2026-12-02.md, case 9):
  // NAAC's list as on 14-08-2025 has no row for O.P. Jindal Global University (the
  // A row is O.P. Jindal University, Raigarh) and Supabase has none, so lib/data.ts
  // drops the grade. The profile title carried "NAAC A" and titles are frozen, so
  // the title keeps it until Rishi signs off a title change; every description,
  // body and schema reads the record (descView, titleNaac).
  'op-jindal-global-university-online': { titleNaac: 'A' },
  // Q-PE1 (2026-12-02): Silver Oak gained NAAC A in lib/data.ts; its titles keep the grade-less form.
  'silver-oak-university-online': { titleNaac: '' },
  'sage-university-online': {
    feeMin: 60000,
    feeMax: 150000,
    mbaFees: '₹60K – ₹150K',
    mbaSpecs: ['Finance', 'Marketing', 'Human Resource Management', 'Operations Management', 'Data Science', 'Digital Marketing', 'International Business'],
  },
}

export function isC05HeadFrozen(id: string): boolean {
  return id in BEFORE_C05
}

// BCA fact fixes (2026-12-02): these universities got their first sourced BCA
// fee in lib/data.ts feeBreakdown.bca. Titles and metas are frozen (no title
// changes), so the head templates and the /fees head count read the record
// without it, exactly as before. Body copy uses the real record. Per-page head
// pins for the same change are in lib/seo/bca-factfix-head-pins.ts.
const BCA_FEE_ADDED_20261202: ReadonlySet<string> = new Set([
  'mangalayatan-university-online', 'hindustan-institute-technology-online', 'guru-ghasidas-vishwavidyalaya-online',
  'dr-babasaheb-ambedkar-open-university-online', 'university-of-mysore-online', 'gujarat-university-online',
  'charusat-university-online', 'vivekananda-global-university-online', 'shobhit-university-online',
  'assam-don-bosco-university-online', 'savitribai-phule-pune-university-online', 'srm-university-sikkim-online',
  'jamia-hamdard-online', 'dr-br-ambedkar-university-online', 'swami-rama-himalayan-university-online',
])

function withoutBcaFee(u: University): University {
  if (!u.feeBreakdown?.bca) return u
  const { bca: _b, ...rest } = u.feeBreakdown as Record<string, unknown>
  return { ...u, feeBreakdown: rest as University['feeBreakdown'] }
}

/** The record as the head templates saw it before c05. Titles, descriptions and keywords only. */
// BCA final QA B2 (2026-12-03): programDetails.BCA.fees strings that are our own
// sums, not a published total. With feeBreakdown.bca removed above, the head
// templates fell back to them: SPPU '₹1,31,160' is 3 x ₹43,720 (SPPU sheet row
// R2). The head sees no BCA fee for these, so the title and meta take the
// template's no-fee form. Head only: the body and the robots gate
// (getDisplayFee reads pd.fees) keep the real record, so indexing is unchanged.
const BCA_HEAD_DERIVED_FEE: ReadonlySet<string> = new Set(['savitribai-phule-pune-university-online'])

function withoutBcaPdFee(u: University): University {
  const pd = u.programDetails?.['BCA']
  if (!pd) return u
  return { ...u, programDetails: { ...u.programDetails, BCA: { ...pd, fees: 'Not published' } } }
}

// MCA fact fixes (2026-12-03): the same freeze for the first sourced MCA fee in
// lib/data.ts feeBreakdown.mca. Head templates and the /fees head count read the
// record without it, exactly as before; body copy uses the real record.
const MCA_FEE_ADDED_20261203: ReadonlySet<string> = new Set([
  'desh-bhagat-university-online', 'dr-babasaheb-ambedkar-open-university-online', 'gls-university-online',
  'datta-meghe-university-online', 'guru-ghasidas-vishwavidyalaya-online', 'guru-kashi-university-online',
  'hindustan-institute-technology-online', 'jaipur-national-university-online', 'sgt-university-online',
  'university-of-mysore-online', 'maharishi-markandeshwar-university-online', 'centurion-university-online',
  'charusat-university-online', 'assam-don-bosco-university-online', 'dr-br-ambedkar-university-online',
  'sri-venkateswara-university-online', 'swami-rama-himalayan-university-online', 'st-aloysius-university-online',
  'sri-siddhartha-academy-online',
])

function withoutMcaFee(u: University): University {
  if (!u.feeBreakdown?.mca) return u
  const { mca: _m, ...rest } = u.feeBreakdown as Record<string, unknown>
  return { ...u, feeBreakdown: rest as University['feeBreakdown'] }
}

// MCA fact fixes (2026-12-03), as BCA final QA B2: programDetails.MCA.fees strings
// that are not a published total. GLS ₹1,60,000 is our own 4 x ₹40,000 per semester;
// SGT ₹98,000 has no source (its brochure prints ₹1,41,000). With feeBreakdown.mca
// removed above, the head would fall back to them, so the head sees no MCA fee and
// the title and meta take the no-fee form. Head only: the body and the robots gate
// keep the real record, so indexing is unchanged.
const MCA_HEAD_DERIVED_FEE: ReadonlySet<string> = new Set(['gls-university-online', 'sgt-university-online'])

function withoutMcaPdFee(u: University): University {
  const pd = u.programDetails?.['MCA']
  if (!pd) return u
  return { ...u, programDetails: { ...u.programDetails, MCA: { ...pd, fees: 'Not published' } } }
}

// MA fact fixes (2026-12-03, FIX-LOG "MA fact fixes"): these universities publish
// a different MA fee per subject (IGNOU, PSSOU) or for one subject only (Mody:
// MA Journalism). A head cannot name the subject, so a title or meta on another
// subject's page would carry the wrong figure. The head sees no MA fee for them
// and takes the template's no-fee form. Body, schema and robots read the real
// record: the hub body prints the labelled per-subject figure, and IGNOU's hub
// stays indexed on its programDetails.MA.fees string.
const MA_HEAD_SUBJECT_FEE: ReadonlySet<string> = new Set([
  'ignou-online', 'pt-sundarlal-sharma-open-university-online', 'mody-university-online',
])

function withoutMaFee(u: University): University {
  const pd = u.programDetails?.['MA']
  const fb = u.feeBreakdown as Record<string, unknown> | undefined
  const { ma: _m, ...rest } = fb ?? {}
  return {
    ...u,
    ...(fb ? { feeBreakdown: rest as University['feeBreakdown'] } : {}),
    ...(pd ? { programDetails: { ...u.programDetails, MA: { ...pd, fees: 'Not published' } } } : {}),
  }
}

export function headView<T extends University | undefined | null>(u0: T): T {
  if (!u0) return u0
  const u00 = (MA_HEAD_SUBJECT_FEE.has(u0.id) ? withoutMaFee(u0) : u0) as NonNullable<T>
  const u1 = (BCA_FEE_ADDED_20261202.has(u00.id) ? withoutBcaFee(u00) : u00) as NonNullable<T>
  const u2 = (BCA_HEAD_DERIVED_FEE.has(u1.id) ? withoutBcaPdFee(u1) : u1) as NonNullable<T>
  const u3 = (MCA_FEE_ADDED_20261203.has(u2.id) ? withoutMcaFee(u2) : u2) as NonNullable<T>
  const u = (MCA_HEAD_DERIVED_FEE.has(u3.id) ? withoutMcaPdFee(u3) : u3) as NonNullable<T>
  const b = BEFORE_C05[u.id]
  if (!b) return u as T
  const v: University = { ...u }
  if (b.naac !== undefined) v.naac = b.naac
  if (b.titleNaac !== undefined) v.naac = b.titleNaac
  if (b.city !== undefined) v.city = b.city
  if (b.feeMin !== undefined) v.feeMin = b.feeMin
  if (b.feeMax !== undefined) v.feeMax = b.feeMax
  if (b.mbaFeeless) {
    if (v.feeBreakdown) {
      const { mba: _b, ...rest } = v.feeBreakdown as Record<string, unknown>
      v.feeBreakdown = rest as University['feeBreakdown']
    }
    if (v.programFees) {
      const { mba: _p, ...rest } = v.programFees as Record<string, unknown>
      v.programFees = rest as University['programFees']
    }
  }
  const mba = v.programDetails?.['MBA']
  if (mba && (b.mbaFeeless || b.mbaFees !== undefined || b.mbaSpecs)) {
    v.programDetails = {
      ...v.programDetails,
      MBA: {
        ...mba,
        ...(b.mbaFeeless ? { fees: 'Not published' } : {}),
        ...(b.mbaFees !== undefined ? { fees: b.mbaFees } : {}),
        ...(b.mbaSpecs ? { specs: b.mbaSpecs } : {}),
      },
    }
  }
  return v as T
}

/**
 * The record as head DESCRIPTIONS see it: headView, except that a titleNaac entry's
 * description carries the record's NAAC grade (O.P. Jindal, Bennett, Silver Oak, 2026-12-02).
 */
export function descView<T extends University | undefined | null>(u: T): T {
  if (!u) return u
  const b = BEFORE_C05[u.id]
  if (b?.titleNaac === undefined) return headView(u)
  return { ...headView(u), naac: u.naac } as T
}

/** For slim-record counts in heads (programme spec pages, /fees title). */
export function headFeeMin(id: string, feeMin: number): number {
  return BEFORE_C05[id]?.feeMin ?? feeMin
}
export function headMbaSpecs(id: string, specs: string[] | undefined): string[] | undefined {
  return BEFORE_C05[id]?.mbaSpecs ?? specs
}
