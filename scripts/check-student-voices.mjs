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
//  text       15 words or fewer; no "u/" or "@" handles, spaced or not; no
//             emails, phone numbers, URLs or domains (any host with a path,
//             common and shortener TLDs such as bit.ly); no fee figure (rupee
//             sign, Rs, INR, lakh/lac, any k/L figure, any grouped amount, any
//             amount of 4+ digits except a bare year with no fee word); no
//             CLAUDE.md-blacklisted competitor named, ignoring case and spaces;
//             no em or en dash.
//             Fix by picking a different quote, never by editing the text.
//  url        https, host on the allowlist (reddit, quora, youtube), not a
//             CLAUDE.md-blacklisted competitor, not a profile path (Reddit
//             /user/ and /u/, Quora /profile/, YouTube /channel/, /c/, /user/,
//             /@name). Quora must be the question URL quora.com/<slug>: an
//             /answer/<name> permalink puts the author's name in the href.
//             No userinfo (name@host). Query keys only from a per-platform
//             allowlist (YouTube v, t, si; Reddit none; Quora share), so
//             &ab_channel=<name> and ?target_type=answer&oid= fail.
//  community  not a user, not a blacklisted competitor.
//
//  Text and community are normalised first (NFKC, format characters such as
//  zero-width spaces and soft hyphens stripped, Devanagari digits to 0-9).
//  The competitor match also folds Cyrillic/Greek lookalikes and 0/1 for o,
//  l and i. Handles accept \ and the fullwidth slash, and "user <name>" /
//  "reddit user <name>"; "bit dot ly" counts as a link; Hindi lakh, crore and
//  hazaar count as fees. Degree names (B.Com, M.Sc, Ph.D ...) are not domains
//  and a year range (2024-2026) is not a phone number: the self-test holds
//  must-pass cases for both, beside the injected defects.
//
//  Round 4 (QA rerun2) made the tricks structural: any digit outside 0-9
//  after normalising fails; any word mixing Latin with another script fails;
//  the competitor match strips combining marks after NFKD; one slash class
//  (/ \ | ／ ∕ ⁄). Fees in words ("50 thousand", "fifty thousand", hazar,
//  hazaar, hajar, crore, rupees/rupaye/rs with a number). "user: x" and
//  "username x" fail; "one redditor said" passes. URLs: no # fragment, path
//  rules on the percent-decoded path, Reddit /s/ share links fail, query keys
//  and values both checked (YouTube v, t as 42 / 42s / 1m30s, lc; Reddit
//  none; Quora share=1). Encodings beyond these are advisory.
//
//  Round 5 (coordinator decisions on QA rerun3): Quora Space and language
//  subdomains (<space>.quora.com, hi.quora.com) and m.reddit.com and
//  m.youtube.com are allowed under the same path and query rules; qr.ae is
//  not. A 1990-2039 year beside "batch" is a cohort, not an amount, unless a
//  currency or amount word sits directly beside it.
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
//             ratingValue: these are opinions, never a rating. The component
//             never references sentiment: on the profile its props are
//             serialised into the RSC payload, and our labels stay private.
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
  'reddit.com': 'Reddit', 'www.reddit.com': 'Reddit', 'old.reddit.com': 'Reddit', 'm.reddit.com': 'Reddit',
  'quora.com': 'Quora', 'www.quora.com': 'Quora',
  'youtube.com': 'YouTube', 'www.youtube.com': 'YouTube', 'm.youtube.com': 'YouTube', 'youtu.be': 'YouTube',
}
// Quora Spaces and language sites live on subdomains (<space>.quora.com,
// hi.quora.com) and have no www.quora.com address, so a quote from one could
// never pass (QA rerun3, coordinator decision 2026-12-02). They get the same
// path and query rules as www: a question or post slug, no /profile/, no
// /answer/, only ?share=1. The qr.ae short host stays off the list.
const QUORA_SUBDOMAIN_RE = /^[a-z0-9-]+\.quora\.com$/
export function platformOf(host) {
  return HOSTS[host] || (QUORA_SUBDOMAIN_RE.test(host) ? 'Quora' : undefined)
}
// CLAUDE.md "Competitor Blacklist", as host stems (dots and hyphens removed).
const BLACKLIST = [
  'collegevidya', 'shiksha', 'careers360', 'jaroeducation', 'padhaao', 'admissiondiy',
  'samarthedu', 'kollegeapply', 'pwmedharthi', 'distanceeducationschool',
  'distanceeducation360', 'mbadistanceeducation', 'onlineuniversities', 'collegedekho',
]
export const FIXTURE_MARKER = '_selfTestFixture'

// ── normalisation ─────────────────────────────────────────────────────────
// QA round 2 (audits/qa/2026-12-02-student-voices-premerge-rerun.md) hid a link
// behind a zero-width space, a fee in Devanagari or fullwidth digits and a
// handle behind a fullwidth slash. Every text rule runs on normalise(text):
// NFKC (folds fullwidth digits and slashes, math letters), format characters
// stripped (zero-width space/joiners, word joiner, BOM, soft hyphen, all of
// \p{Cf}), Devanagari digits mapped to 0-9.
//
// Round 4 (rerun2) made the rest structural instead of growing lists one
// character at a time: any digit outside 0-9 left after this fails, any word
// mixing Latin letters with another script fails, the competitor match strips
// combining marks after NFKD, and one slash class covers every lookalike.
const FORMAT_RE = /[­​-‍⁠﻿]|\p{Cf}/gu
export function normalise(s) {
  return String(s)
    .normalize('NFKC')
    .replace(FORMAT_RE, '')
    .replace(/[०-९]/g, d => String(d.charCodeAt(0) - 0x0966))
}

// Any decimal digit that is not 0-9 after normalise(): Bengali, Gujarati,
// Tamil, Arabic-Indic and every other \p{Nd} block.
const FOREIGN_DIGIT_RE = /(?![0-9])\p{Nd}/u

/** Words (letters, marks, digits) holding a Latin letter and a letter of any other script. */
export function mixedScriptWords(s) {
  const words = normalise(s).match(/[\p{L}\p{M}\p{N}_]+/gu) || []
  return words.filter(w => /\p{Script=Latin}/u.test(w) && /(?!\p{Script=Latin})\p{L}/u.test(w))
}

// ── text rules ────────────────────────────────────────────────────────────
// QA round 1 (audits/qa/2026-12-02-student-voices-premerge.md) got a handle
// past with a space ("u /name", "u/ name", "/u /name", "@ name"), a link past
// with a TLD the list did not know (bit.ly), plain-digit fees past ("1,50,000",
// "150000", "1.5lac") and competitor names past in the text. Each pattern below
// tolerates whitespace and casing for that reason.
//
// Every slash lookalike counts as a slash: / \ | ／ ∕ (U+2215) ⁄ (U+2044).
const SL = '[\\/\\\\|\\uFF0F\\u2215\\u2044]'
const HANDLE_RE = new RegExp(`(^|[^a-z0-9])${SL}?\\s*u\\s*${SL}\\s*[a-z0-9_-]+`, 'i')
// A name token holds an underscore or a digit, so ordinary words after
// "user" or "redditor" ("as a user it was", "one redditor said") pass.
const NAME_TOKEN = '[a-z0-9-]*[_0-9][a-z0-9_-]*'
const USER_WORD_RE = new RegExp([
  '\\breddit[\\s_-]*user\\s*[:=]?\\s*[a-z0-9_-]+', // "reddit user x", "Reddit-user x": any token
  '\\busername\\s*[:=]?\\s*[a-z0-9_-]+',             // "username x", "username: x": any token
  '\\buser\\s*[:=]\\s*[a-z0-9_-]+',                  // "user: x": any token
  `\\b(user|redditor)\\s+${NAME_TOKEN}`,             // "user rahul_mba", "redditor rahul_mba"
].join('|'), 'i')
const AT_RE = /@\s*[a-z0-9_.]/i
const EMAIL_RE = /[a-z0-9._%+-]+\s*@\s*[a-z0-9.-]+\.[a-z]{2,}/i
const PHONE_RE = /\+?\d[\d\s().-]{7,}\d/g
// A year range ("2024-2026", "2024 - 26") is not a phone number.
const YEAR_RANGE_RE = /^(19|20)\d{2}\s*[-/.]\s*((19|20)\d{2}|\d{2})$/
// Any scheme or www; any host.tld followed by a path; any host with a common
// or shortener TLD (bit.ly, t.co, goo.gl, rb.gy, wa.me, redd.it, youtu.be).
const URL_RE = new RegExp([
  '(https?:\\/\\/|www\\.)',
  '\\b[a-z0-9-]+(\\.[a-z0-9-]+)*\\.[a-z]{2,}\\/',
  '\\b[a-z0-9-]+\\.(com|in|org|net|edu|co|io|ly|me|gl|gy|it|be|ai|app|info|biz|xyz|tv|us|uk|online|site|link|to|ac\\.in|edu\\.in|co\\.in)\\b',
  '\\b(tinyurl|bitly|shorturl)\\b',
].join('|'), 'i')
// "bit dot ly slash abc", "example dot com".
const SPELLED_URL_RE = /\b[a-z0-9-]+\s*(\(|\[)?\s*dot\s*(\)|\])?\s*(com|in|org|net|edu|co|io|ly|me|gl|gy|it|be|ai|app|info|tv|us|uk|online|site|link|to)\b/i
// Dot lookalikes for the URL test: "[.]", "(.)", ideographic and halfwidth stops.
const DOT_LOOKALIKE_RE = /\s*[\[(]\s*\.\s*[\])]\s*|[。｡．]/g
// Degree abbreviations are programme names, not domains: B.Com, M.Com, B.Sc,
// M.Sc, B.Tech, M.Tech, B.Ed, M.Ed, B.A, M.A, B.Des, B.Arch, B.Pharm, Ph.D,
// M.Phil, LL.B, LL.M. Removed for the URL test only, and never when a slash or
// a letter follows its final dot ("b.com/abc" and "B.A.com" still fail).
const DEGREE_RE = /\b(?:[BM]\s?\.\s?(?:Com|Sc|Tech|Ed|A|Des|Arch|Pharm|Lib|Voc|Ba)|Ph\s?\.\s?D|M\s?\.\s?Phil|LL\s?\.\s?[BM])\b\.?(?!\.?[a-z]|\s*\/)/gi
const FEE_SIGN_RE = /₹|\bRs\.?(?=\s|\d|$)|\bINR\b|(?:\b|(?<=\d))(lakhs?|lacs?|lkh|crores?|karod|karor)\b/i
// Hindi: lakh, lakhs, crore, thousand (both spellings), rupee/rupees.
const FEE_HINDI_RE = /लाख|करोड|हज़?ार|रुपय|रुपए|रुपये/
// Romanised "thousand": always a money word in a short forum quote.
const FEE_HAZAR_RE = /\b(hazaa?r|hajaa?r|hazzar)\b/i
// Number words, English and romanised Hindi.
const NUMBER_WORDS = 'one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|fifteen|twenty|twenty[\\s-]?five|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|half|ek|do|teen|char|paanch|panch|das|bees|pachis|tees|chalis|pachas|pachaas|saath|sattar|assi|nabbe|sau|dedh|dhai|dhaai'
// "50 thousand", "fifty thousand".
const FEE_THOUSAND_RE = new RegExp(`(\\d|\\b(${NUMBER_WORDS}))\\s*(thousand|k)\\b`, 'i')
// Rupee words next to any number, digit or word, anywhere in the quote.
const RUPEE_WORD_RE = /\b(rupees?|rupaye|rupaiye|rupaiya|rupiya|rupye|rs)\b/i
const ANY_NUMBER_RE = new RegExp(`\\d|\\b(${NUMBER_WORDS}|thousand|lakhs?|crores?)\\b`, 'i')
// Any k / L / lakh figure, fee word or not ("80k", "1.2L", "2 lac").
const FEE_UNIT_RE = /\d(\.\d+)?\s*(k|l|lakhs?|lacs?|lkh)\b/i
// Grouped amounts, Indian or western ("1,50,000", "150,000").
const FEE_GROUPED_RE = /\d{1,3}(,\d{2,3})+\b/
const FEE_WORD_RE = /\b(fees?|cost|costs|costing|price|priced|paid|pay|paying|emi|charges?|tuition|rupees?|total|per\s+(sem|semester|year|month))\b/i
const DASH_RE = /[–—]/

/**
 * A rupee-like amount of 4 or more digits. A bare 4-digit year (1990 to 2039)
 * is allowed unless the text also carries a fee word, so "joined in 2024"
 * passes and "paid 2024 per month" does not.
 */
function hasAmount(text) {
  // Year ranges beside "batch" ("2023-2025 batch", "2024-26 batch", "batch of
  // 2023-25") name a cohort: both years in the range are skipped below.
  const cohort = []
  const rangeStarts = new Set()
  for (const r of text.matchAll(YEAR_RANGE_IN_TEXT_RE)) {
    rangeStarts.add(r.index)
    if (batchYear(text, r.index, r[0].length)) cohort.push([r.index, r.index + r[0].length])
  }
  // \d+(?:,\d+)* rather than \d[\d,]*: a comma after a year ("Joined in 2024,
  // exams were fair.") is punctuation, not digit grouping (QA rerun4).
  for (const m of text.matchAll(/\d+(?:,\d+)*/g)) {
    const digits = m[0].replace(/,/g, '')
    if (digits.length < 4) continue
    if (cohort.some(([a, b]) => m.index >= a && m.index < b)) continue
    const isYear = digits.length === 4 && !m[0].includes(',') && Number(digits) >= 1990 && Number(digits) <= 2039
    if (isYear && !FEE_WORD_RE.test(text)) continue
    // The first year of a range is judged as the whole range (above), so "batch
    // of 2023-25 per month" cannot pass on the 2023 alone.
    if (isYear && !rangeStarts.has(m.index) && batchYear(text, m.index, m[0].length)) continue
    return true
  }
  return false
}

// A year next to "batch" names a cohort, not an amount, even when the quote
// also says "paid" or "fees" ("Paid for the 2024 batch", "batch of 2024",
// "Jan 2025 batch"). Coordinator decision 2026-12-02 (QA rerun3). A year with
// a currency or amount word directly beside it still counts as an amount:
// "paid 2024", "Rs 2024", "2024 rupees", "2024 per month". Round 6 extends
// this to a year range written as one unit (2023-2025, 2024-26, 2023/25).
const YEAR_RANGE_IN_TEXT_RE = /\b(?:199\d|20[0-3]\d)\s*[-/]\s*(?:199\d|20[0-3]\d|\d{2})\b/g
const AMOUNT_BEFORE_RE = /(\b(paid|pay|paying|pays|fees?|cost|costs|price|emi|charged?|rs\.?|inr|rupees?)|₹)\s*$/i
const AMOUNT_AFTER_RE = /^\s*(rupees?\b|rupaye\b|rs\b|inr\b|\/-|per\b|a\s+(month|year|sem|semester)\b|k\b|l\b|lakhs?\b|lacs?\b|thousand\b|only\b)/i
function batchYear(text, idx, len) {
  const before = text.slice(0, idx)
  const after = text.slice(idx + len)
  if (AMOUNT_BEFORE_RE.test(before) || AMOUNT_AFTER_RE.test(after)) return false
  return /^\s+batch\b/i.test(after) || /\bbatch\s+(of\s+)?$/i.test(before)
}

function hasPhone(text) {
  for (const m of text.matchAll(PHONE_RE)) {
    if (m[0].replace(/\D/g, '').length < 8) continue
    if (YEAR_RANGE_RE.test(m[0].trim())) continue
    return true
  }
  return false
}

function hasFeeInWords(text) {
  return FEE_HAZAR_RE.test(text) || FEE_THOUSAND_RE.test(text) || (RUPEE_WORD_RE.test(text) && ANY_NUMBER_RE.test(text.replace(RUPEE_WORD_RE, ' ')))
}

// Latin lookalikes from Cyrillic and Greek, plus Latin letters with no
// decomposition (dotless i), folded before the competitor match. A word that
// mixes scripts fails on its own (mixedScriptWords), so this map is a second
// line, not the only one.
const HOMOGLYPHS = {
  'а': 'a', 'в': 'b', 'с': 'c', 'ԁ': 'd', 'е': 'e', 'ё': 'e', 'һ': 'h', 'н': 'h', 'і': 'i', 'ї': 'i', 'ј': 'j',
  'к': 'k', 'ӏ': 'l', 'м': 'm', 'о': 'o', 'р': 'p', 'ԛ': 'q', 'ѕ': 's', 'т': 't', 'у': 'y', 'х': 'x', 'ԝ': 'w', 'ү': 'y',
  'α': 'a', 'β': 'b', 'ε': 'e', 'η': 'n', 'ι': 'i', 'κ': 'k', 'ν': 'v', 'ο': 'o', 'ρ': 'p', 'τ': 't', 'υ': 'u', 'χ': 'x',
  'γ': 'y', 'ω': 'w', 'ϲ': 'c', 'ϳ': 'j', 'օ': 'o', 'ս': 'u', 'ı': 'i', 'ȷ': 'j', 'ł': 'l', 'ø': 'o', 'đ': 'd', 'ħ': 'h',
}
function foldHomoglyphs(s) {
  return normalise(s)
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^\x00-\x7F]/g, c => HOMOGLYPHS[c] ?? c)
}
const flatten = s => s.replace(/[^a-z0-9]/g, '')
// Digit lookalikes: 0 as o, 1 as l or i. Applied to both sides, so
// "careers360" still matches itself.
const digitFolds = s => [s, s.replace(/0/g, 'o').replace(/1/g, 'l'), s.replace(/0/g, 'o').replace(/1/g, 'i')]

/**
 * Competitor stems found in a string, matched after normalisation, NFKD with
 * combining marks stripped, homoglyph and digit folding, with case, spaces and
 * punctuation removed.
 */
export function competitorIn(s) {
  const flat = flatten(foldHomoglyphs(s))
  const variants = digitFolds(flat)
  return BLACKLIST.filter(b => {
    const stems = digitFolds(b)
    return variants.some(v => stems.some(st => v.includes(st)))
  })
}

export function textProblems(raw) {
  const out = []
  if (typeof raw !== 'string' || !raw.trim()) return ['text is empty']
  const text = normalise(raw)
  const words = text.trim().split(/\s+/).length
  if (words > MAX_WORDS) out.push(`text has ${words} words (max ${MAX_WORDS})`)
  if (FOREIGN_DIGIT_RE.test(text)) out.push('text contains a digit outside 0-9 (fee or phone in another script)')
  const mixed = mixedScriptWords(text)
  if (mixed.length) out.push(`text has a word mixing Latin with another script (${mixed.join(', ')})`)
  if (HANDLE_RE.test(text)) out.push('text contains a u/ handle')
  if (USER_WORD_RE.test(text)) out.push('text names a user ("user <name>")')
  if (EMAIL_RE.test(text)) out.push('text contains an email address')
  else if (AT_RE.test(text)) out.push('text contains an @ handle')
  if (hasPhone(text)) out.push('text contains a phone number')
  const urlText = text.replace(DOT_LOOKALIKE_RE, '.').replace(DEGREE_RE, ' ')
  if (URL_RE.test(urlText) || SPELLED_URL_RE.test(urlText)) out.push('text contains a URL or domain')
  if (FEE_SIGN_RE.test(text) || FEE_HINDI_RE.test(text)) out.push('text contains a fee figure (rupee sign, Rs, INR, lakh, lac or crore)')
  else if (FEE_UNIT_RE.test(text)) out.push('text contains a fee figure (number with k, L, lakh or lac)')
  else if (hasFeeInWords(text)) out.push('text contains a fee figure in words (thousand, hazaar, rupees with a number)')
  else if (FEE_GROUPED_RE.test(text) || hasAmount(text)) out.push('text contains a fee figure (amount of 4 or more digits)')
  const comp = competitorIn(text)
  if (comp.length) out.push(`text names a blacklisted competitor (${comp.join(', ')})`)
  if (DASH_RE.test(raw) || DASH_RE.test(text)) out.push('text contains an em or en dash')
  return out
}

// ── url rules ─────────────────────────────────────────────────────────────
// Query keys allowed per platform, each with the shape its value must have.
// Anything else fails: YouTube adds &ab_channel=<channel name> when a link is
// copied from the address bar and ?si=<token> from its Share button (a token
// tied to the sharer); a Quora ?target_type=answer&oid= query reopens the
// answer link the path rule closes (QA rounds 2 and 3).
const T_VALUE = /^(\d+s?|(\d+h)?(\d+m)?(\d+s)?)$/
const ID_VALUE = /^[A-Za-z0-9_-]+$/
const QUERY_KEYS = {
  YouTube: { v: ID_VALUE, t: T_VALUE, lc: ID_VALUE },
  Reddit: {},
  Quora: { share: /^1$/ },
}

export function urlProblems(url, platform) {
  let u
  try { u = new URL(url) } catch { return ['url does not parse'] }
  const out = []
  if (u.protocol !== 'https:') out.push('url is not https')
  if (u.username || u.password) out.push('url carries userinfo (name@host)')
  if (u.hash) out.push('url has a # fragment')
  const host = u.hostname.toLowerCase()
  const flat = host.replace(/[.-]/g, '')
  const hit = BLACKLIST.find(b => flat.includes(b))
  if (hit) out.push(`url host ${host} is a blacklisted competitor (${hit})`)
  const plat = platformOf(host)
  if (!plat) out.push(`url host ${host} is not on the allowlist`)
  else if (platform && plat !== platform) out.push(`platform "${platform}" does not match host ${host} (${plat})`)
  // Path rules read the decoded path, so /%40name and /user%2Fname are seen
  // as /@name and /user/name.
  let p
  try { p = decodeURIComponent(u.pathname) } catch { out.push('url path does not percent-decode'); p = u.pathname }
  // Profile paths on any allowed host: Reddit /user/ and /u/, Quora /profile/,
  // YouTube /channel/, /c/, /user/ and /@name.
  if (/(^|\/)(u|user|profile|channel|c)\//i.test(p)) out.push('url points at a user profile')
  if (/(^|\/)@/.test(p) || /@/.test(p)) out.push('url points at a user channel')
  // Reddit app share links (/r/<sub>/s/<code>) are a redirect carrying a share
  // id tied to the sharer, not the thread.
  if (plat === 'Reddit' && /\/s\//i.test(p + '/')) out.push('Reddit share link (/s/<code>); open it and copy the thread address from the browser')
  // A Quora answer permalink carries the author's name in its path
  // (/Question/answer/Rahul-Sharma-12), which would put a username in the
  // href. Only the question URL itself is accepted: quora.com/<question-slug>.
  if (plat === 'Quora') {
    if (/\/answers?\//i.test(p + '/')) out.push('Quora answer link carries the author name; use the question URL (quora.com/<question-slug>)')
    else if (!/^\/[^/]+\/?$/.test(p)) out.push('Quora url is not a question URL (quora.com/<question-slug>)')
  }
  const allowed = QUERY_KEYS[plat] || {}
  const badKeys = [], badValues = []
  for (const [k, v] of u.searchParams) {
    if (!Object.prototype.hasOwnProperty.call(allowed, k)) badKeys.push(k)
    else if (!allowed[k].test(v)) badValues.push(`${k}=${v}`)
  }
  if (badKeys.length) out.push(`url query key(s) not allowed for ${plat || host}: ${[...new Set(badKeys)].join(', ')} (allowed: ${Object.keys(allowed).join(', ') || 'none'})`)
  if (badValues.length) out.push(`url query value(s) not allowed: ${badValues.join(', ')}`)
  if (p === '/' || p === '') out.push('url is a home page, not a thread')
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
  if (typeof q.community === 'string' && (HANDLE_RE.test(normalise(q.community)) || USER_WORD_RE.test(normalise(q.community)) || AT_RE.test(normalise(q.community)))) out.push('community names a user, not a forum')
  if (typeof q.community === 'string' && mixedScriptWords(q.community).length) out.push(`community has a word mixing Latin with another script (${mixedScriptWords(q.community).join(', ')})`)
  if (typeof q.community === 'string' && competitorIn(q.community).length) out.push(`community names a blacklisted competitor (${competitorIn(q.community).join(', ')})`)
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
// The component is rendered inside a client component on the profile, so every
// field it receives is serialised into the page's RSC payload. Our own
// positive/negative labels must never reach it (QA round 1, item 3).
const COMPONENT_FIELD_RE = /\bsentiment\b/
export function markupProblems(src, file, { component = true } = {}) {
  const out = []
  src.split(/\r?\n/).forEach((line, i) => {
    const m = MARKUP_RE.exec(line)
    if (m) out.push(`${file}:${i + 1} contains "${m[0]}"`)
    const f = component ? COMPONENT_FIELD_RE.exec(line) : null
    if (f) out.push(`${file}:${i + 1} references "${f[0]}"; pass only the rendered fields to the component`)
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
    // QA round 1 misses, one case each.
    ['text: "u /name" handle', 'u/ handle', one(d => { d.quotes[0].text = 'Ask u /rahul_mba about the exams.' })],
    ['text: "u/ name" handle', 'u/ handle', one(d => { d.quotes[0].text = 'Ask u/ rahul_mba about the exams.' })],
    ['text: "/u /name" handle', 'u/ handle', one(d => { d.quotes[0].text = 'Thanks /u /rahul_mba for the tip.' })],
    ['text: "@ name" handle', '@ handle', one(d => { d.quotes[0].text = 'Ask @ rahul_mba about the exams.' })],
    ['text: bit.ly link', 'URL or domain', one(d => { d.quotes[0].text = 'Notes here bit.ly/3abcXYZ for everyone.' })],
    ['text: bare bit.ly domain', 'URL or domain', one(d => { d.quotes[0].text = 'Shared it on Bit.ly earlier.' })],
    ['text: t.co link', 'URL or domain', one(d => { d.quotes[0].text = 'See t.co/abc for the notes.' })],
    ['text: any host with a path', 'URL or domain', one(d => { d.quotes[0].text = 'Check notes.example.xyz/abc today.' })],
    ['text: website name with domain', 'URL or domain', one(d => { d.quotes[0].text = 'I read about it on someblog.in first.' })],
    ['text: fee "1,50,000"', 'fee figure', one(d => { d.quotes[0].text = 'Fees were 1,50,000 for two years.' })],
    ['text: fee "150,000" without fee word', 'fee figure', one(d => { d.quotes[0].text = 'It came to 150,000 for me.' })],
    ['text: fee "150000"', 'fee figure', one(d => { d.quotes[0].text = 'I paid 150000 fees in total.' })],
    ['text: amount "45000" without fee word', 'fee figure', one(d => { d.quotes[0].text = 'Spent 45000 overall on this.' })],
    ['text: 4-digit amount "9000"', 'fee figure', one(d => { d.quotes[0].text = 'It was 9000 per semester.' })],
    ['text: year-like amount with fee word', 'fee figure', one(d => { d.quotes[0].text = 'I pay 2025 every month.' })],
    ['text: "1.5lac"', 'fee figure', one(d => { d.quotes[0].text = 'Paid 1.5lac overall.' })],
    ['text: "2 lacs"', 'fee figure', one(d => { d.quotes[0].text = 'Around 2 lacs in all.' })],
    ['text: "1.5 Lakhs"', 'fee figure', one(d => { d.quotes[0].text = 'It was 1.5 Lakhs overall, worth it.' })],
    ['text: "80k" without fee word', 'fee figure', one(d => { d.quotes[0].text = 'It came to 80k for me.' })],
    ['text: "1.2L" without fee word', 'fee figure', one(d => { d.quotes[0].text = 'Roughly 1.2L in the end.' })],
    ...BLACKLIST.map(b => [`text: competitor "${b}"`, 'blacklisted competitor', one(d => { d.quotes[0].text = `Heard about it on ${b.toUpperCase()} first.` })]),
    ['text: competitor with spaces "College Vidya"', 'blacklisted competitor', one(d => { d.quotes[0].text = 'Got my counsellor through College Vidya, regret it.' })],
    ['text: competitor with spaces "Careers 360"', 'blacklisted competitor', one(d => { d.quotes[0].text = 'Careers 360 said it was fine.' })],
    ['community: competitor', 'community names a blacklisted competitor', one(d => { d.quotes[0].community = 'Shiksha Q&A' })],
    ['url: Reddit /u/ profile', 'user profile', one(d => { d.quotes[0].url = 'https://www.reddit.com/u/someone/' })],
    ['url: Quora /profile/', 'user profile', one(d => { d.quotes[0].platform = 'Quora'; d.quotes[0].url = 'https://www.quora.com/profile/Rahul-Sharma-12' })],
    ['url: YouTube /channel/', 'user profile', one(d => { d.quotes[0].platform = 'YouTube'; d.quotes[0].url = 'https://www.youtube.com/channel/UCabcdef123' })],
    ['url: YouTube /c/', 'user profile', one(d => { d.quotes[0].platform = 'YouTube'; d.quotes[0].url = 'https://www.youtube.com/c/rahulmba' })],
    ['url: YouTube /user/', 'user profile', one(d => { d.quotes[0].platform = 'YouTube'; d.quotes[0].url = 'https://www.youtube.com/user/rahulmba' })],
    ['url: YouTube /@name', 'user channel', one(d => { d.quotes[0].platform = 'YouTube'; d.quotes[0].url = 'https://www.youtube.com/@rahulmba' })],
    ['url: Quora answer permalink', 'Quora answer link', one(d => { d.quotes[0].platform = 'Quora'; d.quotes[0].url = 'https://www.quora.com/Is-an-online-MBA-worth-it/answer/Rahul-Sharma-12' })],
    ['url: Quora nested path', 'not a question URL', one(d => { d.quotes[0].platform = 'Quora'; d.quotes[0].url = 'https://www.quora.com/topic/Online-MBA/abc' })],
    // QA round 2 misses, one case each.
    ['text: handle with backslash "u\\name"', 'u/ handle', one(d => { d.quotes[0].text = 'Ask u\\rahul_mba about the exams.' })],
    ['text: handle with fullwidth slash', 'u/ handle', one(d => { d.quotes[0].text = 'Ask u\uFF0Frahul_mba about the exams.' })],
    ['text: "reddit user <name>"', 'names a user', one(d => { d.quotes[0].text = 'Reddit user rahul_mba explained the exam pattern well.' })],
    ['text: "user <name>"', 'names a user', one(d => { d.quotes[0].text = 'As user rahul_mba said, exams are easy.' })],
    ['text: link behind a zero-width space', 'URL or domain', one(d => { d.quotes[0].text = 'Notes at bit\u200B.ly/3abcXYZ for everyone.' })],
    ['text: scheme behind a zero-width space', 'URL or domain', one(d => { d.quotes[0].text = 'See https\u200B://example.org/notes for notes.' })],
    ['text: link behind a soft hyphen and word joiner', 'URL or domain', one(d => { d.quotes[0].text = 'Notes at bit\u00AD\u2060.ly/3abcXYZ today.' })],
    ['text: spelled-out link "bit dot ly"', 'URL or domain', one(d => { d.quotes[0].text = 'Notes at bit dot ly slash abc123 for all.' })],
    ['text: Devanagari digits "1,50,000"', 'fee figure', one(d => { d.quotes[0].text = 'Fees were \u0967,\u096B\u0966,\u0966\u0966\u0966 for two years.' })],
    ['text: Devanagari digits with lakh', 'fee figure', one(d => { d.quotes[0].text = 'Total \u0967.\u096B \u0932\u093E\u0916 for the course.' })],
    ['text: Hindi lakh with ASCII digits', 'fee figure', one(d => { d.quotes[0].text = 'Total 1.5 \u0932\u093E\u0916 for the course.' })],
    ['text: Hindi crore', 'fee figure', one(d => { d.quotes[0].text = 'Not worth a \u0915\u0930\u094B\u0921\u093C of anything.' })],
    ['text: Hindi thousand (nukta)', 'fee figure', one(d => { d.quotes[0].text = 'Fifty \u0939\u091C\u093C\u093E\u0930 per semester felt steep.' })],
    ['text: Hindi thousand (no nukta)', 'fee figure', one(d => { d.quotes[0].text = 'Fifty \u0939\u091C\u093E\u0930 per semester felt steep.' })],
    ['text: fullwidth digits', 'fee figure', one(d => { d.quotes[0].text = 'Fees were \uFF11\uFF15\uFF10\uFF10\uFF10\uFF10 in total.' })],
    ['text: Cyrillic i in a competitor name', 'blacklisted competitor', one(d => { d.quotes[0].text = 'Sh\u0456ksha reviews said it was fine.' })],
    ['text: Cyrillic o in a competitor name', 'blacklisted competitor', one(d => { d.quotes[0].text = 'Found it on CollegeDekh\u043E, regret it.' })],
    ['text: Greek omicron in a competitor name', 'blacklisted competitor', one(d => { d.quotes[0].text = 'Found it on C\u03BFllegeDekho, regret it.' })],
    ['text: zero for o in a competitor name', 'blacklisted competitor', one(d => { d.quotes[0].text = 'Got a counsellor via C0llegeVidya, regret it.' })],
    ['text: one for l in a competitor name', 'blacklisted competitor', one(d => { d.quotes[0].text = 'Got a counsellor via Co11egeVidya, regret it.' })],
    ['text: one for i in a competitor name', 'blacklisted competitor', one(d => { d.quotes[0].text = 'Sh1ksha reviews said it was fine.' })],
    ['text: zero-width space inside a competitor name', 'blacklisted competitor', one(d => { d.quotes[0].text = 'Found it on Coll\u200BegeDekho, regret it.' })],
    ['community: "reddit user <name>"', 'community names a user', one(d => { d.quotes[0].community = 'reddit user rahul_mba' })],
    ['url: userinfo', 'userinfo', one(d => { d.quotes[0].url = 'https://rahul@www.reddit.com/r/Indian_Academia/comments/selftest01/fixture_thread/' })],
    ['url: YouTube ab_channel', 'query key(s) not allowed', one(d => { d.quotes[4].url = 'https://www.youtube.com/watch?v=selftest04&ab_channel=RahulMBA' })],
    ['url: Reddit query with a name', 'query key(s) not allowed', one(d => { d.quotes[0].url = 'https://www.reddit.com/r/Indian_Academia/comments/selftest01/fixture_thread/?utm_name=rahul_mba' })],
    ['url: Reddit share query', 'query key(s) not allowed', one(d => { d.quotes[0].url = 'https://www.reddit.com/r/Indian_Academia/comments/selftest01/fixture_thread/?utm_source=share' })],
    ['url: Quora target_type and oid', 'query key(s) not allowed', one(d => { d.quotes[2].url = 'https://www.quora.com/Fixture-question-about-online-MBA-selftest02?ch=10&oid=12345&share=abc&target_type=answer' })],
    ['text: degree-like host before a path', 'URL or domain', one(d => { d.quotes[0].text = 'Notes are at b.com/abc for everyone.' })],
    ['text: phone shaped like a year range', 'phone number', one(d => { d.quotes[0].text = 'Call 2024-202-6123 for the notes.' })],
    // QA round 3 (rerun2) misses, one case each.
    ['text: fee "50 thousand"', 'fee figure', one(d => { d.quotes[0].text = 'Paid 50 thousand per semester, not worth it.' })],
    ['text: fee "fifty thousand"', 'fee figure', one(d => { d.quotes[0].text = 'Paid fifty thousand per semester, not worth it.' })],
    ['text: fee "fifty thousand rupees"', 'fee figure', one(d => { d.quotes[0].text = 'Paid fifty thousand rupees per semester, not worth it.' })],
    ['text: fee "75 hazar"', 'fee figure', one(d => { d.quotes[0].text = 'Around 75 hazar per semester for me.' })],
    ['text: fee "pachas hazaar"', 'fee figure', one(d => { d.quotes[0].text = 'Pachas hazaar per semester, not worth it.' })],
    ['text: fee "hajar"', 'fee figure', one(d => { d.quotes[0].text = 'Bees hajar extra for exams.' })],
    ['text: fee "rupaye" with a number word', 'fee figure', one(d => { d.quotes[0].text = 'Do sau rupaye late fine every time.' })],
    ['text: fee "rs" with a number word', 'fee figure', one(d => { d.quotes[0].text = 'Charged rs fifty for every certificate copy.' })],
    ['text: fee "rupees" with a digit', 'fee figure', one(d => { d.quotes[0].text = 'Charged 500 rupees for every certificate copy.' })],
    ['text: fee "two crore" in words', 'fee figure', one(d => { d.quotes[0].text = 'Not worth two crore of anyone money.' })],
    ['text: fee "lakh" in words', 'fee figure', one(d => { d.quotes[0].text = 'Paid one lakh for this, not worth it.' })],
    ['text: "user: <name>"', 'names a user', one(d => { d.quotes[0].text = 'Thanks user: rahul_mba for the notes.' })],
    ['text: "username <name>"', 'names a user', one(d => { d.quotes[0].text = 'Username rahul_mba shared the exam notes.' })],
    ['text: "redditor <name>"', 'names a user', one(d => { d.quotes[0].text = 'Redditor rahul_mba explained the exam pattern.' })],
    ['text: "reddit-user <name>"', 'names a user', one(d => { d.quotes[0].text = 'Reddit-user rahul_mba explained the exam pattern.' })],
    ['text: handle with division slash', 'u/ handle', one(d => { d.quotes[0].text = 'Ask u∕rahul_mba about the exams.' })],
    ['text: handle with fraction slash', 'u/ handle', one(d => { d.quotes[0].text = 'Ask u⁄rahul_mba about the exams.' })],
    ['text: handle with pipe', 'u/ handle', one(d => { d.quotes[0].text = 'Ask u|rahul_mba about the exams.' })],
    ['text: combining acute in a competitor name', 'blacklisted competitor', one(d => { d.quotes[0].text = 'Shíksha reviews said it was fine.' })],
    ['text: precomposed accent in a competitor name', 'blacklisted competitor', one(d => { d.quotes[0].text = 'Found it on Collègedekho, regret it.' })],
    ['text: dotless i in a competitor name', 'blacklisted competitor', one(d => { d.quotes[0].text = 'Shıksha reviews said it was fine.' })],
    ['text: Armenian o in a word (mixed script)', 'mixing Latin with another script', one(d => { d.quotes[0].text = 'Found it on CօllegeDekho, regret it.' })],
    ['text: Cyrillic letter inside a Latin word', 'mixing Latin with another script', one(d => { d.quotes[0].text = 'The clаsses were fine for me.' })],
    ['text: Bengali digits', 'digit outside 0-9', one(d => { d.quotes[0].text = 'Fees were ১,৫০,০০০ for two years.' })],
    ['text: Gujarati digits', 'digit outside 0-9', one(d => { d.quotes[0].text = 'Fees were ૧૫૦૦૦૦ in total.' })],
    ['text: Tamil digits', 'digit outside 0-9', one(d => { d.quotes[0].text = 'Fees were ௧௫௦௦௦௦ in total.' })],
    ['text: Arabic-Indic digits', 'digit outside 0-9', one(d => { d.quotes[0].text = 'Fees were ١٥٠٠٠٠ in total.' })],
    ['text: link "bit[.]ly"', 'URL or domain', one(d => { d.quotes[0].text = 'Notes at bit[.]ly/abc123 for everyone.' })],
    ['text: link with ideographic stop', 'URL or domain', one(d => { d.quotes[0].text = 'Notes at bit。ly/abc123 for everyone.' })],
    ['text: degree strip abuse "B.A.com"', 'URL or domain', one(d => { d.quotes[0].text = 'Notes are on B.A.com for everyone.' })],
    ['community: mixed script', 'community has a word mixing', one(d => { d.quotes[0].community = 'r/Indiаn_Academia' })],
    ['url: # fragment', 'fragment', one(d => { d.quotes[0].url = 'https://www.reddit.com/r/Indian_Academia/comments/selftest01/fixture_thread/#rahul_mba' })],
    ['url: encoded @ in the path', 'user channel', one(d => { d.quotes[4].url = 'https://www.youtube.com/%40RahulMBA' })],
    ['url: encoded slash in a profile path', 'user profile', one(d => { d.quotes[0].url = 'https://www.reddit.com/user%2Frahul_mba/' })],
    ['url: Reddit share link /s/', 'Reddit share link', one(d => { d.quotes[0].url = 'https://www.reddit.com/r/Indian_Academia/s/AbC123xyz' })],
    ['url: YouTube si token', 'query key(s) not allowed', one(d => { d.quotes[4].url = 'https://youtu.be/selftest04?si=Xy9_kLmN0pQrStUv' })],
    ['url: YouTube t value with a name', 'query value(s) not allowed', one(d => { d.quotes[4].url = 'https://www.youtube.com/watch?v=selftest04&t=@rahul' })],
    ['url: Quora share value not 1', 'query value(s) not allowed', one(d => { d.quotes[2].url = 'https://www.quora.com/Fixture-question-about-online-MBA-selftest02?share=RahulSharma' })],
    ['url: uppercase AB_CHANNEL key', 'query key(s) not allowed', one(d => { d.quotes[4].url = 'https://www.youtube.com/watch?v=selftest04&AB_CHANNEL=RahulMBA' })],
    // Round 5 (coordinator decisions on QA rerun3): the boundaries of the new allowances.
    ['url: Quora qr.ae short link', 'not on the allowlist', one(d => { d.quotes[2].url = 'https://qr.ae/pKx7Yz' })],
    ['url: Quora profile on a language subdomain', 'user profile', one(d => { d.quotes[2].url = 'https://hi.quora.com/profile/Rahul-Sharma-123' })],
    ['url: Quora answer on a Space subdomain', 'Quora answer link', one(d => { d.quotes[2].url = 'https://onlineeducationindia.quora.com/Is-Amity-worth-it/answer/Rahul-Sharma-123' })],
    ['url: Quora Space with a query other than share=1', 'query key(s) not allowed', one(d => { d.quotes[2].url = 'https://onlineeducationindia.quora.com/Is-Amity-worth-it?ch=10' })],
    ['url: lookalike host ending in quora.com.<other>', 'not on the allowlist', one(d => { d.quotes[2].url = 'https://hi.quora.com.example.net/Is-Amity-worth-it' })],
    ['url: m.youtube.com with ab_channel', 'query key(s) not allowed', one(d => { d.quotes[4].url = 'https://m.youtube.com/watch?v=selftest04&ab_channel=RahulMBA' })],
    ['url: m.reddit.com profile', 'user profile', one(d => { d.quotes[0].url = 'https://m.reddit.com/user/rahul_mba/' })],
    ['text: "paid 2024" beside batch', 'fee figure', one(d => { d.quotes[0].text = 'We paid 2024 for the batch kit, silly.' })],
    ['text: "2024 rupees" beside batch', 'fee figure', one(d => { d.quotes[0].text = 'Batch kit was 2024 rupees extra.' })],
    ['text: "2024 per month" beside batch', 'fee figure', one(d => { d.quotes[0].text = 'The batch fee is 2024 per month.' })],
    ['text: "Rs 2024 batch"', 'fee figure', one(d => { d.quotes[0].text = 'Rs 2024 batch kit charge, silly.' })],
    ['text: 5-digit number beside batch', 'fee figure', one(d => { d.quotes[0].text = 'Paid 20240 for the batch.' })],
    // Round 6 (QA rerun4): comma after a year, year ranges beside "batch".
    ['text: "1,50,000," with a trailing comma', 'fee figure', one(d => { d.quotes[0].text = 'Fees were 1,50,000, regret it.' })],
    ['text: "150,000," with a trailing comma', 'fee figure', one(d => { d.quotes[0].text = 'It came to 150,000, regret it.' })],
    ['text: "paid 2024-26 per month"', 'fee figure', one(d => { d.quotes[0].text = 'We paid 2024-26 per month for the batch.' })],
    ['text: "Rs 2024-26"', 'fee figure', one(d => { d.quotes[0].text = 'Rs 2024-26 for the batch kit.' })],
    ['text: year range beside "rupees"', 'fee figure', one(d => { d.quotes[0].text = 'Batch fee was 2024-26 rupees.' })],
    ['text: "batch of 2023-25 per month"', 'fee figure', one(d => { d.quotes[0].text = 'Batch of 2023-25 per month, silly.' })],
    ['text: "paid 2023-2025" beside batch', 'fee figure', one(d => { d.quotes[0].text = 'Paid 2023-2025 for the batch kit.' })],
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
  // Over-blocks QA round 2 found, each must pass on the clean fixture. Text
  // cases replace quote 1; url cases replace the quote on that platform.
  const passCases = [
    ['B.Com in text', d => { d.quotes[0].text = 'The B.Com here was fine for my job.' }],
    ['M.Com in text', d => { d.quotes[0].text = 'Their M.Com syllabus felt outdated.' }],
    ['B.Sc and M.Sc in text', d => { d.quotes[0].text = 'Did B.Sc there, now the M.Sc feels fine.' }],
    ['B.Tech and M.Tech in text', d => { d.quotes[0].text = 'After my B.Tech this M.Tech felt light.' }],
    ['B.Ed in text', d => { d.quotes[0].text = 'The B.Ed classes were well paced.' }],
    ['Ph.D in text', d => { d.quotes[0].text = 'Faculty with a Ph.D took most sessions.' }],
    ['lowercase b.com in text', d => { d.quotes[0].text = 'Doing b.com here alongside my job.' }],
    ['year range 2024-2026', d => { d.quotes[0].text = 'Our 2024-2026 batch had decent faculty.' }],
    ['year range 2024 - 26', d => { d.quotes[0].text = 'Our 2024 - 26 batch had decent faculty.' }],
    ['"as a user" without a name', d => { d.quotes[0].text = 'As a user it was fine overall.' }],
    ['youtu.be with ?t=', d => { d.quotes[4].url = 'https://youtu.be/selftest04?t=42' }],
    ['YouTube watch with v, t and lc', d => { d.quotes[4].url = 'https://www.youtube.com/watch?v=selftest04&t=42&lc=UgxAbCdEf' }],
    ['"one redditor said" without a name', d => { d.quotes[0].text = 'One redditor said the exams were easy.' }],
    ['"redditors here agree"', d => { d.quotes[0].text = 'Most redditors here agree support is slow.' }],
    ['B.Com. at a sentence end', d => { d.quotes[0].text = 'I finished my B.Com. Exams were fair.' }],
    ['year range 2025/26', d => { d.quotes[0].text = 'The 2025/26 batch had better mentors.' }],
    ['accented Latin word "cafe" with acute', d => { d.quotes[0].text = 'Felt like café chats, not classes.' }],
    ['Devanagari word beside Latin words', d => { d.quotes[0].text = 'Padhai ठीक thi, exams were fair.' }],
    ['"thousands of students" without a number', d => { d.quotes[0].text = 'Thousands of students in one live class.' }],
    ['YouTube comment link with lc', d => { d.quotes[4].url = 'https://www.youtube.com/watch?v=selftest04&lc=UgxAbCdEf' }],
    ['YouTube t in h/m/s form', d => { d.quotes[4].url = 'https://www.youtube.com/watch?v=selftest04&t=1m30s' }],
    ['Reddit comment permalink', d => { d.quotes[0].url = 'https://www.reddit.com/r/Indian_Academia/comments/selftest01/fixture_thread/abc123/' }],
    ['Quora Space subdomain post', d => { d.quotes[2].url = 'https://onlineeducationindia.quora.com/Is-Amity-Online-worth-it-for-working-professionals' }],
    ['Quora Hindi site hi.quora.com', d => { d.quotes[2].url = 'https://hi.quora.com/kya-amity-online-mba-achha-hai' }],
    ['Quora Hindi site with ?share=1', d => { d.quotes[2].url = 'https://hi.quora.com/kya-amity-online-mba-achha-hai?share=1' }],
    ['YouTube mobile m.youtube.com', d => { d.quotes[4].url = 'https://m.youtube.com/watch?v=selftest04&t=95s' }],
    ['Reddit mobile m.reddit.com thread', d => { d.quotes[0].url = 'https://m.reddit.com/r/Indian_Academia/comments/selftest01/fixture_thread/' }],
    ['"Paid for the 2024 batch" (year + fee word)', d => { d.quotes[0].text = 'Paid for the 2024 batch and I regret it.' }],
    ['"Jan 2025 batch"', d => { d.quotes[0].text = 'Joined the Jan 2025 batch, classes on weekends.' }],
    ['"batch of 2024" with a fee word', d => { d.quotes[0].text = 'Batch of 2024 here, fees felt high.' }],
    ['"2024 batch" with "paid off"', d => { d.quotes[0].text = 'The 2024 batch paid off for most of us.' }],
    ['"Joined in 2024, exams were fair."', d => { d.quotes[0].text = 'Joined in 2024, exams were fair.' }],
    ['"In 2025, support got better."', d => { d.quotes[0].text = 'In 2025, support got better.' }],
    ['"Graduated March 2024, no job help at all."', d => { d.quotes[0].text = 'Graduated March 2024, no job help at all.' }],
    ['"Batch 2024, paid on EMI without issues."', d => { d.quotes[0].text = 'Batch 2024, paid on EMI without issues.' }],
    ['"Paid for the 2023-2025 batch"', d => { d.quotes[0].text = 'Paid for the 2023-2025 batch and regret it.' }],
    ['"Paid for the 2024-26 batch"', d => { d.quotes[0].text = 'Paid for the 2024-26 batch and regret it.' }],
    ['"batch of 2023-25" with a fee word', d => { d.quotes[0].text = 'Batch of 2023-25 here, fees felt high.' }],
    ['Quora question with ?share=1', d => { d.quotes[2].url = 'https://www.quora.com/Fixture-question-about-online-MBA-selftest02?share=1' }],
  ]
  for (const [rule, mut] of passCases) {
    const ps = validate(one(mut), UNIVERSITIES, NOW)
    if (!ps.length) console.log(`  pass  must-pass: ${rule}`)
    else { failed++; console.error(`  FAIL  must-pass: ${rule}: ${ps.join(' | ')}`) }
  }
  const markupCases = [
    ['markup: Review', '<script type="application/ld+json">{"@type":"Review"}</script>'],
    ['markup: AggregateRating', "const s = { '@type': 'AggregateRating' }"],
    ['markup: ratingValue', 'const r = { ratingValue: 4 }'],
    ['markup: sentiment reaching the component', 'quotes.map(q => q.sentiment)'],
  ]
  for (const [rule, src] of markupCases) {
    if (markupProblems(src, 'injected.tsx').length) console.log(`  pass  ${rule}`)
    else { failed++; console.error(`  FAIL  ${rule}: not caught`) }
  }
  const total = cases.length + markupCases.length
  const mustPass = passCases.length
  if (failed) { console.error(`check-student-voices: self-test FAILED (${failed} problem(s))`); process.exit(1) }
  console.log(`check-student-voices: self-test OK (clean fixture passes; ${total} of ${total} injected defects caught; ${mustPass} of ${mustPass} must-pass quotes pass)`)
  process.exit(0)
}

const files = loadDir(DATA_DIR)
const problems = [...parseErrors(files), ...validate(files.filter(f => !f.data.__parseError), UNIVERSITIES, NOW)]
for (const rel of MARKUP_FILES) {
  const p = join(ROOT, rel)
  if (existsSync(p)) problems.push(...markupProblems(readFileSync(p, 'utf8'), rel, { component: rel.startsWith('components/') }))
}
if (problems.length) {
  console.error(`check-student-voices: FAIL. ${problems.length} problem(s):`)
  for (const p of problems) console.error('  ' + p)
  console.error('\n  Pick a different quote rather than editing one. See audits/reviews/INBOX.md.')
  process.exit(1)
}
const nq = files.reduce((n, f) => n + (f.data.quotes?.length || 0), 0)
console.log(`check-student-voices: OK (${files.length} file(s), ${nq} quote(s)${files.length ? '' : '; section renders nothing until data exists'}).`)
