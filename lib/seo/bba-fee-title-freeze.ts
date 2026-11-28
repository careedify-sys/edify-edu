// lib/seo/bba-fee-title-freeze.ts
//
// Title and meta freeze (2026-11-28). MAHE's and Amrita's online BBA fees were
// corrected from their portals that day (audits/verify/bba-fees-mahe-amrita-2026-11-28.md).
// Before it, getExactFee returned none for both, so the live BBA hub and BBA
// specialisation titles and descriptions carry no fee. The BBA templates are
// fee-led whenever a fee exists, so the fix alone would rewrite 7 pages' titles
// and metas. A title change needs Rishi's sign-off; until it is given these ids
// keep the fee-less head while the page body shows the fee. Remove an id to let
// its head become fee-led.
export const BBA_HEAD_FROZEN_FEELESS: ReadonlySet<string> = new Set([
  'manipal-academy-higher-education-online',
  'amrita-vishwa-vidyapeetham-online',
])

// Same freeze for the MBA (C4, 2026-11-28). Shivaji's online MBA fee was
// unlocked from its 2026-27 fee PDF (audits/verify/c4-hidden-hub-fees-2026-11-28.md).
// The MBA hub, the MBA spec pages and the university profile are fee-led
// whenever getExactFee returns a fee, so the unlock would have rewritten their
// titles, and the hub's and profile's metas, which already rank (hub 380 and
// profile 182 impressions). Titles never change without Rishi's sign-off.
// Frozen: the profile title and meta, the MBA hub title and meta, every MBA
// spec title, and the metas of the indexed MBA spec pages (digital-marketing,
// hr-management, operations on 2026-11-28). Metas on noindexed spec pages may
// carry the fee. Remove an id to let its head become fee-led.
export const MBA_HEAD_FROZEN_FEELESS: ReadonlySet<string> = new Set([
  'shivaji-university-online',
])
