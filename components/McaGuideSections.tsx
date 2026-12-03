// McaGuideSections.tsx: sourced MCA guide blocks from data/mca-guides/<id>.json
// (3 Dec 2026, a copy of BcaGuideSections.tsx with MCA headings and
// mca-guide-* ids; a shared component would put BCA markup at risk)
// (lib/mca-guides.ts). Rendered by UniProgramBody (MCA hub) and UniSpecBody
// (MCA spec pages, generic branch) only when a guide file exists; each caller
// asks mcaPartsHaveData() first, so a page without a guide gets no extra
// children at all. Server component, no hooks. No links to university sites:
// sources are named as plain-text domains in the SourcesNote under each block.
import Link from 'next/link'
import type { McaGuideSpec, ResolvedMcaGuide, McaProfileEligibility } from '@/lib/mca-guides'
import { mcaEligibilityNeutralLine } from '@/lib/mca-guides'
import { sourceDomain } from '@/lib/university-profiles'
import { SourcesNote } from './UniversityProfileSections'

const HUB_SECTION = 'rounded-xl border border-slate-200 bg-white p-6'
const HUB_H2 = 'text-lg font-bold mb-3'
const H2_STYLE = { color: '#0B1533' }
const P = 'text-sm text-slate-600 leading-relaxed mb-3'
const NOTE = 'text-xs text-slate-500 mt-4 mb-0'
// Same wording as CLAIM_LABEL in UniversityProfileSections.tsx.
const CLAIM_LABEL = 'As stated by the university'

export type McaGuidePart = 'overview' | 'fit' | 'structure' | 'syllabus' | 'learning' | 'specialisations' | 'eligibility' | 'careers' | 'faqSources' | 'specEntry'

/** True when at least one of the parts would render. Callers use it so a part with no data adds no child. */
export function mcaPartsHaveData(g: ResolvedMcaGuide | null, parts: McaGuidePart[], specEntry?: McaGuideSpec | null): boolean {
  if (!g) return false
  return parts.some(p => p === 'faqSources' ? !!g.faqs : p === 'specEntry' ? !!specEntry : !!g[p])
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

export default function McaGuideSections({ guide: g, parts, cleanName, specLinks = [], specBase = '', spec, specEntry }: {
  guide: ResolvedMcaGuide
  parts: McaGuidePart[]
  cleanName: string
  /** Hub only: the spec pages the hub already links (UniProgramBody specLinks), so a guide entry links to the same URL. */
  specLinks?: { slug: string; name: string }[]
  /** Hub only: /universities/{id}/mca */
  specBase?: string
  /** Spec page only: the page's spec name and its guide entry. */
  spec?: string
  specEntry?: McaGuideSpec | null
}) {
  const date = g.checkedOnText
  const hrefFor = (s: McaGuideSpec): string | null => {
    if (!s.onSite || !specBase) return null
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
              <section key={part} className={HUB_SECTION} id="mca-guide-overview">
                <h2 className={HUB_H2} style={H2_STYLE}>{cleanName} MCA at a glance</h2>
                <p className={P}>{g.overview.text}</p>
                <SourcesNote checkedOnText={date} domains={g.overview.domains} className={NOTE} />
              </section>
            ) : null
          case 'fit':
            return g.fit ? (
              <section key={part} className={HUB_SECTION} id="mca-guide-fit">
                <h2 className={HUB_H2} style={H2_STYLE}>Who the {cleanName} MCA suits</h2>
                <div className="grid sm:grid-cols-2 gap-6">
                  {g.fit.suits.length > 0 && (
                    <div>
                      <h3 className="text-sm font-bold text-green-700 mb-3">It suits you if</h3>
                      <Bullets items={g.fit.suits} tone="#10b981" />
                    </div>
                  )}
                  {g.fit.skip.length > 0 && (
                    <div>
                      <h3 className="text-sm font-bold text-red-700 mb-3">Think twice if</h3>
                      <Bullets items={g.fit.skip} tone="#ef4444" />
                    </div>
                  )}
                </div>
                <p className={NOTE}>Based on the eligibility, structure and syllabus the university publishes.</p>
                <SourcesNote checkedOnText={date} domains={g.fit.domains} className="text-xs text-slate-500 mt-1 mb-0" />
              </section>
            ) : null
          case 'structure':
            return g.structure ? (
              <section key={part} className={HUB_SECTION} id="mca-guide-structure">
                <h2 className={HUB_H2} style={H2_STYLE}>MCA programme structure</h2>
                {g.structure.text ? <p className={P}>{g.structure.text}</p> : null}
                {g.structure.items.length > 0 && (
                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 m-0">
                    {g.structure.items.map(it => (
                      <div key={it.label} className="rounded-lg bg-slate-50 border border-slate-100 px-3 py-2">
                        <dt className="text-[11px] font-bold uppercase tracking-wide text-slate-500">{it.label}</dt>
                        <dd className="text-sm text-slate-800 m-0">{it.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                <SourcesNote checkedOnText={date} domains={g.structure.domains} className={NOTE} />
              </section>
            ) : null
          case 'syllabus':
            return g.syllabus ? (
              <section key={part} className={HUB_SECTION} id="mca-guide-syllabus">
                <h2 className={HUB_H2} style={H2_STYLE}>MCA subjects by semester</h2>
                <p className={P}>The semester-wise subject list the university publishes for the MCA.</p>
                <div className="grid sm:grid-cols-2 gap-4">
                  {g.syllabus.semesters.map(s => (
                    <div key={s.semester} className="rounded-lg border border-slate-100 bg-slate-50 p-4">
                      <h3 className="text-sm font-bold text-slate-700 mb-2">Semester {s.semester}</h3>
                      <ul className="list-disc pl-5 m-0 space-y-1">
                        {s.subjects.map(sub => <li key={sub} className="text-sm text-slate-700">{sub}</li>)}
                      </ul>
                    </div>
                  ))}
                </div>
                <SourcesNote checkedOnText={date} domains={g.syllabus.domains} className={NOTE} />
              </section>
            ) : null
          case 'learning':
            return g.learning ? (
              <section key={part} className={HUB_SECTION} id="mca-guide-learning">
                <h2 className={HUB_H2} style={H2_STYLE}>How the {cleanName} MCA is taught</h2>
                <ClaimTag />
                {g.learning.text ? <p className={P}>{g.learning.text}</p> : null}
                {g.learning.items.length > 0 && <Bullets items={g.learning.items} tone="#f97316" />}
                <SourcesNote checkedOnText={date} domains={g.learning.domains} className={NOTE} />
              </section>
            ) : null
          case 'specialisations':
            return g.specialisations ? (
              <section key={part} className={HUB_SECTION} id="mca-guide-specialisations">
                <h2 className={HUB_H2} style={H2_STYLE}>MCA specialisations explained</h2>
                <div className="space-y-4">
                  {g.specialisations.items.map(s => {
                    const href = hrefFor(s)
                    return (
                      <div key={s.name} className="border-l-2 pl-3" style={{ borderColor: '#f97316' }}>
                        <h3 className="text-sm font-bold text-slate-800 m-0">
                          {href ? <Link href={href} className="no-underline hover:underline" style={{ color: '#0f172a' }}>{s.name}</Link> : s.name}
                        </h3>
                        {s.text ? <p className="text-sm text-slate-600 leading-relaxed mt-1 mb-0">{s.text}</p> : null}
                      </div>
                    )
                  })}
                </div>
                <SourcesNote checkedOnText={date} domains={g.specialisations.domains} className={NOTE} />
              </section>
            ) : null
          case 'eligibility':
            return g.eligibility ? (
              <section key={part} className={`${HUB_SECTION} mt-6`} id="mca-guide-eligibility">
                <h2 className={HUB_H2} style={H2_STYLE}>MCA eligibility as the university prints it</h2>
                <p className={P}>{g.eligibility.text}</p>
                <SourcesNote checkedOnText={date} domains={g.eligibility.domains} className={NOTE} />
              </section>
            ) : null
          case 'careers':
            return g.careers ? (
              <section key={part} className={`${HUB_SECTION} mt-6`} id="mca-guide-careers">
                <h2 className={HUB_H2} style={H2_STYLE}>Careers after the {cleanName} MCA</h2>
                {/* QA 2026-12-02 F2: text and roles are general MCA roles, not outcomes the university claims or promises. */}
                {(g.careers.text || g.careers.roles.length > 0) && (
                  <p className="text-xs text-slate-500 mb-2">{g.careers.rolesFromUniversity ? `Roles ${cleanName} lists for MCA graduates, as stated by the university. They are not placement results or promises.` : 'Roles MCA graduates commonly apply for. They are not placement results or promises.'}</p>
                )}
                {g.careers.text ? <p className={P}>{g.careers.text}</p> : null}
                {g.careers.roles.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {g.careers.roles.map(r => (
                      <span key={r} className="px-2.5 py-1 bg-slate-50 text-slate-700 border border-slate-200 text-xs rounded-full font-medium">{r}</span>
                    ))}
                  </div>
                )}
                {/* MCA final pre-merge QA F5: the flag (validated in lib/mca-guides.ts) marks the university's own role list. */}
                {g.careers.roles.length > 0 && !g.careers.rolesFromUniversity && (
                  <p className="text-xs text-slate-500 -mt-2 mb-4">Roles are general MCA roles, not taken from the university.</p>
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
          case 'specEntry':
            return specEntry && spec ? (
              <section key={part} className={HUB_SECTION} id="mca-guide-spec">
                <h2 className={HUB_H2} style={H2_STYLE}>{spec} in the {cleanName} MCA</h2>
                {specEntry.text ? <p className={P}>{specEntry.text}</p> : <p className={P}>The university lists {specEntry.name} as an MCA specialisation.</p>}
                <SourcesNote checkedOnText={date} domains={[sourceDomain(specEntry.source)].filter((d): d is string => !!d)} className={NOTE} />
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
 * MCA eligibility block (MCA P0 cleanup, 3 Dec 2026, mirroring the BCA one).
 * Every MCA hub and MCA spec page gets one, in the admission slot. Only 3 MCA
 * records carry an unsourced programme eligibility, and u.eligibility is the
 * MBA rule, which has no maths requirement.
 * Order: the guide's sourced eligibility, then the profile's sourced
 * programmes.MCA.eligibility, then a neutral line with no percentage.
 */
export function McaEligibilityBlock({ guide, profile, cleanName }: {
  guide: ResolvedMcaGuide | null
  profile: McaProfileEligibility | null
  cleanName: string
}) {
  const sourced = guide?.eligibility
    ? { text: guide.eligibility.text, domains: guide.eligibility.domains, date: guide.checkedOnText, id: 'mca-guide-eligibility' }
    : profile ? { text: profile.text, domains: profile.domains, date: profile.checkedOnText, id: 'mca-eligibility' } : null
  if (sourced) {
    return (
      <section className={`${HUB_SECTION} mt-6`} id={sourced.id}>
        <h2 className={HUB_H2} style={H2_STYLE}>MCA eligibility as the university prints it</h2>
        <p className={P}>{sourced.text}</p>
        <SourcesNote checkedOnText={sourced.date} domains={sourced.domains} className={NOTE} />
      </section>
    )
  }
  return (
    <section className={`${HUB_SECTION} mt-6`} id="mca-eligibility">
      <h2 className={HUB_H2} style={H2_STYLE}>MCA eligibility</h2>
      <p className={`${P} mb-0`}>{mcaEligibilityNeutralLine(cleanName)}</p>
    </section>
  )
}
