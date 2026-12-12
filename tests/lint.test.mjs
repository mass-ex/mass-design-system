// The lint flags what is not from the design system and leaves the rest alone.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { lintPaths, lintText, loadAllowed } from "../lint.mjs";
import { root } from "./support.mjs";

const rulesFound = (text) => lintText(text).map((finding) => finding.rule);

test("the allowed lists come from the token files", () => {
  const { colours, families } = loadAllowed();
  assert.ok(colours.has("2c2c2c"));
  assert.ok(colours.has("7dafdd"));
  assert.ok(!colours.has("ff0000"));
  assert.ok(families.has("poppins"));
  assert.ok(families.has("sans-serif"));
});

const flagged = {
  "a hex colour outside the palette": ["a { color: #ff0000; }", "colour"],
  "a short hex colour outside the palette": ["a { color: #f00; }", "colour"],
  "a hex colour in JSX": ['<path fill="#123456" />', "colour"],
  "a Tailwind arbitrary colour": ['<p class="bg-[#bada55]">', "colour"],
  "rgb() outside the palette": ["a { color: rgb(255, 0, 0); }", "colour"],
  "rgb() with spaces outside the palette": [
    "a { color: rgb(1 2 3 / 50%); }",
    "colour",
  ],
  "hsl()": ["a { color: hsl(210 50% 40%); }", "colour"],
  "oklch()": ["a { color: oklch(0.6 0.1 250); }", "colour"],
  "a colour name in CSS": ["a { color: red; }", "colour"],
  "a colour name in a border": ["a { border: 1px solid tomato; }", "colour"],
  "a colour name in a style object": [
    'const style = { backgroundColor: "navy" };',
    "colour",
  ],
  "a font-family outside the design system": [
    'body { font-family: "Inter", sans-serif; }',
    "font-family",
  ],
  "a font-family in an HTML attribute": [
    '<p style="font-family: Georgia" class="note">',
    "font-family",
  ],
  "a fontFamily in a style object": [
    'const style = { fontFamily: "Roboto, sans-serif" };',
    "font-family",
  ],
  "a Google Fonts stylesheet": [
    '<link href="https://fonts.googleapis.com/css2?family=Poppins" rel="stylesheet">',
    "font-link",
  ],
  "a Google Fonts file": [
    'src: url("https://fonts.gstatic.com/s/poppins/v1/x.woff2");',
    "font-link",
  ],
  "a font package": ['import "@fontsource/poppins/400.css";', "font-link"],
  "a font from the old website's host": [
    '@import url("https://static.parastorage.com/fonts/v2/x.css");',
    "font-link",
  ],
};

for (const [name, [text, rule]] of Object.entries(flagged)) {
  test(`flags ${name}`, () => {
    assert.deepEqual(rulesFound(text), [rule]);
  });
}

const accepted = {
  "a palette colour": "a { color: #2c2c2c; }",
  "a palette colour in capitals": "a { color: #7DAFDD; }",
  "a short form of a palette colour": "a { color: #fff; }",
  "a palette colour with transparency": "a { color: #2c2c2c80; }",
  "rgb() of a palette colour":
    "a { box-shadow: 0 2px 8px rgb(44 44 44 / 0.16); }",
  "rgba() of a palette colour": "a { color: rgba(125, 175, 221, 0.5); }",
  "a token": "a { color: var(--mass-color-action); }",
  "a token with a colour word in its name":
    "a { color: var(--mass-red-700); border-color: var(--mass-blue-400); }",
  "the colour name white, which is in the palette": "a { color: white; }",
  "transparent and currentColor":
    "a { background: transparent; border: 1px solid currentColor; }",
  "the font token": "body { font-family: var(--mass-font-sans); }",
  "the design system font stack":
    'body { font-family: "Poppins", system-ui, sans-serif; }',
  "an inherited font": "button { font-family: inherit; }",
  "a fontFamily read from a variable":
    "const style = { fontFamily: theme.font };",
  "a link to a part of the page": '<a href="#fab">Skip</a>',
  "a character reference": "<p>&#169; MASS</p>",
  "a reference to an SVG gradient": '<rect fill="url(#fade)" />',
  "a word that is also a colour name, in text":
    "<p>The red truck is in the tan yard.</p>",
  "an ignored line": "a { color: #ff0000; } /* mass-lint-ignore */",
};

for (const [name, text] of Object.entries(accepted)) {
  test(`accepts ${name}`, () => {
    assert.deepEqual(lintText(text), []);
  });
}

test("reports the line and the column", () => {
  const [finding] = lintText("a {\n  color: #ff0000;\n}");
  assert.equal(finding.line, 2);
  assert.equal(finding.column, 10);
  assert.match(finding.message, /#ff0000 is not in the palette/);
});

test("the design system passes its own lint", () => {
  const paths = [
    "css",
    "mass.css",
    "tailwind.css",
    "starlight.css",
    "examples",
  ].map((path) => fileURLToPath(new URL(path, root)));
  const { files, findings } = lintPaths(paths);
  assert.ok(files >= 6);
  assert.deepEqual(findings, []);
});

test("the command exits with 1 on a problem, 0 when clean and 2 without a path", () => {
  const directory = mkdtempSync(join(tmpdir(), "mass-design-lint-"));
  try {
    const lint = fileURLToPath(new URL("lint.mjs", root));
    const run = (...args) =>
      spawnSync(process.execPath, [lint, ...args], { encoding: "utf8" });

    mkdirSync(join(directory, "src"));
    mkdirSync(join(directory, "node_modules"));
    writeFileSync(
      join(directory, "src", "good.css"),
      "a { color: #28669e; }\n",
    );
    writeFileSync(
      join(directory, "node_modules", "bad.css"),
      "a { color: #f00; }\n",
    );
    writeFileSync(join(directory, "src", "notes.txt"), "color: #f00\n");

    const clean = run(directory);
    assert.equal(clean.status, 0, clean.stdout + clean.stderr);
    assert.match(clean.stdout, /1 files checked\. No problems\./);

    writeFileSync(join(directory, "src", "bad.css"), "a { color: #f00; }\n");
    const dirty = run(directory);
    assert.equal(dirty.status, 1);
    assert.match(
      dirty.stdout,
      /bad\.css:1:12 {2}colour {2}#f00 is not in the palette/,
    );
    assert.match(dirty.stdout, /1 problem in 2 files/);

    assert.equal(run().status, 2);
    assert.equal(run(join(directory, "missing")).status, 2);
    assert.equal(run("--help").status, 0);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});
