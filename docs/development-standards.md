# Development Standards

All code in this project must be built according to [Salla's official documentation](https://docs.salla.dev/).

## Before you code

- [ ] Read `AGENTS.md` at the project root
- [ ] Identify the Salla product area (App, Theme, App Function, API client, etc.)
- [ ] Open the matching file in `docs/reference/`
- [ ] Confirm API endpoints, scopes, events, and SDK methods against the official docs

## Authentication

- Use **OAuth 2.0** for all Merchant API calls
- Send `Authorization: Bearer {access_token}` on every API request
- **Easy Mode** is required for apps published on the Salla App Store
- **Custom Mode** is for testing and custom redirect flows only
- Access tokens expire after **14 days**; refresh tokens after **1 month**
- Never reuse refresh tokens in parallel — implement a mutex/lock for token refresh
- Include `offline_access` in scopes when refresh tokens are needed

## API usage

- Base URL: `https://api.salla.dev/admin/v2`
- Respect **rate limits** on all endpoints
- Use `Accept-Language` / `Content-Language` headers where multi-language is supported
- Do not invent endpoints, fields, or response shapes

## Webhooks

- Prefer **webhook version 2** for new registrations
- Default security strategy is **Signature** when not specified
- Support both **App Events** (`app.store.authorize`, `app.updated`, etc.) and **Store Events** (orders, products, customers, etc.)
- Validate webhook signatures before processing

## Apps

- Scaffold with **Salla CLI**: `npm install -g @salla.sa/cli`
- Link local apps via `salla app link`
- Serve locally via `salla app serve`
- For dashboard-embedded apps, use the **Embedded SDK**

## Themes (Twilight)

- Use **Salla CLI** for theme create/preview/publish
- Use **Twilight JS SDK** (`salla.cart`, `salla.product`, etc.) — do not bypass with raw fetch when SDK methods exist
- Use **Twilight Web Components** (`<salla-login-modal>`, `<salla-quick-buy>`, etc.) where applicable
- Use **Twilight hooks** (`{% hook 'body:end' %}`, etc.) for extension points
- The Twilight engine auto-injects the SDK — do not duplicate SDK loading in themes

## App Functions

- Distinguish **synchronous actions** (block user, respond in milliseconds) from **asynchronous events** (background processing)
- Return the correct `Response` contract (`success`, `data`, `error`)
- Use plain objects for sync actions; `Response` utility for complex customer events

## Security

- Never commit client secrets, access tokens, or refresh tokens
- Use **IP whitelisting** (App Trusted IPs) in production
- Store tokens encrypted at rest

## What NOT to do

- Do not guess API request/response formats
- Do not hardcode undocumented endpoints
- Do not skip OAuth for Merchant API calls
- Do not implement custom cart/checkout logic when Twilight SDK or Checkout APIs cover the use case
