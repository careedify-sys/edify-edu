// Official-site profile sections, from data/university-profiles/<id>.json via
// lib/university-profiles.ts. Two exports:
//   UniversityProfileSections  /universities/{id}, rendered by UniversityPageClient
//   ProgrammeProfileSections   programme hubs, rendered by UniProgramBody
// Both render nothing without data, so a university with no profile file is
// unchanged. No hooks, so a client component can render them from
// server-resolved props. No links: the sources are named as plain-text domains.
import type { ResolvedClaim, ResolvedProgramme, ResolvedUniversityProfile } from '@/lib/university-profiles'

const H2 = 'font-display text-xl font-bold text-navy mb-4'
const P = 'text-ink-2 text-[15px] leading-relaxed mb-4'
const CLAIM_LABEL = 'As stated by the university'

function ClaimList({ items, tone = '#10b981' }: { items: ResolvedClaim[]; tone?: string }) {
  if (!items.length) return null
  return (
    <ul className="space-y-2 m-0 p-0 list-none">
      {items.map(c => (
        <li key={c.text} className="flex items-start gap-2 text-sm text-ink-2 leading-relaxed">
          <span aria-hidden="true" className="shrink-0 mt-[7px] rounded-full" style={{ width: 6, height: 6, background: tone }} />
          <span>
            {c.text}
            {c.universityClaim ? (
              <span className="ml-2 text-[11px] font-semibold uppercase tracking-wide" style={{ color: '#64748b' }}>{CLAIM_LABEL}</span>
            ) : null}
          </span>
        </li>
      ))}
    </ul>
  )
}

export function SourcesNote({ checkedOnText, domains, className = 'text-xs text-ink-3 m-0' }: { checkedOnText: string; domains: string[]; className?: string }) {
  if (!domains.length) return null
  return (
    <p className={className} data-profile-sources="">
      Sources checked on {checkedOnText}: {domains.join(', ')}. Details can change; confirm them with the university before you apply.
    </p>
  )
}

// hasNaacBadge: true only when ApprovalBadges prints a NAAC pill on this page, so
// the recognitions note never points at a grade that is not there (QA 2026-12-02).
export function UniversityProfileSections({ profile: p, name, hasNaacBadge = false }: { profile: ResolvedUniversityProfile; name: string; hasNaacBadge?: boolean }) {
  const showWhy = p.usps.length > 0 || !!p.copy.intro
  return (
    <>
      {showWhy && (
        <section className="card-lg p-6" id="why-choose">
          <h2 className={H2}>Why students choose {name}</h2>
          {p.copy.intro ? <p className={P}>{p.copy.intro}</p> : null}
          {p.copy.usps ? <p className={P}>{p.copy.usps}</p> : null}
          <ClaimList items={p.usps} />
        </section>
      )}

      {p.learning.length > 0 && (
        <section className="card-lg p-6" id="learning-experience">
          <h2 className={H2}>Learning experience</h2>
          {p.copy.learning ? <p className={P}>{p.copy.learning}</p> : null}
          <ClaimList items={p.learning} tone="#f97316" />
        </section>
      )}

      {p.careerSupport.length > 0 && (
        <section className="card-lg p-6" id="career-support">
          <h2 className={H2}>Career and placement support</h2>
          {p.copy.career ? <p className={P}>{p.copy.career}</p> : null}
          <ClaimList items={p.careerSupport} tone="#B8892A" />
          {p.careerSupport.some(c => c.universityClaim) ? (
            <p className="text-xs text-ink-3 mt-4 mb-0">
              Items marked &ldquo;{CLAIM_LABEL}&rdquo; are figures the university publishes about itself. edifyedu.in has not audited them.
            </p>
          ) : null}
        </section>
      )}

      {p.people.length > 0 && (
        <section className="card-lg p-6" id="faculty-leadership">
          <h2 className={H2}>Faculty and leadership</h2>
          {p.copy.faculty ? <p className={P}>{p.copy.faculty}</p> : null}
          <div style={{ overflowX: 'auto' }}>
            <table className="w-full text-sm" style={{ borderCollapse: 'collapse', minWidth: 480 }}>
              <thead>
                <tr>
                  {['Name', 'Designation', 'Qualification'].map(h => (
                    <th key={h} className="text-left font-semibold text-white" style={{ background: '#0f172a', padding: '8px 10px' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {p.people.map(pp => (
                  <tr key={pp.name}>
                    <td className="align-top font-semibold" style={{ padding: '8px 10px', borderBottom: '1px solid #e2e8f0', color: '#0f172a' }}>{pp.name}</td>
                    <td className="align-top text-slate-700" style={{ padding: '8px 10px', borderBottom: '1px solid #e2e8f0' }}>
                      {pp.designation ?? ''}{pp.area ? <span className="block text-xs text-slate-500">{pp.area}</span> : null}
                    </td>
                    <td className="align-top text-slate-700" style={{ padding: '8px 10px', borderBottom: '1px solid #e2e8f0' }}>{pp.qualification ?? ''}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {(p.recognitions.length > 0 || p.partners.length > 0) && (
        <section className="card-lg p-6" id="recognitions-partners">
          <h2 className={H2}>Recognitions and partners</h2>
          <p className={P}>
            As listed on the university&apos;s own website.{hasNaacBadge ? ' Approvals and the NAAC grade are shown from our records at the top of this page.' : ''}
          </p>
          <div className="grid sm:grid-cols-2 gap-6">
            {p.recognitions.length > 0 && (
              <div>
                <h3 className="text-sm font-bold text-navy uppercase tracking-wider mb-3">Recognitions</h3>
                <ul className="space-y-2 m-0 p-0 list-none">
                  {p.recognitions.map(r => (
                    <li key={r.name + (r.value ?? '')} className="text-sm text-ink-2">
                      <span className="font-semibold text-navy">{r.name}</span>{r.value ? `: ${r.value}` : ''}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {p.partners.length > 0 && (
              <div>
                <h3 className="text-sm font-bold text-navy uppercase tracking-wider mb-3">Partners</h3>
                <ul className="space-y-2 m-0 p-0 list-none">
                  {p.partners.map(pt => (
                    <li key={pt.name} className="text-sm text-ink-2">
                      <span className="font-semibold text-navy">{pt.name}</span>{pt.what ? ` (${pt.what})` : ''}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}

      <SourcesNote checkedOnText={p.checkedOnText} domains={p.sourceDomains} className="text-xs text-ink-3 m-0 px-1" />
    </>
  )
}

const HUB_SECTION = 'rounded-xl border border-slate-200 bg-white p-6'
const HUB_H2 = 'text-lg font-bold mb-3'

/**
 * Programme hub sections. `part` places each block next to the hub section it
 * extends: highlights after the approvals, curriculum after the syllabus,
 * career after the placements block. The sources note goes with the last part
 * that has data, so it appears once.
 */
export function ProgrammeProfileSections({ prog, part, program, name, checkedOnText }: {
  prog: ResolvedProgramme
  part: 'highlights' | 'curriculum' | 'career'
  program: string
  name: string
  checkedOnText: string
}) {
  // The programme intro (prog.copy) leads "Programme highlights", so that
  // section renders with the intro alone.
  const has = (k: 'highlights' | 'curriculum' | 'career') =>
    k === 'highlights' ? prog.highlights.length > 0 || !!prog.copy
      : (k === 'curriculum' ? prog.curriculum : prog.careerSupport).length > 0
  const order = (['highlights', 'curriculum', 'career'] as const).filter(has)
  const items = part === 'highlights' ? prog.highlights : part === 'curriculum' ? prog.curriculum : prog.careerSupport
  if (!has(part)) return null
  // No "Online" in the heading: onlinePrefix() withholds it for universities
  // whose delivery mode is unverified (lib/seo/mode-unverified.ts).
  const heading = part === 'highlights'
    ? `${program} programme highlights`
    : part === 'curriculum'
      ? `${program} curriculum notes`
      : `${program} career support from ${name}`
  const sources = order[order.length - 1] === part
    ? <SourcesNote checkedOnText={checkedOnText} domains={prog.sourceDomains} className="text-xs text-slate-500 mt-4 mb-0" />
    : null
  return (
    <section className={HUB_SECTION} id={`programme-${part}`}>
      <h2 className={HUB_H2} style={{ color: '#0B1533' }}>{heading}</h2>
      {part === 'highlights' && prog.copy ? (
        <p className="text-sm text-slate-600 leading-relaxed mb-3">{prog.copy}</p>
      ) : null}
      {part === 'curriculum' ? (
        <p className="text-sm text-slate-600 mb-3">What the university says about how the {program} is taught.</p>
      ) : null}
      <ClaimList items={items} tone={part === 'career' ? '#B8892A' : '#10b981'} />
      {part === 'career' && items.some(c => c.universityClaim) ? (
        <p className="text-xs text-slate-500 mt-3 mb-0">
          Items marked &ldquo;{CLAIM_LABEL}&rdquo; are the university&apos;s own figures. edifyedu.in has not audited them.
        </p>
      ) : null}
      {sources}
    </section>
  )
}
