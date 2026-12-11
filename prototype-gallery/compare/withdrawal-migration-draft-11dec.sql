-- APPLIED 11 Dec 2026 on tdkh as migration "within_withdrawals" (owner: "Create the table"). Was: DRAFT, NOT APPLIED.
-- Applies to the shared tdkh project (the preview and the live app use the same database), so it runs ONLY after the owner's yes.
-- Mirrors public.within_record_checkout_consent: private table, insert-only RPC, service role only, database time.
-- The app side is helpers/withinWithdrawalServer.tsx (WITHDRAWAL_RPC = within_record_withdrawal), OFF behind WITHIN_WITHDRAWAL_ENABLED.

create table if not exists origin_billing_private.within_withdrawals (
  id uuid primary key default gen_random_uuid(),
  -- No foreign key on purpose: the statement is a legal record and must survive account deletion (bookkeeping retention).
  user_id uuid not null,
  submitted_at timestamptz not null default now(),
  language text not null check (language in ('en','da','es','de')),
  statement_version text not null
);
alter table origin_billing_private.within_withdrawals enable row level security;
revoke all on origin_billing_private.within_withdrawals from public, anon, authenticated;

create or replace function public.within_record_withdrawal(p_user_id uuid, p_language text, p_statement_version text)
returns jsonb
language plpgsql
security definer
set search_path to ''
as $function$
declare v_id uuid; v_at timestamptz;
begin
  if p_user_id is null or p_statement_version is null or p_language not in ('en','da','es','de') then
    raise exception 'a complete withdrawal statement is required' using errcode = '22023';
  end if;
  insert into origin_billing_private.within_withdrawals (user_id, language, statement_version)
  values (p_user_id, p_language, p_statement_version)
  returning id, submitted_at into v_id, v_at;
  return jsonb_build_object('id', v_id::text, 'submitted_at', to_char(v_at at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'));
end $function$;
revoke all on function public.within_record_withdrawal(uuid, text, text) from public, anon, authenticated;
grant execute on function public.within_record_withdrawal(uuid, text, text) to service_role;
