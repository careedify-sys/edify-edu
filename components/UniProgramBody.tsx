// UniProgramBody.tsx — full 21-section template for uni×program pages (MBA, BBA, BCA, MCA)
// Server component; embeds client sub-components where needed.
import { specCountBelowOfficial, officialSpecNames } from '@/lib/seo/spec-count-floor'
import { naacDatedGrade } from '@/lib/seo/naac-dated'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { ChevronRight } from 'lucide-react'

import type { University, ProgramDetail } from '@/lib/data'
import { getUniversitiesByProgram, getPeerUniversities, formatSpecList, specSlug } from '@/lib/data'
import { resolveSpec, getAllSpecsForProgram } from '@/lib/data/programs'
import { getShortUniversityName } from '@/lib/format'
import { COUPONS } from '@/lib/coupons'
import type { Program } from '@/lib/data'
import { getPageContent } from '@/lib/data/page-content'
import { getProgrammeProfile } from '@/lib/university-profiles'
import { ProgrammeProfileSections } from './UniversityProfileSections'
import { getExactFee, formatExactFee, formatExactFeeListLabelled, feeAnswerSentences, isLabelledFee, FEE_COUNSELLOR_LINE } from '@/lib/fees'
import { nirfForProgramme } from '@/lib/data-slim'
import type { PageContent } from '@/lib/data/page-content-schema'

import SchemaBlock       from './SchemaBlock'
import StickySectionNav  from './StickySectionNav'
import UniHero           from './UniHero'
import ApprovalBadges    from './ApprovalBadges'
import SectionAbout      from './SectionAbout'
import SectionWhoCanApply from './SectionWhoCanApply'
import SectionClasses    from './SectionClasses'
import SectionExams      from './SectionExams'
import SpecializationGrid from './SpecializationGrid'
import SectionSyllabus   from './SectionSyllabus'
import FeeBreakdown, { hasNoPublishedPaymentPlan } from './FeeBreakdown'
import { NmimsNoDistance, SymbiosisDistanceAnswer } from './FeePlanTable'
import EMIPlans          from './EMIPlans'
import InlineCTA         from './InlineCTA'
import SampleCertificate from './SampleCertificate'
import AdmissionSteps    from './AdmissionSteps'
import SectionPlacements from './SectionPlacements'
import BeyondAdmissionSection from './BeyondAdmissionSection'
import TopHirers         from './TopHirers'
import RedFlagsBlock     from './RedFlagsBlock'
import NaacGradeWarning  from './NaacGradeWarning'
import UniHighlights    from './UniHighlights'
import ComparisonTable   from './ComparisonTable'
import HonestVerdict     from './HonestVerdict'
import FAQBlock          from './FAQBlock'
import LastUpdatedStamp  from './LastUpdatedStamp'
import StickyLeadCard    from './StickyLeadCard'
import CouponCard        from './CouponCard'
import QuickFactsCard    from './QuickFactsCard'
import AssuredMarquee   from './AssuredMarquee'
import QuickAnswers      from './QuickAnswers'
import { getHubAnswers } from '@/lib/answers/hub-answers'
import { faqTopic, isCounsellorOnlyAnswer, isFirstPersonAnswer } from '@/lib/answers/faq-filters'
import RequestSyllabusCard from './RequestSyllabusCard'
import { getManifestCoreSyllabus } from '@/lib/syllabus'
import { bodyDebBasis, isOnDebRegisterBody } from '@/lib/seo/deb-basis'
import { frozenMbaSpecCount } from '@/lib/seo/spec-count-head-freeze'
import { getProgramLinks } from '@/lib/internal-links'
import ProgramBlogLinks from './ProgramBlogLinks'
import { UniversityVideo } from './YouTubeVideo'
import SiblingProgrammes from './SiblingProgrammes'
import { getSiblingProgrammes, getUniversityOverviewLink, getVerifyPage, resolveSpecHref } from '@/lib/seo/safe-internal-links'
import { feeSentence, emiSentence, programmeEmiFrom, NO_PROGRAMME_EMI, programmeEligibility } from '@/lib/seo/display-guards'
import { shouldIndexUniversity, shouldIndexProgramme, programmeModeDoubt, programmeDoubtFaqs } from '@/lib/seo/mode-unverified'
import ProgrammeModeNotice from './ProgrammeModeNotice'
import { resolveFirstHand, fillFeeTokens } from '@/lib/first-hand'
import FirstHandMbaSections from './FirstHandMbaSections'
import DebIdBlock from './DebIdBlock'
import { META_MBA_SPEC_COUNT } from '@/lib/seo/meta-freeze'
import { isExamCentre, EXAM_CENTRE_LINE, isExamModeUnknown, examUnknownLine } from '@/lib/exam-mode'
import StudentVoices from './StudentVoices'
import { getStudentVoicesFor } from '@/lib/student-voices'
// BCA guide (2026-12-02): data/bca-guides/<id>.json, BCA hubs only.
import { getBcaGuide, foldProfileForBcaGuide, appendBcaGuideFaqs, getBcaProfileEligibility, bcaEligibilityAnswer, bcaExamLine, bcaGuideBacksLiveSessions } from '@/lib/bca-guides'
import BcaGuideSections, { bcaPartsHaveData, BcaEligibilityBlock, type BcaGuidePart } from './BcaGuideSections'
// MCA guide (2026-12-03): data/mca-guides/<id>.json, MCA hubs only. Same contract as BCA.
import { getMcaGuide, foldProfileForMcaGuide, appendMcaGuideFaqs, getMcaProfileEligibility, mcaEligibilityAnswer, mcaExamLine, mcaExamValue, mcaGuideBacksLiveSessions } from '@/lib/mca-guides'
import McaGuideSections, { mcaPartsHaveData, McaEligibilityBlock, type McaGuidePart } from './McaGuideSections'
// [MA guide slot] MA guide (2026-12-03): data/ma-guides/<id>.json, MA hubs only.
import { getMaGuide, foldProfileForMaGuide, appendMaGuideFaqs, getMaProfileEligibility, maEligibilityAnswer, maExamLine, maGuideBacksLiveSessions } from '@/lib/ma-guides'
import MaGuideSections, { maPartsHaveData, MaEligibilityBlock, type MaGuidePart } from './MaGuideSections'

interface Props {
  u: University
  program: Program
  programSlug: string
  pd: ProgramDetail
  customH1?: string
  customIntro?: string
  // 'admission': H1 for a hub whose review blog owns the fee query.
  h1Variant?: 'admission'
  h1Name?: string
}

// ── Inline generated-content components ─────────────────────────────────────

function GeneratedRedFlagsBlock({ redFlags }: { redFlags: NonNullable<PageContent['sections']['redFlags']> }) {
  return (
    <section className="rounded-xl border border-red-100 bg-white p-6">
      <h2 className="text-lg font-bold mb-2 text-red-700">
        {redFlags.heading || 'Red Flags to Know Before You Enrol'}
      </h2>
      {redFlags.intro && <p className="text-sm text-slate-500 mb-4">{redFlags.intro}</p>}
      <div className="space-y-3">
        {redFlags.flags?.map((f, i) => (
          <div key={i} className="p-3 rounded-lg bg-red-50 border border-red-100">
            <span className="text-xs font-black text-red-500 uppercase tracking-wide">Red Flag {i + 1}</span>
            <p className="text-sm text-slate-700 mt-1">{f.sentence1} {f.sentence2}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

// [MA page rules] Accept ugcDeb: string and redFlags: string[] (the shape the
// MA content JSONs were written in). Returns the input when neither applies.
function normaliseMaJsonShape(sec: PageContent['sections'] | undefined): PageContent['sections'] | undefined {
  if (!sec) return sec
  const ugc = sec.ugcDeb as unknown
  const flags = sec.redFlags as unknown
  const fixUgc = typeof ugc === 'string' && ugc.trim() !== ''
  const fixFlags = Array.isArray(flags) && flags.every(f => typeof f === 'string')
  if (!fixUgc && !fixFlags) return sec
  return {
    ...sec,
    ...(fixUgc ? { ugcDeb: { body: (ugc as string).trim() } } : {}),
    ...(fixFlags ? { redFlags: { flags: (flags as string[]).filter(f => f.trim()).map(f => ({ sentence1: f.trim(), sentence2: '' })) } } : {}),
  }
}

// ── Main component ───────────────────────────────────────────────────────────

export default function UniProgramBody({ u, program, programSlug, pd, customH1, customIntro, h1Variant, h1Name }: Props) {
  const cleanName  = getShortUniversityName(u.name)

  // GSC striking-distance fee pages (July 2026): fee table renders right after
  // the About section for these MBA pages, matching "fees"-intent queries.
  // Value is an optional H2 override for the fee block.
  const FEE_PROMINENT_MBA_UNIS: Record<string, string | undefined> = {
    'galgotias-university-online': undefined,
    'shoolini-university-online': undefined,
    'symbiosis-university-online': 'Symbiosis Online MBA Fees 2026 (SSODL)',
  }
  const feeProminent = program === 'MBA' && u.id in FEE_PROMINENT_MBA_UNIS
  const specs      = pd.specs || []
  // Links for the specialisation grid. Two defects fixed here, both measured in
  // audits/internal-link-graph.md against a crawl of the live site:
  //
  //   1. The grid used to emit specSlug(spec) straight from data.ts. When the
  //      resolver canonicalises that to a different slug (human-resource-management
  //      -> hr-management), the link pointed at a 308 and the canonical page was
  //      left with zero inbound internal links. 189 links, 186 orphaned pages.
  //   2. Specs that exist only in programs-manifest.json were never listed at
  //      all, because the grid renders pd.specs. Those pages are in the sitemap
  //      and render fine, so Googlebot reached them by sitemap alone. 143 pages.
  //
  // resolveSpec is the same oracle middleware section 2f uses, so a slug it
  // accepts is a slug that serves a page. Deduped by canonical slug so an alias
  // and its target cannot both appear.
  const specLinks = (() => {
    const out: { slug: string; name: string }[] = []
    const seen = new Set<string>()
    const add = (raw: string) => {
      const r = resolveSpec(u.id, program, programSlug, raw)
      if (!r) return
      // resolveSpec does not see the spec-slug rescue rules, which middleware
      // applies as 308s, so take the slug the edge actually serves.
      const href = resolveSpecHref(u.id, programSlug, r.slug)
      if (!href) return
      const slug = href.slice(href.lastIndexOf('/') + 1)
      if (seen.has(slug)) return
      seen.add(slug)
      out.push({ slug, name: r.name })
    }
    for (const s of specs) add(specSlug(s))
    for (const row of getAllSpecsForProgram(u.id, programSlug)) add(row.spec_slug)
    return out
  })()
  const peers      = getPeerUniversities(program, u.id, 3)
  const coupon     = COUPONS.find(c => c.universityId === u.id && (c.program === program || c.program === 'All')) || null

  const content = getPageContent(u.id, program.toLowerCase())
  // Rishi's first-hand content (lib/data/first-hand/). MBA hub only; every
  // other university and programme renders exactly as before.
  const fh = program === 'MBA' ? resolveFirstHand(u) : undefined
  const sRaw = content?.sections
  // [MA page rules] 2026-12-03: the 7 MA content JSONs store ugcDeb as a string
  // and redFlags as a string array, so the template's .body / .flags reads
  // dropped both sourced sections. On MA hubs only, both shapes are accepted.
  // Every other programme gets the same object back.
  const s = program === 'MA' ? normaliseMaJsonShape(sRaw) : sRaw
  // Official-site programme data (data/university-profiles/<id>.json,
  // programmes[KEY]). null for every hub without a file, which renders as before.
  // [BCA guide slot] data/bca-guides/<id>.json (lib/bca-guides.ts). BCA hubs
  // only; hidden in the cases that hide the content JSON (mode-unverified
  // university, programme doubt, delivery unconfirmed). null without a file.
  const bcaGuide = program === 'BCA' && shouldIndexProgramme(u.id, program) && !bodyDebBasis(u.id, program)?.deliveryUnconfirmed ? getBcaGuide(u.id) : null
  // [BCA page rules] P0 cleanup, 2 Dec 2026 (audits/bca-inventory-2026-12-02.md
  // sections 2-4, audits/bca-decisions-2026-12-02.md R1/R5). On BCA hubs only:
  // no TopHirers, Beyond Admission or u.forWho lists; eligibility from the
  // guide or the profile (never u.eligibility); an exam mode only from the guide.
  const isBca = program === 'BCA'
  // [MCA guide slot + page rules] 3 Dec 2026 (audits/mca-inventory-2026-12-03.md
  // sections 2-3): the BCA rules above, for MCA hubs, with the MCA guide and the
  // profile's sourced MCA exam mode. Same gate as the BCA guide.
  const isMca = program === 'MCA'
  const mcaGuide = isMca && shouldIndexProgramme(u.id, program) && !bodyDebBasis(u.id, program)?.deliveryUnconfirmed ? getMcaGuide(u.id) : null
  // The exam line for BCA and MCA hubs (sources only); undefined elsewhere.
  const bcaExam = isBca ? bcaExamLine(u, bcaGuide) : isMca ? mcaExamLine(u, mcaGuide) : undefined
  // [MA guide slot] data/ma-guides/<id>.json (lib/ma-guides.ts), MA hubs only,
  // hidden in the same cases as the BCA guide. null without a file.
  const maGuide = program === 'MA' && shouldIndexProgramme(u.id, program) && !bodyDebBasis(u.id, program)?.deliveryUnconfirmed ? getMaGuide(u.id) : null
  // [MA page rules] 2026-12-03: MA hubs take the BCA page rules. No TopHirers,
  // Beyond Admission or u.forWho lists; eligibility from the guide or the
  // profile, else a neutral graduation line (never u.eligibility, the MBA
  // rule); an exam mode only from the guide.
  const isMa = program === 'MA'
  const maExam = isMa ? maExamLine(u, maGuide) : undefined
  // With a guide, the profile's curriculum notes and career list give way to the
  // guide's learning and careers.support (one fact never shows twice). At most
  // one of bcaGuide, mcaGuide and maGuide is non-null, so the folds nest.
  const profProg = foldProfileForMaGuide(foldProfileForMcaGuide(foldProfileForBcaGuide(getProgrammeProfile(u.id, program), bcaGuide), mcaGuide), maGuide)
  const profDate = profProg?.checkedOnText ?? ''
  // Each profile block rides in the JSX slot of the section it follows, so a
  // hub with no profile renders the exact same element tree (and RSC payload)
  // as before: no extra null children.
  const withProfile = (node: ReactNode, part: 'highlights' | 'curriculum' | 'career') => {
    if (!profProg) return node
    const list = part === 'highlights' ? profProg.highlights : part === 'curriculum' ? profProg.curriculum : profProg.careerSupport
    if (!list.length && !(part === 'highlights' && profProg.copy)) return node
    const block = <ProgrammeProfileSections prog={profProg} part={part} program={program} name={cleanName} checkedOnText={profDate} />
    return <>{node}{part === 'career' ? <div className="mt-6">{block}</div> : block}</>
  }
  // [BCA guide slot] Same contract as withProfile: no guide, or no data for
  // these parts, returns the node untouched, so the tree is unchanged.
  const withBca = (node: ReactNode, after: BcaGuidePart[], before: BcaGuidePart[] = []) => {
    // [MA guide slot] on an MA hub the same slots carry the MA guide.
    if (maGuide) return withMa(node, after.map(toMaPart), before.map(toMaPart))
    if (!bcaGuide || !bcaPartsHaveData(bcaGuide, [...before, ...after])) return node
    const render = (parts: BcaGuidePart[]) => bcaPartsHaveData(bcaGuide, parts)
      ? <BcaGuideSections guide={bcaGuide} parts={parts} cleanName={cleanName} specLinks={specLinks} specBase={`/universities/${u.id}/${programSlug}`} />
      : null
    return <>{render(before)}{node}{render(after)}</>
  }
  // [MCA guide slot] Same contract. withBca and withMca nest; at most one guide is non-null.
  const withMca = (node: ReactNode, after: McaGuidePart[], before: McaGuidePart[] = []) => {
    if (!mcaGuide || !mcaPartsHaveData(mcaGuide, [...before, ...after])) return node
    const render = (parts: McaGuidePart[]) => mcaPartsHaveData(mcaGuide, parts)
      ? <McaGuideSections guide={mcaGuide} parts={parts} cleanName={cleanName} specLinks={specLinks} specBase={`/universities/${u.id}/${programSlug}`} />
      : null
    return <>{render(before)}{node}{render(after)}</>
  }
  // [MA guide slot] Same contract as withBca. BCA slot names map to MA parts.
  const toMaPart = (p: BcaGuidePart): MaGuidePart => p === 'specialisations' ? 'subjects' : p === 'specEntry' ? 'subjectEntry' : p
  const withMa = (node: ReactNode, after: MaGuidePart[], before: MaGuidePart[] = []) => {
    if (!maGuide || !maPartsHaveData(maGuide, [...before, ...after])) return node
    const render = (parts: MaGuidePart[]) => maPartsHaveData(maGuide, parts)
      ? <MaGuideSections guide={maGuide} parts={parts} cleanName={cleanName} specLinks={specLinks} specBase={`/universities/${u.id}/${programSlug}`} />
      : null
    return <>{render(before)}{node}{render(after)}</>
  }
  const programBlogLinks = getProgramLinks(u.id, program.toLowerCase())

  // Internal-link mesh (2026-08-23). Both helpers gate on valid-urls.json, so
  // they only ever return hubs that resolve AND are indexable. See
  // lib/seo/safe-internal-links.ts for why u.programs is not used directly.
  const siblingProgrammes = getSiblingProgrammes(u, program)
  // Verify page for this university, or null when Supabase has no record for it.
  // getVerifyPage handles the id-to-slug mismatch documented in
  // lib/seo/safe-internal-links.ts; never fall back to `/verify/${u.id}`, which
  // 404s for roughly half the catalogue.
  //
  // Why link it from here (2026-09-13): verify pages convert at 1.76%, second
  // only to coupons and more than twice the university pages, and they rank at
  // position 4 to 6. They were also the most link-starved cluster on the site:
  // 124 pages averaging 1.0 inbound contextual link, 17 of them with none. The
  // approvals block is the honest place for the link, because that is where the
  // UGC-DEB and NAAC claims are made. See audits/topical-authority-2026-09-13.md.
  const verifyHref = getVerifyPage(u.id)
  // Manifest _core only; see getManifestCoreSyllabus (A9 QA F1).
  const hubSyllabus = getManifestCoreSyllabus(u.id, program)
  const overviewHref      = getUniversityOverviewLink(u)

  // Sprint 1 Task 2 (revised): fact-scrubbed FAQ set. Every factual claim below
  // is BACKED by a lib/data.ts field (feeMin/feeMax, emiFrom, naac, nirf, ugc,
  // psuEligible, examMode, eligibility, pd.duration, specs). University-specific
  // free-text claims that were previously present (class schedule, attendance
  // policy, placement mechanics, lender names, "identical to on-campus") have
  // been removed. Fee question is now FIRST and pulls live from feeMin/feeMax
  // so the FAQ never lags a data.ts fee update.
  //
  // NIRF sentinel guard: skip the NIRF line entirely when u.nirf is 999 or
  // otherwise out of the ranked band.
  // feeMin/feeMax are the university-wide (MBA-led) range, so reading them here
  // printed the MBA fee on every BBA, BCA, MCA and B.Com hub: MUJ BBA said
  // "₹1,56,400 to ₹1,84,000 across 3 Years" in its FAQ and FAQPage schema.
  // getDisplayFee resolves the fee for this programme.
  // Exact rupees via getExactFee. getDisplayFee's range was parsed from
  // abbreviated pd.fees, so the LPU MBA FAQ said "₹1,61,000 to ₹2,00,000".
  // QA 2026-11-28 (F1, F2): a labelled fee (tuition only, or several payment
  // routes) is never called a total and never spliced into the template.
  const exactFee = getExactFee(u, program)
  const feeAnswer = feeAnswerSentences(exactFee, { u, program, duration: pd.duration || '2 years' })
  // Was "a NIRF rank of #22" from u.nirf on every programme, so the MBA FAQ gave
  // Amity's University rank with no category. Management first for MBA/BBA.
  const nirfLabel = nirfForProgramme(u, program)
  const nirfSuffix = nirfLabel ? ` and a ${nirfLabel} rank` : ''

  const templateFaqs: { q: string; a: string }[] = [
    { q: `What is the ${isLabelledFee(exactFee) ? '' : 'total '}fee for ${program} at ${cleanName}?`,
      a: `${feeAnswer ?? feeSentence(null, '', false)} ${emiSentence(programmeEmiFrom(u, program), program === 'MBA' ? undefined : NO_PROGRAMME_EMI)}` },
    { q: `Is the ${program} degree from ${cleanName} valid?`,
      // A8: a university not on the UGC-DEB register states its recorded basis.
      a: bodyDebBasis(u.id, program)
        ? `${bodyDebBasis(u.id, program)!.sentence} Confirm in writing that the ${program} meets the recognition your employer or recruiter asks for.`
        : `Yes. ${cleanName} is UGC-DEB approved. UGC-DEB approved online degrees are recognised as equivalent to on-campus degrees for higher education and government recruitment.` },
    ...(specs.length ? [{ q: `What specialisations does ${cleanName} offer in ${program}?`,
      // MBA C02 F1: where our list is shorter than the university's, print no count.
      // Hub facts 2026-12-02: the official list where a verify sheet names it (lib/seo/spec-count-floor.ts).
      a: officialSpecNames(u.id, program)
        ? `${officialSpecNames(u.id, program)!.length} specialisations: ${formatSpecList([...officialSpecNames(u.id, program)!])}.`
        : specCountBelowOfficial(u.id, program)
        ? `Specialisations with a page on edifyedu.in: ${formatSpecList(specs)}. ${cleanName} lists more, so confirm the current list with the university.`
        // C01 QA round 3: a partial MBA list (lib/seo/meta-freeze.ts) prints no count.
        : program === 'MBA' && META_MBA_SPEC_COUNT[u.id] !== undefined
        ? `${formatSpecList(specs)}, among others. edifyedu.in does not list every track, so confirm the full list with our counsellor.`
        // C00 QA N1 follow-up (integ 2026-12-02): a frozen head count above the
        // held list (Sharda 6, portal 7, held 5) is stated as a floor, as in q5.
        : program === 'MBA' && (frozenMbaSpecCount(u.id) ?? 0) > specs.length
        ? `At least ${frozenMbaSpecCount(u.id)}. edifyedu.in holds these: ${formatSpecList(specs)}. Confirm the full list with our counsellor.`
        : `${specs.length} specialisation${specs.length === 1 ? '' : 's'}: ${formatSpecList(specs)}.` }] : []),
    { q: `Is ${cleanName} NAAC accredited?`,
      // Hub facts 2026-12-02: dated wording where our computed cycle date has passed (lib/seo/naac-dated.ts).
      a: u.naac && naacDatedGrade(u.id, u.naac) ? `${cleanName} was graded NAAC ${naacDatedGrade(u.id, u.naac)}.${nirfLabel ? ` It holds a ${nirfLabel} rank.` : ''}` : u.naac ? `Yes. ${cleanName} holds NAAC ${u.naac} accreditation${nirfSuffix}.` // Hub facts QA R2 (2026-12-03): the no-grade answer claimed DEB entitlement even where
      // the body gate says otherwise (O.P. Jindal's MBA: register row 1963, 2021-22 only). Where
      // bodyDebBasis holds, it uses the neutral wording of UniSpecBody's NAAC answer.
      : bodyDebBasis(u.id, program) ? `No NAAC grade is published on this page yet. Check the current grade at naac.gov.in.`
      : `${cleanName} is UGC-DEB entitled for online delivery. No NAAC grade is published on this page yet, so confirm the current grade at naac.gov.in.` },
    // B3 batch 2: non-MBA pages printed the MBA rule (u.eligibility). They now
    // print a programme-level rule or drop the question.
    ...(program === 'MBA'
      ? [{ q: `What is the eligibility for ${program} at ${cleanName}?`,
          a: u.eligibility || `Any Bachelor's degree with minimum 50% aggregate marks. Final year students may apply.` }]
      : isBca
        ? [{ q: `What is the eligibility for ${program} at ${cleanName}?`, a: bcaEligibilityAnswer(u.id, cleanName, bcaGuide) }]
      : isMca
        ? [{ q: `What is the eligibility for ${program} at ${cleanName}?`, a: mcaEligibilityAnswer(u.id, cleanName, mcaGuide) }]
      // [MA page rules] guide, profile or the neutral graduation line.
      : isMa
        ? [{ q: `What is the eligibility for ${program} at ${cleanName}?`, a: maEligibilityAnswer(u.id, cleanName, maGuide) }]
      : programmeEligibility(u, program)
        ? [{ q: `What is the eligibility for ${program} at ${cleanName}?`, a: programmeEligibility(u, program)! }]
        : []),
    { q: `What exam mode does ${cleanName} use?`,
      a: bcaExam ?? maExam ?? (isExamModeUnknown(u) ? examUnknownLine(u) : isExamCentre(u) ? EXAM_CENTRE_LINE : `${u.examMode} examinations.`) },
    { q: `How long does the ${program} program take at ${cleanName}?`,
      a: `${pd.duration || '2 years'}.` },
    { q: `Can I study ${program} at ${cleanName} while working full-time?`,
      a: `Our counsellor can confirm the current class schedule and attendance policy for this programme.` },
    { q: `What placement support does ${cleanName} provide?`,
      a: `Our counsellor can confirm the current placement support offered by ${cleanName} for this programme.` },
    { q: `What is the EMI for ${cleanName} ${program}?`,
      // MA QA N5 (3 Dec 2026): no "lender panel" on MA; FeeBreakdown names no lender for MA either.
      a: `${emiSentence(programmeEmiFrom(u, program), program === 'MBA' ? undefined : NO_PROGRAMME_EMI)} Our counsellor can confirm the current EMI tenure options${isMa ? '' : ' and lender panel'}.` },
  ]

  // Mode-unverified universities: the template set above asserts a valid online
  // degree, an exam mode and a specialisation list, and it also feeds the
  // FAQPage JSON-LD, so a wrong answer here becomes structured data. Replace the
  // whole set. See MODE_UNVERIFIED_UNIS in lib/seo/should-index.ts.
  // MBA C02: a programme-level doubt (Shobhit MBA) gets its own set.
  const progDoubt = shouldIndexUniversity(u.id) ? programmeModeDoubt(u.id, program) : null
  const faqs: { q: string; a: string }[] = progDoubt ? programmeDoubtFaqs(cleanName, program, progDoubt) : shouldIndexUniversity(u.id) ? templateFaqs : [
    { q: `Does ${cleanName} offer an online ${program}?`,
      a: `edifyedu.in cannot confirm that it does. The UGC DEB programme register does not list ${cleanName}, and the university advertises on-campus programmes only on its own website. Contact the university directly and check deb.ugc.ac.in.` },
    { q: `Why does ${cleanName} appear in the UGC list of August 2026?`,
      a: `That list names the programmes granted to each institution but records no delivery mode, so it does not separate Online mode from Open and Distance Learning.` },
    { q: `What should I do if I want to study at ${cleanName}?`,
      a: `Approach the university directly for its current programme options and admission process. Confirm the delivery mode and the UGC position in writing before you pay anything.` },
  ]

  // integ QA 2026-12-02: a programme whose online mode is not confirmed
  // (lib/data/mode-unverified-programmes.json) skips the content JSON's TL;DR,
  // UGC-DEB section and FAQs, which were written as an approved online MBA.
  // The template FAQs above already follow bodyDebBasis.
  const modeUnconfirmed = !!bodyDebBasis(u.id, program)?.deliveryUnconfirmed
  // Use content JSON FAQs for schema when available — keeps visible content and structured data in sync
  const jsonFaqs = s?.faqs?.length && !modeUnconfirmed
    ? s.faqs.map(f => ({ q: f.question, a: f.answer }))
    : null
  // First-hand hubs: fee tokens in the JSON ({{fee:mba/standard/one-time}}) are
  // filled from lib/data.ts, and Rishi's questions go first.
  const fhFaqs = fh && jsonFaqs
    ? [
        ...fh.faqsMbaHub,
        ...jsonFaqs
          .filter(f => !fh.faqsMbaHub.some(x => x.q.trim().toLowerCase() === (f.q ?? '').trim().toLowerCase()))
          .map(f => ({ q: f.q, a: f.a ? fillFeeTokens(f.a, u) : f.a })),
      ]
    : null
  const schemaFaqs = fhFaqs ?? jsonFaqs ?? faqs

  // AI-citation sprint (2026-11-04): answer-first sections on MBA hubs with no
  // review blog. Their FAQ items go after the existing list (FAQBlock emits the
  // page's single FAQPage), skipping any question the list already asks.
  // Selection and the conflict rule: lib/answers/hub-answers.ts.
  const hubAnswers = program === 'MBA' ? getHubAnswers(u) : null
  const baseFaqs = fhFaqs ?? (s?.faqs?.length && !modeUnconfirmed ? s.faqs.map(f => ({ q: f.question, a: f.answer })) : faqs)
  // Some content-JSON FAQ items have no question; FAQBlock filters them, so
  // guard here too (f.q can be undefined at runtime despite the type).
  const askedQ = new Set(baseFaqs.map(f => (f.q ?? '').trim().toLowerCase()))
  // Hub template audit (2026-12-02, P1-1): a question QuickAnswers renders as
  // an H2 is not asked again in the FAQ below it, in any wording (CUTN and
  // D.Y. Patil carried 6 to 7 such repeats). lib/answers/faq-filters.ts.
  const answeredTopics = new Set<string>(hubAnswers?.sections.map(x => x.q).filter(q => q !== 'X') ?? [])
  const notRepeated = (f: { q?: string }) => { const t = faqTopic(f.q); return !t || !answeredTopics.has(t) }
  // P1-5: an item whose whole answer is "our counsellor can confirm" states
  // no fact, so it leaves both the visible FAQ and FAQPage. Answers that carry
  // any fact are kept as they are.
  // Hub template QA A5 (2026-12-02): ten MBA content JSONs store their FAQs
  // as {q, a}, not the schema's {question, answer}, so both fields arrived
  // undefined and the hub rendered 10 empty buttons. Those answers are not
  // fact-checked, so they are not surfaced here; an item with no question or
  // no answer is dropped, and a hub left with none renders no FAQ block.
  // [BCA guide slot] guide FAQs go last, deduped on question text; FAQBlock
  // emits them in the page's single FAQPage. Same list back without a guide.
  // [MA guide slot] MA guide FAQs go last the same way (same list back without a guide).
  const shownFaqs = appendMaGuideFaqs(appendMcaGuideFaqs(appendBcaGuideFaqs((hubAnswers
    ? [...baseFaqs.filter(notRepeated), ...hubAnswers.faqs.filter(f => !askedQ.has(f.q.trim().toLowerCase()))]
    : baseFaqs
  ).filter(f => !isCounsellorOnlyAnswer(f.a))
    .filter(f => !!f.q?.trim() && !!f.a?.trim()), bcaGuide?.faqs?.items), mcaGuide?.faqs?.items), maGuide?.faqs?.items)

  return (
    <>
      <SchemaBlock u={u} pd={pd} program={program} programSlug={programSlug} coupon={coupon} faqs={schemaFaqs} />
      <AssuredMarquee />

      <div className="page-shell">
        {/* Top colour bar */}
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
              {/* Navy, not #F4A024: 2.12 contrast on white (Lighthouse 2026-12-02). */}
              <span className="font-semibold" style={{ color: '#0f172a' }}>Online {program}</span>
            </div>
          </div>
        </nav>

        {/* Hero — full width */}
        <UniHero u={u} program={program} pd={pd} cleanName={cleanName} customH1={customH1} h1Variant={h1Variant} h1Name={h1Name} />

        {/* Sticky section navigation */}
        <StickySectionNav items={[
          { id: 'about', label: 'About' },
          // No link when the section is not rendered (empty specs, e.g. Bharathidasan, C00).
          ...(specLinks.length > 0 ? [{ id: 'specialisations', label: 'Specialisations' }] : []),
          { id: 'fees', label: 'Fees' },
          { id: 'admission', label: 'Admission' },
          { id: 'placement', label: 'Placement' },
          { id: 'reviews', label: 'Reviews' },
          // No link when the FAQ block is not rendered (hub template QA A5).
          ...(shownFaqs.length > 0 ? [{ id: 'faqs', label: 'FAQs' }] : []),
        ]} />

        {/* NAAC below B++ warning (CLAUDE.md), driven by u.naac */}
        <NaacGradeWarning u={u} cleanName={cleanName} />

        {/* TL;DR block (generated content only) */}
        {s?.tldr && !modeUnconfirmed && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-5">
            <div className="rounded-xl border border-amber-200 bg-amber-50 px-5 py-3">
              <span className="text-xs font-black text-amber-700 uppercase tracking-wide mr-2">TL;DR</span>
              <span className="text-sm text-slate-700">{s.tldr}</span>
            </div>
          </div>
        )}

        {/* 2-column body */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <div className="flex flex-col lg:flex-row gap-8">

            {/* ── MAIN COLUMN ── */}
            <main className="flex-1 min-w-0 space-y-6">

              {/* §3 Approvals */}
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <ApprovalBadges
                  approvals={u.approvals} universityId={u.id} program={program} debUnconfirmed={!!progDoubt}
                  naac={u.naac}
                  nirf={u.nirf}
                  nirfMgt={u.nirfMgt}
                  nirfEng={u.nirfEng}
                  nirfEngYear={u.nirfEngYear}
                  nirfYear={u.nirfYear}
                  highlight={u.highlight}
                  layout="row"
                />
                {verifyHref && (
                  <div className="mt-3 pt-3 border-t border-slate-100">
                    <Link
                      href={verifyHref}
                      className="text-sm font-semibold no-underline hover:underline"
                      style={{ color: '#3B5068' }}
                    >
                      {isOnDebRegisterBody(u.id, program) ? `Verify ${cleanName} UGC-DEB approval and NAAC grade` : `Verify ${cleanName} approvals and NAAC grade`}
                    </Link>
                  </div>
                )}
              </div>

              {/* §3B UGC-DEB (generated content only) */}
              {s?.ugcDeb?.body && !modeUnconfirmed && (
                <section className="rounded-xl border border-slate-200 bg-white p-6">
                  <h2 className="text-lg font-bold mb-3" style={{ color: '#0B1533' }}>
                    {s.ugcDeb.heading || `${cleanName} Online ${program}: UGC-DEB Approval Status`}
                  </h2>
                  <div className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">{s.ugcDeb.body}</div>
                  {/* B3 batch 2 (PAGE-STANDARDS M4): the register itself, a regulator link. */}
                  {isOnDebRegisterBody(u.id, program) && (
                    <a href="https://deb.ugc.ac.in/Home/HEI_Prog_List" target="_blank" rel="noopener noreferrer" className="inline-block mt-3 text-sm font-semibold underline" style={{ color: '#0f172a' }}>
                      Check the UGC-DEB programme register
                    </a>
                  )}
                </section>
              )}

              {/* §3C Highlights. Renders only for universities with `highlights`. */}
              {withProfile(<UniHighlights u={u} program={program} cleanName={cleanName} />, 'highlights')}

              {/* Programme-level mode gate (C04): status note, renders only for a gated pair. */}
              <ProgrammeModeNotice uniId={u.id} program={program} />

              {/* §4 About. [BCA guide slot] overview + fit follow it. */}
              {withMca(withBca(<div id="about">
                <SectionAbout u={u} program={program} pd={pd} cleanName={cleanName} customIntro={customIntro} />
                {program === 'MBA' && u.id === 'nmims-online' && <NmimsNoDistance />}
                {program === 'MBA' && u.id === 'symbiosis-university-online' && <SymbiosisDistanceAnswer />}
              </div>, ['overview', 'fit']), ['overview', 'fit'])}

              {/* §4A Our video review (lib/videos.ts). Every mapped video is an
                  MBA review, keyed by university only, so it printed "Watch: Our
                  Amity Online MBA Video Review" and its VideoObject on the BBA,
                  BCA and MCA hubs too (hub audit 2026-12-02, P0-2). */}
              {program === 'MBA' && <UniversityVideo ids={[u.id]} pageUrl={`https://edifyedu.in/universities/${u.id}/${programSlug}`} />}

              {/* §4B Fees first for fee-intent search pages */}
              {feeProminent && (
                <div id="fees">
                  <FeeBreakdown u={u} pd={pd} program={program} cleanName={cleanName} headingOverride={FEE_PROMINENT_MBA_UNIS[u.id]} />
                </div>
              )}

              {/* §5 Who Can Apply */}
              <SectionWhoCanApply u={u} program={program} cleanName={cleanName} hideLists={!!fh || isBca || isMca || isMa} />
              {fh && <FirstHandMbaSections fh={fh} part="who" />}

              {/* §6 Class Schedule and §7 Exams describe online delivery, so they
                  are suppressed for universities whose delivery mode is unverified.
                  See MODE_UNVERIFIED_UNIS in lib/seo/should-index.ts. */}
              {fh ? (
                <FirstHandMbaSections fh={fh} part="classes" />
              ) : shouldIndexProgramme(u.id, program) && (
                <>
                  <SectionClasses u={u} program={program} cleanName={cleanName} examLine={bcaExam ?? maExam} liveBacked={isBca ? bcaGuideBacksLiveSessions(bcaGuide) : isMca ? mcaGuideBacksLiveSessions(mcaGuide) : isMa ? maGuideBacksLiveSessions(maGuide) : undefined} />
                  <SectionExams u={u} program={program} cleanName={cleanName} examLine={bcaExam ?? maExam} />
                </>
              )}

              {/* §8 Specializations. [BCA guide slot] the guide's specialisations follow. */}
              {withMca(withBca(specLinks.length > 0 && (
                <div id="specialisations">
                <SpecializationGrid
                  specs={specLinks}
                  universityId={u.id}
                  programSlug={programSlug}
                  program={program}
                  fees={formatExactFeeListLabelled(getExactFee(u, program)) ?? FEE_COUNSELLOR_LINE}
                  duration={pd.duration}
                  cleanName={cleanName}
                />
                </div>
              ), ['specialisations']), ['specialisations'])}
              {fh && <FirstHandMbaSections fh={fh} part="specAdvice" />}

              {/* §9 Syllabus. A9 (2026-11-18): this was SectionCoreSubjects, one
                  generic six-subject list per programme printed for every
                  university (BITS teaches neither Business Law nor that order).
                  Now only this university's own syllabus data renders
                  (lib/syllabus.ts); with none, the request card shows instead. */}
              {/* [BCA guide slot] structure (and the guide syllabus, only when the
                  hub has no manifest syllabus, so two syllabi never disagree)
                  before; learning after. */}
              {withMca(withBca(withProfile(hubSyllabus ? (
                <SectionSyllabus syllabus={hubSyllabus} program={program} universityName={cleanName} />
              ) : (
                <RequestSyllabusCard uniId={u.id} uniName={cleanName} program={program} />
              ), 'curriculum'), ['learning'], hubSyllabus ? ['structure'] : ['structure', 'syllabus']), ['learning'], hubSyllabus ? ['structure'] : ['structure', 'syllabus'])}

              {/* §10 Fees (skipped when already shown above) */}
              {!feeProminent && (
                <div id="fees">
                  <FeeBreakdown u={u} pd={pd} program={program} cleanName={cleanName} />
                </div>
              )}

              {/* Inline CTA after fees */}
              <InlineCTA
                text="Not sure if this fits your budget? Our counsellor compares EMI plans across universities for free."
                linkText="Talk to counsellor"
                href="/contact"
                variant="primary"
              />

              {/* §11 EMI */}
              <EMIPlans u={u} pd={pd} program={program} />

              {/* §12 Certificate */}
              <SampleCertificate
                universityId={u.id}
                program={program}
                universityName={cleanName}
              />

              {fh && <FirstHandMbaSections fh={fh} part="scholarships" />}

              {/* §13 Admission */}
              {/* [BCA guide slot] eligibility as printed follows the steps. */}
              <div id="admission">
                {/* [BCA page rules] every BCA hub gets BcaEligibilityBlock (guide, profile or neutral line). */}
                {isBca
                  ? <><AdmissionSteps program={program} eligibility={programmeEligibility(u, program)} noPaymentModes={hasNoPublishedPaymentPlan(u, program as Program)} deliveryUnconfirmed={modeUnconfirmed} /><BcaEligibilityBlock guide={bcaGuide} profile={getBcaProfileEligibility(u.id)} cleanName={cleanName} /></>
                  : isMca
                  ? <><AdmissionSteps program={program} eligibility={programmeEligibility(u, program)} noPaymentModes={hasNoPublishedPaymentPlan(u, program as Program)} deliveryUnconfirmed={modeUnconfirmed} /><McaEligibilityBlock guide={mcaGuide} profile={getMcaProfileEligibility(u.id)} cleanName={cleanName} /></>
                  // [MA page rules] every MA hub gets MaEligibilityBlock; the steps print no eligibility of their own.
                  : isMa
                  ? <><AdmissionSteps program={program} noPaymentModes={hasNoPublishedPaymentPlan(u, program as Program)} deliveryUnconfirmed={modeUnconfirmed} /><MaEligibilityBlock guide={maGuide} profile={getMaProfileEligibility(u.id)} cleanName={cleanName} /></>
                  : withBca(fh
                  ? <FirstHandMbaSections fh={fh} part="admission" eligibility={programmeEligibility(u, program)} />
                  : <AdmissionSteps program={program} eligibility={programmeEligibility(u, program)} noPaymentModes={hasNoPublishedPaymentPlan(u, program as Program)} deliveryUnconfirmed={modeUnconfirmed} />, ['eligibility'])}
              </div>

              {/* §13B ABC ID (generated content only) */}
              {s?.abcId?.body && !modeUnconfirmed && (
                <section className="rounded-xl border border-slate-200 bg-white p-6">
                  <h2 className="text-lg font-bold mb-3" style={{ color: '#0B1533' }}>
                    {s.abcId.heading || 'Academic Bank of Credits (ABC ID)'}
                  </h2>
                  <div className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">{s.abcId.body}</div>
                </section>
              )}

              {/* §13C UGC-DEB ID, every hub on the DEB register (A8: not for a
                  university whose basis is recorded in lib/seo/deb-basis.ts) */}
              {isOnDebRegisterBody(u.id, program) && <DebIdBlock />}

              {/* §14 Placements */}
              <div id="placement">
                {/* [BCA guide slot] careers follow the placement block. */}
                {withMca(withBca(withProfile(fh
                  ? <FirstHandMbaSections fh={fh} part="placements" />
                  : <SectionPlacements pd={pd} cleanName={cleanName} program={program} deliveryUnconfirmed={modeUnconfirmed} />, 'career'), ['careers']), ['careers'])}
              </div>

              {/* §14b Beyond Admission and §15 Top Hirers. Hidden on first-hand
                  hubs: Rishi is confirming whether the Beyond Admission service
                  exists, and the hirer lists have no source. */}
              {/* [BCA page rules] neither renders on a BCA hub: the hirer lists and
                  the alumni/placement line have no source. */}
              {/* [MCA page rules] nor on an MCA hub (inventory L1, L2). [MA page rules] nor on an MA hub. */}
              {!fh && !isBca && !isMca && !isMa && <BeyondAdmissionSection cleanName={cleanName} />}
              {!fh && !isBca && !isMca && !isMa && <TopHirers pd={pd} program={program} cleanName={cleanName} />}
              {fh && <FirstHandMbaSections fh={fh} part="notice" />}

              {/* §16 Reviews. CTA only until first-party rows exist. */}
              <div id="reviews">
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
              </div>

              {/* §16B What students say online. Hand-pasted forum quotes for this
                  programme only (lib/student-voices.ts); renders nothing without data. */}
              <StudentVoices quotes={getStudentVoicesFor(u.id, program)} name={cleanName} />

              {/* §17 Red Flags. Skipped entirely when the JSON sets hidden */}
              {fh ? (
                <>
                  <FirstHandMbaSections fh={fh} part="redFlags" />
                  <FirstHandMbaSections fh={fh} part="verdict" />
                </>
              ) : s?.redFlags?.hidden ? null : s?.redFlags?.flags?.length ? (
                <GeneratedRedFlagsBlock redFlags={s.redFlags} />
              ) : (
                <RedFlagsBlock u={u} program={program} cleanName={cleanName} />
              )}

              {/* Inline CTA after Red Flags */}
              <InlineCTA
                text={`Not the right fit? Compare 15+ other Online ${program} universities.`}
                linkText={`Compare ${program} universities`}
                href={`/programs/${programSlug}`}
                variant="compare"
              />

              {/* §18 Comparison */}
              {peers.length > 0 && (
                <ComparisonTable
                  current={u}
                  peers={peers}
                  program={program}
                  programSlug={programSlug}
                />
              )}

              {/* §19 Honest Verdict */}
              {!fh && <HonestVerdict u={u} program={program} cleanName={cleanName} />}

              {/* CTA before FAQ */}
              <InlineCTA
                text="Still have questions? Ask our counsellor, free call, no commission."
                linkText="Ask a counsellor"
                href="/contact"
                variant="primary"
              />

              {/* Answer-first sections (AI-citation sprint) */}
              {hubAnswers && <QuickAnswers answers={hubAnswers} />}

              {/* §20 FAQs */}
              {shownFaqs.length > 0 && (
                <div id="faqs">
                  {/* [BCA guide slot] sources note for the guide FAQs. */}
                  {withMca(withBca(<FAQBlock faqs={shownFaqs} linkMarkup={!!fh} schemaOmit={shownFaqs.filter(f => isFirstPersonAnswer(f.a)).map(f => f.q)} title={`${cleanName} ${shouldIndexUniversity(u.id) ? 'Online ' : ''}${program} FAQs`} />, ['faqSources']), ['faqSources'])}
                </div>
              )}

              {/* §21 Last Updated */}
              <LastUpdatedStamp program={program} universityId={u.id} />

              {/* Blog review links — pulls editorial authority into programme page */}
              {programBlogLinks && (
                <ProgramBlogLinks links={programBlogLinks} program={program.toLowerCase()} universityId={u.id} />
              )}

              {/* Sibling programme hubs. Closes the orphan-hub gap found in the
                  2026-08-23 GSC read: 229/242 hubs had zero inbound links. */}
              <SiblingProgrammes
                links={siblingProgrammes}
                cleanName={cleanName}
                overviewHref={overviewHref}
              />

              {/* Back link */}
              <div className="pt-2">
                <Link href={`/universities/${u.id}`} className="text-sm font-semibold no-underline" style={{ color: '#F4A024' }}>
                  ← All {cleanName} Programs
                </Link>
              </div>
            </main>

            {/* ── STICKY SIDEBAR ── */}
            <aside className="lg:w-72 xl:w-80 shrink-0">
              <div className="sticky top-4 space-y-4">
                <StickyLeadCard
                  universityName={u.name}
                  universityId={u.id}
                  defaultProgram={program}
                />
                {coupon && <CouponCard coupon={coupon} universityId={u.id} program={program} universityName={cleanName} />}
                <QuickFactsCard u={u} pd={pd} program={program} examValue={isBca ? (bcaGuide?.examMode?.value ?? null) : isMca ? mcaExamValue(u.id, mcaGuide) : isMa ? (maGuide?.examMode?.value ?? null) : undefined} />
              </div>
            </aside>
          </div>
        </div>
      </div>

    </>
  )
}
