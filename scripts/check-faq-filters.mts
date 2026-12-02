// scripts/check-faq-filters.mts
//
// Self-test for lib/answers/faq-filters.ts isCounsellorOnlyAnswer.
//
// The hub FAQ drops an item when every sentence of its answer is a counsellor
// deferral. The first version split sentences at every ". ", so a university
// name with initials ("B.S. Abdur Rahman", "Dr. MGR", "D.Y. Patil", "O.P.
// Jindal") cut the deferral in two, the second half matched no pattern, and 8
// counsellor-only answers stayed visible and in FAQPage (hub template QA A2,
// 2026-12-02). The 8 cases below are those hubs' real template answers, built
// from the same name helper the hub uses. Each must be dropped; the controls
// carry a fact and must stay.
//
// Run: npx tsx scripts/check-faq-filters.mts
import { UNIVERSITIES } from '../lib/data.ts'
import { getShortUniversityName } from '../lib/format.ts'
import { isCounsellorOnlyAnswer } from '../lib/answers/faq-filters.ts'

const placement = (id: string) => {
  const u = UNIVERSITIES.find(x => x.id === id)
  if (!u) throw new Error(`check-faq-filters: no university ${id}`)
  // Same wording as the template FAQ in components/UniProgramBody.tsx.
  return `Our counsellor can confirm the current placement support offered by ${getShortUniversityName(u.name)} for this programme.`
}

// [hub, answer] for the 8 hubs QA A2 named.
const MUST_DROP: [string, string][] = [
  ['bs-abdur-rahman-university-online/mba', placement('bs-abdur-rahman-university-online')],
  ['dr-babasaheb-ambedkar-open-university-online/bca', placement('dr-babasaheb-ambedkar-open-university-online')],
  ['dr-babasaheb-ambedkar-open-university-online/mba', placement('dr-babasaheb-ambedkar-open-university-online')],
  ['dr-babasaheb-ambedkar-open-university-online/mca', placement('dr-babasaheb-ambedkar-open-university-online')],
  ['dr-mgr-educational-research-institute-online/mba', placement('dr-mgr-educational-research-institute-online')],
  ['dy-patil-university-online/bba', placement('dy-patil-university-online')],
  ['dy-patil-university-online/bca', placement('dy-patil-university-online')],
  ['op-jindal-global-university-online/mba', placement('op-jindal-global-university-online')],
]

const MUST_KEEP: [string, string][] = [
  // A fact after a deferral that names initials: the item stays.
  ['control: fact after initials', `${placement('dy-patil-university-online')} The programme runs for 2 years.`],
  // A fact first, then the deferral.
  ['control: fact before deferral', `Yes. The degree is UGC-DEB approved. ${placement('op-jindal-global-university-online')}`],
  ['control: plain fact', '2 years.'],
  // A deferral that ends on an abbreviation, then a fact. The abbreviation-safe
  // splitter does not split after Ltd., a single capital or etc., so the fact
  // was glued onto the deferral and the whole item was dropped (QA B1, 2026-12-02).
  ['control: fact after Pvt. Ltd.', 'Our counsellor can confirm placement support with partner XYZ Pvt. Ltd. The programme runs for 2 years.'],
  ['control: fact after a single capital', 'Our counsellor can confirm eligibility for Category A. The degree is UGC-DEB approved.'],
  ['control: fee after etc.', 'Check with our counsellor for EMI, scholarships etc. The total fee is Rs 90,000.'],
]

let fail = 0
for (const [hub, a] of MUST_DROP) {
  if (!/\b[A-Z]\.|\bDr\./.test(a)) { console.error(`  FAIL ${hub}: the fixture has no abbreviation, so it tests nothing: ${a}`); fail++ }
  if (!isCounsellorOnlyAnswer(a)) { console.error(`  FAIL ${hub}: counsellor-only answer kept: ${a}`); fail++ }
}
for (const [name, a] of MUST_KEEP) {
  if (isCounsellorOnlyAnswer(a)) { console.error(`  FAIL ${name}: answer with a fact dropped: ${a}`); fail++ }
}
if (fail) { console.error(`check-faq-filters: ${fail} failure(s)`); process.exit(1) }
console.log(`check-faq-filters: ${MUST_DROP.length} counsellor-only answers dropped, ${MUST_KEEP.length} controls kept`)
