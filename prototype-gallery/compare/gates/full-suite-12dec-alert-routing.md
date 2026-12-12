# Full helper spec suite: 12 Dec 2026, "ALERT routing"

**Change under test:** Billing ALERTs are now also written to a tdkh table through the new helper `helpers/withinBillingAlerts.tsx`. The helper is wired into `withinDeletionStripeCancel`, `withinDeletedOwnerSafetyNet`, `withinWithdrawalServer`, `withinConfirmationEmail`, `withinRenewalReminder`, `renewalReminderJob` and `originBundleBillingServer`. The spec fixtures in `withinDeletedOwnerSafetyNet.spec` and `originBundleWebhookDahlia.spec` were updated to count the alert RPC separately, and the new spec `helpers/withinBillingAlerts.spec.tsx` was added.

## Summary

| Metric | Value |
| --- | --- |
| Spec paths found (`helpers/*.spec.tsx`) | 789 |
| Spec files run | 789 |
| Batches (max 20 paths each) | 40 (39 x 20 + 1 x 9) |
| Passed | 789 |
| Failed | 0 |
| Errored (batch error or timeout) | 0 |

Notes:

- The count of 789 matches the expected 788 + 1 (the new `helpers/withinBillingAlerts.spec.tsx`).
- The strict pattern `helpers/[A-Za-z0-9_]+\.spec\.tsx` finds only 788, because it misses `helpers/originBundleBillingPolicy.liveEvents.spec.tsx`, which has an extra dot in its name. That file was found with a broader match and included in the run, where it passed.
- Hook specs (file names containing `use`) were passed explicitly and ran with the rest.
- 9 of the 40 batches came back as a jobId because the project VM was busy. Each was polled with get_job_status until it succeeded. No batch errored or timed out, so none had to be split and retried.
- Every spec touched by the change passed: `withinBillingAlerts`, `withinDeletionStripeCancel`, `withinDeletedOwnerSafetyNet`, `withinWithdrawalServer`, `withinConfirmationEmail`, `withinRenewalReminder`, `renewalReminderJob`, `originBundleBillingServer` and `originBundleWebhookDahlia`.

## Failing files

None.

---

This was a read-only run. No project file was edited, written, deleted or renamed, and no checkpoint or publish was made. Floot tools used: `list_files`, `run_tests` and `get_job_status`.
