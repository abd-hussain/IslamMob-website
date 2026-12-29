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

test("only the two contact questions are open", () => {
  const open = plan.split("**Open decisions**")[1].split("\n\n")[0].split("\n").filter((l) => l.startsWith("- "));
  assert.deepEqual(open.map((l) => l.match(/^- \*\*(.+?)\*\*/)[1]), [
    "What to do with contacts already uploaded",
    "Contact uploads in the new version",
  ]);
});

test("what the new version does about contact uploading is open", () => {
  const open = plan.split("**Open decisions**")[1].split("\n\n")[0];
  const contacts = open.split("\n").find((l) => l.startsWith("- **Contact uploads in the new version**")) ?? "";
  has(contacts, [
    "— open.",
    "block uploads from the store app now was answered “no”",
    "“no i need to keep it even for the new version , ask me why seperatly”",
    "Waits: the new version's contact wording and button condition 7",
  ]);
});

test("Marketing knows which Home text to draft now", () => {
  has(line("| Home"), [
    "Draft now", "prayer times, adhan reminders, Quran, post-prayer azkar, tasbeeh, istikhara and Hijri calendar",
    "free with ads", "without downloads", "Hisn al-Muslim",
  ]);
  has(line("| Privacy"), ["New version's contacts: the founder's answer"]);
  assert.doesNotMatch(plan, /the founder's reason/);
});
