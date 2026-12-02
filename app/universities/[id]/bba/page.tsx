// app/universities/[id]/bba/page.tsx
//
// Task 3 slice 3b (2026-08-18): metadata and page component both branch on
// resolveProgramme('bba'). Prior metadata guarded on !u.programs.includes('BBA')
// only; body ALSO required u.programDetails['BBA']. Class-A hubs emitted a
// full metadata title with noindex,follow while the body threw notFound() and
// served the bare-noindex shell. Both now agree on the same resolver result.
// Edge middleware /bba path (section 2d) is what turns them into real HTTP 404.
import { headView } from '@/lib/seo/c05-head-freeze'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { UNIVERSITIES, getUniversityById } from '@/lib/data'
import { nirfForProgramme } from '@/lib/data-slim'
import type { ProgramDetail } from '@/lib/data'
import { getTitleName, getShortTitleName, clampTitle, clampTitleFeeLed, clampDescription } from '@/lib/seo-title'
import { getExactFee, formatExactFeeShort } from '@/lib/fees'
import { shouldIndexProgrammeHub } from '@/lib/seo/should-index'
import { getProgramSchemaOffer, getProgramSchemaFeeFragment } from '@/lib/seo/program-schema'
import UniProgramBody from '@/components/UniProgramBody'
import { pageKeywords } from '@/lib/page-keywords'
import { resolveProgramme } from '@/lib/seo/resolve-programme'
import { naacSuffix, naacSegment, naacAccredited, naacPhrase } from '@/lib/seo/display-guards'
import { shouldIndexUniversity, unverifiedDescription, onlinePrefix } from '@/lib/seo/mode-unverified'
import { formatUniversityDisplayName } from '@/lib/format'
import { BBA_HEAD_FROZEN_FEELESS } from '@/lib/seo/bba-fee-title-freeze'
import { durationYears as parseDurationYears } from '@/lib/seo/duration'

export async function generateStaticParams() {
  return UNIVERSITIES.filter(u => u.programs.includes('BBA')).map(u => ({ id: u.id }))
}

export async function generateMetadata(
  { params }: { params: Promise<{ id: string }> }
): Promise<Metadata> {
  const { id } = await params
  const r = resolveProgramme(id, 'bba')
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
  const pd: ProgramDetail = r.pd

  const year = new Date().getFullYear()
  const titleName = getTitleName(u.id, u.name, u.abbr)
  const shortName = getShortTitleName(u.id, u.shortName, u.name, u.abbr)
  // Title and description fee: exact rupees from getExactFee, list price for a
  // list-vs-discount fee. getDisplayFee's compact form was parsed from
  // abbreviated pd.fees ("₹1.61L" for a ₹1,61,600 fee).
  // Head freeze for two corrected fees: see lib/seo/bba-fee-title-freeze.ts.
  const feeTok = BBA_HEAD_FROZEN_FEELESS.has(u.id) ? null : formatExactFeeShort(getExactFee(u, 'BBA'))
  const specCount = pd?.specs?.length || 4
  const nirfLabel = nirfForProgramme(u, 'BBA')
  const nirfStr = nirfLabel ? `, ${nirfLabel}` : ''
  const title = feeTok
    ? clampTitleFeeLed(
        `${titleName} ${onlinePrefix(u.id)}BBA Fees ${year}: ${feeTok}${naacSegment(u.naac)} [Review] | edifyedu.in`,
        `${shortName} ${onlinePrefix(u.id)}BBA Fees ${year}: ${feeTok}${naacSegment(u.naac)} [Review] | edifyedu.in`,
        feeTok,
      )
    : clampTitle(`${titleName} ${onlinePrefix(u.id)}BBA ${year}: ${naacPhrase(u.naac, "UGC-DEB Entitled")} [Review] | edifyedu.in`)
  const baseDescription = feeTok
    ? clampDescription(`${titleName} ${onlinePrefix(u.id)}BBA ${year}: ${feeTok} fees, ${specCount}+ specialisations${naacSegment(u.naac)}${nirfStr}. UGC-DEB approved 3-year degree.`)
    : clampDescription(`${titleName} ${onlinePrefix(u.id)}BBA ${year}: ${specCount}+ specialisations${naacSegment(u.naac)}${nirfStr}. Fee structure verified by our counsellor. UGC-DEB approved 3-year degree.`)

  const keywords = [
    `${u.name} online BBA fees`,
    `${u.name} online BBA syllabus`,
    `${u.name} online BBA placements`,
    `${u.name} online BBA reviews`,
    `${u.name} online BBA admission ${year}`,
    `${u.abbr} online BBA`,
  ].join(', ')

  // Mode-unverified universities: see lib/seo/mode-unverified.ts.
  const description = shouldIndexUniversity(u.id)
    ? baseDescription
    : unverifiedDescription(u.name, 'BBA')

  return {
    title,
    description,
    keywords,
    alternates: { canonical: `https://edifyedu.in/universities/${u.id}/bba` },
    openGraph: { title, description, type: 'website', images: [{ url: 'https://edifyedu.in/og.png', width: 1200, height: 630 }] },
    twitter: { card: 'summary', title, description, images: ['https://edifyedu.in/og.png'] },
    robots: { index: shouldIndexProgrammeHub(uReal, 'BBA').shouldIndex, follow: true },
  }
}

function BBAProgramSchema({
  u,
  pd,
}: {
  u: NonNullable<ReturnType<typeof getUniversityById>>
  pd: ProgramDetail
}) {
  const baseUrl = 'https://edifyedu.in'
  const pageUrl = `${baseUrl}/universities/${u.id}/bba`
  // First number only: stripping every non-digit turned "3 Years (Hons) / 4
  // Years" into P34Y (QA 2026-11-28, MAHE BBA).
  const durationYears = parseDurationYears(pd.duration, 3)
  const kw = pageKeywords[`${u.id}-bba`]?.join(', ') || ''

  const programSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOccupationalProgram',
    name: `${formatUniversityDisplayName(u.name)} ${onlinePrefix(u.id)}BBA`,
    description: `UGC-DEB approved ${onlinePrefix(u.id)}BBA from ${u.name}.${naacAccredited(u.naac)} ${pd.specs?.length || 0}+ specialisations${getProgramSchemaFeeFragment(u, 'BBA')}.`,
    url: pageUrl,
    provider: {
      '@type': 'CollegeOrUniversity',
      name: u.name,
      sameAs: `${baseUrl}/universities/${u.id}`,
    },
    educationalProgramMode: 'Online',
    timeToComplete: `P${durationYears}Y`,
  }

  const offer = getProgramSchemaOffer(u, 'BBA')
  if (offer) programSchema.offers = offer

  if (kw) programSchema.keywords = kw

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
      { '@type': 'ListItem', position: 2, name: 'Universities', item: `${baseUrl}/universities` },
      { '@type': 'ListItem', position: 3, name: u.name, item: `${baseUrl}/universities/${u.id}` },
      { '@type': 'ListItem', position: 4, name: 'Online BBA', item: pageUrl },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(programSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </>
  )
}

export default async function OnlineBBAPage(
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const r = resolveProgramme(id, 'bba')
  if (r.kind === 'not-found') notFound()
  const { university: u, pd } = r

  return (
    <>
      <BBAProgramSchema u={u} pd={pd} />
      <UniProgramBody u={u} program="BBA" programSlug="bba" pd={pd} />
    </>
  )
}

export const revalidate = false
