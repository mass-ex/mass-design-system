#!/usr/bin/env node
/*
 * mass-design-lint: finds colours, font families and font links that are not from the
 * Mass design system.
 *
 *   npx mass-design-lint src
 *
 * It reads the allowed colours from tokens/palette.css and the allowed font families from
 * tokens/type.css, so there is no second list to keep in step.
 *
 * Rules:
 *   colour       a hex, rgb(), hsl() or other colour value, or a colour name, that is not in the palette
 *   font-family  a font-family that names a font other than the design system's
 *   font-link    a link to a font host, or a font package, instead of the fonts shipped here
 *
 * To accept one line, put "mass-lint-ignore" in a comment on that line.
 * Exit code: 0 when clean, 1 when something was found, 2 when it could not run.
 */
import { readFileSync, readdirSync, realpathSync, statSync } from "node:fs";
import { extname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const EXTENSIONS = new Set([
  ".css",
  ".scss",
  ".less",
  ".html",
  ".htm",
  ".js",
  ".jsx",
  ".mjs",
  ".cjs",
  ".ts",
  ".tsx",
  ".mts",
  ".astro",
  ".vue",
  ".svelte",
  ".svg",
  ".json",
  ".webmanifest",
]);

// Skipped while walking a directory. A path given on the command line is always read.
const SKIPPED_DIRECTORIES = new Set([
  "node_modules",
  ".git",
  "dist",
  "build",
  "coverage",
  ".astro",
  ".cache",
  ".react-router",
  ".wrangler",
]);
const SKIPPED_FILES = new Set(["package-lock.json"]);

const FONT_SOURCES =
  /fonts\.googleapis\.com|fonts\.gstatic\.com|use\.typekit\.net|p\.typekit\.net|fonts\.bunny\.net|api\.fontshare\.com|cdn\.fontshare\.com|fonts\.cdnfonts\.com|use\.fontawesome\.com|static\.parastorage\.com|rsms\.me\/inter|next\/font\/google|@fontsource(?:-variable)?\//g;

const CSS_WIDE_KEYWORDS = new Set([
  "inherit",
  "initial",
  "unset",
  "revert",
  "revert-layer",
]);

// The CSS named colours. "transparent" and "currentcolor" are not colours and are not listed.
const NAMED_COLOURS = {
  aliceblue: "f0f8ff",
  antiquewhite: "faebd7",
  aqua: "00ffff",
  aquamarine: "7fffd4",
  azure: "f0ffff",
  beige: "f5f5dc",
  bisque: "ffe4c4",
  black: "000000",
  blanchedalmond: "ffebcd",
  blue: "0000ff",
  blueviolet: "8a2be2",
  brown: "a52a2a",
  burlywood: "deb887",
  cadetblue: "5f9ea0",
  chartreuse: "7fff00",
  chocolate: "d2691e",
  coral: "ff7f50",
  cornflowerblue: "6495ed",
  cornsilk: "fff8dc",
  crimson: "dc143c",
  cyan: "00ffff",
  darkblue: "00008b",
  darkcyan: "008b8b",
  darkgoldenrod: "b8860b",
  darkgray: "a9a9a9",
  darkgreen: "006400",
  darkgrey: "a9a9a9",
  darkkhaki: "bdb76b",
  darkmagenta: "8b008b",
  darkolivegreen: "556b2f",
  darkorange: "ff8c00",
  darkorchid: "9932cc",
  darkred: "8b0000",
  darksalmon: "e9967a",
  darkseagreen: "8fbc8f",
  darkslateblue: "483d8b",
  darkslategray: "2f4f4f",
  darkslategrey: "2f4f4f",
  darkturquoise: "00ced1",
  darkviolet: "9400d3",
  deeppink: "ff1493",
  deepskyblue: "00bfff",
  dimgray: "696969",
  dimgrey: "696969",
  dodgerblue: "1e90ff",
  firebrick: "b22222",
  floralwhite: "fffaf0",
  forestgreen: "228b22",
  fuchsia: "ff00ff",
  gainsboro: "dcdcdc",
  ghostwhite: "f8f8ff",
  gold: "ffd700",
  goldenrod: "daa520",
  gray: "808080",
  green: "008000",
  greenyellow: "adff2f",
  grey: "808080",
  honeydew: "f0fff0",
  hotpink: "ff69b4",
  indianred: "cd5c5c",
  indigo: "4b0082",
  ivory: "fffff0",
  khaki: "f0e68c",
  lavender: "e6e6fa",
  lavenderblush: "fff0f5",
  lawngreen: "7cfc00",
  lemonchiffon: "fffacd",
  lightblue: "add8e6",
  lightcoral: "f08080",
  lightcyan: "e0ffff",
  lightgoldenrodyellow: "fafad2",
  lightgray: "d3d3d3",
  lightgreen: "90ee90",
  lightgrey: "d3d3d3",
  lightpink: "ffb6c1",
  lightsalmon: "ffa07a",
  lightseagreen: "20b2aa",
  lightskyblue: "87cefa",
  lightslategray: "778899",
  lightslategrey: "778899",
  lightsteelblue: "b0c4de",
  lightyellow: "ffffe0",
  lime: "00ff00",
  limegreen: "32cd32",
  linen: "faf0e6",
  magenta: "ff00ff",
  maroon: "800000",
  mediumaquamarine: "66cdaa",
  mediumblue: "0000cd",
  mediumorchid: "ba55d3",
  mediumpurple: "9370db",
  mediumseagreen: "3cb371",
  mediumslateblue: "7b68ee",
  mediumspringgreen: "00fa9a",
  mediumturquoise: "48d1cc",
  mediumvioletred: "c71585",
  midnightblue: "191970",
  mintcream: "f5fffa",
  mistyrose: "ffe4e1",
  moccasin: "ffe4b5",
  navajowhite: "ffdead",
  navy: "000080",
  oldlace: "fdf5e6",
  olive: "808000",
  olivedrab: "6b8e23",
  orange: "ffa500",
  orangered: "ff4500",
  orchid: "da70d6",
  palegoldenrod: "eee8aa",
  palegreen: "98fb98",
  paleturquoise: "afeeee",
  palevioletred: "db7093",
  papayawhip: "ffefd5",
  peachpuff: "ffdab9",
  peru: "cd853f",
  pink: "ffc0cb",
  plum: "dda0dd",
  powderblue: "b0e0e6",
  purple: "800080",
  rebeccapurple: "663399",
  red: "ff0000",
  rosybrown: "bc8f8f",
  royalblue: "4169e1",
  saddlebrown: "8b4513",
  salmon: "fa8072",
  sandybrown: "f4a460",
  seagreen: "2e8b57",
  seashell: "fff5ee",
  sienna: "a0522d",
  silver: "c0c0c0",
  skyblue: "87ceeb",
  slateblue: "6a5acd",
  slategray: "708090",
  slategrey: "708090",
  snow: "fffafa",
  springgreen: "00ff7f",
  steelblue: "4682b4",
  tan: "d2b48c",
  teal: "008080",
  thistle: "d8bfd8",
  tomato: "ff6347",
  turquoise: "40e0d0",
  violet: "ee82ee",
  wheat: "f5deb3",
  white: "ffffff",
  whitesmoke: "f5f5f5",
  yellow: "ffff00",
  yellowgreen: "9acd32",
};

// Properties whose value is a colour, in CSS spelling and in the camelCase of a style object.
const COLOUR_PROPERTY =
  /(?<![\w-])(color|background|background-color|backgroundColor|border|border-(?:top|right|bottom|left|block|inline)(?:-(?:start|end))?(?:-color)?|border-color|borderColor|outline|outline-color|outlineColor|fill|stroke|caret-color|caretColor|accent-color|accentColor|text-decoration-color|textDecorationColor|box-shadow|boxShadow|text-shadow|textShadow|column-rule|stop-color|stopColor|flood-color|floodColor)\s*[:=]\s*([^;{}\n<>]*)/g;

const HEX =
  /(?<![\w&/-])#([0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{4}|[0-9a-fA-F]{3})(?![\w-])/g;
// "#abc" after one of these is a link or a reference to an id, not a colour.
const NOT_A_COLOUR_BEFORE =
  /(?:(?:href|to|for|id|aria-[a-z]+|data-[a-z-]+)\s*=\s*\{?["'`]|url\(\s*["']?|\]\()$/;

const COLOUR_FUNCTION =
  /(?<![\w$.-])(rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\(\s*([^()]*)\)/gi;
const COLOUR_SPACE =
  /^(?:srgb|srgb-linear|display-p3|a98-rgb|prophoto-rgb|rec2020|xyz|xyz-d50|xyz-d65)\b/i;

const FONT_FAMILY = /(?<![\w-])(font-family|fontFamily)\s*:\s*([^;{}\n<>]+)/g;

function toSixDigits(hex) {
  let h = hex.toLowerCase();
  if (h.length === 3 || h.length === 4) {
    h = [...h].map((c) => c + c).join("");
  }
  return h.slice(0, 6);
}

/** Reads what the design system allows from its own token files. */
export function loadAllowed() {
  const palette = readFileSync(
    new URL("./tokens/palette.css", import.meta.url),
    "utf8",
  );
  const type = readFileSync(
    new URL("./tokens/type.css", import.meta.url),
    "utf8",
  );
  const colours = new Set(
    [...palette.matchAll(HEX)].map((match) => toSixDigits(match[1])),
  );
  const families = new Set();
  for (const match of type.matchAll(/--mass-font-[\w-]+\s*:\s*([^;]+);/g)) {
    for (const family of match[1].split(",")) {
      families.add(family.replace(/["']/g, "").trim().toLowerCase());
    }
  }
  return { colours, families };
}

function rgbToHex(args) {
  const parts = args
    .replace(/\/.*$/, "")
    .split(/[\s,]+/)
    .filter(Boolean)
    .slice(0, 3);
  if (parts.length !== 3) return null;
  const channels = parts.map((part) =>
    part.endsWith("%")
      ? Math.round((parseFloat(part) / 100) * 255)
      : Math.round(parseFloat(part)),
  );
  if (channels.some((n) => Number.isNaN(n) || n < 0 || n > 255)) return null;
  return channels.map((n) => n.toString(16).padStart(2, "0")).join("");
}

/**
 * Checks one file's text. Returns a list of findings:
 * { line, column, rule, message }.
 */
export function lintText(text, allowed = loadAllowed()) {
  const findings = [];
  const lines = text.split(/\r?\n/);

  lines.forEach((line, index) => {
    if (line.includes("mass-lint-ignore")) return;
    const add = (column, rule, message) =>
      findings.push({ line: index + 1, column: column + 1, rule, message });

    for (const match of line.matchAll(HEX)) {
      if (NOT_A_COLOUR_BEFORE.test(line.slice(0, match.index))) continue;
      if (!allowed.colours.has(toSixDigits(match[1]))) {
        add(match.index, "colour", `${match[0]} is not in the palette`);
      }
    }

    for (const match of line.matchAll(COLOUR_FUNCTION)) {
      const name = match[1].toLowerCase();
      const args = match[2].trim();
      if (name === "color" && !COLOUR_SPACE.test(args)) continue;
      if (!/^(?:from\b|none\b|[-+.\d])/i.test(args) && name !== "color")
        continue;
      if (name === "rgb" || name === "rgba") {
        const hex = rgbToHex(args);
        if (hex && allowed.colours.has(hex)) continue;
      }
      add(match.index, "colour", `${match[0]} is not in the palette`);
    }

    for (const match of line.matchAll(COLOUR_PROPERTY)) {
      const value = match[2]
        .replace(/var\([^)]*\)/g, " ")
        .replace(/--[\w-]+/g, " ")
        .replace(/url\([^)]*\)/g, " ");
      for (const word of value.matchAll(/(?<![\w#.-])[a-zA-Z]+(?![\w(-])/g)) {
        const hex = NAMED_COLOURS[word[0].toLowerCase()];
        if (hex && !allowed.colours.has(hex)) {
          add(
            match.index,
            "colour",
            `the colour name "${word[0]}" is not in the palette`,
          );
        }
      }
    }

    for (const match of line.matchAll(FONT_FAMILY)) {
      let value = match[2].trim();
      // In a style object the value must be a string to be checked: a variable is not a font name.
      if (match[1] === "fontFamily" && !/^["'`]/.test(value)) continue;
      // In an HTML attribute, stop where the attribute ends.
      value = value.replace(/["'`]\s+[\w:@.-]+\s*=.*$/, "");
      for (const item of value.split(",")) {
        const family = item
          .replace(/["'`]/g, "")
          .replace(/!important/i, "")
          .trim();
        if (!family || family.includes("(")) continue;
        const key = family.toLowerCase();
        if (CSS_WIDE_KEYWORDS.has(key) || allowed.families.has(key)) continue;
        add(
          match.index,
          "font-family",
          `"${family}" is not a design system font`,
        );
      }
    }

    for (const match of line.matchAll(FONT_SOURCES)) {
      add(
        match.index,
        "font-link",
        `${match[0]} loads a font from outside the design system`,
      );
    }
  });

  return findings;
}

function* walk(path, isRoot) {
  const stats = statSync(path);
  if (stats.isDirectory()) {
    for (const entry of readdirSync(path, { withFileTypes: true })) {
      if (entry.isDirectory() && SKIPPED_DIRECTORIES.has(entry.name)) continue;
      yield* walk(join(path, entry.name), false);
    }
  } else if (
    stats.isFile() &&
    (isRoot ||
      (EXTENSIONS.has(extname(path).toLowerCase()) &&
        !SKIPPED_FILES.has(path.split(/[\\/]/).pop())))
  ) {
    yield path;
  }
}

/** Checks files and directories. Returns { files, findings } with a file on each finding. */
export function lintPaths(paths, allowed = loadAllowed()) {
  const findings = [];
  let files = 0;
  for (const root of paths) {
    for (const file of walk(root, true)) {
      files += 1;
      for (const finding of lintText(readFileSync(file, "utf8"), allowed)) {
        findings.push({ file, ...finding });
      }
    }
  }
  return { files, findings };
}

const USAGE = `Usage: mass-design-lint <file or directory>...

Finds colours, font families and font links that are not from the Mass design system.
To accept one line, put "mass-lint-ignore" in a comment on that line.`;

function main(args) {
  if (args.includes("--help") || args.includes("-h")) {
    console.log(USAGE);
    return 0;
  }
  if (args.length === 0) {
    console.error(USAGE);
    return 2;
  }
  let result;
  try {
    result = lintPaths(args);
  } catch (error) {
    console.error(`mass-design-lint: ${error.message}`);
    return 2;
  }
  for (const f of result.findings) {
    const file = relative(process.cwd(), f.file) || f.file;
    console.log(`${file}:${f.line}:${f.column}  ${f.rule}  ${f.message}`);
  }
  const count = result.findings.length;
  if (count > 0) {
    console.log(
      `\n${count} ${count === 1 ? "problem" : "problems"} in ${result.files} files. Use a token from @mass-ex/design-system instead. See design-system.md.`,
    );
    return 1;
  }
  console.log(`${result.files} files checked. No problems.`);
  return 0;
}

// Run only when this file is the command, not when a test imports it.
if (
  process.argv[1] &&
  realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  process.exitCode = main(process.argv.slice(2));
}
