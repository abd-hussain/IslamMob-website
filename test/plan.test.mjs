// The plan's rules that the website's words are written from:  node --test
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";

const plan = fs.readFileSync(path.resolve(import.meta.dirname, "../docs/plan.md"), "utf8");
const section = (title) => plan.split(new RegExp(`^##+ ${title}.*$`, "m"))[1]?.split(/^## /m)[0] ?? "";

test("download buttons wait for both stores and the religious corrections", () => {
  const downloads = section("Download buttons");
  assert.match(downloads, /Off until the corrected app is live in both stores/);
  assert.match(downloads, /المغرب/);
  assert.match(downloads, /every agreed religious text correction/);
});

test("both views on العصر, and never a change of one hour", () => {
  assert.match(plan, /Abu Yusuf and Muhammad ibn al-Hasan/);
  assert.match(plan, /twice the length/);
  assert.match(plan, /Never say the choice changes العصر by one hour/);
  assert.doesNotMatch(plan, /بساعة واحدة/);
});

test("each named method has its differences and what is not verified", () => {
  for (const name of ["Umm al-Qura", "Egypt's Survey Authority", "Jordan's Ministry of Awqaf"]) {
    const row = plan.split("\n").find((line) => line.startsWith(`| ${name}`));
    assert.ok(row, name);
    assert.equal(row.split("|").filter((cell) => cell.trim()).length, 3, name);
  }
});

test("the Hijri label and the sacred text rule are there", () => {
  const rules = section("Rules for all words and pictures");
  assert.match(rules, /«تقويم أم القرى»/);
  assert.match(rules, /Sacred text is kept away from buttons, ads and donations/);
});

test("what waits for the founder is marked", () => {
  const waiting = section("Waiting for the founder");
  for (const item of [/web address/, /print and riwayah/, /contacts already uploaded/]) assert.match(waiting, item);
});
