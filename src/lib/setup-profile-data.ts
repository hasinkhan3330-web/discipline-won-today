import { supabase } from "@/integrations/supabase/client";
import type { Json } from "@/integrations/supabase/types";
import type { Slots } from "./coach-plan-rules";
import { LEGACY_FIELDS, SETUP_FIELDS, validateAnswer, type Field, type SetupSnapshot } from "./setup-profile";

const PROFILE_COLUMNS = [...new Set([...SETUP_FIELDS, ...LEGACY_FIELDS].flatMap(f => f.profile ? [f.profile] : [])), "age_range"].join(",");
export async function readSetupProfile(userId: string): Promise<SetupSnapshot> {
  const [p, c, a] = await Promise.all([
    supabase.from("profiles").select(PROFILE_COLUMNS).eq("id", userId).single(),
    supabase.from("coach_profile").select("slots,age_range,coach_style,updated_at").eq("user_id", userId).maybeSingle(),
    supabase.from("first_launch_assessments").select("answers").eq("user_id", userId).maybeSingle(),
  ]);
  if (p.error || c.error || a.error) throw p.error ?? c.error ?? a.error;
  return { profile: p.data as unknown as Record<string, unknown>, slots: (c.data?.slots ?? {}) as unknown as Slots,
    quiz: (a.data?.answers ?? {}) as Record<string, unknown>, coachAge: c.data?.age_range,
    coachStyle: c.data?.coach_style, coachUpdatedAt: c.data?.updated_at ?? null, assessmentExists: Boolean(a.data) };
}

export function setupChanges(field: Field, value: string, confirmed: boolean, data: SetupSnapshot) {
  const error = validateAnswer(field, value, confirmed);
  if (error) throw new Error(error);
  const clean = value.trim();
  const answer = field.type === "number" || field.type === "age" ? Number(clean) : clean;
  const profile: Record<string, Json> = {};
  if (field.profile) profile[field.profile] = answer;
  const slots = { ...data.slots };
  const key = field.slot ?? field.profile;
  if (key) slots[key] = { value: answer, confidence: 1 };
  if (field.type === "age") {
    // profiles.age_range has a range-only CHECK: keep it unchanged, store exact age in existing JSON.
    slots["age_range"] = { value: clean, confidence: 1 };
    slots["exact_age"] = { value: answer, confidence: 1 };
    slots["adult_confirmed"] = { value: true, confidence: 1 };
  }
  const quiz = { ...data.quiz };
  if (field.quiz) quiz[field.quiz] = answer;
  return { profile, slots, quiz, hasCoachChange: Boolean(key) };
}

async function writeCoach(userId: string, data: SetupSnapshot, slots: Slots, clear = false) {
  const patch = {
    slots: slots as unknown as Json, updated_at: new Date().toISOString(),
    ...(clear ? { age_range: null, coach_style: null } : {}),
    ...(!clear && slots["age_range"] ? { age_range: String(slots["age_range"].value) } : {}),
    ...(!clear && slots["coach_style"] ? { coach_style: String(slots["coach_style"].value) } : {}),
  };
  if (data.coachUpdatedAt) {
    // Don't overwrite a Coach answer written while Setup was saving.
    const r = await supabase.from("coach_profile").update(patch).eq("user_id", userId).eq("updated_at", data.coachUpdatedAt).select("user_id");
    if (r.error) throw r.error;
    if (!r.data?.length) throw new Error("Your profile changed while saving. Please reload and try again.");
  } else if (!clear) {
    const r = await supabase.from("coach_profile").insert({ user_id: userId, ...patch });
    if (r.error) throw r.error;
  }
}

export async function saveSetupAnswer(userId: string, field: Field, value: string, confirmed: boolean) {
  // Re-read owner data; never save the whole stale profile or change identity/economy/onboarding flags.
  const latest = await readSetupProfile(userId);
  const changes = setupChanges(field, value, confirmed, latest);
  if (Object.keys(changes.profile).length) {
    const r = await supabase.from("profiles").update(changes.profile).eq("id", userId).select("id");
    if (r.error) throw r.error;
    if (!r.data?.length) throw new Error("Your profile could not be saved.");
  }
  if (field.quiz && latest.assessmentExists) {
    const r = await supabase.from("first_launch_assessments").update({ answers: changes.quiz as Json }).eq("user_id", userId).select("user_id");
    if (r.error) throw r.error;
    if (!r.data?.length) throw new Error("Your assessment could not be saved.");
  }
  if (changes.hasCoachChange) await writeCoach(userId, latest, changes.slots);
  return readSetupProfile(userId);
}

export async function deleteSetupAnswers(userId: string) {
  const latest = await readSetupProfile(userId);
  const patch: Record<string, null> = {};
  for (const f of [...SETUP_FIELDS, ...LEGACY_FIELDS]) if (f.profile) patch[f.profile] = null;
  patch["age_range"] = null;
  const p = await supabase.from("profiles").update(patch).eq("id", userId).select("id");
  if (p.error) throw p.error;
  if (!p.data?.length) throw new Error("Your profile answers could not be deleted.");
  if (latest.assessmentExists) {
    const a = await supabase.from("first_launch_assessments").update({ answers: {}, baseline_score: 0, estimated_daily_lost_hours: 0, potential_daily_reclaim_hours: 0 }).eq("user_id", userId).select("user_id");
    if (a.error) throw a.error;
    if (!a.data?.length) throw new Error("Your assessment answers could not be deleted.");
  }
  await writeCoach(userId, latest, {}, true);
  return readSetupProfile(userId);
}