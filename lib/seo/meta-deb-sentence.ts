// lib/seo/meta-deb-sentence.ts
//
// Question resolutions 2026-12-02 (audits/verify/question-resolutions-2026-12-02.md).
// Meta descriptions used debApprovedSentence(), so pages whose body says the
// opposite still closed their meta with "UGC-DEB approved.":
//   - Q-C03-5: the MBA DEB gate (lib/seo/mba-deb-gate.ts: Madras, Alva's, Shiv
//     Nadar). The meta now carries the gap's own neutral schemaSentence.
//   - Q-IG2, Q-IG3, Q-IF4: the programme mode gate (DBAOU, Devi Ahilya MBA). The
//     meta says the online MBA is not confirmed, never "not entitled".
// Titles are untouched: they never print this sentence. Kept out of
// lib/seo/deb-basis.ts on purpose (another branch is editing it).
import { debApprovedSentence, programmeModeBasis } from './deb-basis'
import { mbaDebGap } from './mba-deb-gate'

/** True when the MBA's online delivery is not confirmed (programme mode gate). */
export function mbaModeUnconfirmed(uniId: string): boolean {
  return programmeModeBasis(uniId, 'MBA') !== null
}

/** Closing approval sentence for an MBA hub or MBA specialisation meta. */
export function mbaMetaDebSentence(uniId: string): string {
  return programmeModeBasis(uniId, 'MBA')?.metaSentence
    ?? mbaDebGap(uniId, 'MBA')?.schemaSentence
    ?? debApprovedSentence(uniId)
}

/**
 * Short form for MBA specialisation metas, which clampDescription cuts at the last
 * full stop before 160 characters: the long sentence's "edifyedu.in" left a
 * dangling "edifyedu." there. Same meaning, no domain name.
 */
export function mbaSpecMetaDebSentence(uniId: string): string {
  return mbaModeUnconfirmed(uniId) ? 'Online delivery not confirmed.' : mbaMetaDebSentence(uniId)
}

/**
 * Universities with no UGC-DEB register row for the current sessions, kept out of the
 * MBA DEB gate on purpose (a major: C04-Q1 left its pages indexed). Hub facts QA F2,
 * 2026-12-02: the register (deb.ugc.ac.in/Home/HEI_Prog_List, read 2026-12-02) lists
 * O.P. Jindal Global only for 2021-22 (row 1963, MBA) and 2022-23 (row 53, BBA), so its
 * profile meta makes no approval claim. Body copy and hub heads are unchanged (FIX-LOG).
 */
const PROFILE_META_NO_CURRENT_DEB_ROW: ReadonlySet<string> = new Set([
  'op-jindal-global-university-online',
])

/** Closing approval sentence for a university profile meta (MBA gaps only; other programmes unchanged). Empty when no claim can be made. */
export function profileMetaDebSentence(uniId: string): string {
  if (PROFILE_META_NO_CURRENT_DEB_ROW.has(uniId)) return ''
  const gap = mbaDebGap(uniId, 'MBA')
  return gap ? gap.schemaSentence : debApprovedSentence(uniId)
}
