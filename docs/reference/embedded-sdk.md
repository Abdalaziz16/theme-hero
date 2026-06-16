# Embedded SDK

> **Official docs:** https://docs.salla.dev/embedded-sdk/overview

## Overview

Communication bridge for third-party apps running in an iframe inside the Salla Merchant Dashboard. Makes embedded apps feel native to the dashboard.

## Use when

- Building apps that render inside the Salla merchant dashboard
- Need to sync UI, navigation, authentication, and checkout with the dashboard

## Documentation structure

| Topic | Official path |
|-------|---------------|
| Overview | `/embedded-sdk/overview` |
| Getting Started | `/embedded-sdk/getting-started` |
| Create an embedded app | `/embedded-sdk/create-an-embedded-app` |
| Installation (NPM/CDN) | `/embedded-sdk/installation` |
| Authentication | `/embedded-sdk/authentication` |
| App Design Guidelines | `/embedded-sdk/app-design-guidelines` |
| Playground Testing | `/embedded-sdk/playground-testing` |

## SDK modules

| Module | Purpose |
|--------|---------|
| Auth | Token management and app security |
| Page | Document titles, navigation, iframe resizing |
| Nav | Dashboard navbar and action buttons |
| UI | Toasts, modals, confirm dialogs, loading states |
| Checkout | Create checkout, app add-ons, payment subscription |

## Endpoints

- Token Introspect — verify session tokens via Salla Introspection API

## Getting started

1. Install SDK via NPM or CDN
2. Register embedded pages in Salla Partner Portal
3. Set up authentication (token introspection)
4. Prototype in the Playground

## Design

Follow **App Design Guidelines** for brand alignment and native Salla UX.
