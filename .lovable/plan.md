# Fix: "Solve the ringing alarm before changing settings"

## Cause
Old alarm records stay marked "ringing" after the 7:30 AM cutoff. Saving settings checks for any ringing record, so it refuses to save even at night when nothing rings.

## Fix (one new database update, functions only, no structure change)
1. Add a small private helper that marks a user's stale ringing alarms as "expired" when their own local wake day has passed 7:30 AM (using stored alarm timezone and server time). Coins/XP untouched; no rewards given.
2. `wake_save_settings`: run the helper first, then only block saving if an alarm is truly ringing right now (same day, before 7:30). Sleep/wake times save and the next alarm reschedules as today.
3. `wake_get_state`: run the helper on app open so stale rings never reappear as a ring screen.
4. `wake_set_mission_options`: same guard change as saving.
5. One-time cleanup in the same update: expire the 4 stale ringing records already found.

## Not changed
UI, text, layout, navigation, rewards, 7:30 cutoff logic, reward functions, tables, permissions, any other file.

## Checks
Run existing wake tests; confirm 0 stale ringing rows remain; confirm a real ringing alarm before 7:30 still blocks saving. Report exact files/lines changed.
