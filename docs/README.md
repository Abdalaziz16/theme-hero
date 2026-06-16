# Salla Documentation Index

> **Official source of truth:** https://docs.salla.dev/
>
> This index maps every major Salla documentation area. Local files under `reference/` summarize essentials and link to the official docs. **Always verify against the official site before implementing.**

---

## Platform overview

Salla is an e-commerce platform for the Middle East. Developers build **Apps** and **Themes** for merchant stores via the Salla Partners Portal, consuming REST APIs secured with OAuth 2.0.

---

## Documentation sections

### APIs & Authentication

| Section | Local reference | Official docs |
|---------|-----------------|---------------|
| Merchant API (REST) | [reference/merchant-api.md](./reference/merchant-api.md) | https://docs.salla.dev/421117m0 |
| OAuth 2.0 | [reference/oauth.md](./reference/oauth.md) | https://docs.salla.dev/421118m0 |
| Webhooks | [reference/webhooks.md](./reference/webhooks.md) | https://docs.salla.dev/421119m0 |
| Apps API (Partner Portal) | [reference/apps-api.md](./reference/apps-api.md) | https://docs.salla.dev/ |
| Shipping & Fulfillment API | [reference/shipping-fulfillment.md](./reference/shipping-fulfillment.md) | https://docs.salla.dev/ |
| Checkout APIs | [reference/checkout-apis.md](./reference/checkout-apis.md) | https://docs.salla.dev/ |
| Recurring Payments | [reference/recurring-payments.md](./reference/recurring-payments.md) | https://docs.salla.dev/1650500m0 |

### App development

| Section | Local reference | Official docs |
|---------|-----------------|---------------|
| Salla CLI | [reference/cli.md](./reference/cli.md) | https://docs.salla.dev/422761m0 |
| Embedded SDK | [reference/embedded-sdk.md](./reference/embedded-sdk.md) | https://docs.salla.dev/embedded-sdk/overview |
| App Functions | [reference/app-functions.md](./reference/app-functions.md) | https://docs.salla.dev/1726817m0 |
| Communication Apps | [reference/communication-apps.md](./reference/communication-apps.md) | https://docs.salla.dev/ |
| Salla AWB | [reference/salla-awb.md](./reference/salla-awb.md) | https://docs.salla.dev/ |
| Report Builder | [reference/report-builder.md](./reference/report-builder.md) | https://docs.salla.dev/ |
| E-commerce Events | [reference/ecommerce-events.md](./reference/ecommerce-events.md) | https://docs.salla.dev/ |

### Theme development (Twilight)

| Section | Local reference | Official docs |
|---------|-----------------|---------------|
| Twilight Engine | [reference/twilight.md](./reference/twilight.md) | https://docs.salla.dev/ |
| Twilight JS SDK | [reference/twilight.md](./reference/twilight.md) | https://docs.salla.dev/422610m0 |
| Twilight Web Components | [reference/twilight.md](./reference/twilight.md) | https://docs.salla.dev/422688m0 |
| Component Bundle | [reference/component-bundle.md](./reference/component-bundle.md) | https://docs.salla.dev/ |

### Resources

| Section | Local reference | Official docs |
|---------|-----------------|---------------|
| Community, blog, FAQ | [reference/resources.md](./reference/resources.md) | https://docs.salla.dev/ |

---

## Merchant API endpoint categories

Full endpoint reference lives on the official docs. Categories include:

- **Orders** — orders, items, statuses, tags, invoices, reservations, abandoned carts, assignments, histories
- **Products** — products, variants, options, images, quantities, tags, brands, categories, digital products
- **Customers** — customers, groups, loyalty points
- **Marketing** — coupons, special offers, advertisements, affiliates, reviews
- **Store** — store settings, branches, employees, DNS, custom URLs, webhooks
- **Shipping** — shipments, companies, rules, zones
- **Financial** — payments, taxes, transactions
- **Localization** — countries, cities, currencies, languages
- **Exports** — data export endpoints

---

## Development standards

See [development-standards.md](./development-standards.md) for the full checklist.
