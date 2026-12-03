// lib/seo/deb-basis.ts
//
// Universities that are NOT on the UGC-DEB programme register but run their
// online or work-integrated programmes under a different UGC basis.
//
// Every template on /universities/* asserts "UGC DEB approved" for every
// record. That is true for the register-listed universities and false for
// these. Templates ask isOnDebRegister(u.id) before printing a DEB claim, and
// print the basis below instead.
//
// bits-pilani-work-integrated-online (2026-11-18, backlog A8): the full DEB
// register at deb.ugc.ac.in/Home/HEI_Prog_List (14,037 rows) has zero BITS
// Pilani rows in any year 2020-21 to 2026-27, in any mode. WILP's own UGC page
// cites Institution of Eminence status and the UGC's 548th meeting
// (09.09.2020) approving continued WILP offering. Source sheet:
// audits/verify/bits-pilani-work-integrated-online-2026-11-18.md
//
// To add a university here you need the register check AND the stated basis
// from a verify sheet. Absence from the register alone is not a basis.
//
// No heavy imports: client components (UniHero, ApprovalBadges) read this too.
// ./ma-deb-subjects and ./ma-deb-lines are import-free.
// ./mba-deb-gate is import-free as well, and ./mode-unverified imports one JSON file.

import { mbaDebBasis } from './mba-deb-gate'
import { programmeModeEntry } from './mode-unverified'
import { hasNoOnlineMa, isMaSubjectNotDebOnline } from './ma-deb-subjects'
import { MA_NO_ONLINE_MA_LINE, MA_SUBJECT_NOT_DEB_ONLINE_LINE } from './ma-deb-lines'

export interface DebBasis {
  /** Badge title, replaces "UGC DEB". */
  badge: string
  /** Badge subtitle, replaces "Govt Approved". */
  badgeSub: string
  /** Short phrase that replaces "UGC DEB approved" mid-sentence. */
  short: string
  /** Full statement of the basis, for About / FAQ / approval blocks. */
  sentence: string
  /** One closing sentence for meta descriptions and schema prose. */
  metaSentence: string
  checkedOn: string
  /**
   * True when the programme's online delivery itself is not confirmed
   * (lib/data/mode-unverified-programmes.json). Body copy then drops every
   * "online classes" claim as well as the approval claim.
   */
  deliveryUnconfirmed?: boolean
}

export const NOT_ON_DEB_REGISTER: Readonly<Record<string, DebBasis>> = {
  'bits-pilani-work-integrated-online': {
    badge: 'UGC approval',
    badgeSub: 'Institution of Eminence',
    short: 'run under UGC approval as an Institution of Eminence',
    sentence:
      'BITS Pilani does not appear on the UGC-DEB programme register. It runs its Work Integrated Learning Programmes under UGC approval: the UGC, at its 548th meeting on 9 September 2020, approved the continued offering of WILP, and BITS Pilani holds Institution of Eminence status.',
    metaSentence: 'Runs under UGC approval as an Institution of Eminence.',
    checkedOn: '2026-11-18',
  },
}

/** False for a university whose online programmes rest on a non-DEB UGC basis. */
export function isOnDebRegister(uniId?: string): boolean {
  return !uniId || !Object.prototype.hasOwnProperty.call(NOT_ON_DEB_REGISTER, uniId)
}

/** The recorded non-DEB basis, or null for a register-listed university. */
export function debBasis(uniId?: string): DebBasis | null {
  return uniId && !isOnDebRegister(uniId) ? NOT_ON_DEB_REGISTER[uniId] : null
}

/**
 * "UGC-DEB approved." for a register-listed university, or the basis phrase
 * as a sentence for one that is not. For meta descriptions and schema prose.
 *
 * With `program` (hub and specialisation meta descriptions), the sentence
 * follows the same gate as the body, bodyDebBasis: the MBA DEB gate and the
 * programme-level mode gate. Hub template audit, 2026-12-02: Shiv Nadar's MBA
 * meta said "UGC-DEB approved." while its body said the register has no
 * 2026-27 entry, and the DBAOU and Devi Ahilya MBA metas said the same over a
 * body that says the online MBA is not confirmed. Rishi's rule of 2 Dec 2026:
 * removing a false claim from a description is allowed, only titles are
 * frozen. No title calls this function. Without `program` (university
 * profile metas) it reads debBasis only, as before.
 */
export function debApprovedSentence(uniId: string | undefined, form: 'UGC-DEB approved.' | 'UGC DEB approved.' = 'UGC-DEB approved.', program?: string): string {
  const b = program ? bodyDebBasis(uniId, program) : debBasis(uniId)
  return b ? b.metaSentence : form
}

/**
 * The programme-level mode gate (C04, lib/data/mode-unverified-programmes.json)
 * in DebBasis shape. integ QA 2026-12-02: the DBAOU and Devi Ahilya MBA hubs
 * were noindexed with a status note that says the MBA is not confirmed online,
 * while the hero, Quick Facts, overview and FAQ on the same page still said
 * "UGC DEB Approved" and "Classes Online". The sentence is the note itself, so
 * no new fact is introduced. The DEB wording stays neutral because the entries
 * differ: DBAOU has an ODL-only register row, Devi Ahilya has an online row but
 * no open online admission.
 */
export function programmeModeBasis(uniId: string | undefined, program: string = 'MBA'): DebBasis | null {
  const e = uniId ? programmeModeEntry(uniId, program) : null
  if (!e) return null
  return {
    badge: 'UGC-DEB',
    badgeSub: `online ${program} not confirmed`,
    short: `not confirmed as an online ${program}`,
    sentence: e.status,
    metaSentence: `edifyedu.in cannot confirm that this ${program} is offered online.`,
    checkedOn: e.checkedOn,
    deliveryUnconfirmed: true,
  }
}

/**
 * The university profile's body basis: debBasis plus the MBA DEB gate, without
 * the programme-level mode gate. The profile is indexed and its copy is outside
 * the integ mode-gate fix (QUESTIONS-FOR-RISHI.md Q-IG2), so it keeps exactly
 * what it printed before. Hub and specialisation pages use bodyDebBasis.
 */
export function profileDebBasis(uniId: string | undefined, program: string = 'MBA'): DebBasis | null {
  return debBasis(uniId) ?? mbaDebBasis(uniId, program)
}

/**
 * MA only (QA F2, 3 Dec 2026, audits/qa/2026-12-03-ma-module-qa.md). UGC-DEB
 * entitles an online MA subject by subject (lib/seo/ma-deb-subjects.ts), so a
 * university-level "UGC DEB approved" on an MA page contradicted the register
 * line the same page prints.
 *  - MA_NO_ONLINE_MA: no online MA row at all. Online delivery is not
 *    established either, so it takes the deliveryUnconfirmed treatment the
 *    programme-level mode gate uses (hub and every subject page).
 *  - MA_SUBJECT_NOT_DEB_ONLINE: only with `specSlug`, on that subject page.
 *    The university runs other MA subjects online, so delivery claims stay and
 *    only the approval wording changes (a warning badge, like the MBA gap).
 * Every other programme returns null, so non-MA output is unchanged.
 */
export function maDebBasis(uniId: string | undefined, program: string, specSlug?: string): (DebBasis & { debGap?: true }) | null {
  if (program !== 'MA' || !uniId) return null
  if (hasNoOnlineMa(uniId)) {
    const b: DebBasis = {
      badge: 'UGC-DEB',
      badgeSub: 'no online MA entry',
      short: 'not listed for an online MA on the UGC-DEB register',
      sentence: MA_NO_ONLINE_MA_LINE,
      metaSentence: MA_NO_ONLINE_MA_LINE,
      checkedOn: '2026-12-03',
      deliveryUnconfirmed: true,
    }
    return b
  }
  if (specSlug && isMaSubjectNotDebOnline(uniId, specSlug)) {
    const b = {
      badge: 'UGC-DEB',
      badgeSub: 'no online entry for this subject',
      short: 'not listed online for this subject on the UGC-DEB register',
      sentence: MA_SUBJECT_NOT_DEB_ONLINE_LINE,
      metaSentence: MA_SUBJECT_NOT_DEB_ONLINE_LINE,
      checkedOn: '2026-12-03',
      debGap: true as const,
    }
    return b
  }
  return null
}

/**
 * Body copy and body JSON-LD only (C03 QA F2, 2026-12-02). debBasis plus the
 * per-programme MBA DEB gate in ./mba-deb-gate: a gated university's MBA pages
 * must not say "UGC DEB approved" while the same page warns that the register
 * shows no online MBA entitlement. The programme-level mode gate counts too
 * (integ QA 2026-12-02), so a hub whose status note says the programme is not
 * confirmed online never prints an approval or an online-delivery claim.
 * Titles never call this. Meta descriptions reach it through
 * debApprovedSentence(id, form, program) (2 Dec 2026 rule: a false claim may
 * leave a description; titles stay frozen).
 */
export function bodyDebBasis(uniId: string | undefined, program: string = 'MBA', specSlug?: string): DebBasis | null {
  // MA QA F2 (3 Dec 2026): the per-subject MA register gate, last, MA only.
  return profileDebBasis(uniId, program) ?? programmeModeBasis(uniId, program) ?? maDebBasis(uniId, program, specSlug)
}

/** isOnDebRegister for body copy: also false on an MBA DEB-gated page. */
export function isOnDebRegisterBody(uniId: string | undefined, program: string = 'MBA', specSlug?: string): boolean {
  return bodyDebBasis(uniId, program, specSlug) === null
}

/** debApprovedSentence for body JSON-LD: the gap's neutral sentence on a gated MBA page. */
export function bodyDebApprovedSentence(uniId: string | undefined, program: string = 'MBA', form: 'UGC-DEB approved.' | 'UGC DEB approved.' = 'UGC-DEB approved.', specSlug?: string): string {
  const b = bodyDebBasis(uniId, program, specSlug)
  return b ? b.metaSentence : form
}
