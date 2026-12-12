// Every allowed colour pair meets WCAG 2.2 AA, in the light theme and in the dark theme.
// The ratios are computed here from the token files. Nothing is hard-coded.
import assert from "node:assert/strict";
import { test } from "node:test";
import { contrast, read, resolve, tokens } from "./support.mjs";

const { light, dark, darkOnly } = tokens();
const { minimums, pairs } = JSON.parse(read("tokens/pairs.json"));
const themes = { light, dark };

test("the contrast function agrees with known values", () => {
  assert.equal(contrast("#000000", "#ffffff"), 21);
  assert.equal(contrast("#ffffff", "#ffffff"), 1);
  // The two figures in the site survey: the brand blue on white, and on charcoal.
  assert.equal(contrast("#7dafdd", "#ffffff").toFixed(2), "2.32");
  assert.equal(contrast("#7dafdd", "#2c2c2c").toFixed(2), "6.02");
});

test("the minimums are the WCAG 2.2 AA ones", () => {
  assert.deepEqual(minimums, { text: 4.5, ui: 3 });
});

test("there are pairs to test", () => {
  assert.ok(pairs.length > 20);
});

test("the dark theme defines the same colour names as the light theme", () => {
  const lightNames = [...light.keys()].filter((n) =>
    n.startsWith("--mass-color-"),
  );
  assert.deepEqual([...darkOnly].sort(), lightNames.sort());
});

for (const [themeName, theme] of Object.entries(themes)) {
  for (const { fg, bg, use } of pairs) {
    test(`${themeName}: ${fg} on ${bg} meets AA for ${use}`, () => {
      assert.ok(use in minimums, `unknown use "${use}"`);
      assert.match(fg, /^--mass-color-/, "pairs use semantic names");
      assert.match(bg, /^--mass-color-/, "pairs use semantic names");
      const fgHex = resolve(fg, theme);
      const bgHex = resolve(bg, theme);
      assert.ok(fgHex, `${fg} is not defined`);
      assert.ok(bgHex, `${bg} is not defined`);
      const ratio = contrast(fgHex, bgHex);
      assert.ok(
        ratio >= minimums[use],
        `${fg} (${fgHex}) on ${bg} (${bgHex}) is ${ratio.toFixed(2)}:1, below ${minimums[use]}:1`,
      );
    });
  }
}

test("the ratios printed in design-system.md are the computed ones", () => {
  const rows = [
    ...read("design-system.md").matchAll(
      /^\| `(--mass-color-[\w-]+)`\s*\| `(--mass-color-[\w-]+)`\s*\| (\w+)\s*\| ([\d.]+):1\s*\| ([\d.]+):1\s*\|$/gm,
    ),
  ];
  assert.equal(rows.length, pairs.length, "one table row for each pair");
  rows.forEach(([, fg, bg, use, lightRatio, darkRatio], index) => {
    assert.deepEqual({ fg, bg, use }, pairs[index], `row ${index + 1}`);
    const expected = (theme) =>
      contrast(resolve(fg, theme), resolve(bg, theme)).toFixed(2);
    assert.equal(lightRatio, expected(light), `${fg} on ${bg}, light`);
    assert.equal(darkRatio, expected(dark), `${fg} on ${bg}, dark`);
  });
});
