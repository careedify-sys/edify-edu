// app/universities/[id]/mba/page.tsx
//
// Task 3 slice 3 (2026-08-18): metadata and page component both branch on
// resolveProgramme(). Prior to this, metadata guarded on
// !u.programs.includes('MBA') only, while the body ALSO required
// u.programDetails['MBA']. The 2 class-A MBA hubs (madurai-kamaraj-
// university-online, university-of-mumbai-online) rendered a full metadata
// title with noindex,follow while the body threw notFound() and served the
// bare-noindex shell. Both now agree on the same resolver result.
// Edge middleware /mba path (section 2d) is what actually turns those into
// real HTTP 404s; this file just makes the app-side branching consistent.
import { headView, descView } from '@/lib/seo/c05-head-freeze'
import { naacSegmentForDescription, naacAccreditedFor } from '@/lib/seo/naac-dated'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { UNIVERSITIES, getUniversityById } from '@/lib/data'
import { nirfForProgramme } from '@/lib/data-slim'
import type { ProgramDetail } from '@/lib/data'
import { getTitleName, getShortTitleName, clampTitle, clampTitleFeeLed, clampDescription } from '@/lib/seo-title'
import { getDisplayFee, getExactFee, formatExactFeeShort } from '@/lib/fees'
import { hubBodyPrintsFee } from '@/lib/fee-plans'
import { shouldIndexProgrammeHub } from '@/lib/seo/should-index'
import { getProgramSchemaOffer, getProgramSchemaFeeFragment, closeSchemaSentence } from '@/lib/seo/program-schema'
import { MBA_SEO_OVERRIDES } from '@/lib/mba-seo-overrides'
import UniProgramBody from '@/components/UniProgramBody'
import { pageKeywords } from '@/lib/page-keywords'
import { resolveProgramme } from '@/lib/seo/resolve-programme'
import { formatUniversityDisplayName } from '@/lib/format'
import { naacSuffix, naacSegment, naacAccredited, naacPhrase } from '@/lib/seo/display-guards'
import { shouldIndexUniversity, isProgrammeModeUnverified, unverifiedDescription, onlinePrefix } from '@/lib/seo/mode-unverified'
import { applyHeadPin } from '@/lib/seo/c04-head-pins'
import { headProgrammeSpecCount, specCountBelowOfficial } from '@/lib/seo/spec-count-floor'
import { mbaHeadFeeToken } from '@/lib/seo/mba-fee-title-freeze'
import { getProgramLinks } from '@/lib/internal-links'
import { debApprovedSentence, bodyDebBasis } from '@/lib/seo/deb-basis'
import { durationYears as parseDurationYears } from '@/lib/seo/duration'
import { MBA_HEAD_FROZEN_FEELESS } from '@/lib/seo/bba-fee-title-freeze'
import { isMbaDebGated } from '@/lib/seo/mba-deb-gate'
import { META_MBA_SPEC_COUNT } from '@/lib/seo/meta-freeze'
import { frozenMbaSpecCount } from '@/lib/seo/spec-count-head-freeze'

// The review blog owns "{uni} online mba" and "{uni} online mba fees"
// (Semrush tracking, 27 Oct 2026: blogs 4-10, hubs 33-54; Aug GSC: the blog
// beat the hub in all 10 pairs checked). A hub whose links carry a keywordLink
// to its review stops leading with the fee in title and H1, and links the
// review instead (ProgramBlogLinks). The fee stays in the body and description.
function reviewOwnedTitle(u: NonNullable<ReturnType<typeof getUniversityById>>): string | null {
  const links = getProgramLinks(u.id, 'mba')
  const link = links?.keywordLink
  if (!link || links?.keepHubTitle) return null
  // Short name first, then the name the review anchor uses ("Manipal Univ
  // Jaipur" does not fit the pattern, "MUJ" does). u.abbr is not usable here:
  // it holds values like "MUJOM".
  const anchorName = link.anchor.replace(/ Online MBA fees and review$/, '')
  const names = [getShortTitleName(u.id, u.shortName, u.name, u.abbr), anchorName]
    .map(n => `${n} ${onlinePrefix(u.id)}MBA`)
  const options = names.flatMap(name => [
    `${name}: Specialisations, Eligibility and Admission | edifyedu.in`,
    `${name}: Specialisations, Eligibility and Admission`,
    `${name}: Specialisations and Admission | edifyedu.in`,
    `${name}: Specialisations and Admission`,
  ])
  return options.find(t => t.length <= 60) ?? clampTitle(`${names[0]}: Specialisations and Admission`)
}

// H1 brand for hubs whose searched name is not what u.name renders. Semrush
// Position Tracking (27 Oct 2026, mobile): "bits pilani wilp" 12,100/mo and
// "uu online" 2,400/mo both outside the top 100.
const MBA_HUB_H1_NAMES: Record<string, string> = {
  'bits-pilani-work-integrated-online': 'BITS Pilani WILP Online',
  'uttaranchal-university-online': 'Uttaranchal University Online (UU Online)',
}

export async function generateStaticParams() {
  return UNIVERSITIES.filter(u => u.programs.includes('MBA')).map(u => ({ id: u.id }))
}

export async function generateMetadata(
  { params }: { params: Promise<{ id: string }> }
): Promise<Metadata> {
  const { id } = await params
  const r = resolveProgramme(id, 'mba')
  // Soft-404 fix (2026-08-29): notFound() here, not a noindex title. The page
  // component's notFound() below runs after loading.tsx has flushed the
  // streaming shell with a 200, so it can only swap the UI. generateMetadata
  // resolves before that flush, which is what makes the status a real 404.
  // Middleware section 2d/2e also 404s these at the edge; this is the
  // app-side half of the same invariant.
  if (r.kind === 'not-found') notFound()
  const uReal = r.university
  // Head reads the pre-c05 NAAC, city and MBA fee (lib/seo/c05-head-freeze.ts); robots read the real record.
  const u = headView(uReal)

  // Final-sprint FIX 2: overrides bypassed when getDisplayFee flags the
  // data as inconsistent. This prevents a static override string from
  // shipping a fee number that the canonical fee source cannot back
  // (e.g. Galgotias MBA override said ₹76K-₹86K while pd.fees only
  // backs ₹76.2K; an Aug 2026 Chandigarh MBA override quoted a list
  // price above the pd.fees cap). When suppressed we fall through to the
  // generic template which renders the counsellor-CTA path.
  const feePreCheck = getDisplayFee(u, 'MBA')
  const override = feePreCheck.ok ? MBA_SEO_OVERRIDES[id] : undefined
  const reviewTitle = reviewOwnedTitle(u)
  if (override) {
    const otitle = reviewTitle ?? override.title
    const kw = [
      `${u.name} online MBA fees`,
      `${u.name} online MBA syllabus`,
      `${u.name} online MBA placements`,
      `${u.name} online MBA reviews`,
      `${u.abbr} online MBA`,
    ].join(', ')
    return applyHeadPin(`/universities/${u.id}/mba`, {
      title: otitle,
      description: override.description,
      keywords: kw,
      alternates: { canonical: `https://edifyedu.in/universities/${u.id}/mba` },
      openGraph: {
        title: otitle,
        description: override.description,
        type: 'website',
        url: `https://edifyedu.in/universities/${u.id}/mba`,
        siteName: 'edifyedu.in',
        images: [{ url: 'https://edifyedu.in/og.png', width: 1200, height: 630, alt: `${formatUniversityDisplayName(u.name)} ${onlinePrefix(u.id)}MBA | edifyedu.in` }],
      },
      twitter: { card: 'summary_large_image', title: otitle, description: override.description, images: ['https://edifyedu.in/og.png'] },
      robots: { index: shouldIndexProgrammeHub(uReal, 'MBA').shouldIndex && !isMbaDebGated(u.id), follow: true },
    })
  }

  const year = new Date().getFullYear()
  const pd   = u.programDetails['MBA']
  const titleName = getTitleName(u.id, u.name, u.abbr)
  const shortName = getShortTitleName(u.id, u.shortName, u.name, u.abbr)
  // Title and description fee: exact rupees from getExactFee, list price for a
  // list-vs-discount fee. getDisplayFee's compact form was parsed from
  // abbreviated pd.fees ("₹1.61L" for a ₹1,61,600 fee).
  // Head freeze for a newly unlocked fee: see lib/seo/bba-fee-title-freeze.ts.
  // MBA C02 head freeze for three corrected fees: see lib/seo/mba-fee-title-freeze.ts.
  const feeTok = MBA_HEAD_FROZEN_FEELESS.has(u.id) ? null : mbaHeadFeeToken(u.id, formatExactFeeShort(getExactFee(u, 'MBA')))
  // C01 (2026-11-28): an empty specs array means the university publishes no
  // MBA specialisation list (Marwadi, MMU). The `|| 5` fallback would claim
  // "5+ specialisations" for them, so an empty list drops the clause instead.
  // C01 QA F2: META_MBA_SPEC_COUNT keeps the official count origin/main printed
  // where our spec list is shorter than the university's (lib/seo/meta-freeze.ts).
  // C00: Sharda keeps its pre-C00 count (lib/seo/spec-count-head-freeze.ts).
  // No invented default: an empty or missing list gets no count (C00 QA F3 and
  // C01 both dropped the old `|| 5`, which printed "5+" for them).
  // Hub facts 2026-12-02: the spec-count floor (CUTN 4, Shiv Nadar 4, GLA 8) as in the schema below.
  const specCount = META_MBA_SPEC_COUNT[u.id] ?? frozenMbaSpecCount(u.id) ?? headProgrammeSpecCount(u.id, 'MBA', pd?.specs?.length || 0)
  const specSeg = specCount > 0 ? `${specCount}+ specialisations` : ''
  const nirfLabel = nirfForProgramme(u, 'MBA')
  const nirfStr = nirfLabel ? `, ${nirfLabel}` : ''
  // Sprint 1 FIX 2: fee comes from getDisplayFee (one canonical source).
  // When feeTok === false the title carries no fee (see the description note below).
  const title = reviewTitle ?? (feeTok
    ? clampTitleFeeLed(
        `${titleName} ${onlinePrefix(u.id)}MBA Fees ${year}: ${feeTok}${naacSegment(u.naac)} [Review] | edifyedu.in`,
        `${shortName} ${onlinePrefix(u.id)}MBA Fees ${year}: ${feeTok}${naacSegment(u.naac)} [Review] | edifyedu.in`,
        feeTok,
      )
    : clampTitle(`${titleName} ${onlinePrefix(u.id)}MBA ${year}: ${naacPhrase(u.naac, "UGC-DEB Entitled")} [Review] | edifyedu.in`))
  // Hub template audit (2026-12-02), Rishi's rule of that day: a false claim
  // may leave a description; titles stay frozen. (1) The DEB sentence follows
  // the body's gate (debApprovedSentence with a programme), so Shiv Nadar,
  // DBAOU and Devi Ahilya stop saying "UGC-DEB approved." over a body that
  // says otherwise. (2) "Fee structure verified by our counsellor" claimed a
  // verification no record backs: it goes where the body prints a fee (CUTN,
  // whose head fee is frozen out of the title) and reads "Fee on request from
  // our counsellor." where the body prints none. The DEB sentence goes first so
  // that clampDescription drops the fee line, not the gate, on a long meta.
  const debSentence = debApprovedSentence(u.id, 'UGC-DEB approved.', 'MBA')
  // Hub facts 2026-12-02: the NAAC segment reads descView (O.P. Jindal's frozen title grade stays
  // out of its meta) and dates a grade whose computed cycle passed (lib/seo/naac-dated.ts).
  const descNaac = naacSegmentForDescription(u.id, descView(uReal)?.naac)
  const bodyPrintsFee = hubBodyPrintsFee(uReal, 'MBA')
  const baseDescription = feeTok
    ? clampDescription(`${titleName} ${onlinePrefix(u.id)}MBA ${year}: ${feeTok} fees${specSeg ? `, ${specSeg}` : ''}${descNaac}${nirfStr}. ${debSentence} See honest review, syllabus and placement data.`)
    : clampDescription(`${titleName} ${onlinePrefix(u.id)}MBA ${year}${specSeg ? `: ${specSeg}` : ''}${descNaac}${nirfStr}. ${debSentence}${bodyPrintsFee ? '' : ' Fee on request from our counsellor.'}`)

  const keywords = [
    `${u.name} online MBA fees`,
    `${u.name} online MBA syllabus`,
    `${u.name} online MBA placements`,
    `${u.name} online MBA reviews`,
    `${u.name} online MBA admission ${year}`,
    `${u.abbr} online MBA`,
    `${u.name} MBA fees syllabus placements reviews`,
  ].join(', ')

  // Mode-unverified universities: see lib/seo/mode-unverified.ts.
  // MBA C02: passing 'MBA' also applies the programme-level doubt (Shobhit).
  const description = shouldIndexUniversity(u.id, 'MBA')
    ? baseDescription
    : unverifiedDescription(u.name, 'MBA', u.id)

  // C04 head pins: see lib/seo/c04-head-pins.ts.
  return applyHeadPin(`/universities/${u.id}/mba`, {
    title,
    description,
    keywords,
    alternates: { canonical: `https://edifyedu.in/universities/${u.id}/mba` },
    openGraph: {
      title,
      description,
      type: 'website',
      url: `https://edifyedu.in/universities/${u.id}/mba`,
      siteName: 'edifyedu.in',
      images: [
        {
          url: 'https://edifyedu.in/og.png',
          width: 1200,
          height: 630,
          alt: `${formatUniversityDisplayName(u.name)} ${onlinePrefix(u.id)}MBA | edifyedu.in`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['https://edifyedu.in/og.png'],
    },
    robots: { index: shouldIndexProgrammeHub(uReal, 'MBA').shouldIndex && !isMbaDebGated(u.id), follow: true },
  })
}

// ── MBA JSON-LD (EducationalOccupationalProgram; the BreadcrumbList is SchemaBlock's) ──
function MBAProgramSchema({
  u,
  pd,
}: {
  u: NonNullable<ReturnType<typeof getUniversityById>>
  pd: ProgramDetail
}) {
  const baseUrl = 'https://edifyedu.in'
  const pageUrl = `${baseUrl}/universities/${u.id}/mba`
  const durationYears = parseDurationYears(pd.duration, 2)
  const kw = pageKeywords[`${u.id}-mba`]?.join(', ') || ''

  // Sprint 3 Task 6: strip trailing " Online" from u.name before composing
  // schema strings. Raw u.name for universities that end in "Online" (e.g.
  // "Galgotias University Online") produces double-word artefacts like
  // "Galgotias University Online ${onlinePrefix(u.id)}MBA" in every schema payload.
  const brand = formatUniversityDisplayName(u.name)

  const programSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOccupationalProgram',
    name: `${brand} ${onlinePrefix(u.id)}MBA`,
    // Spec-count precedence: C02 floor (DBU) first, then C01 partial list (SGT,
    // VGU: no count), then C00 head freeze (Sharda), then the live list.
    // integ QA 2026-12-02: closeSchemaSentence ends it with one full stop ("accredited.." before).
    description: closeSchemaSentence(`${bodyDebBasis(u.id, 'MBA') ? '' : 'UGC-DEB approved '}${onlinePrefix(u.id)}MBA from ${brand}.${bodyDebBasis(u.id, 'MBA') ? ` ${bodyDebBasis(u.id, 'MBA')!.metaSentence}` : ''}${naacAccreditedFor(u.id, u.naac)}${specCountBelowOfficial(u.id, 'MBA') ? ` ${headProgrammeSpecCount(u.id, 'MBA', pd.specs?.length || 0)}+ specialisations` : META_MBA_SPEC_COUNT[u.id] !== undefined ? '' : (frozenMbaSpecCount(u.id) ?? pd.specs?.length) ? ` ${frozenMbaSpecCount(u.id) ?? pd.specs?.length}+ specialisations` : ' No named specialisations'}${getProgramSchemaFeeFragment(u, 'MBA')}`),
    url: pageUrl,
    provider: {
      '@type': 'CollegeOrUniversity',
      name: u.name,
      sameAs: `${baseUrl}/universities/${u.id}`,
    },
    educationalProgramMode: 'Online',
    timeToComplete: `P${durationYears}Y`,
  }

  const offer = getProgramSchemaOffer(u, 'MBA')
  if (offer) programSchema.offers = offer

  if (kw) programSchema.keywords = kw

  // BreadcrumbList comes from components/SchemaBlock.tsx (rendered by
  // UniProgramBody). A second copy here gave every hub two identical
  // BreadcrumbList blocks (hub template audit 2026-12-02, P1-2).

  // MBA C02: programSchema says "UGC-DEB approved" and educationalProgramMode
  // 'Online'. Neither holds where the programme's entitlement is unconfirmed
  // (MODE_UNVERIFIED_PROGRAMMES), so emit the breadcrumb only, as SchemaBlock does.
  // Hub template audit (2026-12-02, P0-3): the MBA DEB gate (Shiv Nadar, GTU,
  // Madras, Alva's) follows the body too, as SchemaBlock's Course does.
  const emitProgram = shouldIndexUniversity(u.id, 'MBA') && !isMbaDebGated(u.id)
  return (
    <>
      {emitProgram && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(programSchema) }}
        />
      )}
    </>
  )
}

export default async function OnlineMBAPage(
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const r = resolveProgramme(id, 'mba')
  if (r.kind === 'not-found') notFound()
  const u = r.university
  const pd = r.pd

  // Same override bypass as generateMetadata: when the fee suppression
  // fires, drop the override so the H1/intro also route through the
  // generic template rather than displaying an unbacked fee number.
  const bodyFee = getDisplayFee(u, 'MBA')
  const override = bodyFee.ok ? MBA_SEO_OVERRIDES[id] : undefined
  const mbaLinks = getProgramLinks(u.id, 'mba')
  const reviewOwned = !!mbaLinks?.keywordLink && !mbaLinks.keepHubTitle
  return (
    <>
      {/* C04: no programme JSON-LD for an MBA whose online mode is unverified.
          The C02 programme doubt (Shobhit) is handled inside MBAProgramSchema,
          which keeps the breadcrumb and drops only the programme schema. */}
      {shouldIndexUniversity(u.id) && !isProgrammeModeUnverified(u.id, 'MBA') && <MBAProgramSchema u={u} pd={pd} />}
      <UniProgramBody
        u={u}
        program="MBA"
        programSlug="mba"
        pd={pd}
        customH1={reviewOwned ? undefined : override?.h1}
        h1Variant={reviewOwned ? 'admission' : undefined}
        h1Name={MBA_HUB_H1_NAMES[u.id]}
        customIntro={override?.intro}
      />
    </>
  )
}

export const revalidate = false
