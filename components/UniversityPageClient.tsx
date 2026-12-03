'use client'
import { useState } from 'react'
import { META_MBA_SPEC_COUNT } from '@/lib/seo/meta-freeze'
import Link from 'next/link'
import {
  MapPin, CheckCircle, BarChart2, ChevronRight, Award,
  Briefcase, TrendingUp, Building2, Plus, BookOpen, Users
} from 'lucide-react'
import { getUniversitiesByProgram, getPeerUniversitiesSlim } from '@/lib/data-slim'
import { cleanCareerOutcome, bcaCareerOutcome, getShortUniversityName } from '@/lib/format'
import { getProgramContent } from '@/lib/content'
import { SAMPLE_DEGREES, getSampleDegree } from '@/lib/sample-degrees'
import type { Program, University } from '@/lib/data'
import UniHighlights from './UniHighlights'
import { formatSpecList } from '@/lib/data'
import { frozenMbaSpecCount } from '@/lib/seo/spec-count-head-freeze'
import { COUPONS, TIER_AMOUNTS } from '@/lib/coupons'
import { COUPON_PAGES } from '@/lib/coupon-pages'
import EnquiryModal from '@/components/EnquiryModal'
import ApprovalBadges from '@/components/ApprovalBadges'
import { ScholarshipPopup } from '@/components/LeadCapture'
import EdifyTrust from '@/components/EdifyTrust'
import GatedContent from '@/components/GatedContent'
import AssuredMarquee from '@/components/AssuredMarquee'
import PreAdmissionTools from '@/components/PreAdmissionTools'
import { shouldIndexUniversity } from '@/lib/seo/mode-unverified'
import { mbaDebGap } from '@/lib/seo/mba-deb-gate'
import type { SchemaOffer } from '@/lib/seo/program-schema'
import { UniversityVideo } from '@/components/YouTubeVideo'
import type { ResolvedFirstHand } from '@/lib/first-hand'
import { stripLinks } from '@/lib/link-markup'
import FirstHandUniversitySections from '@/components/FirstHandUniversitySections'
import StudentVoices from '@/components/StudentVoices'
import type { StudentVoiceView } from '@/lib/student-voices'
import { FirstHandText } from '@/components/FirstHandShared'
import OwnerMbaSentence from '@/components/OwnerMbaSentence'
import { isExamCentre, EXAM_CENTRE_LINE, isExamModeConfirmed, isExamModeUnknown, examUnknownLine, isExamFromHome, EXAM_ONLINE_LINE } from '@/lib/exam-mode'
import { profileDebBasis, programmeModeBasis } from '@/lib/seo/deb-basis'
import { profileOnlyMcaModeGated } from '@/lib/seo/meta-deb-sentence'
import { programmeEligibility } from '@/lib/seo/display-guards'
import { feeCheckedLine, debSessionLine } from '@/lib/provenance'
import UniversityCover from '@/components/UniversityCover'
import { UniversityProfileSections } from '@/components/UniversityProfileSections'
import type { ResolvedUniversityProfile } from '@/lib/university-profiles'
import type { UniversityCover as UniversityCoverData } from '@/lib/university-covers'

const progSlug = (p: Program) => p.toLowerCase().replace(/\s+/g,'-').replace(/[^a-z0-9-]/g,'')

interface Props {
  university: University
  /** Answer-first block from lib/fee-plans.ts (built on the server, data only). */
  answerHtml?: string
  /** Payment-mode fee table per programme from lib/fee-plans.ts, server-built. */
  feePlanHtml?: Partial<Record<Program, string>>
  /**
   * Programmes whose hub URL actually returns 200, computed on the server by
   * getResolvableProgrammes(). Rendering links straight from u.programs used
   * to emit 45 hard 404s across 33 university pages, because middleware.ts
   * 404s any hub missing from its programme allowlist. Keep link rendering on
   * this list; u.programs stays fine for non-link UI such as the tab strip.
   */
  linkableProgrammes: Program[]
  /**
   * Verify page URL, or null when this university has no verify record.
   * Computed on the server by getVerifyPage(). The /verify route keys off
   * Supabase university slugs, which differ from lib/data.ts ids for 63 of
   * 128 universities, so building the href from u.id 404d for about half the
   * catalogue. Render the link conditionally on this value.
   */
  verifyHref: string | null
  /**
   * Course JSON-LD fee bits per programme, resolved on the server through
   * getDisplayFee (lib/seo/program-schema.ts). The node used to read
   * u.feeMin/u.feeMax, which are MBA-led, so a BBA-first university published
   * its MBA price, and it put lowPrice/highPrice on a plain Offer.
   */
  // feeCompact: full exact fee text (getExactFee, discounts labelled); feeShort:
  // one exact token for tight spots (list price where a discount applies).
  // perPeriod (BCA final QA B3): the fee is per semester or per year, not a programme total.
  programSchema: Partial<Record<Program, { offer: SchemaOffer | null; feeCompact: string | null; feeShort: string | null; perPeriod?: boolean }>>
  /**
   * Specialisation chip hrefs keyed "{programSlug}/{slug}", resolved on the
   * server by resolveSpecHref. Slugifying the display name linked 308 aliases
   * (human-resource-management -> hr-management) on most overview pages.
   * null renders the chip without a link.
   */
  specHrefs: Record<string, string | null>
  /** Rishi's first-hand content, resolved on the server (lib/first-hand.ts). */
  firstHand?: ResolvedFirstHand
  /**
   * B3 batch 18: "Other universities" card fees per programme, keyed by peer id, from getExactFee on the
   * server. The card printed the slim u.feeMin ("₹X+"), the MBA-led floor, on every programme tab.
   * null or a missing entry prints no fee line.
   */
  peerFees?: Partial<Record<Program, Record<string, string | null>>>
  /** Campus photo for the hero (lib/university-covers.ts), or null when none. */
  cover?: UniversityCoverData | null
  /** Official-site profile (data/university-profiles/). Absent for most universities. */
  profile?: ResolvedUniversityProfile
  /** Hand-pasted forum quotes, every programme plus general, rendered fields only (lib/student-voices.ts), or null. */
  studentVoices?: StudentVoiceView[] | null
}

export default function UniversityPageClient({ university: u, linkableProgrammes, verifyHref, programSchema, specHrefs, answerHtml, feePlanHtml, firstHand: fh, peerFees, cover, profile, studentVoices }: Props) {
  const [enquiryOpen, setEnquiryOpen] = useState(false)
  const [activeProgram, setActiveProgram] = useState<Program | null>(null)
  const [compareList, setCompareList] = useState<string[]>([])
  const [compareNotice, setCompareNotice] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const displayProgram: Program = activeProgram || u.programs[0]
  // Fees for this page come only from the server-resolved getExactFee strings.
  // The FAQ, stat tile and programme list used u.feeMin/feeMax, which are
  // MBA-led, so a BCA tab quoted the MBA range.
  const feeText = (p: Program) => programSchema[p]?.feeCompact ?? null
  const feeShort = (p: Program) => programSchema[p]?.feeShort ?? null
  const feePerPeriod = (p: Program) => !!programSchema[p]?.perPeriod
  // B3 batch 4: u.emiFrom is the MBA EMI. Show it only on the MBA tab, and only
  // when the page also shows that fee; beside the counsellor line it had no fee behind it.
  const emiShown = (p: Program) => p === 'MBA' && u.emiFrom > 0 && !!feeText(p)
  const pd = u.programDetails[displayProgram]
  const programContent = getProgramContent(displayProgram)
  const otherUnis = getPeerUniversitiesSlim(displayProgram, u.id, 4)
  const compareUrl = `/compare?a=${u.id}${compareList.map(i=>`&b=${i}`).join('')}`
  const cleanName = getShortUniversityName(u.name)
  // Not on the UGC-DEB register (lib/seo/deb-basis.ts): every "UGC DEB
  // approved" line below prints the recorded basis instead. A8, 2026-11-18.
  // C03 QA F2: the MBA DEB gate counts too, so a gated MBA never reads "UGC DEB approved".
  // integ QA 2026-12-02: profileDebBasis leaves out the programme-level mode
  // gate, so the indexed profile prints what it did before (Q-IG2).
  // MCA final pre-merge QA F3 (2026-12-03): a mode-gated MCA (lib/data/mode-unverified-programmes.json:
  // Sri Siddhartha, Shobhit) makes no approval or validity claim on the profile either, the same
  // basis the hub uses. MCA only, so every other programme's profile copy is unchanged (Q-IG2).
  const mcaModeGate = displayProgram === 'MCA' ? programmeModeBasis(u.id, 'MCA') : null
  const basis = profileDebBasis(u.id, displayProgram) ?? mcaModeGate
  // MCA final pre-merge QA R2-F1 (2026-12-03): with no NAAC grade the Recognition
  // tile fell back to "UGC-DEB". For a university whose only programme is a
  // mode-gated MCA (Sri Siddhartha) the tile prints the gate's badge instead.
  const onlyGatedMcaBasis = profileOnlyMcaModeGated(u) ? programmeModeBasis(u.id, 'MCA') : null
  // A9 (2026-11-18): the scholarship card said "Save up to ₹20,000 - ₹40,000"
  // on every university. Only u.mbaScholarships (published, with a source)
  // may name a figure; otherwise the card asks rather than claims.
  const scholarshipMaxPct = u.mbaScholarships?.items.length
    ? Math.max(...u.mbaScholarships.items.map(i => i.discountPct))
    : 0
  const scholarshipLine = scholarshipMaxPct
    ? `${cleanName} publishes MBA scholarships of up to ${scholarshipMaxPct}% for listed categories.`
    : `Ask whether ${cleanName} publishes a scholarship you qualify for.`

  // Match this university to its tiered edifyedu.in enrollment bonus.
  // Falls back to "standard" tier amounts when the uni is on /coupons but
  // not explicitly in COUPONS, and is hidden entirely when neither applies.
  const couponEntry = COUPONS.find(c => c.universityId === u.id)
  const couponPageEntry = COUPON_PAGES.find(p => p.universityId === u.id)
  const bonusTier = couponEntry?.tier ?? couponPageEntry?.tier ?? null
  const bonusAmounts = bonusTier ? TIER_AMOUNTS[bonusTier] : null
  const couponPageHref = couponPageEntry ? `/coupons/${couponPageEntry.slug}` : '/coupons'

  function addToCompare(uniId: string) {
    if (compareList.includes(uniId)) return
    setCompareList(prev=>[...prev,uniId].slice(-2))
    setCompareNotice(true)
    setTimeout(()=>setCompareNotice(false),3000)
  }

  // Comprehensive FAQs — 10 questions matching real user searches
  const templateFaqs = [
    {
      q:`Is ${u.name} a good university for online degrees?`,
      a:`${u.name} is ${u.nirf > 0 && u.nirf < 200 ? `ranked at NIRF University rank #${u.nirf}` : basis ? 'a university' : 'a UGC DEB approved university'}${u.nirfMgt && u.nirfMgt < 200 ?` and NIRF Management rank #${u.nirfMgt}`:''}. ${basis ? `${u.naac ? `It holds NAAC ${u.naac} accreditation. ` : ''}${basis.sentence}` : `${u.naac ? `It holds NAAC ${u.naac} accreditation and is` : 'It is'} UGC DEB approved.`} For private sector careers and corporate hiring it is a strong choice. Always verify specific job notifications for government roles.`
    },
    {
      q:`What is the total fee for ${u.name} ${displayProgram}?`,
      // BCA final QA B3 (2026-12-03): a per-period fee is never called the total for
      // the complete program, and on BCA the unsourced semester-wise payment and
      // bank tie-up lines are dropped. MCA final pre-merge QA F1 (2026-12-03): the
      // per-period wording now applies to every programme, and the payment and bank
      // tie-up sentence is also dropped on MCA and wherever the fee is per period.
      // A programme total on MBA, BBA and the rest prints exactly as before.
      a: (displayProgram === 'BCA' || displayProgram === 'MCA' || feePerPeriod(displayProgram))
        ? `${feeText(displayProgram) ? (feePerPeriod(displayProgram) ? `${u.name} publishes the ${displayProgram} fee per period, not as a programme total: ${feeText(displayProgram)}.` : `The total fee for ${u.name} ${displayProgram} is ${feeText(displayProgram)} for the complete program.`) : `${u.name} has not published a fee for ${displayProgram} on this page yet. Request the current intake fee in writing before you apply.`} Confirm the full fee for the whole programme, and how it can be paid, with the university before you apply.`
        : `${feeText(displayProgram) ? `The total fee for ${u.name} ${displayProgram} is ${feeText(displayProgram)} for the complete program.${displayProgram === 'MBA' && u.emiFrom > 0 ? ` EMI options start from ₹${u.emiFrom.toLocaleString()} per month.` : ''}` : `${u.name} has not published a fee for ${displayProgram} on this page yet. Request the current intake fee in writing before you apply.`} Semester-wise payment is available. Scholarships and bank tie-ups may reduce the final cost, so fill the form to check what you qualify for.`
    },
    {
      q:`What programs does ${u.name} offer online?`,
      a:`${u.name} offers ${u.programs.length} online programs: ${u.programs.join(', ')}. ${displayProgram} is among the most popular.${u.programs.every(p => (u.programDetails?.[p]?.specs?.length || 0) > 1) ? ' Each program has multiple specialisations.' : ''}${feeText(displayProgram) ? ` The ${displayProgram} fee is ${feeText(displayProgram)}.` : ' Fees for the current intake are not published here yet, so request them before you apply.'}`
    },
    {
      q: (mbaDebGap(u.id, displayProgram) || mcaModeGate) ? `Is ${u.name} ${displayProgram} valid, and what does the UGC-DEB register show?` : `Is ${u.name} ${displayProgram} valid and UGC approved?`,
      a: basis ? `${basis.sentence}${u.naac ? ` It is NAAC ${u.naac} accredited.` : ''} Confirm in writing that the ${displayProgram} meets the recognition your employer or recruiter asks for before you enrol.` : `Yes. ${u.name} is UGC DEB approved${u.naac ? ` and NAAC ${u.naac} accredited` : ''}. The ${displayProgram} degree is fully valid for private sector employment, higher education, and banking sector jobs. ${u.govtRecognised ? 'It is also recognised for government recruitment as per UGC 2020 guidelines.' : 'Check specific government job notifications. Some central PSU roles may have restrictions on online degrees.'}`
    },
    // B3 batch 2: only the programme's own rule (MBA: u.eligibility).
    ...(programmeEligibility(u, displayProgram) ? [{
      q:`What is the eligibility for ${u.name} ${displayProgram}?`,
      a:`${programmeEligibility(u, displayProgram)}. No entrance exam is required for online admission. Admission is based on merit and online application. Mark sheets and degree certificate are required at enrolment.`
    }] : []),
    {
      q:`How are exams conducted at ${u.name}?`,
      // B7b: "from home", "webcam" and "no travel" only for the from-home tier.
      a: isExamModeUnknown(u) ? `Assessments include internal assignments and end-semester exams. ${examUnknownLine(u)}` : isExamCentre(u) ? `${EXAM_CENTRE_LINE} Internal assessment runs through assignments and quizzes, and the exam schedule is communicated through the university LMS.` : !isExamFromHome(u) ? `${EXAM_ONLINE_LINE} Assessments include internal assignments, projects and end-semester exams, and the exam schedule is communicated through the university LMS.` : `${u.name} uses ${u.examMode} mode. No travel to exam centre is required. Assessments include internal assignments, projects, and online proctored exams via webcam from home or office. Exam schedule is communicated through the university LMS.`
    },
    {
      q:`Is ${u.name} ${displayProgram} valid for government jobs?`,
      a: basis ? `${basis.sentence} Check the specific recruitment notification before you apply.` : `${u.name} is UGC DEB approved, and the Ministry of Education confirmed parity of online and regular degrees in 2020. ${u.psuEligible ? `${u.name} degrees are accepted for PSU and government applications. Always verify the specific recruitment notification.` : 'Most central government and PSU jobs may not accept online degrees, check the specific notification before applying.'}`
    },
    {
      q:`What specialisations are available in ${u.name} ${displayProgram}?`,
      // No invented list when the record holds none. C01: an empty specs array
      // means no published list (Marwadi, MMU MBA). C00 QA F3: the old fallback
      // said "General, Finance, Marketing, HR" for Bharathidasan.
      a: pd?.specs?.length
        ? `${u.name} ${displayProgram} offers specialisations including ${formatSpecList(pd.specs, 5)}. ${pd.specs.length > 5 ? `A total of ${pd.specs.length} specialisations are available.` : ''} Specialisation choice typically happens at the time of application.`
        : pd?.specs
        ? `${u.name} does not publish ${/^[AEFHILMNORSX]/.test(displayProgram) ? 'an' : 'a'} ${displayProgram} specialisation list that edifyedu.in could verify. Ask the university which specialisations are open for the current session before you apply.`
        : `edifyedu.in holds no named specialisation for the ${u.name} ${displayProgram}. Ask our counsellor which electives your intake offers.`
    },
    {
      q:`What jobs can I get after ${u.name} ${displayProgram}?`,
      a:`After completing ${displayProgram} from ${u.name}, typical roles include ${pd?.roles?.slice(0,4).join(', ') || 'Management Trainee, Business Analyst, Operations Executive'}. ${pd?.avgSalary ? `Average salaries range from ${pd.avgSalary}. ` : ''}${pd?.topCompanies?.length ? `Top hiring companies include ${pd.topCompanies.slice(0,5).join(', ')}.` : ''}`
    },
    {
      q:`Should I apply through edifyedu.in for ${u.name}?`,
      a:`edifyedu.in is a free, independent guidance platform. We do a 3–4 stage evaluation covering your career goals, eligibility, budget, and ROI before recommending any university. Our rankings use only NIRF rank with zero paid placements. You can apply directly to the university, edifyedu.in is here if you want unbiased advice at no cost.`
    },
  ]

  // Mode-unverified universities: the set above answers "yes, UGC DEB approved",
  // lists online programmes and describes an exam mode, and it is serialised
  // into the FAQPage JSON-LD below. None of that is established for these
  // records. See lib/seo/mode-unverified.ts.
  const firstHandFaqs = fh ? [
    ...templateFaqs
      // Dropped only when the first-hand file answers exams itself.
      .filter(f => !(fh.exams && /^How are exams conducted at /.test(f.q)))
      .map(f => /^What jobs can I get after /.test(f.q) ? { q: f.q, a: fh.placements.universityPageFaq } : f),
    ...fh.faqsUniversityPage,
  ] : null
  const faqs = firstHandFaqs ?? (shouldIndexUniversity(u.id) ? templateFaqs : [
    {
      q:`Does ${u.name} offer online programmes?`,
      a:`edifyedu.in cannot confirm that it does. ${u.name} appears in the UGC Distance Education Bureau recognition list of August 2026, but that document names programmes without stating a delivery mode. The UGC DEB programme register, which does state the mode, does not list ${u.name}, and the university advertises on-campus programmes only on its own website.`
    },
    {
      q:`What does the August 2026 UGC list actually say?`,
      a:`It names ${u.programs.length} programme types for ${u.name}: ${u.programs.join(', ')}. It records no delivery mode against them, so it does not separate Online mode from Open and Distance Learning.`
    },
    {
      q:`What should I do if I want to study at ${u.name}?`,
      a:`Approach the university directly for its current programme options and admission process. Confirm the delivery mode and the UGC position in writing at deb.ugc.ac.in before you pay anything.`
    },
  ])

  return (
    <>
      {/* ── Lead Capture Triggers ── */}

      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({
        '@context':'https://schema.org','@type':'FAQPage',
        mainEntity:faqs.map(f=>({'@type':'Question',name:f.q,acceptedAnswer:{'@type':'Answer',text:fh ? stripLinks(f.a) : f.a}}))
      })}}/>
      {/* Mode-unverified universities: this node asserts a Course exists, calls it
          UGC DEB approved and stamps courseMode 'online' on its CourseInstance.
          See lib/seo/mode-unverified.ts. */}
      {shouldIndexUniversity(u.id) && !mcaModeGate && (
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({
        '@context':'https://schema.org','@type':'Course',
        name:`${u.name} ${displayProgram}`,
        description:`${basis ? `${displayProgram} from ${u.name}. ${basis.metaSentence}` : `UGC DEB approved ${displayProgram} from ${u.name}.`}${u.naac ? ` NAAC ${u.naac} accredited.` : ''}${u.nirf > 0 && u.nirf < 200 ? ` NIRF #${u.nirf} University.` : ''}${programSchema[displayProgram]?.feeCompact ? ` ${feePerPeriod(displayProgram) ? 'Fee' : 'Total fee'} ${programSchema[displayProgram]!.feeCompact}.` : ''}`,
        url:`https://edifyedu.in/universities/${u.id}`,
        provider:{'@type':'EducationalOrganization',name:u.name},
        educationalLevel:['MBA','MCA','M.Com','MA','MSc'].includes(displayProgram)?'Postgraduate':'Undergraduate',
        offers:{category:'Online Education',...(programSchema[displayProgram]?.offer ?? {'@type':'Offer',priceCurrency:'INR',availability:'https://schema.org/InStock'})},
        timeRequired: displayProgram==='MBA'||displayProgram==='MCA'?'P2Y':'P3Y',
      hasCourseInstance:{'@type':'CourseInstance',courseMode:'online',courseWorkload:displayProgram==='MBA'||displayProgram==='MCA'?'P2Y':'P3Y'},
      })}}/>
      )}

      <AssuredMarquee />

      <div className="page-shell">
        <div style={{height:3,background:u.color}}/>

        {/* Breadcrumb */}
        <div className="bg-white border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
            <div className="flex items-center gap-1.5 text-xs text-ink-2 flex-wrap">
              <Link href="/" className="text-ink-2 no-underline">Home</Link>
              <ChevronRight size={12}/>
              <Link href="/universities" className="text-ink-2 no-underline">Universities</Link>
              <ChevronRight size={12}/>
              <span className="text-amber font-semibold">{cleanName}</span>
            </div>
          </div>
        </div>

        {/* MBA sweep (2026-11-28): the register has no online MBA entitlement for the current session. See lib/seo/mba-deb-gate.ts. */}
        {u.programs.includes('MBA') && mbaDebGap(u.id) && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-4">
            <div role="note" className="callout-warning rounded-lg border px-4 py-3 text-sm leading-snug" style={{ background: '#fef2f2', borderColor: '#ef4444', color: '#0f172a' }}>
              <strong>MBA entitlement warning.</strong> {mbaDebGap(u.id)!.warning}
            </div>
          </div>
        )}

        {/* Hero Section */}
        <div style={{background:'linear-gradient(180deg,#0a1220 0%,#0f1b2d 100%)',borderBottom:'1px solid #1e2f45'}}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 lg:py-14">
            {cover && <UniversityCover cover={cover} name={cleanName} />}
            <div className="flex flex-col lg:flex-row gap-8 items-start">
              <div className="flex-1">
                <div className="flex items-center gap-5 mb-6">
                  {u.logo && (
                    <div className="bg-white rounded-xl flex items-center justify-center p-3 shadow-xl shrink-0 border border-white/20" style={{ width: '120px', height: '84px' }}>
                      <img src={u.logo} alt={u.abbr} width={96} height={60} style={{ maxHeight: '100%', maxWidth: '100%', objectFit:'contain' }} loading="eager" fetchPriority="high" />
                    </div>
                  )}
                  <h1 className="font-display flex-1" style={{fontSize:'clamp(1.75rem,4vw,3rem)',fontWeight:800,color:'#fff',lineHeight:1.15,margin:0,wordWrap:'break-word',overflowWrap:'break-word'}}>
                    {cleanName}: Online Degrees, Fees &amp; Reviews 2026
                  </h1>
                </div>
                {[u.city, u.state].filter(Boolean).length > 0 && (
                  <p className="text-slate-400 text-[15px] mb-3 flex items-center gap-1.5">
                    <MapPin size={14}/> {[u.city, u.state].filter(Boolean).join(', ')}
                  </p>
                )}
                {((u as any).rankingBadge || (u as any).enrollments) && (
                  <div className="flex flex-wrap items-center gap-2 mb-4">
                    {(u as any).rankingBadge && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-300 text-xs font-semibold">
                        🏆 {(u as any).rankingBadge}
                      </span>
                    )}
                    {(u as any).enrollments && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/20 text-slate-200 text-xs font-semibold">
                        <Users className="w-3.5 h-3.5 text-amber-400" />
                        {(u as any).enrollments}+ students guided by edifyedu.in
                      </span>
                    )}
                  </div>
                )}
                <p className="text-[15px] text-slate-300 leading-[1.7] mb-5 max-w-2xl">
                  {u.description}
                </p>

                {/* Program Tabs */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {u.programs.map(prog => (
                    <button
                      key={prog}
                      onClick={() => setActiveProgram(prog)}
                      className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                        displayProgram === prog
                          ? 'bg-amber text-white'
                          : 'bg-white/10 text-slate-300 hover:bg-white/20'
                      }`}
                    >
                      {prog}
                    </button>
                  ))}
                  {u.comingSoon?.map(prog => (
                    <span
                      key={prog}
                      className="px-4 py-2 rounded-lg text-sm font-semibold bg-white/5 text-slate-500 cursor-default"
                    >
                      {prog} <span className="text-xs text-orange ml-1">Coming Soon</span>
                    </span>
                  ))}
                </div>

                {/* Quick Stats */}
                <div className="flex flex-wrap gap-3 mb-3">
                  {[
                    { label: feePerPeriod(displayProgram) ? 'Fee' : 'Total Fee', value: feeShort(displayProgram) ?? 'Contact our counsellor for current fee details' },
                    ...(emiShown(displayProgram) ? [{ label: 'EMI from', value: `₹${u.emiFrom.toLocaleString()}/mo` }] : []),
                    { label: 'Duration', value: pd?.duration || '2 Years' },
                    { label: 'Exam Mode', value: isExamModeUnknown(u) ? 'Ask our counsellor' : u.examMode },
                  ].map(stat => (
                    <div key={stat.label} style={{padding:'10px 16px',background:'rgba(255,255,255,0.06)',border:'1px solid #1e2f45',borderRadius:'var(--r-sm)'}}>
                      <div className="text-[10px] text-ink-3 uppercase tracking-wider">{stat.label}</div>
                      <div className="text-[15px] font-bold text-white">{stat.value}</div>
                    </div>
                  ))}
                </div>
                {/* B1: the date the shown MBA fee was read on the portal (lib/provenance.ts). */}
                {feeShort(displayProgram) && feeCheckedLine(u, displayProgram) && (
                  <p className="fee-checked-date text-[11px] text-slate-400 mb-2">{feeCheckedLine(u, displayProgram)}</p>
                )}
                <div className="mb-6">
                  <Link href="/tools/emi-calculator" className="text-[12px] text-amber no-underline hover:underline font-semibold">
                    Calculate your exact monthly EMI →
                  </Link>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => setEnquiryOpen(true)}
                    style={{padding:'13px 28px',borderRadius:'var(--r-sm)',background:'linear-gradient(135deg,#c9922a,#e0a93a)',color:'#fff',fontWeight:700,fontSize:14,border:'none',cursor:'pointer'}}
                  >
                    Speak with an Advisor →
                  </button>
                  <button onClick={() => setEnquiryOpen(true)} style={{padding:'13px 20px',borderRadius:'var(--r-sm)',border:'2px solid rgba(201,146,42,0.5)',color:'var(--amber-text)',background:'transparent',fontSize:13,fontWeight:700,cursor:'pointer',display:'flex',alignItems:'center',gap:6}}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                    Talk to Alumni
                  </button>
                  <button
                    onClick={() => { window.location.href = compareUrl }}
                    style={{padding:'13px 20px',borderRadius:'var(--r-sm)',border:'1px solid #1e2f45',color:'var(--ink-4)',fontSize:13,fontWeight:600,textDecoration:'none',display:'flex',alignItems:'center',gap:6,background:'transparent',cursor:'pointer'}}
                  >
                    <BarChart2 size={16}/> Compare
                  </button>
                </div>
              </div>
              {/* Right Sidebar */}
              <div className="w-full lg:w-[320px] shrink-0 flex flex-col gap-4">
                {/* Approvals Card */}
                <div className="bg-white/5 border border-white/10 rounded-xl p-5">
                  <div style={{fontSize:11,fontWeight:800,color:'#C8811A',textTransform:'uppercase',letterSpacing:'0.08em',marginBottom:14}}>
                    ✓ Approvals &amp; Rankings
                  </div>
                  <ApprovalBadges
                    approvals={u.approvals || []} universityId={u.id}
                    {...(mcaModeGate ? { program: 'MCA' } : {})}
                    naac={u.naac}
                    nirf={u.nirf}
                    nirfYear={u.nirfYear}
                    highlight={u.highlight}
                    layout="column"
                  />
                  {/* B1: DEB session beside the approval, only where the page claims DEB approval. */}
                  {!basis && u.programs.includes('MBA') && debSessionLine(u, 'MBA', true) && (
                    <p className="deb-session" style={{fontSize:11,color:'#94A3B8',marginTop:10,lineHeight:1.4}}>{debSessionLine(u, 'MBA', true)}</p>
                  )}
                  <div style={{marginTop:16,paddingTop:14,borderTop:'1px solid rgba(255,255,255,0.08)'}}>
                    <div style={{fontSize:11,color:'#94A3B8',marginBottom:4}}>Govt Job Valid?</div>
                    <div style={{fontSize:13,fontWeight:700,color: u.govtRecognised && !basis ? '#4ADE80' : '#FBBF24'}}>
                      {basis ? (mcaModeGate ? '⚠️ Online MCA not listed on the UGC-DEB register for 2026-27: check the specific notification' : mbaDebGap(u.id, displayProgram) ? '⚠️ Online MBA not listed on the UGC-DEB register for 2026-27: check the specific notification' : '⚠️ Not on the UGC-DEB register: check the specific notification') : u.govtRecognised ? '✓ Yes: UGC DEB Approved' : '⚠️ Check specific notification'}
                    </div>
                  </div>
                </div>

                {/* Scholarship Alert */}
                <div onClick={() => setEnquiryOpen(true)} className="p-5 rounded-xl cursor-pointer overflow-hidden relative group transition-all hover:scale-[1.02] hover:shadow-lg shadow-md border mt-2" style={{background:'linear-gradient(135deg, #1e3a8a, #111827)', borderColor:'rgba(59,130,246,0.3)', boxShadow: '0 10px 25px -5px rgba(59,130,246,0.1)'}}>
                  <div className="absolute -right-6 -top-6 w-24 h-24 bg-blue-500 rounded-full blur-2xl opacity-20"></div>
                  <div className="flex gap-4 items-start relative z-10 w-full">
                    <div className="w-10 h-10 rounded-full bg-blue-600/30 border border-blue-400/40 flex items-center justify-center shrink-0 shadow-inner mt-0.5">
                      <Award style={{color: '#93c5fd', width: 20, height: 20}} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-[15px] mb-1 group-hover:text-white transition-colors" style={{color: '#dbeafe'}}>Scholarships</h4>
                      <p className="text-[13px] font-medium leading-relaxed mb-3 pr-2" style={{color: '#bfdbfe'}}>
                        {scholarshipLine}
                      </p>
                      <span className="text-[12px] font-bold flex items-center gap-1 uppercase tracking-wider" style={{color: '#fbbf24'}}>
                        Check Eligibility <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform"/>
                      </span>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">

          {/* Mobile ONLY Scholarship Alert */}
          <div className="block lg:hidden mb-6">
            <div onClick={() => setEnquiryOpen(true)} className="p-4 rounded-xl cursor-pointer overflow-hidden relative group transition-all hover:scale-[1.02] hover:shadow-lg shadow-[0_4px_20px_rgba(59,130,246,0.15)] border border-blue-500/30" style={{background:'linear-gradient(135deg, #1e3a8a, #111827)'}}>
              <div className="absolute -right-6 -top-6 w-24 h-24 bg-blue-500 rounded-full blur-2xl opacity-20"></div>
              <div className="flex gap-4 items-center relative z-10 w-full">
                <div className="w-10 h-10 rounded-full bg-blue-600/30 border border-blue-400/40 flex items-center justify-center shrink-0 shadow-inner">
                  <Award style={{color: '#93c5fd', width: 22, height: 22}} />
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-[15px] mb-0.5" style={{color: '#dbeafe'}}>Scholarships</h4>
                  <p className="text-[12px] font-medium leading-relaxed mb-1 pr-2" style={{color: '#bfdbfe'}}>
                    {scholarshipLine}
                  </p>
                  <span className="text-[11px] font-black flex items-center gap-1 uppercase tracking-wider" style={{color: '#fbbf24'}}>
                    Check Eligibility <ChevronRight size={14}/>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Pre-Admission Tools strip */}
          <PreAdmissionTools universityId={u.id} />

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Left Column - Main Content */}
            <div className="flex-1 flex flex-col gap-8">

              {/* First-hand: byline, what it is, approvals (lib/data/first-hand/) */}
              {fh && <FirstHandUniversitySections fh={fh} part="intro" />}

              {/* About University */}
              <section className="card-lg p-6">
                <h2 className="font-display text-xl font-bold text-navy mb-4">
                  {cleanName} Online Programs: Fees & Reviews 2026
                </h2>
                <p className="text-ink-2 text-[15px] leading-relaxed mb-4">
                  {u.description}{' '}<OwnerMbaSentence id={u.id} />
                </p>
                {answerHtml ? <div dangerouslySetInnerHTML={{ __html: answerHtml }} /> : null}
                <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                  {/* B3 batch 2: the tile printed "N/A" for every record without a year. */}
                  {u.established && (
                  <div className="bg-surface-2 rounded-lg p-4 text-center">
                    <div className="text-2xl mb-2">🏛️</div>
                    <div className="text-xs text-ink-3 uppercase tracking-wider">Established</div>
                    <div className="font-bold text-navy">{u.established}</div>
                  </div>
                  )}
                  {[u.city, u.state].filter(Boolean).length > 0 && (
                    <div className="bg-surface-2 rounded-lg p-4 text-center">
                      <div className="text-2xl mb-2">📍</div>
                      <div className="text-xs text-ink-3 uppercase tracking-wider">Location</div>
                      <div className="font-bold text-navy">{[u.city, u.state].filter(Boolean).join(', ')}</div>
                    </div>
                  )}
                  <div className="bg-surface-2 rounded-lg p-4 text-center">
                    <div className="text-2xl mb-2">⭐</div>
                    <div className="text-xs text-ink-3 uppercase tracking-wider">{u.naac ? 'NAAC Grade' : 'Recognition'}</div>
                    <div className="font-bold text-navy">{u.naac || (onlyGatedMcaBasis ? `${onlyGatedMcaBasis.badge} ${onlyGatedMcaBasis.badgeSub}` : 'UGC-DEB')}</div>
                  </div>
                  {u.nirfMgt && u.nirfMgt > 0 && u.nirfMgt < 200 ? (
                    <div className="bg-surface-2 rounded-lg p-4 text-center">
                      <div className="text-2xl mb-2">🏆</div>
                      <div className="text-xs text-ink-3 uppercase tracking-wider">NIRF Management{u.nirfYear ? ` ${u.nirfYear}` : ''}</div>
                      <div className="font-bold text-navy">#{u.nirfMgt}</div>
                    </div>
                  ) : u.nirf > 0 && u.nirf < 200 ? (
                    <div className="bg-surface-2 rounded-lg p-4 text-center">
                      <div className="text-2xl mb-2">🏆</div>
                      <div className="text-xs text-ink-3 uppercase tracking-wider">NIRF University{u.nirfYear ? ` ${u.nirfYear}` : ''}</div>
                      <div className="font-bold text-navy">#{u.nirf}</div>
                    </div>
                  ) : null}
                </div>
              </section>

              {/* Official-site profile: USPs, learning, career support, faculty,
                  recognitions (data/university-profiles/). Nothing without a file. */}
              {profile && <UniversityProfileSections profile={profile} name={cleanName} hasNaacBadge={!!u.naac && u.naac !== 'NA'} />}

              {/* Our video review (lib/videos.ts) */}
              <UniversityVideo ids={[u.id]} pageUrl={`https://edifyedu.in/universities/${u.id}`} />

              {/* Highlights. Tracks the programme tab, so the MBA-only
                  immersion line shows on MBA and stays hidden on the rest. */}
              <UniHighlights u={u} program={displayProgram} cleanName={u.name} />

              {/* Program Details */}
              {pd && (
                <section className="card-lg p-6">
                  <h2 className="font-display text-xl font-bold text-navy mb-4">
                    {displayProgram} at {u.name}
                  </h2>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                    {[
                      { label: feePerPeriod(displayProgram) ? 'Fees' : 'Total Fees', value: feeText(displayProgram) ?? 'Contact our counsellor for current fee details', icon: '💰' },
                      { label: 'Duration', value: pd.duration, icon: '⏱️' },
                      ...(pd.avgSalary ? [{ label: 'Avg Salary', value: pd.avgSalary, icon: '📈' }] : []),
                      // C01 QA round 3: a partial MBA list (lib/seo/meta-freeze.ts) gets no count tile.
                      // Sharda's MBA tile follows its head freeze (6+, portal prints 7) so the page agrees with itself (C00 re-QA N2).
                      ...(displayProgram === 'MBA' && META_MBA_SPEC_COUNT[u.id] !== undefined ? [] : [{ label: 'Specialisations', value: pd.specs.length ? `${(displayProgram === 'MBA' ? frozenMbaSpecCount(u.id) : undefined) ?? pd.specs.length}+` : 'Not published', icon: '🎯' }]),
                    ].map(item => (
                      <div key={item.label} className="bg-surface-2 rounded-lg p-4 text-center">
                        <div className="text-2xl mb-1">{item.icon}</div>
                        <div className="text-xs text-ink-3 uppercase tracking-wider mb-1">{item.label}</div>
                        <div className="font-bold text-navy">{item.value}</div>
                      </div>
                    ))}
                  </div>

                  {feePlanHtml?.[displayProgram] ? (
                    <div className="mb-6" dangerouslySetInnerHTML={{ __html: feePlanHtml[displayProgram]! }} />
                  ) : null}

                  {/* Specialisations */}
                  <div className="mb-6">
                    <h3 className="font-semibold text-navy mb-3">Available Specialisations</h3>
                    <div className="flex flex-wrap gap-2">
                      {pd.specs.map(spec => {
                        const slug = typeof spec === 'string' ? spec.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '') : spec.slug
                        const name = typeof spec === 'string' ? spec : spec.name
                        const programSlug = displayProgram.toLowerCase().replace(/\./g, '')
                        const href = specHrefs[`${programSlug}/${slug}`]
                        if (!href) return (
                          <span key={slug} className="px-3 py-1.5 bg-surface-2 border border-border rounded-full text-sm text-ink-2">{name}</span>
                        )
                        return (
                          <Link
                            key={slug}
                            href={href}
                            className="px-3 py-1.5 bg-surface-2 border border-border rounded-full text-sm text-ink-2 hover:border-amber hover:text-amber transition-colors"
                          >
                            {name}
                          </Link>
                        )
                      })}
                    </div>
                  </div>

                  {/* Career Outcome */}
                  {/* MCA QA F3: the gated MCA careerOutcome says "UGC-DEB entitled". */}
                  {!mcaModeGate && <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <TrendingUp className="text-green-600 shrink-0 mt-0.5" size={20}/>
                      <div>
                        <div className="font-semibold text-green-800 mb-1">Career Outcome</div>
                        <p className="text-sm text-green-700">{displayProgram === 'BCA' ? bcaCareerOutcome(pd.careerOutcome) : cleanCareerOutcome(pd.careerOutcome)}</p>
                      </div>
                    </div>
                  </div>}
                </section>
              )}

              {/* Specialisation pages for the programmes whose tab is not open.
                  The chips above render only the active tab, so the server HTML
                  linked one programme's specs and left the rest four clicks from
                  the homepage (29 Oct 2026). Same server-resolved specHrefs. */}
              {(() => {
                const groups = u.programs
                  .filter(p => p !== displayProgram)
                  .map(p => {
                    const programSlug = p.toLowerCase().replace(/\./g, '')
                    const links = Object.entries(specHrefs)
                      .filter(([key, href]) => href && key.startsWith(`${programSlug}/`))
                      .map(([key, href]) => {
                        const slug = key.slice(programSlug.length + 1)
                        const spec = (u.programDetails[p]?.specs ?? []).find(s =>
                          (typeof s === 'string' ? s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '') : s.slug) === slug)
                        return { href: href as string, name: spec ? (typeof spec === 'string' ? spec : spec.name) : slug }
                      })
                    return { program: p, links }
                  })
                  .filter(g => g.links.length > 0)
                if (groups.length === 0) return null
                return (
                  <section className="card-lg p-6">
                    <h2 className="font-display text-xl font-bold text-navy mb-4">Specialisations in Other Programmes</h2>
                    <div className="space-y-4">
                      {groups.map(g => (
                        <div key={g.program}>
                          <h3 className="font-semibold text-navy mb-2">{g.program}</h3>
                          <div className="flex flex-wrap gap-2">
                            {g.links.map(l => (
                              <Link key={l.href} href={l.href} className="px-3 py-1.5 bg-surface-2 border border-border rounded-full text-sm text-ink-2 hover:border-amber hover:text-amber transition-colors">
                                {l.name}
                              </Link>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                )
              })()}

              {/* First-hand: classes, exams, student tools, what students say, admission */}
              {fh && <FirstHandUniversitySections fh={fh} part="life" />}

              {/* What students say online. Renders nothing without data. */}
              <StudentVoices quotes={studentVoices} name={cleanName} />

              {/* Sample Degree Certificate — only shown for universities with configured SVGs */}
              {SAMPLE_DEGREES[u.id] && !mcaModeGate && (() => {
                const degreeUrl = getSampleDegree(u.id, displayProgram) ?? undefined
                return (
                  <section className="card-lg p-6">
                    <div className="text-[11px] font-bold text-amber uppercase tracking-widest mb-1">Authentic Degree Preview</div>
                    <h2 className="font-display text-xl font-bold text-navy mb-2">Sample Degree Certificate</h2>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                      <div>
                        <img
                          src={degreeUrl}
                          alt={`Sample degree certificate from ${u.name}`}
                          loading="lazy"
                          className="rounded-xl border border-slate-200 shadow-md hover:shadow-lg transition-shadow max-w-md w-full"
                        />
                      </div>
                      <div>
                        <p className="text-[15px] text-ink-2 leading-relaxed">
                          This is the actual degree certificate awarded by <strong className="text-navy">{cleanName}</strong> upon successful completion of the online {displayProgram} program. UGC DEB approved and fully valid for all corporate hiring, government job applications, and higher education admissions.
                        </p>
                        <ul className="mt-4 space-y-2">
                          {[
                            'Equivalent to a regular campus degree under UGC DEB regulations 2020',
                            'Accepted for PSU eligibility and government recruitment',
                            'Valid for further studies including PhD admissions',
                          ].map(point => (
                            <li key={point} className="flex items-start gap-2 text-sm text-ink-2">
                              <CheckCircle size={15} className="text-green-500 shrink-0 mt-0.5" />
                              {point}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </section>
                )
              })()}

              {/* Admissions Open Banner */}
              <section className="card-lg p-6" style={{ background: 'linear-gradient(135deg, #0B1D35, #142540)', border: '1px solid rgba(200,129,26,0.3)' }}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="text-[11px] font-bold text-amber uppercase tracking-widest mb-1">🎓 Admissions Open</div>
                    <h2 className="font-display text-xl font-bold text-white mb-2">Admissions Open: January 2027 Batch</h2>
                    <ul className="flex flex-col gap-1.5">
                      <li className="text-sm text-slate-300">📅 Last date to apply: <strong className="text-white">March 2027</strong></li>
                      {!mcaModeGate && <li className="text-sm text-slate-300">💻 Mode: <strong className="text-white">Online classes{isExamModeConfirmed(u) ? (isExamCentre(u) ? '; exams in person at designated centres' : `; ${u.examMode} exams`) : ''}</strong></li>}
                      {programmeEligibility(u, displayProgram) && <li className="text-sm text-slate-300">✅ Eligibility: <strong className="text-white">{programmeEligibility(u, displayProgram)}</strong></li>}
                    </ul>
                  </div>
                  <button
                    onClick={() => setEnquiryOpen(true)}
                    className="shrink-0 px-6 py-3 rounded-xl font-bold text-white whitespace-nowrap"
                    style={{ background: 'linear-gradient(135deg,#c9922a,#e0a93a)', fontSize: 14 }}
                  >
                    Check Eligibility &amp; Apply →
                  </button>
                </div>
              </section>

              {/* Who Should Apply. First-hand pages show Rishi's lists instead. */}
              {fh ? <FirstHandUniversitySections fh={fh} part="fit" /> : (
              <section className="card-lg p-6">
                <h2 className="font-display text-xl font-bold text-navy mb-4">Who Should Apply to {cleanName} Online Programs?</h2>
                <div className="text-sm font-bold text-green-600 uppercase tracking-wider mb-3">✓ Best For</div>
                <ul className="space-y-2">
                  {u.forWho.map(item => (
                    <li key={item} className="flex items-start gap-2 text-sm text-ink-2">
                      <CheckCircle size={16} className="text-green-500 shrink-0 mt-0.5"/>
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
              )}

              {/* edifyedu.in Recommends - Skills & Projects */}
              <section className="card-lg p-6" style={{background:'linear-gradient(135deg, rgba(31,107,82,0.05), rgba(31,107,82,0.02))', border:'1px solid rgba(31,107,82,0.15)'}}>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xl">✦</span>
                  <h2 className="font-display text-xl font-bold text-navy">edifyedu.in Recommends: Build These Alongside</h2>
                </div>
                <p className="text-sm text-ink-3 mb-6">
                  Your degree gets you the credential. These are the things that get you the job, and the raise after that.
                </p>
                <div className="grid md:grid-cols-3 gap-6">
                  <div>
                    <div className="text-xs font-bold text-sage uppercase tracking-wider mb-3">📚 Skills to Learn</div>
                    <ul className="space-y-2">
                      {(programContent?.skills?.technical?.slice(0,4) || [
                        'Advanced Excel & Data Analysis',
                        'Business Communication',
                        'Financial Modelling',
                        'Project Management'
                      ]).map(skill => (
                        <li key={skill} className="flex items-start gap-2 text-sm text-ink-2">
                          <span className="text-sage shrink-0">✓</span>
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-amber uppercase tracking-wider mb-3">🛠️ Projects to Build</div>
                    <ul className="space-y-2">
                      {[
                        'Business Case Study Analysis',
                        'Market Research Report',
                        'Financial Dashboard in Excel',
                        'Strategy Presentation Deck'
                      ].map(project => (
                        <li key={project} className="flex items-start gap-2 text-sm text-ink-2">
                          <span className="text-amber shrink-0">→</span>
                          {project}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-purple uppercase tracking-wider mb-3">🎓 Certifications</div>
                    <ul className="space-y-2">
                      {(programContent?.certifications?.slice(0,4) || [
                        'Google Analytics',
                        'HubSpot Marketing',
                        'LinkedIn Learning Path',
                        'Six Sigma Yellow Belt'
                      ]).map(cert => (
                        <li key={cert} className="flex items-start gap-2 text-sm text-ink-2">
                          <span className="text-purple shrink-0">★</span>
                          {cert}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>

              {/* edifyedu.in Trust */}
              <EdifyTrust compact />

              {/* Gated Content */}
              {pd && (
                <GatedContent
                  universityName={u.name}
                  programName={displayProgram}
                  feeLabel={feeText(displayProgram)}
                  feePerPeriod={feePerPeriod(displayProgram)}
                  emiFrom={emiShown(displayProgram) ? u.emiFrom : 0}
                  hints={[
                    // A9: the 25% merit waiver and the referral/early-bird line
                    // were template text with no source. Only a scholarship the
                    // university publishes (u.mbaScholarships) is named here.
                    ...(scholarshipMaxPct ? [`🎓 Published MBA scholarships: up to ${scholarshipMaxPct}% for listed categories at ${u.abbr}`] : []),
                    // B3: with emiFrom 0 the university publishes no EMI figure,
                    // so no EMI line is printed; a neutral line keeps the card
                    // from rendering empty.
                    emiShown(displayProgram) ? `🏦 No-cost EMI, 12 to 24 months, from ₹${u.emiFrom.toLocaleString()}/month` : '📋 Current fee breakdown and payment options, confirmed with the university',
                  ]}
                />
              )}

              {/* FAQs */}
              <section>
                <h2 className="font-display text-xl font-bold text-navy mb-4">
                  Frequently Asked Questions: {u.name}
                </h2>
                <div className="flex flex-col gap-2">
                  {faqs.map((faq, i) => (
                    <div key={i} className="bg-white border border-border rounded-xl overflow-hidden">
                      <button
                        onClick={() => setOpenFaq(openFaq === i ? null : i)}
                        className="w-full px-5 py-4 font-semibold text-navy text-sm cursor-pointer flex justify-between items-center bg-transparent border-none text-left"
                      >
                        {faq.q}
                        <span className="text-amber text-xl shrink-0 ml-3" style={{transform: openFaq === i ? 'rotate(45deg)' : 'none', transition: 'transform 0.2s'}}>+</span>
                      </button>
                      {openFaq === i && (
                        <div className="px-5 pb-4 text-sm text-ink-2 leading-relaxed border-t border-border pt-3">
                          {fh ? <FirstHandText text={faq.a} /> : faq.a}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </section>

              {/* Verify Accreditation Link. Hidden when no verify page exists
                  for this university, rather than linking to a 404. */}
              {verifyHref && (
                <div className="rounded-xl border border-amber/30 bg-amber/5 p-4 flex items-center justify-between gap-4">
                  <div>
                    <div className="font-semibold text-navy text-sm">Check accreditation, NAAC grade and UGC-DEB approval status</div>
                    <p className="text-xs text-ink-3 m-0 mt-1">Independent verification powered by edifyedu.in</p>
                  </div>
                  <Link
                    href={verifyHref}
                    className="shrink-0 px-4 py-2 rounded-lg text-xs font-bold text-amber border border-amber/40 no-underline hover:bg-amber/10 transition-colors"
                  >
                    Verify {getShortUniversityName(u.name)} accreditation status
                  </Link>
                </div>
              )}

              {/* Other Universities */}
              {otherUnis.length > 0 && (
                <section>
                  <h2 className="font-display text-xl font-bold text-navy mb-4">
                    Other Universities Offering {displayProgram}
                  </h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {otherUnis.map(ou => (
                      <Link
                        key={ou.id}
                        href={`/universities/${ou.id}`}
                        className="block bg-white border border-border rounded-xl p-4 hover:border-amber transition-colors"
                      >
                        <div className="font-bold text-navy mb-1">{ou.name}</div>
                        <div className="text-xs text-ink-3 mb-2">
                          {ou.nirfMgt && ou.nirfMgt > 0 && ou.nirfMgt < 200 ? `NIRF #${ou.nirfMgt} Mgmt · ` : ou.nirf > 0 && ou.nirf < 100 ? `NIRF #${ou.nirf} Univ · ` : ''}{ou.naac}
                        </div>
                        <div className="flex justify-between text-sm">
                          {/* B3 batch 4 dropped "Fees: ₹0+"; batch 18 reads the server-built getExactFee figure (peerFees). */}
                          {peerFees?.[displayProgram]?.[ou.id] ? <span className="text-ink-2">Fees: <strong>{peerFees[displayProgram]![ou.id]}</strong></span> : <span className="text-ink-3">Fee not published</span>}
                          <span className="text-amber font-semibold">View →</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Right Sidebar */}
            <div className="w-full lg:w-72 shrink-0">
              <div className="sticky top-20 flex flex-col gap-4">
                <button
                  onClick={() => setEnquiryOpen(true)}
                  className="w-full py-4 rounded-xl font-bold text-white text-base"
                  style={{background:'linear-gradient(135deg,#c9922a,#e0a93a)'}}
                >
                  Speak with an Advisor
                </button>

                <div className="bg-white border border-border rounded-xl p-4">
                  <div className="font-bold text-navy text-sm mb-3">Quick Facts</div>
                  {[
                    ...(u.nirf < 100 ? [{ label: 'NIRF University', value: `#${u.nirf}${u.nirfYear ? ` (${u.nirfYear})` : ''}` }] : []),
                    ...(u.nirfMgt && u.nirfMgt < 100 ? [{ label: 'NIRF Management', value: `#${u.nirfMgt}${u.nirfYear ? ` (${u.nirfYear})` : ''}` }] : []),
                    ...(u.naac ? [{ label: 'NAAC Grade', value: u.naacScore ? `${u.naac} (${u.naacScore})` : u.naac }] : []),
                    ...([u.city, u.state].filter(Boolean).length ? [{ label: 'Location', value: [u.city, u.state].filter(Boolean).join(', ') }] : []),
                    { label: 'Exam Mode', value: isExamModeUnknown(u) ? 'Ask our counsellor' : u.examMode },
                    ...(programmeEligibility(u, displayProgram) ? [{ label: 'Eligibility', value: programmeEligibility(u, displayProgram)! }] : []),
                    ...(feeShort(displayProgram) ? [{ label: `${displayProgram} fee`, value: feeShort(displayProgram)! }] : []),
                    ...(emiShown(displayProgram) ? [{ label: 'EMI from', value: `₹${u.emiFrom.toLocaleString()}/mo` }] : []),
                  ].map(row => (
                    <div key={row.label} className="flex justify-between py-2 border-b border-border text-xs">
                      <span className="text-ink-3">{row.label}</span>
                      <span className="font-semibold text-ink text-right max-w-[120px]">{row.value}</span>
                    </div>
                  ))}
                </div>

                <div className="bg-white border border-border rounded-xl p-4">
                  <div className="font-bold text-navy text-sm mb-3">All Programs</div>
                  {linkableProgrammes.map(prog => (
                    <Link
                      key={prog}
                      href={`/universities/${u.id}/${progSlug(prog)}`}
                      className="flex justify-between items-center py-2 border-b border-border text-sm no-underline"
                    >
                      <span className="text-ink-2 font-medium">{prog}</span>
                      <span className="text-amber text-xs">{feeShort(prog) ?? 'Contact our counsellor for current fee details'}</span>
                    </Link>
                  ))}
                  {u.comingSoon?.map(prog => (
                    <div key={prog} className="flex justify-between items-center py-2 border-b border-border text-sm">
                      <span className="text-ink-3 font-medium">{prog}</span>
                      <span className="text-orange text-xs font-semibold">Coming Soon</span>
                    </div>
                  ))}
                </div>

                {/* edifyedu.in enrollment bonus — tier-aware per university */}
                {bonusAmounts && (
                  <Link href={couponPageHref} className="block bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-300 rounded-xl p-4 no-underline hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-amber-600 text-lg">🏷️</span>
                      <span className="font-bold text-amber-800 text-sm">edifyedu.in Enrollment Bonus</span>
                    </div>
                    <p className="text-xs text-amber-700 mb-2">
                      Up to <strong>Rs {bonusAmounts.max.toLocaleString('en-IN')}</strong> on Tuesday and Saturday in IST, <strong>Rs {bonusAmounts.base.toLocaleString('en-IN')}</strong> on other days. Stack with the university's own scholarships on top.
                    </p>
                    <span className="text-xs font-bold text-amber-600 flex items-center gap-1">View Bonus &amp; Code <ChevronRight size={12} /></span>
                  </Link>
                )}

                <div className="bg-white border border-border rounded-xl p-4">
                  <div className="font-bold text-navy text-sm mb-3">Useful Guides</div>
                  {[
                    { label:'Is Online Degree Valid in India?', href:'/guides/is-online-degree-valid-india' },
                    { label:'How to Check UGC DEB Approval', href:'/guides/how-to-check-ugc-deb-approval' },
                    { label:'NAAC & NIRF Rankings Explained', href:'/guides/naac-nirf-rankings-explained' },
                    { label:'Online MBA Eligibility', href:'/guides/online-mba-eligibility-india' },
                  ].map(g => (
                    <Link key={g.href} href={g.href} className="block py-2 border-b border-border text-xs font-medium text-ink-2 no-underline hover:text-amber transition-colors">
                      {g.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ScholarshipPopup universityName={u.name} />
      <EnquiryModal isOpen={enquiryOpen} onClose={() => setEnquiryOpen(false)} universityName={u.name} universityId={u.id}/>
    </>
  )
}
