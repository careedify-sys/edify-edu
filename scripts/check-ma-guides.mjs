// scripts/check-ma-guides.mjs
//
// Every file in data/ma-guides/ must pass the validator the pages use
// (validateMaGuide in lib/ma-guides.ts) with ZERO problems. Warnings (a FAQ
// number its cited section does not carry, an eligibility text with no
// graduation rule, text on a subject the register shows no online row for)
// are printed and do not block.
//
// Why this gate exists: the loader is lossy on purpose (a bad item is dropped
// so the page never prints it), and a silent drop hides a bad file. Same
// contract as scripts/check-bca-guides.mjs, plus the MA-only rules:
//   - every subject carries its UGC-DEB register reading { online, row,
//     source }, the source on deb.ugc.ac.in, the row named;
//   - a subject must be in lib/data.ts programDetails.MA.specs unless flagged
//     "notOnSite"; a specSlug must be an MA spec slug;
//   - a subject syllabus never sits beside a top-level syllabus;
//   - verifySheet is audits/verify/<id>-online-ma-2026-12.md or
//     audits/verify/ma/<id>.json, and it exists;
//   - a fixture file never sits in data/ma-guides/.
// Cross-check with lib/seo/ma-deb-subjects.ts (the per-subject noindex gate):
//   - every MA_SUBJECT_NOT_DEB_ONLINE entry names an MA spec slug of a
//     university offering MA, and matches a guide subject with deb.online
//     false when that university has a guide;
//   - every guide subject with deb.online false that has a spec page is listed;
//   - MA_NO_ONLINE_MA ids offer MA and have no guide subject with deb.online true;
//   - the text read of the file (scripts/lib/ma-deb-subjects-text.js, used by
//     the prebuild prune) equals the TS import.
//
// Run:        npx tsx scripts/check-ma-guides.mjs
// Self-test:  npx tsx scripts/check-ma-guides.mjs --self-test (self-test only;
//             a plain run does the self-test first, then the files). Injects
//             one defect per rule into an in-memory copy of
//             scripts/fixtures/ma-guides/university-of-calicut-online.json.
// Wired into: .husky/pre-commit

import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join, resolve, sep } from 'node:path'
import {
  validateMaGuide, maGuideContext, appendMaGuideFaqs, foldProfileForMaGuide,
  maGuideSubjectFor, maGuideFaqsForSubject, maSubjectSyllabusAnswer,
  validateMaProfileEligibility, getMaProfileEligibility, maExamLine, maEligibilityAnswer,
  maEligibilityNeutralLine, maGuideBacksLiveSessions,
} from '../lib/ma-guides.ts'
import { MA_SUBJECT_NOT_DEB_ONLINE, MA_NO_ONLINE_MA, isMaPathNoindexed } from '../lib/seo/ma-deb-subjects.ts'
import { getMaSpecContent } from '../lib/content.ts'
import { getUniversityById, specSlug as libSpecSlug } from '../lib/data.ts'
import maText from './lib/ma-deb-subjects-text.js'

const { parseMaDebSubjects, isMaPathGated } = maText
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const DIR = join(ROOT, 'data', 'ma-guides')
const FIXTURE = join(ROOT, 'scripts', 'fixtures', 'ma-guides', 'university-of-calicut-online.json')
const GATE_TS = join(ROOT, 'lib', 'seo', 'ma-deb-subjects.ts')

/** File-level problems the validator cannot see (where the file sits). */
function fileProblems(raw) {
  return raw?.fixture === true ? [{ path: 'fixture', reason: 'is a development fixture; it must never sit in data/ma-guides/' }] : []
}

/**
 * Cross-check guides against the gate lists. guides: Map id -> validate result.
 * offers(id) -> { offersMa, slugs: string[] } from lib/data.ts.
 */
function crossCheck(guides, subjectsList, noOnline, offers) {
  const problems = []
  for (const [uni, slugs] of Object.entries(subjectsList)) {
    const o = offers(uni)
    if (!o.offersMa) { problems.push(`MA_SUBJECT_NOT_DEB_ONLINE['${uni}']: no lib/data.ts university with 'MA' in u.programs`); continue }
    for (const slug of slugs) {
      if (!o.slugs.includes(slug)) problems.push(`MA_SUBJECT_NOT_DEB_ONLINE['${uni}']: '${slug}' is not an MA spec slug of ${uni} in lib/data.ts (stale entry gates nothing)`)
      const g = guides.get(uni)
      if (g && !g.notDebOnline.some(s => s.specSlug === slug)) problems.push(`MA_SUBJECT_NOT_DEB_ONLINE['${uni}']: '${slug}' has no guide subject with deb.online false in data/ma-guides/${uni}.json`)
    }
  }
  for (const [uni, g] of guides) {
    for (const s of g.notDebOnline) {
      if (s.specSlug && !(subjectsList[uni] ?? []).includes(s.specSlug)) problems.push(`data/ma-guides/${uni}.json: subject "${s.name}" has deb.online false and a spec page; add '${s.specSlug}' to MA_SUBJECT_NOT_DEB_ONLINE['${uni}'] in lib/seo/ma-deb-subjects.ts`)
    }
  }
  for (const uni of noOnline) {
    if (!offers(uni).offersMa) problems.push(`MA_NO_ONLINE_MA: '${uni}' has no 'MA' in lib/data.ts u.programs`)
    const g = guides.get(uni)
    if (g?.guide?.subjects?.items.some(s => s.debOnline)) problems.push(`MA_NO_ONLINE_MA: '${uni}' is listed, but its guide shows a subject with deb.online true`)
  }
  return problems
}

/** The prune's text read of lib/seo/ma-deb-subjects.ts must equal the import. */
function textReadProblems(text, imported, importedNo) {
  let parsed
  try { parsed = parseMaDebSubjects(text) } catch (e) { return [`text read failed: ${e.message}`] }
  const norm = o => JSON.stringify(Object.keys(o).sort().map(k => [k, [...o[k]].sort()]))
  const out = []
  if (norm(parsed.subjects) !== norm(imported)) out.push('MA_SUBJECT_NOT_DEB_ONLINE: the text read (scripts/lib/ma-deb-subjects-text.js) differs from the TS import; keep one university per line')
  if (JSON.stringify([...parsed.noOnline].sort()) !== JSON.stringify([...importedNo].sort())) out.push('MA_NO_ONLINE_MA: the text read differs from the TS import; keep one id per line')
  return out
}

function selfTest() {
  const base = JSON.parse(readFileSync(FIXTURE, 'utf-8'))
  const ctx = {
    offersMa: true,
    specs: ['Political Science', 'Economics', 'History', 'Sociology', 'Arabic Language and Literature'],
    duration: '2 Years',
    eligibility: null,
    allowedDomains: ['cdoe.uoc.ac.in'],
    verifySheetText: 'FIXTURE sheet: official MA page https://cdoe.uoc.ac.in/online-ma and https://learn.uocx.example.org/ma, register https://deb.ugc.ac.in/Home/HEI_Prog_List',
  }
  const clone = () => JSON.parse(JSON.stringify(base))
  const run = (p, c = ctx, id = base.id) => validateMaGuide(p, id, c)
  let failed = 0
  const clean = run(clone())
  if (clean.problems.length || clean.warnings.length) {
    console.error('check-ma-guides --self-test: the clean fixture reported problems:', clean.problems, clean.warnings)
    process.exit(1)
  }
  if (clean.notOnSite.join() !== 'Fixture Elective Subject') { console.error('  notOnSite not reported for the flagged entry:', clean.notOnSite); failed++ }
  if (JSON.stringify(clean.notDebOnline) !== JSON.stringify([{ name: 'Sociology', specSlug: 'sociology' }])) { console.error('  notDebOnline not reported:', clean.notDebOnline); failed++ }

  const S = 'sections'
  const SUB = 'sections.subjects'
  const EMP = /employer/
  const cases = [
    // sources
    ['bad source domain', p => { p[S].overview.sources = ['https://www.examplecolleges.com/calicut-ma'] }, 'sections.overview.sources[0]'],
    ['lookalike domain', p => { p[S].learning.items[0].source = 'https://cdoe.uoc.ac.in.example.net/ma' }, 'sections.learning.items[0]'],
    ['subject source on another domain', p => { p[S].subjects[1].source = 'https://someblog.example.in/ma' }, `${SUB}[1]`],
    ['missing FAQ source', p => { p[S].faqs[0].source = '' }, 'sections.faqs[0]'],
    ['officialDomains entry not in the sheet', p => { p.officialDomains = ['calicut-other.example.org'] }, 'officialDomains[0]'],
    // fee, salary, placement, employer, promises
    ['fee with ₹', p => { p[S].overview.text = 'The MA costs ₹30,000 in total.' }, 'sections.overview.text'],
    ['bare fee per year', p => { p[S].structure.items[2].value = '15,000 per year' }, 'sections.structure.items[2]'],
    ['salary word', p => { p[S].careers.text = 'Graduates earn a good salary.' }, 'sections.careers.text'],
    ['CTC', p => { p[S].careers.support[0].text = 'Offers up to a 6 CTC.' }, 'sections.careers.support[0]'],
    ['LPA in a role', p => { p[S].careers.roles[0] = 'Research assistant (4 LPA)' }, 'sections.careers.roles[0]'],
    ['placement %', p => { p[S].careers.support[0].text = '92% of learners were placed last year.' }, 'sections.careers.support[0]'],
    ['spelled placement percent', p => { p[S].careers.text = 'Ninety percent of learners were placed.' }, 'sections.careers.text'],
    ['employer name in careers text', p => { p[S].careers.text = 'Graduates join NDTV and The Hindu.' }, 'sections.careers.text'],
    ['employer name in a role', p => { p[S].careers.roles[1] = 'Writer at Infosys' }, 'sections.careers.roles[1]'],
    ['hiring partners', p => { p[S].careers.text = 'Hiring partners visit each term.' }, 'sections.careers.text'],
    ['guaranteed', p => { p[S].careers.text = 'A guaranteed interview for every learner.' }, 'sections.careers.text'],
    // ranking / accreditor / url
    ['NAAC', p => { p[S].overview.text = 'The university holds NAAC A+ accreditation.' }, 'sections.overview.text'],
    ['NIRF', p => { p[S].overview.text = 'The university holds a NIRF rank.' }, 'sections.overview.text'],
    ['URL', p => { p[S].overview.text = 'Apply at https://cdoe.uoc.ac.in/online-ma today.' }, 'sections.overview.text'],
    ['bare domain', p => { p[S].faqs[0].a = 'See cdoe.uoc.ac.in for the brochure.' }, 'sections.faqs[0].a'],
    // house style
    ['em dash', p => { p[S].overview.text = 'Four semesters — two years.' }, 'sections.overview.text'],
    ['en dash', p => { p[S].structure.items[2].value = 'Dissertation 2 – 4 credits' }, 'sections.structure.items[2]'],
    ['filler word', p => { p[S].learning.text = 'A seamless learning experience.' }, 'sections.learning.text'],
    ['Furthermore starter', p => { p[S].overview.text = 'The MA runs online. Furthermore, it has four semesters.' }, 'sections.overview.text'],
    ['5-sentence paragraph', p => { p[S].overview.text = 'One. Two. Three. Four. Five.' }, 'sections.overview.text'],
    ['4-sentence subject text', p => { p[S].subjects[0].text = 'One. Two. Three. Four.' }, `${SUB}[0].text`],
    // brand / competitor
    ['old brand Edify', p => { p[S].overview.text = 'Edify compares this MA with others.' }, 'sections.overview.text'],
    ['old brand EdifyEdu', p => { p[S].faqs[1].a = 'EdifyEdu lists the dissertation.' }, 'sections.faqs[1].a'],
    ['competitor Shiksha', p => { p[S].overview.text = 'As listed on Shiksha.' }, 'sections.overview.text'],
    // subjects: lib/data.ts membership
    ['subject not in specs without notOnSite', p => { p[S].subjects.push({ name: 'Quantum Poetry', source: 'https://cdoe.uoc.ac.in/online-ma', deb: { online: true, row: 'r', source: 'https://deb.ugc.ac.in/Home/HEI_Prog_List' } }) }, `${SUB}[4]`],
    ['specSlug unknown', p => { p[S].subjects[0].specSlug = 'economics-hons' }, `${SUB}[0]`],
    ['subject listed twice', p => { p[S].subjects[1].name = 'Economics' }, `${SUB}[1]`],
    // subjects: register reading
    ['deb missing', p => { delete p[S].subjects[0].deb }, `${SUB}[0].deb`],
    ['deb.online not boolean', p => { p[S].subjects[0].deb.online = 'yes' }, `${SUB}[0].deb.online`],
    ['missing deb.row', p => { p[S].subjects[0].deb.row = '' }, `${SUB}[0].deb.row`],
    ['deb.online true with a non-DEB source', p => { p[S].subjects[0].deb.source = 'https://cdoe.uoc.ac.in/online-ma' }, `${SUB}[0].deb.source`],
    ['deb.online false with a non-DEB source', p => { p[S].subjects[2].deb.source = 'https://www.ugc.gov.in/list.pdf' }, `${SUB}[2].deb.source`],
    ['deb source lookalike', p => { p[S].subjects[0].deb.source = 'https://deb.ugc.ac.in.example.com/Home/HEI_Prog_List' }, `${SUB}[0].deb.source`],
    // syllabus
    ['duplicate semester', p => { p[S].subjects[0].syllabus[1].semester = 1 }, `${SUB}[0].syllabus[1]`],
    ['more than 15 subjects in a semester', p => { p[S].subjects[0].syllabus[0].subjects = Array.from({ length: 16 }, (_, i) => `Fixture course ${String.fromCharCode(97 + i)}`) }, `${SUB}[0].syllabus[0]`],
    ['semester out of range', p => { p[S].subjects[0].syllabus[0].semester = 9 }, `${SUB}[0].syllabus[0]`],
    ['syllabus source off-domain', p => { p[S].subjects[0].syllabus[0].source = 'https://www.examplecolleges.com/ma' }, `${SUB}[0].syllabus[0]`],
    ['top-level and subject syllabus together', p => { p[S].syllabus = [{ semester: 1, subjects: ['Fixture common course'], source: 'https://cdoe.uoc.ac.in/online-ma' }] }, `${SUB}[0].syllabus`],
    ['bad course name', p => { p[S].subjects[0].syllabus[0].subjects[0] = 'Ranked course list' }, `${SUB}[0].syllabus[0].subjects[0]`],
    // lib/data.ts duration
    ['duration contradicts lib', p => { p[S].structure.items[0].value = '3 years, 6 semesters' }, 'sections.structure.items[0]'],
    ['duration in text contradicts lib', p => { p[S].structure.text = 'The programme runs over 3 years.' }, 'sections.structure.text'],
    // fit
    ['fit basis missing', p => { delete p[S].fit.suits[0].basis }, 'sections.fit.suits[0]'],
    ['fit basis BCA name', p => { p[S].fit.skip[0].basis = 'specialisations' }, 'sections.fit.skip[0]'],
    ['fit basis names a missing section', p => { p[S].eligibility = null }, 'sections.fit.suits[0]'],
    // faqs
    ['FAQ duplicate', p => { p[S].faqs[1].q = p[S].faqs[0].q }, 'sections.faqs[1]'],
    // file shape
    ['verifySheet missing', p => { delete p.verifySheet }, 'verifySheet'],
    ['verifySheet a BCA sheet', p => { p.verifySheet = 'audits/verify/university-of-calicut-online-online-bca-2026-12.md' }, 'verifySheet'],
    ['id mismatch', p => { p.id = 'another-university-online' }, 'id'],
    ['bad checkedOn', p => { p.checkedOn = '3 Dec 2026' }, 'checkedOn'],
    ['BCA specialisations section', p => { p[S].specialisations = [] }, 'sections.specialisations'],
    ['exam mode with no source', p => { p[S].examMode.source = null }, 'sections.examMode'],
    // employer names outside careers (QA F1, 3 Dec 2026): every rendered string
    ['employer in overview', p => { p[S].overview.text = 'Alumni work at Infosys and TCS.' }, 'sections.overview.text', EMP],
    ['employer in structure text', p => { p[S].structure.text = 'Fixture structure lead with a Deloitte case module.' }, 'sections.structure.text', EMP],
    ['employer in a structure item', p => { p[S].structure.items[2].value = 'Dissertation with Wipro' }, 'sections.structure.items[2]', EMP],
    ['employer in a syllabus course', p => { p[S].subjects[0].syllabus[0].subjects[0] = 'Fixture course: Wipro case studies' }, `${SUB}[0].syllabus[0].subjects[0]`, EMP],
    ['employer in subject text', p => { p[S].subjects[0].text = 'Learners are hired by Deloitte.' }, `${SUB}[0].text`, EMP],
    ['employer in a subject name', p => { p[S].subjects[3].name = 'Infosys Studies' }, `${SUB}[3]`, EMP],
    ['employer in learning text', p => { p[S].learning.text = 'Amazon managers design the course.' }, 'sections.learning.text', EMP],
    ['employer in a learning item', p => { p[S].learning.items[0].text = 'Amazon managers teach the sessions.' }, 'sections.learning.items[0]', EMP],
    ['employer in eligibility', p => { p[S].eligibility.text = "A bachelor's degree; TCS employees get a reserved seat." }, 'sections.eligibility.text', EMP],
    ['employer in exam mode', p => { p[S].examMode.value = 'Proctored exams at Infosys centres' }, 'sections.examMode.value', EMP],
    ['employer in a fit bullet', p => { p[S].fit.suits[0].text = 'Fixture fit line: you want to join Accenture.' }, 'sections.fit.suits[0]', EMP],
    ['recruiter list in careers support', p => { p[S].careers.support[0].text = 'Recruiters such as banks visit the campus.' }, 'sections.careers.support[0]', EMP],
    ['employer in a FAQ question', p => { p[S].faqs[0].q = 'Do graduates join Wipro?' }, 'sections.faqs[0].q', EMP],
    ['employer in a FAQ answer', p => { p[S].faqs[0].a = 'Past students joined Wipro.' }, 'sections.faqs[0].a', EMP],
  ]
  for (const [name, mutate, expectPath, expectReason] of cases) {
    const p = clone()
    mutate(p)
    const { problems } = run(p)
    if (!problems.some(x => x.path === expectPath && (!expectReason || expectReason.test(x.reason)))) {
      console.error(`  MISSED ${name}: expected a problem at ${expectPath}, got ${JSON.stringify(problems)}`)
      failed++
    }
  }
  const ctxCases = [
    ['university without MA', { ...ctx, offersMa: false }, 'id'],
    ['verify sheet file missing', { ...ctx, verifySheetText: null }, 'verifySheet'],
  ]
  for (const [name, c, expectPath] of ctxCases) {
    if (!run(clone(), c).problems.some(x => x.path === expectPath)) { console.error(`  MISSED ${name}`); failed++ }
  }
  // Fixture flag under data/ma-guides (a file-level rule).
  if (!fileProblems(clone()).some(x => x.path === 'fixture') || fileProblems({ ...clone(), fixture: undefined }).length) { console.error('  MISSED fixture flag under data/ma-guides'); failed++ }
  const fileCases = 1

  // Soft warnings.
  const w1 = clone(); w1[S].faqs[0].a = 'Fixture answer: 9 semesters.'
  if (!run(w1).warnings.some(x => x.path === 'sections.faqs[0].a')) { console.error('  MISSED warning: FAQ number not in the cited section'); failed++ }
  const w2 = clone(); w2[S].eligibility.text = 'Fixture eligibility line: a pass in Class 12 from a recognised board.'
  if (!run(w2).warnings.some(x => x.path === 'sections.eligibility.text')) { console.error('  MISSED warning: eligibility names no graduation rule'); failed++ }
  const w3 = clone(); w3[S].subjects[2].text = 'Fixture text on a subject with no online row.'
  const r3 = run(w3)
  if (!r3.warnings.some(x => x.path === `${SUB}[2]`) || r3.guide.subjects.items[2].text !== null) { console.error('  MISSED: text on a deb.online false subject must warn and never render'); failed++ }

  // Controls that must pass.
  const controls = [
    ['regulator source on an item', p => { p[S].structure.items[0].source = 'https://deb.ugc.ac.in/Home/HEI_Prog_List' }],
    ['subdomain of an official domain', p => { p[S].learning.items[0].source = 'https://www.cdoe.uoc.ac.in/online-ma' }],
    ['officialDomains entry backed by the sheet', p => { p.officialDomains = ['learn.uocx.example.org']; p[S].overview.sources = ['https://learn.uocx.example.org/ma'] }],
    ['all sections null', p => { for (const k of Object.keys(p[S])) p[S][k] = null }],
    ['top-level syllabus with no subject syllabus', p => { delete p[S].subjects[0].syllabus; p[S].syllabus = [{ semester: 1, subjects: ['Fixture common course'], source: 'https://cdoe.uoc.ac.in/online-ma' }] }],
    ['verify sheet .md path', p => { p.verifySheet = 'audits/verify/university-of-calicut-online-online-ma-2026-12.md' }],
    ['maximum duration is not the programme length', p => { p[S].structure.items.push({ label: 'Maximum duration', value: '4 years', source: 'https://cdoe.uoc.ac.in/online-ma' }) }],
    ['spec matched by slugified name', p => { p[S].subjects[1].specSlug = 'history' }],
    ['Google Scholar in a role is a tool, not an employer', p => { p[S].careers.roles[0] = 'Research assistant using Google Scholar' }],
    ['deb subdomain path', p => { p[S].subjects[0].deb.source = 'https://deb.ugc.ac.in/Home/HEI_Prog_List?year=2026-27' }],
    // employer rule controls: tool names in course titles and text stay legal
    ['Microsoft Excel in a syllabus course', p => { p[S].subjects[0].syllabus[0].subjects[0] = 'Fixture course: Microsoft Excel for research' }],
    ['Google Scholar and Microsoft Excel in overview', p => { p[S].overview.text = 'Learners use Google Scholar and Microsoft Excel in research methods.' }],
    ['corporate communication in a FAQ', p => { p[S].faqs[1].q = 'Does the fixture MA cover corporate communication?' }],
  ]
  for (const [name, mutate] of controls) {
    const p = clone()
    mutate(p)
    const { problems } = run(p)
    if (problems.length) { console.error(`  FALSE POSITIVE ${name}:`, problems); failed++ }
  }
  // Runtime is lossy: a fee item never reaches the rendered guide.
  const leak = clone(); leak[S].careers.support[0].text = 'Pay ₹5,000 to join the career cell.'
  const lg = run(leak).guide
  if (!lg || lg.careers?.support.some(t => /₹/.test(t))) { console.error('  LEAK: a fee item survived into the rendered guide'); failed++ }

  // Page helpers.
  const guide = run(clone()).guide
  const soc = guide.subjects.items.find(s => s.name === 'Sociology')
  if (!soc || soc.debOnline || soc.text !== null || soc.syllabus !== null) { console.error('  deb.online false subject kept text or syllabus'); failed++ }
  if (maGuideSubjectFor(guide, 'economics', 'Economics')?.name !== 'Economics') { console.error('  maGuideSubjectFor missed by slug'); failed++ }
  if (maGuideSubjectFor(guide, 'history', 'History')?.name !== 'History') { console.error('  maGuideSubjectFor missed by name'); failed++ }
  const fq = clone(); fq[S].faqs.push({ q: 'Is History reading-heavy?', a: 'Fixture answer.', source: 'https://cdoe.uoc.ac.in/online-ma' })
  if (maGuideFaqsForSubject(run(fq).guide, 'Economics').some(f => /History/.test(f.q))) { console.error('  maGuideFaqsForSubject kept another subject\'s FAQ'); failed++ }
  if (!/^.+ lists 2 semesters of courses for the MA in Economics, including Fixture course: microeconomic theory/.test(maSubjectSyllabusAnswer('UOC', 'Economics', maGuideSubjectFor(guide, 'economics', 'Economics')))) { console.error('  maSubjectSyllabusAnswer ignored the subject syllabus'); failed++ }
  if (!/^Ask UOC for the current semester-wise course list/.test(maSubjectSyllabusAnswer('UOC', 'Sociology', soc))) { console.error('  maSubjectSyllabusAnswer not neutral for a deb.online false subject'); failed++ }
  if (!/^Ask UOC/.test(maSubjectSyllabusAnswer('UOC', 'History', maGuideSubjectFor(guide, 'history', 'History')))) { console.error('  maSubjectSyllabusAnswer not neutral without a subject syllabus'); failed++ }
  const merged = appendMaGuideFaqs([{ q: 'How long is the fixture MA', a: 'x' }], guide.faqs.items)
  if (merged.length !== 2) { console.error('  appendMaGuideFaqs did not dedupe on question text:', merged); failed++ }
  const same = [{ q: 'a', a: 'b' }]
  if (appendMaGuideFaqs(same, null) !== same) { console.error('  appendMaGuideFaqs changed the list without a guide'); failed++ }
  const prog = { copy: null, highlights: [], curriculum: [{ text: 'c', universityClaim: false, source: 'https://cdoe.uoc.ac.in/a' }], careerSupport: [{ text: 'd', universityClaim: false, source: 'https://cdoe.uoc.ac.in/b' }], sourceDomains: ['cdoe.uoc.ac.in'] }
  if (foldProfileForMaGuide(prog, guide) !== null) { console.error('  foldProfileForMaGuide kept a profile part the guide replaces'); failed++ }
  if (foldProfileForMaGuide(prog, null) !== prog) { console.error('  foldProfileForMaGuide changed the profile without a guide'); failed++ }
  const u0 = { id: 'university-of-calicut-online' }
  if (maExamLine(u0, guide) !== 'Fixture exam line: term-end examinations at notified centres.') { console.error('  maExamLine ignored the guide exam mode'); failed++ }
  if (/online/i.test(maExamLine({ id: 'no-such-university' }, null))) { console.error('  maExamLine printed a mode without a guide'); failed++ }
  if (!/^Eligibility as UOC publishes it: Fixture eligibility line/.test(maEligibilityAnswer('university-of-calicut-online', 'UOC', guide))) { console.error('  maEligibilityAnswer ignored the guide eligibility'); failed++ }
  const neutral = maEligibilityAnswer('no-such-university', 'X', null)
  if (neutral !== maEligibilityNeutralLine('X') || /\d/.test(neutral) || !/graduation/.test(neutral)) { console.error('  neutral MA eligibility line wrong:', neutral); failed++ }
  if (!maGuideBacksLiveSessions(guide)) { console.error('  maGuideBacksLiveSessions missed "live sessions"'); failed++ }
  const nl = clone(); nl[S].learning.items[1].text = 'Fixture learning item: no live classes, recorded lectures only.'
  if (maGuideBacksLiveSessions(run(nl).guide)) { console.error('  maGuideBacksLiveSessions backed a "no live" guide'); failed++ }
  // MA spec content: no MBA/MCA fallback for any MA subject name in lib/data.ts.
  for (const n of ['English', 'Economics', 'Sociology', 'Psychology', 'Public Administration', 'Journalism & Mass Communication', 'Data Science']) {
    if (getMaSpecContent(n) !== null) { console.error(`  getMaSpecContent returned content for "${n}"`); failed++ }
  }
  // Profile programmes.MA.eligibility.
  const ok = 'https://cdoe.uoc.ac.in/online-ma'
  const doms = ['cdoe.uoc.ac.in']
  const eligBad = [
    ['placeholder NOT FOUND', { value: 'NOT FOUND in page text', source: ok }],
    ['no source', { value: 'A bachelor\'s degree from a recognised university', source: null }],
    ['other domain', { value: 'A bachelor\'s degree from a recognised university', source: 'https://www.examplecolleges.com/uoc' }],
    ['fee in eligibility', { value: 'A degree and a fee of ₹5,000', source: ok }],
  ]
  for (const [name, raw] of eligBad) {
    const r = validateMaProfileEligibility(raw, doms)
    if (!r || !('problem' in r)) { console.error(`  MISSED profile eligibility ${name}:`, r); failed++ }
  }
  // Cross-check with the gate lists (pure, injected).
  const offers = id => id === 'university-of-calicut-online' ? { offersMa: true, slugs: ['economics', 'history', 'sociology'] } : id === 'x-online' ? { offersMa: true, slugs: ['english'] } : { offersMa: false, slugs: [] }
  const gmap = new Map([['university-of-calicut-online', clean]])
  const xc = [
    ['guide subject not online, not listed', crossCheck(gmap, {}, [], offers)],
    ['listed slug the guide shows online', crossCheck(gmap, { 'university-of-calicut-online': ['sociology', 'economics'] }, [], offers)],
    ['listed slug not an MA spec slug', crossCheck(new Map(), { 'university-of-calicut-online': ['quantum'] }, [], offers)],
    ['listed university without MA', crossCheck(new Map(), { 'no-ma-online': ['english'] }, [], offers)],
    ['no-online-MA list with an online guide subject', crossCheck(gmap, { 'university-of-calicut-online': ['sociology'] }, ['university-of-calicut-online'], offers)],
  ]
  for (const [name, probs] of xc) if (!probs.length) { console.error(`  MISSED cross-check: ${name}`); failed++ }
  if (crossCheck(gmap, { 'university-of-calicut-online': ['sociology'] }, [], offers).length) { console.error('  FALSE POSITIVE cross-check on a matching list'); failed++ }
  // Text read used by the prune: CRLF-safe, one line per entry, missing marker throws.
  const sample = "export const MA_SUBJECT_NOT_DEB_ONLINE: Readonly<Record<string, readonly string[]>> = {\n  'x-online': ['english', 'history'],\n}\n\nexport const MA_NO_ONLINE_MA: readonly string[] = [\n  'y-online',\n]\n"
  const pr = parseMaDebSubjects(sample.replace(/\n/g, '\r\n'))
  if (JSON.stringify(pr) !== JSON.stringify({ subjects: { 'x-online': ['english', 'history'] }, noOnline: ['y-online'] })) { console.error('  text read wrong on CRLF:', pr); failed++ }
  if (!isMaPathGated('/universities/x-online/ma/english', pr) || isMaPathGated('/universities/x-online/ma/sociology', pr) || !isMaPathGated('/universities/y-online/ma', pr) || isMaPathGated('/universities/x-online/mba/english', pr)) { console.error('  isMaPathGated wrong'); failed++ }
  let threw = false; try { parseMaDebSubjects(sample.replace('\n}\n', '\n')) } catch { threw = true }
  if (!threw) { console.error('  text read did not fail on a missing end marker'); failed++ }
  if (!textReadProblems(sample, { 'x-online': ['english'] }, ['y-online']).length) { console.error('  MISSED text read differing from the import'); failed++ }
  const xcCount = xc.length + 1

  if (failed) { console.error(`check-ma-guides --self-test: ${failed} rule(s) failed`); process.exit(1) }
  console.log(`check-ma-guides --self-test: ${cases.length + ctxCases.length + fileCases} injected defects caught, 3 warnings raised, ${controls.length} reader-safe controls accepted, fee leak blocked, page helpers OK, ${eligBad.length} bad profile eligibility values refused, ${xcCount} gate cross-checks OK, prune text read OK, clean fixture passes`)
}

function readSheet(rel, id) {
  if (typeof rel !== 'string') return null
  const abs = resolve(ROOT, rel)
  if (!abs.startsWith(resolve(ROOT, 'audits', 'verify') + sep) || !existsSync(abs)) return null
  const parts = [readFileSync(abs, 'utf-8')]
  for (const extra of [join(ROOT, 'audits', 'verify', 'ma', `${id}.json`), join(ROOT, 'audits', 'verify', `${id}-online-ma-2026-12.md`)]) {
    if (extra !== abs && existsSync(extra)) parts.push(readFileSync(extra, 'utf-8'))
  }
  return parts.join('\n')
}

function offersFromData(id) {
  const u = getUniversityById(id)
  return { offersMa: !!u && u.programs.includes('MA'), slugs: (u?.programDetails?.MA?.specs ?? []).map(s => libSpecSlug(s)) }
}

function reportProfileEligibility() {
  const dir = join(ROOT, 'data', 'university-profiles')
  if (!existsSync(dir)) return
  const shown = [], refused = []
  for (const f of readdirSync(dir).filter(x => x.endsWith('.json'))) {
    const id = f.replace(/\.json$/, '')
    let raw
    try { raw = JSON.parse(readFileSync(join(dir, f), 'utf-8')) } catch { continue }
    const progs = raw?.programmes ?? {}
    const key = Object.keys(progs).find(k => k.toLowerCase().replace(/[^a-z0-9]/g, '') === 'ma')
    if (!key || !progs[key]?.eligibility?.value) continue
    if (getMaProfileEligibility(id)) { shown.push(id); continue }
    const r = validateMaProfileEligibility(progs[key].eligibility, maGuideContext(id).allowedDomains)
    refused.push(`${id} (${r && 'problem' in r ? r.problem : 'no checkedOn date'})`)
  }
  console.log(`check-ma-guides: profile MA eligibility printed for ${shown.length} universities; ${refused.length} refused (neutral line instead)${refused.length ? ': ' + refused.join('; ') : ''}`)
}

function main() {
  selfTest()
  if (process.argv.includes('--self-test')) return
  reportProfileEligibility()
  let bad = 0
  // The prune's text read must equal the import, or the sitemap drifts from robots.
  for (const p of textReadProblems(readFileSync(GATE_TS, 'utf-8'), MA_SUBJECT_NOT_DEB_ONLINE, MA_NO_ONLINE_MA)) { console.error(`  lib/seo/ma-deb-subjects.ts: ${p}`); bad++ }
  // Every gated path really answers true in the runtime helper.
  for (const [uni, slugs] of Object.entries(MA_SUBJECT_NOT_DEB_ONLINE)) for (const s of slugs) {
    if (!isMaPathNoindexed(`/universities/${uni}/ma/${s}`)) { console.error(`  isMaPathNoindexed false for ${uni}/${s}`); bad++ }
  }
  const files = existsSync(DIR) ? readdirSync(DIR).filter(f => f.endsWith('.json')) : []
  const guides = new Map()
  for (const f of files) {
    const id = f.replace(/\.json$/, '')
    let raw
    try { raw = JSON.parse(readFileSync(join(DIR, f), 'utf-8')) } catch (e) {
      console.error(`  ${f}: not valid JSON: ${e.message}`); bad++; continue
    }
    const fp = fileProblems(raw)
    if (fp.length) { for (const p of fp) console.error(`  ${f}: ${p.reason}`); bad++; continue }
    const ctx = { ...maGuideContext(id), verifySheetText: readSheet(raw?.verifySheet, id) }
    const res = validateMaGuide(raw, id, ctx)
    guides.set(id, res)
    for (const w of res.warnings) console.warn(`  ${f}: WARNING ${w.path}: ${w.reason}`)
    if (res.notOnSite.length) console.log(`  ${f}: notOnSite (text only, no link): ${res.notOnSite.join(', ')}`)
    if (res.notDebOnline.length) console.log(`  ${f}: no online DEB row (fixed line, no link): ${res.notDebOnline.map(s => s.name).join(', ')}`)
    if (res.problems.length) {
      bad++
      console.error(`  ${f}: ${res.problems.length} problem(s)`)
      for (const p of res.problems) console.error(`    ${p.path}: ${p.reason}`)
    }
  }
  const xc = crossCheck(guides, MA_SUBJECT_NOT_DEB_ONLINE, MA_NO_ONLINE_MA, offersFromData)
  for (const p of xc) console.error(`  ${p}`)
  bad += xc.length
  if (bad) {
    console.error(`check-ma-guides: ${bad} problem group(s) across ${files.length} file(s) and the gate lists. Fix the data; never loosen the rules.`)
    process.exit(1)
  }
  console.log(`check-ma-guides: ${files.length} file(s) clean; gate lists consistent (${Object.keys(MA_SUBJECT_NOT_DEB_ONLINE).length} universities with non-online subjects, ${MA_NO_ONLINE_MA.length} with no online MA)`)
}

main()
