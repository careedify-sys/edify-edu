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

/** Closing approval sentence for a university profile meta (MBA gaps only; other programmes unchanged). Empty when no claim can be made. */
export function profileMetaDebSentence(uniId: string): string {
  const gap = mbaDebGap(uniId, 'MBA')
  return gap ? gap.schemaSentence : debApprovedSentence(uniId)
}

/**
 * MCA final pre-merge QA F3 (2026-12-03). True when the university's only
 * programme is an MCA under the programme mode gate
 * (lib/data/mode-unverified-programmes.json), so nothing on its profile is backed
 * by a UGC-DEB register row: Sri Siddhartha, whose register search finds no MCA
 * row in any year or mode. The profile title, meta and EducationalOrganization
 * schema then make no UGC-DEB claim. MCA only, so no other profile changes.
 */
export function profileOnlyMcaModeGated(u: { id: string; programs: readonly string[] }): boolean {
  return u.programs.length > 0 && u.programs.every(p => p === 'MCA') && programmeModeBasis(u.id, 'MCA') !== null
}
