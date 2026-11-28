// lib/seo/mode-unverified.ts
//
// Universities whose UGC-DEB entitlement is sourced only from the August 2026
// recognition PDFs. Those PDFs list programmes but carry NO mode column, so
// they cannot tell Online mode from ODL. The DEB portal register at
// deb.ugc.ac.in/Home/HEI_Prog_List is the only source that states the mode.
//
// When the portal does not list the university and the university's own site
// advertises no online delivery, the record is unsafe to index and unsafe to
// describe as online. Every page under that slug goes noindex, follow, drops
// out of the sitemap, loses its Course JSON-LD, and renders a status note
// instead of programme marketing copy.
//
// This module deliberately has NO imports. lib/seo/should-index.ts pulls in the
// fee resolver and the page-content loader, which are server-only; client
// components such as UniHero need the gate too, so the set lives here on its
// own and should-index re-exports it.
//
// reva-university-online (2026-08-31): REVA contacted edifyedu.in to say it runs
// no MBA in online mode. The DEB portal does not list REVA, and reva.edu.in
// advertises on-campus programmes only. The record was added from main-list
// PDF row #48 in commit a4ed233 three days earlier.
//
// REVA was then DELETED from lib/data.ts outright, so this entry no longer
// gates any live page. It is kept deliberately as a tripwire: if the record is
// ever re-added from the same PDF, its pages come back noindex and claim-free
// rather than silently republishing an online MBA that does not exist.
//
// To clear a university from this list, you need a written entitlement that
// states Online mode, or a DEB portal row showing it. A programme name in a
// PDF is not enough. That is what put REVA here.

export const MODE_UNVERIFIED_UNIS: ReadonlySet<string> = new Set([
  'reva-university-online',
])

/** False when the university's delivery mode is unverified. */
export function shouldIndexUniversity(uniId: string): boolean {
  return !MODE_UNVERIFIED_UNIS.has(uniId)
}

// One programme, not the whole university, keyed "uniId|progSlug" (progSlug as in
// the URL: mba, bcom, ...). Use this when the university's other programmes are
// genuinely online and only one is not, so noindexing the whole slug would hide
// real online programmes.
//
// The narrow form applies only the noindex half of the university gate: the hub
// and every spec page under it go noindex, follow and leave the sitemap. Titles,
// headings and metas are not rewritten, so nothing else on the record moves.
//
// dr-babasaheb-ambedkar-open-university-online|mba (2026-11-28, C01): the DEB
// register entitles the MBA in Open and Distance Learning mode only for 2026-27,
// the university's own online PG list (baouonline.edu.in) has no MBA, and the
// MBA page is headed "Post Graduate (Open & Distance Learning)" with regional
// exam centres. Its MCA, M.Com and other online programmes are unaffected.
// Sheet: audits/verify/dr-babasaheb-ambedkar-open-university-online-mba-2026-11-28.md
//
// To clear an entry, the same rule as above: a DEB register row showing Online
// mode for that programme.
export const MODE_UNVERIFIED_PROGRAMMES: ReadonlySet<string> = new Set([
  'dr-babasaheb-ambedkar-open-university-online|mba',
])

/** False when the university, or this one programme of it, has an unverified delivery mode. */
export function shouldIndexUniversityProgramme(uniId: string, program: string): boolean {
  const progSlug = program.toLowerCase().replace(/\./g, '')
  return shouldIndexUniversity(uniId) && !MODE_UNVERIFIED_PROGRAMMES.has(`${uniId}|${progSlug}`)
}

/**
 * "Online " for a normal university, "" for a mode-unverified one. Use inside
 * the title and schema template literals that hardcode "Online {program}":
 * `${titleName} ${onlinePrefix(u.id)}MBA ${year}`.
 */
export function onlinePrefix(uniId: string): string {
  return shouldIndexUniversity(uniId) ? 'Online ' : ''
}

/**
 * Meta description for a mode-unverified university. Every route in
 * app/universities builds a description that opens "Online {program} from
 * {university}" and closes "UGC-DEB approved", so each one needs the same
 * replacement rather than a per-template edit.
 */
export function unverifiedDescription(uniName: string, program?: string): string {
  const what = program ? `an online ${program}` : 'online programmes'
  return `edifyedu.in cannot confirm that ${uniName} offers ${what}. The UGC DEB programme register does not list it, and the university advertises on-campus programmes only. Check deb.ugc.ac.in and contact the university directly.`
}
