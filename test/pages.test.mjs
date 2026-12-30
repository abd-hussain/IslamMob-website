// The privacy and contact pages use Marketing's final words, letter for letter:  node --test
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";
import vm from "node:vm";
import ar from "../words/ar.mjs";
import en from "../words/en.mjs";

const read = (file) => fs.readFileSync(path.join(import.meta.dirname, file), "utf8");
// Our own fixture, so evaluating it is safe. The JSON round trip drops the other realm's prototypes.
const [arFinal, enFinal] = [...read("marketing-pages.md").matchAll(/```js\n([\s\S]*?)\n```/g)]
  .map(([, block]) => JSON.parse(JSON.stringify(vm.runInNewContext(`({${block}})`))));

for (const [words, final] of [[ar, arFinal], [en, enFinal]]) {
  test(`${words.lang}: the privacy words are Marketing's, with the two approved sentences kept`, () => {
    const expected = structuredClone(final.policy);
    // The home page summary carries both approved sentences: the "Save" notice and the ads one.
    const [, save, adsLocation] = words.privacy;
    expected.sections[2].text[0] = save;
    expected.sections[3].text[1] = adsLocation;
    assert.deepEqual(words.policy, expected);
  });
  test(`${words.lang}: the contact words are Marketing's`, () => assert.deepEqual(words.contact, final.contact));
}

test("the built contact pages end with the line about data requests", () => {
  for (const [file, { contact }] of [["../contact/index.html", arFinal], ["../en/contact/index.html", enFinal]]) {
    assert.ok(read(file).includes(`<p>${contact.text.at(-1)}</p>`), file);
  }
});
