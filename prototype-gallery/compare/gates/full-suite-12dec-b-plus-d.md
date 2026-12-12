# Full helper spec suite: 12 Dec 2026, "B + D withdrawal eligibility"

**Change under test:** The withdrawal server now looks up the account's web purchase before storing a withdrawal (`helpers/withinWithdrawalServer.tsx`, new read-only `latestWebPurchaseFromStripe` in `helpers/originBundleBillingServer.tsx`, client error code in `helpers/withinWithdrawalClient.tsx`, new texts in `helpers/withinWithdrawal.tsx`, the no-purchase state in `pages/account-withdraw.tsx`, and the alert detail in `helpers/withinBillingAlerts.tsx`). The specs `withinWithdrawalServer.spec` and `withinBillingAlerts.spec` got a purchase dependency, and the new spec `helpers/withinWithdrawalEligibility.spec.tsx` was added.

## Summary

| Metric | Value |
| --- | --- |
| Spec paths found (`helpers/*.spec.tsx`) | 790 |
| Spec files run | 790 |
| Batches (max 20 paths each) | 40 (39 x 20 + 1 x 10) |
| Passed | 790 |
| Failed | 0 |
| Errored (batch error or timeout) | 0 |

Notes:

- The count of 790 matches the expected 789 + 1 (the new `helpers/withinWithdrawalEligibility.spec.tsx`).
- The strict pattern `helpers/[A-Za-z0-9_]+\.spec\.tsx` finds only 789, because it misses `helpers/originBundleBillingPolicy.liveEvents.spec.tsx`, which has an extra dot in its name. That file was found with a broader match and included in the run, where it passed.
- Hook specs were passed explicitly and ran with the rest. 17 file names contain `use`: 12 start with `use` and 5 end in `Reuse`. All 17 passed.
- Parked copies under `static/` (`*.spec.tsx.txt`) were not included.
- 2 of the 40 batches (batch 22 and batch 31) came back as a jobId because the project VM was busy. Each was polled with get_job_status until it succeeded. No batch errored or timed out, so none had to be split and retried.
- Every spec named for this change passed: `withinWithdrawalEligibility`, `withinWithdrawalServer`, `withinWithdrawal`, `withinBillingAlerts`, `withinConfirmationEmail`, `originBundleBillingServer` and `originBundleWebhookDahlia`.

## Failing files

| File | First failing test | First error | Passes alone |
| --- | --- | --- | --- |
| None | - | - | - |

---

This was a read-only run. No project file was edited, written, deleted or renamed, and no checkpoint or publish was made. Floot tools used: `list_files`, `run_tests` and `get_job_status`.
