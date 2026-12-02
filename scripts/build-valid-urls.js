/**
 * scripts/build-valid-urls.js
 * Reads data/EdifyEdu_Unified_Programs_v3.xlsx (Programs sheet) and emits:
 *   lib/data/valid-urls.json    — flat array of path strings for sitemap
 *   lib/data/programs-manifest.json — full row data for spec name lookups
 *
 * Run: node scripts/build-valid-urls.js
 * Or via: npm run build:urls
 */

const XLSX = require('xlsx')
const fs = require('fs')
const path = require('path')

const ROOT = path.join(__dirname, '..')
const EXCEL_PATH = path.join(ROOT, 'data', 'EdifyEdu_Unified_Programs_v3.xlsx')
const OUT_DIR = path.join(ROOT, 'lib', 'data')
const OUT_URLS = path.join(OUT_DIR, 'valid-urls.json')
const OUT_MANIFEST = path.join(OUT_DIR, 'programs-manifest.json')

// Normalize column headers: "University Slug" → "university_slug"
function normalizeKey(k) {
  return String(k).toLowerCase().trim().replace(/\s+/g, '_').replace(/[^a-z0-9_]/g, '')
}

// Valid programs accepted by the site
const VALID_PROGRAMS = new Set(['mba', 'bba', 'bca', 'mca', 'bcom', 'mcom', 'ba', 'ma', 'msc', 'bsc'])

// Denylist: slugs that are redirect SOURCES in middleware.ts must never appear
// in the sitemap, even if the Excel still carries stale rows for them. Parsed
// from middleware.ts so the two stay in sync (no second source of truth).
// 2026-05-25: added after GSC BrokenSlugs audit found 11 /yenepoya-online URLs
// leaking into the sitemap despite middleware 308-redirecting them.
function loadRedirectSourceDenylist() {
  try {
    const mw = fs.readFileSync(path.join(ROOT, 'middleware.ts'), 'utf8')
    const section = mw.match(/OLD_SLUG_REDIRECTS[\s\S]+?^\}/m)
    if (!section) return new Set()
    const keys = new Set()
// Accepts either quote style. A double-quoted array in lib/data.ts used to
// parse as empty here, which silently dropped a university from the output.
// See audits/ugc-deb-2026-08/README.md, the REVA case.
    for (const m of section[0].matchAll(/['"]([a-z0-9-]+)['"]:\s*['"]/g)) keys.add(m[1])
    return keys
  } catch {
    return new Set()
  }
}
const REDIRECT_SOURCES = loadRedirectSourceDenylist()

// Exact redirect sources from lib/data/redirects.json (spec URLs that 301 away).
const SPEC_REDIRECT_SOURCES = (() => {
  try {
    const r = JSON.parse(fs.readFileSync(path.join(ROOT, 'lib', 'data', 'redirects.json'), 'utf8'))
    return new Set((r.redirects || []).map(x => x.source))
  } catch {
    return new Set()
  }
})()

// MBA spec slugs that redirect to canonical shorter slugs (Sprint 4, next.config.js).
// When the Excel carries a verbose slug, replace it with the canonical target so the
// sitemap emits only 200-status URLs. Map values are the canonical spec slug.
const SPEC_SLUG_CANONICAL = {
  'marketing-management': 'marketing',
  'data-science-analytics': 'data-science',
  'financial-management': 'finance',
  'international-business-management': 'international-business',
  'entrepreneurship-management': 'entrepreneurship',
  'entrepreneurship-innovation-management': 'entrepreneurship',
  'human-resource-management': 'hr-management',
  'information-technology-it': 'it-management',
  'information-technology': 'it-management',
  'digital-marketing-management': 'digital-marketing',
  'digital-marketing-sales': 'digital-marketing',
  'hospital-healthcare-management': 'healthcare-management',
  'operations-management': 'operations',
  'retail-management': 'retail',
  'logistics-supply-chain-management': 'supply-chain-management',
}

// Universities whose MBA spec pages redirect (no programDetails.MBA in data.ts).
const NO_MBA_DATA_UNIS = new Set([
  'madurai-kamaraj-university-online',
  'university-of-mumbai-online',
])

// Removed uni x programme pairs. The Excel still has rows for them, but the
// programme no longer exists in data.ts and its URLs are permanently 301'd in
// lib/data/redirects.json. Skip so they never appear in valid-urls.json or
// sitemap. Add to this set any time a phantom programme is retired.
const REMOVED_UNI_PROG = new Set([
  'chitkara-university-online/bca',  // 2026-08-05: Chitkara Online never offered BCA
  'chitkara-university-online/bcom', // 2026-08-05: Chitkara Online never offered B.Com
])

// Slug remap: when the Excel carries a legacy slug that has been renamed in
// data.ts, translate here so the emitted sitemap uses the current slug. The
// middleware handles the corresponding 301/308 for any legacy URL that still
// gets requested. Update this map when renaming a university slug so the
// Excel does not have to be edited in the same commit.
const SLUG_REMAP = {
  // 2026-07-26: `bits-pilani-online` was misleadingly named — the entry is
  // BIT Mesra Ranchi, not BITS Pilani. Renamed to `bit-mesra-online`.
  'bits-pilani-online': 'bit-mesra-online',
}

// Static pages always in sitemap
const { STATIC_URLS } = require('./lib/static-urls')

// ── Read Excel ────────────────────────────────────────────────────────────────
if (!fs.existsSync(EXCEL_PATH)) {
  console.error('ERROR: Excel file not found at', EXCEL_PATH)
  process.exit(1)
}

const wb = XLSX.readFile(EXCEL_PATH)

// Find the Programs sheet (case-insensitive)
const sheetName = wb.SheetNames.find(n => n.toLowerCase() === 'programs') || wb.SheetNames[0]
if (!sheetName) {
  console.error('ERROR: No sheets found in workbook.')
  process.exit(1)
}

console.log(`Reading sheet: "${sheetName}" from ${path.basename(EXCEL_PATH)}`)

const ws = wb.Sheets[sheetName]
const rawRows = XLSX.utils.sheet_to_json(ws, { defval: '' })

console.log(`Found ${rawRows.length} rows`)

if (rawRows.length === 0) {
  console.error('ERROR: Sheet is empty.')
  process.exit(1)
}

// Show discovered columns
const firstRaw = rawRows[0]
const normalizedHeaders = Object.keys(firstRaw).map(k => `"${k}" → "${normalizeKey(k)}"`)
console.log('Columns:', normalizedHeaders.join(', '))

// Normalize all rows
const rows = rawRows.map(r => {
  const out = {}
  for (const [k, v] of Object.entries(r)) {
    out[normalizeKey(k)] = String(v ?? '').trim()
  }
  return out
})

// Detect column names (try common variants)
function findCol(sampleRow, ...candidates) {
  for (const c of candidates) {
    if (c in sampleRow) return c
  }
  return null
}

const sample = rows[0] || {}
const uniCol    = findCol(sample, 'university_slug', 'slug', 'uni_slug', 'university_id', 'university')
const progCol   = findCol(sample, 'program', 'program_slug', 'degree', 'prog', 'course')
const specCol   = findCol(sample, 'spec_slug', 'specialization_slug', 'specialisation_slug', 'spec', 'specialization_id')
const nameCol   = findCol(sample, 'spec_name', 'spec_display_name', 'specialization_name', 'specialisation_name', 'spec_display', 'specialization', 'specialisation')

if (!uniCol || !progCol) {
  console.error('\nERROR: Cannot locate required columns.')
  console.error('Available columns:', Object.keys(sample).join(', '))
  console.error('Expected: university_slug, program, [spec_slug], [spec_name]')
  process.exit(1)
}

console.log(`\nUsing columns:`)
console.log(`  university_slug → "${uniCol}"`)
console.log(`  program         → "${progCol}"`)
console.log(`  spec_slug       → "${specCol || '(not found)'}"`)
console.log(`  spec_name       → "${nameCol || '(not found)'}"`)

// ── Spec-name repair (2026-09-13) ─────────────────────────────────────────────
// Two import defects in the Programs sheet reach the manifest, and from there
// the sitemap and the edge allowlists. Both are repaired here rather than in
// the workbook so the fix survives the next refresh of it and is reviewable in
// a diff. Audit: audits/malformed-spec-names-2026-09-13.md
//
// Defect 1: a trailing parenthetical that is a note to the reader, not part of
// the specialisation name. "Computer Applications (4 specialisations
// available)" published a page at
// /universities/amity-university-online/bca/computer-applications-4-specialisations-available.
// The specialisation is the head of the string; the parenthetical is dropped
// and the slug re-derived from what remains.
const PLACEHOLDER_PAREN = /\s*\((?:contact|check with|\d+\s+speciali|option for)[^)]*\)\s*$/i

// Defect 2: one cell holds five specialisation names separated by pipes, which
// published a single specialisation slugged
// finance-marketing-human-resources-operations-strategy-contact-university-for-specialisation-structure.
// It is not one specialisation and splitting it would invent slugs (strategy,
// human-resources) that no source states, so the cell is treated as carrying no
// specialisation. lib/data.ts already lists MATS's MBA specialisations properly
// and backfill-manifest-from-data.js copies those in.
function slugifySpec(name) {
  return name.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

// Defect 3: for these (university, programme) pairs every Excel spec row is a
// fragment of one comma-separated list that a previous import split. SPPU's BCA
// reads General – C++ / General – Java / General – Dot Net and so on, which
// published nine specialisation pages for what the university describes as one
// General programme with those subjects in it. lib/data.ts now carries the
// corrected single specialisation, and backfill-manifest-from-data.js copies it
// in, so the Excel rows are skipped entirely here. Remove a pair from this list
// once the workbook itself is corrected.
const SPLIT_FRAGMENT_PAIRS = new Set([
  'savitribai-phule-pune-university-online/bca',
  'parul-university-online/bca',
  'kurukshetra-university-online/mcom',
  'mangalayatan-university-online/mcom',
  'uttaranchal-university-online/bca',
])
let repairedNames = 0
let multiNameCells = 0
let fragmentRowsSkipped = 0

// ── Build URL sets ────────────────────────────────────────────────────────────
const uniSlugs      = new Set()
const uniProgPairs  = new Set()
const redirectSkippedPairs = new Set() // MBA C02: pairs that lost a row to the redirect-source skip
const uniSpecTriples = new Set()
const programs      = new Set()
const programSpecs  = new Set()
const manifest      = []

let skipped = 0
let processed = 0

for (const row of rows) {
  const rawUniSlug = row[uniCol]
  const uniSlug = SLUG_REMAP[rawUniSlug] || rawUniSlug
  const rawProg = row[progCol]
  const program = rawProg.toLowerCase().trim()
  let specSlug = specCol ? (row[specCol] || '').toLowerCase().trim() : ''
  let specName = nameCol ? (row[nameCol] || '').trim() : ''

  // The defects live in the free-text `specialisation` column; `spec_name` is
  // blank on exactly those rows, which is why nameCol cannot see them. Read the
  // raw column so the repair applies whichever column supplied the slug.
  const rawSpecText = (row['specialisation'] || row['specialization'] || specName || '').trim()

  if (PLACEHOLDER_PAREN.test(rawSpecText)) {
    const head = rawSpecText.replace(PLACEHOLDER_PAREN, '').trim()
    // A head that still lists several names is defect 2, handled below.
    if (!head.includes('|')) {
      specName = head
      specSlug = slugifySpec(head)
      repairedNames++
    } else {
      specName = head
    }
  }

  if (!uniSlug || !program) { skipped++; continue }
  if (!VALID_PROGRAMS.has(program)) { skipped++; continue }
  if (REDIRECT_SOURCES.has(uniSlug)) { skipped++; continue }
  if (REMOVED_UNI_PROG.has(`${uniSlug}/${program}`)) { skipped++; continue }

  // Skip MBA spec pages for universities without MBA data (pages redirect)
  if (program === 'mba' && specSlug && NO_MBA_DATA_UNIS.has(uniSlug)) { skipped++; continue }

  // Split-fragment pairs: keep the hub row, drop the fragment spec rows.
  if (specSlug && SPLIT_FRAGMENT_PAIRS.has(`${uniSlug}/${program}`)) {
    fragmentRowsSkipped++
    specSlug = ''
    specName = ''
  }

  // A cell listing several names is not a specialisation record. Keep the hub
  // row and let lib/data.ts supply the specialisations.
  if (specName.includes('|')) {
    multiNameCells++
    specSlug = ''
    specName = ''
  }
  const specPairs = [[specSlug, specName]]

  processed++
  uniSlugs.add(uniSlug)
  uniProgPairs.add(`${uniSlug}/${program}`)
  programs.add(program)

  for (const [rawSlug, rawName] of specPairs) {
    // Canonicalize verbose MBA spec slugs that are redirect sources
    let finalSpecSlug = rawSlug
    if (program === 'mba' && rawSlug && SPEC_SLUG_CANONICAL[rawSlug]) {
      finalSpecSlug = SPEC_SLUG_CANONICAL[rawSlug]
    }
    // MBA C02 (2026-11-28): a spec URL that is an exact source in
    // lib/data/redirects.json was withdrawn (MGU MBA Business Analytics and
    // Operations, not offered per audits/verify/mahatma-gandhi-university-online-mba-2026-11-28.md).
    // The Excel still carries the rows, so without this every build re-added
    // them to the manifest and the resolver accepted a spec the hub no longer lists.
    if (finalSpecSlug && SPEC_REDIRECT_SOURCES.has(`/universities/${uniSlug}/${program}/${finalSpecSlug}`)) {
      skipped++
      redirectSkippedPairs.add(`${uniSlug}|${program}`)
      continue
    }

    manifest.push({
      university_slug: uniSlug,
      program,
      spec_slug: finalSpecSlug,
      spec_name: rawName,
    })

    if (finalSpecSlug) {
      uniSpecTriples.add(`${uniSlug}/${program}/${finalSpecSlug}`)
      programSpecs.add(`${program}/${finalSpecSlug}`)
    }
  }
}

// MBA C02 merge (2026-12-02): when every spec row of a (university, programme)
// pair is a redirect source, the skip above left the pair with no manifest row,
// and scripts/backfill-manifest-from-data.js rebuilds valid-urls.json from the
// manifest, so the indexable hub dropped out of the sitemap. Bharathidasan MBA
// hit this once C00 redirected all its MBA spec URLs. Keep one hub-only row
// (spec_slug ''), the same shape the multi-name-cell repair above writes.
for (const pair of redirectSkippedPairs) {
  const [uniSlug, program] = pair.split('|')
  if (!manifest.some(r => r.university_slug === uniSlug && r.program === program)) {
    manifest.push({ university_slug: uniSlug, program, spec_slug: '', spec_name: '' })
  }
}

console.log(
  `Spec-name repair: ${repairedNames} placeholder parentheticals stripped, ` +
  `${multiNameCells} multi-name cell(s) demoted to hub-only, ` +
  `${fragmentRowsSkipped} split-fragment rows skipped.`
)

console.log(`\nProcessed: ${processed} rows, Skipped: ${skipped}`)

// ── Assemble URL list ─────────────────────────────────────────────────────────
const urls = [
  ...STATIC_URLS,
  ...[...uniSlugs].sort().map(s  => `/universities/${s}`),
  ...[...uniProgPairs].sort().map(s  => `/universities/${s}`),
  ...[...uniSpecTriples].sort().map(s => `/universities/${s}`),
  ...[...programs].sort().map(p  => `/programs/${p}`),
  ...[...programSpecs].sort().map(s  => `/programs/${s}`),
]

// Remove duplicates (shouldn't exist but guard anyway)
const uniqueUrls = [...new Set(urls)]

// ── Log breakdown ─────────────────────────────────────────────────────────────
console.log('\nURL breakdown:')
console.log(`  Static pages:                      ${STATIC_URLS.length}`)
console.log(`  /universities/{slug}:               ${uniSlugs.size}`)
console.log(`  /universities/{slug}/{program}:     ${uniProgPairs.size}`)
console.log(`  /universities/{slug}/{prog}/{spec}: ${uniSpecTriples.size}`)
console.log(`  /programs/{program}:                ${programs.size}`)
console.log(`  /programs/{program}/{spec}:         ${programSpecs.size}`)
console.log(`  ─────────────────────────────────────────────`)
console.log(`  TOTAL unique URLs:                 ${uniqueUrls.length}`)

// ── Write outputs ─────────────────────────────────────────────────────────────
fs.mkdirSync(OUT_DIR, { recursive: true })
fs.writeFileSync(OUT_URLS, JSON.stringify(uniqueUrls, null, 2))
fs.writeFileSync(OUT_MANIFEST, JSON.stringify(manifest, null, 2))

console.log(`\nWrote: ${OUT_URLS}`)
console.log(`Wrote: ${OUT_MANIFEST}`)
console.log('\nDone.')
