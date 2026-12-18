# Workspace

Part 2 of the frontend internship assignment: five modules that share one home.

This repository is a new app. It keeps the visual identity of the Part 1 All work dashboard: warm cream page, sidebar, Newsreader headings, Inter body text, thin rules, and a light/dark theme saved in the browser. The Part 1 project was not changed.

## This step

React, Vite, Tailwind CSS, and React Router are installed. The shared color and type tokens are in `src/index.css`. The screen is the Workspace frame only: sidebar, Home heading, and the theme toggle. Sample data, reusable components, and the eight pages are not built yet.

## Run it

```bash
npm install
npm run dev
```

Then open the local URL Vite prints.

## Colors

The tokens match the Part 1 dashboard. Tailwind utilities such as `bg-page`, `text-ink`, and `border-rule` read these variables, so light and dark stay in sync.

| Token | Light | Dark |
| --- | --- | --- |
| `--page` | `#F4F1E6` | `#1C1B17` |
| `--sidebar` | `#EBE7D9` | `#26241E` |
| `--rule` | `#DDD8C8` | `#3A372F` |
| `--ink` | `#23211C` | `#F3EFE4` |
| `--ink-soft` | `#57534A` | `#C8C2B4` |
| `--muted` | `#8F8A7D` | `#9C9688` |
| `--faint` | `#B3AE9F` | `#6F6A60` |
| `--accent` | `#B8742F` | `#D4924A` |
| `--done` | `#5F7A4C` | `#8EAE78` |
| `--overdue` | `#C0392B` | `#E06A5C` |

## Type

Newsreader is the serif for page headings and dates. Inter is the body font. JetBrains Mono is available for ids and counts. Page headings are 44px on a laptop and 36px on a phone.

## Spacing

The later design system page will show this scale. Tailwind’s default spacing already matches it: `1` is 4px, `2` is 8px, `3` is 12px, `4` is 16px, `6` is 24px, `8` is 32px, and `11` is 44px.

## What comes next

1. Connected sample data for Projects, Clients, Finance, Hiring, and Sales.
2. Eight reusable components, then the design system page.
3. Role-aware navigation, the five module lists, Home, and the client overview.

## How I used AI

I decided to keep the Part 1 look and to start with the app shell before the module pages. Cursor set up this Vite project and carried the existing color and type tokens into it.
