# Salla CLI

> **Official docs:** https://docs.salla.dev/422761m0

## Overview

Command-line tool for creating, testing, and publishing Salla Apps and Themes.

## Installation

```shell
npm install -g @salla.sa/cli
```

Verify:

```shell
salla --version
```

### PowerShell (Windows)

If installation is blocked:

```powershell
Get-ExecutionPolicy
Set-ExecutionPolicy RemoteSigned -Scope CurrentUser
```

## Commands

| Command | Description |
|---------|-------------|
| `salla login` | Login to Salla Partners account |
| `salla version` | Show CLI version |
| `salla app` | App command group |
| `salla app create` | Create a new Salla App |
| `salla app create-webhook` | Create app webhook (`event.name`) |
| `salla app delete` | Delete an app |
| `salla app list` | List all apps |
| `salla app info` | Show app details |
| `salla app link` | Link local app with Salla Partners |
| `salla app serve` | Serve app locally (`-p`, `-l` flags) |
| `salla theme create` | Create a new theme |
| `salla theme preview` | Build, deploy, and preview theme locally |
| `salla theme list` | List themes |
| `salla theme delete` | Delete a theme |
| `salla theme publish` | Submit theme for publishing approval |

## Typical workflow

### Apps

1. `salla login`
2. `salla app create`
3. Develop locally
4. `salla app link`
5. `salla app serve`
6. Test with demo store on Partners Portal

### Themes

1. `salla login`
2. `salla theme create`
3. Develop with Twilight engine
4. `salla theme preview`
5. `salla theme publish`
