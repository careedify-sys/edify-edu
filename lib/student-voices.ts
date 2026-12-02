// lib/student-voices.ts
// Server-only loader for "What students say online" (feat/student-voices,
// 2026-12-02). Reads data/student-voices/<universityId>.json at build time,
// the same way lib/data/page-content.ts reads page-content JSON.
//
// The data is pasted by hand from public forum threads (Reddit, Quora,
// YouTube comments) through audits/reviews/INBOX.md. Nothing is scraped:
// Reddit and Quora disallow bots in robots.txt. Every rule Rishi approved
// (15 words or fewer, no usernames, no fees, source and date named, a
// balanced mix of sentiment, allowlisted hosts) is enforced by
// scripts/check-student-voices.mjs in pre-commit, not here.
//
// Returns null when there is no file or no matching quote, so the section
// renders nothing until data exists.
import fs from 'fs'
import path from 'path'

export type StudentVoiceSentiment = 'positive' | 'negative' | 'mixed'

export interface StudentVoice {
  /** Comment text exactly as posted, 15 words or fewer. */
  text: string
  /** e.g. "Reddit", "Quora", "YouTube". */
  platform: string
  /** e.g. "r/Indian_Academia". Never a user profile. */
  community: string
  /** Thread URL on an allowlisted host. */
  url: string
  /** "March 2026": month name and year the comment was posted. */
  monthYear: string
  sentiment: StudentVoiceSentiment
  /** A Program value from lib/data.ts, or "general". */
  programme: string
  /** YYYY-MM-DD the quote was added to the file. */
  addedOn: string
}

const DIR = path.join(process.cwd(), 'data', 'student-voices')
const cache = new Map<string, StudentVoice[] | null>()

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

function monthIndex(monthYear: string): number {
  const m = /^([A-Za-z]+) (\d{4})$/.exec(monthYear.trim())
  if (!m) return 0
  const mi = MONTHS.indexOf(m[1])
  return Number(m[2]) * 12 + (mi < 0 ? 0 : mi)
}

export function getStudentVoices(universityId: string): StudentVoice[] | null {
  if (cache.has(universityId)) return cache.get(universityId)!
  // Ids are lowercase slugs; anything else cannot name a file here.
  if (!/^[a-z0-9-]+$/.test(universityId)) { cache.set(universityId, null); return null }
  const filePath = path.join(DIR, `${universityId}.json`)
  if (!fs.existsSync(filePath)) { cache.set(universityId, null); return null }
  // A file that exists but does not parse fails the build. A silent null here
  // would look exactly like "no data" (the page-content lesson of 2026-09-17).
  const raw = JSON.parse(fs.readFileSync(filePath, 'utf-8')) as { quotes?: StudentVoice[] }
  const quotes = Array.isArray(raw.quotes) ? raw.quotes.slice() : []
  // Newest first; stable for equal months, so file order breaks ties.
  quotes.sort((a, b) => monthIndex(b.monthYear) - monthIndex(a.monthYear))
  const out = quotes.length ? quotes : null
  cache.set(universityId, out)
  return out
}

/**
 * The only fields the section renders. The profile hands these to a client
 * component, so whatever is in here is serialised into the page's RSC payload.
 * Sentiment, programme and addedOn are data for the gate, never for the page
 * (QA round 1, 2026-12-02): our own positive/negative labels stay private.
 */
export interface StudentVoiceView {
  text: string
  platform: string
  community: string
  url: string
  /** "March 2026". */
  posted: string
}

/**
 * Quotes for one view, reduced to the rendered fields. With no programme (the
 * university profile) every quote is returned. With a programme (a hub) only
 * quotes tagged with that programme.
 */
export function getStudentVoicesFor(universityId: string, programme?: string): StudentVoiceView[] | null {
  const all = getStudentVoices(universityId)
  if (!all) return null
  const list = programme ? all.filter(q => q.programme === programme) : all
  return list.length
    ? list.map(q => ({ text: q.text, platform: q.platform, community: q.community, url: q.url, posted: q.monthYear }))
    : null
}
