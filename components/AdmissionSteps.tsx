import { MessageSquare, FileCheck, CreditCard, BookOpen } from 'lucide-react'
import { isSourcedOnlyProgramme } from '@/lib/sourced-only'

const STEPS = [
  { icon: MessageSquare, label: 'Enquire', desc: 'Fill the counsellor form or call us', color: '#3b82f6' },
  { icon: FileCheck, label: 'Verify Docs', desc: 'Marksheets, ID proof, 2 minutes online', color: '#8b5cf6' },
  { icon: CreditCard, label: 'Pay Fees', desc: 'Semester-wise, EMI or one-shot payment', color: '#f59e0b' },
  { icon: BookOpen, label: 'Attend Class', desc: 'LMS access, live sessions start within 7 days', color: '#10b981' },
]

// The eligibility line used to be hard-coded ("any Bachelor's degree, 50%
// aggregate for most; some accept 45%"): wrong for Amity (40%) and unchecked
// for everyone else. It now prints the university's own eligibility string
// from lib/data.ts. That string describes postgraduate entry (a graduation
// requirement), so undergraduate pages, and universities without one, get
// no eligibility sentence rather than a wrong one.
const POSTGRADUATE = new Set(['MBA', 'MCA', 'M.Com', 'MA', 'MSc', 'MBA (WX)'])

// noPaymentModes: the university's fee source names no payment plan
// (hasNoPublishedPaymentPlan, components/FeeBreakdown.tsx), so the step makes
// no semester-wise, EMI or one-shot claim (C4 QA B2, 2026-11-28).
// deliveryUnconfirmed: the programme is in lib/data/mode-unverified-programmes.json,
// so the last step makes no LMS or live-session claim (integ QA 2026-12-02).
export default function AdmissionSteps({ program, eligibility, noPaymentModes, deliveryUnconfirmed }: { program?: string; eligibility?: string; noPaymentModes?: boolean; deliveryUnconfirmed?: boolean } = {}) {
  const elig = program && POSTGRADUATE.has(program) ? eligibility?.trim() : undefined
  // [MA page rules] 2026-12-03: MA pages take the BCA rules below (no unsourced
  // start-date, document or entrance-test line), through one shared predicate.
  const sourcedOnly = isSourcedOnlyProgramme(program)
  const steps = (noPaymentModes
    ? STEPS.map(s => (s.label === 'Pay Fees' ? { ...s, desc: 'Pay the fee as listed by the university' } : s))
    : STEPS)
    // BCA (P0, 2 Dec 2026), MCA (P0, 3 Dec 2026): "live sessions start within 7 days" has no source.
    .map(s => ((deliveryUnconfirmed || sourcedOnly || program === 'MCA') && s.label === 'Attend Class' ? { ...s, desc: 'Confirm the start date and study mode with the university' } : s))
    // BCA fact fixes E (2 Dec 2026): no source lists the documents or a two-minute check.
    .map(s => ((sourcedOnly || program === 'MCA') && s.label === 'Verify Docs' ? { ...s, desc: 'Documents as the university lists them' } : s))
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6">
      <h2 className="text-lg font-bold text-navy mb-5" style={{ color: '#0B1533' }}>Admission Process</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {steps.map((s, i) => (
          <div key={s.label} className="flex flex-col items-center text-center gap-2">
            <div className="relative">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center"
                style={{ background: `${s.color}18` }}
              >
                <s.icon size={20} style={{ color: s.color }} />
              </div>
              <span
                className="absolute -top-1 -right-1 w-5 h-5 rounded-full text-[10px] font-black flex items-center justify-center text-white"
                style={{ background: s.color }}
              >
                {i + 1}
              </span>
            </div>
            <div className="text-sm font-bold text-slate-800">{s.label}</div>
            <div className="text-xs text-slate-500 leading-snug">{s.desc}</div>
          </div>
        ))}
      </div>
      <p className="text-xs text-slate-400 mt-4 text-center">
        {sourcedOnly || program === 'MCA' ? 'Confirm the admission route, including any entrance test, with the university.' : 'No entrance exam required for most programs.'}{elig ? ` Eligibility: ${elig}${/[.)]$/.test(elig) ? '' : '.'}` : ''}
      </p>
    </section>
  )
}
