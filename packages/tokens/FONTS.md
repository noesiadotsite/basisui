# The fonts

`@basis-ui/tokens/fonts.css` loads three families. All three are under the SIL Open Font License 1.1, whose text is in `fonts/OFL.txt`.

| Family | Files | Coverage in 0.1.0 | Source |
|---|---|---|---|
| Inter 4 | `Inter-{Regular,Medium,SemiBold,Bold}{,Italic}.woff2` | Latin, Greek, Cyrillic, operators | rsms/inter, converted to WOFF2 |
| Source Serif 4 | `SourceSerif4-*.woff2`, variable, upright and italic | Latin | adobe-fonts/source-serif |
| JetBrains Mono | `JetBrainsMono-*.woff2`, variable | Latin | JetBrains/JetBrainsMono |

A later release replaces the Source Serif 4 and JetBrains Mono subsets with ones that add Greek, superscripts, subscripts and the mathematical operators. Until then a missing glyph falls back to the next face in the stack.
