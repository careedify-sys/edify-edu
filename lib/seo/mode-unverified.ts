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

/**
 * MBA C02 (2026-11-28). Programme-level variant. The university itself stays
 * indexed and keeps "Online" in every title; only the named programme's pages
 * go noindex, leave the sitemap, lose Course JSON-LD and stop saying the
 * programme is UGC-DEB entitled. Keyed `${uniId}|${PROGRAM}` (upper case).
 *
 * shobhit-university-online|MBA: the UGC-DEB register
 * (deb.ugc.ac.in/Home/HEI_Prog_List, downloaded 2026-11-28) has no Online MBA
 * row for Shobhit Institute of Engineering & Technology in 2026-27. MCA QA R2-F2
 * (2026-12-03): the last one is 2025-26, Online(OL), Sr No 6409, listed as
 * "Shobit" (the earlier reading missed that spelling and said 2024-25). Every
 * 2026-27 Shobhit row is ODL. A missing row can mean not applied, not yet published or lapsed, so
 * this says "cannot confirm", not "closed".
 * Sheet: audits/verify/shobhit-university-online-mba-2026-11-28.md, row 7.
 *
 * Clear an entry only with a DEB register row for the current session that
 * states Online mode.
 */
export interface ProgrammeModeDoubt {
  /** One sentence: what the register shows. Printed on the page and in meta. */
  register: string
}

export const MODE_UNVERIFIED_PROGRAMMES: ReadonlyMap<string, ProgrammeModeDoubt> = new Map([
  ['shobhit-university-online|MBA', {
    register: 'The UGC DEB programme register shows no Online MBA entry for this university for 2026-27. The last Online MBA entry is for 2025-26 (Sr No 6409, listed as "Shobit").',
  }],
  // BCA fact fixes (2026-12-02, decisions R6): deb.ugc.ac.in/Home/HEI_Prog_List
  // read 2026-12-02. GLS: last Online BCA row is 2025-26 (sheet
  // audits/verify/gls-university-online-online-bca-2026-12-02.md, row 2).
  // Shobhit: no Online BCA row for 2026-27; the 2026-27 DEB application is only
  // submitted (audits/verify/shobhit-university-online-online-bca-2026-12.md, rows 12-13).
  // MCA QA R2-F2 (2026-12-03): the last Online BCA row is 2025-26, Sr No 4996, listed
  // as "Shobit"; the earlier reading missed that spelling and said no row in any year.
  ['gls-university-online|BCA', {
    register: 'The UGC DEB programme register lists no Online BCA entry for this university for 2026-27. The last Online BCA entry is for 2025-26.',
  }],
  ['shobhit-university-online|BCA', {
    register: 'The UGC DEB programme register lists no Online BCA entry for this university for 2026-27. The last Online BCA entry is for 2025-26 (Sr No 4996, listed as "Shobit").',
  }],
])

/** The programme-level doubt for this university and programme, if any. */
export function programmeModeDoubt(uniId: string, program?: string): ProgrammeModeDoubt | null {
  if (!program) return null
  return MODE_UNVERIFIED_PROGRAMMES.get(`${uniId}|${program.toUpperCase()}`) ?? null
}

/**
 * FAQ set for a programme under a programme-level doubt. Replaces the template
 * FAQs (which say the degree is UGC-DEB approved and quote an exam mode), and so
 * also the FAQPage JSON-LD built from them.
 */
export function programmeDoubtFaqs(cleanName: string, program: string, doubt: ProgrammeModeDoubt, spec?: string): { q: string; a: string }[] {
  const what = spec ? `${program} in ${spec}` : program
  return [
    { q: `Is the ${cleanName} online ${what} UGC-DEB entitled this session?`,
      a: `edifyedu.in cannot confirm that it is. ${doubt.register} Check deb.ugc.ac.in for your admission year.` },
    { q: `Does a missing register entry mean the programme has closed?`,
      a: `Not by itself. It can mean the university did not apply, the list is not yet updated, or the entitlement lapsed.` },
    { q: `What should I do if I want to study at ${cleanName}?`,
      a: `Ask the university for its current UGC-DEB entitlement for the online ${program} in writing, and check it on deb.ugc.ac.in before you pay anything.` },
  ]
}

/**
 * False when the university's delivery mode is unverified. With `program`,
 * also false when that one programme's entitlement is unconfirmed
 * (MODE_UNVERIFIED_PROGRAMMES). Title and onlinePrefix call sites never pass
 * `program`, so a programme entry changes no title.
 */
export function shouldIndexUniversity(uniId: string, program?: string): boolean {
  if (MODE_UNVERIFIED_UNIS.has(uniId)) return false
  return programmeModeDoubt(uniId, program) === null
}

// Programme-level gate (C04, 2026-11-28). MODE_UNVERIFIED_UNIS takes a whole
// university out, drops "Online" from every title and rewrites every meta. That
// is right for REVA, which offers nothing online, and wrong for a university
// whose other online programmes are real but whose MBA is not (Madurai Kamaraj,
// University of Mumbai), not open yet (Devi Ahilya) or has no current DEB row
// (O.P. Jindal). These pairs keep their titles; the hub and its spec pages go
// noindex,follow, leave the sitemap, lose Course JSON-LD and show the status
// note from the JSON. The only import is that JSON, which is client-safe.
import MODE_UNVERIFIED_PROGRAMMES_RAW from '../data/mode-unverified-programmes.json'
// MA per-subject DEB gate (2026-12-03). Import-free module, so still client-safe.
import { hasNoOnlineMa } from './ma-deb-subjects'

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

/**
 * False when the university or this programme of it has an unverified mode.
 * One gate over both programme lists, which mean different things (integ merge
 * of C02 into the mode-gate fix, 2026-12-02):
 *   - C02's MODE_UNVERIFIED_PROGRAMMES (through shouldIndexUniversity with
 *     `program`) is ENTITLEMENT doubt: the programme runs online but the DEB
 *     register has no current Online row (Shobhit MBA). Pages say "UGC DEB
 *     entitlement unconfirmed".
 *   - C04's JSON entries above are DELIVERY doubt: the online programme itself
 *     is not confirmed (DBAOU, Devi Ahilya MBA). Pages say "Delivery mode
 *     unconfirmed" and make no online-delivery claim. Where both apply, the
 *     delivery wording wins, because it is the stronger statement.
 * Fold them into one list only with a field that keeps that distinction.
 */
export function shouldIndexProgramme(uniId: string, program: string): boolean {
  // MA with no online register row at all (lib/seo/ma-deb-subjects.ts, 2026-12-03).
  if (program === 'MA' && hasNoOnlineMa(uniId)) return false
  return shouldIndexUniversity(uniId, program) && !isProgrammeModeUnverified(uniId, program)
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
export function unverifiedDescription(uniName: string, program?: string, uniId?: string): string {
  const doubt = uniId ? programmeModeDoubt(uniId, program) : null
  if (doubt) {
    // Shorter than the page copy so it fits a meta description; the full
    // register sentence is on the page.
    const name = uniName.replace(/\s+online\s*$/i, '')
    return `edifyedu.in cannot confirm that ${name} holds UGC-DEB entitlement for an online ${program} this session. The UGC DEB register shows no current Online ${program} entry. Check deb.ugc.ac.in.`
  }
  const what = program ? `an online ${program}` : 'online programmes'
  return `edifyedu.in cannot confirm that ${uniName} offers ${what}. The UGC DEB programme register does not list it, and the university advertises on-campus programmes only. Check deb.ugc.ac.in and contact the university directly.`
}
