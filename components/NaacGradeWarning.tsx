import type { University } from '@/lib/data'
import { AlertTriangle } from 'lucide-react'

// MBA sweep C00 (2026-11-28). CLAUDE.md: a university with a NAAC grade below
// B++ is flagged in a warning callout. VTU holds NAAC B+ (cycle 1, CGPA 2.73,
// declared 29-03-2022, NAAC valid-accreditation list as on 14-08-2025;
// audits/verify/vtu-online-mba-2026-11-28.md row 9), and no programme page said
// so. Driven by u.naac only, so it follows the record and needs no typed grade.
const BELOW_B_PLUS_PLUS = new Set(['B+', 'B', 'C'])

export function isNaacBelowBPlusPlus(u: Pick<University, 'naac'>): boolean {
  return BELOW_B_PLUS_PLUS.has((u.naac ?? '').trim())
}

export default function NaacGradeWarning({ u, cleanName }: { u: University; cleanName: string }) {
  if (!isNaacBelowBPlusPlus(u)) return null
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-5">
      <div className="callout-warning rounded-xl border border-red-200 bg-red-50 px-5 py-4" role="note">
        <div className="flex items-start gap-2">
          <AlertTriangle size={16} className="text-red-500 mt-0.5 shrink-0" />
          <div className="text-sm text-red-800">
            <p className="font-bold mb-1">NAAC grade below B++</p>
            <p>
              {cleanName} holds NAAC {u.naac}, below the B++ level edifyedu.in treats as the floor for a confident
              recommendation. Check the current grade on naac.gov.in, and the UGC-DEB entitlement for your intake on
              deb.ugc.ac.in, before you pay any fee.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
