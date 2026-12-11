# Full Jasmine suite: deleted-owner safety net (option C, 11 Dec 2026)

Change under test: the Stripe webhook cancels a still-open WITHIN membership of a confirmed deleted account and raises an ALERT: withinDeletedOwnerSafetyNet, originBundleBillingServer, withinDeletionStripeCancel, originBundleWebhookDahlia spec fixture.

## Summary

| Measure | Count |
| --- | --- |
| Helper spec paths found (`helpers/*.spec.tsx`) | 787 |
| Of which hook specs (name contains "use", passed explicitly) | 18 |
| Run | 787 |
| Batches | 40 (39 of 20, 1 of 7) |
| Passed | 787 |
| Failed | 0 |
| Errored | 0 |
| Skipped static (parked `*.spec.tsx.txt` copies under `static/`) | 5 |

Every batch finished. None errored or timed out, so no batch was split or retried. Four batches waited behind a busy test VM. Each of those finished successfully when polled.

The specs for this change all passed: `withinDeletedOwnerSafetyNet`, `originBundleBillingServer`, `withinDeletionStripeCancel` and `originBundleWebhookDahlia`. The other deletion and billing specs also passed. These include `withinDeletionBilling`, `withinDeletionSubscription`, `withinAccountDeletionGrace` and `winsAccountDeletion`.

The earlier deletion-billing run today found 786 helper specs. This run found 787, and all of them passed.

## Failing files

| File | First failing test | First error | Passes alone |
| --- | --- | --- | --- |
| None | - | - | - |

This was a read-only run. No project file was edited, written, deleted or renamed. No checkpoint or publish was made. The only tools used were the Floot tools list_files, run_tests and get_job_status.
