-- Owner decision 12 Dec 2026, "Build B + D" (prototype-gallery/compare/withdrawal-eligibility-plan-12dec.md, section 6).
-- Applied to tdkh (shared live Supabase) on 12 Dec 2026 as migration "within_withdrawal_eligibility", after the owner approved it again
-- (the first apply step was interrupted before it ran). Checked afterwards in a rolled-back test: a buyer's second withdrawal returns
-- the first row (existing = true, 1 row); a non-buyer gets a row without a purchase; a wrong language is refused; 0 rows left behind.
-- Execute: service_role only on both functions. Security advisors: no new finding.
-- B: one new function that names the latest completed web purchase of an account (service role only).
-- D: one new column on within_withdrawals with a rule of one withdrawal per account per purchase.
--    within_record_withdrawal keeps its signature and returns the first row again for the same purchase.
-- No other table changes. No function is dropped. Orion's functions are not touched.

alter table origin_billing_private.within_withdrawals
  add column checkout_session_id text
  constraint within_withdrawals_checkout_session_id_check
  check (checkout_session_id is null or checkout_session_id ~ '^cs_[A-Za-z0-9_]+$');

-- One withdrawal per account per purchase. Rows without a known purchase (null) never collide.
create unique index within_withdrawals_user_purchase_key
  on origin_billing_private.within_withdrawals (user_id, checkout_session_id);

-- The latest completed web purchase of the account, or null. Source: the order confirmation rows, which are written only for a
-- verified, completed live Checkout Session of this account. purchased_at is when that session was claimed (seconds after payment).
create function public.within_withdrawal_purchase(p_user_id uuid)
returns jsonb
language sql
stable
security definer
set search_path to ''
as $$
  select jsonb_build_object(
    'checkout_session_id', e.checkout_session_id,
    'purchased_at', to_char(e.claimed_at at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'))
  from origin_billing_private.within_confirmation_emails e
  where e.user_id = p_user_id
  order by e.claimed_at desc, e.checkout_session_id desc
  limit 1
$$;
revoke all on function public.within_withdrawal_purchase(uuid) from public, anon, authenticated;
grant execute on function public.within_withdrawal_purchase(uuid) to service_role;

-- Same signature as on 11 Dec 2026, so nothing is dropped. The row now carries the purchase, and a second withdrawal for the same
-- purchase returns the first row with existing = true (no new row, so the app sends no new mail and no new alert).
create or replace function public.within_record_withdrawal(p_user_id uuid, p_language text, p_statement_version text)
returns jsonb
language plpgsql
security definer
set search_path to ''
as $$
declare v_session text; v_id uuid; v_at timestamptz; v_existing boolean := false;
begin
  if p_user_id is null or p_statement_version is null or p_language not in ('en','da','es','de') then
    raise exception 'a complete withdrawal statement is required' using errcode = '22023';
  end if;
  v_session := public.within_withdrawal_purchase(p_user_id)->>'checkout_session_id';
  insert into origin_billing_private.within_withdrawals (user_id, language, statement_version, checkout_session_id)
  values (p_user_id, p_language, p_statement_version, v_session)
  on conflict (user_id, checkout_session_id) do nothing
  returning id, submitted_at into v_id, v_at;
  if v_id is null then
    select w.id, w.submitted_at into v_id, v_at
    from origin_billing_private.within_withdrawals w
    where w.user_id = p_user_id and w.checkout_session_id = v_session;
    v_existing := true;
  end if;
  return jsonb_build_object('id', v_id::text,
    'submitted_at', to_char(v_at at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'),
    'checkout_session_id', v_session,
    'existing', v_existing);
end $$;
revoke all on function public.within_record_withdrawal(uuid, text, text) from public, anon, authenticated;
grant execute on function public.within_record_withdrawal(uuid, text, text) to service_role;
