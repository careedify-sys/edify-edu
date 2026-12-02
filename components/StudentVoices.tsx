// components/StudentVoices.tsx
// "What students say online": short comments pasted by hand from public forum
// threads (feat/student-voices, 2026-12-02). Data comes from
// lib/student-voices.ts; the rules Rishi approved are enforced by
// scripts/check-student-voices.mjs.
//
// No hooks and no 'use client', so it renders inside the server hub template
// (UniProgramBody) and inside UniversityPageClient alike.
//
// Deliberately absent: usernames, avatars, star icons, scores and any
// structured-data markup. These are opinions, not ratings, and the page must
// not present them as facts or as an aggregate score.
import type { StudentVoiceView } from '@/lib/student-voices'

export const STUDENT_VOICES_NOTE =
  'Student comments are personal opinions from public forums, shown as posted. edifyedu.in has not verified them. Confirm facts such as fees and approvals with the university.'

interface Props {
  quotes: StudentVoiceView[] | null | undefined
  /** University short name, used only in the lead sentence. */
  name: string
}

export default function StudentVoices({ quotes, name }: Props) {
  if (!quotes || quotes.length === 0) return null
  return (
    <section
      id="student-voices"
      className="rounded-xl border border-border bg-white p-6"
      aria-labelledby="student-voices-heading"
    >
      <h2 id="student-voices-heading" className="font-display text-xl font-bold mb-2" style={{ color: 'var(--navy)' }}>
        What students say online
      </h2>
      <p className="text-sm mb-4" style={{ color: 'var(--ink-3)' }}>
        What students say about {name} in public forum threads, good and bad.
      </p>
      <ul className="flex flex-col gap-3 list-none p-0 m-0">
        {quotes.map(q => (
          <li
            key={`${q.url}|${q.text}`}
            className="rounded-lg p-4"
            style={{ background: 'var(--bg)', borderLeft: '3px solid var(--amber)' }}
          >
            <blockquote className="m-0">
              <p className="text-[15px] leading-relaxed m-0" style={{ color: 'var(--navy)' }}>
                &ldquo;{q.text}&rdquo;
              </p>
            </blockquote>
            <p className="text-xs mt-2 mb-0">
              <a
                href={q.url}
                rel="nofollow ugc noopener noreferrer"
                target="_blank"
                className="underline"
                style={{ color: 'var(--amber-text)' }}
              >
                {q.platform}, {q.community}, {q.posted}
              </a>
            </p>
          </li>
        ))}
      </ul>
      <p className="text-xs mt-4 mb-0" style={{ color: 'var(--ink-3)' }}>
        {STUDENT_VOICES_NOTE}
      </p>
    </section>
  )
}
