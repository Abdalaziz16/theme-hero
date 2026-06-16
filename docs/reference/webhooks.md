# Webhooks

> **Official docs:** https://docs.salla.dev/421119m0

## Overview

Webhooks deliver near-real-time event notifications from Salla to your server.

## Types

### App Events (automatic)

Sent to your app's webhook URL for app lifecycle events:

- `app.store.authorize` — access token delivered (Easy Mode OAuth)
- `app.updated` — app updated by merchant
- App installed, subscription started, settings updated, etc.

### Store Events (subscribed)

Subscribe to specific events in Partners Portal:

| Event group | Examples |
|-------------|----------|
| Orders | Order created, updated, status changed |
| Products | Product created, updated, deleted |
| Customers | Customer activities |
| Shipments | Shipment status updates |
| Categories, Brands, Cart, Invoice, Reviews, etc. | Various store events |

## Webhook registration

Register via Merchant API or Partners Portal. Base URL for API calls:

```
https://api.salla.dev/admin/v2
```

## Webhook payload fields

| Field | Type | Description |
|-------|------|-------------|
| `name` | string | Webhook name |
| `event` | string | Event from event list |
| `version` | number | `1` or `2` (prefer `2`) |
| `url` | string | Your webhook endpoint |
| `rule` | string | Conditional filter (e.g. `payment_method = mada OR price < 50`) |
| `headers` | array | Custom headers |
| `secret` | string | Secret token for signature validation |

## Versioning

- Salla currently uses API version **2**
- New webhooks default to version **2**
- Default security strategy is **Signature** when not specified

## Security

- Validate webhook signatures before processing
- Use your own webhook endpoint in production (not webhook.site)

## Conditional webhooks

Write rules with operators (`=`, `!=`, `AND`, `OR`) to filter events, e.g.:

```
payment_method = mada OR price < 50
```

## Testing

Use webhook.site for initial testing, then switch to your production endpoint.
