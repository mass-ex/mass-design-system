# ADR-0001: Tokens, the accessible blue and allowed colour pairs

- Date: 12 Dec 2026
- Applies to: `tokens/`, `css/`, `tailwind.css`, `starlight.css`, `design-system.md`, `tests/contrast.test.mjs`

## Decision

The design system is drawn from the current MASS website, which is built with Wix. It keeps the brand and fixes what the website gets wrong.

**Kept from the website.** Charcoal `#2C2C2C`, white, the brand blue `#7DAFDD`, the greys `#5A5B5B` and `#FAFAFA`, the logo gradient from `#AAD4F2` to `#488AC9`, Poppins, bold blue headings, full-width charcoal and white bands, square corners, pill buttons, no shadows.

**Tokens in two layers.** `tokens/palette.css` holds the raw colours and is the only file with colour values. `tokens/color.css` gives them semantic names, such as `--mass-color-text` and `--mass-color-action`, each with a light and a dark value. Components use only the semantic names.

**An accessible blue.** The brand blue on white has a contrast of 2.32:1, which fails WCAG at every text size. On light backgrounds, headings, links and buttons use `#28669E` (`--mass-blue-700`), at 6.03:1 on white. The brand blue stays the heading and link colour on charcoal, at 6.02:1. `#28669E` is not new to the brand: it is one of the tints already defined in the website's own theme. So are `#183B5B`, `#D4E4F4`, `#CACACA` and `#969696`. `#333434` is the background of the logo lockup.

**Allowed pairs.** `tokens/pairs.json` lists which foreground may sit on which background. A test computes the contrast of every pair from the token files, in the light theme and in the dark theme. Text needs 4.5:1 and the edges of fields and the focus ring need 3:1. The lower 3:1 limit that WCAG allows for large text is not used, so nobody has to judge what counts as large.

**Status colours.** The website has no colours for errors, success or warnings, and an app needs them. Nine are added: a red, a green and an amber, each in a background tint (100), a shade for charcoal (300) and a shade for white (700). They were chosen to pass the pair test with room to spare.

**Light first, dark where the brand needs it.** The light theme is the default. The time-tracking app is used outdoors on phones, where dark text on white is easiest to read. The dark values exist because the brand alternates charcoal bands with white ones: the class `mass-dark` on a band switches every component inside it. A whole page can be dark with `data-theme="dark"`, and Starlight's dark theme uses the same values. The dark theme passes the same tests. A page does not turn dark from the device setting.

**Fixed, not copied.**

| The website                                                              | The design system                                                         |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------- |
| A fixed 980px layout and a separate 320px mobile layout                  | One fluid layout, designed for a 390px phone first, with four breakpoints |
| Body text in semibold, navigation and footer in weight 200 at 14 to 15px | Body in regular, nothing lighter than regular, nothing under 14px         |
| Form fields with a placeholder and no label, and an underline only       | A visible label, a full border at 6.81:1, a focus ring, a worded error    |
| A submit button that fades to 60% on hover                               | Hover changes the colour and keeps the contrast                           |
| Buttons about 45px high                                                  | Buttons and fields at least 48px high                                     |
| Three fonts licensed to Wix in widget text                               | Poppins only                                                              |
| Headings typed in capitals on the home page                              | Sentence case                                                             |

## Why

- The website's blue headings on white cannot be read by many people and would fail an accessibility audit. Keeping the hue and darkening it keeps the brand recognisable.
- Semantic names let a colour change in one place, and let a charcoal band or a dark theme work without rewriting components.
- A tested list of pairs means a person or an agent can change a colour and learn at once whether anything became unreadable.

## Alternatives

- **Copy the website's values as they are.** Rejected: it would carry the contrast failure, the fixed layout and the unlabelled fields into every new product.
- **Use `#3076B7`, a lighter tint from the same theme, as the accessible blue.** It reaches 4.77:1 on white but only 4.57:1 on grey 50 and fails on the blue tint. `#28669E` passes on all three and is easier to read in sunlight.
- **Make headings charcoal on light backgrounds.** It passes, but blue headings are the most recognisable trait of the website after the logo.
- **A full colour scale of ten steps per hue.** Rejected: more colours than three small products need, and more for an owner to keep consistent.
