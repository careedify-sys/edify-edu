import { headProgrammeSpecCount, specCountBelowOfficial } from '@/lib/seo/spec-count-floor'
import type { University, ProgramDetail, Program } from '@/lib/data'
import { bodyDebApprovedSentence as debApprovedSentenceFor, isOnDebRegisterBody } from '@/lib/seo/deb-basis'
import { isMaSubjectNotDebOnline } from '@/lib/seo/ma-deb-subjects'
import { META_MBA_SPEC_COUNT } from '@/lib/seo/meta-freeze'
import type { Coupon } from '@/lib/coupons'
import { formatUniversityDisplayName } from '@/lib/format'
import { getProgramSchemaOffer, getProgramSchemaFeeFragment, closeSchemaSentence } from '@/lib/seo/program-schema'
import { shouldIndexUniversity, shouldIndexProgramme } from '@/lib/seo/mode-unverified'
import { durationYears as parseDurationYears } from '@/lib/seo/duration'
import { isMbaDebGated } from '@/lib/seo/mba-deb-gate'
// Sharda's MBA count follows its head freeze (6+, portal prints 7), C00 re-QA N2.
import { frozenMbaSpecCount } from '@/lib/seo/spec-count-head-freeze'

interface Props {
  u: University
  pd: ProgramDetail
  program: string
  programSlug: string
  spec?: string
  specSlug?: string
  coupon?: Coupon | null
  faqs?: { q: string; a: string }[]
  keywords?: string
}

export default function SchemaBlock({ u, pd, program, programSlug, spec, specSlug, coupon, faqs, keywords }: Props) {
  const year     = new Date().getFullYear()
  const baseUrl  = 'https://edifyedu.in'
  const pageUrl  = spec
    ? `${baseUrl}/universities/${u.id}/${programSlug}/${specSlug}`
    : `${baseUrl}/universities/${u.id}/${programSlug}`

  // First number only: stripping every non-digit turned "3 Years (Hons) / 4
  // Years" into P34Y (QA 2026-11-28, MAHE BBA).
  const durationYears = parseDurationYears(pd.duration, 2)

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home',         item: baseUrl },
      { '@type': 'ListItem', position: 2, name: 'Universities', item: `${baseUrl}/universities` },
      { '@type': 'ListItem', position: 3, name: u.name,         item: `${baseUrl}/universities/${u.id}` },
      { '@type': 'ListItem', position: 4, name: shouldIndexUniversity(u.id) ? `Online ${program}` : program, item: `${baseUrl}/universities/${u.id}/${programSlug}` },
      ...(spec && specSlug ? [{ '@type': 'ListItem', position: 5, name: spec, item: pageUrl }] : []),
    ],
  }

  // Strip trailing " Online" from u.name before composing schema strings.
  // Universities named "... University Online" otherwise produce double-word
  // artefacts like "Galgotias University Online Online MBA".
  const brand = formatUniversityDisplayName(u.name)

  // Fee via lib/seo/program-schema.ts (getExactFee): exact rupees, a labelled
  // breakdown as an AggregateOffer with its label. Suppressed means no price
  // and no fee fragment; the Offer keeps only its category for Course info.
  const offer = getProgramSchemaOffer(u, program as Program)

  const courseSchema = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: spec ? `${brand} Online ${program}: ${spec} Specialisation` : `${brand} Online ${program}`,
    description: spec
      ? `Online ${program} with ${spec} specialisation from ${brand}.${u.naac ? ` NAAC ${u.naac} accredited,` : ''} ${debApprovedSentenceFor(u.id, program, 'UGC DEB approved.', program === 'MA' ? specSlug : undefined)} Admissions open for ${year}.`
      // Spec-count precedence: C02 floor (DBU), C01 partial list (SGT, VGU), C00 head freeze (Sharda), live list.
      // integ QA 2026-12-02: closeSchemaSentence, because a dropped count clause
      // left "NAAC A+ accredited.." on the SGT, VGU, MMU and SAGE MBA hubs.
      : closeSchemaSentence(`${isOnDebRegisterBody(u.id, program) ? 'UGC DEB approved ' : ''}Online ${program} from ${brand}.${isOnDebRegisterBody(u.id, program) ? '' : ` ${debApprovedSentenceFor(u.id, program)}`}${u.naac ? ` NAAC ${u.naac} accredited.` : ''}${specCountBelowOfficial(u.id, program) ? ` ${headProgrammeSpecCount(u.id, program, pd.specs?.length || 0)}+ specialisations` : program === 'MBA' && META_MBA_SPEC_COUNT[u.id] !== undefined ? '' : ((program === 'MBA' ? frozenMbaSpecCount(u.id) : undefined) ?? pd.specs?.length) ? ` ${(program === 'MBA' ? frozenMbaSpecCount(u.id) : undefined) ?? pd.specs?.length}+ specialisations` : ' No named specialisations'}${getProgramSchemaFeeFragment(u, program as Program)}`),
    provider: {
      '@type': 'CollegeOrUniversity',
      name: u.name,
      sameAs: `${baseUrl}/universities/${u.id}`,
    },
    educationalLevel: ['MBA', 'MCA', 'M.Com', 'MA', 'MSc'].includes(program) ? 'Postgraduate' : 'Undergraduate',
    // courseMode belongs to CourseInstance only. Emitted on the Course itself
    // it was the 2,421 "invalid property" errors in the Semrush audit of 27 Oct 2026.
    timeRequired: `P${durationYears}Y`,
    url: pageUrl,
    offers: {
      // No fee on record: an Offer with only its category. It used to carry
      // priceCurrency and availability InStock with no price, so a hub whose
      // body says the fee is not listed still advertised a purchasable offer
      // (Shiv Nadar MBA, hub template audit 2026-12-02, P0-3).
      ...(offer ?? { '@type': 'Offer' }),
      url: pageUrl,
      category: 'Online Education',
      ...(offer?.['@type'] === 'Offer' && coupon ? {
        priceValidUntil: `${year}-12-31`,
        // QA 2026-11-28 (F1): keep the fee label ahead of the coupon line.
        description: `${offer.description ? `${offer.description}. ` : ''}edifyedu.in Coupon: ${coupon.code} - ${coupon.savings}`,
      } : {}),
    },
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: 'Online',
      courseWorkload: `P${durationYears}Y`,
    },
    ...(keywords ? { keywords } : {}),
    // aggregateRating + review[] removed 2026-08-07: markup was fed by
    // hand-authored review copy, not first-party collected reviews. Will be
    // re-added once real verified rows exist in the reviews table.
  }

  // FAQPage schema removed — rendered once by FAQBlock.tsx to avoid duplicate
  // rich result errors in Google Search Console

  // Mode-unverified universities: courseSchema asserts a Course exists, names it
  // "Online {program}", and stamps courseMode: 'Online' on its CourseInstance.
  // That is the exact claim we cannot support, and as structured data it travels further than the visible copy. Emit the
  // breadcrumb only. See MODE_UNVERIFIED_UNIS in lib/seo/should-index.ts.
  // C04: also off for a programme whose mode is unverified on its own.
  // Hub template audit (2026-12-02, P0-3): also off where the MBA DEB gate
  // applies (lib/seo/mba-deb-gate.ts). Those hubs are noindex and their body
  // says the register has no 2026-27 online MBA entry, while the Course still
  // stamped courseMode Online with an InStock Offer and no price.
  // MA QA F2 (3 Dec 2026): the same for an MA subject with no online register
  // row (lib/seo/ma-deb-subjects.ts). MA-only, so no other Course changes.
  const emitCourse = shouldIndexProgramme(u.id, program) && !isMbaDebGated(u.id, program)
    && !(program === 'MA' && !!specSlug && isMaSubjectNotDebOnline(u.id, specSlug))

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {emitCourse && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }} />
      )}
    </>
  )
}
