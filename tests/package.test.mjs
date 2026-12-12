// The package can be used straight from git: plain files, no build step, exact pins.
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { list, read, root } from "./support.mjs";

const pkg = JSON.parse(read("package.json"));
const exists = (path) => existsSync(new URL(path, root));

test("the package is private, has the agreed name and needs no build", () => {
  assert.equal(pkg.name, "@mass-ex/design-system");
  assert.equal(pkg.private, true);
  assert.equal(pkg.dependencies, undefined, "no runtime dependencies");
  for (const script of [
    "prepare",
    "preinstall",
    "install",
    "postinstall",
    "build",
  ]) {
    assert.equal(pkg.scripts[script], undefined, `no ${script} script`);
  }
});

test("every export points at something that exists and is in files", () => {
  const shipped = (target) =>
    pkg.files.some((entry) =>
      entry.endsWith("/")
        ? target.startsWith(`./${entry}`)
        : target === `./${entry}`,
    ) || target === "./package.json";
  for (const [name, target] of Object.entries(pkg.exports)) {
    const path = target.replace(/\*$/, "");
    assert.ok(
      exists(path),
      `${name} points at ${target}, which does not exist`,
    );
    assert.ok(
      shipped(target),
      `${name} points at ${target}, which is not in files`,
    );
  }
});

test("everything in files exists", () => {
  for (const entry of pkg.files)
    assert.ok(exists(entry), `${entry} does not exist`);
});

test("the lint is a command", () => {
  assert.equal(pkg.bin["mass-design-lint"], "./lint.mjs");
  assert.ok(read("lint.mjs").startsWith("#!/usr/bin/env node\n"));
});

test("every dependency is pinned to an exact version", () => {
  for (const [name, version] of Object.entries(pkg.devDependencies ?? {})) {
    assert.match(version, /^\d+\.\d+\.\d+$/, `${name} is ${version}`);
  }
});

test("every GitHub Action is pinned to a full commit SHA", () => {
  for (const file of list(".github/workflows/")) {
    for (const match of read(`.github/workflows/${file}`).matchAll(
      /uses:\s*(\S+)/g,
    )) {
      assert.match(match[1], /@[0-9a-f]{40}$/, `${file}: ${match[1]}`);
    }
  }
});

test("CLAUDE.md only points at AGENTS.md", () => {
  assert.equal(read("CLAUDE.md"), "@AGENTS.md\n");
  assert.ok(exists("AGENTS.md"));
});

test("the logo files in the documents exist", () => {
  for (const file of [
    "mass-mark.svg",
    "favicon.svg",
    "mass-mark.png",
    "mass-lockup-on-charcoal.png",
  ]) {
    assert.ok(exists(`logos/${file}`), `logos/${file} does not exist`);
  }
});
