# Workspace

Part 2 of the frontend internship assignment. One app holds Projects, Clients, Finance, Hiring, and Sales. It keeps the Part 1 look: cream page, sidebar, Newsreader headings, Inter body text, and a light/dark theme saved in the browser. The Part 1 project was not changed.

## Run it

```bash
npm install
npm run dev
```

Then open the local URL Vite prints.

The Admin view shows all five modules. The Editor view shows Projects and Clients. Home lists what needs attention today. Clients is the page for a call: pick a client, read their latest message, and see what is waiting on us or on them.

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

Newsreader is the serif for page headings and dates. Inter is the body font. JetBrains Mono is used for times and counts. Page headings are 44px on a laptop and 36px on a phone.

## Spacing

The design system page shows the scale used in the app: 4, 8, 12, 16, and 22.

## How I used AI

I used AI to set up the project in React and Tailwind CSS, and for the beginning push. I also used it for repetitive tasks, like building the Home screen in the same way as the Clients screen.
