# Twilight (Themes)

> **Official docs:** https://docs.salla.dev/
> **Twilight JS SDK:** https://docs.salla.dev/422610m0
> **Web Components:** https://docs.salla.dev/422688m0

## Overview

Twilight is Salla's theme engine for building custom storefront themes. Includes the Twilight JS SDK and prebuilt web components.

## Twilight Engine

- Theme templating engine for Salla storefronts
- Auto-injects the latest Twilight JS SDK
- Provides **hooks** for extension points (e.g. `{% hook 'body:end' %}`)
- Scaffold with `salla theme create`, preview with `salla theme preview`

## Twilight JS SDK

JavaScript SDK for storefront APIs. Global object: `salla`.

### SDK modules

| Module | Purpose |
|--------|---------|
| `salla.auth` | Customer login, logout, registration |
| `salla.cart` | Cart operations (add, remove, coupon, submit) |
| `salla.product` | Product data and interactions |
| `salla.order` | Customer orders |
| `salla.profile` | Customer profile |
| `salla.wishlist` | Wishlist management |
| `salla.comment` | Product/page comments |
| `salla.currency` | Store currencies |
| `salla.rating` | Store, product, order, shipping ratings |

### Installation

**In Twilight themes:** SDK is auto-injected — do NOT include manually. `salla.init()` is called automatically via the `body:end` hook.

**Outside themes (standalone):**

```html
<script src="https://cdn.salla.network/js/twilight/latest/twilight.js"></script>
<script>
  salla.init({
    debug: true,
    language_code: 'ar',
    store: {
      id: 1305146709,
      url: "https://your-store.sa"
    }
  });
</script>
```

Also available via NPM — see official docs.

### Cart example

```js
// Simple product
salla.cart.addItem({ id: 1234, quantity: 1, notes: "..." });

// Variable product with options
salla.cart.addItem({
  id: 1234,
  quantity: 1,
  options: { 117414452: 11232214 }
});

// Apply coupon
salla.cart.addCoupon('Free_Shipping');

// Submit order
salla.cart.submit();
```

### Events

SDK modules emit events (e.g. `salla.cart.event.onItemAdded`, `onCouponAdded`). Use these for UI feedback.

## Twilight Web Components

Prebuilt, styled components for themes:

| Component | Purpose |
|-----------|---------|
| `<salla-login-modal>` | Login form |
| `<salla-quick-buy>` | Quick buy button |
| `<salla-quick-order>` | Quick checkout |
| Search bar, localization menu, product availability, and more |

Each component has properties, events, and uses Twilight JS SDK methods internally.

## CLI commands

```shell
salla theme create
salla theme preview
salla theme list
salla theme publish
```

## Rules

- Use SDK methods instead of raw API calls for storefront operations
- Use web components where they fit before building custom UI
- Follow Twilight hooks system for theme extensions
- Do not bundle or duplicate the SDK in theme projects
