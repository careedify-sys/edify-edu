import type { University, ProgramDetail } from '@/lib/data'
import { formatSpecList } from '@/lib/data'
import { formatRank, preferForProgram } from '@/lib/highlight'
import { shouldIndexUniversity, programmeModeDoubt } from '@/lib/seo/mode-unverified'
import { debBasis, bodyDebBasis } from '@/lib/seo/deb-basis'
import { mbaDebGap } from '@/lib/seo/mba-deb-gate'
import { isExamCentre, isExamFromHome } from '@/lib/exam-mode'
import { naacDatedGrade } from '@/lib/seo/naac-dated'
import { isSourcedOnlyProgramme } from '@/lib/sourced-only'
import { officialSpecNames } from '@/lib/seo/spec-count-floor'
import { hasNoOnlineMa } from '@/lib/seo/ma-deb-subjects'
import { MA_NO_ONLINE_MA_LINE } from '@/lib/seo/ma-deb-lines'

interface Props {
  u: University
  program: string
  pd: ProgramDetail
  cleanName: string
  spec?: string
  customIntro?: string
}

export default function SectionAbout({ u, program, pd, cleanName, spec, customIntro }: Props) {
  // Mode-unverified universities: every sentence below asserts online delivery
  // ("runs an Online X program", "live and recorded sessions", "entitled for
  // online delivery"). None of that is established for these records, so the
  // section is replaced wholesale rather than patched clause by clause.
  // See MODE_UNVERIFIED_UNIS in lib/seo/should-index.ts.
  // MBA C02: a programme-level doubt (MODE_UNVERIFIED_PROGRAMMES) replaces the
  // section too, with what the register actually shows for that programme.
  // integ merge 2026-12-02: delivery doubt (C04 JSON, below) wins when both apply.
  const doubt = shouldIndexUniversity(u.id) && !bodyDebBasis(u.id, program)?.deliveryUnconfirmed ? programmeModeDoubt(u.id, program) : null
  if (doubt) {
    return (
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-bold mb-4" style={{ color: '#0B1533' }}>
          {cleanName} {program}{spec ? ` in ${spec}` : ''}: What We Can Confirm
        </h2>
        <div className="callout-warning space-y-3 text-[15px] text-slate-600 leading-relaxed">
          <p>
            edifyedu.in cannot confirm that {cleanName} holds UGC-DEB entitlement for this
            {' '}{program} this session. {doubt.register}
          </p>
          <p>
            A missing entry can mean the university did not apply, the list is not yet
            updated, or the entitlement lapsed. It does not by itself mean the programme has closed.
          </p>
          <p>
            Check deb.ugc.ac.in for your admission year and ask {cleanName} for its current
            entitlement in writing before you pay anything.
          </p>
        </div>
      </section>
    )
  }
  if (!shouldIndexUniversity(u.id)) {
    return (
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-bold mb-4" style={{ color: '#0B1533' }}>
          {cleanName} {program}{spec ? ` in ${spec}` : ''}: What We Can Confirm
        </h2>
        <div className="space-y-3 text-[15px] text-slate-600 leading-relaxed">
          <p>
            {cleanName} appears in the UGC Distance Education Bureau recognition list of
            August 2026, which names {program}{spec ? ` in ${spec}` : ''} among its programmes.
            That document records programme names without a delivery mode, so it does not
            establish whether the grant covers Online mode or Open and Distance Learning.
          </p>
          <p>
            The UGC DEB programme register, which does state the mode against each entry,
            does not list {cleanName}, and the university advertises on-campus programmes
            only on its own website. edifyedu.in cannot confirm that this programme runs online.
          </p>
          <p>
            Contact {cleanName} directly and check deb.ugc.ac.in for the position that applies
            to your admission year before you act on anything here.
          </p>
        </div>
      </section>
    )
  }

  // integ QA 2026-12-02: the same treatment for one programme in
  // lib/data/mode-unverified-programmes.json (DBAOU, Devi Ahilya MBA). The
  // status note renders just above this section, so the section restates no
  // fact of its own beyond the NAAC grade, which is the university's.
  if (bodyDebBasis(u.id, program)?.deliveryUnconfirmed) {
    return (
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-bold mb-4" style={{ color: '#0B1533' }}>
          {cleanName} {program}{spec ? ` in ${spec}` : ''}: What We Can Confirm
        </h2>
        <div className="space-y-3 text-[15px] text-slate-600 leading-relaxed">
          {/* MA QA F2 (3 Dec 2026): an MA in MA_NO_ONLINE_MA reaches this branch
              through lib/seo/deb-basis.ts maDebBasis. No status note renders
              above it, so it states the register reading itself. */}
          {program === 'MA' && hasNoOnlineMa(u.id) ? (
            <p>
              {MA_NO_ONLINE_MA_LINE} edifyedu.in cannot confirm that {cleanName} runs
              this {program} online, so this section does not describe its delivery,
              approval or study format.
            </p>
          ) : (
          <p>
            edifyedu.in cannot confirm that {cleanName} runs this {program} online, so this
            section does not describe its delivery, approval or study format. The note above
            sets out what edifyedu.in found.
          </p>
          )}
          <p>
            {u.naac ? `The university holds NAAC ${u.naac} accreditation. ` : ''}Confirm the
            delivery mode and the UGC-DEB entitlement for your admission year in writing before
            you apply.
          </p>
        </div>
      </section>
    )
  }

  const heading = spec
    ? `${cleanName} Online ${program} in ${spec}: Programme Overview`
    : `${cleanName} Online ${program}: Programme Overview`

  // A8: a university not on the UGC-DEB register states its recorded basis.
  const basis = debBasis(u.id)
  // C03 QA F2: an MBA DEB-gated page drops the approval clause and states the gap.
  const debGap = mbaDebGap(u.id, program)
  // MA QA F2 (3 Dec 2026): no university-level DEB claim on an MA hub whose
  // university has no online MA row. bodyDebBasis already returns early above
  // for these (deliveryUnconfirmed); this keeps the clauses below safe if the
  // order of the gates ever changes.
  const maNoOnline = program === 'MA' && hasNoOnlineMa(u.id)

  const isPostgrad = ['MBA', 'MCA', 'M.Com', 'MA', 'MSc'].includes(program)
  const isIT       = ['MCA', 'BCA'].includes(program)
  const yearsText  = pd.duration || (isPostgrad ? '2 years' : '3 years')

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6">
      <h2 className="text-lg font-bold mb-4" style={{ color: '#0B1533' }}>{heading}</h2>
      <div className="space-y-3 text-[15px] text-slate-600 leading-relaxed">
        {spec ? (
          <>
            {program === 'MCA' ? (
              // MCA (P0, 3 Dec 2026): no "accredited NAAC ." when the university has no grade on record.
              <p>
                {cleanName} offers an Online {program} with {spec} specialisation{(() => { const c = [debGap ? '' : basis ? 'run under UGC approval as an Institution of Eminence' : 'approved by UGC DEB', u.naac ? `accredited NAAC ${u.naac}` : ''].filter(Boolean).join(' and '); return c ? `, ${c}` : '' })()}. The {yearsText} program is designed for working professionals and fresh graduates who want to build expertise in {spec.toLowerCase()} without stepping away from work.
              </p>
            ) : program === 'MA' ? (
              // [MA page rules] 2026-12-03: UGC-DEB entitles an MA subject by
              // subject, NAAC prints only when the record has a grade (BRAOU
              // printed "accredited NAAC ."), and no working-professional or
              // live-class claim.
              <p>
                {cleanName} lists an Online MA in {spec}.{u.naac ? ` The university ${naacDatedGrade(u.id, u.naac) ? `was graded NAAC ${naacDatedGrade(u.id, u.naac)}` : `holds NAAC ${u.naac} accreditation`}.` : ''} The {yearsText} programme is studied online. Confirm the class schedule and study mode with the university.
              </p>
            ) : (
            <p>
              {cleanName} offers an Online {program} with {spec} specialisation, {debGap ? '' : `${basis ? 'run under UGC approval as an Institution of Eminence' : 'approved by UGC DEB'} and `}accredited NAAC {u.naac}. The {yearsText} program is designed for working professionals and fresh graduates who want to build expertise in {spec.toLowerCase()} without stepping away from work.
            </p>
            )}
            <p>
              {debGap
                ? debGap.warning
                : basis
                ? basis.sentence
                : program === 'MA'
                ? `UGC-DEB entitles online MA programmes subject by subject and session by session. Check the ${spec} row for your admission year on deb.ugc.ac.in, and confirm in writing that the degree meets the recognition your employer or next university asks for.`
                : program === 'BCA' || program === 'MCA'
                ? 'UGC DEB approval means the degree meets Indian regulatory standards for distance and online education. Confirm in writing that it meets the recognition your employer or next university asks for.'
                : `The degree carries the same institutional weight as an on-campus ${program} and is valid for private sector employers, government recruitment portals, and further postgraduate studies. UGC DEB approval means the degree meets Indian regulatory standards for distance and online education.`}
            </p>
          </>
        ) : (
          <>
            {customIntro ? (
              <p>{customIntro}</p>
            ) : program === 'MA' ? (
              // [MA page rules] 2026-12-03: no MBA career phrase and no live and recorded sessions claim.
              <p>
                {maNoOnline
                  ? `${cleanName} lists an Online ${program}. ${MA_NO_ONLINE_MA_LINE} Confirm the study mode with the university.`
                  : <>{cleanName} runs an Online {program} program{debGap ? '' : ` ${basis ? 'under UGC approval as an Institution of Eminence' : 'recognised by UGC DEB'}`}. The {yearsText} programme is studied online. Confirm the class schedule and study mode with the university.</>}
              </p>
            ) : program === 'BCA' || program === 'MCA' ? (
              // BCA fact fixes E (2 Dec 2026), MCA P0 (3 Dec 2026): no source for live and recorded sessions.
              <p>
                {cleanName} runs an Online {program} program{debGap ? '' : ` ${basis ? 'under UGC approval as an Institution of Eminence' : 'recognised by UGC DEB'}`}, designed for working professionals and fresh graduates aiming for careers in {isIT ? 'software development, data science, and IT management' : 'business management, finance, and leadership'}. The {yearsText} programme is studied online. Confirm the class schedule and study mode with the university.
              </p>
            ) : (
              <p>
                {cleanName} runs an Online {program} program{debGap ? '' : ` ${basis ? 'under UGC approval as an Institution of Eminence' : 'recognised by UGC DEB'}`}, designed for working professionals and fresh graduates aiming for careers in {isIT ? 'software development, data science, and IT management' : 'business management, finance, and leadership'}. The {yearsText} program is delivered through live and recorded sessions on an online platform{program === 'BCA' ? '' : isExamCentre(u) ? ', with end-semester exams taken in person at designated centres' : isExamFromHome(u) ? ', with no mandatory campus visits' : ''}.
              </p>
            )}
            {/* Hub facts 2026-12-02: a grade whose cycle passed our computed date is dated, never "holds" (lib/seo/naac-dated.ts). */}
            {/* [MA page rules] MA takes the BCA form (no "strong institutional credibility" clause). */}
            {isSourcedOnlyProgramme(program) || program === 'MCA' ? (
              <p>
                {u.naac ? (naacDatedGrade(u.id, u.naac) ? `The university was graded NAAC ${naacDatedGrade(u.id, u.naac)}` : `The university holds NAAC ${u.naac} accreditation`) : debGap || maNoOnline ? 'The university has no NAAC grade on record here' : 'The university is UGC-DEB entitled for online delivery'}
                {(() => { const r = formatRank(u, preferForProgram(program)); return r.rank !== null ? `${u.naac && naacDatedGrade(u.id, u.naac) ? '. It holds' : ' and'} a ${r.label} rank` : '' })()}.
                {/* MCA pipeline QA F7 (3 Dec 2026): the PSU line has no source on MCA pages. */}
                {/* MA QA N1 (3 Dec 2026): u.psuEligible is a university flag with no MA source. BCA unchanged. */}
                {u.psuEligible && program !== 'MCA' && program !== 'MA' ? ' The degree is also eligible for PSU recruitment portals.' : ''}
              </p>
            ) : (
              <p>
                {u.naac ? (naacDatedGrade(u.id, u.naac) ? `The university was graded NAAC ${naacDatedGrade(u.id, u.naac)}` : `The university holds NAAC ${u.naac} accreditation`) : debGap ? 'The university has no NAAC grade on record here' : 'The university is UGC-DEB entitled for online delivery'}
                {(() => { const r = formatRank(u, preferForProgram(program)); return r.rank !== null ? `${u.naac && naacDatedGrade(u.id, u.naac) ? '. It holds' : ' and'} a ${r.label} rank` : '' })()}, giving the {program} degree strong institutional credibility with employers.
                {u.psuEligible ? ' The degree is also eligible for PSU recruitment portals.' : ''}
              </p>
            )}
            {pd.specs && pd.specs.length > 0 && (
              <p>
                {/* BCA (P0, 2 Dec 2026): no exam clause above (sources-only exam rule) and no capstone clause here; neither has a BCA source. */}
                {/* [MA page rules] MA: subjects, not specialisations, and no capstone clause. */}
                {program === 'MA' ? 'Subjects listed here for the MA: ' : 'Students choose a specialisation from '}{formatSpecList(officialSpecNames(u.id, program) ? [...officialSpecNames(u.id, program)!] : pd.specs, 4)}{isSourcedOnlyProgramme(program) || program === 'MCA' ? '.' : ', completing the program with an industry project or capstone that reflects their chosen track.'}
              </p>
            )}
          </>
        )}
      </div>
    </section>
  )
}
