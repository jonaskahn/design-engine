---
version: alpha
name: Kith
description: Shared bills for flatmates; each person sees what they owe, pays a flatmate and records cash.
settings:
  status: confirmed 2026-12-16
  targets: [web]
  market: global
  density: regular
  icon-set: none — text-only rows
  icons: none
  range: safe
  borders: structural
  review: strict
colors:
  surface: "#F4F5F7"
  on-surface: "#1C1D1F"
  primary: "#1F6F5C"
  on-primary: "#FFFFFF"
  outline: "#CBC8C0"
  owe: "#A8321F"
  owed: "#1F6F5C"
typography:
  numerals:
    fontFamily: IBM Plex Mono
rounded:
  md: 8px
spacing:
  sm: 8px
  md: 16px
  lg: 24px
---

# Kith

## Anti-slop ledger

**Deliberate exceptions:**
- `mono-numerals` — every amount in IBM Plex Mono, like the receipts the flatmates already keep · user · 2026-12-16
