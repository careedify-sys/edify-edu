// Tests for the recipients query in campaign-repo.ts with a fake PostgREST.
// No network, no database, fake numbers only.
// Run: npx tsx lib/whatsapp/campaign-repo.test.mts
import assert from 'node:assert/strict'
import { createClient } from '@supabase/supabase-js'
import { supabaseCampaignRepo } from './campaign-repo'

let passed = 0
async function test(name: string, fn: () => Promise<void> | void) {
  await fn(); passed++; console.log('ok', name)
}

function fakeDb(rows: unknown[]) {
  const urls: string[] = []
  const fetch = async (input: RequestInfo | URL) => {
    urls.push(decodeURIComponent(String(input)))
    return new Response(JSON.stringify(rows), {
      status: 200, headers: { 'Content-Type': 'application/json', 'Content-Range': `0-${rows.length - 1}/${rows.length}` },
    })
  }
  const sb = createClient('http://fake.local', 'fake-key', { global: { fetch }, auth: { persistSession: false } })
  return { repo: supabaseCampaignRepo(sb as any), urls }
}

const row = (over: Record<string, unknown>) => ({
  id: 1, contact_id: 'c1', state: 'accepted', skip_reason: null, error_code: null, claimed_at: null, finished_at: null,
  wa_contacts: { phone_e164: '+919000000001' }, wa_messages: { status: 'failed', send_state: 'accepted', error_code: 131049 }, ...over,
})

await test('a webhook failure shows the code stored on the message', async () => {
  const { repo } = fakeDb([row({})])
  const { rows } = await repo.recipients('camp', null, 0, 100)
  assert.equal(rows[0].error_code, 131049)
  assert.equal(rows[0].message_status, 'failed')
})

await test('a send Meta refused keeps the code on the recipient', async () => {
  const { repo } = fakeDb([row({ state: 'failed', error_code: 131026, wa_messages: { status: null, send_state: 'failed', error_code: 131026 } })])
  const { rows } = await repo.recipients('camp', null, 0, 100)
  assert.equal(rows[0].error_code, 131026)
})

await test('no message and no code gives null, not undefined', async () => {
  const { repo } = fakeDb([row({ state: 'queued', wa_messages: null })])
  const { rows } = await repo.recipients('camp', null, 0, 100)
  assert.equal(rows[0].error_code, null)
})

await test('the Failed filter asks for refused sends and webhook failures', async () => {
  const { repo, urls } = fakeDb([])
  await repo.recipients('camp', 'failed', 0, 100)
  const u = urls[0]
  assert.match(u, /wa_messages!inner\(status,send_state,error_code\)/)
  assert.match(u, /wa_messages\.or=\(send_state\.eq\.failed,status\.eq\.failed\)/)
  // An unknown row whose message failed stays under Unknown, as in wa_campaign_stats.
  assert.match(u, /[?&]state=in\.\(failed,accepted\)/)
})

await test('other filters still match the recipient state only', async () => {
  const { repo, urls } = fakeDb([])
  await repo.recipients('camp', 'accepted', 0, 100)
  assert.match(urls[0], /[?&]state=eq\.accepted/)
  assert.doesNotMatch(urls[0], /wa_messages!inner/)
  assert.doesNotMatch(urls[0], /\.or=/)
})

console.log(`\n${passed} passed`)
