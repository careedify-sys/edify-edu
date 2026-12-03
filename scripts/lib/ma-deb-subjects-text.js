// scripts/lib/ma-deb-subjects-text.js
//
// Reads lib/seo/ma-deb-subjects.ts AS TEXT for scripts that run under plain
// node (scripts/prune-noindex-hub-urls.js, the prebuild chain, has no tsx).
// scripts/check-ma-guides.mjs compares this read with the real TS import on
// every commit, so a formatting change the text read cannot follow blocks the
// commit instead of silently keeping noindexed MA pages in the sitemap.
//
// CRLF is normalised first (the MBA DEB gate read broke on a Windows checkout
// on 2026-12-03 and pruned 8 indexed URLs). A missing start or end marker
// throws; it never widens or empties the block.

function block(src, startMarker, endMarker, file) {
  const start = src.indexOf(startMarker)
  if (start < 0) throw new Error(`${startMarker} not found in ${file}`)
  const end = src.indexOf(endMarker, start)
  if (end < 0) throw new Error(`end of ${startMarker} not found in ${file}`)
  return src.slice(start, end)
}

/** { subjects: { uniId: specSlug[] }, noOnline: uniId[] } from the file text. */
function parseMaDebSubjects(text, file = 'lib/seo/ma-deb-subjects.ts') {
  const src = String(text).replace(/\r\n/g, '\n')
  const subjBlock = block(src, 'export const MA_SUBJECT_NOT_DEB_ONLINE', '\n}\n', file)
  const subjects = {}
  for (const m of subjBlock.matchAll(/^\s+'([a-z0-9-]+)':\s*\[([^\]\n]*)\],?\s*$/gm)) {
    subjects[m[1]] = [...m[2].matchAll(/'([a-z0-9-]+)'/g)].map(x => x[1])
  }
  const noBlock = block(src, 'export const MA_NO_ONLINE_MA', '\n]\n', file)
  const noOnline = [...noBlock.matchAll(/^\s+'([a-z0-9-]+)',?\s*$/gm)].map(x => x[1])
  return { subjects, noOnline }
}

/** /universities/{id}/ma or /universities/{id}/ma/{spec} under the gate. */
function isMaPathGated(urlPath, parsed) {
  const m = /^\/universities\/([^/]+)\/ma(?:\/([^/]+))?\/?$/.exec(urlPath)
  if (!m) return false
  if (parsed.noOnline.includes(m[1])) return true
  return !!m[2] && Object.prototype.hasOwnProperty.call(parsed.subjects, m[1]) && parsed.subjects[m[1]].includes(m[2])
}

module.exports = { parseMaDebSubjects, isMaPathGated }
