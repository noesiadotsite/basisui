# @basis-ui/tokens

The foundations of [Basis UI](../../README.md): colour, type, space, shape, motion and the squared line ground, with no framework.

```css
@import "@basis-ui/tokens/fonts.css"; /* optional: Inter, Source Serif 4, JetBrains Mono */
@import "@basis-ui/tokens/tokens.css"; /* --basis-* custom properties, light and dark */
@import "@basis-ui/tokens/ground.css"; /* .basis-ground, the squared line ground */
@import "@basis-ui/tokens/base.css"; /* optional: box sizing, the body's type, the focus ring */
```

```ts
import { color, breakpoints, cssVar } from "@basis-ui/tokens";
```

- `tokens.css`: `--basis-color-*`, `--basis-type-*`, `--basis-tracking-*`, `--basis-space-*`, `--basis-size-*`, `--basis-layout-*`, `--basis-motion-*`, `--basis-layer-*` and the shape tokens. `data-basis-theme="light" | "dark"` on any element sets its theme; without it the system's is followed.
- `tokens.json`: the same values in the W3C Design Tokens format, the dark values under `$extensions["org.basis-ui"]`.
- The TypeScript constants.

MIT. The fonts are under the SIL Open Font License 1.1: see `FONTS.md`.
