-- Owner 12 Dec 2026 ("Build ALERT routing"): every 10 minutes, call the edge function within-billing-alerts with the Vault secret.
-- Applied as tdkh migration "within_billing_alerts_cron" (cron job id 9). Orion's job within-orion-health (id 8) is unchanged.
select cron.schedule('within-billing-alerts', '*/10 * * * *', $cron$
select net.http_post(
  url := 'https://tdkhmecrjrzvwotfznjv.supabase.co/functions/v1/within-billing-alerts',
  headers := jsonb_build_object('Content-Type','application/json','Authorization','Bearer ' || (select decrypted_secret from vault.decrypted_secrets where name = 'billing_alerts_secret')),
  body := '{}'::jsonb,
  timeout_milliseconds := 30000);
$cron$);
