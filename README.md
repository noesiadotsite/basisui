# Basis UI

A design system and React kit drawn on squared paper: off-white paper with its 24 px squares, one blue for what you can do, red only for a mistake, ochre for what is still to do, labels in brackets, square corners and 1 px lines.

Created by [Noësia](https://noesia.site/), influenced by [The Basis Fellowship](https://basisfellowship.org/). The documentation is at [noesiadotsite.github.io/basisui](https://noesiadotsite.github.io/basisui/).

It has three parts:

- **`@basis-ui/tokens`**: the foundations as CSS custom properties, a W3C design-tokens JSON file and TypeScript constants, with the three faces (Inter, Source Serif 4, JetBrains Mono). No framework.
- **`@basis-ui/react`**: the components, in plain CSS inside a cascade layer, with Radix UI behind the dialog and the tooltip.
- **The documentation site** in `apps/docs`, built with the kit itself.

## Use it

```sh
pnpm add @basis-ui/tokens @basis-ui/react
```

```tsx
import "@basis-ui/tokens/fonts.css"; // optional
import "@basis-ui/tokens/tokens.css";
import "@basis-ui/react/styles.css";
import { Button, Field, TextInput } from "@basis-ui/react";

<Field label="Your email" help="We write only about your account.">
  <TextInput type="email" />
</Field>
<Button variant="main">Subscribe</Button>
```

Until the packages are on npm, each [GitHub release](https://github.com/noesiadotsite/basisui/releases) carries them as packed files: `pnpm add ./basis-ui-tokens-0.1.0.tgz ./basis-ui-react-0.1.0.tgz`.

React 18.3 or 19. The current and previous Chrome, Edge, Firefox and Safari, and Safari on iOS 17 and later. Safe to render on the server.

## 0.1.0, the working foundation

`Ground`, `BasisProvider`; `Heading`, `Text`, `Prose`, `WorkTitle`, `Label`, `Link`, `Kbd`, `Code`; `Button`, `IconButton`, `Tooltip`; `Field`, `TextInput`, `TextArea`, `Select`, `Checkbox`, `CheckCard`, `RadioGroup`, `Switch`, `Segmented`, `Editable`, `FileUpload`, `Fieldset`; `Alert`, `Progress`, `Badge`, `Mark`, `StateSign`; `Dialog`; `Image`, `Avatar`; `Card`, `Divider`.

Releases continue as minors, one group at a time: forms complete in 0.2.0, opening and disclosure in 0.3.0, the frame and navigation in 0.4.0, data and states in 0.5.0, media in 0.6.0, `@basis-ui/math` in 0.7.0, dates in 0.8.0.

## Work on it

Node 20 or later and pnpm.

```sh
pnpm install
pnpm build          # tokens, then the kit
pnpm test           # the tokens' tests and the kit's
pnpm dev:docs       # the site at http://127.0.0.1:4400
pnpm verify         # everything a release must pass
```

Every change to a package carries a changeset (`pnpm changeset`).

## Licence

MIT. The fonts are under the SIL Open Font License 1.1; see `packages/tokens/FONTS.md`.
