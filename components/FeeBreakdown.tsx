import Link from 'next/link'
import type { University, ProgramDetail, Program } from '@/lib/data'
import { formatINR } from '@/lib/format'
import { getExactFee, formatExactFee, formatLabelledFee, isLabelledFee, getFeeExtras, formatPublishedSemesterFee } from '@/lib/fees'
import { IndianRupee, AlertTriangle } from 'lucide-react'
import { shouldIndexUniversity } from '@/lib/seo/mode-unverified'
import { programmeEmiFrom } from '@/lib/seo/display-guards'
import { getFeePlans } from '@/lib/fee-plans'
import { FeePlanTable } from './FeePlanTable'

interface Props {
  u: University
  pd: ProgramDetail
  program: string
  cleanName: string
  headingOverride?: string
  // Specialisation slug on a spec page, so a priced track (Amity premium) shows.
  spec?: string
}

// B3 batch 4: universities whose verify sheet says not to publish lender or
// fee-component claims we hold no source for. For these the block drops the
// "EMI available through lending partners" sentence and the "Study Material:
// Included (digital)" row instead of asserting them.
// B3 batch 17 round 2: the six universities whose spec fees.body was swept to the factSweep line render this
// component on those pages, and none has a source for "lending partners" or "Study Material included".
export const NO_UNSOURCED_FEE_COMPONENTS = new Set([
  'vignan-university-online', 'yenepoya-university-online',
  'amrita-vishwa-vidyapeetham-online', 'arka-jain-university-online', 'chandigarh-university-online',
  'chitkara-university-online', 'kurukshetra-university-online', 'lovely-professional-university-online',
  // B3 batch 19 round 2: Christ prints its BBA fee per year and names no lending partner or study material.
  'christ-university-online',
  // 2026-11-28: MAHE's BBA page publishes semester, annual and full payment and a
  // no-cost EMI, but names no lending partner and no study-material inclusion.
  'manipal-academy-higher-education-online',
  // C4 QA F4 (2026-11-28): Shivaji's 2026-27 fee PDF prints Part I and Part I & II
  // columns only, and names no EMI, lender or study-material inclusion.
  'shivaji-university-online',
  // Integ final QA F1 (2026-12-02): C05 gave these four their first MBA fee, so
  // the template lender and study-material lines began to render. CUTN names no
  // EMI or lender and charges study material separately; Dr BR Ambedkar's sheet
  // says EMI "None published"; SRHU and Atlas sheets back nothing on study material.
  'central-university-tamil-nadu-online',
  'dr-br-ambedkar-university-online',
  'swami-rama-himalayan-university-online',
  'atlas-skilltech-university-online',
])

// BCA fact fixes (2026-12-02): these universities got a sourced BCA fee in
// lib/data.ts feeBreakdown.bca. None of their BCA pages or prospectuses names
// a lending partner or says study material is included, so the template lines
// stay off their BCA pages. Scoped to BCA so their other programmes' pages do
// not change.
export const NO_UNSOURCED_BCA_FEE_COMPONENTS = new Set([
  'mangalayatan-university-online', 'university-of-mysore-online', 'guru-ghasidas-vishwavidyalaya-online',
  'srm-university-sikkim-online', 'shobhit-university-online', 'dr-babasaheb-ambedkar-open-university-online',
  'gujarat-university-online', 'charusat-university-online', 'vivekananda-global-university-online',
  'jamia-hamdard-online', 'savitribai-phule-pune-university-online', 'assam-don-bosco-university-online',
  'hindustan-institute-technology-online',
])

/** True when the generic lender and study-material lines must not print for this programme. */
// MCA fact fixes (2026-12-03, decisions M5, inventory L14): no MCA verify sheet
// names a lending partner or says study material is included, for any
// university, so the two template lines never print on an MCA page. Scoped to
// MCA so every other programme's page is unchanged.
export function noUnsourcedFeeComponents(id: string, program: string): boolean {
  // [MA page rules] 2026-12-03: no MA fee source (Parul, IGNOU, CCS, DDU print a
  // fee) names a lending partner or digital study material, so neither line
  // prints on any MA page (audits/ma-inventory-2026-12-03.md 2A row 16).
  if (program === 'MA') return true
  return NO_UNSOURCED_FEE_COMPONENTS.has(id) || (program === 'BCA' && NO_UNSOURCED_BCA_FEE_COMPONENTS.has(id)) || program === 'MCA'
}

/**
 * True only when the fee source is known to name no payment plan: the id is in
 * NO_UNSOURCED_FEE_COMPONENTS AND its sourced feeBreakdown for this programme
 * records no payment modes, no list/net pair, no published per-semester figure,
 * and there is no feePlans table. The admission step then makes no payment-mode
 * claim. Membership of the set alone is not enough: LPU, Amrita and Vignan are in
 * it and do publish payment modes (C4 QA round 3 F1, 2026-11-28). On 2026-11-28
 * this matches Shivaji's MBA only.
 */
export function hasNoPublishedPaymentPlan(u: University, program: Program): boolean {
  if (!noUnsourcedFeeComponents(u.id, program)) return false
  const key = program.toLowerCase().replace(/\./g, '') as keyof NonNullable<University['feeBreakdown']>
  const bd = u.feeBreakdown?.[key]
  const plans = (u.feePlans as Record<string, unknown[]> | undefined)?.[key]
  return !!bd && !bd.modes?.length && !bd.net && !bd.perSemester && !plans?.length
}

export default function FeeBreakdown({ u, pd, program, cleanName, headingOverride, spec }: Props) {
  // 2026-11-13: a university with a payment-mode fee plan (lib/data.ts
  // feePlans) gets that table, its "Fees checked on" date and the counsellor
  // line, and none of the generic rows below, which asserted "Included in
  // total (usually)" for charges we never checked.
  if (getFeePlans(u, program, spec).length) {
    return (
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex items-center gap-2 mb-1">
          <IndianRupee size={16} className="text-slate-400" />
          <h2 className="text-lg font-bold" style={{ color: '#0B1533' }}>{headingOverride || `${cleanName} ${shouldIndexUniversity(u.id) ? 'Online ' : ''}${program} Fees 2026`}</h2>
        </div>
        <FeePlanTable u={u} program={program} spec={spec} title="" />
        <Link href="/contact" className="inline-block mt-2 bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold px-4 py-2 rounded-lg no-underline">
          Talk to our counsellor
        </Link>
      </section>
    )
  }

  // Sprint 1 FIX 2: single canonical fee source. When getDisplayFee returns
  // ok:false the numeric range is suppressed and the block renders a
  // counsellor-verification CTA instead of a wrong number.
  // 2026-10-27: exact rupees via getExactFee (getDisplayFee still gates). The
  // total used getDisplayFee's range, parsed from abbreviated pd.fees, and the
  // per-semester row divided that total by 4 or 6. Now the semester row shows
  // only a figure the university publishes.
  const exact = getExactFee(u, program as Program)
  const totalText = formatExactFee(exact)
  const semText = formatPublishedSemesterFee(exact)

  if (!totalText) {
    return (
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex items-center gap-2 mb-1">
          <IndianRupee size={16} className="text-slate-400" />
          <h2 className="text-lg font-bold" style={{ color: '#0B1533' }}>
            {headingOverride || `${cleanName} ${shouldIndexUniversity(u.id) ? 'Online ' : ''}${program} Fees 2026`}
          </h2>
        </div>
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 mt-3">
          <p className="text-sm text-amber-900 font-semibold mb-1">
            {/* Hub template audit 2026-12-02: was "Fee structure verified by our
                counsellor.", a verification no record backs. */}
            Fee on request from our counsellor.
          </p>
          <p className="text-xs text-amber-800 mb-3">
            Our published data for this programme is being cross-checked. Talk to our counsellor for the current confirmed fee and EMI options.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold px-4 py-2 rounded-lg no-underline"
          >
            Talk to counsellor
          </Link>
        </div>
      </section>
    )
  }

  const rows = [
    // QA 2026-11-28 (F1): a labelled fee (tuition only, payment routes, list vs
    // net) is not a total, so its row says "Programme fee" and keeps the label.
    isLabelledFee(exact)
      ? { label: 'Programme fee', value: formatLabelledFee(exact) ?? totalText, highlight: true }
      : { label: 'Total Program Fee', value: totalText, highlight: true },
    ...(semText ? [{ label: 'Per Semester', value: semText }] : []),
    ...(programmeEmiFrom(u, program) > 0 ? [{ label: 'EMI starts from', value: `${formatINR(u.emiFrom)}/month` }] : []),
    // A9 (2026-11-18): an "Exam Fee: Included in total (usually)" row was
    // printed for every university. No record carries an exam-fee field, so
    // the row is gone rather than guessed. B3 batch 2: the same for the
    // "Registration / Admission Fee: Included in total" row, which was false
    // for Adichunchanagiri and Shoolini. Charges a verify sheet records as
    // separate (u.feeExtras) print as their own rows, never added in.
    // 2026-11-28: keyed by programme (BBA extras for MAHE and Amrita), so an
    // MBA charge still never prints on another programme's hub.
    ...getFeeExtras(u, program as Program).map(e => ({
      label: e.label,
      value: `${formatINR(e.amount)}${e.per ? ` ${e.per}` : ''}, charged separately`,
    })),
    ...(noUnsourcedFeeComponents(u.id, program) ? [] : [{ label: 'Study Material', value: 'Included (digital)' }]),
  ]
  const unsourcedOk = !noUnsourcedFeeComponents(u.id, program)

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6">
      <div className="flex items-center gap-2 mb-1">
        <IndianRupee size={16} className="text-slate-400" />
        <h2 className="text-lg font-bold" style={{ color: '#0B1533' }}>{headingOverride || `${cleanName} ${shouldIndexUniversity(u.id) ? 'Online ' : ''}${program} Fees 2026`}</h2>
      </div>
      <p className="text-sm text-slate-500 mb-4">
        {unsourcedOk
          ? <>Fee structure for {program}. Payment is accepted semester-wise or in full. EMI available through lending partners.</>
          : <>Fee structure for {program}. Confirm the payment schedule with our counsellor before you pay.</>}
      </p>

      <div className="rounded-lg overflow-hidden border border-slate-200">
        <table className="w-full text-sm">
          <tbody>
            {rows.map((row, i) => (
              <tr key={row.label} className={i % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                <td className="px-4 py-2.5 text-slate-600">{row.label}</td>
                <td className={`px-4 py-2.5 text-right font-semibold ${row.highlight ? 'text-navy' : 'text-slate-700'}`} style={row.highlight ? { color: '#0B1533' } : {}}>
                  {row.value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-start gap-2 mt-3 p-3 rounded-lg bg-amber-50 border border-amber-100">
        <AlertTriangle size={14} className="text-amber-500 shrink-0 mt-0.5" />
        <p className="text-xs text-amber-800">
          Fees can change between intakes. Talk to our counsellor for your intake’s fee. edifyedu.in does not collect any fees.
        </p>
      </div>
    </section>
  )
}
