import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { wakeReward } from "../src/lib/wake-rules";

const sql = readFileSync("drizzle/migrations/0058_wake_remove_0730_cutoff_and_all_hours_coins.sql", "utf8");

test("wake reward boundaries: 4AM=10, 5AM=7, 6AM=5, 07:00–03:59=3", () => {
  const cases: Array<[string, number]> = [
    ["03:59", 3], ["04:00", 10], ["04:59", 10],
    ["05:00", 7], ["05:59", 7],
    ["06:00", 5], ["06:59", 5],
    ["07:00", 3], ["08:00", 3], ["12:00", 3], ["18:00", 3], ["22:00", 3], ["23:59", 3], ["00:00", 3],
  ];
  for (const [time, coins] of cases) {
    expect(wakeReward(time)).toBe(coins);
  }
});

test("migration 0058 removes 07:30 cutoff and preserves 35-minute stale expiry", () => {
  expect(sql).not.toContain("07:30");
  expect(sql).not.toContain("after_cutoff");
  expect(sql).toContain("interval '35 minutes'");
  expect(sql).toContain("ELSE 3 END");
});
