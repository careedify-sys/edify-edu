// app/universities/[id]/mca/[spec]/page.tsx
import { headView } from '@/lib/seo/c05-head-freeze'
import { notFound, redirect } from 'next/navigation'
import type { Metadata } from 'next'
import { getUniversityById } from '@/lib/data'
import { nirfForProgramme } from '@/lib/data-slim'
import { getMasterSyllabus } from '@/lib/content'
import { getProgramSpecParams, resolveSpec } from '@/lib/data/programs'
import UniSpecBody from '@/components/UniSpecBody'
import { getTitleName, getShortTitleName, shortenSpec, clampTitle, clampTitleSpecLed, clampDescription } from '@/lib/seo-title'
import { getExactFee, formatExactFeeShort } from '@/lib/fees'
import { pageKeywords } from '@/lib/page-keywords'
import { naacSuffix, naacSegment, naacAccredited } from '@/lib/seo/display-guards'
import { shouldIndexUniversity, unverifiedDescription } from '@/lib/seo/mode-unverified'
import { isSpecNoindexed } from '@/lib/seo/spec-noindex'
import { formatUniversityDisplayName } from '@/lib/format'

// ── Static Params — sourced from Excel manifest ───────────────────────────────
export async function generateStaticParams() {
  return getProgramSpecParams('mca')
}

// ── Per-page Metadata ─────────────────────────────────────────────────────────
export async function generateMetadata(
  { params }: { params: Promise<{ id: string; spec: string }> }
): Promise<Metadata> {
  const { id, spec: specSlug } = await params
  const uReal = getUniversityById(id)
  // Head reads the pre-c05 NAAC, city and MBA fee (lib/seo/c05-head-freeze.ts); robots read the real record.
  const u = headView(uReal)
  // Soft-404 fix (2026-08-29): notFound() here, not a noindex title. This route
  // sits under app/universities/[id]/loading.tsx, so by the time the page
  // component runs Next has already flushed the streaming shell with a 200 and
  // its notFound() can only swap the UI, never the status. generateMetadata
  // resolves before that first flush, so throwing here is what actually
  // produces HTTP 404. Branch order mirrors the page component exactly; the
  // !pd branch stays a plain return so the page's redirect() still wins.
  if (!u) notFound()
  if (!u.programDetails['MCA']) return { title: 'Not Found', robots: { index: false, follow: false } }

  const resolved = resolveSpec(id, 'MCA', 'mca', specSlug)
  if (!resolved) notFound()
  const spec = resolved.name
  const canonicalSlug = resolved.slug

  const year = new Date().getFullYear()
  const syllabus = getMasterSyllabus(u.id, 'MCA') as any
  const titleName = getTitleName(u.id, u.name, u.abbr)
  const shortName = getShortTitleName(u.id, u.shortName, u.name, u.abbr)
  const shortSpec = shortenSpec(spec)
  const pd = u.programDetails['MCA']
  // Exact rupees via getExactFee, list price for a discounted fee. This was
  // compactFee of raw pd.fees, or of the MBA-led feeMin, with no getDisplayFee
  // gate, so a suppressed or placeholder fee could still reach the title.
  const feeExact = formatExactFeeShort(getExactFee(u, 'MCA'))
  const fee = feeExact ?? 'UGC-DEB Approved'
  const nirfLabel = nirfForProgramme(u, 'MCA')
  const nirfStr = nirfLabel ? `, ${nirfLabel}` : ''
  // CTR-tuned title (2026-05-25): short uni + short spec, fee, NAAC, year. No em dash.
  const title = clampTitleSpecLed(
      `${titleName} MCA ${shortSpec} ${year}: ${fee}${naacSegment(u.naac)} | edifyedu.in`,
      `${shortName} MCA ${shortSpec} ${year}: ${fee}${naacSegment(u.naac)} | edifyedu.in`,
      shortSpec,
    )
  const baseDescription = clampDescription(syllabus?.metaDesc
    ? `${formatUniversityDisplayName(u.name)} Online MCA in ${spec} ${year}. ${syllabus.metaDesc}`
    : `${formatUniversityDisplayName(u.name)} Online MCA in ${spec} ${year}: ${feeExact ? `${feeExact} fees` : 'fees on request'}${naacSegment(u.naac)}${nirfStr}. UGC-DEB approved. Check syllabus, eligibility & career scope free.`)

  // Mode-unverified universities: see lib/seo/mode-unverified.ts.
  const description = shouldIndexUniversity(u.id)
    ? baseDescription
    : unverifiedDescription(u.name, 'MCA')

  return {
    title,
    description,
    keywords: syllabus?.metaKeywords || undefined,
    alternates: { canonical: `https://edifyedu.in/universities/${u.id}/mca/${canonicalSlug}` },
    openGraph: { title, description, type: 'website', images: [{ url: 'https://edifyedu.in/og.png', width: 1200, height: 630 }] },
    twitter: { card: 'summary', title, description, images: ['https://edifyedu.in/og.png'] },
    robots: { index: shouldIndexUniversity(u.id) && !isSpecNoindexed(u.id, 'mca', canonicalSlug), follow: true },
  }
}

// ── Page Component ────────────────────────────────────────────────────────────
export default async function MCASpecPage(
  { params }: { params: Promise<{ id: string; spec: string }> }
) {
  const { id, spec: specSlug } = await params
  const u = getUniversityById(id)
  if (!u) notFound()

  const pd = u.programDetails['MCA']
  if (!pd) redirect(`/universities/${u.id}`)
  const resolved = resolveSpec(id, 'MCA', 'mca', specSlug)
  if (!resolved) notFound()
  if (resolved.slug !== specSlug) redirect(`/universities/${u.id}/mca/${resolved.slug}`)

  const kw = pageKeywords[`${u.id}-mca`]?.join(', ') || undefined

  return (
    <UniSpecBody
      u={u}
      program="MCA"
      programSlug="mca"
      spec={resolved.name}
      specSlug={resolved.slug}
      pd={pd}
      keywords={kw}
    />
  )
}

export const revalidate = false
export const dynamicParams = true
