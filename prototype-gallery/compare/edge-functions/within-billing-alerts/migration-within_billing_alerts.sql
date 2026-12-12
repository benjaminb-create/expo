-- Owner 12 Dec 2026 ("Build ALERT routing (Recommended)", compare/alert-routing-plan-11dec.md option 1).
-- tdkh migration "within_billing_alerts": one private table, its functions (service role only) and one Vault secret
-- that the 10-minute cron job sends to the edge function within-billing-alerts. Orion's within-orion-health is not touched.
-- Rows carry a fixed code, a Stripe evt_/sub_/cs_ id or a withdrawal id, and a short reason. Never a user id or an email.

create table origin_billing_private.billing_alerts (
  id bigint generated always as identity primary key,
  code text not null,
  severity text not null check (severity in ('warning','critical')),
  ref text check (ref is null or ref ~ '^((evt|sub|cs)_[A-Za-z0-9_]{1,200}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$'),
  detail text check (detail is null or detail ~ '^[a-z0-9_.]{1,60}$'),
  occurrences integer not null default 1 check (occurrences >= 1),
  created_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now(),
  sent_at timestamptz
);
comment on table origin_billing_private.billing_alerts is
  'Billing ALERTs for the owner (owner decision 12 Dec 2026). Mailed by the edge function within-billing-alerts. No user ids or emails.';
-- One row per code and reference (a Stripe retry does not make a second row).
create unique index billing_alerts_code_ref_key on origin_billing_private.billing_alerts (code, ref) where ref is not null;
-- Alerts without a reference are counted on one unsent row per code and reason.
create unique index billing_alerts_unsent_noref_key on origin_billing_private.billing_alerts (code, coalesce(detail, '')) where ref is null and sent_at is null;
create index billing_alerts_unsent_idx on origin_billing_private.billing_alerts (id) where sent_at is null;
alter table origin_billing_private.billing_alerts enable row level security;
revoke all on table origin_billing_private.billing_alerts from public, anon, authenticated;

-- Same list as BILLING_ALERT_SEVERITY in the app (helpers/withinBillingAlerts.tsx). Unknown code: null.
create function origin_billing_private.billing_alert_severity(p_code text)
returns text language sql immutable set search_path to '' as $$
  select case p_code
    when 'deletion_billing_blocked' then 'warning'
    when 'deleted_owner_check_failed' then 'warning'
    when 'deleted_owner_billing_record_missing' then 'critical'
    when 'deleted_owner_subscription_unverified' then 'critical'
    when 'deleted_owner_canceled' then 'critical'
    when 'deleted_owner_cancel_failed' then 'critical'
    when 'deleted_owner_refund' then 'critical'
    when 'withdrawal_received' then 'critical'
    when 'withdrawal_store_failed' then 'critical'
    when 'withdrawal_email_failed' then 'warning'
    when 'confirmation_email_failed' then 'warning'
    when 'renewal_reminder_failed' then 'warning'
    when 'routing_test' then 'warning'
    else null end
$$;

create function public.within_record_billing_alert(p_code text, p_ref text default null, p_detail text default null)
returns boolean language plpgsql security definer set search_path to '' as $$
declare
  v_severity text := origin_billing_private.billing_alert_severity(p_code);
  v_ref text := case when p_ref ~ '^((evt|sub|cs)_[A-Za-z0-9_]{1,200}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$' then p_ref else null end;
  v_detail text := case when p_detail ~ '^[a-z0-9_.]{1,60}$' then p_detail else null end;
  v_rows integer;
begin
  if v_severity is null then
    raise exception 'Unknown billing alert code.' using errcode = '22023';
  end if;
  if v_ref is not null then
    insert into origin_billing_private.billing_alerts (code, severity, ref, detail)
    values (p_code, v_severity, v_ref, v_detail)
    on conflict (code, ref) where ref is not null do nothing;
    get diagnostics v_rows = row_count;
    return v_rows = 1;
  end if;
  begin
    insert into origin_billing_private.billing_alerts (code, severity, ref, detail)
    values (p_code, v_severity, null, v_detail);
  exception when unique_violation then
    update origin_billing_private.billing_alerts
       set occurrences = occurrences + 1, last_seen_at = now()
     where code = p_code and ref is null and sent_at is null and coalesce(detail, '') = coalesce(v_detail, '');
  end;
  return true;
end
$$;

create function public.within_billing_alerts_pending(p_limit integer default 200)
returns jsonb language sql stable security definer set search_path to '' as $$
  select jsonb_build_object(
    'rows', coalesce((
      select jsonb_agg(jsonb_build_object('id', a.id, 'code', a.code, 'severity', a.severity, 'ref', a.ref, 'detail', a.detail,
               'occurrences', a.occurrences, 'created_at', a.created_at, 'last_seen_at', a.last_seen_at) order by a.id)
      from (select * from origin_billing_private.billing_alerts where sent_at is null order by id
            limit greatest(1, least(coalesce(p_limit, 200), 500))) a), '[]'::jsonb),
    'last_sent_at', (select max(sent_at) from origin_billing_private.billing_alerts))
$$;

create function public.within_billing_alerts_mark_sent(p_ids bigint[])
returns integer language plpgsql security definer set search_path to '' as $$
declare v_rows integer;
begin
  update origin_billing_private.billing_alerts set sent_at = now() where id = any(p_ids) and sent_at is null;
  get diagnostics v_rows = row_count;
  return v_rows;
end
$$;

-- The cron job sends this Vault secret; the edge function accepts a call only when it matches.
create function public.within_billing_alerts_authorized(p_token text)
returns boolean language sql stable security definer set search_path to '' as $$
  select coalesce(length(p_token) >= 32 and p_token = (
    select decrypted_secret from vault.decrypted_secrets where name = 'billing_alerts_secret' limit 1), false)
$$;

revoke all on function origin_billing_private.billing_alert_severity(text) from public, anon, authenticated;
revoke all on function public.within_record_billing_alert(text, text, text) from public, anon, authenticated;
revoke all on function public.within_billing_alerts_pending(integer) from public, anon, authenticated;
revoke all on function public.within_billing_alerts_mark_sent(bigint[]) from public, anon, authenticated;
revoke all on function public.within_billing_alerts_authorized(text) from public, anon, authenticated;
grant execute on function public.within_record_billing_alert(text, text, text) to service_role;
grant execute on function public.within_billing_alerts_pending(integer) to service_role;
grant execute on function public.within_billing_alerts_mark_sent(bigint[]) to service_role;
grant execute on function public.within_billing_alerts_authorized(text) to service_role;

-- The secret is made inside the database; its value never leaves it.
select vault.create_secret(replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', ''), 'billing_alerts_secret',
  'Bearer token for the cron job within-billing-alerts (owner decision 12 Dec 2026).');
