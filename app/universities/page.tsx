import UniversitiesListClient from '@/components/UniversitiesListClient'
import { buildCardFees } from '@/lib/card-fees'
import { UNIVERSITIES } from '@/lib/data'
import { isOnDebRegister } from '@/lib/seo/deb-basis'

const itemListSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'UGC DEB Approved Online Universities in India 2026',
  // A8 (2026-11-18): a list named "UGC DEB Approved" must not include a
  // university recorded as not on the DEB register (lib/seo/deb-basis.ts).
  numberOfItems: UNIVERSITIES.filter(u => isOnDebRegister(u.id)).length,
  itemListElement: UNIVERSITIES
    .filter(u => u.nirf < 200 && isOnDebRegister(u.id))
    .sort((a, b) => a.nirf - b.nirf)
    .slice(0, 30)
    .map((u, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: `https://edifyedu.in/universities/${u.id}`,
      name: u.name,
    })),
}

const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  url: 'https://edifyedu.in/universities',
  name: '125+ UGC Approved Online Universities India 2026',
  description: 'Compare UGC DEB approved online universities in India. NIRF rankings, NAAC grades, fees from 40K.',
  speakable: {
    '@type': 'SpeakableSpecification',
    cssSelector: ['h1', 'h2'],
  },
}

// Server wrapper so the listing cards get the gated fee string the profile
// prints (lib/card-fees.ts) instead of the raw UNIS_SLIM feeMin/feeMax range.
export default function UniversitiesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <UniversitiesListClient cardFees={buildCardFees()} />
    </>
  )
}
