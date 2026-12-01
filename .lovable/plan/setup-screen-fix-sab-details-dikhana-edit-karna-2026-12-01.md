# Setup screen fix: sab details dikhana + edit karna

Scope lock: sirf You → Setup screen aur uska profile data. Home, Coach logic, alarm, rewards, coins, navigation, styles, tables — kuch nahi badlega. Koi nayi table nahi.

## Abhi kya save hota hai

Onboarding (12 sawal, `profiles` table): naam, age range, main goal, pehli habit, social media hours, sabse bada distraction, wake time, sleep time, last week disciplined days, routine kya todta hai, best focus time, pehla milestone (21/60/90).

AI Coach (`coach_profile.slots`): goal, wake time, sleep time, rozana available time, main distraction, intensity, age, energy peak, weakest habit, daily schedule, coach style.

Missing Setup mein: Coach ke saare fields (available time, intensity, energy peak, weakest habit, daily schedule, coach style) — abhi Setup sirf onboarding wizard dobara kholta hai, Coach answers nahi dikhte. Exact age kahin nahi hai (sirf range).

Dono tables pe pehle se "sirf apna data" security hai (verified).

## Kya banega

1. Setup ek "answers list" dikhayega (existing card/option styles mein): har answer pre-filled, saath mein Edit. Jo answer hai wo dobara nahi poocha jayega; khaali wale "Add" ke saath upar.
2. Setup %: onboarding + Coach ke real filled fields ginkar.
3. Edit → same jagah save (onboarding fields `profiles` mein, Coach fields `coach_profile.slots` mein confidence 1.0 ke saath, taaki Coach turant use kare), chhota "Saved" dikhega, reopen par wahi rahega. Jo field dono jagah hai (goal, wake, sleep, distraction, age) dono mein save hoga.
4. Age: exact number input (18–120), "I confirm I am 18 or older" checkbox zaroori. 18 se kam → polite message, kuch save nahi. Display "21 years". Range wale users ko ek baar exact age dalni hogi. Onboarding wizard ka age step bhi range ki jagah number ho jayega (same screen look).
5. Privacy line + existing Privacy Policy page ka link, aur "Delete my profile answers" (confirm ke baad sirf ye answers khaali, account/coins/streak nahi).
6. Option buttons: wrap, barabar spacing, 44px tap size, clear selected state — sirf Setup/onboarding option group ke existing class mein.

## Technical details

- New `src/components/SetupProfile.tsx` (+ uske scoped `*.module.css` nahi — existing `ax-onboarding` classes reuse); `dashboard.tsx` mein sirf `setupOpen` jo render karta hai wo swap. First-run onboarding unchanged rehta hai.
- Read: `profiles` select (own row) + `coach_profile`. Write: profiles fields existing `save_onboarding_step` RPC se (pehle verify karunga ki ye onboarding_step/completion reset nahi karta; agar karta hai to direct own-row update, jo `profiles_update_own` RLS allow karta hai). Coach slots: same upsert jo `update_profile` tool karta hai.
- Exact age `age_range` text column mein number ("21") store hoga — schema change nahi. Minor-mode check `under_13/13_17` ke saath number <18 bhi samjhega (server function mein ek line; agar function change zaroori hua to pehle aapse poochunga).
- Delete answers: agar koi profile-guard trigger columns khaali karne se roke, to stop karke poochunga.
- Test: age validation (17 reject, 18/120 accept, 121 reject) aur % calculation ke chhote tests.
- Report: exact files/lines.
