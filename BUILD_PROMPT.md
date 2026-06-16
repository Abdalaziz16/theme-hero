# Hero Theme — Build Kickoff Prompt

Copy everything inside the block below into a **new Agent chat** to start the build.

---

## COPY FROM HERE

```
You are building the **Hero** Salla Twilight theme from scratch in this workspace.

## Mandatory preflight (do this FIRST — do not skip)
Read these files in order before writing any code:
1. `.cursorrules` (full design system + architecture — treat as law)
2. `AGENTS.md`
3. `DOCUMENTATION.md`
4. `docs/README.md`
5. `docs/development-standards.md`
6. `docs/reference/twilight.md`
7. `docs/reference/cli.md`

Official Salla docs always win: https://docs.salla.dev/

## Project state
- Documentation and `.cursorrules` are complete.
- NO theme source files exist yet — you are starting from zero.
- Scaffold via official Salla path: `salla theme create` (Theme Raed base), then fully re-skin. Do NOT ship Raed's default look.

## Theme identity
- **Name:** Hero
- **Aesthetic:** Premium Glass Island glassmorphism — minimal, hyper-clean, futuristic
- **Centerpiece:** `home.hero-feature` custom component (largest homepage glass island)
- **RTL:** Arabic + English first-class (`src/locales/ar.json`, `en.json`)
- **White-label:** All colors, radii, glass intensity via `twilight.json` → CSS custom properties on `:root`

## Build phases (execute in order)

### Phase 1 — Scaffold & foundation
1. Run `salla theme create` (or import Theme Raed template if CLI blocked) into this workspace
2. Rename theme metadata in `twilight.json` to Hero (bilingual name)
3. Create SASS foundation:
   - `src/assets/styles/_tokens.scss`
   - `src/assets/styles/_glass.scss` (canonical `.hero-island` system from `.cursorrules`)
   - `src/assets/styles/_typography.scss`
   - `src/assets/styles/_motion.scss`
   - `src/assets/styles/_layout.scss`
   - `src/assets/styles/main.scss`
4. Wire `:root` CSS custom properties in `src/views/layouts/master.twig` per `.cursorrules` token block
5. Add `twilight.json` theme settings: colors, fonts, `radius_preset`, `glass_intensity`
6. Run `pnpm install` and verify `npm run watch` builds without errors

### Phase 2 — Global shell (Glass Island chrome)
Re-skin completely — zero Raed default styling:
- `master.twig` — semantic landmarks, hooks (`head:*`, `body:*`), token injection
- Header component — floating glass island nav
- Footer component — minimal glass island footer
- Global typography, buttons (`.hero-btn`), containers, section rhythm

### Phase 3 — Hero Feature (centerpiece)
Per `.cursorrules` Section 5:
- Register `hero-feature` in `twilight.json` with all merchant fields
- `src/views/components/home/hero-feature.twig`
- `src/assets/styles/components/_hero-feature.scss`
- Three layout variants: `centered`, `split`, `full-bleed`
- Wire homepage to render Hero Feature as primary component

### Phase 4 — Core storefront pages
Apply Glass Island system to every page (mobile-first, RTL-safe):
| Page | Path |
|------|------|
| Homepage | `src/views/pages/index.twig` |
| Product listing | `src/views/pages/product/index.twig` |
| Product detail | `src/views/pages/product/single.twig` |
| Cart | `src/views/pages/cart.twig` |
| Thank you | `src/views/pages/thank-you.twig` |
| Brands list/detail | `src/views/pages/brands/` |
| Blog list/detail | `src/views/pages/blog/` |
| Static page | `src/views/pages/page-single.twig` |
| Loyalty | `src/views/pages/loyalty.twig` |
| Customer profile | `src/views/pages/customer/profile.twig` |
| Customer orders | `src/views/pages/customer/orders/` |
| Customer wishlist | `src/views/pages/customer/wishlist.twig` |
| Customer notifications | `src/views/pages/customer/notifications.twig` |

Shared partials: product cards, sliders, options, comments — all re-skinned as glass islands.

### Phase 5 — SDK, web components & i18n
- Use `salla.cart`, `salla.product`, `salla.auth` — never raw fetch
- Restyle `<salla-login-modal>`, `<salla-quick-buy>`, etc. via CSS variables
- Populate `ar.json` and `en.json` — no hardcoded UI strings in Twig
- SDK event listeners only where UI feedback is needed

### Phase 6 — QA & polish
Run the quality gates from `.cursorrules` Section 8:
- [ ] Does NOT look like stock Raed
- [ ] Glass tokens used everywhere (no magic numbers)
- [ ] Merchant settings change colors/radii without breaking layout
- [ ] RTL Arabic layout verified
- [ ] Responsive at all breakpoints
- [ ] `prefers-reduced-motion` respected
- [ ] Accessibility: contrast, focus states, semantic HTML
- [ ] `salla theme preview` works

## Hard rules (never violate)
- Do NOT manually inject Twilight SDK (`body:end` hook handles it)
- Do NOT bundle SDK
- Do NOT copy Raed colors, spacing, or component styling
- Do NOT hardcode merchant content
- Do NOT invent Salla APIs or twilight.json schemas
- Do NOT create `.cursor/rules/` files
- Do NOT build Merchant API / OAuth code (theme only)

## Start now
Begin with **Phase 1**. After scaffold, show me:
1. Directory tree created
2. `twilight.json` Hero metadata snippet
3. `:root` token block in master.twig
4. Confirmation that watch/build succeeds

Then proceed to Phase 2 without waiting unless blocked.
```

---

## END OF PROMPT
