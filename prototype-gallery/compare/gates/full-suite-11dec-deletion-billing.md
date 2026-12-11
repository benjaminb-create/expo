# Full Jasmine suite: deletion billing change (11 Dec 2026)

Project: Floot 81f79ce9-2b7c-433a-9c3e-bc27361741cc (project version 1797031099780 at listing time).
Change under test: account deletion cancels the web membership in Stripe first (withinDeletionStripeCancel, withinDeletionBilling, within-deletion-billing_POST and related edits).

## Summary

| Measure | Count |
| --- | --- |
| Helper spec paths found (`helpers/*.spec.tsx`) | 786 |
| Of which hook specs (name contains "use", passed explicitly) | 18 |
| Run | 786 (40 batches: 39 of 20, 1 of 6) |
| Passed | 786 |
| Failed | 0 |
| Errored | 0 |
| Skipped static (parked copies under `static/__dev/parked/connect-removed-20261208/`, stored as `*.spec.tsx.txt`) | 5 |

No batch errored or timed out, so no retries or splits were needed. Some batches were queued behind a busy VM and returned a job id; every one of those jobs finished successfully when polled.

The new specs `helpers/withinDeletionBilling.spec.tsx` and `helpers/withinDeletionStripeCancel.spec.tsx` passed, as did the deletion specs (`withinAccountDeletionGrace`, `withinDeletionSubscription`, `winsAccountDeletion`, `withinPrivacyDeletionRetention`) and `originBundleBillingServer`. No spec failed with "The membership cancellation could not be confirmed". Both earlier failures (`withinInstructionFilm`, `withinUniverseHome`) now pass.

Compared with the earlier run today (782 run, 780 passed), this run found 786 helper specs, and all of them passed.

## Failing files

| File | First failing test | First error | Passes alone |
| --- | --- | --- | --- |
| None | - | - | - |

This was a read-only run. No project file was edited, written, deleted or renamed, and no checkpoint or publish was made. The only Floot tools used were list_files, run_tests and get_job_status.
