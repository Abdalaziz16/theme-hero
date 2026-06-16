# E-commerce Events

> **Official docs:** https://docs.salla.dev/

## Overview

Capture and process e-commerce events in real time through client-side or server-side integrations.

## Use when

- Tracking customer behavior on the storefront
- Building analytics or marketing integrations
- Responding to customer interactions in real time

## Integration types

| Type | Description |
|------|-------------|
| Client-side | Events from storefront (Twilight SDK events) |
| Server-side | Events via webhooks and App Functions |

## Twilight SDK events

The Twilight JS SDK emits events for cart, product, auth, and other interactions. Example:

```js
salla.cart.event.onItemAdded((response, product_id) => { ... });
salla.cart.event.onCouponAdded((response) => { ... });
```

See [twilight.md](./twilight.md) for SDK event reference.

## App Functions customer events

25+ customer e-commerce events (product viewed, cart updated, checkout flow, etc.). See [app-functions.md](./app-functions.md).

## Related

- [App Functions](./app-functions.md)
- [Webhooks](./webhooks.md)
- [Twilight](./twilight.md)
