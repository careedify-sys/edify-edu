// lib/answers/faq-filters.ts
//
// Two filters for the programme hub FAQ (hub template audit, 2026-12-02).
// No imports beyond a type, so client and server code can both use it.
//
// 1. isCounsellorOnlyAnswer. The template FAQ printed questions whose whole
//    answer was "Our counsellor can confirm ...": no fact for the reader, and
//    thin Q&A in FAQPage. An answer is dropped only when EVERY sentence is a
//    counsellor deferral or a "we hold no figure" line. Any sentence that
//    carries a fact keeps the item, so an answer with a fee, a mode or a
//    duration is never touched.
//
// 2. faqTopic. The QuickAnswers sections (lib/answers/hub-answers.ts) render
//    each question as an H2 with its answer, and the FAQ below repeated the
//    same questions in other words ("What does X cost?" beside "What is the
//    total fee of X?"). faqTopic maps a question to the QuickAnswers question
//    it asks, so the hub renders each question once.

import type { QId } from './university-answers'

const NO_FACT_SENTENCE: readonly RegExp[] = [
  /^our counsel+or can confirm\b/i,
  /^(?:talk to|ask|speak to|check with) our counsel+or\b/i,
  /^check the [a-z ]+ with our counsel+or\b/i,
  /^edifyedu\.in does not list a verified emi figure\b/i,
  /^emi options are confirmed once the university publishes\b/i,
]

// A full stop after an initial or a title does not end a sentence. Splitting
// there turned "Our counsellor can confirm ... offered by B.S. Abdur Rahman"
// into two sentences, the second matched no pattern, and 8 counsellor-only
// answers survived (hub template QA A2, 2026-12-02: B.S., Dr., D.Y., O.P.).
// Not splitting can only keep an item, never drop one, so a missed sentence
// end is the safe failure.
const SENTENCE_SPLIT = /(?<!\b(?:[A-Z]|Dr|Mr|Mrs|Ms|Prof|St|Sr|Jr|Ltd|Pvt|Co|No|Nos|Govt|Univ|Inst|Dept|vs|etc)\.)(?<=[.!?])\s+/

/** The answer cut into sentences, abbreviation-safe (exported for the self-test). */
export function splitAnswerSentences(answer: string | undefined): string[] {
  return (answer ?? '').split(SENTENCE_SPLIT).map(s => s.trim()).filter(Boolean)
}

/** True when no sentence of the answer states a fact (see the header). */
export function isCounsellorOnlyAnswer(answer: string | undefined): boolean {
  const sentences = splitAnswerSentences(answer)
  return sentences.length > 0 && sentences.every(s => NO_FACT_SENTENCE.some(r => r.test(s)))
}

// 3. isFirstPersonAnswer. Rishi's counselling anecdotes ("I have not seen a
//    single student I enrolled at Amity Online get placed through it") are his
//    experience, not a published fact about the university. They stay visible
//    on the page as written; FAQPage leaves them out, so structured data does
//    not present an anecdote as the answer about the university.
const FIRST_PERSON = /\bI (?:have|had|was|am|did|do|would|enrolled|saw|see|tell|counsel\w*)\b|\bI've\b|\bI'd\b|\b[Ii]n my experience\b|\bstudents I enrolled\b/

export function isFirstPersonAnswer(answer: string | undefined): boolean {
  return FIRST_PERSON.test(answer ?? '')
}

// Order matters: the first match wins.
const TOPICS: readonly [QId, RegExp][] = [
  ['Q2', /\bworth\b/i],
  ['Q8', /\bsyllabus\b/i],
  ['Q7', /\bexams?\b/i],
  ['Q6', /\beligib/i],
  ['Q5', /\bwhat\b.*\bspeciali[sz]ations\b/i],
  ['Q3', /\bplacements?\b/i],
  ['Q4', /\bvalid\b/i],
  ['Q9', /\b(?:ugc|deb)\b[^?]*\b(?:approv|entitl)|\bapproved for\b/i],
  ['Q1', /\b(?:fees?|cost)\b/i],
]

/** The QuickAnswers question this FAQ question asks, or null. EMI questions are their own topic. */
export function faqTopic(question: string | undefined): QId | null {
  const q = question ?? ''
  if (/\bemi\b/i.test(q)) return null
  for (const [id, re] of TOPICS) if (re.test(q)) return id
  return null
}
