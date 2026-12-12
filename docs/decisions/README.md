# Decisions

One file for each decision about the design system, named `ADR-nnnn-<slug>.md`. A decision record says what was decided and why, so the next person or agent does not have to guess.

## When to write one

- A colour or a font is added, changed or removed.
- A new pair of foreground and background colours is allowed.
- The way consumers get the package changes.
- A logo file is replaced.
- A rule in `design-system.md` or `AGENTS.md` changes.

Fixing a mistake, rewording a document or adding a component that uses the existing tokens does not need one.

## How

- Copy `template.md` to a new file with the next number.
- Put it in the pull request that makes the change, and add a row to the index below.
- A record is not edited after it is merged. A new record replaces it: add a `Replaced by: ADR-nnnn` line to the old one and name the new one in the index.

## Index

| ADR                                                  | Date        | Decision                                                                            | Replaced by |
| ---------------------------------------------------- | ----------- | ----------------------------------------------------------------------------------- | ----------- |
| [ADR-0001](ADR-0001-tokens-and-accessible-colour.md) | 12 Dec 2026 | Tokens in two layers, an accessible blue, and a tested list of allowed colour pairs |             |
| [ADR-0002](ADR-0002-delivery-from-git.md)            | 12 Dec 2026 | Consumers install the package from `main` in git. No build step, no registry.       |             |
| [ADR-0003](ADR-0003-logo-files.md)                   | 12 Dec 2026 | The mark is redrawn as SVG, the lockup stays a PNG, and both are provisional        |             |
