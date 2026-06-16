# Shipping & Fulfillment API

> **Official docs:** https://docs.salla.dev/

## Overview

APIs for managing and tracking shipments and order fulfillment in Salla stores.

## Use when

- Integrating with shipping providers
- Managing shipment creation, tracking, and status updates
- Building logistics and fulfillment apps

## API categories (Merchant API)

| Endpoint group | Purpose |
|----------------|---------|
| Shipments | Track and manage order shipments |
| Shipping Companies | Manage shipping provider integrations |
| Shipping Rules | Define rules based on conditions |
| Shipping Zones | Manage geographic shipping zones |

## Related

- [Merchant API](./merchant-api.md) — base API and auth
- [App Functions](./app-functions.md) — `shipment.creating` sync action
- [Salla AWB](./salla-awb.md) — AWB workflow integration
- [Webhooks](./webhooks.md) — shipment event notifications

## Rules

- Use official Shipping API endpoints — do not invent shipment fields
- Synchronous App Functions (`shipment.creating`) must respond in milliseconds
