# Full spec suite run: Floot project 81f79ce9-2b7c-433a-9c3e-bc27361741cc (2026-12-11)

Read-only run. No files edited, no checkpoints, no publish. Only list_files, run_tests and get_job_status were called.

## Summary

| | Count |
|---|---|
| `.spec.tsx` paths in list_files | 787 |
| Under `helpers/` (run) | 782 |
| Passed | **780** |
| Failed | **2** |
| Skipped by runner ("no such file") | 5 (parked copies under `static/__dev/parked/connect-removed-20261208/`) |

- 40 batches of up to 20 `helpers/` specs, plus 1 batch for the 5 parked files. No batch errored or timed out, so no retries were needed. Some batches returned a jobId and were polled to completion.
- Hook specs (names containing `use`) were included because they were passed explicitly. All of them passed.
- The 5 parked `static/__dev/...` spec files appear in list_files, but run_tests reports "no such file" for them. The runner only resolves `helpers/*.spec.tsx`, so they were not run.

## Failing files

| File | First failing test | First error (short) |
|---|---|---|
| `helpers/withinInstructionFilm.spec.tsx` | ORION guided film — actual reader/player with synthetic media only pauses video when another media element plays or narration is explicitly requested | `Expected 0 to be greater than 0.` |
| `helpers/withinUniverseHome.spec.tsx` | Universe Home: three things has no streak or absence language in EN or DA | Rendered home text was expected not to match `/streak\|missed\|in a row\|we miss you\|you haven't/i`. It matched on the reflection card text "I can tell a friend I missed them." |

## Skipped (not run)

- static/__dev/parked/connect-removed-20261208/helpers__connectJourney.spec.tsx
- static/__dev/parked/connect-removed-20261208/helpers__universeBridges.spec.tsx
- static/__dev/parked/connect-removed-20261208/helpers__withinAppDestinations.spec.tsx
- static/__dev/parked/connect-removed-20261208/helpers__withinConnectHandoff.spec.tsx
- static/__dev/parked/connect-removed-20261208/helpers__withinPublicAppHandoffs.spec.tsx
