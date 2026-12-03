// app/universities/[id]/[program]/[spec]/page.tsx
import { headView } from '@/lib/seo/c05-head-freeze'
import { applyHeadPin } from '@/lib/seo/c04-head-pins'
import { notFound, redirect, permanentRedirect } from 'next/navigation'
import type { Metadata } from 'next'
import { UNIVERSITIES, getUniversityById, specSlug as getSpecSlug, specName as getSpecName } from '@/lib/data'
import { nirfForProgramme } from '@/lib/data-slim'
import type { Program } from '@/lib/data'
import { resolveSpec } from '@/lib/data/programs'
import { getTitleName, getShortTitleName, clampTitle, clampTitleSpecLed, clampDescription, shortenSpec } from '@/lib/seo-title'
import { getExactFee, formatExactFeeShort } from '@/lib/fees'
import UniSpecBody from '@/components/UniSpecBody'
import { naacSuffix, naacSegment, naacAccredited } from '@/lib/seo/display-guards'
import { shouldIndexUniversity, unverifiedDescription } from '@/lib/seo/mode-unverified'
import { isSpecNoindexed } from '@/lib/seo/spec-noindex'
import { bodyDebBasis } from '@/lib/seo/deb-basis'
import { isMaSubjectNotDebOnline, hasNoOnlineMa } from '@/lib/seo/ma-deb-subjects'

const PM: Record<string, Program> = {
  'mba': 'MBA', 'mca': 'MCA', 'bba': 'BBA', 'bca': 'BCA', 'ba': 'BA',
  'bcom': 'B.Com', 'mcom': 'M.Com', 'ma': 'MA', 'msc': 'MSc', 'bsc': 'BSc',
  'online-mba': 'MBA', 'online-mca': 'MCA', 'online-bba': 'BBA', 'online-bca': 'BCA',
  'online-ba': 'BA', 'online-bcom': 'B.Com', 'online-mcom': 'M.Com',
  'online-ma': 'MA', 'online-msc': 'MSc',
}

export async function generateMetadata(
  { params }: { params: Promise<{ id: string; program: string; spec: string }> }
): Promise<Metadata> {
  const { id, program: programSlug, spec: specSlug } = await params
  const uReal = getUniversityById(id)
  // Head reads the pre-c05 NAAC, city and MBA fee (lib/seo/c05-head-freeze.ts); robots read the real record.
  const u = headView(uReal)
  const program = PM[programSlug?.toLowerCase()]
  // Soft-404 fix (2026-08-29): notFound() here, not a noindex title. This route
  // sits under app/universities/[id]/loading.tsx, so by the time the page
  // component runs Next has already flushed the streaming shell with a 200 and
  // its notFound() can only swap the UI, never the status. generateMetadata
  // resolves before that first flush, so throwing here is what actually
  // produces HTTP 404. Branch order mirrors the page component exactly; the
  // !pd branch stays a plain return so the page's redirect() still wins.
  if (!u) notFound()
  if (!program) return { title: 'Not Found', robots: { index: false, follow: false } }

  const pd      = u.programDetails[program]
  if (!pd) return { title: 'Not Found', robots: { index: false, follow: false } }
  const resolved = resolveSpec(id, program, programSlug.toLowerCase(), specSlug)
  if (!resolved) notFound()
  const spec = resolved.name
  const canonicalSlug = resolved.slug

  const shortSpec = shortenSpec(spec)
  const year     = new Date().getFullYear()
  const titleName = getTitleName(u.id, u.name, u.abbr)
  const shortName = getShortTitleName(u.id, u.shortName, u.name, u.abbr)
  // Exact rupees via getExactFee, list price for a discounted fee. This was
  // compactFee of raw pd.fees, or of the MBA-led feeMin, with no getDisplayFee
  // gate, so a suppressed or placeholder fee could still reach the title.
  const feeExact = formatExactFeeShort(getExactFee(u, program as Program))
  const fees = feeExact ?? 'UGC-DEB Approved'
  const nirfLabel = nirfForProgramme(u, program)
  const nirfStr = nirfLabel ? `, ${nirfLabel}` : ''
  // CTR-tuned title (2026-05-25): short uni + short spec, fee, NAAC, year. No em dash.
  // Uses shortenSpec so long names like "Healthcare Management" stay clampable.
  const title     = clampTitleSpecLed(
    `${titleName} ${program} ${shortSpec} ${year}: ${fees}${naacSegment(u.naac)} | edifyedu.in`,
    `${shortName} ${program} ${shortSpec} ${year}: ${fees}${naacSegment(u.naac)} | edifyedu.in`,
    shortSpec,
  )
  // MA QA F2 (3 Dec 2026): on MA only, the DEB sentence follows the body gate
  // (bodyDebBasis with the subject slug), so a subject or university with no
  // online register row loses "UGC-DEB approved." Every other programme keeps
  // the fixed sentence. Descriptions may change; titles stay frozen.
  const debSentence = program === 'MA' ? (bodyDebBasis(u.id, program, canonicalSlug)?.metaSentence ?? 'UGC-DEB approved.') : 'UGC-DEB approved.'
  // MA content QA F2 (3 Dec 2026): a gated MA subject (no online register row, or a
  // university with no online MA) is not a programme the fee belongs to; several MA
  // fees are for one subject only (Jammu, MAHER: English). The description drops the
  // figure there. The title is frozen and pinned separately.
  const descFee = program === 'MA' && (isMaSubjectNotDebOnline(u.id, canonicalSlug) || hasNoOnlineMa(u.id)) ? null : feeExact
  const baseDescription = clampDescription(`Online ${program} in ${spec} from ${titleName}: ${descFee ? `${descFee} fees` : 'fees on request'}, eligibility, syllabus and admission ${year}.${naacSuffix(u.naac)}${nirfStr}. ${debSentence} Compare before you enrol.`)

  // Mode-unverified universities: see lib/seo/mode-unverified.ts.
  const description = shouldIndexUniversity(u.id)
    ? baseDescription
    : unverifiedDescription(u.name, program)

  // MA fact fixes (2026-12-03): frozen titles, lib/seo/ma-factfix-head-pins.ts.
  return applyHeadPin(`/universities/${u.id}/${programSlug}/${canonicalSlug}`, {
    title,
    description,
    keywords: [
      `${u.name} online ${program} ${spec}`,
      `${u.name} ${program} ${spec} fees`,
      `${u.name} ${program} ${spec} syllabus`,
      `online ${program} ${spec} india ${year}`,
    ].join(', '),
    alternates: { canonical: `https://edifyedu.in/universities/${u.id}/${programSlug}/${canonicalSlug}` },
    openGraph: {
      title, description, type: 'website',
      images: [{ url: 'https://edifyedu.in/og.webp', width: 1200, height: 630 }],
    },
    robots: {
      index: shouldIndexUniversity(u.id) && !isSpecNoindexed(u.id, programSlug, canonicalSlug),
      follow: true,
    },
  })
}

export default async function UniversitySpecPage(
  { params }: { params: Promise<{ id: string; program: string; spec: string }> }
) {
  const { id, program: programSlug, spec: specSlug } = await params
  const u = getUniversityById(id)
  const program = PM[programSlug?.toLowerCase()]

  if (!u) notFound()
  if (!program) permanentRedirect(`/universities/${u.id}`)
  if (!u.programDetails[program]) redirect(`/universities/${u.id}`)

  const pd      = u.programDetails[program]!
  const resolved = resolveSpec(id, program, programSlug.toLowerCase(), specSlug)
  if (!resolved) notFound()
  if (resolved.slug !== specSlug) redirect(`/universities/${u.id}/${programSlug}/${resolved.slug}`)

  return (
    <UniSpecBody
      u={u}
      program={program}
      programSlug={programSlug}
      spec={resolved.name}
      specSlug={resolved.slug}
      pd={pd}
    />
  )
}

export const revalidate = false
export const dynamicParams = true
