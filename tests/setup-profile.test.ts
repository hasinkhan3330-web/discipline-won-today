import { expect, test } from "bun:test";
import { ageError, answerFor, exactAge, fieldsFor, SETUP_FIELDS, setupCompleteness, type SetupSnapshot } from "../src/lib/setup-profile";

const empty = (): SetupSnapshot => ({ profile: {}, slots: {}, quiz: {}, coachAge: null, coachStyle: null, coachUpdatedAt: null, assessmentExists: false });
test("exact age rejects 17 and saves only adults with confirmation", () => {
  expect(exactAge(17)).toBeNull();
  expect(ageError("17", true)).not.toBe("");
  expect(ageError("18", false)).not.toBe("");
  expect(ageError("18", true)).toBe("");
});
test("sanity max 120 is accepted, 121 and fractional ages are rejected", () => {
  expect(exactAge(120)).toBe(120);
  expect(exactAge(121)).toBeNull();
  expect(exactAge(21.5)).toBeNull();
});
test("range-only ages don't count or display as exact ages", () => {
  const data = empty(); data.profile["age_range"] = "18_24"; data.coachAge = "18_24";
  const field = SETUP_FIELDS.find(f => f.type === "age");
  if (!field) throw new Error("Missing age field");
  expect(answerFor(field, data)).toBeUndefined();
});
test("quiz exact age is prefilled, while the adult checkbox remains required", () => {
  const data = empty(); data.quiz["age"] = 21;
  const field = SETUP_FIELDS.find(f => f.type === "age");
  if (!field) throw new Error("Missing age field");
  expect(answerFor(field, data)).toBe(21);
  expect(setupCompleteness(data)).toBe(0);
  data.slots["adult_confirmed"] = { value: true, confidence: 1 };
  expect(setupCompleteness(data)).toBe(5);
});
test("real answers count, including zero; inferred answers never count", () => {
  const data = empty(); data.profile["consistency_days"] = 0;
  data.slots["goal"] = { value: "Study", confidence: 0.4 };
  expect(setupCompleteness(data)).toBe(5);
  data.slots["goal"] = { value: "Study", confidence: 1 };
  expect(setupCompleteness(data)).toBe(11);
});
test("Setup reads confirmed Coach values ahead of onboarding fallback", () => {
  const data = empty(); data.profile["primary_goal"] = "Study";
  data.slots["goal"] = { value: "Fitness", confidence: 1 };
  const goal = SETUP_FIELDS.find(f => f.key === "goal");
  if (!goal) throw new Error("Missing goal field");
  expect(answerFor(goal, data)).toBe("Fitness");
});
test("all complete required fields yield exactly 100 percent", () => {
  const data = empty();
  for (const f of SETUP_FIELDS) {
    if (f.profile) data.profile[f.profile] = f.type === "number" ? 1 : "Answer";
    if (f.slot) data.slots[f.slot] = { value: f.type === "age" ? "21" : "Answer", confidence: 1 };
  }
  data.slots["adult_confirmed"] = { value: true, confidence: 1 };
  expect(setupCompleteness(data)).toBe(100);
});
test("existing assessment and unknown Coach details are retained without repeating mapped answers", () => {
  const data = empty(); data.assessmentExists = true; data.slots["diet"] = { value: "Vegetarian", confidence: 1 };
  const fields = fieldsFor(data);
  expect(fields.some(f => f.quiz === "phone_hours")).toBe(true);
  expect(fields.some(f => f.slot === "diet")).toBe(true);
  expect(fields.filter(f => f.slot === "goal")).toHaveLength(1);
});