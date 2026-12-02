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

/** The record as the head templates saw it before c05. Titles, descriptions and keywords only. */
export function headView<T extends University | undefined | null>(u: T): T {
  if (!u) return u
  const b = BEFORE_C05[u.id]
  if (!b) return u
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
