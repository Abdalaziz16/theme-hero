# OAuth 2.0

> **Official docs:** https://docs.salla.dev/421118m0

## Overview

All Merchant API calls require OAuth 2.0. Apps are built on the Salla Partners Portal and installed on merchant stores.

## Endpoints

| Purpose | URL |
|---------|-----|
| Authorization | `https://accounts.salla.sa/oauth2/auth` |
| Token / Refresh | `https://accounts.salla.sa/oauth2/token` |
| User info | `https://accounts.salla.sa/oauth2/user/info` |
| App installation | `https://s.salla.sa/apps/install/{app-id}` |

## Authorization header

```
Authorization: Bearer {access_token}
```

## Modes

### Easy Mode (recommended, required for App Store)

- Salla handles the full OAuth flow
- Listen for `app.store.authorize` webhook event to receive access token
- Token delivered automatically to your webhook URL
- When merchant updates app: `app.updated` then `app.store.authorize` with new tokens

### Custom Mode (testing only)

1. Redirect merchant to authorization URL with `client_id`, `response_type=code`, `redirect_uri`, `scope`, `state`
2. Merchant approves → redirected to callback with `code`
3. Exchange `code` for token via POST to token endpoint

**Published App Store apps must use Easy Mode.**

## Token lifetimes

| Token | Lifetime |
|-------|----------|
| Access token | 14 days |
| Refresh token | 1 month (single-use) |

## Important rules

- Include `offline_access` in scopes for refresh tokens
- `expires` is returned as seconds (unix timestamp for app events)
- **Never reuse refresh tokens in parallel** — causes full auth failure and requires merchant reinstall
- Implement mutex/locking for token refresh operations
- Store latest refresh token after each refresh

## Token response example

```json
{
  "access_token": "ory_at_...",
  "expires": 1209599,
  "refresh_token": "ory_rt_...",
  "scope": "settings.read customers.read_write orders.read_write ... offline_access",
  "token_type": "bearer"
}
```

## Scopes

Configure required scopes in Salla Partners Portal. Scopes control what API endpoints the app can access (e.g. `products.read_write`, `orders.read_write`, `webhooks.read_write`).

## IP whitelisting

Restrict API access to trusted IPs via **App Trusted IPs** in the Partners Portal.

## Open-source libraries

PHP Client, JavaScript Passport Strategy, Laravel Starter Kit — see official docs for links.
