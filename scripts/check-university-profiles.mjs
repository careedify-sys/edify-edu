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
// 10 people.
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
  const { problems } = validateUniversityProfile(raw, fileId)
  const u = universities.find(x => x.id === fileId)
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
  const fakeUnis = [{ id: base.id, programs: ['MBA', 'BBA'] }]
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
    ['id mismatch', p => { p.id = 'another-university-online' }, 'id'],
    ['regulator DIFFERS', p => { p.recognitions[1].regulatorCheck = 'DIFFERS' }, 'recognitions[1]'],
    ['programme not offered', p => { p.programmes.MCA = p.programmes.MBA }, 'programmes.MCA'],
    ['fee in programme copy', p => { p.programmes.MBA.copy = 'The MBA fee is low.' }, 'programmes.MBA.copy'],
    ['programme copy not a string', p => { p.programmes.MBA.copy = 42 }, 'programmes.MBA.copy'],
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
  console.log(`check-university-profiles --self-test: ${cases.length + 2} injected defects caught, nulls accepted, clean fixture passes`)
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
