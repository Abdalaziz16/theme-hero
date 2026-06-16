# Apps API

> **Official docs:** https://docs.salla.dev/

## Overview

APIs for Salla Partners Portal features: app settings, subscriptions, and app lifecycle events.

## Use when

- Managing app configuration programmatically
- Handling subscription lifecycle for your app
- Processing app events from the Partners Portal

## Features

| Feature | Description |
|---------|-------------|
| App Settings | Configure app settings for merchants |
| Subscriptions | Manage app subscription plans |
| App Events | Events sent from Partners Portal about app activities |

## Related

- [OAuth](./oauth.md) — app authorization
- [Webhooks](./webhooks.md) — app event delivery (`app.store.authorize`, etc.)
- [Embedded SDK](./embedded-sdk.md) — dashboard-embedded apps
- [CLI](./cli.md) — local app development

## Rules

- Follow official Apps API docs for endpoint details
- App Store published apps must use Easy Mode OAuth
