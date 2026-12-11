# Design system ("Cognitive Cyber")

Source designs came from Google Stitch; the screens in `src/app` match them. Palette tokens live in `src/theme/palettes.js` and are exposed to Tailwind as `rgb(var(--c-<token>) / <alpha>)`.

- Three themes: dark (default), light, high contrast. Text is always light on dark surfaces and dark on light surfaces (readability rule).
- Core tokens: `bg`, `surface`, `raised`, `ink`, `ink2`, `accent` (#6C8CFF), `success`, `danger`, `warn`; Material-3 style `sc-lowest..sc-highest`, `os`, `osv`, `outline`, `primary`, `tert`, `err`.
- Category tokens: `c-emerald`, `c-purple`, `c-blue`, `c-fuchsia`, `c-amber`, `c-self`, `c-cyan`, `c-warm`, `c-slate`. Segments map to them in `meta.js` (colors may repeat).
- Difficulty colors: easy success, medium warn, hard c-warm, superhard c-fuchsia, killer danger.
- Fonts: Inter (UI), JetBrains Mono (code). Code blocks use a tiny tokenizer in `CodeBlock.js`; the `lang` label is display only.
- Emblem: circular badge ring with a central frame and lightning bolt and small topic glyphs. See `01-product/Quizen_Emblem_Design_PRD.md`. `npm run assets` regenerates icon, splash and logo.
- Rules: no new UI libraries, reuse `components/ui.js`, test dark and light, keep touch targets 48px or larger.
