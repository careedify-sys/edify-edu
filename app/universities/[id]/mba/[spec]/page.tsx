// app/universities/[id]/mba/[spec]/page.tsx
// University MBA Specialization Page - e.g., /universities/amity-university-online/mba/marketing
import { headView, descView } from '@/lib/seo/c05-head-freeze'
import { mbaSpecMetaDebSentence } from '@/lib/seo/meta-deb-sentence'
import { notFound, redirect } from 'next/navigation'
import { applyHeadPin } from '@/lib/seo/c04-head-pins'
import type { Metadata } from 'next'
import { getUniversityById } from '@/lib/data'
import { nirfForProgramme } from '@/lib/data-slim'
import { getProgramSpecParams, resolveSpec } from '@/lib/data/programs'
import UniSpecBody from '@/components/UniSpecBody'
import { getTitleName, getShortTitleName, shortenSpec, clampTitle, clampTitleSpecLed, clampDescription } from '@/lib/seo-title'
import { getExactFee, formatExactFeeShort } from '@/lib/fees'
import { pageKeywords } from '@/lib/page-keywords'
import { naacSegment, naacAccredited } from '@/lib/seo/display-guards'
import { shouldIndexUniversity, shouldIndexProgramme, unverifiedDescription } from '@/lib/seo/mode-unverified'
import { mbaHeadFeeToken } from '@/lib/seo/mba-fee-title-freeze'
import { isSpecNoindexed } from '@/lib/seo/spec-noindex'
import { MBA_HEAD_FROZEN_FEELESS } from '@/lib/seo/bba-fee-title-freeze'
import { isMbaDebGated } from '@/lib/seo/mba-deb-gate'

// ── Static Params — sourced from Excel manifest ───────────────────────────────
export async function generateStaticParams() {
  return getProgramSpecParams('mba')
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
  if (!u.programDetails['MBA']) return { title: 'Not Found', robots: { index: false, follow: false } }

  const resolved = resolveSpec(id, 'MBA', 'mba', specSlug)
  if (!resolved) notFound()
  const spec = resolved.name
  const canonicalSlug = resolved.slug

  const year = new Date().getFullYear()
  const titleName = getTitleName(u.id, u.name, u.abbr)
  const shortName = getShortTitleName(u.id, u.shortName, u.name, u.abbr)
  const shortSpec = shortenSpec(spec)
  const pd = u.programDetails['MBA']
  // Exact rupees via getExactFee, list price for a discounted fee. This was
  // compactFee of raw pd.fees, or of the MBA-led feeMin, with no getDisplayFee
  // gate, so a suppressed or placeholder fee could still reach the title.
  // MBA C02 head freeze for three corrected fees: see lib/seo/mba-fee-title-freeze.ts.
  const feeExact = mbaHeadFeeToken(u.id, formatExactFeeShort(getExactFee(u, 'MBA')))
  // Head freeze: see lib/seo/bba-fee-title-freeze.ts. The title is always
  // frozen; the meta only on an indexed spec page (a noindexed page's meta may
  // carry the fee).
  const specIndexed = shouldIndexProgramme(u.id, 'MBA') && !isSpecNoindexed(u.id, 'mba', canonicalSlug)
  const frozen = MBA_HEAD_FROZEN_FEELESS.has(u.id)
  const fee = (frozen ? null : feeExact) ?? 'UGC-DEB Approved'
  const metaFee = frozen && specIndexed ? null : feeExact
  const nirfLabel = nirfForProgramme(u, 'MBA')
  const nirfStr = nirfLabel ? `, ${nirfLabel}` : ''
  // CTR-tuned title (2026-05-25): short uni + short spec, fee, NAAC, year. No em dash.
  const title = clampTitleSpecLed(
      `${titleName} MBA ${shortSpec} ${year}: ${fee}${naacSegment(u.naac)} | edifyedu.in`,
      `${shortName} MBA ${shortSpec} ${year}: ${fee}${naacSegment(u.naac)} | edifyedu.in`,
      shortSpec,
    )
  // 2026-12-02: with no NAAC grade and no NIRF rank the old template printed "2026.." (Bennett,
  // Silver Oak, OP Jindal); the grade and rank now join into one optional sentence.
  const descNaac = descView(uReal)?.naac
  const descGrades = [descNaac ? `NAAC ${descNaac}` : '', nirfLabel ?? ''].filter(Boolean).join(', ')
  const baseDescription = clampDescription(`Online MBA in ${spec} from ${titleName}: ${metaFee ? `${metaFee} fees` : 'fees on request'}, eligibility, syllabus and admission ${year}.${descGrades ? ` ${descGrades}.` : ''} ${mbaSpecMetaDebSentence(u.id)} Compare before you enrol.`)

  // Mode-unverified universities: see lib/seo/mode-unverified.ts.
  // MBA C02: passing 'MBA' also applies the programme-level doubt (Shobhit).
  const description = shouldIndexUniversity(u.id, 'MBA')
    ? baseDescription
    : unverifiedDescription(u.name, 'MBA', u.id)

  // C04 head pins: see lib/seo/c04-head-pins.ts.
  return applyHeadPin(`/universities/${u.id}/mba/${canonicalSlug}`, {
    title,
    description,
    alternates: {
      canonical: `https://edifyedu.in/universities/${u.id}/mba/${canonicalSlug}`,
    },
    openGraph: {
      title,
      description,
      url: `https://edifyedu.in/universities/${u.id}/mba/${canonicalSlug}`,
      type: 'website',
      images: [{ url: '/og.webp', width: 1200, height: 630 }],
    },
    twitter: { card: 'summary_large_image', title, description },
    robots: { index: specIndexed && !isMbaDebGated(u.id), follow: true },
  })
}

// ── Page Component ────────────────────────────────────────────────────────────
export default async function SpecializationPage(
  { params }: { params: Promise<{ id: string; spec: string }> }
) {
  const { id, spec: specSlug } = await params
  const u = getUniversityById(id)
  if (!u) notFound()

  const pd = u.programDetails['MBA']
  if (!pd) redirect(`/universities/${u.id}`)
  const resolved = resolveSpec(id, 'MBA', 'mba', specSlug)
  if (!resolved) notFound()
  if (resolved.slug !== specSlug) redirect(`/universities/${u.id}/mba/${resolved.slug}`)

  const kw = pageKeywords[`${u.id}-mba`]?.join(', ') || undefined

  return (
    <UniSpecBody
      u={u}
      program="MBA"
      programSlug="mba"
      spec={resolved.name}
      specSlug={resolved.slug}
      pd={pd}
      keywords={kw}
    />
  )
}

export const revalidate = false
export const dynamicParams = true
