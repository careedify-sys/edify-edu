import type { University } from '@/lib/data'
import { isSourcedOnlyProgramme } from '@/lib/sourced-only'
import { ClipboardList, BookOpen, Briefcase } from 'lucide-react'
import { isExamCentre, EXAM_CENTRE_LINE, isExamModeUnknown, examUnknownLine, isExamFromHome, EXAM_ONLINE_LINE } from '@/lib/exam-mode'

interface Props {
  u: University
  program: string
  cleanName: string
  // BCA pages (P0, 2 Dec 2026): the exam line from lib/bca-guides.ts bcaExamLine
  // (the guide's sourced mode, else the neutral line). Never u.examMode on BCA.
  examLine?: string
}

export default function SectionExams({ u, program, cleanName, examLine }: Props) {
  const isOnline = u.examMode === 'Online'
  const isAssignment = u.examMode === 'Assignment-based'

  const items = [
    {
      icon: ClipboardList,
      label: 'Exam Mode',
      // B7 / B7b (2026-11-28): no mode is printed without a confirmed record,
      // and "from home" only where the confirmed source says so.
      desc: examLine !== undefined
        ? examLine
        : isExamModeUnknown(u)
        ? examUnknownLine(u)
        : isExamFromHome(u)
        ? 'Online proctored examinations from home. No exam centre visit required.'
        : isOnline && !isExamCentre(u)
        ? EXAM_ONLINE_LINE
        : isExamCentre(u)
          ? `${EXAM_CENTRE_LINE} Confirm your nearest centre with the university before enrolling.`
          : isAssignment
          ? 'Assignment and project-based evaluation. No written end-semester exams.'
          : `${u.examMode}. Confirm exact format with the university before enrolling.`,
    },
    // B3 (2026-11-18): the university's published weighting where a verify
    // sheet records it; a plain "not published" line where its page states
    // none. B3 batch 2: universities with no sourced field get no weighting
    // row at all. The generic "30–40% / 60–70%" line was typed, not sourced.
    ...(u.assessmentWeighting ? [{
      icon: BookOpen,
      label: 'Assessment Pattern',
      desc: u.assessmentWeighting === 'not-published'
        ? `${cleanName} does not publish the internal and end-semester weighting on its ${program} page. Ask the university for it in writing.`
        : `Internal assessment contributes ${u.assessmentWeighting.internal}% and the end-semester examination ${u.assessmentWeighting.external}%, as the university publishes it.`,
    }] : []),
    // BCA (P0, 2 Dec 2026): no university-specific source backs this line.
    // MCA (P0, 3 Dec 2026): same, no MCA source either.
    // [MA page rules] 2026-12-03: nor on MA pages.
    ...(isSourcedOnlyProgramme(program) || program === 'MCA' ? [] : [{
      icon: Briefcase,
      label: 'Capstone / Project',
      desc: `Final semester includes an industry project or research dissertation. Project topic is chosen by the student with faculty guidance.`,
    }]),
  ]

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6">
      <h2 className="text-lg font-bold mb-4" style={{ color: '#0B1533' }}>{cleanName} {program}: Exams and Evaluation</h2>
      <div className="space-y-4">
        {items.map(item => (
          <div key={item.label} className="flex gap-3">
            <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center shrink-0">
              <item.icon size={15} className="text-slate-500" />
            </div>
            <div>
              <div className="text-sm font-semibold text-slate-800">{item.label}</div>
              <div className="text-sm text-slate-500 mt-0.5">{item.desc}</div>
            </div>
          </div>
        ))}
      </div>
      <p className="text-[11px] text-slate-400 mt-4">
        Exam schedules are announced by the university each semester. edifyedu.in recommends confirming exact exam mode directly with the university before applying.
      </p>
    </section>
  )
}
