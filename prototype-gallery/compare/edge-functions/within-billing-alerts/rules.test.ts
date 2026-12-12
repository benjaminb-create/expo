import assert from 'node:assert/strict';
// Local tests for within-billing-alerts (node --experimental-strip-types --test). No network: fetch is never called.
import { test } from 'node:test';

import { makeHandler } from './handler.ts';
import { decideSend, renderAlertMail, COPY, COOLDOWN_MS, type AlertRow } from './rules.ts';

const NOW = Date.UTC(2026, 11, 12, 12, 0, 0);
const row = (over: Partial<AlertRow> = {}): AlertRow => ({
  id: 1,
  code: 'deletion_billing_blocked',
  severity: 'warning',
  ref: null,
  detail: 'cancel_unconfirmed',
  occurrences: 1,
  created_at: '2026-12-12T11:50:00.000Z',
  last_seen_at: '2026-12-12T11:50:00.000Z',
  ...over,
});
const APP_CODES = [
  'deletion_billing_blocked',
  'deleted_owner_check_failed',
  'deleted_owner_billing_record_missing',
  'deleted_owner_subscription_unverified',
  'deleted_owner_canceled',
  'deleted_owner_cancel_failed',
  'deleted_owner_refund',
  'withdrawal_received',
  'withdrawal_store_failed',
  'withdrawal_email_failed',
  'confirmation_email_failed',
  'renewal_reminder_failed',
  'routing_test',
];

test('every app code has what / why / what to do', () => {
  assert.deepEqual(Object.keys(COPY).sort(), [...APP_CODES].sort());
  for (const c of APP_CODES)
    for (const k of ['title', 'what', 'why', 'todo'] as const)
      assert.ok(COPY[c][k].length > 10, c + ' ' + k);
});

test('critical at once; warnings wait 3 hours after the last mail', () => {
  assert.deepEqual(decideSend({ rows: [], last_sent_at: null }, NOW), {
    send: false,
    reason: 'none',
  });
  assert.deepEqual(
    decideSend(
      { rows: [row({ severity: 'critical' })], last_sent_at: new Date(NOW - 60_000).toISOString() },
      NOW
    ),
    { send: true, reason: 'critical' }
  );
  assert.deepEqual(decideSend({ rows: [row()], last_sent_at: null }, NOW), {
    send: true,
    reason: 'first',
  });
  assert.deepEqual(
    decideSend(
      { rows: [row()], last_sent_at: new Date(NOW - COOLDOWN_MS + 1000).toISOString() },
      NOW
    ),
    { send: false, reason: 'cooldown' }
  );
  assert.deepEqual(
    decideSend({ rows: [row()], last_sent_at: new Date(NOW - COOLDOWN_MS).toISOString() }, NOW),
    { send: true, reason: 'cooldown_over' }
  );
});

test('the mail groups by code, critical first, with references and Copenhagen time', () => {
  const m = renderAlertMail([
    row({ id: 1 }),
    row({
      id: 2,
      code: 'deleted_owner_refund',
      severity: 'critical',
      ref: 'evt_Fixture1',
      detail: 'invoice.paid',
    }),
    row({
      id: 3,
      code: 'deleted_owner_canceled',
      severity: 'critical',
      ref: 'evt_Fixture1',
      detail: 'invoice.paid',
    }),
    row({
      id: 4,
      occurrences: 3,
      detail: 'stripe_error',
      last_seen_at: '2026-12-12T11:59:00.000Z',
    }),
  ]);
  assert.match(m.subject, /^\[CRITICAL\] ORIGIN billing: 3 kinds of alert \(6 in all\)$/);
  assert.ok(
    m.text.indexOf('A deleted account was charged') < m.text.indexOf('Account deletion blocked'),
    'critical first'
  );
  assert.match(m.text, /reference evt_Fixture1, reason invoice\.paid/);
  assert.match(
    m.text,
    /no reference, reason stripe_error, 3 times, last 12 Dec 2026, 12:59 Copenhagen time/
  );
  assert.match(m.text, /What to do: Decide the refund by hand in Stripe/);
  const t = renderAlertMail([row({ code: 'routing_test', detail: 'setup' })]);
  assert.equal(t.subject, '[Warning] ORIGIN billing: Test of the billing alert route');
  assert.match(t.text, /If you read this, billing alerts reach you/);
});

function fake(
  over: { authorized?: unknown; pending?: unknown; mailOk?: boolean; markThrows?: boolean } = {}
) {
  const calls: { name: string; body: Record<string, unknown> }[] = [],
    mails: { subject: string; text: string; idempotencyKey: string }[] = [];
  const h = makeHandler({
    rpc: async (name, body) => {
      calls.push({ name, body });
      if (name === 'within_billing_alerts_authorized') return over.authorized ?? true;
      if (name === 'within_billing_alerts_pending')
        return (
          over.pending ?? {
            rows: [row({ id: 7, code: 'routing_test', detail: 'setup' })],
            last_sent_at: null,
          }
        );
      if (name === 'within_billing_alerts_mark_sent') {
        if (over.markThrows) throw Error('down');
        return 1;
      }
      throw Error('unexpected rpc ' + name);
    },
    email: async (m) => {
      mails.push(m);
      return over.mailOk ?? true;
    },
    now: () => NOW,
  });
  return { h, calls, mails };
}
const post = (auth = 'Bearer ' + 's'.repeat(64)) =>
  new Request('https://fn/within-billing-alerts', {
    method: 'POST',
    headers: { authorization: auth },
    body: '{}',
  });

test('refuses without the right token, and never reads alerts then', async () => {
  const short = fake();
  assert.equal((await short.h(post('Bearer short'))).status, 401);
  assert.equal(short.calls.length, 0);
  const wrong = fake({ authorized: false });
  assert.equal((await wrong.h(post())).status, 401);
  assert.deepEqual(
    wrong.calls.map((c) => c.name),
    ['within_billing_alerts_authorized']
  );
  assert.equal((await fake().h(new Request('https://fn/x', { method: 'GET' }))).status, 405);
});

test('mails, then marks the rows sent', async () => {
  const f = fake();
  const r = await f.h(post());
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), {
    ok: true,
    pending: 1,
    sent: true,
    reason: 'first',
    marked: 1,
  });
  assert.equal(f.mails.length, 1);
  assert.equal(f.mails[0].idempotencyKey, 'within-billing-alerts:7-7-1');
  assert.deepEqual(
    f.calls.map((c) => c.name),
    [
      'within_billing_alerts_authorized',
      'within_billing_alerts_pending',
      'within_billing_alerts_mark_sent',
    ]
  );
  assert.deepEqual(f.calls[2].body, { p_ids: [7] });
});

test('a failed mail marks nothing (the next run tries again)', async () => {
  const f = fake({ mailOk: false });
  const r = await f.h(post());
  assert.equal(r.status, 502);
  assert.ok(!f.calls.some((c) => c.name === 'within_billing_alerts_mark_sent'));
});

test('a failed mark after a sent mail still answers 200', async () => {
  const f = fake({ markThrows: true });
  assert.equal((await f.h(post())).status, 200);
});

test('warnings inside the 3-hour pause are not mailed', async () => {
  const f = fake({
    pending: { rows: [row()], last_sent_at: new Date(NOW - 60 * 60 * 1000).toISOString() },
  });
  const r = await f.h(post());
  assert.deepEqual(await r.json(), { ok: true, pending: 1, sent: false, reason: 'cooldown' });
  assert.equal(f.mails.length, 0);
});
