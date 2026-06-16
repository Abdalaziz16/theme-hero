# Recurring Payments

> **Official docs:** https://docs.salla.dev/1650500m0

## Overview

Subscription billing for merchants and third-party apps. Full lifecycle: creation, invoicing, payment, renewal, cancellation.

## Enablement

Recurring Payments are **disabled by default**. Enable via Merchant API:

```
Update Setting Slug: enable_recurring_payment = true
```

## Use when

- Building subscription products
- Managing recurring billing logic in apps
- Handling subscription renewals and cancellations

## Webhook events

| Event | When |
|-------|------|
| `subscription.created` | New subscription created (returns `subscription_id`) |
| `subscription.charge.succeeded` | Recurring charge succeeded |
| `subscription.charge.failed` | Recurring charge failed |

## Flow

1. Enable recurring payments for the store
2. Add subscription products to cart
3. Process via Recurring Payments API
4. Handle webhook events for lifecycle updates

## Related

- [Checkout APIs](./checkout-apis.md)
- [Merchant API](./merchant-api.md)
- [Webhooks](./webhooks.md)

## Rules

- Follow official Recurring Payments API for all subscription operations
- Handle both success and failure webhook events
- Compatible with existing checkout and payment workflows
