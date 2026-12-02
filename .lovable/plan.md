# Setup screen: copy the New contract timeline look

Only the "Your AXEN profile answers" list in You → Setup changes. Contract, Home, Coach, alarms, coins, data and every other screen stay exactly as they are.

## What you will see
- A numbered timeline on the left (01, 02, 03…) using the same circles, number font, sizes and spacing as the New contract form.
- Answered item: circle filled lime green with a dark number inside (like 01 and 03), no tick icon; the line below it is lime green.
- Not answered: purple outlined circle with the number inside (like 02); the line below it is muted.
- The line between circles grows with each row's height; the last row has no line below it.
- Circles and lines switch instantly when you save or delete an answer.
- Label, value, Add/Edit button, edit form, Saved message, completion %, privacy line and Delete option keep working exactly as today. Thin row dividers are removed so they don't clash with the timeline.
- Checked at 360–430px phone widths and on desktop: no overflow, Add/Edit stays easy to tap.

## Technical details
- `src/components/SetupProfile.tsx`: wrap the list in the existing Contract `scope` class and render each row with the existing node classes (`node`, `nodeComplete`) from `contract-visuals.module.css`, imported read-only via `contractStyles`. Number padded to two digits; filled when the field is answered (same `missing()` check used today).
- Contract's stepper draws one shared gradient line, which can't color segments separately. Add a tiny Setup-only CSS module (`setup-timeline.module.css`) for the row layout: row = flex (circle column + content), connector = `flex: 1; width: 1px` using only existing `var(--ct-lime)` / `var(--ct-border)` tokens, hidden on the last row. No new color values.
- No changes to Contract files, shared styles, data helpers, logic or database.
- Verify with Playwright (signed-in, read-only) screenshots for filled vs empty and phone widths.
