# Project Documentation

This project is built on the **Salla Platform**. All development must follow the official Salla documentation.

## Official docs (always authoritative)

| Resource | URL |
|----------|-----|
| **Salla Documentation (full)** | https://docs.salla.dev/ |
| Salla Partners Portal | https://salla.partners/ |
| Salla App Store | https://apps.salla.sa/ |
| Salla Status | https://status.salla.sa/ |
| Support | support@salla.dev |

## Local documentation index

| File | Purpose |
|------|---------|
| [`AGENTS.md`](./AGENTS.md) | Instructions for AI agents working on this project |
| [`docs/README.md`](./docs/README.md) | Complete index of all Salla doc sections with links |
| [`docs/development-standards.md`](./docs/development-standards.md) | Development standards and checklist |
| [`docs/reference/`](./docs/reference/) | Per-section quick reference + official doc links |

## Quick reference — essential endpoints

| Purpose | URL |
|---------|-----|
| Merchant API base | `https://api.salla.dev/admin/v2` |
| OAuth authorization | `https://accounts.salla.sa/oauth2/auth` |
| OAuth token | `https://accounts.salla.sa/oauth2/token` |
| OAuth user info | `https://accounts.salla.sa/oauth2/user/info` |
| App installation | `https://s.salla.sa/apps/install/{app-id}` |
| Twilight JS SDK CDN | `https://cdn.salla.network/js/twilight/latest/twilight.js` |

## How to use these docs

- **Humans**: Start at `docs/README.md`, then open the section you need.
- **AI agents**: Read `AGENTS.md` first, then the relevant `docs/reference/` file before coding.
