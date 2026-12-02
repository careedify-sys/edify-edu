#!/usr/bin/env node
// scripts/check-student-voices.mjs
//
// Gate for "What students say online" (feat/student-voices, 2026-12-02).
//
// Rishi approved showing short student comments from Reddit and similar
// platforms, pasted by hand (Reddit and Quora disallow bots in robots.txt, so
// nothing is scraped). The rules he approved are enforced here, because a
// quote that breaks one is a reputational or legal problem the moment it is
// live, and a reviewer reading JSON will not count words or spot a handle.
//
// Every data/student-voices/<universityId>.json is checked:
//
//  text       15 words or fewer; no "u/" or "@" handles, emails, phone numbers
//             or URLs; no fee figure (rupee sign, Rs, INR, lakh/lac, or a
//             number with k/L beside a fee word); no em or en dash.
//             Fix by picking a different quote, never by editing the text.
//  url        https, host on the allowlist (reddit, quora, youtube), not a
//             CLAUDE.md-blacklisted competitor, not a user-profile path.
//  fields     every field present; monthYear "Month YYYY" and not in the
//             future; addedOn YYYY-MM-DD and not in the future; sentiment one
//             of positive/negative/mixed; platform agrees with the host;
//             university id exists in lib/data.ts and matches the file name;
//             programme is one of that university's programmes, or "general".
//  balance    checked on every rendered view: the profile (all quotes) and each
//             programme hub (that programme's quotes). A view with 3+ quotes
//             needs at least one negative or mixed; with 4+ quotes positives
//             may be at most 70%.
//  duplicates the same url + text twice anywhere.
//  fixture    a file carrying the self-test fixture marker cannot sit in data/.
//  markup     the component and loader carry no Review, AggregateRating or
//             ratingValue: these are opinions, never a rating.
//
// --self-test runs the clean fixture (must pass) and one injected defect per
// rule (each must fail on that rule). The fixture lives in
// scripts/fixtures/student-voices/, outside data/, so the loader never reads it.
//
// Usage: npx tsx scripts/check-student-voices.mjs [--self-test]
// Exit 0 clean, 1 on any finding.

import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join, basename } from 'node:path'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const DATA_DIR = join(ROOT, 'data', 'student-voices')
const FIXTURE_DIR = join(ROOT, 'scripts', 'fixtures', 'student-voices')
const MARKUP_FILES = ['components/StudentVoices.tsx', 'lib/student-voices.ts']

const MAX_WORDS = 15
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const SENTIMENTS = new Set(['positive', 'negative', 'mixed'])
const FIELDS = ['text', 'platform', 'community', 'url', 'monthYear', 'sentiment', 'programme', 'addedOn']

// Host -> platform name it must be labelled with.
const HOSTS = {
  'reddit.com': 'Reddit', 'www.reddit.com': 'Reddit', 'old.reddit.com': 'Reddit',
  'quora.com': 'Quora', 'www.quora.com': 'Quora',
  'youtube.com': 'YouTube', 'www.youtube.com': 'YouTube', 'youtu.be': 'YouTube',
}
// CLAUDE.md "Competitor Blacklist", as host stems (dots and hyphens removed).
const BLACKLIST = [
  'collegevidya', 'shiksha', 'careers360', 'jaroeducation', 'padhaao', 'admissiondiy',
  'samarthedu', 'kollegeapply', 'pwmedharthi', 'distanceeducationschool',
  'distanceeducation360', 'mbadistanceeducation', 'onlineuniversities', 'collegedekho',
]
export const FIXTURE_MARKER = '_selfTestFixture'

// ── text rules ────────────────────────────────────────────────────────────
const HANDLE_RE = /(^|[^a-z0-9])\/?u\/[a-z0-9_-]+/i
const AT_RE = /@[a-z0-9_.]+/i
const EMAIL_RE = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i
const PHONE_RE = /(\+?\d[\d\s().-]{7,}\d)/
const URL_RE = /(https?:\/\/|www\.)|\b[a-z0-9-]+\.(com|in|org|net|edu|co|io|ac\.in|edu\.in)\b/i
const FEE_SIGN_RE = /₹|\bRs\.?(?=\s|\d|$)|\bINR\b|\blakhs?\b|\blacs?\b/i
const FEE_WORD_RE = /\b(fees?|cost|costs|costing|price|priced|paid|pay|paying|emi|charges?|tuition|rupees?)\b/i
const FEE_NUM_RE = /\b\d+(\.\d+)?\s?(k|l)\b/i
const DASH_RE = /[–—]/

export function textProblems(text) {
  const out = []
  if (typeof text !== 'string' || !text.trim()) return ['text is empty']
  const words = text.trim().split(/\s+/).length
  if (words > MAX_WORDS) out.push(`text has ${words} words (max ${MAX_WORDS})`)
  if (HANDLE_RE.test(text)) out.push('text contains a u/ handle')
  if (EMAIL_RE.test(text)) out.push('text contains an email address')
  else if (AT_RE.test(text)) out.push('text contains an @ handle')
  if (PHONE_RE.test(text) && PHONE_RE.exec(text)[1].replace(/\D/g, '').length >= 8) out.push('text contains a phone number')
  if (URL_RE.test(text)) out.push('text contains a URL')
  if (FEE_SIGN_RE.test(text)) out.push('text contains a fee figure (rupee sign, Rs, INR or lakh)')
  else if (FEE_NUM_RE.test(text) && FEE_WORD_RE.test(text)) out.push('text contains a fee figure (number with k/L beside a fee word)')
  if (DASH_RE.test(text)) out.push('text contains an em or en dash')
  return out
}

// ── url rules ─────────────────────────────────────────────────────────────
export function urlProblems(url, platform) {
  let u
  try { u = new URL(url) } catch { return ['url does not parse'] }
  const out = []
  if (u.protocol !== 'https:') out.push('url is not https')
  const host = u.hostname.toLowerCase()
  const flat = host.replace(/[.-]/g, '')
  const hit = BLACKLIST.find(b => flat.includes(b))
  if (hit) out.push(`url host ${host} is a blacklisted competitor (${hit})`)
  if (!HOSTS[host]) out.push(`url host ${host} is not on the allowlist`)
  else if (platform && HOSTS[host] !== platform) out.push(`platform "${platform}" does not match host ${host} (${HOSTS[host]})`)
  if (/^\/(u|user)\//i.test(u.pathname) || /\/(u|user)\/[^/]+/i.test(u.pathname) && /reddit/.test(host)) out.push('url points at a user profile')
  if (/^\/@/.test(u.pathname)) out.push('url points at a user channel')
  if (u.pathname === '/' || u.pathname === '') out.push('url is a home page, not a thread')
  return out
}

// ── field rules ───────────────────────────────────────────────────────────
function monthKey(y, m) { return y * 12 + m }

export function fieldProblems(q, uni, now) {
  const out = []
  for (const f of FIELDS) if (typeof q[f] !== 'string' || !q[f].trim()) out.push(`${f} is missing`)
  const nowKey = monthKey(now.getUTCFullYear(), now.getUTCMonth())
  if (typeof q.monthYear === 'string' && q.monthYear.trim()) {
    const m = /^([A-Z][a-z]+) (\d{4})$/.exec(q.monthYear)
    const mi = m ? MONTHS.indexOf(m[1]) : -1
    if (!m || mi < 0) out.push(`monthYear "${q.monthYear}" is not "Month YYYY"`)
    else if (monthKey(Number(m[2]), mi) > nowKey) out.push(`monthYear "${q.monthYear}" is in the future`)
  }
  if (typeof q.addedOn === 'string' && q.addedOn.trim()) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(q.addedOn) || isNaN(Date.parse(q.addedOn + 'T00:00:00Z'))) out.push(`addedOn "${q.addedOn}" is not YYYY-MM-DD`)
    else if (Date.parse(q.addedOn + 'T00:00:00Z') > now.getTime()) out.push(`addedOn "${q.addedOn}" is in the future`)
  }
  if (typeof q.sentiment === 'string' && q.sentiment && !SENTIMENTS.has(q.sentiment)) out.push(`sentiment "${q.sentiment}" is not positive, negative or mixed`)
  if (typeof q.community === 'string' && (HANDLE_RE.test(q.community) || AT_RE.test(q.community))) out.push('community names a user, not a forum')
  if (uni && typeof q.programme === 'string' && q.programme && q.programme !== 'general' && !uni.programs.includes(q.programme)) {
    out.push(`programme "${q.programme}" is not one of ${uni.id}'s programmes (${uni.programs.join(', ')}) or "general"`)
  }
  return out
}

// ── balance rule, per rendered view ───────────────────────────────────────
export function balanceProblems(quotes, label) {
  const n = quotes.length
  if (n < 3) return []
  const pos = quotes.filter(q => q.sentiment === 'positive').length
  const out = []
  if (pos === n) out.push(`${label}: ${n} quotes and none negative or mixed`)
  else if (n >= 4 && pos / n > 0.7) out.push(`${label}: ${pos} of ${n} quotes positive (${Math.round((pos / n) * 100)}%, max 70%)`)
  return out
}

// ── markup rule ───────────────────────────────────────────────────────────
const MARKUP_RE = /\bReview\b|\bAggregateRating\b|\bratingValue\b/
export function markupProblems(src, file) {
  const out = []
  src.split(/\r?\n/).forEach((line, i) => {
    const m = MARKUP_RE.exec(line)
    if (m) out.push(`${file}:${i + 1} contains "${m[0]}"`)
  })
  return out
}

// ── whole-dataset validation ──────────────────────────────────────────────
// files: [{ name: '<id>.json', data: parsed JSON }]
export function validate(files, universities, now) {
  const byId = new Map(universities.map(u => [u.id, u]))
  const problems = []
  const seen = new Map()
  for (const { name, data } of files) {
    const id = name.replace(/\.json$/, '')
    const uni = byId.get(id)
    if (!uni) problems.push(`${name}: university id "${id}" does not exist in lib/data.ts`)
    if (data && data[FIXTURE_MARKER]) problems.push(`${name}: is the self-test fixture; it must never sit in data/student-voices/`)
    if (!data || !Array.isArray(data.quotes)) { problems.push(`${name}: no "quotes" array`); continue }
    data.quotes.forEach((q, i) => {
      const at = `${name} quote ${i + 1}`
      if (!q || typeof q !== 'object') { problems.push(`${at}: not an object`); return }
      for (const p of textProblems(q.text)) problems.push(`${at}: ${p}`)
      if (typeof q.url === 'string') for (const p of urlProblems(q.url, q.platform)) problems.push(`${at}: ${p}`)
      for (const p of fieldProblems(q, uni, now)) problems.push(`${at}: ${p}`)
      const key = `${q.url}\u0000${q.text}`
      if (seen.has(key)) problems.push(`${at}: duplicate of ${seen.get(key)} (same url and text)`)
      else seen.set(key, at)
    })
    // Views as rendered: the profile shows everything, a hub shows its programme.
    for (const p of balanceProblems(data.quotes, `${id} profile`)) problems.push(`${name}: ${p}`)
    const progs = [...new Set(data.quotes.map(q => q && q.programme).filter(p => p && p !== 'general'))]
    for (const prog of progs) {
      for (const p of balanceProblems(data.quotes.filter(q => q && q.programme === prog), `${id} ${prog} hub`)) problems.push(`${name}: ${p}`)
    }
  }
  return problems
}

function loadDir(dir) {
  if (!existsSync(dir)) return []
  return readdirSync(dir).filter(f => f.endsWith('.json')).sort().map(f => {
    const raw = readFileSync(join(dir, f), 'utf8')
    let data
    try { data = JSON.parse(raw) } catch (e) { data = { __parseError: e.message } }
    return { name: f, data }
  })
}

function parseErrors(files) {
  return files.filter(f => f.data && f.data.__parseError).map(f => `${f.name}: does not parse as JSON (${f.data.__parseError})`)
}

const { UNIVERSITIES } = await import('../lib/data.ts')
const NOW = new Date()

if (process.argv.includes('--self-test')) {
  const fixtures = loadDir(FIXTURE_DIR)
  if (fixtures.length !== 1) { console.error(`check-student-voices: self-test FAILED, expected 1 fixture in ${FIXTURE_DIR}, found ${fixtures.length}`); process.exit(1) }
  const fx = fixtures[0]
  // The fixture carries the marker on purpose; strip it for the clean run.
  const clean = JSON.parse(JSON.stringify(fx.data)); delete clean[FIXTURE_MARKER]
  const base = [{ name: fx.name, data: clean }]
  const cleanProblems = validate(base, UNIVERSITIES, NOW)
  let failed = 0
  if (cleanProblems.length) {
    failed++
    console.error('check-student-voices: self-test FAILED, the clean fixture did not pass:')
    for (const p of cleanProblems) console.error('  ' + p)
  } else console.log(`  pass  clean fixture (${clean.quotes.length} quotes, ${fx.name})`)

  const nextYear = NOW.getUTCFullYear() + 1
  const uniId = fx.name.replace(/\.json$/, '')
  const uni = UNIVERSITIES.find(u => u.id === uniId)
  const offProgramme = ['MBA', 'MCA', 'BBA', 'BCA', 'BA', 'B.Com', 'M.Com', 'MA', 'MSc', 'BSc'].find(p => !uni.programs.includes(p))
  const q0 = clean.quotes[0]
  const pos = (text, i) => ({ ...q0, sentiment: 'positive', text, url: `https://www.reddit.com/r/Indian_Academia/comments/selftest${i}/x/` })
  // [rule, expected substring, mutate(data) -> files]
  const one = (mut) => { const d = JSON.parse(JSON.stringify(clean)); mut(d); return [{ name: fx.name, data: d }] }
  const cases = [
    ['text: more than 15 words', 'words (max 15)', one(d => { d.quotes[0].text = 'one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen' })],
    ['text: u/ handle', 'u/ handle', one(d => { d.quotes[0].text = 'Ask u/somebody about the exams' })],
    ['text: @ handle', '@ handle', one(d => { d.quotes[0].text = 'DM @someone for notes' })],
    ['text: email', 'email address', one(d => { d.quotes[0].text = 'Mail me at someone@example.com for notes' })],
    ['text: phone number', 'phone number', one(d => { d.quotes[0].text = 'Call 98765 43210 for help' })],
    ['text: URL', 'contains a URL', one(d => { d.quotes[0].text = 'See https://example.org for details' })],
    ['text: rupee sign', 'fee figure', one(d => { d.quotes[0].text = 'I paid ₹1,50,000 in total' })],
    ['text: Rs', 'fee figure', one(d => { d.quotes[0].text = 'Total was Rs 90000 for me' })],
    ['text: INR', 'fee figure', one(d => { d.quotes[0].text = 'It was 2 INR lakh overall' })],
    ['text: lakh', 'fee figure', one(d => { d.quotes[0].text = 'Around 1.5 lakh for two years' })],
    ['text: k near fee word', 'fee figure', one(d => { d.quotes[0].text = 'The fees were 80k per year' })],
    ['text: L near fee word', 'fee figure', one(d => { d.quotes[0].text = 'Total cost 1.2L which felt fair' })],
    ['text: em dash', 'em or en dash', one(d => { d.quotes[0].text = 'Good classes — slow support' })],
    ['text: en dash', 'em or en dash', one(d => { d.quotes[0].text = 'Good classes – slow support' })],
    ['url: host not allowlisted', 'not on the allowlist', one(d => { d.quotes[0].url = 'https://www.facebook.com/groups/x/posts/1' })],
    ['url: blacklisted competitor', 'blacklisted competitor', one(d => { d.quotes[0].url = 'https://www.collegevidya.com/question/x/' })],
    ['url: user profile', 'user profile', one(d => { d.quotes[0].url = 'https://www.reddit.com/user/someone/comments/abc/' })],
    ['url: platform mismatch', 'does not match host', one(d => { d.quotes[0].platform = 'Quora' })],
    ['fields: monthYear missing', 'monthYear is missing', one(d => { delete d.quotes[0].monthYear })],
    ['fields: monthYear in the future', 'is in the future', one(d => { d.quotes[0].monthYear = `January ${nextYear}` })],
    ['fields: monthYear bad format', 'is not "Month YYYY"', one(d => { d.quotes[0].monthYear = '03/2026' })],
    ['fields: unknown university id', 'does not exist in lib/data.ts', [{ name: 'no-such-university-online.json', data: JSON.parse(JSON.stringify(clean)) }]],
    ['fields: programme not offered', 'is not one of', one(d => { d.quotes[0].programme = offProgramme })],
    ['fields: bad sentiment', 'is not positive, negative or mixed', one(d => { d.quotes[0].sentiment = 'great' })],
    ['fields: community is a user', 'community names a user', one(d => { d.quotes[0].community = 'u/someone' })],
    ['balance: 3+ quotes, none negative or mixed', 'none negative or mixed', one(d => { d.quotes = [pos('Classes were useful', 1), pos('Support replied fast', 2), pos('Exams were fair', 3)].map(q => ({ ...q, programme: 'general' })) })],
    ['balance: over 70% positive at 4+', 'max 70%', one(d => { d.quotes = [pos('Classes were useful', 1), pos('Support replied fast', 2), pos('Exams were fair', 3), pos('Portal works well', 4), { ...pos('Slow replies at times', 5), sentiment: 'mixed' }].map(q => ({ ...q, programme: 'general' })) })],
    ['balance: hub view all positive', 'hub: 3 quotes and none negative', one(d => { d.quotes = [...d.quotes.map(q => ({ ...q, programme: 'general', sentiment: 'negative' })), ...[pos('Classes were useful', 1), pos('Support replied fast', 2), pos('Exams were fair', 3)].map(q => ({ ...q, programme: uni.programs[0] }))] })],
    ['duplicates: same url and text', 'duplicate of', one(d => { d.quotes.push({ ...d.quotes[0] }) })],
    ['fixture: marker in data/', 'self-test fixture', one(d => { d[FIXTURE_MARKER] = true })],
  ]
  for (const [rule, expect, files] of cases) {
    const ps = validate(files, UNIVERSITIES, NOW)
    if (ps.some(p => p.includes(expect))) console.log(`  pass  ${rule}`)
    else { failed++; console.error(`  FAIL  ${rule}: expected a finding containing "${expect}", got ${ps.length ? ps.join(' | ') : 'none'}`) }
  }
  const markupCases = [
    ['markup: Review', '<script type="application/ld+json">{"@type":"Review"}</script>'],
    ['markup: AggregateRating', "const s = { '@type': 'AggregateRating' }"],
    ['markup: ratingValue', 'const r = { ratingValue: 4 }'],
  ]
  for (const [rule, src] of markupCases) {
    if (markupProblems(src, 'injected.tsx').length) console.log(`  pass  ${rule}`)
    else { failed++; console.error(`  FAIL  ${rule}: not caught`) }
  }
  const total = cases.length + markupCases.length
  if (failed) { console.error(`check-student-voices: self-test FAILED (${failed} problem(s))`); process.exit(1) }
  console.log(`check-student-voices: self-test OK (clean fixture passes; ${total} of ${total} injected defects caught)`)
  process.exit(0)
}

const files = loadDir(DATA_DIR)
const problems = [...parseErrors(files), ...validate(files.filter(f => !f.data.__parseError), UNIVERSITIES, NOW)]
for (const rel of MARKUP_FILES) {
  const p = join(ROOT, rel)
  if (existsSync(p)) problems.push(...markupProblems(readFileSync(p, 'utf8'), rel))
}
if (problems.length) {
  console.error(`check-student-voices: FAIL. ${problems.length} problem(s):`)
  for (const p of problems) console.error('  ' + p)
  console.error('\n  Pick a different quote rather than editing one. See audits/reviews/INBOX.md.')
  process.exit(1)
}
const nq = files.reduce((n, f) => n + (f.data.quotes?.length || 0), 0)
console.log(`check-student-voices: OK (${files.length} file(s), ${nq} quote(s)${files.length ? '' : '; section renders nothing until data exists'}).`)
