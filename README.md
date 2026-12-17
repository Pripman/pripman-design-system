# @pripman/design-system

The shared design system for the apps on the pripman domain. It uses the looper palette (signal red, cool greys, accent
green, amber digital readouts), adds **oak wood** for panels and frames, and is dark by default with a light theme.

One package, three layers, one source of truth (the design tokens):

| Import | What |
| --- | --- |
| `@pripman/design-system/css` | Everything for CSS users: tokens + base + `.pds-*` components |
| `@pripman/design-system/tokens.css` | Only the CSS custom properties (`--pds-*`) |
| `@pripman/design-system/components.css` | Base + components without tokens |
| `@pripman/design-system/tailwind.css` | Tailwind v4 `@theme` mapping (`bg-surface`, `text-fg`, `bg-pds-oak-500` …) |
| `@pripman/design-system/tokens` | Resolved token values for JS/TS, plus `cssVar()` |
| `@pripman/design-system/tokens.json` | Flat token list with metadata |
| `@pripman/design-system/react` | React components (React 18+, ESM + CJS, typed, `"use client"`) |

Storybook showcase: `http://<server>:8075` (the `design-system` service in the pripman-server stack).

## Usage

```sh
npm install @pripman/design-system
```

**React / Next.js**

```tsx
// app/layout.tsx
import '@pripman/design-system/css';

// anywhere
import { Button, Card, CardBody } from '@pripman/design-system/react';

<Card variant="oak">
  <CardBody>
    <Button variant="primary">Record</Button>
  </CardBody>
</Card>;
```

**Tailwind v4** (e.g. budget_app)

```css
@import 'tailwindcss';
@import '@pripman/design-system/css';
@import '@pripman/design-system/tailwind.css';
```

**Plain HTML**

```html
<link rel="stylesheet" href="/node_modules/@pripman/design-system/dist/pds.css" />
<button class="pds-button pds-button--primary">Record</button>
```

**JS values** (e.g. drawing a waveform on a canvas)

```ts
import { themes, cssVar } from '@pripman/design-system/tokens';
ctx.strokeStyle = themes.dark.color.accent; // '#70b92f'
element.style.color = cssVar('color.oak.500'); // 'var(--pds-color-oak-500)'
```

**Themes.** Dark is the default. Put `data-theme="light"` on `<html>` or on any subtree to switch.

**Overriding.** Component CSS lives in the cascade layers `pds.base` and `pds.components`, so unlayered app CSS always
wins. To re-theme, override semantic tokens such as `--pds-color-primary`.

**Fonts.** The system uses Roboto and Roboto Mono, but doesn't bundle them. Load them in the app, for example with
`next/font/google` or `@fontsource/roboto`.

## Components (v0.1)

Accordion (native `<details>`), Button, Card (+ Header/Title/Body/Footer), TextField, TextArea, Select, Checkbox, Switch, Dialog (native `<dialog>`),
Tabs, Badge, Table, Spinner, DigitalDisplay, Stack. Every component exists as plain CSS classes. The React components only render those
classes, so HTML and React output look identical.

Tables: add `.pds-table--stack` (React: `<Table stack>`) to turn rows into compact cards at 40rem (640px) and below. Mark
the title cell with `.pds-table__title` and placeholder-only cells with `.pds-table__empty` (React: `TableEmptyCell`). When stacked, every row
is its own rounded panel with the title in its top line.

Tables are drawn as panels: a strong rounded outline with the column names sitting in the top line, like the section titles
on a hardware faceplate. The labels cut the line by painting the background colour behind their text, taken from
`--pds-table-surface` (set automatically inside `.pds-card` and its variants; defaults to the canvas colour). On any other
background set `--pds-table-surface` yourself. `--pds-table-line` overrides the line colour and `--pds-table-line-width` its width (default 2px). For a vertical line between
columns, mark the column: `<col class="pds-table__divider">` (opt-in, hidden in the stacked layout).

Fields (`.pds-input`, `.pds-select`, textareas) use the same panel look: the table outline (`--pds-table-line`,
`--pds-table-line-width`) and the label (`.pds-field__label`, placed right before the control) in the top line, styled like a
column name and cutting the line with `--pds-table-surface` (also set by `.pds-dialog`).

Accordions (`<details class="pds-accordion">`, React: `Accordion`) are panels too: the title (`.pds-accordion__title` inside
`.pds-accordion__summary`) and a chevron sit in the top line, and the outline grows around `.pds-accordion__body` when it opens.
Give several the same `name` to keep only one open.

Select: in Chromium 135+ the open list uses a stompbox-style LED (lit on the selected option, unlit on the rest) instead of the
native checkmark, via `appearance: base-select`. Other browsers fall back to the native picker.

## Development

```sh
npm install
npm run storybook        # http://localhost:6006
npm test                 # tokens (incl. WCAG contrast checks) + React components
npm run typecheck
npm run build            # dist/: tokens, CSS, React
```

To preview a branch with hot reload from a worktree, run `devserver pripman-design-system`. It reads
`.agent/dev.json` and starts Storybook on port 6006, bound to `0.0.0.0`, with file-watching by polling so
edits show up without a restart.

```
tokens/primitive/*.json    raw palette, spacing, type, effects (DTCG format: $value/$type)
tokens/semantic/<theme>.json  semantic tokens per theme; may only reference primitives
src/css/                   base.css + components/*.css (use only var(--pds-*))
src/react/                 React components
scripts/                   build-tokens.mjs, build-css.mjs
stories/                   Storybook
```

**Adding a token.** Edit the JSON. Every theme must define the same semantic tokens, or the build fails. New
foreground/background pairs belong in the contrast checks in `tests/tokens.test.ts`.

**Adding a component.** Add `src/css/components/<name>.css`, a React wrapper in `src/react/`, export it from
`src/react/index.ts`, and add tests and a story with a "Plain HTML / CSS" variant.

## Releasing

Releases are automatic. Bump `version` in `package.json` and `package-lock.json` in your PR; merging to `main`
releases it. No manual tag is needed.

On every push to `main` (and on manual "Run workflow"), `.github/workflows/release.yml` checks whether that version
is already on npm and tagged. If not, it runs the type check, tests and build, publishes with provenance, and then
pushes the tag `v<version>`. If the version is already released, the run does nothing and still passes. Authentication uses npm trusted publishing (OIDC), configured on npmjs.com for this repository and
`release.yml`. No npm token is stored anywhere. Renaming the workflow file breaks publishing until the trusted
publisher on npmjs.com is updated to match.

### Version-bump check

On every pull request, the `version-bump` job in `.github/workflows/ci.yml` runs `scripts/check-version-bump.mjs`. It fails
unless `package.json`'s version is strictly greater (semver) than the one on the base branch, and the two version fields at
the top of `package-lock.json` match `package.json`. For PRs that should not be released (docs or CI-only changes), add the
`no-release` label: the check is skipped, and adding or removing the label re-runs it.

## License

MIT
