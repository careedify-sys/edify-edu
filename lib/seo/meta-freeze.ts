// C01 QA F2 (2026-11-28, audits/qa/2026-11-28-mba-facts-c01-premerge.md).
//
// The C01 fact-check cut the SGT and VGU MBA spec lists to the tracks we can
// publish pages for, but each university offers more than that: SGT's July 2026
// brochure prints "TOTAL SPECIALIZATIONS ON OFFER: 08", and onlinevgu.com lists
// 12 MBA tracks. The missing ones cannot be added during the content freeze
// (to 9 Jan 2027), so a count read from `specs` would understate the official
// number. The meta descriptions keep the count origin/main printed, which was
// true against the official source, and stay byte-identical to origin/main.
//
// META_MBA_SPEC_COUNT replaces specs.length for the MBA in the MBA hub meta and
// in the MBA share of the profile meta total. Remove an entry once the full
// official list is in lib/data.ts.
export const META_MBA_SPEC_COUNT: Record<string, number> = {
  'sgt-university-online': 8,
  'vivekananda-global-university-online': 6,
}

// Profile metas that must stay byte-identical to origin/main, so the
// "Based in {city}" clause (city filled by C01) is not added to them.
export const META_CITY_FROZEN = new Set<string>([
  'sgt-university-online',
  'university-of-mysore-online',
])

// True when our MBA spec list for this university is partial, so no spec count
// may be printed anywhere a reader sees it (C01 QA round 4).
export const isPartialMbaSpecList = (id: string, program: string): boolean =>
  program === 'MBA' && META_MBA_SPEC_COUNT[id] !== undefined
