// scripts/check-bca-guides.mjs
//
// Every file in data/bca-guides/ must pass the validator the pages use
// (validateBcaGuide in lib/bca-guides.ts) with ZERO problems. Warnings (a
// number in a FAQ answer that its cited section does not carry, a maths
// mismatch with lib/data.ts) are printed and do not block.
//
// Why this gate exists: the loader is lossy on purpose (a bad item is dropped
// so the page never prints it), and a silent drop hides a bad file. This turns
// every drop into a blocked commit, the same contract as
// scripts/check-university-profiles.mjs.
//
// Rules (see lib/bca-guides.ts): every item has an official source URL (the
// university's own domains from its profile file and lib/data.ts officialUrl,
// "officialDomains" entries that appear in the verify sheet, or deb.ugc.ac.in,
// ugc.gov.in, naac.gov.in); no fee, salary package, CTC, LPA, per annum figure,
// placement percentage, ranking, accreditor name, URL or bare domain, em or en
// dash, filler word, Furthermore/Moreover/Additionally starter, old brand
// name, competitor name, or job promise in rendered text; paragraphs at most 4
// sentences (spec descriptions and FAQ answers at most 3); specialisations
// must be in lib/data.ts programDetails.BCA.specs unless flagged "notOnSite"
// (reported below); duration must agree with lib/data.ts; every fit bullet
// names a section the file has; id matches the file name and the university
// offers BCA; verifySheet exists.
//
// Run:        npx tsx scripts/check-bca-guides.mjs
// Self-test:  npx tsx scripts/check-bca-guides.mjs --self-test (self-test only;
//             a plain run does the self-test first, then the files). Injects
//             one defect per rule into an in-memory copy of
//             scripts/fixtures/bca-guides/jain-university-online.json.
// Wired into: .husky/pre-commit

import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join, resolve, sep } from 'node:path'
import {
  validateBcaGuide, bcaGuideContext, appendBcaGuideFaqs, foldProfileForBcaGuide,
  bcaGuideSpecFor, bcaGuideFaqsForSpec, isAllowedSourceHost,
  validateBcaProfileEligibility, getBcaProfileEligibility, bcaExamLine, bcaEligibilityAnswer,
} from '../lib/bca-guides.ts'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const DIR = join(ROOT, 'data', 'bca-guides')
const FIXTURE = join(ROOT, 'scripts', 'fixtures', 'bca-guides', 'jain-university-online.json')

function selfTest() {
  const base = JSON.parse(readFileSync(FIXTURE, 'utf-8'))
  const ctx = {
    offersBca: true,
    specs: ['Computer Science & IT', 'Data Science', 'Cyber Security', 'Artificial Intelligence', 'Cloud Computing'],
    duration: '3 Yrs',
    eligibility: null,
    allowedDomains: ['onlinejain.com', 'jainuniversity.ac.in'],
    verifySheetText: 'FIXTURE sheet: official BCA page https://onlinejain.com/online-bca and https://learn.jainx.example.org/bca, brochure https://jainx-cdn.a02.azurefd.net/bca.pdf',
  }
  const clone = () => JSON.parse(JSON.stringify(base))
  const run = (p, c = ctx, id = base.id) => validateBcaGuide(p, id, c)
  let failed = 0
  const clean = run(clone())
  if (clean.problems.length || clean.warnings.length) {
    console.error('check-bca-guides --self-test: the clean fixture reported problems:', clean.problems, clean.warnings)
    process.exit(1)
  }
  if (clean.notOnSite.join() !== 'Fixture Elective Track') { console.error('  notOnSite not reported for the flagged entry:', clean.notOnSite); failed++ }

  const S = 'sections'
  const cases = [
    // examMode (sources-only exam rule, 2 Dec 2026)
    ['exam mode with no source', p => { p[S].examMode.source = null }, 'sections.examMode'],
    ['exam mode on another domain', p => { p[S].examMode.source = 'https://www.examplecolleges.com/jain-bca' }, 'sections.examMode'],
    ['exam mode filler word', p => { p[S].examMode.value = 'Seamless online exams' }, 'sections.examMode.value'],
    ['exam mode two sentences', p => { p[S].examMode.value = 'Online exams. Proctored from home.' }, 'sections.examMode.value'],
    ['exam mode too long', p => { p[S].examMode.value = 'Online proctored examinations taken from home on the learning portal with a webcam and a stable connection for every term end assessment' }, 'sections.examMode.value'],
    // fee
    ['fee with ₹', p => { p[S].overview.text = 'The BCA costs ₹1,35,000 in total.' }, 'sections.overview.text'],
    ['fee word', p => { p[S].eligibility.text = 'Pay the first fee instalment to confirm the seat.' }, 'sections.eligibility.text'],
    ['lakh amount', p => { p[S].careers.text = 'The course costs 1.35 lakh.' }, 'sections.careers.text'],
    ['EMI', p => { p[S].faqs[0].a = 'No-cost EMI is available.' }, 'sections.faqs[0].a'],
    // salary / package / CTC / LPA / per annum
    ['salary word', p => { p[S].careers.text = 'Graduates earn a good salary.' }, 'sections.careers.text'],
    ['LPA figure', p => { p[S].careers.roles[0] = 'Software developer (4 LPA)' }, 'sections.careers.roles[0]'],
    ['CTC', p => { p[S].careers.support[0].text = 'Offers up to a 6 CTC.' }, 'sections.careers.support[0]'],
    ['package of N', p => { p[S].careers.text = 'Recruiters offer a package of 5 to graduates.' }, 'sections.careers.text'],
    ['N package', p => { p[S].careers.text = 'Learners report a 5 average package.' }, 'sections.careers.text'],
    ['per annum', p => { p[S].careers.text = 'Starting pay is 3.5 per annum for freshers.' }, 'sections.careers.text'],
    // placement percentage / promises
    ['placement %', p => { p[S].careers.support[0].text = '92% of learners were placed last year.' }, 'sections.careers.support[0]'],
    ['placement percent wording', p => { p[S].careers.text = 'Placement rate of 85 percent.' }, 'sections.careers.text'],
    ['guaranteed', p => { p[S].careers.text = 'A guaranteed interview for every learner.' }, 'sections.careers.text'],
    ['100% placement', p => { p[S].learning.items[0].text = 'Backed by 100% placement support.' }, 'sections.learning.items[0]'],
    ['assured job', p => { p[S].faqs[1].a = 'Yes, with an assured job.' }, 'sections.faqs[1].a'],
    // rank / accreditor
    ['NIRF rank', p => { p[S].overview.text = 'The university holds a NIRF rank.' }, 'sections.overview.text'],
    ['QS', p => { p[S].structure.text = 'Listed in QS Asia.' }, 'sections.structure.text'],
    ['ranked', p => { p[S].specialisations[0].text = 'A ranked programme in India.' }, 'sections.specialisations[0].text'],
    ['NAAC', p => { p[S].overview.text = 'The university holds NAAC A++ accreditation.' }, 'sections.overview.text'],
    ['AICTE', p => { p[S].eligibility.text = 'The BCA is AICTE approved.' }, 'sections.eligibility.text'],
    ['accredited', p => { p[S].learning.text = 'An accredited learning platform.' }, 'sections.learning.text'],
    ['top', p => { p[S].overview.text = 'One of the top online BCA programmes.' }, 'sections.overview.text'],
    // url / domain
    ['URL', p => { p[S].overview.text = 'Apply at https://onlinejain.com/online-bca today.' }, 'sections.overview.text'],
    ['bare domain', p => { p[S].faqs[0].a = 'See onlinejain.com for the brochure.' }, 'sections.faqs[0].a'],
    ['www domain', p => { p[S].careers.support[0].text = 'Jobs portal at www.jainjobs.example.' }, 'sections.careers.support[0]'],
    // house style
    ['em dash', p => { p[S].overview.text = 'Six semesters — three years.' }, 'sections.overview.text'],
    ['en dash', p => { p[S].structure.items[2].value = 'Credits 120 – 132' }, 'sections.structure.items[2]'],
    ['filler word', p => { p[S].learning.text = 'A seamless learning experience.' }, 'sections.learning.text'],
    ['filler phrase', p => { p[S].overview.text = 'It is important to note the BCA runs online.' }, 'sections.overview.text'],
    ['Furthermore starter', p => { p[S].overview.text = 'The BCA runs online. Furthermore, it has six semesters.' }, 'sections.overview.text'],
    ['Moreover starter', p => { p[S].careers.text = 'Moreover, learners build projects.' }, 'sections.careers.text'],
    ['Additionally starter', p => { p[S].fit.suits[0].text = 'Additionally, it suits working learners.' }, 'sections.fit.suits[0]'],
    // brand
    ['brand Edify', p => { p[S].overview.text = 'Edify compares this BCA with others.' }, 'sections.overview.text'],
    ['brand EdifyEdu', p => { p[S].faqs[1].a = 'EdifyEdu lists the project.' }, 'sections.faqs[1].a'],
    // competitor
    ['competitor Shiksha', p => { p[S].overview.text = 'As listed on Shiksha.' }, 'sections.overview.text'],
    ['competitor College Dekho', p => { p[S].careers.text = 'Reviews on College Dekho praise it.' }, 'sections.careers.text'],
    ['competitor Careers360', p => { p[S].learning.items[1].text = 'Featured by Careers360.' }, 'sections.learning.items[1]'],
    // unknown spec
    ['unknown spec', p => { p[S].specialisations.push({ name: 'Quantum Gaming', text: 'A track.', source: 'https://onlinejain.com/online-bca' }) }, 'sections.specialisations[3]'],
    ['specSlug not in lib', p => { p[S].specialisations[0].specSlug = 'computer-science' }, 'sections.specialisations[0]'],
    // missing / bad source
    ['missing source on item', p => { delete p[S].structure.items[0].source }, 'sections.structure.items[0]'],
    ['missing section sources', p => { p[S].overview.sources = [] }, 'sections.overview'],
    ['non-URL source', p => { p[S].syllabus[0].source = 'the university website' }, 'sections.syllabus[0]'],
    ['missing FAQ source', p => { p[S].faqs[0].source = '' }, 'sections.faqs[0]'],
    ['missing eligibility source', p => { delete p[S].eligibility.source }, 'sections.eligibility'],
    ['careers text with no source at all', p => { p[S].careers.support = []; delete p[S].careers.sources }, 'sections.careers'],
    // foreign domain
    ['foreign domain on spec', p => { p[S].specialisations[1].source = 'https://www.collegereviews.example.com/jain-bca' }, 'sections.specialisations[1]'],
    ['foreign domain in sources list', p => { p[S].overview.sources.push('https://someblog.example.in/bca') }, 'sections.overview.sources[1]'],
    ['lookalike domain', p => { p[S].learning.items[0].source = 'https://onlinejain.com.example.net/online-bca' }, 'sections.learning.items[0]'],
    ['officialDomains entry not in the sheet', p => { p.officialDomains = ['jain-other.example.org'] }, 'officialDomains[0]'],
    // long paragraph
    ['5-sentence paragraph', p => { p[S].overview.text = 'One. Two. Three. Four. Five.' }, 'sections.overview.text'],
    ['4-sentence spec text', p => { p[S].specialisations[0].text = 'One. Two. Three. Four.' }, 'sections.specialisations[0].text'],
    ['4-sentence FAQ answer', p => { p[S].faqs[0].a = 'One. Two. Three. Four.' }, 'sections.faqs[0].a'],
    // fit basis
    ['fit bullet without basis', p => { delete p[S].fit.suits[0].basis }, 'sections.fit.suits[0]'],
    ['fit basis unknown', p => { p[S].fit.skip[0].basis = 'fees' }, 'sections.fit.skip[0]'],
    ['fit basis names a missing section', p => { p[S].eligibility = null }, 'sections.fit.suits[0]'],
    // id / programme
    ['id mismatch', p => { p.id = 'another-university-online' }, 'id'],
    // lib/data.ts contradictions
    ['duration contradicts lib', p => { p[S].structure.items[0].value = '4 years, 8 semesters' }, 'sections.structure.items[0]'],
    ['duration in text contradicts lib', p => { p[S].structure.text = 'The programme runs over 4 years.' }, 'sections.structure.text'],
    // misc structure
    ['bad checkedOn', p => { p.checkedOn = '2 Dec 2026' }, 'checkedOn'],
    ['verifySheet not an audits path', p => { p.verifySheet = 'notes/jain.md' }, 'verifySheet'],
    ['unknown section', p => { p[S].fees = { text: 'x' } }, 'sections.fees'],
    ['duplicate semester', p => { p[S].syllabus[1].semester = 1 }, 'sections.syllabus[1]'],
    ['duplicate FAQ question', p => { p[S].faqs[1].q = p[S].faqs[0].q }, 'sections.faqs[1]'],
    ['bad subject', p => { p[S].syllabus[0].subjects[0] = 'Ranked subject list' }, 'sections.syllabus[0].subjects[0]'],
    // QA 2026-12-02 F2: unattributed marketing counts and employer names
    ['unattributed count', p => { p[S].careers.text = 'More than 300 recruiters hire from the programme.' }, 'sections.careers.text'],
    ['unattributed N+ count', p => { p[S].overview.text = 'The BCA has 300+ recruiters.' }, 'sections.overview.text'],
    ['employer names in careers text', p => { p[S].careers.text = 'Hiring partners include TCS, Infosys and Wipro.' }, 'sections.careers.text'],
    ['employer name in a role', p => { p[S].careers.roles[0] = 'Developer at Infosys' }, 'sections.careers.roles[0]'],
    ['companies such as', p => { p[S].careers.text = 'Companies such as large IT firms hire BCA graduates.' }, 'sections.careers.text'],
    // QA F3: bare fees and spelled-out placement percentages
    ['bare fee per semester', p => { p[S].structure.items[2].value = '20,400 per semester' }, 'sections.structure.items[2]'],
    ['bare fee one-time', p => { p[S].overview.text = 'Learners pay 75000 one-time at admission.' }, 'sections.overview.text'],
    ['bare fee total', p => { p[S].faqs[0].a = 'It comes to 1,35,000 total.' }, 'sections.faqs[0].a'],
    ['bare fee per annum', p => { p[S].learning.text = 'Study costs 45,000 per year.' }, 'sections.learning.text'],
    ['spelled placement percent', p => { p[S].careers.support[0].text = 'Ninety percent of learners were placed.' }, 'sections.careers.support[0]'],
    ['spelled percent after placement', p => { p[S].careers.text = 'Placement reached ninety five percent last year.' }, 'sections.careers.text'],
    // QA F5: a shared host is official only by its exact name
    ['other host on the same CDN root', p => { p.officialDomains = ['jainx-cdn.a02.azurefd.net']; p[S].overview.sources = ['https://evil.azurefd.net/bca'] }, 'sections.overview.sources[0]'],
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
    ['university without BCA', { ...ctx, offersBca: false }, 'id'],
    ['verify sheet missing', { ...ctx, verifySheetText: null }, 'verifySheet'],
  ]
  // QA F5: a shared host in the profile domains (not in the guide's sheet-backed officialDomains) is not official.
  {
    const p = clone(); p[S].overview.sources = ['https://ignouiop.samarth.edu.in/bca']
    if (!run(p, { ...ctx, allowedDomains: [...ctx.allowedDomains, 'ignouiop.samarth.edu.in'] }).problems.some(x => x.path === 'sections.overview.sources[0]')) { console.error('  MISSED shared host from the profile domains'); failed++ }
  }
  if (isAllowedSourceHost('evil.azurefd.net', ['upeswebsitecdn-prod-x.a02.azurefd.net'])) { console.error('  MISSED evil.azurefd.net'); failed++ }
  if (isAllowedSourceHost('other.samarth.edu.in', ['ignouiop.samarth.edu.in'])) { console.error('  MISSED other.samarth.edu.in'); failed++ }
  if (isAllowedSourceHost('x.blob.core.windows.net', ['y.blob.core.windows.net'])) { console.error('  MISSED blob.core.windows.net'); failed++ }
  // QA F8: a trailing claim phrase is dropped with a warning.
  {
    const p = clone(); p[S].careers.support[0].text = 'Career fairs for online learners, as stated by the university.'
    const r = run(p)
    if (!r.warnings.some(x => x.path === 'sections.careers.support[0]') || r.guide?.careers?.support.some(t => /as stated by the university/i.test(t))) { console.error('  MISSED trailing "as stated by the university"'); failed++ }
  }
  for (const [name, c, expectPath] of ctxCases) {
    if (!run(clone(), c).problems.some(x => x.path === expectPath)) { console.error(`  MISSED ${name}`); failed++ }
  }
  // Soft warnings: a FAQ number with no backing, a maths mismatch.
  const w1 = clone(); w1[S].faqs[0].a = 'Fixture answer: 9 semesters.'
  if (!run(w1).warnings.some(x => x.path === 'sections.faqs[0].a')) { console.error('  MISSED warning: FAQ number not in the cited section'); failed++ }
  if (!run(clone(), { ...ctx, eligibility: '10+2 with Mathematics' }).warnings.some(x => x.path === 'sections.eligibility.text')) { console.error('  MISSED warning: maths mismatch'); failed++ }

  // Controls that must pass.
  const controls = [
    ['ASP.NET and VB.NET subjects', p => { p[S].syllabus[1].subjects.push('Programming in VB.NET', 'ADO.NET basics') }],
    ['office packages subject', p => { p[S].syllabus[0].subjects.push('Office packages and spreadsheets') }],
    ['B.Sc. and e.g. are not sentence ends', p => { p[S].overview.text = 'Learners with a B.Sc. or a diploma may apply, e.g. in Karnataka. It runs online. It has projects. It ends with a viva.' }],
    ['maximum duration is not the programme length', p => { p[S].structure.items.push({ label: 'Maximum duration', value: '6 years', source: 'https://onlinejain.com/online-bca' }) }],
    ['regulator source', p => { p[S].structure.items[0].source = 'https://deb.ugc.ac.in/Home/HEI_Prog_List' }],
    ['subdomain of an official domain', p => { p[S].learning.items[0].source = 'https://www.onlinejain.com/online-bca'; p[S].eligibility.source = 'https://online.jainuniversity.ac.in/bca' }],
    ['officialDomains entry backed by the sheet', p => { p.officialDomains = ['learn.jainx.example.org']; p[S].overview.sources = ['https://learn.jainx.example.org/bca'] }],
    ['all sections null', p => { for (const k of Object.keys(p[S])) p[S][k] = null }],
    ['words that look like rules', p => { p[S].careers.text = 'Roles include developer and tester. The programme lists no placement figures.' }],
    ['spec matched by slugified name', p => { p[S].specialisations[1].specSlug = 'cloud-computing' }],
    ['count in a claim-tagged learning item', p => { p[S].learning.items[0].text = '30+ live sessions a term.' }],
    ['duration with a plus', p => { p[S].eligibility.text = '10th and a diploma of 2+ years from a recognised board.' }],
    ['credits per semester', p => { p[S].structure.items[2].value = '20 per semester' }],
    ['attributed count', p => { p[S].careers.support[0].text = 'The university states it runs 30+ live sessions a term.' }],
    ['cloud product in a role', p => { p[S].careers.roles[0] = 'Microsoft Azure administrator' }],
    ['shared host listed exactly in officialDomains', p => { p.officialDomains = ['learn.jainx.example.org', 'jainx-cdn.a02.azurefd.net']; p[S].overview.sources = ['https://jainx-cdn.a02.azurefd.net/bca.pdf'] }],
  ]
  for (const [name, mutate] of controls) {
    const p = clone()
    mutate(p)
    const { problems } = run(p)
    if (problems.length) { console.error(`  FALSE POSITIVE ${name}:`, problems); failed++ }
  }
  // Runtime is lossy: a fee item never reaches the rendered guide.
  const leak = clone(); leak[S].careers.support[0].text = 'Pay ₹5,000 to join the placement cell.'
  const g = run(leak).guide
  if (!g || g.careers?.support.some(t => /₹/.test(t))) { console.error('  LEAK: a fee item survived into the rendered guide'); failed++ }
  // Page helpers.
  const guide = run(clone()).guide
  const merged = appendBcaGuideFaqs([{ q: 'How long is the fixture BCA', a: 'x' }], guide.faqs.items)
  if (merged.length !== 2) { console.error('  appendBcaGuideFaqs did not dedupe on question text:', merged); failed++ }
  const same = [{ q: 'a', a: 'b' }]
  if (appendBcaGuideFaqs(same, null) !== same) { console.error('  appendBcaGuideFaqs changed the list without a guide'); failed++ }
  const prog = { copy: null, highlights: [], curriculum: [{ text: 'c', universityClaim: false, source: 'https://onlinejain.com/a' }], careerSupport: [{ text: 'd', universityClaim: false, source: 'https://jainuniversity.ac.in/b' }], sourceDomains: ['jainuniversity.ac.in', 'onlinejain.com'] }
  if (foldProfileForBcaGuide(prog, guide) !== null) { console.error('  foldProfileForBcaGuide kept a profile part the guide replaces'); failed++ }
  if (foldProfileForBcaGuide(prog, null) !== prog) { console.error('  foldProfileForBcaGuide changed the profile without a guide'); failed++ }
  if (bcaGuideSpecFor(guide, 'computer-science-it', 'Computer Science & IT')?.name !== 'Computer Science & IT') { console.error('  bcaGuideSpecFor missed by slug'); failed++ }
  if (bcaGuideSpecFor(guide, 'cloud-computing', 'Cloud Computing')?.name !== 'Cloud Computing') { console.error('  bcaGuideSpecFor missed by name'); failed++ }
  const specFaq = clone(); specFaq[S].faqs.push({ q: 'Is Cloud Computing hard?', a: 'Fixture answer.', source: 'https://onlinejain.com/online-bca' })
  if (bcaGuideFaqsForSpec(run(specFaq).guide, 'Computer Science & IT').some(f => /Cloud/.test(f.q))) { console.error('  bcaGuideFaqsForSpec kept another spec\'s FAQ'); failed++ }
  // BCA page rules: exam line and eligibility answer.
  const u0 = { id: 'jain-university-online' }
  if (bcaExamLine(u0, guide) !== 'Fixture exam line: online proctored examinations.') { console.error('  bcaExamLine ignored the guide exam mode'); failed++ }
  if (/online/i.test(bcaExamLine(u0, null))) { console.error('  bcaExamLine printed a mode without a guide'); failed++ }
  if (!/^Eligibility as JAIN publishes it: Fixture eligibility line/.test(bcaEligibilityAnswer('jain-university-online', 'JAIN', guide))) { console.error('  bcaEligibilityAnswer ignored the guide eligibility'); failed++ }
  if (/\d+\s*%/.test(bcaEligibilityAnswer('no-such-university', 'X', null))) { console.error('  neutral eligibility line states a percentage'); failed++ }
  // Profile programmes.BCA.eligibility (rendered on BCA pages since 2 Dec 2026).
  const ok = 'https://onlinejain.com/online-bca'
  const doms = ['onlinejain.com']
  const eligBad = [
    ['placeholder NOT FOUND', { value: 'NOT FOUND in page text', source: ok }],
    ['placeholder not stated', { value: 'Not stated on the BCA page', source: ok }],
    ['reviewer note', { value: '10+2 with 45% marks* (asterisked)', source: ok }],
    ['no source', { value: '10+2 from a recognised board', source: null }],
    ['other domain', { value: '10+2 from a recognised board', source: 'https://www.examplecolleges.com/jain' }],
    ['fee in eligibility', { value: '10+2 and a fee of ₹5,000', source: ok }],
  ]
  for (const [name, raw] of eligBad) {
    const r = validateBcaProfileEligibility(raw, doms)
    if (!r || !('problem' in r)) { console.error(`  MISSED profile eligibility ${name}:`, r); failed++ }
  }
  for (const v of ['10+2 or equivalent with minimum 45% aggregate (40% SC/ST and OBC)', '10+2 with Mathematics from a recognised board', '12th Pass']) {
    const r = validateBcaProfileEligibility({ value: v, source: ok }, doms)
    if (!r || !('value' in r)) { console.error(`  FALSE POSITIVE profile eligibility "${v}":`, r); failed++ }
  }
  if (!isAllowedSourceHost('ugc.gov.in', []) || isAllowedSourceHost('evilugc.gov.in.example.com', [])) { console.error('  regulator domain rule wrong'); failed++ }

  if (failed) { console.error(`check-bca-guides --self-test: ${failed} rule(s) failed`); process.exit(1) }
  console.log(`check-bca-guides --self-test: ${cases.length + ctxCases.length} injected defects caught, 2 warnings raised, ${controls.length} reader-safe controls accepted, fee leak blocked, page helpers OK, ${eligBad.length} bad profile eligibility values refused, clean fixture passes`)
}

function readSheet(rel, id) {
  // The sheet path must stay inside audits/verify/.
  const parts = []
  if (typeof rel === 'string') {
    const abs = resolve(ROOT, rel)
    if (!abs.startsWith(resolve(ROOT, 'audits', 'verify') + sep) || !existsSync(abs)) return null
    parts.push(readFileSync(abs, 'utf-8'))
  } else return null
  const json = join(ROOT, 'audits', 'verify', 'bca', `${id}.json`)
  if (existsSync(json)) parts.push(readFileSync(json, 'utf-8'))
  return parts.join('\n')
}

// Profile programmes.BCA.eligibility, which BCA pages print when no guide
// carries eligibility. A refused value falls back to the neutral line (safe),
// so this reports rather than blocks; fix the profile to show the value.
function reportProfileEligibility() {
  const dir = join(ROOT, 'data', 'university-profiles')
  if (!existsSync(dir)) return
  const shown = [], refused = []
  for (const f of readdirSync(dir).filter(x => x.endsWith('.json'))) {
    const id = f.replace(/\.json$/, '')
    let raw
    try { raw = JSON.parse(readFileSync(join(dir, f), 'utf-8')) } catch { continue }
    const progs = raw?.programmes ?? {}
    const key = Object.keys(progs).find(k => k.toLowerCase().replace(/[^a-z0-9]/g, '') === 'bca')
    if (!key || !progs[key]?.eligibility?.value) continue
    if (getBcaProfileEligibility(id)) { shown.push(id); continue }
    const r = validateBcaProfileEligibility(progs[key].eligibility, bcaGuideContext(id).allowedDomains)
    refused.push(`${id} (${r && 'problem' in r ? r.problem : 'no checkedOn date'})`)
  }
  console.log(`check-bca-guides: profile BCA eligibility printed for ${shown.length} universities; ${refused.length} refused (neutral line instead)${refused.length ? ': ' + refused.join('; ') : ''}`)
}

function main() {
  selfTest()
  if (process.argv.includes('--self-test')) return
  reportProfileEligibility()
  if (!existsSync(DIR)) { console.log('check-bca-guides: no data/bca-guides/ yet, nothing to check'); return }
  const files = readdirSync(DIR).filter(f => f.endsWith('.json'))
  let bad = 0
  for (const f of files) {
    const id = f.replace(/\.json$/, '')
    let raw
    try { raw = JSON.parse(readFileSync(join(DIR, f), 'utf-8')) } catch (e) {
      console.error(`  ${f}: not valid JSON: ${e.message}`); bad++; continue
    }
    if (raw?.fixture === true) { console.error(`  ${f}: is a development fixture; it must never sit in data/bca-guides/`); bad++; continue }
    const ctx = { ...bcaGuideContext(id), verifySheetText: readSheet(raw?.verifySheet, id) }
    const { problems, warnings, notOnSite } = validateBcaGuide(raw, id, ctx)
    for (const w of warnings) console.warn(`  ${f}: WARNING ${w.path}: ${w.reason}`)
    if (notOnSite.length) console.log(`  ${f}: notOnSite (text only, no link): ${notOnSite.join(', ')}`)
    if (problems.length) {
      bad++
      console.error(`  ${f}: ${problems.length} problem(s)`)
      for (const p of problems) console.error(`    ${p.path}: ${p.reason}`)
    }
  }
  if (bad) {
    console.error(`check-bca-guides: ${bad} of ${files.length} file(s) failed. Fix the data; never loosen the rules.`)
    process.exit(1)
  }
  console.log(`check-bca-guides: ${files.length} file(s) clean`)
}

main()
