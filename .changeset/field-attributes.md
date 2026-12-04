---
"@basis-ui/react": patch
---

A control in a `Field` (`TextInput`, `TextArea`, `Select`, or one of yours that spreads `useField`) no longer carries a stray `labelId` attribute. `useField` returns the id, the description and the invalid state, as it was meant to.
