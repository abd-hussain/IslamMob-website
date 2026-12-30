// What Marketing reads in the plan before writing the words:  node --test
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";

const plan = fs.readFileSync(path.resolve(import.meta.dirname, "../docs/plan.md"), "utf8");
const line = (start) => plan.split("\n").find((l) => l.startsWith(start)) ?? "";
const has = (text, phrases) => {
  for (const phrase of phrases) assert.ok(text.includes(phrase), `missing: ${phrase}`);
};

test("the tasbeeh targets are decided, not open", () => {
  has(line("- **Tasbeeh"), ["eight entries without a hadith for 100 show no target and only count up"]);
  assert.doesNotMatch(plan, /tasbeeh targets|eight targets/i);
});

test("contact decisions are settled but implementation still needs checking", () => {
  has(plan, [
    "declined to block uploads from 2.1.0", "unticked box explaining the purpose and duration",
    "Implementation is **not verified**", "decision on contacts already uploaded is complete",
    "exact retention and deletion terms are **not verified**",
  ]);
  assert.doesNotMatch(plan, /contacts?.*(?:— open|founder's answer)|\*\*Open decisions\*\*/i);
});

test("Marketing knows which Home text to draft now", () => {
  has(line("| Home"), [
    "Draft now", "prayer times, adhan reminders, Quran, post-prayer azkar, tasbeeh, istikhara and Hijri calendar",
    "free with ads", "without downloads", "Hisn al-Muslim",
  ]);
  has(line("| Privacy"), ["Verified 2.1.0 facts", "recorded decision", "released app"]);
  has(line("| Contact"), ["Yes, all of it", "Nothing"]);
  has(line("| How to use"), ["Qualified 2.1.0 instructions", "full prayer-time warnings", "Mushaf names: the founder's print and riwayah"]);
  has(line("| Method warnings"), ["Hold all unsupported figures", "dated evidence"]);
  has(line("| Download buttons"), ["| No |", "Every condition"]);
  assert.doesNotMatch(plan, /the founder's reason/);
});
