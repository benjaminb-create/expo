// within-billing-alerts rules (owner decision 12 Dec 2026, "Build ALERT routing"). Pure: no network, no clock reads.
// Critical alerts are mailed at once. Warnings wait for a 3-hour pause after the last mail, like Orion's health alerts.
export type Severity = 'warning' | 'critical';
export type AlertRow = {
  id: number;
  code: string;
  severity: Severity;
  ref: string | null;
  detail: string | null;
  occurrences: number;
  created_at: string;
  last_seen_at: string;
};
export type Pending = { rows: AlertRow[]; last_sent_at: string | null };
export const COOLDOWN_MS = 3 * 60 * 60 * 1000;
export type Decision = {
  send: boolean;
  reason: 'none' | 'critical' | 'first' | 'cooldown_over' | 'cooldown';
};

export function decideSend(p: Pending, nowMs: number, cooldownMs = COOLDOWN_MS): Decision {
  if (!p.rows.length) return { send: false, reason: 'none' };
  if (p.rows.some((r) => r.severity === 'critical')) return { send: true, reason: 'critical' };
  if (!p.last_sent_at) return { send: true, reason: 'first' };
  const last = Date.parse(p.last_sent_at);
  if (!Number.isFinite(last) || nowMs - last >= cooldownMs)
    return { send: true, reason: 'cooldown_over' };
  return { send: false, reason: 'cooldown' };
}

type Copy = { title: string; what: string; why: string; todo: string };
/** One entry per code in public.within_record_billing_alert (same list as helpers/withinBillingAlerts.tsx in the app). */
export const COPY: Record<string, Copy> = {
  deletion_billing_blocked: {
    title: 'Account deletion blocked: the membership could not be cancelled',
    what: 'A member asked to delete their account, but the web membership could not be cancelled in Stripe. The account was NOT scheduled for deletion.',
    why: 'Stripe or the billing ledger did not confirm the cancellation (the reason is below).',
    todo: 'If it was a short outage, nothing: the member can try again. If it repeats, check status.stripe.com and the within-deletion-billing logs.',
  },
  deleted_owner_check_failed: {
    title: 'Billing event for an account that could not be checked',
    what: 'Stripe sent a billing event for an account the app could not find, and the check whether the account was deleted failed.',
    why: 'Supabase Auth did not give a clear answer. Nothing was cancelled, and Stripe retries the event.',
    todo: 'Usually nothing. If it repeats for the same event, look up the event in Stripe.',
  },
  deleted_owner_billing_record_missing: {
    title: 'Billing record missing for an existing account',
    what: 'Stripe billed an account that still exists, but the app has no billing record for it.',
    why: 'The billing ledger has no row for this subscription. Nothing was cancelled.',
    todo: "Look up the event in Stripe, then check the member's subscription and app access by hand.",
  },
  deleted_owner_subscription_unverified: {
    title: 'Billing event for a deleted account on an unverified subscription',
    what: 'Stripe sent an event for a deleted account, on a subscription that is not a verified WITHIN membership.',
    why: 'The subscription is not live, or its owner or catalog version does not match. Nothing was cancelled.',
    todo: 'Look up the event in Stripe and decide by hand whether the subscription should be cancelled.',
  },
  deleted_owner_canceled: {
    title: "A deleted account's membership was still open and has been cancelled",
    what: 'A deleted account still had an open web membership. It has now been cancelled in Stripe, without proration or a final invoice.',
    why: 'The account was deleted another way, or the cancellation at deletion did not see this subscription.',
    todo: 'Check the event in Stripe. If a refund alert is also in this mail, decide the refund.',
  },
  deleted_owner_cancel_failed: {
    title: "A deleted account's membership could not be cancelled",
    what: 'A deleted account still has an open web membership, and it could not be cancelled.',
    why: 'Stripe did not confirm the cancellation. Stripe retries the event.',
    todo: 'If this alert comes again, cancel the subscription in Stripe by hand.',
  },
  deleted_owner_refund: {
    title: 'A deleted account was charged',
    what: 'A deleted account was charged (a paid invoice).',
    why: 'The payment arrived after the account was deleted. Nothing is refunded automatically.',
    todo: 'Decide the refund by hand in Stripe (Payments, open the charge, Refund).',
  },
  withdrawal_received: {
    title: 'A member withdrew from the membership contract',
    what: 'A member used the online withdrawal (14-day right of withdrawal). The withdrawal is stored, and the member was sent an acknowledgement.',
    why: 'The app does not cancel or refund by itself: that step is done by hand.',
    todo: 'Cancel the subscription and refund the payment in Stripe without undue delay, and within 14 days. The reference is the withdrawal id in origin_billing_private.within_withdrawals.',
  },
  withdrawal_store_failed: {
    title: 'An online withdrawal could not be stored',
    what: 'A member tried to withdraw online, but the withdrawal could not be stored. The member saw an error and was asked to try again or write to support.',
    why: 'The database did not confirm the write.',
    todo: 'Watch the support inbox for a withdrawal by email, and check the database status in Supabase.',
  },
  withdrawal_email_failed: {
    title: 'A withdrawal acknowledgement email was not sent',
    what: 'A withdrawal was stored, but the acknowledgement email to the member could not be sent.',
    why: 'The email provider (Resend) did not accept the email.',
    todo: 'Send the member a written acknowledgement by hand. The withdrawal itself is stored.',
  },
  confirmation_email_failed: {
    title: 'An order confirmation email was not sent',
    what: 'The order confirmation email for a purchase was not sent.',
    why: 'See the reason below: no_consent, no_recipient, consent_version, provider_error, no_resend_key or incomplete.',
    todo: "Look up the Checkout Session in Stripe. If Stripe's retries do not send it, send the member the confirmation by hand.",
  },
  renewal_reminder_failed: {
    title: 'A yearly renewal reminder was not sent',
    what: 'A reminder before a yearly renewal could not be sent.',
    why: 'See the reason below (for example send_failed or no_email). The next daily run tries again.',
    todo: 'If it repeats, send the reminder by hand at least 14 days before the renewal date.',
  },
  routing_test: {
    title: 'Test of the billing alert route',
    what: 'This is the one test mail of the ORIGIN billing alert route.',
    why: 'It was sent once when the route was set up (owner decision 12 Dec 2026).',
    todo: 'Nothing. If you read this, billing alerts reach you.',
  },
};
const UNKNOWN: Copy = {
  title: 'Unknown billing alert',
  what: 'A billing alert arrived with a code this mail does not describe.',
  why: 'The app and this function list different codes.',
  todo: 'Look at origin_billing_private.billing_alerts and the function logs.',
};

const when = (iso: string) => {
  const d = new Date(iso);
  if (!Number.isFinite(d.getTime())) return 'unknown time';
  return (
    d.toLocaleString('en-GB', {
      timeZone: 'Europe/Copenhagen',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }) + ' Copenhagen time'
  );
};

export function renderAlertMail(rows: AlertRow[]): { subject: string; text: string } {
  const critical = rows.some((r) => r.severity === 'critical');
  const order: string[] = [];
  const byCode = new Map<string, AlertRow[]>();
  const sorted = [...rows].sort((a, b) =>
    a.severity === b.severity ? a.id - b.id : a.severity === 'critical' ? -1 : 1
  );
  for (const r of sorted) {
    if (!byCode.has(r.code)) {
      byCode.set(r.code, []);
      order.push(r.code);
    }
    byCode.get(r.code)!.push(r);
  }
  const total = rows.reduce((n, r) => n + Math.max(1, r.occurrences || 1), 0);
  const head = (COPY[order[0]] ?? UNKNOWN).title;
  const subject = `[${critical ? 'CRITICAL' : 'Warning'}] ORIGIN billing: ${order.length === 1 ? head : `${order.length} kinds of alert (${total} in all)`}`;
  const blocks = order.map((code) => {
    const list = byCode.get(code)!,
      c = COPY[code] ?? UNKNOWN,
      sev = list[0].severity === 'critical' ? 'CRITICAL' : 'Warning';
    const lines = list.map((r) => {
      const parts = [
        r.ref ? 'reference ' + r.ref : 'no reference',
        r.detail ? 'reason ' + r.detail : null,
        r.occurrences > 1 ? `${r.occurrences} times, last ${when(r.last_seen_at)}` : null,
        'first ' + when(r.created_at),
      ].filter(Boolean);
      return '  - ' + parts.join(', ');
    });
    return [
      `${sev}: ${c.title}`,
      `What: ${c.what}`,
      `Why: ${c.why}`,
      `What to do: ${c.todo}`,
      'Alerts:',
      ...lines,
    ].join('\n');
  });
  const text =
    [
      critical
        ? 'Something in ORIGIN billing needs you now.'
        : 'Something in ORIGIN billing may need you.',
      '',
      blocks.join('\n\n'),
      '',
      'This mail comes from the edge function within-billing-alerts (every 10 minutes). Critical alerts are sent at once; warnings at most every 3 hours.',
      'The alerts are kept in origin_billing_private.billing_alerts. They carry Stripe or withdrawal ids only, never a name or an email address.',
    ].join('\n') + '\n';
  return { subject, text };
}
