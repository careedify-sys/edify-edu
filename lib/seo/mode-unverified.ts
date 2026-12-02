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
// This module deliberately has NO code imports (one JSON data file, below). lib/seo/should-index.ts pulls in the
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

// Programme-level gate (C04, 2026-11-28). MODE_UNVERIFIED_UNIS takes a whole
// university out, drops "Online" from every title and rewrites every meta. That
// is right for REVA, which offers nothing online, and wrong for a university
// whose other online programmes are real but whose MBA is not (Madurai Kamaraj,
// University of Mumbai), not open yet (Devi Ahilya) or has no current DEB row
// (O.P. Jindal). These pairs keep their titles; the hub and its spec pages go
// noindex,follow, leave the sitemap, lose Course JSON-LD and show the status
// note from the JSON. The only import is that JSON, which is client-safe.
import MODE_UNVERIFIED_PROGRAMMES_RAW from '../data/mode-unverified-programmes.json'

export interface ProgrammeModeEntry { status: string; checkedOn: string; sheet: string }
const PROGRAMME_ENTRIES = (MODE_UNVERIFIED_PROGRAMMES_RAW as { entries: Record<string, ProgrammeModeEntry> }).entries

/** True when this (university, programme) pair is in lib/data/mode-unverified-programmes.json. */
export function isProgrammeModeUnverified(uniId: string, program: string): boolean {
  return Object.prototype.hasOwnProperty.call(PROGRAMME_ENTRIES, `${uniId}|${program}`)
}

/** The status note for a gated pair, or null. Program is the label: 'MBA'. */
export function programmeModeStatus(uniId: string, program: string): string | null {
  return isProgrammeModeUnverified(uniId, program) ? PROGRAMME_ENTRIES[`${uniId}|${program}`].status : null
}

/** The full JSON entry for a gated pair (status, checkedOn, sheet), or null. */
export function programmeModeEntry(uniId: string, program: string): ProgrammeModeEntry | null {
  return isProgrammeModeUnverified(uniId, program) ? PROGRAMME_ENTRIES[`${uniId}|${program}`] : null
}

/** False when the university or this programme of it has an unverified mode. */
export function shouldIndexProgramme(uniId: string, program: string): boolean {
  return shouldIndexUniversity(uniId) && !isProgrammeModeUnverified(uniId, program)
}

/** False when the university's delivery mode is unverified. */
export function shouldIndexUniversity(uniId: string): boolean {
  return !MODE_UNVERIFIED_UNIS.has(uniId)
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
