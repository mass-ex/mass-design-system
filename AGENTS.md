# AGENTS.md

Instructions for any AI agent, and any person, working in this repository. `CLAUDE.md` imports this file and adds nothing.

Instructions shared by every MASS repository live in `mass-ex/mass-internal`. Read them as well. This file covers what is particular to this repository.

## What this repository is

`mass-design-system` is the design system for MASS Excavation & Demolition: tokens, fonts, logos, CSS, and a lint. `critical-mass`, `mass-public` and `mass-internal` install it straight from `main` as `@mass-ex/design-system`. A change merged here reaches all three at their next rebuild. There are no versions.

This repository is public. Its owner is not a developer and maintains it with agents. Keep everything simple, documented and free of machinery.

## Layout

```
README.md            # what this is, how to use it, how to change a token
design-system.md     # the rules
components.md        # each component and its markup
tokens/              # the values: palette, semantic colours, type, layout, motion, allowed pairs
css/                 # base.css and components.css
mass.css             # entry for plain CSS: fonts, tokens, base, components
tailwind.css         # entry for Tailwind v4: fonts, tokens, @theme
starlight.css        # entry for Starlight: fonts, tokens, --sl-* properties
fonts/               # Poppins woff2 files, poppins.css, OFL.txt
logos/               # logo files and their README
lint.mjs             # the lint, also the command mass-design-lint
tests/               # node --test
examples/            # the specimen page. Not shipped in the package.
docs/decisions/      # one file per decision, ADR-nnnn-<slug>.md
.github/             # CI, Dependabot, the pull request template
```

## Rules

- Every change lands by pull request. Never push to `main`. Never force-push.
- Fill in the pull request template: what and why, and the agent disclosure.
- `npm test` and `npm run format:check` must pass before a merge. CI runs both in one job named `ci`. Never skip, delete or weaken a test to get it to pass.
- No build step. The package is used as it sits in git. Do not add a `prepare`, `install` or `build` script, a bundler, a preprocessor or a generated file.
- No runtime dependencies. Prettier is the only development dependency.
- Pin every version exactly: no `^` or `~` in `package.json`, and a full commit SHA for every GitHub Action.
- Dependabot proposes minor and patch updates once a week, in one pull request. It does not propose a new major version of an npm package: take one on purpose, in a pull request of its own. A security fix arrives whatever its size. `.github/dependabot.yml` is the same in every MASS repository.
- Never add a colour or a font outside the tokens without a decision record. Colour values live only in `tokens/palette.css`. A new colour, font or allowed pair needs an ADR in `docs/decisions/` in the same pull request.
- Every allowed pair in `tokens/pairs.json` meets WCAG 2.2 AA. If a test says a pair fails, change the colour or remove the pair. Do not lower the minimum.
- Components use the semantic tokens (`--mass-color-*`), never a palette token or a hex value.
- Every class starts with `mass-`. Every custom property starts with `--mass-`.
- Renaming or removing a token, a class, a file or an export breaks the consumers. Say so in the pull request and change the consumers in the same sitting.
- When you change a token or a component, update `design-system.md`, `components.md` and `examples/index.html` in the same pull request, and look at the example page in a browser at 390px and 1280px wide.
- Format with Prettier's defaults: `npm run format`. Do not add a Prettier configuration.
- Write documents in plain, short sentences. State the current rule. History goes in `docs/decisions/` and in git.

## Nothing private

This repository is public. Never commit:

- secrets, tokens or passwords
- names of employees or clients, or anything about them
- photographs. The right to reuse the website's photographs is not confirmed.
- anything that is not already public on the MASS website

## Fonts and logos

- Poppins only, from the files in `fonts/`. Never link to a font host. Adding a weight means adding its file from the npm package `@fontsource/poppins`, an `@font-face` rule in `fonts/poppins.css`, and a decision record.
- The logo files are provisional. Do not redraw, recolour or rebuild a logo. When MASS supplies original files, replace the files in `logos/`, update `logos/README.md`, and record it in `docs/decisions/`.

## Keep the internal site current

`mass-ex/mass-internal` describes how everything is set up: the Workers, sign-in, secrets, deploys and who has access. Its pages are under `src/content/docs/`.

- Before you say a task is done, check whether it changed anything those pages describe. A change made in the Cloudflare or GitHub dashboard, or through a connector, counts as much as a change to code.
- If it did, open a pull request in `mass-internal` that corrects the page, in the same sitting, and name that page in this repository's pull request.
- Read those pages with `git` or `gh` from the repository. The published site asks for sign-in.
- If you cannot reach `mass-internal`, tell the owner which page is now wrong. Do not finish without saying so.
- The pages that change most: `start/what-exists.md`, `start/map.md`, `accounts/secrets.md`, `accounts/arklan-access.md`, `people/sign-in.md`, `reference/open-items.md`.
