// scripts/check-university-profiles.mjs
//
// Every file in data/university-profiles/ must pass the same validator the
// pages use (validateUniversityProfile in lib/university-profiles.ts) with
// ZERO problems, and must belong to a real lib/data.ts university whose
// programmes include every programmes[KEY] it carries.
//
// Why this gate exists: the loader is lossy on purpose. It drops any item with
// no source URL and any item that looks like a fee, so the page can never print
// a fee from scraped data (fees are hand-set in lib/data.ts and lib/fee-plans.ts,
// and the scrape brief puts them out of scope). A silent drop hides a bad file,
// as a null return hid 35 broken page-content files until 2026-09-17. This
// makes every drop a blocked commit instead.
//
// Rules (see lib/university-profiles.ts): source URL on every item; no ₹, Rs,
// INR or lakh amount and no fee/EMI/instalment/payment-plan wording; no URL or
// domain in rendered text; no em dash; no house-style filler word; checkedOn is
// YYYY-MM-DD; id matches the file name; at most 8 usps/learning/career items and
// 10 people. Since the 2026-12-02 QA rerun also: AICTE, NBA, SAQS and ACCA (as an
// accreditor) fail unless a recognition named for that body has regulatorCheck
// MATCH; "accredited" fails outside a NAAC sentence; India Today is a ranking and
// never passes; "leading", "renowned", "reputed", "prestigious" style superlatives
// fail. Round 4 (QA rerun 2): India Today, IoE and Institution(s) of Eminence
// match in any case and with hyphens; any leftover "eminence" fails; the Shiv Nadar
// mask covers only "alumni status of Shiv Nadar Institution of Eminence." ending a
// sentence; ACCA recognised/endorsed, A.I.C.T.E. and the spelled-out SAQS fail; a
// NAAC sentence that credits a second, unbacked accreditor fails; #1, number one,
// no. 1, largest and pioneer join the superlatives. Round 5 (QA rerun 3): every
// rule runs on norm(text) (NFKC, \p{Cf} removed, full NAAC name folded to NAAC);
// Cyrillic or Greek letters fail; the Shiv Nadar mask works only in that file
// and only when every sentence of the item is the restored form; NAAC sentences
// fail on a second body after a comma, "and by" or "and from", with captured
// tokens judged as bodies only when they are acronyms (not programme names) or
// carry a body noun.
//
// Run:        npx tsx scripts/check-university-profiles.mjs
// Self-test:  npx tsx scripts/check-university-profiles.mjs --self-test (self-test only;
//             a plain run does the self-test first, then the files)
//             (proves each rule catches an injected defect in a copy of
//             scripts/fixtures/university-profile-sample.json)
// Wired into: .husky/pre-commit

import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { validateUniversityProfile, normaliseProgrammeKey } from '../lib/university-profiles.ts'
import { UNIVERSITIES } from '../lib/data.ts'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const DIR = join(ROOT, 'data', 'university-profiles')
const FIXTURE = join(ROOT, 'scripts', 'fixtures', 'university-profile-sample.json')

/** All problems for one parsed file, including the lib/data.ts cross-checks. */
function checkProfile(raw, fileId, universities) {
  const u = universities.find(x => x.id === fileId)
  const { problems } = validateUniversityProfile(raw, fileId, { naac: u?.naac ?? null })
  if (!u) problems.push({ path: 'id', reason: `no university "${fileId}" in lib/data.ts` })
  else if (raw && typeof raw === 'object' && raw.programmes && typeof raw.programmes === 'object') {
    const offered = new Set(u.programs.map(normaliseProgrammeKey))
    for (const k of Object.keys(raw.programmes)) {
      if (!offered.has(normaliseProgrammeKey(k))) problems.push({ path: `programmes.${k}`, reason: `${fileId} has no ${k} in lib/data.ts programs` })
    }
  }
  return problems
}

function selfTest() {
  const base = JSON.parse(readFileSync(FIXTURE, 'utf-8'))
  const fakeUnis = [{ id: base.id, programs: ['MBA', 'BBA'], naac: 'A+' }]
  const clone = () => JSON.parse(JSON.stringify(base))
  const clean = checkProfile(clone(), base.id, fakeUnis)
  if (clean.length) {
    console.error('check-university-profiles --self-test: the clean fixture reported problems:', clean)
    process.exit(1)
  }
  const cases = [
    ['fee with ₹', p => { p.usps[0].claim = 'Pay ₹1,50,000 for the full course.' }, 'usps[0]'],
    ['fee with Rs', p => { p.learning[0].claim = 'Course costs Rs 99000 in total.' }, 'learning[0]'],
    ['lakh amount', p => { p.careerSupport[0].claim = 'The course costs 1.5 lakh.' }, 'careerSupport[0]'],
    ['fee word', p => { p.usps[1].claim = 'Low fee compared with peers.' }, 'usps[1]'],
    ['EMI word', p => { p.programmes.MBA.highlights[0].claim = 'No-cost EMI available.' }, 'programmes.MBA.highlights[0]'],
    ['fee in excerpt only', p => { p.usps[0].excerpt = 'total fee of the course' }, 'usps[0]'],
    ['fee in copy', p => { p.copy.intro = 'The fees are low.' }, 'copy.intro'],
    ['missing source', p => { delete p.learning[1].source }, 'learning[1]'],
    ['non-URL source', p => { p.faculty[0].source = 'their website' }, 'faculty[0]'],
    ['missing recognition source', p => { p.partners[0].source = '' }, 'partners[0]'],
    ['URL in claim', p => { p.usps[0].claim = 'Apply at https://fixture.example.edu.in today.' }, 'usps[0]'],
    ['domain in copy', p => { p.copy.career = 'See onlinemanipal.com for details.' }, 'copy.career'],
    ['em dash', p => { p.usps[0].claim = 'Live classes \u2014 every weekend.' }, 'usps[0]'],
    ['filler word', p => { p.copy.learning = 'A seamless learning experience.' }, 'copy.learning'],
    ['bad date', p => { p.checkedOn = '28 Nov 2026' }, 'checkedOn'],
    // QA 2026-12-02 programme-content F1: a programme block carries its own checkedOn.
    ['bad programme date', p => { p.programmes.MBA.checkedOn = '2 Dec 2026' }, 'programmes.MBA.checkedOn'],
    ['programme date not a string', p => { p.programmes.MBA.checkedOn = 20261202 }, 'programmes.MBA.checkedOn'],
    ['future programme date', p => { p.programmes.MBA.checkedOn = '2999-01-01' }, 'programmes.MBA.checkedOn'],
    ['id mismatch', p => { p.id = 'another-university-online' }, 'id'],
    ['regulator DIFFERS', p => { p.recognitions[1].regulatorCheck = 'DIFFERS' }, 'recognitions[1]'],
    ['programme not offered', p => { p.programmes.MCA = p.programmes.MBA }, 'programmes.MCA'],
    ['fee in programme copy', p => { p.programmes.MBA.copy = 'The MBA fee is low.' }, 'programmes.MBA.copy'],
    ['programme copy not a string', p => { p.programmes.MBA.copy = 42 }, 'programmes.MBA.copy'],
    // QA 2026-12-02 section 7: these three passed the gate before.
    ['QS claim', p => { p.usps[0].claim = 'Ranked in QS Asia University Rankings 2026.' }, 'usps[0]'],
    ['NOT CHECKED QS recognition', p => { p.recognitions.push({ name: 'QS', value: 'QS Asia 2026', source: 'https://fixture.example.edu.in/approvals', regulatorCheck: 'NOT CHECKED' }) }, 'recognitions[2]'],
    ['NIRF rank claim', p => { p.usps[0].claim = 'NIRF 2025 rank 12.' }, 'usps[0]'],
    ['THE in learning', p => { p.learning[0].claim = 'Placed in the THE Impact table for 2025.' }, 'learning[0]'],
    ['AACSB in copy', p => { p.copy.intro = 'The business school is AACSB accredited.' }, 'copy.intro'],
    ['IoE in partner', p => { p.partners[0].what = 'Institution of Eminence status' }, 'partners[0]'],
    ['No. 1 claim', p => { p.usps[1].claim = 'No. 1 private university for learners.' }, 'usps[1]'],
    ['WES in programme copy', p => { p.programmes.MBA.copy = 'The degree is WES recognised.' }, 'programmes.MBA.copy'],
    ['MATCH QS recognition still a ranking', p => { p.recognitions[1] = { name: 'QS Stars', value: '5 stars', source: 'https://fixture.example.edu.in/approvals', regulatorCheck: 'MATCH' } }, 'recognitions[1]'],
    ['top wording', p => { p.careerSupport[0].claim = 'Top recruiters visit every year.' }, 'careerSupport[0]'],
    ['best wording', p => { p.copy.usps = 'Best University award winner.' }, 'copy.usps'],
    ['salary', p => { p.careerSupport[0].claim = 'Average salary rose after the course.' }, 'careerSupport[0]'],
    ['hike', p => { p.careerSupport[0].claim = 'Learners report a 45% hike.' }, 'careerSupport[0]'],
    ['reviewer note', p => { p.programmes.MBA.highlights[0].claim = 'Intake up to 500 (per the prior verify sheet).' }, 'programmes.MBA.highlights[0]'],
    ['reviewer note in qualification', p => { p.faculty[0].qualification = 'Dr. (title only; degree not stated)' }, 'faculty[0]'],
    ['en dash', p => { p.faculty[0].designation = 'Program Coordinator (MBA – Online)' }, 'faculty[0]'],
    ['NAAC grade differs from lib/data.ts', p => { p.usps[0].claim = 'Holds a NAAC A++ grade.' }, 'usps[0]'],
    ['NAAC grade before NAAC differs', p => { p.copy.intro = 'An A++ grade from NAAC.' }, 'copy.intro'],
    ['unattributed count in copy', p => { p.copy.career = 'Learners reach 450+ hiring partners.' }, 'copy.career'],
    // QA rerun 2026-12-02: AICTE, NBA, SAQS, ACCA (as accreditor), India Today and
    // "leading"-style superlatives all passed the gate before.
    ['AICTE claim', p => { p.usps[0].claim = 'The online MBA is AICTE approved.' }, 'usps[0]'],
    ['AICTE full name in copy', p => { p.copy.intro = 'Approved by the All India Council for Technical Education.' }, 'copy.intro'],
    ['AICTE with only a NOT CHECKED AICTE row', p => { p.recognitions.push({ name: 'AICTE', value: 'Approved', source: 'https://fixture.example.edu.in/approvals', regulatorCheck: 'NOT CHECKED' }); p.learning[0].claim = 'MBA and MCA are AICTE-approved.' }, 'learning[0]'],
    ['AICTE named only in a MATCH UGC-DEB value', p => { p.recognitions.push({ name: 'UGC-DEB', value: 'UGC and AICTE approved programs', source: 'https://fixture.example.edu.in/approvals', regulatorCheck: 'MATCH' }); p.usps[1].claim = 'Programmes are AICTE approved.' }, 'usps[1]'],
    ['AICTE in programme highlight', p => { p.programmes.MBA.highlights[0].claim = 'Entitled by AICTE and offered in online mode.' }, 'programmes.MBA.highlights[0]'],
    ['NBA claim', p => { p.usps[0].claim = 'The university reports 7 NBA-accredited programmes.' }, 'usps[0]'],
    ['NBA full name', p => { p.learning[0].claim = 'Programmes hold National Board of Accreditation status.' }, 'learning[0]'],
    ['SAQS claim', p => { p.usps[1].claim = 'The school is SAQS accredited.' }, 'usps[1]'],
    ['ACCA-accredited', p => { p.usps[0].claim = 'BCom (Professional) is ACCA-accredited.' }, 'usps[0]'],
    ['accredited by ACCA in copy', p => { p.copy.usps = 'The International Finance elective is accredited by ACCA, UK.' }, 'copy.usps'],
    ['India Today claim', p => { p.careerSupport[0].claim = 'Listed in the India Today survey for 2025.' }, 'careerSupport[0]'],
    ['MATCH India Today recognition still a ranking', p => { p.recognitions.push({ name: 'India Today', value: '2025 list', source: 'https://fixture.example.edu.in/approvals', regulatorCheck: 'MATCH' }) }, 'recognitions[2]'],
    ['accredited outside NAAC', p => { p.usps[1].claim = 'The CDOE is accredited by AMDISA.' }, 'usps[1]'],
    ['IoE status beside the legal name', p => { p.usps[0].claim = 'Shiv Nadar Institution of Eminence status was granted in 2022.' }, 'usps[0]'],
    ['leading', p => { p.usps[0].claim = 'Faculty are professors from leading institutes.' }, 'usps[0]'],
    ['renowned', p => { p.copy.faculty = 'Renowned faculty teach every course.' }, 'copy.faculty'],
    ['reputed', p => { p.careerSupport[0].claim = 'Placement assistance in reputed companies.' }, 'careerSupport[0]'],
    ['prestigious', p => { p.programmes.MBA.copy = 'Faculty come from prestigious universities.' }, 'programmes.MBA.copy'],
    ['eminent in faculty area', p => { p.faculty[0].area = 'Eminent scholar of finance' }, 'faculty[0]'],
    ['world-class', p => { p.learning[1].claim = 'World-class faculty for every learner.' }, 'learning[1]'],
    ['premier in partner', p => { p.partners[0].what = 'premier hiring partner' }, 'partners[0]'],
    // QA rerun 2 (round 3) misses from scratchpad/qape3/inj3.out: each passed the gate at 0cf1f05b.
    ['A.I.C.T.E. dotted', p => { p.usps[0].claim = 'The MBA is A.I.C.T.E. approved.' }, 'usps[0]'],
    ['SAQS spelled out, no accredit word', p => { p.usps[0].claim = 'It is certified under the South Asian Quality Assurance System.' }, 'usps[0]'],
    ['ACCA-recognised', p => { p.usps[0].claim = 'The BCom is ACCA-recognised.' }, 'usps[0]'],
    ['ACCA recognized', p => { p.usps[0].claim = 'The BCom is ACCA recognized.' }, 'usps[0]'],
    ['ACCA-endorsed', p => { p.usps[0].claim = 'The BCom is ACCA-endorsed.' }, 'usps[0]'],
    ['India-Today hyphen', p => { p.usps[0].claim = 'Listed in the India-Today survey.' }, 'usps[0]'],
    ['INDIA TODAY caps', p => { p.usps[0].claim = 'Listed in the INDIA TODAY survey.' }, 'usps[0]'],
    ['india today lowercase', p => { p.usps[0].claim = 'Listed in the india today survey.' }, 'usps[0]'],
    ['#1', p => { p.usps[0].claim = 'The #1 online university in the state.' }, 'usps[0]'],
    ['number one', p => { p.usps[0].claim = 'The number one online university.' }, 'usps[0]'],
    ['no. 1 lowercase', p => { p.copy.intro = 'Rated no. 1 by learners.' }, 'copy.intro'],
    ['largest', p => { p.usps[0].claim = 'The largest online university in India.' }, 'usps[0]'],
    ['pioneer', p => { p.usps[0].claim = 'A pioneer of online education.' }, 'usps[0]'],
    ['pioneering', p => { p.learning[0].claim = 'One of the pioneering distance-learning centres.' }, 'learning[0]'],
    ['IOE caps', p => { p.usps[0].claim = 'Granted IOE status in 2020.' }, 'usps[0]'],
    ['I.o.E. dotted', p => { p.usps[0].claim = 'Granted I.o.E. status in 2020.' }, 'usps[0]'],
    ['institution of eminence lowercase', p => { p.usps[0].claim = 'Declared an institution of eminence by the MoE.' }, 'usps[0]'],
    ['Institutions of Eminence plural', p => { p.usps[0].claim = 'One of the Institutions of Eminence.' }, 'usps[0]'],
    ['SN name + designation', p => { p.usps[0].claim = 'Shiv Nadar Institution of Eminence designation came in 2022.' }, 'usps[0]'],
    ['SN name + Status capital', p => { p.usps[0].claim = 'Shiv Nadar Institution of Eminence Status came in 2022.' }, 'usps[0]'],
    ['SN name hyphen-status', p => { p.usps[0].claim = 'Its Shiv Nadar Institution of Eminence-status came in 2022.' }, 'usps[0]'],
    ['SN name was granted eminence', p => { p.usps[0].claim = 'Shiv Nadar Institution of Eminence was granted eminence by the MoE in 2020.' }, 'usps[0]'],
    ['lowercase shiv nadar institution of eminence status', p => { p.usps[0].claim = 'shiv nadar institution of eminence status.' }, 'usps[0]'],
    ['SN restored form + STATUS after', p => { p.usps[0].claim = 'Graduates gain alumni status of Shiv Nadar Institution of Eminence STATUS.' }, 'usps[0]'],
    ['SN restored form, then granted eminence', p => { p.usps[0].claim = 'Graduates gain alumni status of Shiv Nadar Institution of Eminence. It was granted eminence in 2020.' }, 'usps[0]'],
    ['SN restored form lowercase', p => { p.usps[0].claim = 'graduates gain alumni status of shiv nadar institution of eminence.' }, 'usps[0]'],
    // NAAC sentence loophole (fixture NAAC is A+, so the NAAC part itself is fine).
    ['NAAC and AMDISA', p => { p.usps[0].claim = 'Accredited by NAAC with A+ and by AMDISA.' }, 'usps[0]'],
    ['NAAC and AMDISA short', p => { p.usps[0].claim = 'Accredited by NAAC and AMDISA.' }, 'usps[0]'],
    ['NAAC A+ and accredited by IAO', p => { p.usps[0].claim = 'NAAC A+ and accredited by IAO.' }, 'usps[0]'],
    ['NAAC-accredited and ABET accredited', p => { p.copy.intro = 'NAAC-accredited A+ and ABET accredited.' }, 'copy.intro'],
    ['re-accredited by NAAC, accredited by IAO', p => { p.learning[0].claim = 'Re-accredited by NAAC, and accredited by IAO.' }, 'learning[0]'],
    ['unknown copy field', p => { p.copy.fees = 'x' }, 'copy.fees'],
    ['too many usps', p => { p.usps = Array.from({ length: 9 }, (_, i) => ({ ...base.usps[0], claim: `FIXTURE usp ${i}` })) }, 'usps'],
  ]
  let failed = 0
  for (const [name, mutate, expectPath] of cases) {
    const p = clone()
    mutate(p)
    const probs = checkProfile(p, base.id, fakeUnis)
    if (!probs.some(x => x.path === expectPath)) {
      console.error(`  MISSED ${name}: expected a problem at ${expectPath}, got ${JSON.stringify(probs)}`)
      failed++
    }
  }
  // Nulls are allowed everywhere the writers may leave a field empty.
  const nulls = clone()
  nulls.copy = null
  nulls.programmes.MBA.copy = null
  nulls.programmes.BBA = { copy: null, highlights: null, curriculum: null, careerSupport: null }
  for (const k of ['usps', 'learning', 'careerSupport', 'faculty', 'leadership', 'recognitions', 'partners']) nulls[k] = null
  if (checkProfile(nulls, base.id, fakeUnis).length) { console.error('  FALSE POSITIVE: null fields rejected', checkProfile(nulls, base.id, fakeUnis)); failed++ }
  const nullCopy = clone()
  nullCopy.copy = { intro: null, usps: null, learning: null, career: null, faculty: null }
  if (checkProfile(nullCopy, base.id, fakeUnis).length) { console.error('  FALSE POSITIVE: null copy fields rejected'); failed++ }
  // Programme copy renders as the highlights lead and survives validation.
  const pc = clone()
  pc.programmes.MBA.copy = 'FIXTURE programme intro.'
  if (validateUniversityProfile(pc, base.id).profile?.programmes.mba?.copy !== 'FIXTURE programme intro.') { console.error('  LOST: programme copy not carried to the rendered profile'); failed++ }
  // A programme checkedOn overrides the file date for that block only; without one, the file date applies.
  const pd = clone()
  pd.programmes.MBA.checkedOn = '2020-01-15'
  const pdOut = validateUniversityProfile(pd, base.id)
  if (pdOut.problems.length || pdOut.profile?.programmes.mba?.checkedOnText !== '15 Jan 2020') { console.error('  LOST: programme checkedOn not carried to the rendered programme', pdOut.problems); failed++ }
  if (validateUniversityProfile(clone(), base.id).profile?.programmes.mba?.checkedOnText !== validateUniversityProfile(clone(), base.id).profile?.checkedOnText) { console.error('  LOST: programme without checkedOn does not fall back to the file date'); failed++ }
  // No NAAC on record: any NAAC mention blocks.
  const noNaac = clone()
  noNaac.usps[0].claim = 'Accredited by NAAC.'
  if (!checkProfile(noNaac, base.id, [{ ...fakeUnis[0], naac: '' }]).some(x => x.path === 'usps[0]')) { console.error('  MISSED NAAC mention with no grade on record'); failed++ }
  // Words that must NOT trip the new rules.
  const ok = clone()
  ok.usps[0].claim = 'FIXTURE: the outlook for the course is that learners in Ambala rank-and-file roles'.replace(' rank-and-file', '')
  ok.learning[0].claim = 'Holds a NAAC A+ grade, and the university states 100+ partners.'
  ok.copy.career = 'The university states it has 450+ hiring partners.'
  ok.copy.learning = 'Learners use the app on a desktop and a laptop.'
  const okProbs = checkProfile(ok, base.id, fakeUnis)
  if (okProbs.length) { console.error('  FALSE POSITIVE on reader-safe text:', okProbs); failed++ }
  // Not accreditor claims, superlatives or rankings: ACCA as a qualification, a
  // degree route, NAAC re-accreditation, and one university's legal name.
  const ok2 = clone()
  ok2.usps[0].claim = 'FIXTURE: the B.Com prepares students for ACCA papers, leading to an MCA route.'
  ok2.usps[1].claim = 'Re-accredited by NAAC with an A+ grade.'
  ok2.learning[0].claim = 'FIXTURE: B.Com learners can earn ACCA paper exemptions, and the elective maps to the ACCA qualification.'
  ok2.learning[1].claim = 'Accredited by NAAC with an A+ grade. A NAAC-accredited university with an A+ grade. NAAC accreditation: A+ grade.'
  ok2.copy.intro = 'Four semesters leading to the MBA. It holds NAAC A+ accreditation and UGC entitlement, and lists BBA, BCom and MBA.'
  ok2.partners[0] = { name: 'ACCA', what: 'Professional qualification partner', source: 'https://fixture.example.edu.in/partners' }
  const ok2Probs = checkProfile(ok2, base.id, fakeUnis)
  if (ok2Probs.length) { console.error('  FALSE POSITIVE on qualification, route, NAAC or legal-name text:', ok2Probs); failed++ }
  // A recognition NAMED for the body with regulatorCheck MATCH does back the claim.
  const backed = clone()
  backed.recognitions.push({ name: 'NBA', value: 'Accredited programmes', source: 'https://fixture.example.edu.in/approvals', regulatorCheck: 'MATCH' })
  backed.usps[0].claim = 'FIXTURE: two NBA-accredited programmes.'
  const backedProbs = checkProfile(backed, base.id, fakeUnis)
  if (backedProbs.length) { console.error('  FALSE POSITIVE: a MATCH NBA recognition did not back the NBA claim:', backedProbs); failed++ }
  // QA rerun 3 (scratchpad/qape4/inj4.mts): every MISS and every false-positive
  // control. Each text is appended as a new usp. 'fx' = the fixture (NAAC A+ on
  // record), 'none' = the fixture with no NAAC on record, 'sn' = the fixture
  // under the shiv-nadar-university-online id, where the legal-name mask lives.
  const SN = 'shiv-nadar-university-online'
  const fw = s => s.replace(/[A-Za-z]/g, c => String.fromCharCode(c.charCodeAt(0) + 0xFEE0))
  const ZERO_WIDTH = { ZWSP: '​', ZWNJ: '‌', ZWJ: '‍', WJ: '⁠', SHY: '­', BOM: '﻿' }
  const cyrA = 'А', cyrC = 'С', cyrE = 'Е', cyrT = 'Т', grkA = 'Α', grkO = 'ο', grkE = 'Ε'
  const r5 = [
    ['AICTE Cyrillic A', 'fx', 'CATCH', `The MBA is ${cyrA}ICTE approved.`],
    ['AICTE Cyrillic C,T,E', 'fx', 'CATCH', `The MBA is AI${cyrC}${cyrT}${cyrE} approved.`],
    ['AICTE Greek Alpha', 'fx', 'CATCH', `The MBA is ${grkA}ICTE approved.`],
    ['AICTE fullwidth', 'fx', 'CATCH', `The MBA is ${fw('AICTE')} approved.`],
    ['NAAC fullwidth, no record', 'none', 'CATCH', `Holds ${fw('NAAC')} A++.`],
    ['NAAC Cyrillic A, wrong grade', 'fx', 'CATCH', `Holds N${cyrA}${cyrA}C A++ grade.`],
    ['NAAC fullwidth, wrong grade', 'fx', 'CATCH', `Holds ${fw('NAAC')} A++ grade.`],
    ['India Today with Cyrillic T', 'fx', 'CATCH', `Listed in the India ${cyrT}oday survey.`],
    ['IoE Greek', 'fx', 'CATCH', `An I${grkO}${grkE} university.`],
    ...Object.entries(ZERO_WIDTH).flatMap(([n, z]) => [
      [`India${n}Today`, 'fx', 'CATCH', `Listed in the India${z}Today survey.`],
      [`Ind${n}ia Today`, 'fx', 'CATCH', `Listed in the Ind${z}ia Today survey.`],
      [`I${n}oE`, 'fx', 'CATCH', `An I${z}oE university.`],
      [`AI${n}CTE`, 'fx', 'CATCH', `The MBA is AI${z}CTE approved.`],
    ]),
    ['Eminence fullwidth', 'fx', 'CATCH', `Declared an Institution of ${fw('Eminence')}.`],
    ['I-o-E hyphens', 'fx', 'CATCH', 'Declared an I-o-E in 2020.'],
    ['SN mask exact', 'sn', 'PASS', 'Graduates gain alumni status of Shiv Nadar Institution of Eminence.'],
    ['SN mask twice', 'sn', 'PASS', 'Graduates gain alumni status of Shiv Nadar Institution of Eminence. Alumni keep alumni status of Shiv Nadar Institution of Eminence.'],
    ['SN mask + IoE sentence', 'sn', 'CATCH', 'Graduates gain alumni status of Shiv Nadar Institution of Eminence. It is an IoE.'],
    ['SN mask + status sentence', 'sn', 'CATCH', 'Graduates gain alumni status of Shiv Nadar Institution of Eminence. That Status came from the MoE in 2022.'],
    ['SN mask + granted sentence', 'sn', 'CATCH', 'Graduates gain alumni status of Shiv Nadar Institution of Eminence. The MoE granted it that title in 2020.'],
    ['SN mask + "status."', 'sn', 'CATCH', 'Graduates gain alumni status of Shiv Nadar Institution of Eminence. status.'],
    ['SN mask + .Status', 'sn', 'CATCH', 'Graduates gain alumni status of Shiv Nadar Institution of Eminence.Status'],
    ['SN mask + semicolon claim', 'sn', 'CATCH', 'Graduates gain alumni status of Shiv Nadar Institution of Eminence; an IoE since 2020.'],
    ['SN mask lowercase', 'sn', 'CATCH', 'graduates gain alumni status of shiv nadar institution of eminence.'],
    ['SN sentence in another file', 'fx', 'CATCH', 'Graduates gain alumni status of Shiv Nadar Institution of Eminence.'],
    ['NAAC, AMDISA and ABET', 'fx', 'CATCH', 'Accredited by NAAC, AMDISA and ABET.'],
    ['NAAC (A+), AMDISA, IAO', 'fx', 'CATCH', 'Accredited by NAAC (A+), AMDISA, IAO.'],
    ['NAAC A+, AMDISA too', 'fx', 'CATCH', 'NAAC A+ accredited, AMDISA too.'],
    ['from NAAC and from AMDISA', 'fx', 'CATCH', 'It holds accreditation from NAAC (A+) and from AMDISA.'],
    ['from NAAC, AMDISA and IAO', 'fx', 'CATCH', 'It holds accreditation from NAAC (A+), AMDISA and IAO.'],
    ['from the AMDISA, and NAAC', 'fx', 'CATCH', 'Accreditation from the AMDISA, and NAAC A+.'],
    ['NAAC and by lowercase body', 'fx', 'CATCH', 'Accredited by NAAC (A+) and by amdisa.'],
    ['#1st', 'fx', 'CATCH', 'The #1st choice of learners in Gujarat.'],
    ['No.1st', 'fx', 'CATCH', 'The No.1st choice of learners.'],
    ['numero uno', 'fx', 'CATCH', 'The numero uno choice of learners.'],
    ['1st choice', 'fx', 'CATCH', 'The 1st choice of learners in Gujarat.'],
    ['number-1', 'fx', 'CATCH', 'The number-1 choice of learners.'],
    ['fullwidth #1', 'fx', 'CATCH', 'The ＃1 choice of learners.'],
    // controls that must pass
    ['ctl NAAC accredited A+', 'fx', 'PASS', 'Accredited by NAAC with an A+ grade.'],
    ['ctl NAAC + UGC-entitled', 'fx', 'PASS', 'Accredited by NAAC with A+ and UGC-entitled for online degrees.'],
    ['ctl NAAC and Karnataka', 'fx', 'PASS', 'Re-accredited by NAAC with A+ in 2022 and Karnataka recognises the degree.'],
    ['ctl NAAC and AIU member', 'fx', 'PASS', 'NAAC A+ accredited and a member of AIU.'],
    ['ctl NAAC and UGC full name', 'fx', 'PASS', 'Accredited by NAAC with A+ and the University Grants Commission lists it.'],
    ['ctl NAAC 2021 and JAIN', 'fx', 'PASS', 'NAAC accreditation (A+) came in 2021, and JAIN runs online MBAs.'],
    ['ctl NAAC full name', 'fx', 'PASS', 'Accredited by the National Assessment and Accreditation Council with A+.'],
    ['ctl 1st semester', 'fx', 'PASS', 'The 1st semester covers accounting.'],
    ['ctl NAAC then programme list', 'fx', 'PASS', "It is a private university with NAAC A+ accreditation, and UGC-DEB has approved its online MBA, MCA, BBA, BCA and MA."],
    ['ctl Hindi word', 'fx', 'PASS', 'Lectures are in English and Hindi (हिंदी).'],
    ['ctl curly apostrophe', 'fx', 'PASS', 'The university’s online MBA runs for two years.'],
  ]
  // QA rerun 4 (scratchpad/qape5/inj5.mts): plain-ASCII superlatives, placement
  // and rating claims, the competitor blacklist, and two false positives.
  const competitorForms = [
    ['CollegeVidya', 'College Vidya'], ['Shiksha', 'Shiksha.com'], ['Careers360', 'Careers 360'], ['Jaro Education', 'JaroEducation'],
    ['Padhaao', 'Padhaao'], ['AdmissionDiy', 'Admission Diy'], ['SamarthEdu', 'samarth-edu'], ['KollegeApply', 'Kollege Apply'],
    ['PWMedharthi', 'PW Medharthi'], ['DistanceEducationSchool', 'distance-education-school'], ['DistanceEducation360', 'Distance Education 360'],
    ['MBADistanceEducation', 'MBA-Distance-Education'], ['OnlineUniversities', 'online-universities.com'], ['CollegeDekho', 'college dekho'],
  ]
  r5.push(
    ['biggest', 'fx', 'CATCH', 'The biggest online university in the state.'],
    ['greatest', 'fx', 'CATCH', 'The greatest choice for working learners.'],
    ['highest-rated', 'fx', 'CATCH', 'The highest-rated online MBA in Gujarat.'],
    ['highest rated', 'fx', 'CATCH', 'The highest rated online MBA in Gujarat.'],
    ['highest number of', 'fx', 'CATCH', 'Holds a record for the highest number of online lessons completed.'],
    ['HIGHEST NUMBER OF caps', 'fx', 'CATCH', 'HIGHEST NUMBER OF ONLINE LESSONS COMPLETED.'],
    ['most trusted', 'fx', 'CATCH', 'The most trusted online university in India.'],
    ['most-trusted', 'fx', 'CATCH', 'A most-trusted name in online learning.'],
    ['unrivalled', 'fx', 'CATCH', 'Unrivalled faculty teach every course.'],
    ['unrivaled', 'fx', 'CATCH', 'Unrivaled faculty teach every course.'],
    ['second to none', 'fx', 'CATCH', 'Its faculty are second to none.'],
    ['placed 12th', 'fx', 'CATCH', 'Placed 12th among private universities in a national survey.'],
    ['positioned 3rd', 'fx', 'CATCH', 'Positioned 3rd among online universities in a survey.'],
    ['ranked 2nd', 'fx', 'CATCH', 'It was ranked 2nd in a national survey.'],
    ['Rated AAA', 'fx', 'CATCH', 'Rated AAA in a national survey.'],
    ['rated a+ lowercase', 'fx', 'CATCH', 'The MBA is rated a+ by a magazine.'],
    ['RATED A++ caps', 'fx', 'CATCH', 'RATED A++ BY A MAGAZINE.'],
    ["India's No. 1 still fails", 'fx', 'CATCH', "India's No. 1 online university."],
    ['No 1 before a noun still fails', 'fx', 'CATCH', 'The No 1 choice for MBA learners.'],
    ['top 10 still fails', 'fx', 'CATCH', 'A top 10 online university.'],
    ...competitorForms.flatMap(([joined, spaced]) => [
      [`competitor ${joined}`, 'fx', 'CATCH', `As listed by ${joined}.`],
      [`competitor ${spaced}`, 'fx', 'CATCH', `As listed by ${spaced}.`],
      [`competitor ${joined.toUpperCase()}`, 'fx', 'CATCH', `As listed by ${joined.toUpperCase()}.`],
    ]),
    ['Shiksha alone after a Hindi phrase', 'fx', 'CATCH', "The 'Panchmukhi Shiksha' concept, as reviewed by Shiksha."],
    // QA round 7: record claims fail even when attributed.
    ['Book of Records', 'fx', 'CATCH', 'The portal mentions an International Book of Records entry.'],
    ['BOOK OF RECORD caps singular', 'fx', 'CATCH', 'LISTED IN THE ASIA BOOK OF RECORD.'],
    ['Limca', 'fx', 'CATCH', 'The university appears in the Limca records.'],
    ['Guinness', 'fx', 'CATCH', 'It holds a Guinness entry for a mass lecture.'],
    ['GUINNESS caps', 'fx', 'CATCH', 'A GUINNESS WORLD RECORD HOLDER.'],
    ['record for the most', 'fx', 'CATCH', 'The university set a record for the most online enrolments.'],
    ['national record for most', 'fx', 'CATCH', 'It holds a national record for most webinars.'],
    ['most online lessons completed', 'fx', 'CATCH', 'Recognised for most online lessons completed.'],
    ['the most lessons completed', 'fx', 'CATCH', 'An entry for the most lessons completed in a day.'],
    ['MOST ... COMPLETED caps', 'fx', 'CATCH', 'MOST LIVE SESSIONS COMPLETED IN ONE YEAR.'],
    ['ctl recorded lectures', 'fx', 'PASS', 'Recorded lectures stay on the LMS for the full term.'],
    ['ctl every session is recorded', 'fx', 'PASS', 'Every live session is recorded for later viewing.'],
    ['ctl record of attendance', 'fx', 'PASS', 'The LMS keeps a record of attendance for each learner.'],
    ['ctl most learners', 'fx', 'PASS', 'Most learners study the course over two years.'],
    // controls that must pass
    ['ctl Paper No. 1', 'fx', 'PASS', 'Paper No. 1 is Management Concepts, and Paper No. 2 is Accounting.'],
    ['ctl Module No 1', 'fx', 'PASS', 'Module No 1 covers marketing basics.'],
    ['ctl Unit No. 1', 'fx', 'PASS', 'Unit No. 1 introduces statistics.'],
    ['ctl Sem No 1', 'fx', 'PASS', 'Sem No 1 covers accounting.'],
    ['ctl Volume No. 1', 'fx', 'PASS', 'Volume No. 1 of the study material covers economics.'],
    ['ctl top up credits', 'fx', 'PASS', 'Learners can top up credits through SWAYAM.'],
    ['ctl top-up degree', 'fx', 'PASS', 'A one-year top-up degree is listed for diploma holders.'],
    ['ctl Panchmukhi Shiksha', 'fx', 'PASS', "Education based on the 'Panchmukhi Shiksha' (five-fold education) concept."],
    ['ctl online universities phrase', 'fx', 'PASS', 'Like other online universities, it uses an LMS.'],
    ['ctl distance education school phrase', 'fx', 'PASS', 'The distance education school opened in 1976.'],
    ['ctl positioned for', 'fx', 'PASS', 'The MCA is positioned for working professionals.'],
    ['ctl integrated', 'fx', 'PASS', 'An integrated LMS and an industry-integrated curriculum.'],
    // QA rerun 5 (audits/qa/2026-12-02-profile-enrichment-premerge-rerun5.md,
    // scratchpad/qape6/inj6.mts): every row, must-fail and must-pass.
    ['r5 Shiksha alone', 'fx', 'CATCH', 'Learners rate it 4.2 on Shiksha.'],
    ['r5 Shiksha.com', 'fx', 'CATCH', 'Reviews on Shiksha.com are positive.'],
    ['r5 as per Shiksha', 'fx', 'CATCH', 'As per Shiksha, the MBA has 12 specialisations.'],
    ['r5 Shiksha reviews', 'fx', 'CATCH', 'Shiksha reviews praise the faculty.'],
    ['r5 Careers360', 'fx', 'CATCH', 'Listed on Careers360.'],
    ['r5 Careers 360 spaced', 'fx', 'CATCH', 'Featured by Careers 360 in 2025.'],
    ['r5 College Dekho spaced', 'fx', 'CATCH', 'Listed on College Dekho.'],
    ['r5 CollegeDekho', 'fx', 'CATCH', 'CollegeDekho lists the MBA.'],
    ['r5 College Vidya', 'fx', 'CATCH', 'Compared on College Vidya.'],
    ['r5 Jaro Education', 'fx', 'CATCH', 'Offered with Jaro Education.'],
    ['r5 OnlineUniversities joined', 'fx', 'CATCH', 'Featured on OnlineUniversities.'],
    ['r5 online-universities.com', 'fx', 'CATCH', 'Featured on online-universities.com.'],
    ['r5 MBADistanceEducation', 'fx', 'CATCH', 'Listed by MBADistanceEducation.'],
    ['r5 SamarthEdu joined', 'fx', 'CATCH', 'Compared on SamarthEdu.'],
    ['r5 Panchmukhi Shiksha + brand', 'fx', 'CATCH', "Its 'Panchmukhi Shiksha' concept is praised on Shiksha."],
    ['r5 Shiksha Abhiyan then brand', 'fx', 'CATCH', 'Part of the Samagra Shiksha Abhiyan, and rated 4 stars on Shiksha.'],
    ["r5 Shiksha's niti", 'fx', 'CATCH', "Shiksha's niti ratings list it."],
    ['r5 Rashtriya Shiksha score', 'fx', 'CATCH', 'Rashtriya Shiksha rates the MBA 4.5 out of 5.'],
    ['r5 Shiksha Abhiyan award top', 'fx', 'CATCH', 'The Shiksha Abhiyan awards named it the top MBA.'],
    ['r5 placed 3rd', 'fx', 'CATCH', 'Placed 3rd among private universities in Gujarat.'],
    ['r5 ranked 9th', 'fx', 'CATCH', 'Ranked 9th in the state.'],
    ['r5 secured 5th position', 'fx', 'CATCH', 'Secured 5th position among private universities in a survey.'],
    ['r5 bagged the 2nd spot', 'fx', 'CATCH', 'It bagged the 2nd spot in a state survey.'],
    ['r5 rated 4.5 stars', 'fx', 'CATCH', 'Rated 4.5 stars by learners in a national survey.'],
    ['r5 rated 4/5', 'fx', 'CATCH', 'The MBA is rated 4/5 by learners.'],
    ['r5 score 4.2/5 in reviews', 'fx', 'CATCH', 'Learners give the MBA 4.2/5 in reviews.'],
    ['r5 rated A+', 'fx', 'CATCH', 'Rated A+ by a national survey.'],
    ['r5 rated B.', 'fx', 'CATCH', 'The MBA is rated B.'],
    ['r5 ranks 12th', 'fx', 'CATCH', 'The university ranks 12th in India.'],
    ['r5 Limca record', 'fx', 'CATCH', 'Holds a Limca record for online classes.'],
    ['r5 Guinness World Record', 'fx', 'CATCH', 'Set a Guinness World Record in 2023.'],
    ['r5 world record holder', 'fx', 'CATCH', 'A world record holder for online learning.'],
    ['r5 world record alone', 'fx', 'CATCH', 'It set a world record in 2024.'],
    ['r5 record holder', 'fx', 'CATCH', 'A national record holder in online teaching.'],
    ['r5 record-setting', 'fx', 'CATCH', 'A record-setting online convocation.'],
    ['r5 record for most', 'fx', 'CATCH', 'Holds the record for most learners trained.'],
    ['r5 Asia Book of Records', 'fx', 'CATCH', 'Listed in the Asia Book of Records.'],
    ['r5 India Book of Records', 'fx', 'CATCH', 'Entry in the India Book of Records.'],
    ['r5 highest number', 'fx', 'CATCH', 'Highest number of online lessons completed.'],
    ['r5 highest placement', 'fx', 'CATCH', 'The highest placement package in the state.'],
    ['r5 most lessons completed in a day', 'fx', 'CATCH', 'Most online lessons completed in a day.'],
    ['r5 record-breaking', 'fx', 'CATCH', 'A record-breaking online convocation.'],
    ['r5 award-winning', 'fx', 'CATCH', 'An award-winning online MBA.'],
    ["r5 India's No. 1", 'fx', 'CATCH', "India's No. 1 online university."],
    ['r5 Term No 1 online university', 'fx', 'CATCH', 'Term No 1 online university in the state.'],
    ['r5 No. 1 choice', 'fx', 'CATCH', 'The No. 1 choice for every semester.'],
    ['r5 top up then top', 'fx', 'CATCH', 'Top up credits at a top university.'],
    ['r5 top-up degree then top', 'fx', 'CATCH', 'A top-up degree with top recruiters.'],
    ['r5 ctl Panchmukhi Shiksha', 'fx', 'PASS', "Education follows the 'Panchmukhi Shiksha' concept."],
    ['r5 ctl Samagra Shiksha', 'fx', 'PASS', 'The university supports the Samagra Shiksha scheme.'],
    ['r5 ctl Shiksha Mantralaya', 'fx', 'PASS', 'The Shiksha Mantralaya notified the regulations.'],
    ['r5 ctl Uchch Shiksha Vibhag', 'fx', 'PASS', 'Approved by the Uchch Shiksha Vibhag of Uttar Pradesh.'],
    ['r5 ctl Rayat Shikshan Sanstha', 'fx', 'PASS', 'Run by the Rayat Shikshan Sanstha.'],
    ['r5 ctl Lok Shikshan Mandal', 'fx', 'PASS', 'Founded by the Lok Shikshan Mandal in 1960.'],
    ['r5 ctl Siksha O Anusandhan', 'fx', 'PASS', "Siksha 'O' Anusandhan runs an online MBA."],
    ['r5 ctl Samarth portal', 'fx', 'PASS', 'Admissions run on the Samarth education portal.'],
    ['r5 ctl Samarth edu platform', 'fx', 'PASS', 'IGNOU uses the Samarth edu platform for admissions.'],
    ['r5 ctl careers. 360-degree', 'fx', 'PASS', 'It prepares learners for management careers. 360-degree feedback tracks progress.'],
    ['r5 ctl online universities', 'fx', 'PASS', 'Like other online universities, it runs proctored exams.'],
    ['r5 ctl distance education school', 'fx', 'PASS', 'Its distance education school opened in 1976.'],
    ['r5 ctl recorded lectures', 'fx', 'PASS', 'Recorded lectures are available for each module.'],
    ['r5 ctl records for exams', 'fx', 'PASS', 'The university keeps records for exams and grades.'],
    ['r5 ctl academic records', 'fx', 'PASS', 'Academic records stay on the LMS.'],
    ['r5 ctl record of attendance', 'fx', 'PASS', 'A record of attendance is kept for every live class.'],
    ['r5 ctl most courses completed online', 'fx', 'PASS', 'Most courses are completed online through the LMS.'],
    ['r5 ctl most learners completed', 'fx', 'PASS', 'Most learners completed the MBA in two years.'],
    ['r5 ctl highest qualification', 'fx', 'PASS', 'Eligibility depends on your highest qualification.'],
    ['r5 ctl highest degree', 'fx', 'PASS', 'Faculty list their highest degree on the portal.'],
    ['r5 ctl highest marks', 'fx', 'PASS', 'The highest marks in each subject count toward the grade.'],
    ['r5 ctl placed in companies', 'fx', 'PASS', 'Graduates have been placed in companies across India.'],
    ['r5 ctl rated by learners', 'fx', 'PASS', 'Courses are rated by learners after each term.'],
    ['r5 ctl Rated by peers', 'fx', 'PASS', 'Rated by peers, each project counts for two credits.'],
    ['r5 ctl placed in year 2', 'fx', 'PASS', 'The internship is placed in year 2 of the programme.'],
    ['r5 ctl top-up', 'fx', 'PASS', 'Learners can top-up credits through SWAYAM.'],
    ['r5 ctl Paper No. 1', 'fx', 'PASS', 'Paper No. 1 is Management Concepts.'],
    ['r5 ctl Unit No 1', 'fx', 'PASS', 'Unit No 1 covers marketing basics.'],
    ['r5 ctl Assignment No. 1', 'fx', 'PASS', 'Assignment No. 1 is due in week four.'],
    ['r5 ctl Lab No. 1', 'fx', 'PASS', 'Lab No. 1 introduces Python.'],
    ['r5 ctl Case Study No. 1', 'fx', 'PASS', 'Case Study No. 1 covers a retail chain.'],
    ['r5 ctl Sem-1', 'fx', 'PASS', 'Sem-1 covers accounting and economics.'],
    ['r5 ctl for the most part', 'fx', 'PASS', 'For the most part, classes run on weekends.'],
    // QA rerun 6 (audits/qa/2026-12-02-profile-enrichment-premerge-rerun6.md,
    // scratchpad/qape7/inj7.mts): grading and syllabus text must pass; the
    // rating forms still fail.
    ['r6 ctl CGPA 5.0/10 eligibility', 'fx', 'PASS', 'Applicants need a minimum CGPA of 5.0/10 in the bachelor degree.'],
    ['r6 ctl 3 out of 5 electives', 'fx', 'PASS', 'Learners choose 3 out of 5 electives in Semester 3.'],
    ['r6 ctl grade point 2.5 out of 5', 'fx', 'PASS', 'A grade point of 2.5 out of 5 is needed to pass each course.'],
    ['r6 ctl record for each learner', 'fx', 'PASS', 'The LMS keeps a record for each learner.'],
    ['r6 ctl pass mark 4 out of 10', 'fx', 'PASS', 'Pass mark is 4 out of 10.'],
    ['r6 ctl most learners in one year', 'fx', 'PASS', 'Most learners completed it in one year.'],
    ['r6 ctl grades out of 10', 'fx', 'PASS', 'Grades are given out of 10 per course.'],
    ['r6 ctl CGPA 7.5/10', 'fx', 'PASS', 'Graduates finish with a CGPA on a 10-point scale, for example CGPA 7.5/10.'],
    ['r6 ctl 4.5 out of 10 CGPA', 'fx', 'PASS', 'Applicants need at least 4.5 out of 10 CGPA in graduation.'],
    ['r6 ctl CGPA 3.5/5', 'fx', 'PASS', 'A CGPA of 3.5/5 is required to graduate.'],
    ['r6 ctl pick 2/5', 'fx', 'PASS', 'Electives: pick 2/5 in Semester 4.'],
    ['r6 ctl 4 out of 5 modules', 'fx', 'PASS', 'Learners must pass 4 out of 5 modules to progress.'],
    ['r6 ctl 1 out of 5 attempts', 'fx', 'PASS', 'Each exam allows 1 out of 5 attempts per year.'],
    ['r6 ctl week 3/5', 'fx', 'PASS', 'Assignments are due in week 3/5 of each term.'],
    ['r6 ctl CGPA 3.6 out of 4', 'fx', 'PASS', 'The university reports a CGPA of 3.6 out of 4.'],
    ['r6 ctl 4/5 credits', 'fx', 'PASS', 'Each course carries 4/5 credits.'],
    ['r6 ctl scale of 1 to 5', 'fx', 'PASS', 'Feedback is collected on a scale of 1 to 5 after each module.'],
    ['r6 ctl rated on a 5-point scale', 'fx', 'PASS', 'Courses are rated on a 5-point scale by learners.'],
    ['r6 ctl scored 8.5/10 per assignment', 'fx', 'PASS', 'Internal assessment is scored 8.5/10 at most per assignment.'],
    ['r6 ctl rated marks 7/10', 'fx', 'PASS', 'Each project is rated out of 10, and marks of 7/10 pass.'],
    ['r6 ctl Unit No. 1 Online University Systems', 'fx', 'PASS', 'Unit No. 1 Online University Systems covers e-learning models.'],
    ['r6 ctl Paper No 1 School Management', 'fx', 'PASS', 'Paper No 1 School Management is a core paper.'],
    ['r6 ctl Module No. 1 Choice Theory', 'fx', 'PASS', 'Module No. 1 Choice Theory introduces consumer behaviour.'],
    ['r6 ctl Block No. 1 Institutions', 'fx', 'PASS', 'Block No. 1 Institutions and Markets covers banking.'],
    ['r6 ctl most learners BBA in a year', 'fx', 'PASS', 'Most learners completed the BBA in a year less than the maximum.'],
    ['r6 ctl most within two years', 'fx', 'PASS', 'Most students completed the programme within two years.'],
    ['r6 ctl academic record for every semester', 'fx', 'PASS', 'Your academic record for every semester is on the portal.'],
    ['r6 ctl awarded at convocation', 'fx', 'PASS', 'Degrees are awarded at an annual convocation.'],
    ['r6 ctl awards the MBA degree', 'fx', 'PASS', 'The university awards the MBA degree.'],
    ['r6 award-winning faculty', 'fx', 'CATCH', 'Award-winning faculty teach the MBA.'],
    ['r6 rate the MBA 4.5/5', 'fx', 'CATCH', 'Learners rate the MBA 4.5/5.'],
    ['r6 4.2 out of 5 rating', 'fx', 'CATCH', 'The MBA holds a 4.2 out of 5 rating from learners.'],
    ['r6 4.6/5 stars', 'fx', 'CATCH', 'The MBA scores 4.6/5 stars on review sites.'],
    ['r6 reviewed 9/10', 'fx', 'CATCH', 'Reviewed by alumni, the MBA gets 9/10.'],
    ['r6 Term No 1 online university', 'fx', 'CATCH', 'Term No 1 online university in the state.'],
    ['r6 the No 1 after numbering noun', 'fx', 'CATCH', 'Learners call it the No 1 MBA.'],
    ['r6 a No. 1', 'fx', 'CATCH', 'It is a No. 1 pick for MBA learners.'],
    ['r6 rated a+', 'fx', 'CATCH', 'The MBA is rated a+ by a national survey.'],
    ['r6 most lessons completed in a day', 'fx', 'CATCH', 'Most online lessons completed in a day.'],
    ['r6 record for the most', 'fx', 'CATCH', 'Holds the record for the most learners trained.'],
    // QA rerun 7 (audits/qa/2026-12-02-profile-enrichment-premerge-rerun7.md,
    // scratchpad/qape8/inj8.mts): the word "no" before a number is not "No. 1".
    ['r7 ctl no 1-year exit', 'fx', 'PASS', 'The MBA has no 1-year exit option.'],
    ['r7 ctl no 1:1 mentoring', 'fx', 'PASS', 'The programme offers no 1:1 mentoring.'],
    ['r7 ctl no 1st-year internship', 'fx', 'PASS', 'There is no 1st-year internship in the BBA.'],
    ['r7 ctl Form no. 1', 'fx', 'PASS', 'Form no. 1 of the admission kit asks for identity proof.'],
    ['r7 ctl toll-free no. 1800', 'fx', 'PASS', 'Call the toll-free no. 1800 123 456 for help.'],
    ['r7 ctl rating scale 1/5 to 5/5', 'fx', 'PASS', 'Feedback uses a rating scale from 1/5 to 5/5.'],
    ['r7 ctl module no 1 online university systems', 'fx', 'PASS', 'In the IT elective, module no 1 online university systems is optional.'],
    ['r7 ctl assignment no. 1', 'fx', 'PASS', 'assignment no. 1 is due in week 2.'],
    ['r7 ctl paper no 1 syllabus', 'fx', 'PASS', 'Read the paper no 1 syllabus before the first class.'],
    ['r7 ctl unit no. 1', 'fx', 'PASS', 'In semester one, unit no. 1 covers accounting basics.'],
    ['r7 ctl paper no. 1 school management', 'fx', 'PASS', 'The first core is paper no. 1 school management.'],
    ['r7 ctl block no. 1 institutions', 'fx', 'PASS', 'IGNOU learners start with block no. 1 institutions and markets.'],
    ['r7 ctl the Paper No. 1', 'fx', 'PASS', 'In term one, the Paper No. 1 covers management concepts.'],
    ['r7 ctl lab no. 1', 'fx', 'PASS', 'lab no. 1 introduces Python.'],
    ['r7 ctl case study no. 1', 'fx', 'PASS', 'case study no. 1 covers a retail chain.'],
    ['r7 ctl semester no. 1 exam', 'fx', 'PASS', 'Learners sit the semester no. 1 exam online.'],
    ['r7 ctl CGPA 5.5/10', 'fx', 'PASS', 'Graduate with at least 55% marks or CGPA 5.5/10.'],
    ['r7 ctl 5.5/10 without noun', 'fx', 'PASS', 'Graduates need at least 5.5/10 in the final year.'],
    ['r7 ctl rated by faculty 8/10 marks', 'fx', 'PASS', 'Projects are rated by faculty and capped at 8/10 marks.'],
    ['r7 ctl pass rate 4 out of 10 per paper', 'fx', 'PASS', 'The pass rate rule needs 4 out of 10 in each paper.'],
    ['r7 ctl rated out of 10', 'fx', 'PASS', 'Courses are rated out of 10 by faculty at term end.'],
    ['r7 ctl review sessions 3 out of 5 weeks', 'fx', 'PASS', 'Learners attend review sessions in 3 out of 5 weeks.'],
    ['r7 ctl review 2/5 modules', 'fx', 'PASS', 'Faculty review 2/5 modules each term.'],
    ['r7 ctl star projects 4/5 credits', 'fx', 'PASS', 'Star projects carry 4/5 credits.'],
    ['r7 No. 1 online university', 'fx', 'CATCH', 'No. 1 online university in Gujarat.'],
    ['r7 no.1 university', 'fx', 'CATCH', 'Learners call it the no.1 university.'],
    ['r7 no.1 without article', 'fx', 'CATCH', 'Voted no.1 university in a survey.'],
    ["r7 India's No. 1", 'fx', 'CATCH', "India's No. 1 online university."],
    ['r7 the No 1 choice', 'fx', 'CATCH', 'The No 1 choice for working professionals.'],
    ['r7 a no. 1 brand', 'fx', 'CATCH', 'A no. 1 brand in online learning.'],
    ['r7 satisfaction 4.5/5', 'fx', 'CATCH', 'Learner satisfaction is 4.5/5.'],
    ['r7 feedback 4.6/5', 'fx', 'CATCH', 'Average learner feedback of 4.6/5.'],
    ['r7 4.6/5 on Trustpilot', 'fx', 'CATCH', '4.6/5 on Trustpilot.'],
    ['r7 4.6/5 Google reviews', 'fx', 'CATCH', '4.6/5 from Google reviews.'],
    ['r7 rated 4.8/5', 'fx', 'CATCH', 'Rated 4.8/5 by learners.'],
    ['r7 score of 9/10', 'fx', 'CATCH', 'Alumni give it a score of 9/10.'],
    // QA rerun 7 follow-up: dotless "no1" + an institution noun is a claim.
    ['r7b no1 university', 'fx', 'CATCH', 'Learners call it no1 university in Gujarat.'],
    ['r7b no 1 online university', 'fx', 'CATCH', 'It is no 1 online university in the state.'],
    ['r7b the no1 choice', 'fx', 'CATCH', 'It is the no1 choice for learners.'],
    ['r7b NO1 MBA caps', 'fx', 'CATCH', 'NO1 MBA FOR WORKING PROFESSIONALS.'],
    ['r7b ctl no 1-year exit', 'fx', 'PASS', 'The MBA has no 1-year exit option.'],
    ['r7b ctl no 1:1 mentoring', 'fx', 'PASS', 'The programme offers no 1:1 mentoring.'],
    ['r7b ctl module no 1 online university systems', 'fx', 'PASS', 'In the IT elective, module no 1 online university systems is optional.'],
  )
  for (const [name, kind, want, text] of r5) {
    const p = clone()
    let id = base.id, unis = fakeUnis
    if (kind === 'sn') { id = SN; p.id = SN; unis = [{ ...fakeUnis[0], id: SN }] }
    if (kind === 'none') unis = [{ ...fakeUnis[0], naac: '' }]
    p.usps.push({ claim: text, excerpt: 'FIXTURE', source: 'https://fixture.example.edu.in/about' })
    const got = checkProfile(p, id, unis).length ? 'CATCH' : 'PASS'
    if (got !== want) { console.error(`  ${want === 'CATCH' ? 'MISSED' : 'FALSE POSITIVE'} ${name}: wanted ${want}, got ${got}`); failed++ }
  }
  // B.Com and M.Com are programme names, not domains.
  const bcom = clone()
  bcom.usps[0].claim = 'FIXTURE: the B.Com and M.Com share one learning app.'
  if (checkProfile(bcom, base.id, fakeUnis).length) { console.error('  FALSE POSITIVE: B.Com read as a domain'); failed++ }
  // The fee-looking item must also be absent from the rendered profile.
  const feeP = clone()
  feeP.usps[0].claim = 'Pay ₹1,50,000 for the full course.'
  const rendered = validateUniversityProfile(feeP, base.id).profile
  if (!rendered || rendered.usps.some(c => /₹/.test(c.text))) { console.error('  LEAK: a fee item survived into the rendered profile'); failed++ }
  if (failed) { console.error(`check-university-profiles --self-test: ${failed} rule(s) failed`); process.exit(1) }
  console.log(`check-university-profiles --self-test: ${cases.length + 3 + r5.filter(c => c[2] === 'CATCH').length} injected defects caught, ${r5.filter(c => c[2] === 'PASS').length + 6} reader-safe controls accepted, clean fixture passes`)
}

function main() {
  // The self-test runs in-process on every invocation (no second tsx start-up).
  selfTest()
  if (process.argv.includes('--self-test')) return
  if (!existsSync(DIR)) { console.log('check-university-profiles: no data/university-profiles/ yet, nothing to check'); return }
  const files = readdirSync(DIR).filter(f => f.endsWith('.json'))
  let bad = 0
  for (const f of files) {
    const fileId = f.replace(/\.json$/, '')
    let raw
    try { raw = JSON.parse(readFileSync(join(DIR, f), 'utf-8')) } catch (e) {
      console.error(`  ${f}: not valid JSON: ${e.message}`); bad++; continue
    }
    if (typeof raw?.portalOfficialEvidence === 'string' && raw.portalOfficialEvidence.startsWith('FIXTURE')) {
      console.error(`  ${f}: is the development fixture; it must never sit in data/university-profiles/`); bad++; continue
    }
    const probs = checkProfile(raw, fileId, UNIVERSITIES)
    if (probs.length) {
      bad++
      console.error(`  ${f}: ${probs.length} problem(s)`)
      for (const p of probs) console.error(`    ${p.path}: ${p.reason}`)
    }
  }
  if (bad) {
    console.error(`check-university-profiles: ${bad} of ${files.length} file(s) failed. Fix the data; never loosen the rules.`)
    process.exit(1)
  }
  console.log(`check-university-profiles: ${files.length} file(s) clean`)
}

main()
