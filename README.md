# mass-design-system

The design system for MASS Excavation & Demolition: the colours, type, spacing, fonts, logos and components that every MASS site and app uses, and a lint that checks they are used.

It is plain files. There is no build step. Three repositories are its consumers:

| Repository      | What it is                        | What it imports |
| --------------- | --------------------------------- | --------------- |
| `critical-mass` | The crew time-tracking app        | `mass.css`      |
| `mass-public`   | The public website, with Tailwind | `tailwind.css`  |
| `mass-internal` | The internal docs, with Starlight | `starlight.css` |

## What is here

| Path               | What it is                                                                 |
| ------------------ | -------------------------------------------------------------------------- |
| `design-system.md` | The rules: colour and allowed pairs, type, spacing, words, logo            |
| `components.md`    | Each component with its markup                                             |
| `examples/`        | A page that shows every token and component. Open `examples/index.html`.   |
| `tokens/`          | The values, as CSS custom properties, and the list of allowed colour pairs |
| `css/`             | The base styles and the component classes                                  |
| `mass.css`         | Fonts, tokens, base and components in one import                           |
| `tailwind.css`     | Fonts, tokens and a Tailwind v4 theme                                      |
| `starlight.css`    | Fonts, tokens and a Starlight theme                                        |
| `fonts/`           | Poppins in four weights, and its licence                                   |
| `logos/`           | The logo files. Provisional: see `logos/README.md`.                        |
| `lint.mjs`         | The lint, installed as the command `mass-design-lint`                      |
| `tests/`           | The tests                                                                  |
| `docs/decisions/`  | Why things are the way they are                                            |

## Use it

### Install

Add this line to `dependencies` in the consumer's `package.json`, then run `npm install`:

```json
"@mass-ex/design-system": "github:mass-ex/mass-design-system#main"
```

The package comes straight from this repository's `main` branch. There is no registry and no token: the repository is public.

`npm install` writes the exact commit it fetched into `package-lock.json`, and `npm ci` installs that commit again. To move a consumer to the newest commit on `main`, run:

```sh
npm install @mass-ex/design-system@github:mass-ex/mass-design-system#main
```

### A site or app without Tailwind (`critical-mass`)

Import the one stylesheet once, at the top of the app's entry file:

```js
import "@mass-ex/design-system/mass.css";
```

It brings the fonts, the tokens, the base styles and the component classes. Use the classes in `components.md` and the tokens in your own CSS:

```css
.timesheet-total {
  color: var(--mass-color-text);
  font-weight: var(--mass-weight-semibold);
}
```

### A site with Tailwind v4 (`mass-public`)

In the site's main stylesheet:

```css
@import "tailwindcss";
@import "@mass-ex/design-system/tailwind.css";
@import "@mass-ex/design-system/css/base.css" layer(base);
@import "@mass-ex/design-system/css/components.css" layer(components);
```

The second line brings the fonts, the tokens and the theme. It replaces Tailwind's own colours, fonts, type sizes, radii and shadows with the MASS ones, so `bg-action` and `text-text-muted` exist and `bg-red-500` does not. The last two lines are optional: they add the base styles and the `mass-` component classes in Tailwind's layers, so a utility class still wins over them.

### A Starlight site (`mass-internal`)

In `astro.config.mjs`:

```js
starlight({
  customCss: ["@mass-ex/design-system/starlight.css"],
  logo: { src: "@mass-ex/design-system/logos/mass-mark.svg", alt: "" },
});
```

It brings the fonts and the tokens, and sets Starlight's own colours and fonts from them, for Starlight's light and dark themes.

### Fonts

All three entry files load Poppins. Nothing else is needed. To load only the fonts:

```css
@import "@mass-ex/design-system/fonts/poppins.css";
```

A font file can be imported by path, for example to preload it: `@mass-ex/design-system/fonts/poppins-latin-600-normal.woff2`. The weights are 400, 500, 600 and 700.

### Logos

Import a logo by path and let the bundler give you its URL:

```js
import markUrl from "@mass-ex/design-system/logos/mass-mark.svg";
```

The files are `mass-mark.svg`, `favicon.svg`, `mass-mark.png` and `mass-lockup-on-charcoal.png`. They are provisional. Read `logos/README.md` before using the lockup.

### Lint

Run the lint over the consumer's own source. It is installed with the package:

```sh
npx mass-design-lint src
```

It reports colours that are not in the palette, font families that are not the design system's, and links to font hosts. It exits with 1 when it finds something, so it can be a step in CI. To accept one line, put `mass-lint-ignore` in a comment on that line. It reads CSS, HTML, JavaScript, TypeScript, Astro, Vue, Svelte, SVG and JSON files. It does not read Markdown.

## Change a token

1. Create a branch. Never work on `main`.
2. Edit the value in `tokens/`. Colours are in `tokens/palette.css`. What each colour is used for is in `tokens/color.css`.
3. If you changed a colour, check `tokens/pairs.json`. A new pair of foreground and background must be listed there.
4. Run `npm test`. It fails if an allowed pair no longer meets the contrast minimum, and prints the ratio.
5. Update the tables in `design-system.md`. The test tells you which ratio is out of date.
6. Open `examples/index.html` in a browser and look at the result at phone width and at desktop width.
7. Run `npm run format`, commit, and open a pull request.

Adding a colour or a font, or allowing a new pair, is a decision. Add a record to `docs/decisions/` in the same pull request.

## How a change reaches the three consumers

There are no versions and no releases. `main` is the design system.

1. A pull request is merged into `main` here.
2. The push to `main` starts a rebuild of `critical-mass`, `mass-public` and `mass-internal`. That wiring is not in this repository. It is set up when the three consumers are handed over.
3. Each rebuild has to run the command under Install before it builds. `npm ci` alone installs the commit written in the consumer's `package-lock.json`, not the newest one.

So a change merged here goes live on all three at their next rebuild, and nothing holds it back. Check a change on `examples/index.html` before merging it. A change that renames or removes a token or a class breaks the consumers that use it: change them in the same sitting.

## Work on it

Node 22 or newer.

```sh
npm ci            # install Prettier, the only dependency
npm test          # run the tests
npm run format    # format every file with Prettier
```

`AGENTS.md` has the rules for changes. CI runs the format check and the tests on every pull request.
