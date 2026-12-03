// lib/seo/ma-deb-subjects.ts
//
// MA mode-unverified gate, per subject (2026-12-03). An online MA is entitled
// subject by subject: the UGC-DEB register (deb.ugc.ac.in/Home/HEI_Prog_List,
// mode column) can list an online MA in English and only an ODL MA in History
// for the same university. A university-level or programme-level flag cannot
// say that, so this file holds two lists:
//
//   MA_SUBJECT_NOT_DEB_ONLINE  uniId -> MA spec slugs whose subject has no
//                              online register row in 2025-26 or 2026-27.
//                              Those subject pages emit noindex, follow
//                              (lib/seo/spec-noindex.ts isSpecNoindexed) and
//                              leave the sitemap (app/sitemap.ts and
//                              scripts/prune-noindex-hub-urls.js invariant f).
//   MA_NO_ONLINE_MA            universities with no online MA row at all. The
//                              MA hub and every MA subject page go noindex
//                              (shouldIndexProgramme in lib/seo/mode-unverified.ts
//                              and isSpecNoindexed) and leave the sitemap.
//
// The data team fills both from audits/verify/ma/<id>.json (debOnline false).
// scripts/check-ma-guides.mjs cross-checks every entry against the guide file
// when one exists, and every guide subject with deb.online false that has a
// spec page must be listed here. No URL is deleted or redirected.
//
// FORMAT (scripts/prune-noindex-hub-urls.js reads this file as text, through
// scripts/lib/ma-deb-subjects-text.js, and check-ma-guides fails if that text
// read ever disagrees with the import): one university per line,
//   'uni-id': ['spec-slug-a', 'spec-slug-b'],
// and in the array
//   'uni-id',
// Keep the closing } and ] at the start of their own lines.
//
// No imports: client components may need the gate.

export const MA_SUBJECT_NOT_DEB_ONLINE: Readonly<Record<string, readonly string[]>> = {
  'jawaharlal-nehru-university-online': ['english', 'political-science', 'sociology', 'psychology', 'economics', 'history', 'public-administration'],
  'jamia-hamdard-online': ['english', 'sociology', 'psychology', 'economics', 'history', 'public-administration'],
  'kalinga-institute-industrial-technology-online': ['political-science', 'psychology', 'history', 'public-administration'],
  'devi-ahilya-vishwavidyalaya-online': ['english', 'political-science', 'psychology', 'history', 'public-administration'],
  'madurai-kamaraj-university-online': ['sociology', 'psychology', 'economics', 'history', 'public-administration'],
  'university-of-mumbai-online': ['english', 'political-science', 'psychology', 'economics', 'history', 'public-administration'],
  'university-of-jammu-online': ['political-science', 'sociology', 'psychology', 'economics', 'history', 'public-administration'],
  'banasthali-vidyapith-online': ['psychology', 'public-administration'],
  'guru-gobind-singh-indraprastha-university-online': ['english', 'political-science', 'sociology', 'psychology', 'economics', 'history', 'public-administration'],
  'bangalore-university-online': ['psychology', 'public-administration'],
  'dayalbagh-educational-institute-online': ['english', 'political-science', 'sociology', 'psychology', 'economics', 'history', 'public-administration'],
  'deen-dayal-upadhyay-gorakhpur-university-online': ['english', 'psychology', 'history', 'public-administration'],
  'guru-jambheshwar-university-online': ['political-science', 'sociology', 'psychology', 'economics', 'history', 'public-administration'],
  'maharshi-dayanand-university-online': ['english', 'sociology', 'psychology'],
  'mahatma-jyotiba-phule-rohilkhand-university-online': ['political-science', 'sociology', 'psychology', 'public-administration'],
  'meenakshi-academy-higher-education-online': ['political-science', 'sociology', 'psychology', 'economics', 'history', 'public-administration'],
  'mody-university-online': ['english', 'political-science', 'sociology', 'psychology', 'economics', 'history', 'public-administration'],
  'sage-university-online': ['political-science', 'sociology', 'psychology', 'history', 'public-administration'],
  'ignou-online': ['open-learning', 'educational-technology', 'peace-studies', 'conflict-resolution', 'media', 'communication-industry', 'rural-management', 'development-studies', 'social-work', 'community-development', 'social-welfare', 'environmental-studies', 'human-environment-systems', 'multilingual-communication'],
}

export const MA_NO_ONLINE_MA: readonly string[] = [
  'jawaharlal-nehru-university-online',
  'devi-ahilya-vishwavidyalaya-online',
  'guru-gobind-singh-indraprastha-university-online',
]

/** True when the MA subject page /universities/{uniId}/ma/{specSlug} has no online DEB row. */
export function isMaSubjectNotDebOnline(uniId: string, specSlug: string): boolean {
  return Object.prototype.hasOwnProperty.call(MA_SUBJECT_NOT_DEB_ONLINE, uniId) && MA_SUBJECT_NOT_DEB_ONLINE[uniId].includes(specSlug)
}

/** True when the university has no online MA row on the register at all. */
export function hasNoOnlineMa(uniId: string): boolean {
  return MA_NO_ONLINE_MA.includes(uniId)
}

/** True for /universities/{id}/ma and /universities/{id}/ma/{spec} paths this gate noindexes. */
export function isMaPathNoindexed(urlPath: string): boolean {
  const m = /^\/universities\/([^/]+)\/ma(?:\/([^/]+))?\/?$/.exec(urlPath)
  if (!m) return false
  if (hasNoOnlineMa(m[1])) return true
  return !!m[2] && isMaSubjectNotDebOnline(m[1], m[2])
}
