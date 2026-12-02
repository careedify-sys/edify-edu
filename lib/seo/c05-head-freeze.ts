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
}

const BEFORE_C05: Record<string, Before> = {
  'choudhary-charan-singh-university-online': { naac: '' },
  'pt-sundarlal-sharma-open-university-online': { naac: '', city: '' },
  'university-of-calicut-online': { naac: '' },
  'dr-br-ambedkar-university-online': { naac: '', city: '', mbaFeeless: true },
  'sri-venkateswara-university-online': { naac: '', city: '' },
  'swami-rama-himalayan-university-online': { naac: '', city: '', mbaFeeless: true },
  'central-university-tamil-nadu-online': { naac: '', city: '', mbaFeeless: true },
  'bennett-university-online': { city: '' },
  'atlas-skilltech-university-online': { naac: '', city: '', mbaFeeless: true },
  'bml-munjal-university-online': { naac: '', city: '' },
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

export function headView<T extends University | undefined | null>(u0: T): T {
  if (!u0) return u0
  const u1 = (BCA_FEE_ADDED_20261202.has(u0.id) ? withoutBcaFee(u0) : u0) as NonNullable<T>
  const u = (BCA_HEAD_DERIVED_FEE.has(u1.id) ? withoutBcaPdFee(u1) : u1) as NonNullable<T>
  const b = BEFORE_C05[u.id]
  if (!b) return u as T
  const v: University = { ...u }
  if (b.naac !== undefined) v.naac = b.naac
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

/** For slim-record counts in heads (programme spec pages, /fees title). */
export function headFeeMin(id: string, feeMin: number): number {
  return BEFORE_C05[id]?.feeMin ?? feeMin
}
export function headMbaSpecs(id: string, specs: string[] | undefined): string[] | undefined {
  return BEFORE_C05[id]?.mbaSpecs ?? specs
}
