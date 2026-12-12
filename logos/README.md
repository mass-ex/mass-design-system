# Logos

These files are provisional. MASS has been asked for the original logo files. When they arrive, they replace what is here.

| File                          | What it is                                                                                                                                                               |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `mass-mark.svg`               | The mark: three bars with the blue gradient. Redrawn as a vector from `mass-mark.png`. Use this one.                                                                     |
| `favicon.svg`                 | The same mark, centred in a square, for a browser tab.                                                                                                                   |
| `mass-mark.png`               | The mark as the current website serves it. 733 by 660 pixels, transparent. Kept as the reference.                                                                        |
| `mass-lockup-on-charcoal.png` | The mark with "MASS" and "EXCAVATION & DEMOLITION" under it, as the current website serves it. 1501 by 1500 pixels, on a `#333434` background that is part of the image. |

## How the SVG was made

The current website has the logo only as PNG files. The mark is three rectangles with one gradient across them, so it was redrawn by measuring the PNG:

- Three bars of equal width, with a gap one fifth of a bar wide. The middle bar is 404 units high and the outer bars are 623.
- One horizontal gradient across all three bars: `#AAD4F2` at the left, `#79ABDC` in the middle, `#488AC9` at the right. The middle stop is what the PNG measures there. It is not a palette colour and is used only inside the logo files.

The SVG was drawn in a browser at the size of the PNG and compared pixel by pixel. The bars cover the same pixels. On the pixels inside the bars, no colour channel differs by more than 3 out of 255. The only visible difference is at the edges, which are slightly soft in the PNG and sharp in the SVG.

## What is not here

- No vector lockup. The two typefaces in the lockup are not identified, so the lockup was not redrawn. A lockup set in the wrong typeface would be a wrong logo.
- No lockup on a transparent or white background.
- No one-colour version of the mark.
- No app icons in PNG. An app that needs them makes them from `mass-mark.svg`.

## What to ask MASS for

- The logo as a vector file (AI, EPS, PDF or SVG): the mark, and the lockup with the company name.
- The names of the two typefaces in the lockup.
- Versions for a white background and for one colour, if they exist.
- Any brand guide that came with the logo.

## Rules

The rules for using the logo are in `design-system.md`, under Logo. The logo belongs to MASS Excavation & Demolition. See `LICENSE.md`.
