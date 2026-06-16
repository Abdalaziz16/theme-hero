# App Functions

> **Official docs:** https://docs.salla.dev/1726817m0
> **What are App Functions:** https://docs.salla.dev/1726814m0
> **Responses:** https://docs.salla.dev/1758222m0

## Overview

Serverless, event-driven functions that execute custom logic when store activities occur. No infrastructure to manage.

## Execution types

| Type | Behavior | Example |
|------|----------|---------|
| **Synchronous actions** | Block user, must respond in milliseconds | `shipment.creating` |
| **Asynchronous events** | Background processing after operation completes | `order.created` |
| **Customer events** | Storefront interactions, always async | `cart.product.added` |

## Context object

App Functions receive webhook payload wrapped in a context object with:

- Event/action data
- `merchant` object (use Get Merchant Details API for more info)
- Automatic Salla API authentication (token injection)

## Response contract

Every function must return:

```json
{
  "success": true,
  "data": {},
  "error": "optional error message"
}
```

| Field | Required | Notes |
|-------|----------|-------|
| `success` | Yes | Whether logic completed |
| `data` | No | Payload for sync actions |
| `error` | No | Required if `success` is false for sync actions |

### Response approach by scenario

| Scenario | Approach |
|----------|----------|
| Synchronous actions | Plain object (performance critical) |
| Customer events | `Response` utility class |
| Merchant events (simple) | Plain object |
| Merchant events (complex) | `Response` utility class |

## Event categories

### Merchant events (50+)

- Brand, Order, Product, Customer, Shipment events
- Checkout — started, step completed
- And more

### Customer e-commerce events (25+)

- Product viewed, searched, shared, reviewed
- Cart product added/removed, cart viewed/updated
- Checkout flow events

## Capabilities

- Call Salla APIs with automatic auth
- Integrate with external services
- Return responses that affect store behavior (sync actions)
- Process data asynchronously (events)
- TypeScript support
- Real-time testing in Partner Portal

## Pricing

Currently in beta (free). GA pricing will be based on execution volume.

## Related docs

- [Webhooks](./webhooks.md) — webhook setup and events
- [Merchant API](./merchant-api.md) — API access from functions
