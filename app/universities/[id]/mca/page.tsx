// app/universities/[id]/mca/page.tsx
//
// Task 3 slice 3b (2026-08-18): metadata and page component both branch on
// resolveProgramme('mca'). See MBA route for the full class-A defect this
// closes. Resolver short-circuits BEFORE getMasterSyllabus() and schema render,
// so class-A hubs skip the syllabus lookup entirely.
// Edge middleware /mca path (section 2d) turns class-A into HTTP 404.
// andhra-university-online/mca is in this slice's class-A set. Same URL
// that showed 200-shell double-robots in every acceptance run since Gate 0.
import { headView } from '@/lib/seo/c05-head-freeze'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { UNIVERSITIES, getUniversityById } from '@/lib/data'
import { nirfForProgramme } from '@/lib/data-slim'
import type { ProgramDetail } from '@/lib/data'
import { getTitleName, getShortTitleName, clampTitle, clampTitleFeeLed, clampDescription } from '@/lib/seo-title'
import { getExactFee, formatExactFeeShort } from '@/lib/fees'
import { hubBodyPrintsFee } from '@/lib/fee-plans'
import { shouldIndexProgrammeHub } from '@/lib/seo/should-index'
import { getProgramSchemaOffer, getProgramSchemaFeeFragment } from '@/lib/seo/program-schema'
import UniProgramBody from '@/components/UniProgramBody'
import { pageKeywords } from '@/lib/page-keywords'
import { resolveProgramme } from '@/lib/seo/resolve-programme'
import { naacSuffix, naacSegment, naacAccredited, naacPhrase } from '@/lib/seo/display-guards'
import { shouldIndexUniversity, shouldIndexProgramme, unverifiedDescription, onlinePrefix } from '@/lib/seo/mode-unverified'
import { formatUniversityDisplayName } from '@/lib/format'
import { durationYears as parseDurationYears } from '@/lib/seo/duration'
import { bodyDebBasis } from '@/lib/seo/deb-basis'

export async function generateStaticParams() {
  return UNIVERSITIES.filter(u => u.programs.includes('MCA')).map(u => ({ id: u.id }))
}

export async function generateMetadata(
  { params }: { params: Promise<{ id: string }> }
): Promise<Metadata> {
  const { id } = await params
  const r = resolveProgramme(id, 'mca')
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
  const feeTok = formatExactFeeShort(getExactFee(u, 'MCA'))
  const specCount = pd?.specs?.length || 0
  const nirfLabel = nirfForProgramme(u, 'MCA')
  const nirfStr = nirfLabel ? `, ${nirfLabel}` : ''
  const title = feeTok
    ? clampTitleFeeLed(
        `${titleName} ${onlinePrefix(u.id)}MCA Fees ${year}: ${feeTok}${naacSegment(u.naac)} [Review] | edifyedu.in`,
        `${shortName} ${onlinePrefix(u.id)}MCA Fees ${year}: ${feeTok}${naacSegment(u.naac)} [Review] | edifyedu.in`,
        feeTok,
      )
    : clampTitle(`${titleName} ${onlinePrefix(u.id)}MCA ${year}: ${naacPhrase(u.naac, "UGC-DEB Entitled")} [Review] | edifyedu.in`)
  // Hub template audit (2026-12-02). No invented count: a hub with no
  // specialisation list prints none (was a hardcoded fallback). The DEB
  // sentence follows the body's gate (bodyDebBasis). "Fee structure verified by
  // our counsellor" claimed a verification no record backs: it goes where the
  // body prints a fee and reads "Fee on request from our counsellor." where it
  // prints none. Titles are untouched (Rishi, 2 Dec 2026: a false claim may
  // leave a description; titles stay frozen).
  const debTail = bodyDebBasis(u.id, 'MCA')?.metaSentence ?? 'UGC-DEB approved.'
  const bodyPrintsFee = hubBodyPrintsFee(uReal, 'MCA')
  // MCA P0 (3 Dec 2026, audits/mca-inventory-2026-12-03.md 0b, 2C): the legacy
  // lib/content.ts MASTER_SYLLABUS metaDesc/metaKeywords no longer reach the
  // head. They won on 52 hubs, printed unsourced "Rs. NNK total" fees (Parul
  // 4x below the body) and bypassed the fee gates. The code-built description
  // and keywords below follow the body. The title never read them.
  // MCA pipeline QA F4 (3 Dec 2026): "1+ specialisations" read wrong on
  // single-spec hubs. Exact count, singular or plural, no "+".
  const specPhrase = specCount === 1 ? '1 specialisation' : `${specCount} specialisations`
  const baseDescription = clampDescription((feeTok
    ? `${titleName} ${onlinePrefix(u.id)}MCA ${year}: ${feeTok} fees${specCount > 0 ? `, ${specPhrase}` : ''}${naacSegment(u.naac)}${nirfStr}. ${debTail} Check syllabus and eligibility free.`
    : `${titleName} ${onlinePrefix(u.id)}MCA ${year}${specCount > 0 ? `: ${specPhrase}` : ''}${naacSegment(u.naac)}${nirfStr}.${bodyPrintsFee ? '' : ' Fee on request from our counsellor.'} ${debTail}`))

  // QA F4: u.name often ends in "Online", which doubled the word.
  const kwName = u.name.replace(/\s+online$/i, '')
  const dynamicKw = [
    `${kwName} online MCA fees`,
    `${kwName} online MCA syllabus`,
    `${kwName} online MCA placements`,
    `${kwName} online MCA reviews`,
    `${kwName} online MCA admission ${year}`,
    `${u.abbr} online MCA`,
  ].join(', ')

  // Mode-unverified universities: see lib/seo/mode-unverified.ts.
  // MCA P0 (3 Dec 2026), as BCA final QA B1: passing 'MCA' also applies a
  // programme-level doubt, so a gated MCA hub carries no approval claim.
  const description = shouldIndexUniversity(u.id, 'MCA')
    ? baseDescription
    : unverifiedDescription(u.name, 'MCA', u.id)

  return {
    title,
    description,
    keywords: dynamicKw,
    alternates: { canonical: `https://edifyedu.in/universities/${u.id}/mca` },
    openGraph: { title, description, type: 'website', images: [{ url: 'https://edifyedu.in/og.png', width: 1200, height: 630 }] },
    twitter: { card: 'summary', title, description, images: ['https://edifyedu.in/og.png'] },
    robots: { index: shouldIndexProgrammeHub(uReal, 'MCA').shouldIndex, follow: true },
  }
}

function MCAProgramSchema({
  u,
  pd,
}: {
  u: NonNullable<ReturnType<typeof getUniversityById>>
  pd: ProgramDetail
}) {
  const baseUrl = 'https://edifyedu.in'
  const pageUrl = `${baseUrl}/universities/${u.id}/mca`
  const durationYears = parseDurationYears(pd.duration, 2)
  const kw = pageKeywords[`${u.id}-mca`]?.join(', ') || ''

  const programSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOccupationalProgram',
    name: `${formatUniversityDisplayName(u.name)} ${onlinePrefix(u.id)}MCA`,
    description: `UGC-DEB approved ${onlinePrefix(u.id)}MCA from ${u.name}.${naacAccredited(u.naac)}${pd.specs?.length ? ` ${pd.specs.length} specialisation${pd.specs.length === 1 ? '' : 's'}` : ''}${getProgramSchemaFeeFragment(u, 'MCA')}.`,
    url: pageUrl,
    provider: {
      '@type': 'CollegeOrUniversity',
      name: u.name,
      url: `${baseUrl}/universities/${u.id}`,
    },
    educationalProgramMode: 'Online',
    timeToComplete: `P${durationYears}Y`,
  }

  const offer = getProgramSchemaOffer(u, 'MCA')
  if (offer) programSchema.offers = offer

  if (kw) programSchema.keywords = kw

  // BreadcrumbList comes from components/SchemaBlock.tsx (rendered by
  // UniProgramBody). A second copy here gave every hub two identical
  // BreadcrumbList blocks (hub template audit 2026-12-02, P1-2).


  // MCA fact fixes 2026-12-03, as BCA: the schema says "UGC-DEB approved" and
  // educationalProgramMode 'Online', so a gated MCA emits no programme schema.
  const emitProgram = shouldIndexProgramme(u.id, 'MCA')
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

export default async function OnlineMCAPage(
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const r = resolveProgramme(id, 'mca')
  if (r.kind === 'not-found') notFound()
  const { university: u, pd } = r

  return (
    <>
      <MCAProgramSchema u={u} pd={pd} />
      <UniProgramBody u={u} program="MCA" programSlug="mca" pd={pd} />
    </>
  )
}

export const revalidate = false
