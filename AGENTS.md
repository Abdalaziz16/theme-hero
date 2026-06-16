# Agent Instructions — Salla Project

> **Read this file and `docs/` before writing any code.**

## Official documentation (source of truth)

All implementation in this project **must** follow the official Salla documentation:

**https://docs.salla.dev/**

Local docs in `docs/` are a curated index and quick reference. When in doubt, consult the official docs — they always win.

## Required reading order

Before starting any task, read:

1. [`DOCUMENTATION.md`](./DOCUMENTATION.md) — project documentation entry point
2. [`docs/README.md`](./docs/README.md) — full index of all Salla documentation sections
3. [`docs/development-standards.md`](./docs/development-standards.md) — how we build in this project
4. The relevant section file under `docs/reference/` for the task at hand

## Core rules

1. **Never invent Salla APIs** — endpoints, request/response shapes, scopes, events, and SDK methods must match official docs.
2. **Use official base URLs** — see `docs/reference/merchant-api.md` and `docs/reference/oauth.md`.
3. **OAuth 2.0 is required** for Merchant API access — follow Easy Mode for published apps.
4. **Respect rate limits, webhooks versioning (v2), and token lifetimes** (14-day access, 1-month refresh).
5. **Use Salla CLI** (`@salla.sa/cli`) for app/theme scaffolding when applicable.
6. **Match execution types** for App Functions — synchronous actions vs asynchronous events behave differently.
7. **Twilight themes** use the Twilight engine, SDK, hooks, and web components — do not roll custom storefront APIs when SDK methods exist.

## When implementing a feature

1. Identify which Salla product area applies (App, Theme, API integration, App Function, etc.)
2. Open the matching `docs/reference/*.md` file
3. Follow the linked official documentation for exact API/SDK usage
4. If the official docs are unclear, state the ambiguity — do not guess

## Project-specific notes

- **Project type:** Salla Twilight **theme** (not an App)
- **Theme name:** Hero — premium Glass Island glassmorphic storefront theme
- **Build prompt:** See [`BUILD_PROMPT.md`](./BUILD_PROMPT.md) to kick off development
- **Rules file:** [`.cursorrules`](./.cursorrules) — design system and architecture enforcement
- **Theme scope:** Full storefront (home, PLP, PDP, cart, thank-you, brands, blog, customer area, loyalty)
- **Centerpiece component:** `home.hero-feature` — registered in `twilight.json`
- **Scaffold:** `salla theme create` (Theme Raed structure, fully re-skinned visually)
