// Edge function: within-billing-alerts (owner decision 12 Dec 2026). Wires the tested handler to Supabase and Resend.
// Deploy with verify_jwt = false: the caller is pg_cron, authenticated by the Vault secret billing_alerts_secret instead.
// Mail: the same Resend key, recipient and sender domain as Orion's health mails (within-orion-health is not touched).
import { makeHandler, parseRpcBody } from './handler.ts';

const env = (k: string) => Deno.env.get(k)?.trim() || undefined;
const SUPABASE_URL = env('SUPABASE_URL')!;
const SERVICE_KEY = env('SUPABASE_SERVICE_ROLE_KEY')!;

async function rpc(name: string, body: Record<string, unknown>): Promise<unknown> {
  const r = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${name}`, {
    method: 'POST',
    signal: AbortSignal.timeout(15_000),
    headers: {
      apikey: SERVICE_KEY,
      authorization: `Bearer ${SERVICE_KEY}`,
      'content-type': 'application/json',
    },
    body: JSON.stringify(body),
  });
  if (!r.ok) throw new Error(`rpc ${name} ${r.status}`);
  return parseRpcBody(await r.text());
}

async function email(m: { subject: string; text: string; idempotencyKey: string }) {
  const key = env('ORION_ALERT_RESEND_KEY') ?? env('ORIGIN_CONNECT_RESEND_KEY');
  const to = env('ORION_ALERT_EMAIL');
  if (!key || !to) {
    console.error('billing_alerts: ORION_ALERT_EMAIL or Resend key missing, alert not sent');
    return false;
  }
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    signal: AbortSignal.timeout(15_000),
    headers: {
      authorization: `Bearer ${key}`,
      'content-type': 'application/json',
      'idempotency-key': m.idempotencyKey.slice(0, 256),
    },
    body: JSON.stringify({
      from: env('BILLING_ALERT_FROM') ?? 'ORIGIN billing <connect@auth.originwithin.me>',
      to: to
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      subject: m.subject,
      text: m.text,
      tags: [{ name: 'kind', value: 'billing_alert' }],
    }),
  });
  await r.body?.cancel();
  return r.ok;
}

Deno.serve(makeHandler({ rpc, email, now: () => Date.now() }));
