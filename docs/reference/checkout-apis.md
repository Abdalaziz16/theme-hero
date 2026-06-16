# Checkout APIs

> **Official docs:** https://docs.salla.dev/

## Overview

RESTful APIs for managing carts, products, discounts, and checkout flows programmatically.

## Use when

- Building apps that orchestrate cart and checkout logic
- Managing cart state (add items, apply coupons, guest-to-authenticated transitions)
- Integrating custom checkout experiences

## Scope

Checkout APIs focus on **cart orchestration** — not final payment submission. Payment processing uses separate payment/shipping APIs.

## Related areas

| Area | Reference |
|------|-----------|
| Merchant API | [merchant-api.md](./merchant-api.md) |
| Twilight cart SDK | [twilight.md](./twilight.md) — `salla.cart.*` methods |
| Embedded SDK Checkout module | [embedded-sdk.md](./embedded-sdk.md) |
| Recurring Payments | [recurring-payments.md](./recurring-payments.md) |

## Rules

- Follow official Checkout API docs for exact endpoints and payloads
- Do not duplicate cart logic when Twilight SDK or Checkout APIs already provide the method
- Handle guest and authenticated customer states per official docs
