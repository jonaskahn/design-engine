---
version: alpha
name: Gravity
description: Fermentation tracker for small craft breweries; brewers log gravity, temperature and pH per tank and see which batch needs them next.
settings:
  status: confirmed 2026-12-14
  library: docs/designs/
  targets: [web]
  market: global
  density: regular
  icon-set: Gravity line, 1.5 stroke, inline SVG, own — tank, hydrometer and thermometer meanings that common sets draw badly
  icons: balanced
  range: safe
  borders: structural
  text-direction: ltr
  breakpoints: [640, 1024, 1280]
  container: 1280px
colors:
  surface: "#F3F4F5"
  surface-dark: "#15171A"
  surface-raised: "#FFFFFF"
  surface-raised-dark: "#1E2125"
  surface-sunken: "#E6E8EA"
  surface-sunken-dark: "#0F1113"
  on-surface: "#1C1F23"
  on-surface-dark: "#E9E6E1"
  on-surface-variant: "#5A6068"
  on-surface-variant-dark: "#A3A9B0"
  outline: "#D2D6DA"
  outline-dark: "#30353B"
  field-border: "#7D838B"
  field-border-dark: "#7A8088"
  primary: "#A4501C"
  primary-dark: "#E08A52"
  on-primary: "#FFFFFF"
  on-primary-dark: "#1A0F08"
  primary-hover: "#8C4215"
  primary-hover-dark: "#EC9A64"
  primary-pressed: "#74360F"
  primary-pressed-dark: "#F3AC7C"
  primary-container: "#F0D6C3"
  primary-container-dark: "#3A2416"
  on-primary-container: "#5A2A0B"
  on-primary-container-dark: "#F6D7C2"
  success: "#2F6B2A"
  success-dark: "#7FBF6E"
  success-container: "#E1EFDC"
  success-container-dark: "#1C2E19"
  warning: "#8A5A00"
  warning-dark: "#E2B34B"
  warning-container: "#F5E6BE"
  warning-container-dark: "#33280F"
  error: "#B3123A"
  error-dark: "#FF8098"
  error-container: "#FBE0E6"
  error-container-dark: "#3A1019"
  info: "#255E8C"
  info-dark: "#7DB4E0"
  info-container: "#DFEBF5"
  info-container-dark: "#13263A"
  focus: "#1E5FAD"
  focus-dark: "#8DB8F0"
  scrim: "#0B0D10"
typography:
  display:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: 0
  title:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.2
  heading:
    fontFamily: "Barlow, Arial, sans-serif"
    fontSize: 17px
    fontWeight: 600
    lineHeight: 1.3
  body:
    fontFamily: "Barlow, Arial, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Barlow, Arial, sans-serif"
    fontSize: 15px
    fontWeight: 500
    lineHeight: 1.3
  caption:
    fontFamily: "Barlow, Arial, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.4
  data:
    fontFamily: "Barlow, Arial, sans-serif"
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.3
rounded:
  sm: 4px
  md: 6px
  lg: 10px
  full: 999px
spacing:
  2xs: 2px
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  2xl: 32px
  3xl: 48px
---

## Overview

A working tool for the brew floor. Steel neutrals, one copper accent for the main action, numbers set large and tabular. Sample library for the design-engine component sheet eval.

## Colors

Copper is the one accent. Crimson is the error color and stays far from copper. Hop green means on track. Details: inline

## Typography

Barlow for text and numbers (tabular), Barlow Condensed for titles. Details: inline

## Components

| component | file | platforms | status |
|---|---|---|---|
| Button | [button](components/button.md) | web | confirmed |
| Text field | [text-field](components/text-field.md) | web | confirmed |
| Table | [table](components/table.md) | web | confirmed |
| Stat | [stat](components/stat.md) | web | confirmed |
| Sidebar | [sidebar](components/sidebar.md) | web | confirmed |
| Tank card | [tank-card](components/tank-card.md) | web | confirmed |

Sheet: [previews/components.html](previews/components.html) · synced 2026-12-14

## Anti-slop ledger

**Signature**
- Tank cards with the gravity curve as a thin line under the current reading.

**Deliberate exceptions**
