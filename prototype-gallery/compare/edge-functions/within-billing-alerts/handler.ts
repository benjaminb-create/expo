// within-billing-alerts (owner decision 12 Dec 2026): called every 10 minutes by pg_cron. Reads the unsent billing alerts,
// mails the owner (critical at once, warnings at most every 3 hours) and marks the rows sent only after the mail was accepted.
import { decideSend, renderAlertMail, type Pending } from './rules.ts';

export type Deps = {
  /** Calls a tdkh RPC with the service role key. */
  rpc: (name: string, body: Record<string, unknown>) => Promise<unknown>;
  /** Sends one mail; false when the mail could not be sent (or no key or recipient is set). */
  email: (m: { subject: string; text: string; idempotencyKey: string }) => Promise<boolean>;
  now: () => number;
};

/** PostgREST answers some RPCs with an empty body; that is not an error. */
export function parseRpcBody(text: string): unknown {
  return text.trim() === '' ? null : JSON.parse(text);
}
const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  });

export function makeHandler(d: Deps) {
  return async (req: Request): Promise<Response> => {
    try {
      await req.arrayBuffer();
    } catch {
      /* ignore */
    }
    if (req.method !== 'POST') return json(405, { ok: false });
    const auth = req.headers.get('authorization') ?? '';
    const token = auth.startsWith('Bearer ') ? auth.slice(7) : '';
    try {
      // The token is the Vault secret billing_alerts_secret; the database compares it, so it is never stored here.
      if (
        token.length < 32 ||
        (await d.rpc('within_billing_alerts_authorized', { p_token: token })) !== true
      )
        return json(401, { ok: false });
      const p = (await d.rpc('within_billing_alerts_pending', { p_limit: 200 })) as Pending;
      const rows = Array.isArray(p?.rows) ? p.rows : [];
      const decision = decideSend({ rows, last_sent_at: p?.last_sent_at ?? null }, d.now());
      if (!decision.send) {
        console.log(
          JSON.stringify({
            event: 'billing_alerts',
            pending: rows.length,
            sent: false,
            reason: decision.reason,
          })
        );
        return json(200, { ok: true, pending: rows.length, sent: false, reason: decision.reason });
      }
      const mail = renderAlertMail(rows);
      const ids = rows.map((r) => r.id);
      const ok = await d.email({
        ...mail,
        idempotencyKey: `within-billing-alerts:${Math.min(...ids)}-${Math.max(...ids)}-${ids.length}`,
      });
      if (!ok) {
        console.error(
          JSON.stringify({
            event: 'billing_alerts',
            pending: rows.length,
            sent: false,
            reason: 'mail_failed',
          })
        );
        return json(502, { ok: false, pending: rows.length, sent: false, reason: 'mail_failed' });
      }
      let marked: unknown = null;
      // The mail already went out; a failed mark must not turn the run into a 500 (the Idempotency-Key stops a double mail).
      try {
        marked = await d.rpc('within_billing_alerts_mark_sent', { p_ids: ids });
      } catch (e) {
        console.error('billing_alerts mark_sent failed', e instanceof Error ? e.name : 'unknown');
      }
      console.log(
        JSON.stringify({
          event: 'billing_alerts',
          pending: rows.length,
          sent: true,
          reason: decision.reason,
          codes: [...new Set(rows.map((r) => r.code))],
          marked,
        })
      );
      return json(200, {
        ok: true,
        pending: rows.length,
        sent: true,
        reason: decision.reason,
        marked,
      });
    } catch (e) {
      console.error('billing_alerts failed', e instanceof Error ? e.name : 'unknown');
      return json(500, { ok: false });
    }
  };
}
