// lib/seo/mba-fee-title-freeze.ts
//
// Title and meta freeze (2026-11-28, MBA C02). Two online MBA fees changed
// that day from the fact-checker sheets in audits/verify/*-mba-2026-11-28.md:
// MGU and ADBU gained a published total. (Karunya's unsourced ₹1,40,000 is held
// as on main pending Rishi, Q-C02-8, so it needs no freeze.) The MBA hub and MBA specialisation heads are fee-led whenever
// getExactFee returns a fee, so the data fix alone would rewrite their titles
// and descriptions. A title change needs Rishi's sign-off (Q-C02-2 in
// audits/QUESTIONS-FOR-RISHI.md). Until it is given, each id keeps the fee
// token its head carried before the fix, while the page body shows the
// corrected fee. null means the head stays fee-less.
//
// Remove an id to let its head follow getExactFee again.
export const MBA_HEAD_FROZEN_FEE_TOKEN: ReadonlyMap<string, string | null> = new Map([
  ['mahatma-gandhi-university-online', null],
  ['assam-don-bosco-university-online', null],
])

/** The head fee token: the frozen one where an id is listed, else `live`. */
export function mbaHeadFeeToken(uniId: string, live: string | null): string | null {
  return MBA_HEAD_FROZEN_FEE_TOKEN.has(uniId) ? MBA_HEAD_FROZEN_FEE_TOKEN.get(uniId)! : live
}
