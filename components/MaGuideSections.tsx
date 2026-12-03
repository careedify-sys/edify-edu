// MaGuideSections.tsx: sourced MA guide blocks from data/ma-guides/<id>.json
// (lib/ma-guides.ts). Rendered by UniProgramBody (MA hub) and UniSpecBody (MA
// subject pages, generic branch) only when a guide file exists; each caller
// asks maPartsHaveData() first, so a page without a guide gets no extra
// children at all. Modelled on BcaGuideSections. Server component, no hooks.
// No links to university sites: sources are plain-text domains in the
// SourcesNote under each block. Mobile: no fixed widths, every grid is one
// column below the sm breakpoint.
import Link from 'next/link'
import type { MaGuideSubject, ResolvedMaGuide, MaProfileEligibility, MaSyllabus } from '@/lib/ma-guides'
import { maEligibilityNeutralLine, MA_SUBJECT_NOT_DEB_ONLINE_LINE, MA_SUBJECT_DEB_ONLINE_LINE, MA_DEB_SOURCE_DOMAIN } from '@/lib/ma-guides'
import { sourceDomain } from '@/lib/university-profiles'
import { SourcesNote } from './UniversityProfileSections'

const HUB_SECTION = 'rounded-xl border border-slate-200 bg-white p-6'
const HUB_H2 = 'text-lg font-bold mb-3'
const H2_STYLE = { color: '#0B1533' }
const P = 'text-sm text-slate-600 leading-relaxed mb-3'
const NOTE = 'text-xs text-slate-500 mt-4 mb-0'
// Same wording as CLAIM_LABEL in UniversityProfileSections.tsx.
const CLAIM_LABEL = 'As stated by the university'

export type MaGuidePart = 'overview' | 'fit' | 'structure' | 'syllabus' | 'learning' | 'subjects' | 'eligibility' | 'careers' | 'faqSources' | 'subjectEntry'

/** True when at least one of the parts would render. Callers use it so a part with no data adds no child. */
export function maPartsHaveData(g: ResolvedMaGuide | null, parts: MaGuidePart[], subjectEntry?: MaGuideSubject | null): boolean {
  if (!g) return false
  return parts.some(p => p === 'faqSources' ? !!g.faqs : p === 'subjectEntry' ? !!subjectEntry : !!g[p])
}

function Bullets({ items, tone }: { items: string[]; tone: string }) {
  return (
    <ul className="space-y-2 m-0 p-0 list-none">
      {items.map(t => (
        <li key={t} className="flex items-start gap-2 text-sm text-slate-700 leading-relaxed">
          <span aria-hidden="true" className="shrink-0 mt-[7px] rounded-full" style={{ width: 6, height: 6, background: tone }} />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  )
}

function ClaimTag() {
  return <p className="text-[11px] font-semibold uppercase tracking-wide mb-3" style={{ color: '#64748b' }}>{CLAIM_LABEL}</p>
}

function SemesterGrid({ syl }: { syl: MaSyllabus }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {syl.semesters.map(s => (
        <div key={s.semester} className="rounded-lg border border-slate-100 bg-slate-50 p-4 min-w-0">
          <h3 className="text-sm font-bold text-slate-700 mb-2">Semester {s.semester}</h3>
          <ul className="list-disc pl-5 m-0 space-y-1">
            {s.subjects.map(sub => <li key={sub} className="text-sm text-slate-700 break-words">{sub}</li>)}
          </ul>
        </div>
      ))}
    </div>
  )
}

/** The subject's register line: fixed wording, sourced to the register. */
function DebLine({ s }: { s: MaGuideSubject }) {
  return (
    <p className="text-xs text-slate-500 mt-1 mb-0">
      {s.debOnline ? MA_SUBJECT_DEB_ONLINE_LINE : MA_SUBJECT_NOT_DEB_ONLINE_LINE} Source: {MA_DEB_SOURCE_DOMAIN}.
    </p>
  )
}

export default function MaGuideSections({ guide: g, parts, cleanName, specLinks = [], specBase = '', spec, subjectEntry }: {
  guide: ResolvedMaGuide
  parts: MaGuidePart[]
  cleanName: string
  /** Hub only: the subject pages the hub already links (UniProgramBody specLinks), so a guide entry links to the same URL. */
  specLinks?: { slug: string; name: string }[]
  /** Hub only: /universities/{id}/ma */
  specBase?: string
  /** Subject page only: the page's subject name and its guide entry. */
  spec?: string
  subjectEntry?: MaGuideSubject | null
}) {
  const date = g.checkedOnText
  // A subject links only when the hub already links its page and the register
  // shows an online row (a subject with none is noindexed, never linked).
  const hrefFor = (s: MaGuideSubject): string | null => {
    if (!s.onSite || !s.debOnline || !specBase) return null
    const norm = (x: string) => x.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]/g, '')
    const hit = specLinks.find(l => (s.specSlug && l.slug === s.specSlug) || norm(l.name) === norm(s.name))
    return hit ? `${specBase}/${hit.slug}` : null
  }
  return (
    <>
      {parts.map(part => {
        switch (part) {
          case 'overview':
            return g.overview ? (
              <section key={part} className={HUB_SECTION} id="ma-guide-overview">
                <h2 className={HUB_H2} style={H2_STYLE}>{cleanName} MA at a glance</h2>
                <p className={P}>{g.overview.text}</p>
                <SourcesNote checkedOnText={date} domains={g.overview.domains} className={NOTE} />
              </section>
            ) : null
          case 'fit':
            return g.fit ? (
              <section key={part} className={HUB_SECTION} id="ma-guide-fit">
                <h2 className={HUB_H2} style={H2_STYLE}>Who the {cleanName} MA suits</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {g.fit.suits.length > 0 && (
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-green-700 mb-3">It suits you if</h3>
                      <Bullets items={g.fit.suits} tone="#10b981" />
                    </div>
                  )}
                  {g.fit.skip.length > 0 && (
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-red-700 mb-3">Think twice if</h3>
                      <Bullets items={g.fit.skip} tone="#ef4444" />
                    </div>
                  )}
                </div>
                <p className={NOTE}>Based on the eligibility, structure, subjects and syllabus the university publishes.</p>
                <SourcesNote checkedOnText={date} domains={g.fit.domains} className="text-xs text-slate-500 mt-1 mb-0" />
              </section>
            ) : null
          case 'structure':
            return g.structure ? (
              <section key={part} className={HUB_SECTION} id="ma-guide-structure">
                <h2 className={HUB_H2} style={H2_STYLE}>MA programme structure</h2>
                {g.structure.text ? <p className={P}>{g.structure.text}</p> : null}
                {g.structure.items.length > 0 && (
                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 m-0">
                    {g.structure.items.map(it => (
                      <div key={it.label} className="rounded-lg bg-slate-50 border border-slate-100 px-3 py-2 min-w-0">
                        <dt className="text-[11px] font-bold uppercase tracking-wide text-slate-500">{it.label}</dt>
                        <dd className="text-sm text-slate-800 m-0 break-words">{it.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                <SourcesNote checkedOnText={date} domains={g.structure.domains} className={NOTE} />
              </section>
            ) : null
          case 'syllabus':
            return g.syllabus ? (
              <section key={part} className={HUB_SECTION} id="ma-guide-syllabus">
                <h2 className={HUB_H2} style={H2_STYLE}>MA courses by semester</h2>
                <p className={P}>The semester-wise course list the university publishes for the MA.</p>
                <SemesterGrid syl={g.syllabus} />
                <SourcesNote checkedOnText={date} domains={g.syllabus.domains} className={NOTE} />
              </section>
            ) : null
          case 'learning':
            return g.learning ? (
              <section key={part} className={HUB_SECTION} id="ma-guide-learning">
                <h2 className={HUB_H2} style={H2_STYLE}>How the {cleanName} MA is taught</h2>
                <ClaimTag />
                {g.learning.text ? <p className={P}>{g.learning.text}</p> : null}
                {g.learning.items.length > 0 && <Bullets items={g.learning.items} tone="#f97316" />}
                <SourcesNote checkedOnText={date} domains={g.learning.domains} className={NOTE} />
              </section>
            ) : null
          case 'subjects':
            return g.subjects ? (
              <section key={part} className={HUB_SECTION} id="ma-guide-subjects">
                <h2 className={HUB_H2} style={H2_STYLE}>MA subjects offered</h2>
                <div className="space-y-4">
                  {g.subjects.items.map(s => {
                    const href = hrefFor(s)
                    return (
                      <div key={s.name} className="border-l-2 pl-3 min-w-0" style={{ borderColor: s.debOnline ? '#f97316' : '#64748b' }}>
                        <h3 className="text-sm font-bold text-slate-800 m-0 break-words">
                          {href ? <Link href={href} className="no-underline hover:underline" style={{ color: '#0f172a' }}>{s.name}</Link> : s.name}
                        </h3>
                        {s.debOnline && s.text ? <p className="text-sm text-slate-600 leading-relaxed mt-1 mb-0">{s.text}</p> : null}
                        <DebLine s={s} />
                        {s.debOnline && s.syllabus ? (
                          <details className="mt-2">
                            <summary className="text-xs font-semibold cursor-pointer" style={{ color: '#0f172a' }}>{s.name} courses by semester</summary>
                            <div className="mt-3"><SemesterGrid syl={s.syllabus} /></div>
                          </details>
                        ) : null}
                      </div>
                    )
                  })}
                </div>
                <SourcesNote checkedOnText={date} domains={g.subjects.domains} className={NOTE} />
              </section>
            ) : null
          case 'eligibility':
            return g.eligibility ? (
              <section key={part} className={`${HUB_SECTION} mt-6`} id="ma-guide-eligibility">
                <h2 className={HUB_H2} style={H2_STYLE}>MA eligibility as the university prints it</h2>
                <p className={P}>{g.eligibility.text}</p>
                <SourcesNote checkedOnText={date} domains={g.eligibility.domains} className={NOTE} />
              </section>
            ) : null
          case 'careers':
            return g.careers ? (
              <section key={part} className={`${HUB_SECTION} mt-6`} id="ma-guide-careers">
                <h2 className={HUB_H2} style={H2_STYLE}>Careers after the {cleanName} MA</h2>
                {(g.careers.text || g.careers.roles.length > 0) && (
                  <p className="text-xs text-slate-500 mb-2">Roles MA graduates commonly apply for. They are not placement results or promises.</p>
                )}
                {g.careers.text ? <p className={P}>{g.careers.text}</p> : null}
                {g.careers.roles.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {g.careers.roles.map(r => (
                      <span key={r} className="px-2.5 py-1 bg-slate-50 text-slate-700 border border-slate-200 text-xs rounded-full font-medium">{r}</span>
                    ))}
                  </div>
                )}
                {g.careers.roles.length > 0 && (
                  <p className="text-xs text-slate-500 -mt-2 mb-4">Roles are general MA roles, not taken from the university.</p>
                )}
                {g.careers.support.length > 0 && (
                  <>
                    <h3 className="text-sm font-bold text-slate-700 mb-1">Career support</h3>
                    <ClaimTag />
                    <Bullets items={g.careers.support} tone="#B8892A" />
                    <p className="text-xs text-slate-500 mt-3 mb-0">edifyedu.in has not audited these claims.</p>
                  </>
                )}
                <SourcesNote checkedOnText={date} domains={g.careers.domains} className={NOTE} />
              </section>
            ) : null
          case 'faqSources':
            return g.faqs ? (
              <SourcesNote key={part} checkedOnText={date} domains={g.faqs.domains} className="text-xs text-slate-500 mt-3 mb-0 px-1" />
            ) : null
          case 'subjectEntry':
            return subjectEntry && spec ? (
              <section key={part} className={HUB_SECTION} id="ma-guide-subject">
                <h2 className={HUB_H2} style={H2_STYLE}>{spec} in the {cleanName} MA</h2>
                {subjectEntry.debOnline
                  ? (subjectEntry.text ? <p className={P}>{subjectEntry.text}</p> : <p className={P}>The university lists {subjectEntry.name} as an MA subject.</p>)
                  : null}
                <DebLine s={subjectEntry} />
                {subjectEntry.debOnline && subjectEntry.syllabus ? (
                  <div className="mt-4">
                    <h3 className="text-sm font-bold text-slate-700 mb-3">{subjectEntry.name} courses by semester</h3>
                    <SemesterGrid syl={subjectEntry.syllabus} />
                  </div>
                ) : null}
                <SourcesNote
                  checkedOnText={date}
                  domains={Array.from(new Set([sourceDomain(subjectEntry.source), MA_DEB_SOURCE_DOMAIN, ...(subjectEntry.debOnline ? subjectEntry.syllabus?.domains ?? [] : [])].filter((d): d is string => !!d))).sort()}
                  className={NOTE}
                />
              </section>
            ) : null
          default:
            return null
        }
      })}
    </>
  )
}

/**
 * MA eligibility block. Every MA hub and MA subject page gets one, in the
 * admission slot, because u.eligibility is the MBA rule and no MA record in
 * lib/data.ts carries a sourced programme eligibility. Order: the guide's
 * sourced eligibility, then the profile's sourced programmes.MA.eligibility,
 * then a neutral graduation line with no percentage.
 */
export function MaEligibilityBlock({ guide, profile, cleanName }: {
  guide: ResolvedMaGuide | null
  profile: MaProfileEligibility | null
  cleanName: string
}) {
  const sourced = guide?.eligibility
    ? { text: guide.eligibility.text, domains: guide.eligibility.domains, date: guide.checkedOnText, id: 'ma-guide-eligibility' }
    : profile ? { text: profile.text, domains: profile.domains, date: profile.checkedOnText, id: 'ma-eligibility' } : null
  if (sourced) {
    return (
      <section className={`${HUB_SECTION} mt-6`} id={sourced.id}>
        <h2 className={HUB_H2} style={H2_STYLE}>MA eligibility as the university prints it</h2>
        <p className={P}>{sourced.text}</p>
        <SourcesNote checkedOnText={sourced.date} domains={sourced.domains} className={NOTE} />
      </section>
    )
  }
  return (
    <section className={`${HUB_SECTION} mt-6`} id="ma-eligibility">
      <h2 className={HUB_H2} style={H2_STYLE}>MA eligibility</h2>
      <p className={`${P} mb-0`}>{maEligibilityNeutralLine(cleanName)}</p>
    </section>
  )
}
