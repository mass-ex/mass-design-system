# ADR-0003: The mark is an SVG redrawn from the PNG, the lockup stays a PNG, both are provisional

- Date: 12 Dec 2026
- Applies to: `logos/`, the Logo section of `design-system.md`

## Decision

The current website has the logo only as PNG files. No vector file was available when the design system was made.

- **The mark** (three bars with a blue gradient) is shipped as `logos/mass-mark.svg`, redrawn from the PNG. `logos/favicon.svg` is the same drawing in a square.
- **The lockup** (the mark with "MASS" and "EXCAVATION & DEMOLITION") is shipped only as the website's PNG, `logos/mass-lockup-on-charcoal.png`, unchanged, at its own size of 1501 by 1500 pixels.
- The website's PNG of the mark, `logos/mass-mark.png`, is kept unchanged as the reference the SVG was measured from.
- In a header, the company name is set as text in Poppins bold beside the mark, as the website's own header does. That is the `mass-brand` component, not a logo file.
- All logo files are provisional. MASS has been asked for the original files. When they arrive they replace these, with a new decision record.

## Why

- The mark is three rectangles and one gradient, so it can be measured and redrawn exactly. The redrawn SVG was rendered at the size of the PNG and compared pixel by pixel: the bars cover the same pixels, and inside the bars no colour channel differs by more than 3 out of 255. The edges are sharp in the SVG and slightly soft in the PNG. It was also compared side by side at 16, 32, 48, 88, 160 and 320 pixels high, on white, on grey 50 and on charcoal.
- An SVG stays sharp at every size and on every screen, and is about 600 bytes.
- The two typefaces in the lockup are not identified. Setting the name in a similar typeface, or tracing the letters from pixels, would give a logo that is close but wrong. A wrong logo is worse than a raster one.
- The lockup PNG has a `#333434` background as part of the image. That colour is in the palette as `--mass-grey-800` so that a square behind the lockup can match it. It differs from the brand charcoal `#2C2C2C`, so the lockup shows an edge on a charcoal band. The rule is to use it only as a square image on its own.

## Alternatives

- **Ship only the PNGs.** Safe, but the mark would blur when scaled and could not be a sharp favicon.
- **Trace the lockup automatically.** Rejected for the reason above: traced letters are an approximation of typefaces nobody has named.
- **Remove the background from the lockup PNG.** Rejected: it changes a logo file by hand, and the result would still be a raster image.
