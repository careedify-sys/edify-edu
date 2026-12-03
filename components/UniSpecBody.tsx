// UniSpecBody.tsx — full template for uni×program×spec pages
// When a spec-specific page-content JSON exists, renders the 12-section spec layout.
// Falls back to the generic getSpecContent registry for all other unis/specs.
import React from 'react'
import Link from 'next/link'
import { ChevronRight, CheckCircle } from 'lucide-react'

import type { University, ProgramDetail } from '@/lib/data'
import { getUniversitiesByProgram, getPeerUniversities } from '@/lib/data'
import { getShortUniversityName } from '@/lib/format'
import { getSpecContent, getSpecFallback, getBcaSpecContent, getMcaSpecContent, getMaSpecContent } from '@/lib/content'
import { getSyllabus } from '@/lib/syllabus'
import { bodyDebBasis, isOnDebRegisterBody } from '@/lib/seo/deb-basis'
import { COUPONS } from '@/lib/coupons'
import type { Program } from '@/lib/data'
import { formatRank, preferForProgram } from '@/lib/highlight'
import { getSpecPageContent } from '@/lib/data/page-content'
import type { SpecPageContent } from '@/lib/data/page-content-schema'

import SchemaBlock        from './SchemaBlock'
import StickySectionNav   from './StickySectionNav'
import UniHero            from './UniHero'
import ApprovalBadges     from './ApprovalBadges'
import UniHighlights from './UniHighlights'
import SectionAbout       from './SectionAbout'
import SectionWhoCanApply from './SectionWhoCanApply'
import SectionClasses     from './SectionClasses'
import SectionExams       from './SectionExams'
import SectionSyllabus    from './SectionSyllabus'
import FeeBreakdown, { hasNoPublishedPaymentPlan } from './FeeBreakdown'
import { getFeePlans }    from '@/lib/fee-plans'
import EMIPlans           from './EMIPlans'
import InlineCTA          from './InlineCTA'
import SampleCertificate  from './SampleCertificate'
import AdmissionSteps     from './AdmissionSteps'
import SectionPlacements  from './SectionPlacements'
import BeyondAdmissionSection from './BeyondAdmissionSection'
import TopHirers          from './TopHirers'
import RedFlagsBlock      from './RedFlagsBlock'
import NaacGradeWarning   from './NaacGradeWarning'
import ComparisonTable    from './ComparisonTable'
import HonestVerdict      from './HonestVerdict'
import FAQBlock           from './FAQBlock'
import LastUpdatedStamp   from './LastUpdatedStamp'
import SiblingSpecialisations from './SiblingSpecialisations'
import ReviewKeywordLink from './ReviewKeywordLink'
import { getProgramLinks } from '@/lib/internal-links'
import { getSiblingSpecialisations, isLinkable } from '@/lib/seo/safe-internal-links'
import { resolveSpec, getAllSpecsForProgram } from '@/lib/data/programs'
import { specSlug as toSpecSlug } from '@/lib/data'
import StickyLeadCard     from './StickyLeadCard'
import CouponCard         from './CouponCard'
import QuickFactsCard     from './QuickFactsCard'
import AssuredMarquee    from './AssuredMarquee'
import RequestSyllabusCard from './RequestSyllabusCard'
import { UniversityVideo } from './YouTubeVideo'
import { getExactFee, formatExactFee, feeAnswerSentences } from '@/lib/fees'
import { feeSentence, emiSentence, programmeEmiFrom, NO_PROGRAMME_EMI, programmeEligibility } from '@/lib/seo/display-guards'
import { shouldIndexUniversity, shouldIndexProgramme, programmeModeDoubt, programmeDoubtFaqs } from '@/lib/seo/mode-unverified'
import ProgrammeModeNotice from './ProgrammeModeNotice'
import { splitParagraph } from '@/lib/split-paragraphs'
import { isExamCentre, EXAM_CENTRE_LINE, isExamModeUnknown, examUnknownLine, isExamFromHome } from '@/lib/exam-mode'
// BCA guide (2026-12-02): data/bca-guides/<id>.json, BCA spec pages only.
import { getBcaGuide, appendBcaGuideFaqs, bcaGuideSpecFor, bcaGuideFaqsForSpec, getBcaProfileEligibility, bcaExamLine, bcaGuideBacksLiveSessions } from '@/lib/bca-guides'
import BcaGuideSections, { bcaPartsHaveData, BcaEligibilityBlock, type BcaGuidePart } from './BcaGuideSections'
// MCA guide (2026-12-03): data/mca-guides/<id>.json, MCA spec pages only. Same contract as BCA.
import { getMcaGuide, appendMcaGuideFaqs, mcaGuideSpecFor, mcaGuideFaqsForSpec, getMcaProfileEligibility, mcaExamLine, mcaExamValue, mcaGuideBacksLiveSessions } from '@/lib/mca-guides'
import McaGuideSections, { mcaPartsHaveData, McaEligibilityBlock, type McaGuidePart } from './McaGuideSections'
// [MA guide slot] MA guide (2026-12-03): data/ma-guides/<id>.json, MA subject pages only.
import { getMaGuide, appendMaGuideFaqs, maGuideSubjectFor, maGuideFaqsForSubject, getMaProfileEligibility, maExamLine, maGuideBacksLiveSessions, maSubjectSyllabusAnswer, MA_GATED_VALIDITY_ANSWER } from '@/lib/ma-guides'
import { hasNoOnlineMa, isMaSubjectNotDebOnline } from '@/lib/seo/ma-deb-subjects'
import MaGuideSections, { maPartsHaveData, MaEligibilityBlock, type MaGuidePart } from './MaGuideSections'

// ── Inline bold renderer: converts **text** → <strong> at render time ─────────

function renderBoldInline(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return <strong key={i} className="font-semibold">{part.slice(2, -2)}</strong>
    }
    return <span key={i}>{part}</span>
  })
}

function renderParagraphsWithBold(text: string) {
  if (!text) return null
  // Single-line paragraphs over the house-style length are split at sentence
  // ends first (lib/split-paragraphs.ts); bullet and multi-line ones are not.
  const paras = text.split(/\n\n+/).flatMap(p => (p.includes('\n') ? [p] : splitParagraph(p)))
  return paras.map((para, pi) => {
    const lines = para.split('\n')
    const hasBullets = lines.some(l => l.trimStart().startsWith('- '))

    if (!hasBullets) {
      const nodes: React.ReactNode[] = []
      lines.forEach((line, li) => {
        nodes.push(...renderBoldInline(line))
        if (li < lines.length - 1) nodes.push(<br key={`br-${pi}-${li}`} />)
      })
      return <p key={pi} className="mb-2 last:mb-0">{nodes}</p>
    }

    // Para contains bullet lines — use div wrapper so <ul> is valid
    const segments: React.ReactNode[] = []
    const bulletBuffer: string[] = []
    const headerBuffer: React.ReactNode[] = []

    const flushHeader = (idx: number) => {
      if (headerBuffer.length > 0) {
        segments.push(<span key={`hdr-${pi}-${idx}`}>{[...headerBuffer]}</span>)
        headerBuffer.length = 0
      }
    }
    const flushBullets = (idx: number) => {
      if (bulletBuffer.length > 0) {
        segments.push(
          <ul key={`ul-${pi}-${idx}`} className="list-disc pl-5 my-1 space-y-0.5">
            {bulletBuffer.map((item, i) => (
              <li key={i} className="text-sm">{renderBoldInline(item)}</li>
            ))}
          </ul>
        )
        bulletBuffer.length = 0
      }
    }

    lines.forEach((line, li) => {
      if (line.trimStart().startsWith('- ')) {
        flushHeader(li)
        bulletBuffer.push(line.trimStart().slice(2))
      } else {
        flushBullets(li)
        headerBuffer.push(...renderBoldInline(line))
        const nextIsBullet = lines[li + 1]?.trimStart().startsWith('- ')
        if (li < lines.length - 1 && !nextIsBullet) {
          headerBuffer.push(<br key={`br-${pi}-${li}`} />)
        }
      }
    })
    flushHeader(lines.length)
    flushBullets(lines.length)

    return <div key={pi} className="mb-2 last:mb-0">{segments}</div>
  })
}

// ─────────────────────────────────────────────────────────────────────────────

interface Props {
  u: University
  program: Program
  programSlug: string
  spec: string
  specSlug: string
  pd: ProgramDetail
  keywords?: string
}

// ── Spec JSON section renderers ──────────────────────────────────────────────

function SpecSyllabusSection({
  syllabus,
  spec,
  uniId,
  uniName,
  program,
}: {
  syllabus: NonNullable<SpecPageContent['sections']['syllabus']>
  spec: string
  uniId: string
  uniName: string
  program: Program
}) {
  if (!syllabus.hasData) {
    return (
      <>
        {syllabus.emptyFallback && (
          <section className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-bold mb-3" style={{ color: '#0B1533' }}>
              Syllabus: {spec}
            </h2>
            <div className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
              {syllabus.emptyFallback}
            </div>
            {syllabus.note && (
              <p className="text-xs text-slate-400 mt-3 italic">{syllabus.note}</p>
            )}
          </section>
        )}
        <RequestSyllabusCard uniId={uniId} uniName={uniName} program={program} />
      </>
    )
  }

  // Normalize semesters-array format (Batch 16+ CU/SMU) into flat semXSubjects
  const normalizeSem = (semNum: number) => {
    const flat = syllabus[`sem${semNum}Subjects` as 'sem1Subjects' | 'sem2Subjects' | 'sem3Subjects' | 'sem4Subjects']
    if (flat && flat.length > 0) return flat
    if (!syllabus.semesters) return undefined
    const entry = syllabus.semesters.find(s => s.sem === semNum)
    if (!entry) return undefined
    return entry.subjects.map(s => ({ name: s.name, description: s.desc ?? s.description ?? '' }))
  }
  const sem1 = normalizeSem(1)
  const sem2 = normalizeSem(2)
  const sem3 = normalizeSem(3)
  const sem4 = normalizeSem(4)
  const hasSem12 = (sem1?.length ?? 0) > 0 || (sem2?.length ?? 0) > 0
  const semLabel = (sem: number) => `Semester ${sem}`
  const semGroups = [
    { label: semLabel(1), subjects: sem1 },
    { label: semLabel(2), subjects: sem2 },
    { label: semLabel(3), subjects: sem3 },
    { label: semLabel(4), subjects: sem4 },
  ].filter(g => g.subjects && g.subjects.length > 0)

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6">
      <h2 className="text-lg font-bold mb-4" style={{ color: '#0B1533' }}>
        {hasSem12 ? `Full Programme Syllabus: ${spec}` : `Semester 3 and 4: ${spec} Subjects`}
      </h2>

      {semGroups.map((group, gi) => (
        <div key={gi} className="mb-5">
          <h3 className="text-sm font-bold text-slate-700 mb-3">{group.label}</h3>
          <div className="space-y-2">
            {group.subjects!.map((s, i) => (
              <div key={i} className="flex gap-3 text-sm">
                <span className="shrink-0 font-semibold text-slate-800 w-5">{i + 1}.</span>
                <div>
                  <span className="font-semibold text-slate-800">{s.name}</span>
                  {s.description && (
                    <span className="text-slate-500">, {s.description}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {syllabus.note && (
        <p className="text-xs text-slate-400 mt-4 italic border-t border-slate-100 pt-3">
          {syllabus.note}
        </p>
      )}
    </section>
  )
}

function SpecChooseSection({
  data,
  spec,
}: {
  data: NonNullable<SpecPageContent['sections']['chooseAlternatives']>
  spec: string
}) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6">
      <h2 className="text-lg font-bold mb-4" style={{ color: '#0B1533' }}>
        Choose {spec} If... / Consider Alternatives If...
      </h2>
      <div className="grid sm:grid-cols-2 gap-6">
        {data.chooseIf && data.chooseIf.length > 0 && (
          <div>
            <h3 className="text-sm font-bold text-green-700 mb-3">Choose This If</h3>
            <ul className="space-y-2">
              {data.chooseIf.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                  <CheckCircle size={13} className="text-green-500 mt-0.5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}
        {data.consider && data.consider.length > 0 && (
          <div>
            <h3 className="text-sm font-bold text-red-700 mb-3">Consider Alternatives If</h3>
            <ul className="space-y-2">
              {data.consider.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                  <span className="text-slate-400 mt-0.5 shrink-0 text-base leading-none">→</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  )
}

// MCA fact fixes 2026-12-03 (M11): verify sheets audits/verify/{id}-online-mca-2026-12.md
// row 6. Crescent: host down, row unverifiable. SPPU: portal lists no subjects.
// GLA: no semester list published. Manav Rachna: two official versions differ.
// MATS, Mody: official site blocked, nothing to check the row against.
const MCA_LEGACY_SYLLABUS_OFF = new Set([
  'bs-abdur-rahman-university-online',
  'savitribai-phule-pune-university-online',
  'gla-university-online',
  'manav-rachna-online',
  'mats-university-online',
  'mody-university-online',
])

// ── Main component ───────────────────────────────────────────────────────────

export default function UniSpecBody({ u, program, programSlug, spec, specSlug, pd, keywords }: Props) {
  const cleanName  = getShortUniversityName(u.name)
  // MCA fact fixes 2026-12-03 (M11): the legacy lib/content.ts MCA syllabus rows
  // carry no source. They are hidden where a sourced guide syllabus exists (the
  // guide syllabus prints instead) and where the verify sheet shows the row
  // unverifiable or wrong. MBA, BBA and BCA are unchanged.
  const mcaLegacySyllabusOff = program === 'MCA' && (!!getMcaGuide(u.id)?.syllabus || MCA_LEGACY_SYLLABUS_OFF.has(u.id))
  const syllabus   = getSyllabus(u.id, program, specSlug, mcaLegacySyllabusOff ? { legacy: false } : undefined)
  const peers      = getPeerUniversities(program, u.id, 3)
  const coupon     = COUPONS.find(c => c.universityId === u.id && (c.program === program || c.program === 'All')) || null
  // [BCA page rules] P0 2 Dec 2026: BCA spec pages read only the BCA-safe subset
  // (lib/content.ts getBcaSpecContent), with no MBA/MCA fallback.
  // [MCA page rules] P0 3 Dec 2026: MCA spec pages use the same safe lookup (getMcaSpecContent).
  // [MA page rules] 2026-12-03: MA subject pages read only the MA-safe subset
  // (lib/content.ts getMaSpecContent), with no MBA/MCA fallback.
  const specContent = program === 'BCA' ? getBcaSpecContent(spec) : program === 'MCA' ? getMcaSpecContent(spec) : program === 'MA' ? getMaSpecContent(spec) : (getSpecContent(spec) || getSpecFallback(spec, program))

  // Sibling specialisation links. Built from the same two sources the programme
  // hub uses, canonicalised through resolveSpec so no href is an alias that
  // 308s, then gated on isLinkable so none points at a noindex page.
  // See the block comment on getSiblingSpecialisations.
  const siblingSpecCandidates = (() => {
    const out: { slug: string; name: string }[] = []
    const seen = new Set<string>()
    const add = (raw: string) => {
      const r = resolveSpec(u.id, program, programSlug, raw)
      if (!r || seen.has(r.slug)) return
      seen.add(r.slug)
      out.push(r)
    }
    for (const sp of (pd.specs || [])) add(toSpecSlug(sp))
    for (const row of getAllSpecsForProgram(u.id, programSlug)) add(row.spec_slug)
    return out
  })()
  const siblingSpecs = getSiblingSpecialisations(u.id, programSlug, specSlug, siblingSpecCandidates)
  const specHubHref = isLinkable(`/universities/${u.id}/${programSlug}`)
    ? `/universities/${u.id}/${programSlug}`
    : null
  const siblingSpecBlock = (
    <SiblingSpecialisations
      links={siblingSpecs}
      cleanName={cleanName}
      program={program}
      hubHref={specHubHref}
    />
  )
  // Spec pages were outranking the review blog for the university's head
  // query (Symbiosis /mba/international-business at 73, Amrita /mba/finance
  // at 88). Every spec page under a hub with a keywordLink points at the blog.
  const keywordLink = getProgramLinks(u.id, programSlug)?.keywordLink
  const keywordLinkBlock = keywordLink ? (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <ReviewKeywordLink link={keywordLink} />
    </div>
  ) : null

  // Spec-specific JSON content (Batch 9+) — takes priority over generic specContent
  const specJson = getSpecPageContent(u.id, program.toLowerCase(), specSlug)

  // [BCA guide slot] Generic branch of BCA spec pages only, hidden where the
  // hub hides it (lib/seo/mode-unverified.ts, delivery unconfirmed). Without a
  // guide, or without data for a part, withBca returns the node untouched.
  const bcaGuide = program === 'BCA' && !specJson && shouldIndexProgramme(u.id, program) && !bodyDebBasis(u.id, program)?.deliveryUnconfirmed ? getBcaGuide(u.id) : null
  // [BCA page rules] P0 cleanup, 2 Dec 2026 (audits/bca-inventory-2026-12-02.md
  // 2B, audits/bca-decisions-2026-12-02.md R1/R5). On BCA spec pages only: no
  // TopHirers, Beyond Admission or u.forWho lists, no live-session or
  // university-syllabus claim in the FAQs, eligibility from the guide or the
  // profile, and an exam mode only from the guide.
  const isBca = program === 'BCA'
  // [MCA guide slot + page rules] 3 Dec 2026 (audits/mca-inventory-2026-12-03.md
  // 2B, L1-L18): the BCA rules, for MCA spec pages. mcaLiveGuide is the guide
  // without the specJson condition, for the live-sessions checks (as BCA does).
  const isMca = program === 'MCA'
  const mcaLiveGuide = isMca && shouldIndexProgramme(u.id, program) && !bodyDebBasis(u.id, program)?.deliveryUnconfirmed ? getMcaGuide(u.id) : null
  const mcaGuide = !specJson ? mcaLiveGuide : null
  const mcaLive = isMca && mcaGuideBacksLiveSessions(mcaLiveGuide)
  // The exam line for BCA and MCA spec pages (sources only); undefined elsewhere.
  const bcaExam = isBca ? bcaExamLine(u, bcaGuide) : isMca ? mcaExamLine(u, mcaLiveGuide) : undefined
  // [MA guide slot] Generic branch of MA subject pages only, hidden where the
  // hub hides it. null without a file.
  const maGuide = program === 'MA' && !specJson && shouldIndexProgramme(u.id, program) && !bodyDebBasis(u.id, program)?.deliveryUnconfirmed ? getMaGuide(u.id) : null
  // [MA page rules] 2026-12-03: MA subject pages take the BCA page rules (no
  // TopHirers, Beyond Admission or u.forWho lists, no live-session or
  // generic-syllabus claim in the FAQs, eligibility from the guide or the
  // profile, an exam mode only from the guide).
  const isMa = program === 'MA'
  const maExam = isMa ? maExamLine(u, maGuide) : undefined
  const maSubjectEntry = maGuideSubjectFor(maGuide, specSlug, spec)
  // MA QA F2 (3 Dec 2026): a subject with no online register row, or a
  // university with no online MA row, never answers "Yes. {uni} is UGC DEB
  // approved" (visible FAQ and FAQPage JSON-LD). It prints the per-subject
  // register line MaGuideSections prints on the same page.
  const maDebGated = isMa && (hasNoOnlineMa(u.id) || isMaSubjectNotDebOnline(u.id, specSlug))

  // Exact rupees via getExactFee; this FAQ printed raw pd.fees ("₹1.61L–₹2.00L")
  // or a "₹{feeMin/1000}K+" built from the MBA-led feeMin.
  // A track priced apart from the programme (Amity premium tracks) answers with
  // its own plan, the same rows the fee table and the hero tile show.
  const ownPlan = getFeePlans(u, program, specSlug).find(p => p.specs?.includes(specSlug))
  const ownOneTime = ownPlan?.rows.find(r => /one-time/i.test(r.mode))?.total
  const ownSemester = ownPlan?.rows.find(r => /semester/i.test(r.mode))?.total
  const specFeeText = ownOneTime
    ? `₹${ownOneTime.toLocaleString('en-IN')} paid one-time${ownSemester ? `, or ₹${ownSemester.toLocaleString('en-IN')} paid by semester` : ''}`
    : null
  // QA 2026-11-28 (F1, F2): the programme fee goes through feeAnswerSentences,
  // which keeps a tuition-only or multi-route fee's label instead of "Total fee is".
  const specFeeAnswer = specFeeText
    ? `Total fee is ${specFeeText}.`
    : feeAnswerSentences(getExactFee(u, program as Program), { u, program: program as Program })
  const templateFaqs: { q: string; a: string }[] = [
    { q: `Is ${cleanName} Online ${program} in ${spec} valid for jobs?`, a: maDebGated ? MA_GATED_VALIDITY_ANSWER : bodyDebBasis(u.id, program) ? `${bodyDebBasis(u.id, program)!.sentence}${u.naac ? ` It is NAAC ${u.naac} accredited.` : ''} Confirm in writing that the degree meets the recognition your employer asks for.` : `Yes. ${cleanName} is UGC DEB approved${u.naac ? ` and NAAC ${u.naac} accredited` : ''}.${isBca || isMca || isMa ? ' Confirm in writing that the degree meets the recognition your employer asks for.' : ' The degree is identical to an on-campus degree.'}` },
    { q: `What is the fee for ${program} ${spec} at ${cleanName}?`, a: `${specFeeAnswer ?? 'The fee for the current intake is not published on this page yet.'} ${emiSentence(ownPlan?.rows.find(r => /emi/i.test(r.mode))?.instalment ?? programmeEmiFrom(u, program), program === 'MBA' ? undefined : NO_PROGRAMME_EMI)}` },
    // integ QA 2026-12-02: no live-session claim where the online mode is not confirmed.
    { q: `Can I work while doing ${program} in ${spec} from ${cleanName}?`, a: isBca || isMa ? `Our counsellor can confirm the current class schedule and attendance policy for this programme. ${bcaExam ?? maExam}` : isMca ? `${mcaLive ? `${cleanName} lists live online sessions for this MCA. Confirm the current class schedule and attendance policy with the university.` : 'Our counsellor can confirm the current class schedule and attendance policy for this programme.'} ${bcaExam}` : `${bodyDebBasis(u.id, program)?.deliveryUnconfirmed ? 'Our counsellor can confirm the current class schedule and attendance policy for this programme.' : 'Yes. Live sessions on weekends, recordings available 24/7.'} ${isExamModeUnknown(u) ? examUnknownLine(u) : isExamCentre(u) ? EXAM_CENTRE_LINE : isExamFromHome(u) ? `${u.examMode} assessments. No campus visits required.` : `${u.examMode} assessments.`}` },
    // MA QA N4 (3 Dec 2026): an MA subject is not a specialisation, and "Graduates
    // typically enter {spec}-related roles" had no source. MA asks the university.
    isMa
      ? { q: `What career options does an MA in ${spec} from ${cleanName} lead to?`, a: `edifyedu.in has no checked list of career outcomes for the MA in ${spec}. Ask ${cleanName} which career services it offers on this subject.` }
      : { q: `What career opportunities does ${spec} specialisation offer?`, a: specContent?.careerBeginner?.length ? `${specContent.careerBeginner[0]?.title} and other roles.` : pd.avgSalary ? `Graduates typically enter ${spec}-related roles with salary ranges of ${pd.avgSalary} depending on experience.` : `Graduates typically enter ${spec}-related roles.` },
    { q: isMa ? `What syllabus is covered in the MA in ${spec}?` : `What syllabus is covered in ${spec} specialisation?`, a: isBca || isMca ? `Ask ${cleanName} for the current semester-wise course list for the ${spec} specialisation.` : isMa ? maSubjectSyllabusAnswer(cleanName, spec, maSubjectEntry) : specContent?.skills?.length ? `Key areas include: ${specContent.skills.slice(0, 5).join(', ')}.` : `The specialisation covers core ${spec} subjects along with project work and industry case studies.` },
    { q: `Is ${cleanName} NAAC accredited?`, a: (() => { const r = formatRank(u, preferForProgram(program)); return u.naac ? `Yes. ${cleanName} is NAAC ${u.naac} accredited${r.rank !== null ? ` with a ${r.label} rank` : ''}.` : `No NAAC grade is published on this page yet. Check the current grade at naac.gov.in.` })() },
    { q: `What is the exam mode for ${cleanName} ${program}?`, a: bcaExam ?? maExam ?? (isExamModeUnknown(u) ? examUnknownLine(u) : isExamCentre(u) ? EXAM_CENTRE_LINE : `${u.examMode} assessments.`) },
    { q: `How long is the ${program} ${spec} program at ${cleanName}?`, a: `${pd.duration || '2 years'}.` },
  ]

  // Mode-unverified universities: the template set above answers "yes, valid for
  // jobs", quotes an exam mode and promises weekend live sessions. None of that
  // is established for these records, and schemaFaqs below turns it into
  // FAQPage JSON-LD. See MODE_UNVERIFIED_UNIS in lib/seo/should-index.ts.
  // MBA C02: a programme-level doubt (Shobhit MBA) gets its own set.
  const progDoubt = shouldIndexUniversity(u.id) ? programmeModeDoubt(u.id, program) : null
  const faqs: { q: string; a: string }[] = progDoubt ? programmeDoubtFaqs(cleanName, program, progDoubt, spec) : shouldIndexUniversity(u.id) ? templateFaqs : [
    { q: `Does ${cleanName} offer an online ${program} in ${spec}?`,
      a: `edifyedu.in cannot confirm that it does. The UGC DEB programme register does not list ${cleanName}, and the university advertises on-campus programmes only on its own website. Contact the university directly and check deb.ugc.ac.in.` },
    { q: `Why does this specialisation appear on edifyedu.in?`,
      a: `The UGC list of August 2026 names ${spec} among the programmes granted to ${cleanName}. That list records no delivery mode, so it does not establish that the programme runs online.` },
    { q: `What should I do if I want to study at ${cleanName}?`,
      a: `Approach the university directly for its current programme options and admission process. Confirm the delivery mode and the UGC position in writing before you pay anything.` },
  ]

  // Use spec JSON FAQs for schema when available
  // MBA C02: under a programme-level doubt the JSON FAQs (which may say the
  // programme is UGC-DEB approved) do not reach the page or the schema.
  const schemaFaqs = !progDoubt && specJson?.sections.faqs?.length
    ? specJson.sections.faqs.map(f => ({ q: f.question, a: f.answer }))
    : faqs

  const bcaSpecEntry = bcaGuideSpecFor(bcaGuide, specSlug, spec)
  const withBca = (node: React.ReactNode, after: BcaGuidePart[]) => {
    // [MA guide slot] on an MA subject page the same slots carry the MA guide.
    if (maGuide) return withMa(node, after.map(p => (p === 'specEntry' ? 'subjectEntry' : p === 'specialisations' ? 'subjects' : p) as MaGuidePart))
    if (!bcaGuide || !bcaPartsHaveData(bcaGuide, after, bcaSpecEntry)) return node
    return <>{node}<BcaGuideSections guide={bcaGuide} parts={after} cleanName={cleanName} spec={spec} specEntry={bcaSpecEntry} /></>
  }
  const bcaSpecFaqs = bcaGuideFaqsForSpec(bcaGuide, spec)
  const mcaSpecEntry = mcaGuideSpecFor(mcaGuide, specSlug, spec)
  const withMca = (node: React.ReactNode, after: McaGuidePart[]) => {
    if (!mcaGuide || !mcaPartsHaveData(mcaGuide, after, mcaSpecEntry)) return node
    return <>{node}<McaGuideSections guide={mcaGuide} parts={after} cleanName={cleanName} spec={spec} specEntry={mcaSpecEntry} /></>
  }
  const mcaSpecFaqs = mcaGuideFaqsForSpec(mcaGuide, spec)
  // [MA guide slot] Same contract as withBca, for the MA guide.
  const withMa = (node: React.ReactNode, after: MaGuidePart[]) => {
    if (!maGuide || !maPartsHaveData(maGuide, after, maSubjectEntry)) return node
    return <>{node}<MaGuideSections guide={maGuide} parts={after} cleanName={cleanName} spec={spec} subjectEntry={maSubjectEntry} /></>
  }
  const maSubjectFaqs = maGuideFaqsForSubject(maGuide, spec)

  // Curriculum deep dive section (generic path only)
  const CurriculumDive = () => {
    if (!specContent) return null
    return (
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-bold mb-3" style={{ color: '#0B1533' }}>Curriculum Deep Dive: {spec}</h2>
        {specContent.overview && (
          <p className="text-sm text-slate-600 leading-relaxed mb-4">{specContent.overview}</p>
        )}
        {specContent.skills?.length > 0 && (
          <>
            {/* [BCA page rules] generic subject topics, not this university's courses. */}
            <h3 className="text-sm font-bold text-slate-700 mb-2">{isBca || isMca || isMa ? `Topics in ${spec}` : "Skills You'll Build"}</h3>
            <div className="flex flex-wrap gap-2 mb-4">
              {specContent.skills.slice(0, 10).map(s => (
                <span key={s} className="px-2.5 py-1 bg-blue-50 text-blue-700 border border-blue-100 text-xs rounded-full font-medium">
                  {s}
                </span>
              ))}
            </div>
          </>
        )}
        {specContent.whyChoose?.length > 0 && (
          <>
            <h3 className="text-sm font-bold text-slate-700 mb-2">Why {spec}?</h3>
            <ul className="space-y-1.5 mb-4">
              {/* C03 QA F2: the generic "UGC DEB-approved degree" bullet is dropped on a gated page. */}
              {specContent.whyChoose.filter(w => isOnDebRegisterBody(u.id, program) || !/UGC[- ]?DEB/i.test(w)).slice(0, 4).map((w, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                  <CheckCircle size={12} className="text-green-500 mt-0.5 shrink-0" />
                  {w}
                </li>
              ))}
            </ul>
          </>
        )}
        {specContent.careerBeginner?.length > 0 && (
          <>
            <h3 className="text-sm font-bold text-slate-700 mb-2">Career Path</h3>
            <div className="grid sm:grid-cols-3 gap-2">
              {[
                { label: '0–3 Yrs', items: specContent.careerBeginner?.slice(0, 2) },
                { label: '3–7 Yrs', items: specContent.careerMid?.slice(0, 2) },
                { label: '7+ Yrs',  items: specContent.careerSenior?.slice(0, 2) },
              ].map(col => col.items?.length ? (
                <div key={col.label} className="p-3 rounded-lg bg-slate-50 border border-slate-100">
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-wide mb-2">{col.label}</div>
                  {col.items.map(c => (
                    <div key={c.title} className="text-xs text-slate-700 font-semibold mb-0.5">{c.title}</div>
                  ))}
                </div>
              ) : null)}
            </div>
          </>
        )}
      </section>
    )
  }

  return (
    <>
      <SchemaBlock u={u} pd={pd} program={program} programSlug={programSlug} spec={spec} specSlug={specSlug} coupon={coupon} faqs={schemaFaqs} keywords={keywords} />
      <AssuredMarquee />

      <div className="page-shell">
        <div style={{ height: 3, background: u.color }} />

        {/* Breadcrumb */}
        <nav className="bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
            <div className="flex items-center gap-1.5 text-xs text-slate-500 flex-wrap">
              <Link href="/" className="hover:text-amber-600 no-underline">Home</Link>
              <ChevronRight size={11} />
              <Link href="/universities" className="hover:text-amber-600 no-underline">Universities</Link>
              <ChevronRight size={11} />
              <Link href={`/universities/${u.id}`} className="hover:text-amber-600 no-underline">{cleanName}</Link>
              <ChevronRight size={11} />
              <Link href={`/universities/${u.id}/${programSlug}`} className="hover:text-amber-600 no-underline">Online {program}</Link>
              <ChevronRight size={11} />
              <span className="font-semibold" style={{ color: '#F4A024' }}>{spec}</span>
            </div>
          </div>
        </nav>

        {/* Hero */}
        <UniHero u={u} program={program} pd={pd} cleanName={cleanName} spec={spec} specSlug={specSlug} />

        {/* Sticky section navigation */}
        <StickySectionNav items={[
          { id: 'about', label: 'About' },
          { id: 'syllabus', label: 'Syllabus' },
          { id: 'fees', label: 'Fees' },
          { id: 'reviews', label: 'Reviews' },
          { id: 'faqs', label: 'FAQs' },
        ]} />

        {/* NAAC below B++ warning (CLAUDE.md), driven by u.naac */}
        <NaacGradeWarning u={u} cleanName={cleanName} />

        {/* 2-column body */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <div className="flex flex-col lg:flex-row gap-8">

            {/* ── MAIN COLUMN ── */}
            <main className="flex-1 min-w-0 space-y-6">

              {specJson ? (
                // ── Spec JSON path: 12-section focused layout ──────────────
                <>
                  {/* TL;DR */}
                  {specJson.sections.tldr && (
                    <div className="rounded-xl border border-amber-200 bg-amber-50 px-5 py-3">
                      <span className="text-xs font-black text-amber-700 uppercase tracking-wide mr-2">TL;DR</span>
                      <span className="text-sm text-slate-700">{specJson.sections.tldr}</span>
                    </div>
                  )}

                  {/* Approvals */}
                  <div className="rounded-xl border border-slate-200 bg-white p-5">
                    <ApprovalBadges
                      approvals={u.approvals} universityId={u.id} program={program} specSlug={isMa ? specSlug : undefined} debUnconfirmed={!!progDoubt}
                      naac={u.naac}
                      nirf={u.nirf}
                      nirfMgt={u.nirfMgt}
                      nirfEng={u.nirfEng}
                      nirfEngYear={u.nirfEngYear}
                  nirfYear={u.nirfYear}
                      highlight={u.highlight}
                      layout="row"
                    />
                  </div>

                  {/* §2B Highlights. Null unless the university has `highlights`. */}
                  <UniHighlights u={u} program={program} cleanName={cleanName} />

                  {/* §3 About this specialisation */}
                  {specJson.sections.about?.body && (
                    <section className="rounded-xl border border-slate-200 bg-white p-6">
                      <h2 className="text-lg font-bold mb-3" style={{ color: '#0B1533' }}>
                        About This Specialisation
                      </h2>
                      <div className="text-sm text-slate-600 leading-relaxed">
                        {renderParagraphsWithBold(specJson.sections.about.body)}
                      </div>
                    </section>
                  )}

                  {/* §3A Our video review (lib/videos.ts) */}
                  {/* MCA fact fixes 2026-12-03: the review videos are MBA reviews; none on MCA. */}
                  {program !== 'MCA' && <UniversityVideo ids={[u.id]} pageUrl={`https://edifyedu.in/universities/${u.id}/${programSlug}/${specSlug}`} />}

                  {/* §4 Syllabus */}
                  {specJson.sections.syllabus && (
                    <SpecSyllabusSection
                      syllabus={specJson.sections.syllabus}
                      spec={spec}
                      uniId={u.id}
                      uniName={cleanName}
                      program={program}
                    />
                  )}

                  {/* §5 Who Hires */}
                  {specJson.sections.whoHires?.body && (
                    <section className="rounded-xl border border-slate-200 bg-white p-6">
                      <h2 className="text-lg font-bold mb-3" style={{ color: '#0B1533' }}>
                        Who Hires {spec} MBAs
                      </h2>
                      <div className="text-sm text-slate-600 leading-relaxed">
                        {renderParagraphsWithBold(specJson.sections.whoHires.body)}
                      </div>
                    </section>
                  )}

                  {/* §6 Skills */}
                  {specJson.sections.skills?.body && (
                    <section className="rounded-xl border border-slate-200 bg-white p-6">
                      <h2 className="text-lg font-bold mb-3" style={{ color: '#0B1533' }}>
                        Skills You Develop
                      </h2>
                      <div className="text-sm text-slate-600 leading-relaxed">
                        {renderParagraphsWithBold(specJson.sections.skills.body)}
                      </div>
                    </section>
                  )}

                  {/* §7 Comparisons */}
                  {specJson.sections.comparisons?.body && (
                    <section className="rounded-xl border border-slate-200 bg-white p-6">
                      <h2 className="text-lg font-bold mb-3" style={{ color: '#0B1533' }}>
                        How {cleanName} Compares for {spec}
                      </h2>
                      <div className="text-sm text-slate-600 leading-relaxed">
                        {renderParagraphsWithBold(specJson.sections.comparisons.body)}
                      </div>
                    </section>
                  )}

                  {/* §8 Fees. A university with a payment-mode fee plan shows that
                      table from lib/data.ts, not the JSON prose, which carries typed
                      fees that drift (Amity Healthcare said ₹3,29,000 for ₹3,29,200). */}
                  {/* A file swept of typed fees (metadata.factSweep, batch 3.1,
                      2026-11-14) also renders the fee from lib/data.ts. */}
                  {getFeePlans(u, program, specSlug).length > 0 || specJson.metadata?.factSweep ? (
                    <FeeBreakdown u={u} pd={pd} program={program} cleanName={cleanName} spec={specSlug} />
                  ) : specJson.sections.fees?.body && (
                    <section className="rounded-xl border border-slate-200 bg-white p-6">
                      <h2 className="text-lg font-bold mb-3" style={{ color: '#0B1533' }}>
                        Fees and Payment
                      </h2>
                      <div className="text-sm text-slate-600 leading-relaxed">
                        {renderParagraphsWithBold(specJson.sections.fees.body)}
                      </div>
                    </section>
                  )}

                  {/* §9 Certificate — image first, supporting text below */}
                  <SampleCertificate universityId={u.id} program={program} universityName={cleanName} />
                  {specJson.sections.certificate?.body && (
                    <div className="rounded-xl border border-slate-200 bg-slate-50 px-6 py-4">
                      <div className="text-xs text-slate-500 leading-relaxed">
                        {renderParagraphsWithBold(specJson.sections.certificate.body)}
                      </div>
                    </div>
                  )}

                  <InlineCTA
                    text="Not sure if this fits your budget? Our counsellor compares EMI plans across universities for free."
                    linkText="Talk to counsellor"
                    href="/contact"
                    variant="primary"
                  />

                  {/* §10 Reviews. CTA only until first-party rows exist */}
                  <section className="rounded-xl border border-slate-200 bg-white p-6">
                    <h2 className="text-lg font-bold mb-2" style={{ color: '#0B1533' }}>Studied here?</h2>
                    <p className="text-sm text-slate-600 mb-4">
                      Share your experience and help the next student decide.
                    </p>
                    <Link
                      href={`/review/${u.id}`}
                      className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-white no-underline"
                      style={{ background: '#0B1533' }}
                    >
                      Write a review
                    </Link>
                  </section>

                  <InlineCTA
                    text={`Compare ${spec} MBA at other universities.`}
                    linkText={`Compare MBA universities`}
                    href={`/programs/mba`}
                    variant="compare"
                  />

                  {/* §11 FAQs */}
                  <FAQBlock faqs={schemaFaqs} title={`${cleanName} ${shouldIndexUniversity(u.id) ? 'Online ' : ''}${program} FAQs`} />

                  {/* §12 Choose / Alternatives */}
                  {specJson.sections.chooseAlternatives && (
                    <SpecChooseSection
                      data={specJson.sections.chooseAlternatives}
                      spec={spec}
                    />
                  )}

                  {siblingSpecBlock}
                  {keywordLinkBlock}

                  <LastUpdatedStamp program={program} universityId={u.id} />

                  <div className="pt-2 flex gap-4 flex-wrap text-sm font-semibold">
                    <Link href={`/universities/${u.id}/${programSlug}`} className="no-underline" style={{ color: '#F4A024' }}>
                      ← All {cleanName} {program} Specialisations
                    </Link>
                    <Link href={`/universities/${u.id}`} className="no-underline text-slate-500 hover:text-slate-700">
                      All {cleanName} Programs
                    </Link>
                  </div>
                </>
              ) : (
                // ── Generic path: existing template (all other unis/specs) ──
                <>
                  <div className="rounded-xl border border-slate-200 bg-white p-5">
                    <ApprovalBadges
                      approvals={u.approvals} universityId={u.id} program={program} specSlug={isMa ? specSlug : undefined} debUnconfirmed={!!progDoubt}
                      naac={u.naac}
                      nirf={u.nirf}
                      nirfMgt={u.nirfMgt}
                      nirfEng={u.nirfEng}
                      nirfEngYear={u.nirfEngYear}
                  nirfYear={u.nirfYear}
                      highlight={u.highlight}
                      layout="row"
                    />
                  </div>
                  <UniHighlights u={u} program={program} cleanName={cleanName} />
                  <ProgrammeModeNotice uniId={u.id} program={program} />
                  {/* [BCA guide slot] this spec's guide entry follows About. */}
                  {withMca(withBca(<SectionAbout u={u} program={program} pd={pd} cleanName={cleanName} spec={spec} />, ['specEntry']), ['specEntry'])}
                  {/* MCA fact fixes 2026-12-03: the review videos are MBA reviews; none on MCA. */}
                  {program !== 'MCA' && <UniversityVideo ids={[u.id]} pageUrl={`https://edifyedu.in/universities/${u.id}/${programSlug}/${specSlug}`} />}
                  <SectionWhoCanApply u={u} program={program} cleanName={cleanName} hideLists={isBca || isMca || isMa} />
                  {/* Suppressed for mode-unverified universities: both sections
                      assert online delivery. See lib/seo/should-index.ts. */}
                  {shouldIndexProgramme(u.id, program) && (
                    <>
                      <SectionClasses u={u} program={program} cleanName={cleanName} examLine={bcaExam ?? maExam} liveBacked={isBca ? bcaGuideBacksLiveSessions(shouldIndexProgramme(u.id, program) && !bodyDebBasis(u.id, program)?.deliveryUnconfirmed ? getBcaGuide(u.id) : null) : isMca ? mcaLive : isMa ? maGuideBacksLiveSessions(shouldIndexProgramme(u.id, program) && !bodyDebBasis(u.id, program)?.deliveryUnconfirmed ? getMaGuide(u.id) : null) : undefined} />
                      <SectionExams u={u} program={program} cleanName={cleanName} examLine={bcaExam ?? maExam} />
                    </>
                  )}

                  {/* §8 — Curriculum Deep Dive (replaces SpecializationGrid) */}
                  <CurriculumDive />

                  {/* [BCA guide slot] programme structure follows the syllabus. */}
                  {withMca(withBca(syllabus && (['sem1','sem2','sem3','sem4','sem56','coreSpec','research','capstone'] as const).some(k => !!(syllabus as any)[k]) ? (
                    <SectionSyllabus syllabus={syllabus} program={program} universityName={cleanName} />
                  ) : (
                    <RequestSyllabusCard uniId={u.id} uniName={cleanName} program={program} />
                  ), ['structure']), syllabus ? ['structure'] : ['structure', 'syllabus'])}

                  <FeeBreakdown u={u} pd={pd} program={program} cleanName={cleanName} spec={specSlug} />

                  <InlineCTA
                    text="Not sure if this fits your budget? Our counsellor compares EMI plans across universities for free."
                    linkText="Talk to counsellor"
                    href="/contact"
                    variant="primary"
                  />

                  <EMIPlans u={u} pd={pd} program={program} />
                  <SampleCertificate universityId={u.id} program={program} universityName={cleanName} />
                  {/* [BCA guide slot] eligibility as printed follows the steps. */}
                  {/* [BCA page rules] every BCA spec page gets BcaEligibilityBlock (guide, profile or neutral line). */}
                  {isBca
                    ? <><AdmissionSteps program={program} eligibility={programmeEligibility(u, program)} noPaymentModes={hasNoPublishedPaymentPlan(u, program as Program)} deliveryUnconfirmed={!!bodyDebBasis(u.id, program)?.deliveryUnconfirmed} /><BcaEligibilityBlock guide={bcaGuide} profile={getBcaProfileEligibility(u.id)} cleanName={cleanName} /></>
                    : isMca
                    ? <><AdmissionSteps program={program} eligibility={programmeEligibility(u, program)} noPaymentModes={hasNoPublishedPaymentPlan(u, program as Program)} deliveryUnconfirmed={!!bodyDebBasis(u.id, program)?.deliveryUnconfirmed} /><McaEligibilityBlock guide={mcaLiveGuide} profile={getMcaProfileEligibility(u.id)} cleanName={cleanName} /></>
                    // [MA page rules] every MA subject page gets MaEligibilityBlock; the steps print no eligibility of their own.
                    : isMa
                    ? <><AdmissionSteps program={program} noPaymentModes={hasNoPublishedPaymentPlan(u, program as Program)} deliveryUnconfirmed={!!bodyDebBasis(u.id, program)?.deliveryUnconfirmed} /><MaEligibilityBlock guide={maGuide} profile={getMaProfileEligibility(u.id)} cleanName={cleanName} /></>
                    : withBca(<AdmissionSteps program={program} eligibility={programmeEligibility(u, program)} noPaymentModes={hasNoPublishedPaymentPlan(u, program as Program)} deliveryUnconfirmed={!!bodyDebBasis(u.id, program)?.deliveryUnconfirmed} />, ['eligibility'])}
                  <SectionPlacements pd={pd} cleanName={cleanName} program={program} deliveryUnconfirmed={!!bodyDebBasis(u.id, program)?.deliveryUnconfirmed} />
                  {/* [BCA page rules] neither renders on a BCA spec page (no source). */}
                  {/* [MCA page rules] nor on an MCA spec page (inventory L1, L2). [MA page rules] nor on an MA subject page. */}
                  {!isBca && !isMca && !isMa && <BeyondAdmissionSection cleanName={cleanName} />}
                  {!isBca && !isMca && !isMa && <TopHirers pd={pd} program={program} cleanName={cleanName} />}
                  <section className="rounded-xl border border-slate-200 bg-white p-6">
                    <h2 className="text-lg font-bold mb-2" style={{ color: '#0B1533' }}>Studied here?</h2>
                    <p className="text-sm text-slate-600 mb-4">
                      Share your experience and help the next student decide.
                    </p>
                    <Link
                      href={`/review/${u.id}`}
                      className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-white no-underline"
                      style={{ background: '#0B1533' }}
                    >
                      Write a review
                    </Link>
                  </section>
                  <RedFlagsBlock u={u} program={program} cleanName={cleanName} />

                  <InlineCTA
                    text={`Not the right fit? Compare 15+ other Online ${program} universities.`}
                    linkText={`Compare ${program} universities`}
                    href={`/programs/${programSlug}`}
                    variant="compare"
                  />

                  {peers.length > 0 && (
                    <ComparisonTable current={u} peers={peers} program={program} programSlug={programSlug} />
                  )}

                  <HonestVerdict u={u} program={program} cleanName={cleanName} />

                  <InlineCTA
                    text="Still have questions? Ask our counsellor, free call, no commission."
                    linkText="Ask a counsellor"
                    href="/contact"
                    variant="primary"
                  />

                  {/* [BCA guide slot] programme-wide guide FAQs appended (deduped), then their sources note. */}
                  {/* [MA guide slot] the MA guide's subject-safe FAQs ride the same slot. */}
                  {withMca(withBca(<FAQBlock faqs={appendMaGuideFaqs(appendMcaGuideFaqs(appendBcaGuideFaqs(faqs, bcaSpecFaqs), mcaSpecFaqs), maSubjectFaqs)} title={`${cleanName} ${shouldIndexUniversity(u.id) ? 'Online ' : ''}${program} FAQs`} />, bcaSpecFaqs.length || maSubjectFaqs.length ? ['faqSources'] : []), mcaSpecFaqs.length ? ['faqSources'] : [])}
                  {siblingSpecBlock}
                  {keywordLinkBlock}

                  <LastUpdatedStamp program={program} universityId={u.id} />

                  <div className="pt-2 flex gap-4 flex-wrap text-sm font-semibold">
                    <Link href={`/universities/${u.id}/${programSlug}`} className="no-underline" style={{ color: '#F4A024' }}>
                      ← All {cleanName} {program} Specialisations
                    </Link>
                    <Link href={`/universities/${u.id}`} className="no-underline text-slate-500 hover:text-slate-700">
                      All {cleanName} Programs
                    </Link>
                  </div>
                </>
              )}

            </main>

            {/* ── STICKY SIDEBAR ── */}
            <aside className="lg:w-72 xl:w-80 shrink-0">
              <div className="sticky top-4 space-y-4">
                <StickyLeadCard universityName={u.name} universityId={u.id} defaultProgram={program} />
                {coupon && <CouponCard coupon={coupon} universityId={u.id} program={program} universityName={cleanName} />}
                <QuickFactsCard u={u} pd={pd} program={program} specSlug={isMa ? specSlug : undefined} examValue={isBca ? (bcaGuide?.examMode?.value ?? null) : isMca ? mcaExamValue(u.id, mcaLiveGuide) : isMa ? (maGuide?.examMode?.value ?? null) : undefined} />
              </div>
            </aside>
          </div>
        </div>
      </div>

    </>
  )
}
