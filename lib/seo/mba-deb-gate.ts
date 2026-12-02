// lib/seo/mba-deb-gate.ts
//
// MBA sweep (2026-11-28). Universities whose online MBA has no UGC-DEB
// online entitlement for 2026-27 on the register at
// deb.ugc.ac.in/Home/HEI_Prog_List, read by the fact-checker that day. The
// mode-unverified gate (lib/seo/mode-unverified.ts, the REVA precedent) also
// drops "Online" from titles and rewrites every meta description. Titles are
// frozen, so this gate takes only the part that does not touch a title:
//
//   - the MBA hub and every MBA specialisation page emit noindex, follow
//   - app/sitemap.ts drops those URLs
//   - UniHero prints the warning below on the MBA hub and specialisation
//     pages, and the university page prints it above its programme list
//
// No URL is deleted or redirected. Remove an id only when a verify sheet with
// a source URL and date shows a 2026-27 Online(OL) MBA row on the register.
//
// No imports: UniHero and UniversityPageClient are client components.

export interface MbaDebGap {
  /** One or two plain sentences, shown in a warning box. */
  warning: string
  /**
   * One neutral sentence for schema prose and hero sub-lines, in place of
   * "UGC DEB approved." (C03 QA F2). States what the register shows, never
   * an approval.
   */
  schemaSentence: string
  checkedOn: string
  sheet: string
}

export const MBA_NOT_DEB_ENTITLED: Readonly<Record<string, MbaDebGap>> = {
  'university-of-madras-online': {
    warning:
      'The University of Madras offers its MBA in distance (ODL) mode through its Institute of Distance Education, not as an online degree. The UGC-DEB register lists only ODL MBA rows for it, and exams are held at centres in Tamil Nadu.',
    schemaSentence: 'The UGC-DEB register lists this MBA in distance (ODL) mode, not online.',
    checkedOn: '2026-11-28',
    sheet: 'audits/verify/university-of-madras-online-mba-2026-11-28.md',
  },
  // GTU removed 2026-12-02: the register spells it "Gujarat Technlogical University";
  // row 12324 is a 2026-27 July Online(OL) MBA (International Business), so the
  // 28 Nov "no row" finding was a name-spelling miss
  // (audits/verify/question-resolutions-2026-12-02.md, Q-C03-5).
  'alvas-college-online': {
    warning:
      "Alva's College does not appear on the UGC-DEB register in any year from 2020-21 to 2026-27. Confirm which university awards this MBA, and its entitlement, before you apply.",
    schemaSentence: "Alva's College does not appear on the UGC-DEB register.",
    checkedOn: '2026-11-28',
    sheet: 'audits/verify/alvas-college-online-mba-2026-11-28.md',
  },
  'shiv-nadar-university-online': {
    warning:
      "The UGC-DEB register lists Shiv Nadar's online MBA up to 2025-26 but has no entry for 2026-27, and the university's own programme page is no longer available. Confirm the current entitlement before you apply.",
    schemaSentence: 'The UGC-DEB register has no Shiv Nadar online MBA entry for 2026-27.',
    checkedOn: '2026-11-28',
    sheet: 'audits/verify/shiv-nadar-university-online-mba-2026-11-28.md',
  },
}

/**
 * The same register gap, copy only: body, schema prose and meta descriptions drop
 * the approval claim and print the gap, but robots and the sitemap are untouched
 * (isMbaDebGated reads MBA_NOT_DEB_ENTITLED alone). For a major whose pages were
 * kept indexed (C04-Q1). Hub facts QA, 2026-12-03, under Rishi's 2 Dec rule that
 * unsourced claims leave descriptions and body: the register
 * (deb.ugc.ac.in/Home/HEI_Prog_List, read 2026-12-02) lists O.P. Jindal Global's
 * MBA only in 2021-22 (row 1963, MASTER OF BUSINESS ADMINISTRATION-GENERAL, Online
 * (Entitled)); its last row of any kind is 2022-23 (rows 53, 1384). Titles unchanged.
 */
export const MBA_DEB_GAP_COPY_ONLY: Readonly<Record<string, MbaDebGap>> = {
  'op-jindal-global-university-online': {
    warning:
      'The UGC-DEB register lists an O.P. Jindal Global online MBA only for 2021-22 and has no entry for it from 2022-23 to 2026-27. Confirm the current entitlement before you apply.',
    // No "O.P." here: clampDescription cuts at the last full stop, and "O.P." left "has no O.P.".
    schemaSentence: 'The UGC-DEB register has no Jindal Global online MBA entry after 2021-22.',
    checkedOn: '2026-12-02',
    sheet: 'audits/verify/op-jindal-global-university-online-mba-2026-11-28.md',
  },
}

/** The gap for this university's MBA, or null. Other programmes are never gated here. */
export function mbaDebGap(uniId: string | undefined, program: string = 'MBA'): MbaDebGap | null {
  if (!uniId || program.toUpperCase() !== 'MBA') return null
  if (Object.prototype.hasOwnProperty.call(MBA_NOT_DEB_ENTITLED, uniId)) return MBA_NOT_DEB_ENTITLED[uniId]
  return Object.prototype.hasOwnProperty.call(MBA_DEB_GAP_COPY_ONLY, uniId) ? MBA_DEB_GAP_COPY_ONLY[uniId] : null
}

/** Noindex gate: MBA_NOT_DEB_ENTITLED only (copy-only gaps stay indexable). */
export const isMbaDebGated = (uniId: string | undefined, program: string = 'MBA') =>
  !!uniId && program.toUpperCase() === 'MBA' && Object.prototype.hasOwnProperty.call(MBA_NOT_DEB_ENTITLED, uniId)

/**
 * The gap in the shape of lib/seo/deb-basis.ts DebBasis, so body templates
 * that already print a recorded non-DEB basis (the BITS precedent) print the
 * gap instead of "UGC DEB approved". Body copy and body JSON-LD only: titles
 * and meta descriptions are frozen and keep calling debBasis/debApprovedSentence.
 */
export function mbaDebBasis(uniId: string | undefined, program: string = 'MBA') {
  const g = mbaDebGap(uniId, program)
  if (!g) return null
  return {
    badge: 'UGC-DEB',
    badgeSub: 'online MBA not listed for 2026-27',
    short: 'not listed on the UGC-DEB register as an online MBA for 2026-27',
    sentence: g.warning,
    metaSentence: g.schemaSentence,
    checkedOn: g.checkedOn,
    /** Q-IF2 (2026-12-02): ApprovalBadges draws this basis as a warning; IoE bases (debBasis) keep the tick. */
    debGap: true as const,
  }
}
