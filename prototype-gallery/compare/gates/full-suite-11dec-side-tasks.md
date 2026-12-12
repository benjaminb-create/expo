# Full Jasmine suite: 4 side tasks (11 Dec 2026)

Change under test: the iOS deletion step shows only the Stripe text (withinDeletionSubscription, WithinDeletionSubscriptionStep, withinDeletionSubscription spec, withinAccountData spec); the renewal reminder skips accounts in deletion (withinRenewalReminder, renewalReminderJob and their specs); the "membership ended" email is not sent for an account being deleted (originLifecycleEmail, originBundleBillingServer, new withinMembershipEndedDeletion spec); comment-only updates in originLifecycleBillingProcessor, withinCheckoutDisclosures, withinConfirmationEmail and withinDeletionSubscription.

## Summary

| Measure | Count |
| --- | --- |
| Helper spec paths found (`helpers/*.spec.tsx`) | 788 |
| Of which hook specs (name contains "use", passed explicitly) | 18 |
| Run | 788 |
| Batches | 40 (39 of 20, 1 of 8) |
| Passed | 788 |
| Failed | 0 |
| Errored | 0 |
| Skipped static (parked `*.spec.tsx.txt` copies under `static/`) | 5 |

Every batch finished. None errored or timed out, so no batch was split or retried. Fifteen batches waited behind a busy test VM. Each of those finished successfully when polled.

The specs for this change all passed: `withinDeletionSubscription`, `withinAccountData`, `withinRenewalReminder`, `renewalReminderJob`, `withinMembershipEndedDeletion`, `originLifecycleEmail`, `originBundleBillingServer`, `originBundleWebhookDahlia` and `withinDeletedOwnerSafetyNet`. The other deletion and billing specs also passed. These include `originLifecycleBillingProcessor`, `withinCheckoutDisclosures`, `withinConfirmationEmail`, `withinDeletionBilling`, `withinDeletionStripeCancel`, `withinAccountDeletionGrace` and `winsAccountDeletion`.

The previous run today (deleted-owner safety net) found 787 helper specs, and all of them passed. This run found 788. The one added file is the new `withinMembershipEndedDeletion` spec, and all 788 passed.

## Failing files

| File | First failing test | First error | Passes alone |
| --- | --- | --- | --- |
| None | - | - | - |

This was a read-only run. No project file was edited, written, deleted or renamed. No checkpoint or publish was made. The only tools used were the Floot tools list_files, run_tests and get_job_status.
