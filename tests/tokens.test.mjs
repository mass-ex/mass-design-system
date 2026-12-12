// The stylesheets only use tokens that exist, and only the palette holds colour values.
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { list, read, references, root, tokens } from "./support.mjs";

const { light } = tokens();

const stylesheets = [
  "mass.css",
  "tailwind.css",
  "starlight.css",
  "fonts/poppins.css",
  ...list("css/").map((name) => `css/${name}`),
  ...list("tokens/")
    .filter((name) => name.endsWith(".css"))
    .map((name) => `tokens/${name}`),
];
const pages = list("examples/")
  .filter((name) => /\.(html|css)$/.test(name))
  .map((name) => `examples/${name}`);

for (const file of [...stylesheets, ...pages]) {
  test(`${file} only reads tokens that exist`, () => {
    for (const name of references(read(file))) {
      assert.ok(
        light.has(name),
        `${name} is used in ${file} but not defined in tokens/`,
      );
    }
  });
}

test("every token has a name that starts with --mass-", () => {
  for (const name of light.keys()) assert.match(name, /^--mass-[a-z0-9-]+$/);
});

test("only tokens/palette.css and tokens/layout.css hold colour values", () => {
  const literal = /#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|oklch|oklab)\(/i;
  for (const file of stylesheets) {
    if (file === "tokens/palette.css" || file === "tokens/layout.css") continue;
    const css = read(file).replace(/\/\*[\s\S]*?\*\//g, "");
    assert.doesNotMatch(
      css,
      literal,
      `${file} has a colour value. Use a token.`,
    );
  }
});

test("every @import points at a file that exists", () => {
  for (const file of stylesheets) {
    for (const match of read(file).matchAll(/@import\s+"(\.[^"]+)"/g)) {
      const target = new URL(match[1], new URL(file, root));
      assert.ok(
        existsSync(target),
        `${file} imports ${match[1]}, which does not exist`,
      );
    }
  }
});

test("every font file named in fonts/poppins.css exists, and no other font is shipped", () => {
  const named = [...read("fonts/poppins.css").matchAll(/url\("\.\/([^"]+)"\)/g)]
    .map((match) => match[1])
    .sort();
  const shipped = list("fonts/").filter((name) => name.endsWith(".woff2"));
  assert.equal(named.length, 4);
  assert.deepEqual(named, shipped);
  assert.deepEqual(
    list("fonts/").filter((name) => !name.endsWith(".woff2")),
    ["OFL.txt", "poppins.css"],
  );
  assert.match(read("fonts/OFL.txt"), /SIL OPEN FONT LICENSE Version 1\.1/);
});

test("the Tailwind theme and the media queries use the breakpoint tokens", () => {
  const breakpoints = new Map(
    [...light]
      .filter(([name]) => name.startsWith("--mass-breakpoint-"))
      .map(([name, value]) => [name.replace("--mass-breakpoint-", ""), value]),
  );
  assert.ok(breakpoints.size >= 4);

  const theme = [
    ...read("tailwind.css").matchAll(/--breakpoint-(\w+):\s*([^;]+);/g),
  ];
  assert.equal(theme.length, breakpoints.size);
  for (const [, name, value] of theme) {
    assert.equal(
      value,
      breakpoints.get(name),
      `--breakpoint-${name} in tailwind.css`,
    );
  }

  const widths = new Set(breakpoints.values());
  for (const file of [...stylesheets, ...pages]) {
    for (const match of read(file).matchAll(
      /@media[^{]*\((?:min|max)-width:\s*([^)]+)\)/g,
    )) {
      assert.ok(
        widths.has(match[1].trim()),
        `${file} has a media query at ${match[1]}, which is not a breakpoint token`,
      );
    }
  }
});

test("the Tailwind theme maps every semantic colour and every palette colour", () => {
  const theme = read("tailwind.css");
  for (const name of light.keys()) {
    const isColour =
      name.startsWith("--mass-color-") ||
      /^--mass-(white|charcoal|grey|blue|red|green|amber)\b/.test(name);
    if (isColour) {
      assert.ok(
        theme.includes(`var(${name})`),
        `tailwind.css does not map ${name}`,
      );
    }
  }
});

test("the Starlight file only sets Starlight properties", () => {
  const css = read("starlight.css").replace(/\/\*[\s\S]*?\*\//g, "");
  const set = [...css.matchAll(/(--[\w-]+)\s*:/g)].map((match) => match[1]);
  assert.ok(set.length > 20);
  for (const name of set) assert.match(name, /^--sl-/);
});
