# Orbit: Five apps, one home

Frontend intern assignment, Part 2. Built with React, JavaScript, Vite, Tailwind CSS v4 and a small set of hand-written CSS tokens.

## What it does

- **Home:** cross-team attention cards, separated into *Waiting on client* and *Waiting on us*; the latest client message is visible without scrolling far.
- **Before the call:** client picker, latest client quote at the top, upcoming call, grouped blockers/action items and a unified overview drawing from Projects, Finance, Hiring and Sales.
- **Five parts:** Projects, Clients, Finance, Hiring and Sales share the same side navigation, cards, rows, tags, type and spacing. Search and waiting-state filters work on the example records.
- **Two-app view:** use **View as → Editor (2 apps)** in the top bar. Only Projects and Clients appear; the Home work feed hides Finance, Hiring and Sales. This is a UI demonstration, **not authentication or server-side authorization**.
- **Design system:** a separate page documenting colours, type scale, 4px spacing and eight reused components: button, input, table row, status tag, card, tabs, empty state and alert.
- **Responsive:** mobile side navigation via menu button and stacked cards. Light/dark toggle.

## Design decisions

1. Use **one navigation and layout** rather than five separate experiences. The active link and breadcrumb show where you are.
2. Place **Waiting on client** and **Waiting on us** in separate, clearly labelled columns, consistent everywhere.
3. Put the **last thing the client said** near the top of the client briefing, before details or long lists.
4. Show only relevant modules for the editor sample role. Keep the design system visible as a shared tool.
5. Show all five areas without pretending to have separate backends. All records are linked by `clientId`.

## Run

```bash
npm install
npm run dev
```

## AI note

AI assistance was used to draft the initial React components, styling, fictional sample data and README.
