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
  // MBA C02 QA R1 (2026-12-02): dbuonline.in lists 7 online MBA specialisations
  // (audits/verify/desh-bhagat-university-online-mba-2026-11-28.md); our data
  // holds 1 after General Management went. 2 is the count origin/main printed in
  // the hub meta (profile total 2 + 4 = 6), so both metas stay byte-identical.
  // This also drops the count and the "narrow choice" con from the hub
  // QuickAnswers (q2, q5). lib/seo/spec-count-floor.ts still holds the Program
  // and Course JSON-LD "2+" and the C02 body wording for DBU.
  'desh-bhagat-university-online': 2,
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
