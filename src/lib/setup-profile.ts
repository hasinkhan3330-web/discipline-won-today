import type { Slots } from "./coach-plan-rules";

export type Answer = string | number | boolean;
export type Field = { key: string; label: string; profile?: string; slot?: string; quiz?: string; type?: "time" | "number" | "age"; min?: number; max?: number; options?: readonly (string | number)[]; maxLength?: number };
export const SETUP_FIELDS: readonly Field[] = [
  { key: "preferred_name", label: "Name", profile: "preferred_name", maxLength: 60 },
  { key: "age", label: "Age", slot: "age_range", quiz: "age", type: "age" },
  { key: "goal", label: "Main goal", profile: "primary_goal", slot: "goal", maxLength: 40 },
  { key: "first_habit", label: "First daily habit", profile: "first_habit", maxLength: 100 },
  { key: "social_hours_daily", label: "Daily social media hours", profile: "social_hours_daily", type: "number", min: 0, max: 12 },
  { key: "distraction_trigger", label: "Main distraction", profile: "biggest_distraction", slot: "distraction_trigger", maxLength: 40 },
  { key: "wake_time", label: "Wake time", profile: "wake_time", slot: "wake_time", type: "time" },
  { key: "sleep_time", label: "Sleep time", profile: "sleep_time", slot: "sleep_time", type: "time" },
  { key: "consistency_days", label: "Disciplined days last week", profile: "consistency_days", type: "number", min: 0, max: 7, options: [0,1,2,3,4,5,6,7] },
  { key: "routine_breaker", label: "Routine breaker", profile: "routine_breaker", maxLength: 40, options: ["One missed day","Travel","Stress","Late nights","No accountability"] },
  { key: "preferred_focus_time", label: "Best focus time", profile: "preferred_focus_time", maxLength: 40, options: ["Early morning","Morning","Afternoon","Evening","Late night"] },
  { key: "commitment_milestone", label: "First milestone (days)", profile: "commitment_milestone", type: "number", options: [21,60,90] },
  { key: "daily_time_available", label: "Daily time available (minutes)", slot: "daily_time_available", maxLength: 300 },
  { key: "intensity", label: "Intensity", slot: "intensity", options: ["gentle","balanced","hardcore"] },
  { key: "energy_peak", label: "Energy peak", slot: "energy_peak", maxLength: 300 },
  { key: "weakest_habit", label: "Weakest habit", slot: "weakest_habit", maxLength: 300 },
  { key: "daily_schedule", label: "Daily schedule", slot: "daily_schedule", maxLength: 300 },
  { key: "coach_style", label: "Coach style", slot: "coach_style", options: ["strict","friendly","calm"] },
  { key: "acquisition_source", label: "How you found AXEN", profile: "acquisition_source", options: ["instagram","youtube","google","friend","play_store","other"] },
];
export const QUIZ_FIELDS: readonly Field[] = [
  { key: "phone_hours", label: "Daily phone time", quiz: "phone_hours", options: ["0.5","1.5","3","5","7"] },
  { key: "social_hours", label: "Social media time assessment", quiz: "social_hours", options: ["0.5","1.5","3","5","7"] },
  { key: "screen_control", label: "Screen control (out of 10)", quiz: "screen_control", type: "number", min: 1, max: 10 },
  { key: "discipline", label: "Discipline assessment (out of 10)", quiz: "discipline", type: "number", min: 1, max: 10 },
  { key: "procrastination", label: "Procrastination", quiz: "procrastination", options: ["never","sometimes","often","daily"] },
  { key: "distraction", label: "Assessment distraction", quiz: "distraction", maxLength: 100 },
  { key: "wasted_time", label: "Daily lost time assessment", quiz: "wasted_time", options: ["0.25","0.75","1.5","3","5"] },
  { key: "habit", label: "Habit to change", quiz: "habit", maxLength: 100 },
  { key: "quiz_goal", label: "Assessment goal", quiz: "goal", maxLength: 100 },
];
export const LEGACY_FIELDS: readonly Field[] = [
  { key: "onboarding_goal", label: "Original goal", profile: "onboarding_goal", options: ["fitness","discipline","focus","quit_habit"] },
  { key: "onboarding_blocker", label: "Original obstacle", profile: "onboarding_blocker", options: ["motivation","time","distraction","forget","one_missed_day"] },
  { key: "onboarding_habit_count", label: "Original habit count", profile: "onboarding_habit_count", type: "number", min: 1, max: 5 },
];
export type SetupSnapshot = { profile: Record<string, unknown>; slots: Slots; quiz: Record<string, unknown>; coachAge: unknown; coachStyle: unknown; coachUpdatedAt: string | null; assessmentExists: boolean; assessmentUpdatedAt?: string };
export function hasAnswer(value: unknown): boolean {
  return value !== null && value !== undefined && String(value).trim() !== "";
}
export function exactAge(value: unknown): number | null {
  if (!/^\d+$/.test(String(value ?? ""))) return null;
  const n = Number(value);
  return Number.isInteger(n) && n >= 18 && n <= 120 ? n : null;
}
export function ageError(value: unknown, confirmed: boolean): string {
  const n = Number(value);
  if (String(value).trim() && Number.isFinite(n) && n < 18) return "You must be 18 or older to save these profile answers.";
  if (exactAge(value) === null) return "Please enter your exact age, from 18 to 120 years.";
  return confirmed ? "" : "Please confirm that you are 18 or older.";
}
export function answerFor(field: Field, data: SetupSnapshot): unknown {
  if (field.type === "age") {
    for (const v of [data.slots["exact_age"]?.value, data.slots["age_range"]?.value, data.coachAge, data.quiz["age"], data.profile["age_range"]]) {
      if (exactAge(v) !== null) return exactAge(v);
    }
    return undefined;
  }
  const slot = field.slot ? data.slots[field.slot] : undefined;
  // Don't present inferred Coach values as answers supplied by the user.
  let value = slot && slot.confidence >= 0.6 && hasAnswer(slot.value) ? slot.value : undefined;
  if (!hasAnswer(value) && field.profile) value = data.profile[field.profile];
  if (!hasAnswer(value) && field.quiz) value = data.quiz[field.quiz];
  if (!hasAnswer(value) && field.key === "coach_style") value = data.coachStyle;
  if (field.type === "time" && typeof value === "string") return value.slice(0, 5);
  return value;
}
export function fieldsFor(data: SetupSnapshot): Field[] {
  const fields = [...SETUP_FIELDS, ...(data.assessmentExists ? QUIZ_FIELDS : []), ...LEGACY_FIELDS.filter(f => hasAnswer(answerFor(f, data)))];
  const mapped = new Set(fields.flatMap(f => [f.slot, f.profile]).filter(Boolean));
  for (const key of Object.keys(data.slots)) {
    if (mapped.has(key) || key === "exact_age" || key === "adult_confirmed" || !hasAnswer(data.slots[key]?.value)) continue;
    fields.push({ key: `slot:${key}`, label: key.replaceAll("_", " "), slot: key, maxLength: 300 });
  }
  return fields;
}
export function setupCompleteness(data: SetupSnapshot): number {
  const fields = fieldsFor(data);
  const count = fields.filter(f => hasAnswer(answerFor(f, data)) && (f.type !== "age" || data.slots["adult_confirmed"]?.value === true)).length;
  return Math.round(count / fields.length * 100);
}
export function validateAnswer(field: Field, value: string, confirmed = false): string {
  if (field.type === "age") return ageError(value, confirmed);
  if (!value.trim()) return "Please add an answer before saving.";
  if (field.options && !field.options.some(v => String(v) === value)) return "Please choose one of the available options.";
  if (field.type === "number") {
    const n = Number(value);
    if (!Number.isFinite(n) || (field.min !== undefined && n < field.min) || (field.max !== undefined && n > field.max)) return `Please enter a number between ${field.min ?? 0} and ${field.max ?? 120}.`;
    if (["consistency_days","screen_control","discipline","onboarding_habit_count"].includes(field.key) && !Number.isInteger(n)) return "Please enter a whole number.";
  }
  if (field.type === "time" && !/^([01]\d|2[0-3]):[0-5]\d$/.test(value)) return "Please enter a valid time.";
  if (value.length > (field.maxLength ?? 300)) return "Please shorten your answer.";
  return "";
}
export function setupChanges(field: Field, value: string, confirmed: boolean, data: SetupSnapshot) {
  const error = validateAnswer(field, value, confirmed);
  if (error) throw new Error(error);
  const clean = value.trim();
  const answer = field.type === "number" || field.type === "age" ? Number(clean) : clean;
  const profile: Record<string, string | number> = {};
  if (field.profile) profile[field.profile] = answer;
  if (field.profile === "preferred_name") profile["display_name"] = answer;
  const slots = { ...data.slots };
  const key = field.slot ?? field.profile;
  if (key) {
    const original = data.slots[key]?.value;
    // Existing structured answers must remain structured when edited.
    const saved = original && typeof original === "object" ? JSON.parse(clean) as unknown : answer;
    slots[key] = { value: saved, confidence: 1 };
  }
  if (field.type === "age") {
    // profiles.age_range accepts ranges only; exact age belongs in existing Coach JSON storage.
    slots["age_range"] = { value: clean, confidence: 1 };
    slots["exact_age"] = { value: answer, confidence: 1 };
    slots["adult_confirmed"] = { value: true, confidence: 1 };
  }
  const quiz = { ...data.quiz };
  if (field.quiz) quiz[field.quiz] = answer;
  return { profile, slots, quiz, hasCoachChange: Boolean(key) };
}
export function clearProfileAnswersPatch(): Record<string, null> {
  const patch: Record<string, null> = {};
  for (const f of [...SETUP_FIELDS, ...LEGACY_FIELDS]) if (f.profile) patch[f.profile] = null;
  patch["age_range"] = null;
  return patch;
}
export function optionLabel(field: Field, value: string | number): string {
  if (field.key === "phone_hours" || field.key === "social_hours") return ({ "0.5":"Less than 1 hour", "1.5":"1–2 hours", "3":"2–4 hours", "5":"4–6 hours", "7":"6+ hours" } as Record<string,string>)[String(value)] ?? String(value);
  if (field.key === "wasted_time") return ({ "0.25":"Less than 30 min", "0.75":"30–60 min", "1.5":"1–2 hours", "3":"2–4 hours", "5":"4+ hours" } as Record<string,string>)[String(value)] ?? String(value);
  return String(value).replaceAll("_", " ");
}