// Shared by the tests: reads the token files and works out colours and contrast.
import { readFileSync, readdirSync } from "node:fs";

export const root = new URL("../", import.meta.url);

export function read(path) {
  return readFileSync(new URL(path, root), "utf8");
}

export function list(directory) {
  return readdirSync(new URL(directory, root)).sort();
}

function withoutComments(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, "");
}

/** Every rule in a flat stylesheet as { selector, declarations: Map }. */
export function rules(css) {
  const found = [];
  for (const match of withoutComments(css).matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const declarations = new Map();
    for (const d of match[2].matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
      declarations.set(d[1], d[2].replace(/\s+/g, " ").trim());
    }
    found.push({ selector: match[1].trim(), declarations });
  }
  return found;
}

/**
 * The tokens as two maps, one per theme. The dark map starts as a copy of the light one
 * and takes the values of the rule that names .mass-dark.
 */
export function tokens() {
  const light = new Map();
  const dark = new Map();
  const darkRules = [];
  for (const file of list("tokens/").filter((name) => name.endsWith(".css"))) {
    for (const rule of rules(read(`tokens/${file}`))) {
      if (rule.selector.includes(".mass-dark")) darkRules.push(rule);
      else
        for (const [name, value] of rule.declarations) light.set(name, value);
    }
  }
  for (const [name, value] of light) dark.set(name, value);
  for (const rule of darkRules) {
    for (const [name, value] of rule.declarations) dark.set(name, value);
  }
  return {
    light,
    dark,
    darkOnly: darkRules.flatMap((r) => [...r.declarations.keys()]),
  };
}

/** Follows var() references until it reaches a value that is not one. */
export function resolve(name, theme) {
  let value = theme.get(name);
  for (let depth = 0; depth < 10 && value; depth += 1) {
    const reference = /^var\((--[\w-]+)\)$/.exec(value);
    if (!reference) return value;
    value = theme.get(reference[1]);
  }
  return value;
}

function channel(value) {
  const c = value / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

/** Relative luminance of a six-digit hex colour, as WCAG 2.2 defines it. */
export function luminance(hex) {
  const match = /^#([0-9a-f]{6})$/i.exec(hex);
  if (!match) throw new Error(`Not a six-digit hex colour: ${hex}`);
  const n = parseInt(match[1], 16);
  return (
    0.2126 * channel(n >> 16) +
    0.7152 * channel((n >> 8) & 255) +
    0.0722 * channel(n & 255)
  );
}

/** Contrast ratio of two hex colours, as WCAG 2.2 defines it. */
export function contrast(a, b) {
  const [lighter, darker] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (lighter + 0.05) / (darker + 0.05);
}

/** Every --mass-* name a piece of CSS or HTML reads with var(). */
export function references(text) {
  return new Set(
    [...withoutComments(text).matchAll(/var\(\s*(--mass-[\w-]+)/g)].map(
      (match) => match[1],
    ),
  );
}
