-- APPLIED 11 Dec 2026 with the owner's yes ("Create the reminder tables"), migration "within_renewal_reminders" on tdkh.
-- Verified: 0 rows, RLS on, anon/authenticated have no access, service_role can execute; claim/release tested inside a rolled-back block.
-- One reminder per subscription and billing period. Service role only; no access for anon/authenticated.

create table if not exists origin_billing_private.within_renewal_reminders (
  subscription_id text not null,
  period_end timestamptz not null,
  claimed_at timestamptz not null default now(),
  primary key (subscription_id, period_end)
);
alter table origin_billing_private.within_renewal_reminders enable row level security;
revoke all on origin_billing_private.within_renewal_reminders from public, anon, authenticated;

-- Subscriptions whose paid period ends inside the window (read-only).
create or replace function public.within_renewal_reminder_due(p_from timestamptz, p_to timestamptz)
returns table (subscription_id text, user_id uuid)
language sql security definer set search_path = ''
as $$
  select s.subscription_id, s.user_id
  from origin_bundle_private.subscriptions s
  where s.paid_until >= p_from and s.paid_until < p_to
    and s.status in ('active', 'trialing')
  order by s.paid_until
  limit 500;
$$;

-- Claim: true only the first time for this subscription + period.
create or replace function public.within_renewal_reminder_claim(p_subscription_id text, p_period_end timestamptz)
returns boolean
language plpgsql security definer set search_path = ''
as $$
declare n int;
begin
  insert into origin_billing_private.within_renewal_reminders (subscription_id, period_end)
  values (p_subscription_id, p_period_end)
  on conflict do nothing;
  get diagnostics n = row_count;
  return n = 1;
end;
$$;

-- Release after a failed send, so the next daily run tries again.
create or replace function public.within_renewal_reminder_release(p_subscription_id text, p_period_end timestamptz)
returns void
language sql security definer set search_path = ''
as $$
  delete from origin_billing_private.within_renewal_reminders
  where subscription_id = p_subscription_id and period_end = p_period_end;
$$;

revoke all on function public.within_renewal_reminder_due(timestamptz, timestamptz) from public, anon, authenticated;
revoke all on function public.within_renewal_reminder_claim(text, timestamptz) from public, anon, authenticated;
revoke all on function public.within_renewal_reminder_release(text, timestamptz) from public, anon, authenticated;
grant execute on function public.within_renewal_reminder_due(timestamptz, timestamptz) to service_role;
grant execute on function public.within_renewal_reminder_claim(text, timestamptz) to service_role;
grant execute on function public.within_renewal_reminder_release(text, timestamptz) to service_role;
