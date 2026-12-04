# @basis-ui/react

The React kit of [Basis UI](../../README.md).

```tsx
import "@basis-ui/tokens/tokens.css";
import "@basis-ui/react/styles.css";
import { Button, Dialog, Field, TextInput } from "@basis-ui/react";
```

- React 18.3 or 19; ESM, with types; safe to render on the server.
- Plain CSS inside `@layer basis`: your own rules win without `!important`.
- Every component forwards its ref and takes `className`, `style` and its root's native attributes.
- No words of its own: every visible word is a prop. The words heard only through assistive technology are set with `BasisProvider`.
- No icon set: pass icons as React nodes.

MIT.
