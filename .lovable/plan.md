# Alarm-only fix: remove 7:30 AM cutoff + 3 coins for all other hours

Only the 4AM Protocol alarm and its wake coins change. No UI, text, layout, other screens, tables, XP, or other features change.

## New coin rule (from the saved local wake time)
- 4:00–4:59 AM → 10 coins
- 5:00–5:59 AM → 7 coins
- 6:00–6:59 AM → 5 coins
- 7:00 AM through 3:59 AM next day (8 AM, 12 PM, 6 PM, 10 PM, midnight…) → 3 coins
- Still once per day, still only after the wake mission is solved, still within the existing daily coin cap.

## Cutoff removal
- Alarms at any time ring and stay ringing until the mission is solved; nothing auto-closes or auto-cancels at 7:30 AM.
- Rewards no longer drop to 0 after 7:30 AM.
- Existing "solve within 35 minutes" and once-per-firing rules stay as they are.

## Technical details
- Database (one new migration, functions only, no tables/RLS/grants):
  - `wake_slot_reward`: ELSE branch 0 → 3 (4AM/5AM/6AM unchanged).
  - `wake_submit_answer`, `wake_finalize_solve`, `wake_finalize_offline`: remove only the 07:30 `after_cutoff` zero-reward branch.
  - `wake_expire_stale_alarms`: expire a ringing occurrence only when it is older than its 35-minute solve window (instead of 07:30), so the stale-save bug fix keeps working for any wake time.
- App code:
  - `src/lib/native-alarms-core.ts`: drop the 07:30 limit on main/follow-up Android firings (keep 30 follow-ups, IDs, cap 450).
  - `src/lib/native-alarms.ts` and `src/components/wake/AlarmScreen.tsx`: remove only the 07:30 auto-stop/auto-close logic.
  - `src/lib/AGENTS.md`: update the alarm rule wording.
  - Memory `features/wake-alarm` + project rule "Wake coins/XP end 07:30": replace with the new rule.
- Tests: update `tests/wake-cutoff.test.ts` and `tests/native-alarms.test.ts`; add boundary tests 03:59=3, 04:00=10, 04:59=10, 05:00=7, 06:59=5, 07:00=3, 08:00=3, 12:00=3, 22:00=3, 23:59=3, 00:00=3, and that 8 AM / 10 PM firings are scheduled.
- Verify: run wake tests, build log, and read back the new function definitions.

## Extra verification (requested)
- Boundary tests also include 05:59 = 7 and 06:00 = 5.
- Search the whole project and all live database functions for 07:30, after_cutoff, auto-stop and auto-cancel; list what was searched and found; confirm no active alarm path uses the old cutoff.
- Confirm the 35-minute solve window is unchanged.
- Read-only: report which date the once-per-day coin check uses (scheduled local date vs solve date) without changing it.
- Keep function signatures, permissions and other database behavior. Run all tests, fix only permitted failures, report PASS/FAIL per test.

## Honest limits
- Android app: rings when closed via existing native alarms. iOS / browser: rings only while the app is open. Real-phone ringing will not be claimed until you test it.
