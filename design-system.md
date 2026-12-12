# The MASS design system

The rules for anything MASS Excavation & Demolition builds: the public website, the crew time-tracking app, the internal docs, and whatever comes next. A person or an agent follows this document. The values live in `tokens/`. The markup for each component is in `components.md`. Open `examples/index.html` to see everything drawn.

## The look in five lines

- Charcoal and white bands that run the full width of the screen.
- Blue from the logo for headings, links and buttons.
- One typeface, Poppins, with bold headings.
- Square corners. Buttons and badges are pills.
- Flat. No shadows on the page, no decoration except the logo gradient.

## Colour

### Palette

These are the only colours. They are defined in `tokens/palette.css`.

| Token              | Hex       | Where it comes from                         |
| ------------------ | --------- | ------------------------------------------- |
| `--mass-white`     | `#FFFFFF` | Current website                             |
| `--mass-grey-50`   | `#FAFAFA` | Current website                             |
| `--mass-grey-300`  | `#CACACA` | Current website theme                       |
| `--mass-grey-500`  | `#969696` | Current website theme                       |
| `--mass-grey-700`  | `#5A5B5B` | Current website                             |
| `--mass-grey-800`  | `#333434` | The background of the logo lockup           |
| `--mass-charcoal`  | `#2C2C2C` | Current website. The brand charcoal.        |
| `--mass-blue-100`  | `#D4E4F4` | Current website theme                       |
| `--mass-blue-200`  | `#AAD4F2` | Logo gradient, left end                     |
| `--mass-blue-400`  | `#7DAFDD` | Current website. The brand blue.            |
| `--mass-blue-500`  | `#488AC9` | Logo gradient, right end                    |
| `--mass-blue-700`  | `#28669E` | Current website theme. The accessible blue. |
| `--mass-blue-900`  | `#183B5B` | Current website theme                       |
| `--mass-red-100`   | `#FBE9E7` | New. Background of an error message.        |
| `--mass-red-300`   | `#F4A9A0` | New. Errors on charcoal.                    |
| `--mass-red-700`   | `#A32B1F` | New. Errors on white.                       |
| `--mass-green-100` | `#E3F3E8` | New. Background of a success message.       |
| `--mass-green-300` | `#8FD3A8` | New. Success on charcoal.                   |
| `--mass-green-700` | `#1D6B3F` | New. Success on white.                      |
| `--mass-amber-100` | `#FCEFD2` | New. Background of a warning.               |
| `--mass-amber-300` | `#F2C469` | New. Warnings on charcoal.                  |
| `--mass-amber-700` | `#7A4B00` | New. Warnings on white.                     |

`--mass-gradient-brand` is the logo gradient, from blue 200 on the left to blue 500 on the right. It is decoration: a thin rule, the top edge of a card. Never put text on it.

### Semantic colours

Components and pages use these names, not the palette names. Each has a light value and a dark value. They are defined in `tokens/color.css`.

| Token                          | Light     | Dark      | Use                                              |
| ------------------------------ | --------- | --------- | ------------------------------------------------ |
| `--mass-color-bg`              | white     | charcoal  | The page, a band                                 |
| `--mass-color-surface`         | grey 50   | grey 800  | A quiet band, a table header, a disabled control |
| `--mass-color-surface-tint`    | blue 100  | blue 900  | An information message, a highlighted band       |
| `--mass-color-text`            | charcoal  | white     | Body text                                        |
| `--mass-color-text-muted`      | grey 700  | grey 300  | Hints, captions, legal lines                     |
| `--mass-color-heading`         | blue 700  | blue 400  | Headings                                         |
| `--mass-color-action`          | blue 700  | blue 400  | Links, the main button                           |
| `--mass-color-action-hover`    | blue 900  | blue 200  | Links and the main button under the pointer      |
| `--mass-color-on-action`       | white     | charcoal  | The label on a filled button                     |
| `--mass-color-focus`           | blue 700  | blue 400  | The focus ring                                   |
| `--mass-color-border`          | grey 300  | grey 700  | Dividers, card edges. Decoration only.           |
| `--mass-color-border-strong`   | grey 700  | grey 500  | The edge of a form field                         |
| `--mass-color-danger`          | red 700   | red 300   | Errors, destructive buttons                      |
| `--mass-color-danger-surface`  | red 100   | grey 800  | Background of an error message                   |
| `--mass-color-success`         | green 700 | green 300 | Success                                          |
| `--mass-color-success-surface` | green 100 | grey 800  | Background of a success message                  |
| `--mass-color-warning`         | amber 700 | amber 300 | Warnings                                         |
| `--mass-color-warning-surface` | amber 100 | grey 800  | Background of a warning                          |

### Rules

- The brand blue `#7DAFDD` is never text on white or on any light background. Its contrast there is 2.32:1. On light backgrounds, blue text and blue controls use `--mass-color-action` or `--mass-color-heading`, which are `#28669E`.
- The brand blue is the heading and link colour on charcoal, where its contrast is 6.02:1.
- Use a foreground on a background only if the pair is in the table below.
- Text needs 4.5:1 at every size. This system does not use the lower 3:1 limit for large text. The edge of a form field and the focus ring need 3:1.
- Never show a state with colour alone. An error has words. A status badge has a label.
- A new colour, or a new pair, is a decision. Record it in `docs/decisions/` and add it to `tokens/palette.css` and `tokens/pairs.json` in the same pull request.

### Allowed pairs

The list is `tokens/pairs.json`. The tests compute every ratio from the token files, in both themes, and fail if one is below the minimum or if this table is out of date.

| Foreground                   | Background                     | Use  | Light   | Dark    |
| ---------------------------- | ------------------------------ | ---- | ------- | ------- |
| `--mass-color-text`          | `--mass-color-bg`              | text | 13.97:1 | 13.97:1 |
| `--mass-color-text`          | `--mass-color-surface`         | text | 13.38:1 | 12.49:1 |
| `--mass-color-text`          | `--mass-color-surface-tint`    | text | 10.78:1 | 11.57:1 |
| `--mass-color-text`          | `--mass-color-danger-surface`  | text | 11.91:1 | 12.49:1 |
| `--mass-color-text`          | `--mass-color-success-surface` | text | 12.14:1 | 12.49:1 |
| `--mass-color-text`          | `--mass-color-warning-surface` | text | 12.25:1 | 12.49:1 |
| `--mass-color-bg`            | `--mass-color-text`            | text | 13.97:1 | 13.97:1 |
| `--mass-color-text-muted`    | `--mass-color-bg`              | text | 6.81:1  | 8.52:1  |
| `--mass-color-text-muted`    | `--mass-color-surface`         | text | 6.53:1  | 7.62:1  |
| `--mass-color-text-muted`    | `--mass-color-surface-tint`    | text | 5.26:1  | 7.06:1  |
| `--mass-color-heading`       | `--mass-color-bg`              | text | 6.03:1  | 6.02:1  |
| `--mass-color-heading`       | `--mass-color-surface`         | text | 5.77:1  | 5.38:1  |
| `--mass-color-heading`       | `--mass-color-surface-tint`    | text | 4.65:1  | 4.98:1  |
| `--mass-color-action`        | `--mass-color-bg`              | text | 6.03:1  | 6.02:1  |
| `--mass-color-action`        | `--mass-color-surface`         | text | 5.77:1  | 5.38:1  |
| `--mass-color-action`        | `--mass-color-surface-tint`    | text | 4.65:1  | 4.98:1  |
| `--mass-color-action-hover`  | `--mass-color-bg`              | text | 11.57:1 | 8.92:1  |
| `--mass-color-action-hover`  | `--mass-color-surface`         | text | 11.08:1 | 7.97:1  |
| `--mass-color-action-hover`  | `--mass-color-surface-tint`    | text | 8.92:1  | 7.39:1  |
| `--mass-color-on-action`     | `--mass-color-action`          | text | 6.03:1  | 6.02:1  |
| `--mass-color-on-action`     | `--mass-color-action-hover`    | text | 11.57:1 | 8.92:1  |
| `--mass-color-on-action`     | `--mass-color-danger`          | text | 7.19:1  | 7.33:1  |
| `--mass-color-danger`        | `--mass-color-bg`              | text | 7.19:1  | 7.33:1  |
| `--mass-color-danger`        | `--mass-color-surface`         | text | 6.88:1  | 6.56:1  |
| `--mass-color-danger`        | `--mass-color-danger-surface`  | text | 6.13:1  | 6.56:1  |
| `--mass-color-success`       | `--mass-color-bg`              | text | 6.51:1  | 8.01:1  |
| `--mass-color-success`       | `--mass-color-surface`         | text | 6.23:1  | 7.17:1  |
| `--mass-color-success`       | `--mass-color-success-surface` | text | 5.66:1  | 7.17:1  |
| `--mass-color-warning`       | `--mass-color-bg`              | text | 7.41:1  | 8.56:1  |
| `--mass-color-warning`       | `--mass-color-surface`         | text | 7.10:1  | 7.66:1  |
| `--mass-color-warning`       | `--mass-color-warning-surface` | text | 6.50:1  | 7.66:1  |
| `--mass-color-border-strong` | `--mass-color-bg`              | ui   | 6.81:1  | 4.72:1  |
| `--mass-color-border-strong` | `--mass-color-surface`         | ui   | 6.53:1  | 4.22:1  |
| `--mass-color-focus`         | `--mass-color-bg`              | ui   | 6.03:1  | 6.02:1  |
| `--mass-color-focus`         | `--mass-color-surface`         | ui   | 5.77:1  | 5.38:1  |
| `--mass-color-focus`         | `--mass-color-surface-tint`    | ui   | 4.65:1  | 4.98:1  |

Status colours sit on the page, on a surface, or on their own surface. They do not sit on the tint. Muted text does not sit on a status surface.

## Themes

The light theme is the default and the one to design for. The time-tracking app is used outdoors on phones, and dark text on white is the easiest to read in sunlight.

Dark values exist because the brand uses charcoal bands. Put the class `mass-dark` on a section, the header or the footer, and every component inside it switches to its dark value. Put `mass-light` on an element inside a dark region to switch back.

A whole page can be dark: set `data-theme="dark"` on the `<html>` element. The same pairs are tested for it. Do not switch a page to dark from the device setting. A person chooses it.

## Type

Poppins is the only typeface. It is shipped in `fonts/` in four weights. Never link to a font host. `--mass-font-mono` is the device's own monospace font, for code only.

| Weight        | Token                    | Use                                        |
| ------------- | ------------------------ | ------------------------------------------ |
| 400, regular  | `--mass-weight-regular`  | Body text                                  |
| 500, medium   | `--mass-weight-medium`   | Navigation, row headings                   |
| 600, semibold | `--mass-weight-semibold` | Buttons, labels, lead paragraphs, emphasis |
| 700, bold     | `--mass-weight-bold`     | Headings                                   |

| Token              | Size       | Use                                 |
| ------------------ | ---------- | ----------------------------------- |
| `--mass-text-sm`   | 14px       | Hints, captions. The smallest size. |
| `--mass-text-base` | 16px       | Body text, buttons, fields          |
| `--mass-text-lg`   | 18px       | Lead paragraphs, long reading       |
| `--mass-text-xl`   | 22px       | Small headings, `h4`                |
| `--mass-text-2xl`  | 24 to 28px | Sub-headings, `h3`                  |
| `--mass-text-3xl`  | 28 to 40px | Section headings, `h2`              |
| `--mass-text-4xl`  | 32 to 50px | Page heading, `h1`                  |
| `--mass-text-5xl`  | 40 to 88px | Display, the hero                   |

Sizes with a range grow with the width of the screen, from a 390px phone to a 1280px desktop. Sizes are in `rem`, so they follow the reader's own text size setting.

Line heights: `--mass-leading-tight` (1.15) for large headings, `--mass-leading-snug` (1.35) for small headings and controls, `--mass-leading-normal` (1.6) for body text, `--mass-leading-relaxed` (1.75) for lead paragraphs and long reading.

- One `h1` on a page, and it names the page. Headings go in order: `h2` under `h1`, `h3` under `h2`.
- Body text is regular weight. Semibold body text is for one lead paragraph, not a whole page.
- No text below 14px. No light or thin weights.
- There is no italic file. Do not set text in italics.
- Keep lines of reading text under `--mass-width-text`.
- Left-align text. A short heading with one short paragraph under it may be centred.

## Spacing and layout

Spacing tokens are multiples of 4px: `--mass-space-1` (4px), `-2` (8), `-3` (12), `-4` (16), `-6` (24), `-8` (32), `-12` (48), `-16` (64), `-24` (96). Two more grow with the screen: `--mass-space-gutter` (16 to 32px) is the padding at the sides of the page, and `--mass-space-section` (48 to 96px) is the padding above and below a band.

| Token                    | Value  | Use                                  |
| ------------------------ | ------ | ------------------------------------ |
| `--mass-width-narrow`    | 460px  | Forms                                |
| `--mass-width-text`      | 780px  | Reading                              |
| `--mass-width-content`   | 980px  | Page content                         |
| `--mass-width-wide`      | 1280px | Header, footer, app screens          |
| `--mass-size-control`    | 48px   | Smallest height of a button or field |
| `--mass-size-control-lg` | 56px   | The main action on a phone screen    |
| `--mass-breakpoint-sm`   | 640px  | Large phone, small tablet            |
| `--mass-breakpoint-md`   | 768px  | Tablet                               |
| `--mass-breakpoint-lg`   | 1024px | Laptop                               |
| `--mass-breakpoint-xl`   | 1280px | Desktop                              |

- Design for a 390px phone first. Add to it at a breakpoint with `min-width`. Never write a fixed page width.
- A page works from 320px wide with no sideways scrolling. A wide table scrolls inside its own box.
- CSS cannot read a custom property in a media query. Write the value, for example `@media (min-width: 48rem)`. A test checks that media queries here use the breakpoint values.
- Anything a person taps is at least 48px high.

## Shape and motion

- Corners are square: `--mass-radius-none`. Buttons and badges are pills: `--mass-radius-pill`. A round portrait uses `--mass-radius-circle`.
- Borders are 1px (`--mass-border-thin`). Buttons and the line under a table header are 2px (`--mass-border-thick`). The coloured edge of an alert is 4px (`--mass-border-accent`).
- The page is flat. `--mass-shadow-raised` and `--mass-shadow-overlay` are only for things that float above the page: a menu, a dialog.
- Motion is short: `--mass-duration-fast` (120ms) for hover and press, `--mass-duration-base` (200ms) for things that open and close, both with `--mass-ease-standard`. `css/base.css` turns motion off for people who ask their device for less of it.

## Accessibility

The target is WCAG 2.2 level AA.

- Every form field has a visible `<label>`. A placeholder is not a label.
- Every control shows a focus ring when reached by keyboard. Do not remove it.
- An error message says what is wrong and what to do, sits next to its field, and is tied to it with `aria-describedby`.
- Every image has `alt` text that says what it shows, or `alt=""` if it is decoration. A file name is not alt text.
- A page has one `<main>`, a `<header>`, a `<footer>`, and a "Skip to content" link.
- A phone number is a `tel:` link. An email address is a `mailto:` link.

## Voice of the UI

- Plain words and short sentences. Say what the thing does.
- Sentence case for headings, buttons and labels: "Get a quote", not "GET A QUOTE" or "Get A Quote".
- A button is a verb and says what happens: "Send request", "Clock in". Not "Submit", not "OK".
- A label is a noun: "Email", "Phone".
- An error says what happened and what to do next: "Enter an email address, like name@example.com." Do not blame the person. Do not say "invalid".
- Canadian spelling: colour, labourer, centre.
- The company is "MASS Excavation & Demolition", with MASS in capitals and an ampersand. The short form is "MASS".
- No exclamation marks. No jokes in errors.

## Logo

The logo files are in `logos/` and are provisional. `logos/README.md` says what each file is and why.

- Use `logos/mass-mark.svg` for the mark. It works on white, on grey 50 and on charcoal.
- In a header, set the company name next to the mark as text, in Poppins bold. This is the `mass-brand` component.
- Use `logos/mass-lockup-on-charcoal.png` only as a square image with its own background. Its background is `#333434`, which is `--mass-grey-800`, so it shows an edge on charcoal. Do not place it on any other colour and do not crop it.
- Keep clear space around the mark equal to the width of one of its bars.
- Do not show the mark smaller than 24px high.
- Do not recolour the mark, stretch it, rotate it, add a shadow, or redraw the gradient.
- Do not rebuild the lockup with another typeface.

## Do and don't

| Do                                                            | Don't                                        |
| ------------------------------------------------------------- | -------------------------------------------- |
| Use `var(--mass-color-action)` for a link                     | Write `#28669E` or `#7DAFDD` in a stylesheet |
| Put blue headings on white with `--mass-color-heading`        | Put the brand blue `#7DAFDD` on white        |
| Give every field a visible label                              | Use the placeholder as the label             |
| Alternate white and charcoal bands                            | Add a new background colour for one section  |
| Use one main button on a screen                               | Put three filled buttons side by side        |
| Use `mass-dark` for a charcoal band                           | Set white text on charcoal by hand           |
| Import the fonts from this package                            | Link to Google Fonts or any other font host  |
| Run `npx mass-design-lint src` before you open a pull request | Silence the lint to get a colour through     |
