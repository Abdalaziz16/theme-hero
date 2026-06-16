# Merchant API

> **Official docs:** https://docs.salla.dev/421117m0

## Overview

RESTful endpoints for secure access to merchant store data. Used to build Salla Apps that integrate with merchant stores.

## Base URL

```
https://api.salla.dev/admin/v2
```

## Requirements

- Basic understanding of REST APIs, webhooks, and JSON
- OAuth 2.0 authentication via Salla Partners
- Verified Salla Partners account

## Authentication

Every request requires:

```
Authorization: Bearer {access_token}
```

See [oauth.md](./oauth.md) for token acquisition.

## API categories

| Category | Examples |
|----------|----------|
| Order Management | Orders, order items, statuses, tags, invoices, reservations, abandoned carts |
| Product Management | Products, variants, options, images, quantities, brands, categories |
| Customer Management | Customers, groups, loyalty points |
| Marketing & Sales | Coupons, special offers, advertisements, affiliates, reviews |
| Store Configuration | Store settings, branches, employees, DNS, webhooks, custom URLs |
| Shipment Integration | Shipments, shipping companies, rules, zones |
| Financial Management | Payments, taxes, transactions |
| Localization | Countries, cities, currencies, languages |
| Exports | Export products, orders, and other entities |

## Webhooks

Salla provides two webhook types:

1. **App Events** — automatic (e.g. `app.store.authorize`, app installed, subscription started)
2. **Store Events** — subscribe per event (orders, products, customers, shipments, etc.)

See [webhooks.md](./webhooks.md).

## Rate limits

All endpoints have rate limits. Design for backoff and avoid burst traffic.

## Language support

Some endpoints support multiple languages via `Accept-Language` and `Content-Language` headers.

## Open-source libraries

- PHP Client / OAuth2 Merchant
- JavaScript Client / Passport Strategy
- Laravel Starter Kit / OAuth Controller

Find links on the official Authorization docs page.

## Changelog

Monitor API changes via the official ChangeLog page and the API ChangeLog Telegram channel.
