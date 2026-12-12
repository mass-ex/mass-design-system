# ADR-0002: Consumers install the package from `main` in git

- Date: 12 Dec 2026
- Applies to: `package.json`, `README.md`, the shape of the whole repository

## Decision

The three consumers depend on this repository as a git dependency on its `main` branch:

```json
"@mass-ex/design-system": "github:mass-ex/mass-design-system#main"
```

There is no registry, no tag, no version to raise and no token. The repository is public, so npm can fetch it without credentials.

To make that work, the repository is usable exactly as it sits in git:

- No build step, and no `prepare`, `install` or `build` script. npm runs `prepare` when it installs from git, so there must not be one.
- Plain CSS, woff2 font files, SVG and PNG logos, and one small JavaScript file for the lint.
- No runtime dependencies.
- `package.json` has an `exports` map, so the import paths are stable, and a `files` list, so tests and examples are not installed.
- Nothing is generated. `tailwind.css` and `starlight.css` are written by hand and read the same tokens. Tests check that they stay in step.

After handover, a push to `main` here starts a rebuild of each consumer. That wiring is not in this repository.

## Why

- MASS has one owner, who is not a developer and maintains everything with agents. "Merge the change and it is live everywhere" is a rule that needs no release process to remember.
- Three small products and one brand: there is no need for one product to stay on an older look.
- No registry means no token to create, store, rotate or leak.
- No build step means the files a person reads in the repository are the files the products use.

## What it costs

- A bad change reaches all three products at their next rebuild. The guard is the pull request: CI runs the tests, and the change is looked at on the example page before it is merged.
- A change that renames or removes a token, a class or a file breaks consumers at once. Such a change must be made together with the consumers.
- `npm install` writes the commit it fetched into the consumer's `package-lock.json`, and `npm ci` installs that same commit again. A rebuild that only runs `npm ci` does not pick up a newer commit. The rebuild must first run `npm install @mass-ex/design-system@github:mass-ex/mass-design-system#main`.
- A rebuild can be repeated exactly only by installing the commit written in the lockfile.

## Alternatives

- **A pinned tag for each release.** Consumers would name a tag such as `#v1.2.0`. It lets a product stay behind, and it makes every change a release plus three pull requests to raise the pin. That is more process than one owner needs, and the products would drift apart.
- **A private registry.** GitHub Packages gives real versions, but every consumer, every CI job and every agent session then needs a token to install. Tokens expire and have to be stored somewhere. The repository is public, so the registry would add a secret and protect nothing.
- **A stylesheet served at runtime.** Every product would link to one hosted CSS file. A change would go live with no rebuild at all, but every page would depend on that host at load time, the app could not work offline, Tailwind could not read the theme at build time, and a bad change would be live for every visitor at once with no build to catch it.
