// app/universities/[id]/[program]/page.tsx
// Server Component. Enables SSG, per-page metadata, and optimal Lighthouse scores.
//
// Task 3 slice 1 (2026-08-18): both generateMetadata and the page component
// branch on the same resolveProgramme() result. Prior to this the two paths
// used slightly different predicates (metadata: !u.programs.includes(program);
// page: also !u.programDetails[program]), which let class-A phantom hubs emit
// metadata + notFound() shell simultaneously. The single resolver closes that.
import { headView } from '@/lib/seo/c05-head-freeze'
import { applyHeadPin } from '@/lib/seo/c04-head-pins'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { UNIVERSITIES, getUniversityById } from '@/lib/data'
import { nirfForProgramme } from '@/lib/data-slim'
import type { Program, ProgramDetail } from '@/lib/data'
import UniProgramBody from '@/components/UniProgramBody'
import { getTitleName, getShortTitleName, clampTitle, clampTitleFeeLed, clampDescription } from '@/lib/seo-title'
import { getExactFee, formatExactFeeShort } from '@/lib/fees'
import { hubBodyPrintsFee } from '@/lib/fee-plans'
import { shouldIndexProgrammeHub } from '@/lib/seo/should-index'
import { getProgramSchemaOffer, getProgramSchemaFeeFragment } from '@/lib/seo/program-schema'
import { pageKeywords } from '@/lib/page-keywords'
import { resolveProgramme } from '@/lib/seo/resolve-programme'
import { naacSuffix, naacSegment, naacAccredited, naacPhrase } from '@/lib/seo/display-guards'
import { formatUniversityDisplayName } from '@/lib/format'
import { durationYears as parseDurationYears } from '@/lib/seo/duration'
import { bodyDebBasis } from '@/lib/seo/deb-basis'

// Static Params (SSG). Pre-render top university+program combinations only.
// Others are served via ISR (dynamicParams = true) on first request, then cached.
export async function generateStaticParams() {
  const TOP_UNI_IDS = [
    'amity-university-online', 'chandigarh-university-online', 'jain-university-online', 'lovely-professional-university-online', 'manipal-university-jaipur-online',
    'nmims-online', 'symbiosis-university-online', 'manipal-academy-higher-education-online', 'sikkim-manipal-university-online', 'sharda-university-online',
    'amrita-vishwa-vidyapeetham-online', 'chitkara-university-online', 'alliance-university-online',
  ]
  // No 'mba': /universities/[id]/mba has its own route. Prerendering it here
  // too wrote this template's HTML over that route's output for these 13
  // universities, so their MBA hubs never served the MBA route's title, H1 or
  // overrides (found 2026-10-28; the live Amity hub title came from here).
  const TOP_PROGRAMS = ['mca']
  const params: { id: string; program: string }[] = []
  // Held on this template on purpose: its MBA hub must render exactly as it
  // did before 2026-10-28 until Rishi confirms the fee (the review body gives
  // the early-bird net, the record the list price). Remove once confirmed.
  params.push({ id: 'chandigarh-university-online', program: 'mba' })

  for (const id of TOP_UNI_IDS) {
    for (const program of TOP_PROGRAMS) {
      params.push({ id, program })
    }
  }

  return params
}

// Per-page Metadata. Targets "[University Name] online mba fees syllabus placements reviews".
export async function generateMetadata(
  { params }: { params: any }
): Promise<Metadata> {
  const resolvedParams = params instanceof Promise ? await params : params
  const { id, program: programSlug } = resolvedParams
  const r = resolveProgramme(id, programSlug)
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
  const program = r.program
  const pd: ProgramDetail = r.pd

  const year = new Date().getFullYear()
  const titleName = getTitleName(u.id, u.name, u.abbr)
  const shortName = getShortTitleName(u.id, u.shortName, u.name, u.abbr)
  // Title and description fee: exact rupees from getExactFee, list price for a
  // list-vs-discount fee. getDisplayFee's compact form was parsed from
  // abbreviated pd.fees ("₹1.61L" for a ₹1,61,600 fee).
  const feeTok = formatExactFeeShort(getExactFee(u, program))
  const specCount = pd?.specs?.length || 0
  const nirfLabel = nirfForProgramme(u, program)
  const nirfStr = nirfLabel ? `, ${nirfLabel}` : ''
  const title = feeTok
    ? clampTitleFeeLed(
        `${titleName} Online ${program} Fees ${year}: ${feeTok}${naacSegment(u.naac)} [Review] | edifyedu.in`,
        `${shortName} Online ${program} Fees ${year}: ${feeTok}${naacSegment(u.naac)} [Review] | edifyedu.in`,
        feeTok,
      )
    : clampTitle(`${titleName} Online ${program} ${year}: ${naacPhrase(u.naac, "UGC-DEB Entitled")} [Review] | edifyedu.in`)
  // Hub template audit (2026-12-02). No invented count: a hub with no
  // specialisation list prints none (was a hardcoded fallback). The DEB
  // sentence follows the body's gate (bodyDebBasis). "Fee structure verified by
  // our counsellor" claimed a verification no record backs: it goes where the
  // body prints a fee and reads "Fee on request from our counsellor." where it
  // prints none. Titles are untouched (Rishi, 2 Dec 2026: a false claim may
  // leave a description; titles stay frozen).
  const debTail = bodyDebBasis(u.id, program)?.metaSentence ?? 'UGC-DEB approved.'
  const bodyPrintsFee = hubBodyPrintsFee(uReal, program)
  const specSeg = specCount > 0 ? `, ${specCount}+ specialisations` : ''
  let description = feeTok
    ? `${titleName} Online ${program} ${year}: ${feeTok} fees${specSeg}${naacSegment(u.naac)}${nirfStr}. ${debTail} See honest review and syllabus.`
    : `${titleName} Online ${program} ${year}${specCount > 0 ? `: ${specCount}+ specialisations` : ''}${naacSegment(u.naac)}${nirfStr}.${bodyPrintsFee ? '' : ' Fee on request from our counsellor.'} ${debTail}`
  if (feeTok && description.length < 150) {
    description = `${titleName} Online ${program} ${year}: ${feeTok} fees${specCount > 0 ? `, ${specCount}+ specs` : ''}${naacSegment(u.naac)}${nirfStr}. ${debTail} Check verified syllabus, placement data and honest review free at edifyedu.in.`
  }
  description = clampDescription(description)

  const keywords = [
    `${u.name} online ${program} fees`,
    `${u.name} online ${program} syllabus`,
    `${u.name} online ${program} placements`,
    `${u.name} online ${program} reviews`,
    `${u.name} online ${program} admission ${year}`,
    `${u.abbr} online ${program}`,
    `${u.name} ${program} fees syllabus placements reviews`,
  ].join(', ')

  const t = title
  const d = description

  // MA fact fixes (2026-12-03): frozen titles, lib/seo/ma-factfix-head-pins.ts.
  return applyHeadPin(`/universities/${u.id}/${programSlug}`, {
    title: t,
    description: d,
    keywords,
    alternates: {
      canonical: `https://edifyedu.in/universities/${u.id}/${programSlug}`,
    },
    openGraph: {
      title: t,
      description: d,
      url: `https://edifyedu.in/universities/${u.id}/${programSlug}`,
      type: 'website',
      siteName: 'edifyedu.in',
      images: [{ url: 'https://edifyedu.in/og.webp', width: 1200, height: 630, alt: `${formatUniversityDisplayName(u.name)} Online ${program}` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: t,
      description: d,
      images: ['https://edifyedu.in/og.webp'],
    },
    robots: { index: shouldIndexProgrammeHub(uReal, program).shouldIndex, follow: true },
  })
}

// ── Program JSON-LD (EducationalOccupationalProgram + BreadcrumbList) ──
function ProgramSchema({
  u,
  program,
  programSlug,
  pd,
}: {
  u: NonNullable<ReturnType<typeof getUniversityById>>
  program: Program
  programSlug: string
  pd: ProgramDetail
}) {
  const baseUrl = 'https://edifyedu.in'
  const pageUrl = `${baseUrl}/universities/${u.id}/${programSlug}`
  const durationYears = parseDurationYears(pd.duration, 2)
  const kw = pageKeywords[`${u.id}-${programSlug}`]?.join(', ') || ''

  const programSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOccupationalProgram',
    name: `${formatUniversityDisplayName(u.name)} Online ${program}`,
    // MA QA F2 (3 Dec 2026): an MA in MA_NO_ONLINE_MA (bodyDebBasis) drops the approval words. Other programmes unchanged.
    description: `${program === 'MA' && bodyDebBasis(u.id, program) ? `Online ${program} from ${u.name}. ${bodyDebBasis(u.id, program)!.metaSentence}` : `UGC-DEB approved Online ${program} from ${u.name}.`}${naacAccredited(u.naac)} ${pd.specs?.length || 0}+ specialisations${getProgramSchemaFeeFragment(u, program)}.`,
    url: pageUrl,
    provider: {
      '@type': 'CollegeOrUniversity',
      name: u.name,
      sameAs: `${baseUrl}/universities/${u.id}`,
    },
    educationalProgramMode: 'Online',
    timeToComplete: `P${durationYears}Y`,
  }

  const offer = getProgramSchemaOffer(u, program)
  if (offer) programSchema.offers = offer

  if (kw) programSchema.keywords = kw

  // BreadcrumbList comes from components/SchemaBlock.tsx (rendered by
  // UniProgramBody). A second copy here gave every hub two identical
  // BreadcrumbList blocks (hub template audit 2026-12-02, P1-2).


  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(programSchema) }}
      />
    </>
  )
}

// ── Page Component (Server Component) ──
export default async function UniversityProgramPage(
  { params }: { params: any }
) {
  const resolvedParams = params instanceof Promise ? await params : params
  const { id, program: programSlug } = resolvedParams
  const r = resolveProgramme(id, programSlug)
  if (r.kind === 'not-found') notFound()
  const { university, program, pd } = r

  return (
    <>
      <ProgramSchema u={university} program={program} programSlug={programSlug} pd={pd} />
      <UniProgramBody
        u={university}
        program={program}
        programSlug={programSlug}
        pd={pd}
      />
    </>
  )
}

// ISR Configuration. Revalidate every 6 hours.
export const revalidate = false

// ── Allow dynamic params for new programs added via CMS ──
export const dynamicParams = true
