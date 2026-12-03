// scripts/check-mca-guides.mjs
//
// Every file in data/mca-guides/ must pass the validator the pages use
// (validateMcaGuide in lib/mca-guides.ts, the shared core in
// lib/programme-guide-core.ts) with ZERO problems. Warnings (a number in a FAQ
// answer that its cited section does not carry, a maths or minimum-percentage
// mismatch with lib/data.ts programDetails.MCA.eligibility, more syllabus
// semesters than programDetails.MCA.duration implies) are printed and do not
// block.
//
// Why this gate exists: the loader is lossy on purpose (a bad item is dropped
// so the page never prints it), and a silent drop hides a bad file. This turns
// every drop into a blocked commit, the same contract as
// scripts/check-bca-guides.mjs (3 Dec 2026).
//
// Rules: the BCA guide rules (see scripts/check-bca-guides.mjs), plus, for MCA
// only: aicte-india.org is an allowed source domain; an MBA-style eligibility
// line (graduation with no maths, statistics, computing or IT subject) is
// refused unless the file sets "anyDisciplineAsPrinted": true because the
// university prints exactly that; careers roles that are management or MBA
// roles are refused; specialisations must be in programDetails.MCA.specs
// unless flagged "notOnSite"; the university must offer MCA.
//
// Run:        npx tsx scripts/check-mca-guides.mjs
// Self-test:  npx tsx scripts/check-mca-guides.mjs --self-test (self-test only;
//             a plain run does the self-test first, then the files). Injects
//             one defect per rule into an in-memory copy of
//             scripts/fixtures/mca-guides/jain-university-online.json.
// Wired into: .husky/pre-commit

import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join, resolve, sep } from 'node:path'
import {
  validateMcaGuide, mcaGuideContext, appendMcaGuideFaqs, foldProfileForMcaGuide,
  mcaGuideSpecFor, mcaGuideFaqsForSpec, validateMcaProfileEligibility, getMcaProfileEligibility,
  mcaExamLine, mcaEligibilityAnswer, isMbaStyleEligibility, semestersImplied,
} from '../lib/mca-guides.ts'
import { validateBcaGuide } from '../lib/bca-guides.ts'
import { isAllowedSourceHost } from '../lib/programme-guide-core.ts'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const DIR = join(ROOT, 'data', 'mca-guides')
const FIXTURE = join(ROOT, 'scripts', 'fixtures', 'mca-guides', 'jain-university-online.json')

function selfTest() {
  const base = JSON.parse(readFileSync(FIXTURE, 'utf-8'))
  const ctx = {
    offers: true,
    specs: ['General', 'Data Science', 'Cybersecurity', 'Artificial Intelligence & Machine Learning', 'Cloud Computing'],
    duration: '2 Yrs',
    eligibility: null,
    allowedDomains: ['onlinejain.com', 'jainuniversity.ac.in'],
    verifySheetText: 'FIXTURE sheet: official MCA page https://onlinejain.com/online-mca and https://learn.jainx.example.org/mca, brochure https://jainx-cdn.a02.azurefd.net/mca.pdf',
  }
  const clone = () => JSON.parse(JSON.stringify(base))
  const run = (p, c = ctx, id = base.id) => validateMcaGuide(p, id, c)
  let failed = 0
  const clean = run(clone())
  if (clean.problems.length || clean.warnings.length) {
    console.error('check-mca-guides --self-test: the clean fixture reported problems:', clean.problems, clean.warnings)
    process.exit(1)
  }
  if (clean.notOnSite.join() !== 'Fixture Elective Track') { console.error('  notOnSite not reported for the flagged entry:', clean.notOnSite); failed++ }

  const S = 'sections'
  const SRC = 'https://onlinejain.com/online-mca'
  const AICTE = 'https://www.aicte-india.org/education/mca'
  const cases = [
    // examMode (sources-only exam rule)
    ['exam mode with no source', p => { p[S].examMode.source = null }, 'sections.examMode'],
    ['exam mode on another domain', p => { p[S].examMode.source = 'https://www.examplecolleges.com/jain-mca' }, 'sections.examMode'],
    ['exam mode filler word', p => { p[S].examMode.value = 'Seamless online exams' }, 'sections.examMode.value'],
    ['exam mode two sentences', p => { p[S].examMode.value = 'Online exams. Proctored from home.' }, 'sections.examMode.value'],
    ['exam mode too long', p => { p[S].examMode.value = 'Online proctored examinations taken from home on the learning portal with a webcam and a stable connection for every term end assessment' }, 'sections.examMode.value'],
    // fee (with a currency marker, and bare next to a period)
    ['fee with ₹', p => { p[S].overview.text = 'The MCA costs ₹1,35,000 in total.' }, 'sections.overview.text'],
    ['fee word', p => { p[S].eligibility.text = "A bachelor's degree with Mathematics. Pay the first fee instalment to confirm the seat." }, 'sections.eligibility.text'],
    ['lakh amount', p => { p[S].careers.text = 'The course costs 1.35 lakh.' }, 'sections.careers.text'],
    ['EMI', p => { p[S].faqs[0].a = 'No-cost EMI is available.' }, 'sections.faqs[0].a'],
    ['bare fee per semester', p => { p[S].structure.items[2].value = '40,400 per semester' }, 'sections.structure.items[2]'],
    ['bare fee one-time', p => { p[S].overview.text = 'Learners pay 75000 one-time at admission.' }, 'sections.overview.text'],
    ['bare fee total', p => { p[S].faqs[0].a = 'It comes to 1,35,000 total.' }, 'sections.faqs[0].a'],
    ['bare fee per year', p => { p[S].learning.text = 'Study costs 45,000 per year.' }, 'sections.learning.text'],
    // salary / package / CTC / LPA / per annum
    ['salary word', p => { p[S].careers.text = 'Graduates earn a good salary.' }, 'sections.careers.text'],
    ['LPA figure', p => { p[S].careers.roles[0] = 'Software developer (6 LPA)' }, 'sections.careers.roles[0]'],
    ['CTC', p => { p[S].careers.support[0].text = 'Offers up to a 9 CTC.' }, 'sections.careers.support[0]'],
    ['package of N', p => { p[S].careers.text = 'Recruiters offer a package of 7 to graduates.' }, 'sections.careers.text'],
    ['per annum', p => { p[S].careers.text = 'Starting pay is 5.5 per annum for freshers.' }, 'sections.careers.text'],
    // placement percentage / promises
    ['placement %', p => { p[S].careers.support[0].text = '92% of learners were placed last year.' }, 'sections.careers.support[0]'],
    ['placement percent wording', p => { p[S].careers.text = 'Placement rate of 85 percent.' }, 'sections.careers.text'],
    ['spelled placement percent', p => { p[S].careers.support[0].text = 'Ninety percent of learners were placed.' }, 'sections.careers.support[0]'],
    ['guaranteed', p => { p[S].careers.text = 'A guaranteed interview for every learner.' }, 'sections.careers.text'],
    ['100% placement', p => { p[S].learning.items[0].text = 'Backed by 100% placement support.' }, 'sections.learning.items[0]'],
    ['assured job', p => { p[S].faqs[1].a = 'Yes, with an assured job.' }, 'sections.faqs[1].a'],
    // employer names
    ['employer names in careers text', p => { p[S].careers.text = 'Hiring partners include TCS, Infosys and Wipro.' }, 'sections.careers.text'],
    ['employer name in a role', p => { p[S].careers.roles[0] = 'Developer at Infosys' }, 'sections.careers.roles[0]'],
    ['companies such as', p => { p[S].careers.text = 'Companies such as large IT firms hire MCA graduates.' }, 'sections.careers.text'],
    ['unattributed count', p => { p[S].careers.text = 'More than 300 recruiters hire from the programme.' }, 'sections.careers.text'],
    // rank / accreditor
    ['NIRF rank', p => { p[S].overview.text = 'The university holds a NIRF rank.' }, 'sections.overview.text'],
    ['NAAC', p => { p[S].overview.text = 'The university holds NAAC A++ accreditation.' }, 'sections.overview.text'],
    ['AICTE named in text', p => { p[S].structure.text = 'The MCA is AICTE approved.' }, 'sections.structure.text'],
    ['top', p => { p[S].overview.text = 'One of the top online MCA programmes.' }, 'sections.overview.text'],
    // url / domain
    ['URL', p => { p[S].overview.text = 'Apply at https://onlinejain.com/online-mca today.' }, 'sections.overview.text'],
    ['bare domain', p => { p[S].faqs[0].a = 'See onlinejain.com for the brochure.' }, 'sections.faqs[0].a'],
    // house style
    ['em dash', p => { p[S].overview.text = 'Four semesters — two years.' }, 'sections.overview.text'],
    ['en dash', p => { p[S].structure.items[2].value = 'Credits 80 – 90' }, 'sections.structure.items[2]'],
    ['filler word', p => { p[S].learning.text = 'A seamless learning experience.' }, 'sections.learning.text'],
    ['filler phrase', p => { p[S].overview.text = 'It is important to note the MCA runs online.' }, 'sections.overview.text'],
    ['Furthermore starter', p => { p[S].overview.text = 'The MCA runs online. Furthermore, it has four semesters.' }, 'sections.overview.text'],
    ['Additionally starter', p => { p[S].fit.suits[0].text = 'Additionally, it suits working learners.' }, 'sections.fit.suits[0]'],
    // brand / competitor
    ['brand Edify', p => { p[S].overview.text = 'Edify compares this MCA with others.' }, 'sections.overview.text'],
    ['brand EdifyEdu', p => { p[S].faqs[1].a = 'EdifyEdu lists the project.' }, 'sections.faqs[1].a'],
    ['competitor Shiksha', p => { p[S].overview.text = 'As listed on Shiksha.' }, 'sections.overview.text'],
    ['competitor Careers360', p => { p[S].learning.items[1].text = 'Featured by Careers360.' }, 'sections.learning.items[1]'],
    // non-official source domains
    ['foreign domain on spec', p => { p[S].specialisations[1].source = 'https://www.collegereviews.example.com/jain-mca' }, 'sections.specialisations[1]'],
    ['foreign domain in sources list', p => { p[S].overview.sources.push('https://someblog.example.in/mca') }, 'sections.overview.sources[1]'],
    ['lookalike domain', p => { p[S].learning.items[0].source = 'https://onlinejain.com.example.net/online-mca' }, 'sections.learning.items[0]'],
    ['aicte lookalike', p => { p[S].structure.items[0].source = 'https://aicte-india.org.example.com/mca' }, 'sections.structure.items[0]'],
    ['officialDomains entry not in the sheet', p => { p.officialDomains = ['jain-other.example.org'] }, 'officialDomains[0]'],
    // shared host: official only by exact name
    ['other host on the same CDN root', p => { p.officialDomains = ['jainx-cdn.a02.azurefd.net']; p[S].overview.sources = ['https://evil.azurefd.net/mca'] }, 'sections.overview.sources[0]'],
    // missing / bad source
    ['missing source on item', p => { delete p[S].structure.items[0].source }, 'sections.structure.items[0]'],
    ['missing section sources', p => { p[S].overview.sources = [] }, 'sections.overview'],
    ['non-URL source', p => { p[S].syllabus[0].source = 'the university website' }, 'sections.syllabus[0]'],
    ['missing FAQ source', p => { p[S].faqs[0].source = '' }, 'sections.faqs[0]'],
    ['missing eligibility source', p => { delete p[S].eligibility.source }, 'sections.eligibility'],
    ['careers text with no source at all', p => { p[S].careers.support = []; delete p[S].careers.sources }, 'sections.careers'],
    // unknown spec
    ['unknown spec', p => { p[S].specialisations.push({ name: 'Quantum Gaming', text: 'A track.', source: SRC }) }, 'sections.specialisations[3]'],
    ['specSlug not in lib', p => { p[S].specialisations[0].specSlug = 'computer-science' }, 'sections.specialisations[0]'],
    // long paragraph
    ['5-sentence paragraph', p => { p[S].overview.text = 'One. Two. Three. Four. Five.' }, 'sections.overview.text'],
    ['4-sentence FAQ answer', p => { p[S].faqs[0].a = 'One. Two. Three. Four.' }, 'sections.faqs[0].a'],
    // fit basis
    ['fit bullet without basis', p => { delete p[S].fit.suits[0].basis }, 'sections.fit.suits[0]'],
    ['fit basis unknown', p => { p[S].fit.skip[0].basis = 'fees' }, 'sections.fit.skip[0]'],
    ['fit basis names a missing section', p => { p[S].eligibility = null }, 'sections.fit.suits[0]'],
    // duplicates and structure
    ['duplicate FAQ question', p => { p[S].faqs[1].q = p[S].faqs[0].q }, 'sections.faqs[1]'],
    ['duplicate semester', p => { p[S].syllabus[1].semester = 1 }, 'sections.syllabus[1]'],
    ['semester 9', p => { p[S].syllabus[1].semester = 9 }, 'sections.syllabus[1]'],
    ['id mismatch', p => { p.id = 'another-university-online' }, 'id'],
    ['bad checkedOn', p => { p.checkedOn = '3 Dec 2026' }, 'checkedOn'],
    ['verifySheet not an audits path', p => { p.verifySheet = 'notes/jain.md' }, 'verifySheet'],
    ['unknown section', p => { p[S].fees = { text: 'x' } }, 'sections.fees'],
    // lib/data.ts contradictions
    ['duration contradicts lib', p => { p[S].structure.items[0].value = '3 years, 6 semesters' }, 'sections.structure.items[0]'],
    ['duration in text contradicts lib', p => { p[S].structure.text = 'The programme runs over 3 years.' }, 'sections.structure.text'],
    ['semesters item contradicts lib', p => { p[S].structure.items.push({ label: 'Semesters', value: '6 semesters', source: SRC }) }, 'sections.structure.items[4]'],
    // MCA: MBA-style eligibility and MBA roles
    ['MBA-style eligibility line', p => { p[S].eligibility.text = 'Graduation with 50% in any discipline.' }, 'sections.eligibility.text'],
    ['MBA-style eligibility, any graduate', p => { p[S].eligibility.text = 'Any graduate from a recognised university with 50% marks; it must be a full-time degree.' }, 'sections.eligibility.text'],
    ['writer note in brackets', p => { p[S].eligibility.text = "Bachelor's degree with Mathematics and 50% marks (summary tile)." }, 'sections.eligibility.text'],
    ['MBA role in careers', p => { p[S].careers.roles[1] = 'Marketing Manager' }, 'sections.careers.roles[1]'],
    ['management trainee role', p => { p[S].careers.roles[2] = 'Management Trainee' }, 'sections.careers.roles[2]'],
  ]
  for (const [name, mutate, expectPath] of cases) {
    const p = clone()
    mutate(p)
    const { problems } = run(p)
    if (!problems.some(x => x.path === expectPath)) {
      console.error(`  MISSED ${name}: expected a problem at ${expectPath}, got ${JSON.stringify(problems)}`)
      failed++
    }
  }
  // Context rules.
  const ctxCases = [
    ['university without MCA', { ...ctx, offers: false }, 'id'],
    ['verify sheet missing', { ...ctx, verifySheetText: null }, 'verifySheet'],
  ]
  for (const [name, c, expectPath] of ctxCases) {
    if (!run(clone(), c).problems.some(x => x.path === expectPath)) { console.error(`  MISSED ${name}`); failed++ }
  }
  let extraCaught = 0
  // A shared host in the profile domains (not sheet-backed) is not official.
  {
    const p = clone(); p[S].overview.sources = ['https://ignouiop.samarth.edu.in/mca']
    if (!run(p, { ...ctx, allowedDomains: [...ctx.allowedDomains, 'ignouiop.samarth.edu.in'] }).problems.some(x => x.path === 'sections.overview.sources[0]')) { console.error('  MISSED shared host from the profile domains'); failed++ } else extraCaught++
  }
  // aicte-india.org is an MCA regulator only: the BCA validator refuses the same source.
  {
    const bcaCtx = { offersBca: true, specs: ctx.specs, duration: ctx.duration, eligibility: null, allowedDomains: ctx.allowedDomains, verifySheetText: ctx.verifySheetText }
    const p = clone(); p[S].structure.items[0].source = AICTE
    if (!validateBcaGuide(p, base.id, bcaCtx).problems.some(x => x.path === 'sections.structure.items[0]')) { console.error('  MISSED aicte-india.org must stay refused on BCA'); failed++ } else extraCaught++
    if (isAllowedSourceHost('aicte-india.org', [])) { console.error('  aicte-india.org allowed without the MCA setting'); failed++ } else extraCaught++
  }
  // Trailing claim phrase dropped with a warning.
  {
    const p = clone(); p[S].careers.support[0].text = 'Career fairs for online learners, as stated by the university.'
    const r = run(p)
    if (!r.warnings.some(x => x.path === 'sections.careers.support[0]') || r.guide?.careers?.support.some(t => /as stated by the university/i.test(t))) { console.error('  MISSED trailing "as stated by the university"'); failed++ }
  }
  // MCA final pre-merge QA F5: careers.rolesFromUniversity (the university's own role list).
  {
    const flagged = (mutate) => { const p = clone(); p[S].careers.rolesFromUniversity = true; p[S].careers.sources = [SRC]; mutate(p); return run(p) }
    const RFU = 'sections.careers.rolesFromUniversity'
    const defects = [
      ['rolesFromUniversity not true', p => { p[S].careers.rolesFromUniversity = 'yes' }],
      ['rolesFromUniversity with no careers.sources', p => { delete p[S].careers.sources }],
      ['rolesFromUniversity with a non-official source', p => { p[S].careers.sources = ['https://www.examplecolleges.com/jain-mca'] }],
      ['rolesFromUniversity with no roles', p => { p[S].careers.roles = [] }],
    ]
    for (const [name, mutate] of defects) {
      if (!flagged(mutate).problems.some(x => x.path === RFU)) { console.error(`  MISSED ${name}`); failed++ } else extraCaught++
    }
    const ok = flagged(() => {})
    if (ok.problems.length || ok.guide?.careers?.rolesFromUniversity !== true || !ok.guide.careers.domains.includes('onlinejain.com')) { console.error('  FALSE POSITIVE rolesFromUniversity with an official source:', ok.problems, ok.guide?.careers); failed++ }
    if (run(clone()).guide?.careers?.rolesFromUniversity !== undefined) { console.error('  rolesFromUniversity set on a guide without the flag'); failed++ }
  }
  // Soft warnings.
  let warned = 0
  const warn = (name, p, c, path) => { if (!run(p, c).warnings.some(x => x.path === path)) { console.error(`  MISSED warning: ${name}`); failed++ } else warned++ }
  { const w = clone(); w[S].faqs[0].a = 'Fixture answer: 9 semesters.'; warn('FAQ number not in the cited section', w, ctx, 'sections.faqs[0].a') }
  warn('maths mismatch', clone(), { ...ctx, eligibility: 'Graduation in any discipline with 50% marks' }, 'sections.eligibility.text')
  warn('percentage mismatch', clone(), { ...ctx, eligibility: "Bachelor's degree with Mathematics and 45% marks" }, 'sections.eligibility.text')
  { const p = clone(); p[S].eligibility.text = "A bachelor's degree with Mathematics at 10+2 or graduation level."; warn('percentage missing from the guide', p, { ...ctx, eligibility: "Bachelor's degree with Mathematics and 50% marks" }, 'sections.eligibility.text') }
  { const p = clone(); p[S].syllabus.push({ semester: 6, subjects: ['Fixture subject: capstone'], source: SRC }); warn('more semesters than the duration implies', p, ctx, 'sections.syllabus') }

  // Controls that must pass (with a lib eligibility: no warning either).
  const controls = [
    ['aicte-india.org source for MCA', p => { p[S].structure.items[0].source = AICTE; p[S].overview.sources.push(AICTE) }],
    ['any-discipline rule the university prints', p => { p[S].eligibility = { text: 'Graduation in any discipline with 50% marks.', source: SRC, anyDisciplineAsPrinted: true } }],
    ['eligibility with BCA or B.Sc', p => { p[S].eligibility.text = 'A BCA or B.Sc degree with 50% marks.' }],
    ['eligibility with IT', p => { p[S].eligibility.text = "A bachelor's degree in IT or a related field with 50% marks." }],
    ['eligibility with a bridge course', p => { p[S].eligibility.text = 'Any graduate; learners without maths take a bridge course.' }],
    ['matching lib eligibility', () => {}, { eligibility: "Bachelor's degree with Mathematics at 10+2 or graduation, 50% marks" }],
    ['ASP.NET subject', p => { p[S].syllabus[1].subjects.push('Programming in VB.NET', 'ADO.NET basics') }],
    ['office packages subject', p => { p[S].syllabus[0].subjects.push('Office packages and spreadsheets') }],
    ['B.Sc. and e.g. are not sentence ends', p => { p[S].overview.text = 'Learners with a B.Sc. or a BCA may apply, e.g. in Karnataka. It runs online. It has projects. It ends with a viva.' }],
    ['maximum duration is not the programme length', p => { p[S].structure.items.push({ label: 'Maximum duration', value: '4 years', source: SRC }) }],
    ['regulator source', p => { p[S].structure.items[0].source = 'https://deb.ugc.ac.in/Home/HEI_Prog_List' }],
    ['subdomain of an official domain', p => { p[S].learning.items[0].source = 'https://www.onlinejain.com/online-mca'; p[S].eligibility.source = 'https://online.jainuniversity.ac.in/mca' }],
    ['officialDomains entry backed by the sheet', p => { p.officialDomains = ['learn.jainx.example.org']; p[S].overview.sources = ['https://learn.jainx.example.org/mca'] }],
    ['all sections null', p => { for (const k of Object.keys(p[S])) p[S][k] = null }],
    ['computing roles', p => { p[S].careers.roles = ['Software engineer', 'Business analyst', 'Data engineer', 'Microsoft Azure administrator', 'Fintech developer'] }],
    ['four semesters', p => { p[S].syllabus.push({ semester: 3, subjects: ['Fixture subject: machine learning'], source: SRC }, { semester: 4, subjects: ['Fixture subject: project'], source: SRC }) }],
    ['attributed count', p => { p[S].careers.support[0].text = 'The university states it runs 30+ live sessions a term.' }],
    ['spec matched by slugified name', p => { p[S].specialisations[1].specSlug = 'cloud-computing' }],
  ]
  for (const [name, mutate, extra] of controls) {
    const p = clone()
    mutate(p)
    const r = run(p, extra ? { ...ctx, ...extra } : ctx)
    if (r.problems.length || (extra && r.warnings.length)) { console.error(`  FALSE POSITIVE ${name}:`, r.problems, extra ? r.warnings : ''); failed++ }
  }
  // Runtime is lossy: a fee item never reaches the rendered guide, nor an MBA-style eligibility.
  {
    const leak = clone(); leak[S].careers.support[0].text = 'Pay ₹5,000 to join the placement cell.'
    const g = run(leak).guide
    if (!g || g.careers?.support.some(t => /₹/.test(t))) { console.error('  LEAK: a fee item survived into the rendered guide'); failed++ }
    const mba = clone(); mba[S].eligibility.text = 'Graduation with 50% in any discipline.'
    if (run(mba).guide?.eligibility) { console.error('  LEAK: an MBA-style eligibility line survived into the rendered guide'); failed++ }
  }
  // Pure helpers.
  if (!isMbaStyleEligibility('Graduation with 50% in any discipline') || isMbaStyleEligibility("Bachelor's degree with Mathematics at 10+2 level")) { console.error('  isMbaStyleEligibility wrong'); failed++ }
  if (semestersImplied('2 Yrs') !== 4 || semestersImplied('4 Semesters') !== 4 || semestersImplied(null) !== null) { console.error('  semestersImplied wrong'); failed++ }
  // Page helpers.
  const guide = run(clone()).guide
  const merged = appendMcaGuideFaqs([{ q: 'How long is the fixture MCA', a: 'x' }], guide.faqs.items)
  if (merged.length !== 2) { console.error('  appendMcaGuideFaqs did not dedupe on question text:', merged); failed++ }
  const same = [{ q: 'a', a: 'b' }]
  if (appendMcaGuideFaqs(same, null) !== same) { console.error('  appendMcaGuideFaqs changed the list without a guide'); failed++ }
  const prog = { copy: null, highlights: [], curriculum: [{ text: 'c', universityClaim: false, source: 'https://onlinejain.com/a' }], careerSupport: [{ text: 'd', universityClaim: false, source: 'https://jainuniversity.ac.in/b' }], sourceDomains: ['jainuniversity.ac.in', 'onlinejain.com'] }
  if (foldProfileForMcaGuide(prog, guide) !== null) { console.error('  foldProfileForMcaGuide kept a profile part the guide replaces'); failed++ }
  if (foldProfileForMcaGuide(prog, null) !== prog) { console.error('  foldProfileForMcaGuide changed the profile without a guide'); failed++ }
  if (mcaGuideSpecFor(guide, 'data-science', 'Data Science')?.name !== 'Data Science') { console.error('  mcaGuideSpecFor missed by slug'); failed++ }
  if (mcaGuideSpecFor(guide, 'cloud-computing', 'Cloud Computing')?.name !== 'Cloud Computing') { console.error('  mcaGuideSpecFor missed by name'); failed++ }
  const specFaq = clone(); specFaq[S].faqs.push({ q: 'Is Cloud Computing hard?', a: 'Fixture answer.', source: SRC })
  if (mcaGuideFaqsForSpec(run(specFaq).guide, 'Data Science').some(f => /Cloud/.test(f.q))) { console.error("  mcaGuideFaqsForSpec kept another spec's FAQ"); failed++ }
  // MCA page rules: exam line and eligibility answer.
  const u0 = { id: 'jain-university-online' }
  if (mcaExamLine(u0, guide) !== 'Fixture exam line: online proctored examinations.') { console.error('  mcaExamLine ignored the guide exam mode'); failed++ }
  if (/online/i.test(mcaExamLine(u0, null))) { console.error('  mcaExamLine printed a mode without a guide'); failed++ }
  if (!/^Eligibility as JAIN publishes it: Fixture eligibility line/.test(mcaEligibilityAnswer('jain-university-online', 'JAIN', guide))) { console.error('  mcaEligibilityAnswer ignored the guide eligibility'); failed++ }
  const neutral = mcaEligibilityAnswer('no-such-university', 'X', null)
  if (/\d+\s*%/.test(neutral) || !/bachelor's degree/.test(neutral) || !/maths/.test(neutral)) { console.error('  neutral MCA eligibility line wrong:', neutral); failed++ }
  // Profile programmes.MCA.eligibility.
  const doms = ['onlinejain.com']
  const eligBad = [
    ['placeholder NOT FOUND', { value: 'NOT FOUND in page text', source: SRC }],
    ['reviewer note', { value: 'Graduation with 50% marks* (asterisked)', source: SRC }],
    ['no source', { value: 'BCA or B.Sc with Mathematics', source: null }],
    ['other domain', { value: 'BCA or B.Sc with Mathematics', source: 'https://www.examplecolleges.com/jain' }],
    ['fee in eligibility', { value: 'Graduation and a fee of ₹5,000', source: SRC }],
    ['writer note: summary tile', { value: 'Min. 50% marks in graduation (summary tile)', source: SRC }],
    ['writer note: page text', { value: "Bachelor's Degree (no further detail in page text)", source: SRC }],
    ['writer note: truncated', { value: 'BCA or B.Sc with Mathematics (text truncated)', source: SRC }],
    ['writer note: as printed', { value: 'Any bachelor\'s degree, any discipline; no entrance exam (as printed)', source: SRC }],
  ]
  for (const [name, raw] of eligBad) {
    const r = validateMcaProfileEligibility(raw, doms)
    if (!r || !('problem' in r)) { console.error(`  MISSED profile eligibility ${name}:`, r); failed++ }
  }
  for (const v of ["Bachelor's degree with Mathematics at 10+2 or graduation level, 50% marks (45% SC/ST)", 'BCA, B.Sc (CS/IT) or B.Tech']) {
    const r = validateMcaProfileEligibility({ value: v, source: SRC }, doms)
    if (!r || !('value' in r)) { console.error(`  FALSE POSITIVE profile eligibility "${v}":`, r); failed++ }
  }
  if (!('value' in (validateMcaProfileEligibility({ value: 'BCA or B.Sc with Mathematics', source: AICTE }, doms) ?? {}))) { console.error('  aicte-india.org refused for MCA profile eligibility'); failed++ }

  if (failed) { console.error(`check-mca-guides --self-test: ${failed} rule(s) failed`); process.exit(1) }
  console.log(`check-mca-guides --self-test: ${cases.length + ctxCases.length + extraCaught} injected defects caught, ${warned} warnings raised, ${controls.length} reader-safe controls accepted, fee and MBA-eligibility leaks blocked, page helpers OK, ${eligBad.length} bad profile eligibility values refused, clean fixture passes`)
}

function readSheet(rel, id) {
  // The sheet path must stay inside audits/verify/.
  const parts = []
  if (typeof rel === 'string') {
    const abs = resolve(ROOT, rel)
    if (!abs.startsWith(resolve(ROOT, 'audits', 'verify') + sep) || !existsSync(abs)) return null
    parts.push(readFileSync(abs, 'utf-8'))
  } else return null
  const json = join(ROOT, 'audits', 'verify', 'mca', `${id}.json`)
  if (existsSync(json)) parts.push(readFileSync(json, 'utf-8'))
  return parts.join('\n')
}

// Profile programmes.MCA.eligibility, which MCA pages print when no guide
// carries eligibility. A refused value falls back to the neutral line (safe),
// so this reports rather than blocks; fix the profile to show the value.
function reportProfileEligibility() {
  const dir = join(ROOT, 'data', 'university-profiles')
  if (!existsSync(dir)) return
  const shown = [], refused = [], mbaStyle = []
  for (const f of readdirSync(dir).filter(x => x.endsWith('.json'))) {
    const id = f.replace(/\.json$/, '')
    let raw
    try { raw = JSON.parse(readFileSync(join(dir, f), 'utf-8')) } catch { continue }
    const progs = raw?.programmes ?? {}
    const key = Object.keys(progs).find(k => k.toLowerCase().replace(/[^a-z0-9]/g, '') === 'mca')
    if (!key || !progs[key]?.eligibility?.value) continue
    const shownElig = getMcaProfileEligibility(id)
    if (shownElig) { shown.push(id); if (isMbaStyleEligibility(shownElig.text)) mbaStyle.push(id); continue }
    const r = validateMcaProfileEligibility(progs[key].eligibility, mcaGuideContext(id).allowedDomains)
    refused.push(`${id} (${r && 'problem' in r ? r.problem : 'no checkedOn date'})`)
  }
  console.log(`check-mca-guides: profile MCA eligibility printed for ${shown.length} universities; ${refused.length} refused (neutral line instead)${refused.length ? ': ' + refused.join('; ') : ''}`)
  if (mbaStyle.length) console.log(`check-mca-guides: NOTE profile MCA eligibility reads like the MBA rule (no maths or computing subject); confirm on the university page: ${mbaStyle.join(', ')}`)
}

function main() {
  selfTest()
  if (process.argv.includes('--self-test')) return
  reportProfileEligibility()
  if (!existsSync(DIR)) { console.log('check-mca-guides: no data/mca-guides/ yet, nothing to check'); return }
  const files = readdirSync(DIR).filter(f => f.endsWith('.json'))
  let bad = 0
  for (const f of files) {
    const id = f.replace(/\.json$/, '')
    let raw
    try { raw = JSON.parse(readFileSync(join(DIR, f), 'utf-8')) } catch (e) {
      console.error(`  ${f}: not valid JSON: ${e.message}`); bad++; continue
    }
    if (raw?.fixture === true) { console.error(`  ${f}: is a development fixture; it must never sit in data/mca-guides/`); bad++; continue }
    const ctx = { ...mcaGuideContext(id), verifySheetText: readSheet(raw?.verifySheet, id) }
    const { problems, warnings, notOnSite } = validateMcaGuide(raw, id, ctx)
    for (const w of warnings) console.warn(`  ${f}: WARNING ${w.path}: ${w.reason}`)
    if (notOnSite.length) console.log(`  ${f}: notOnSite (text only, no link): ${notOnSite.join(', ')}`)
    if (problems.length) {
      bad++
      console.error(`  ${f}: ${problems.length} problem(s)`)
      for (const p of problems) console.error(`    ${p.path}: ${p.reason}`)
    }
  }
  if (bad) {
    console.error(`check-mca-guides: ${bad} of ${files.length} file(s) failed. Fix the data; never loosen the rules.`)
    process.exit(1)
  }
  console.log(`check-mca-guides: ${files.length} file(s) clean`)
}

main()
