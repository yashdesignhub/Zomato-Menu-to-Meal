# Zomato Menu to Meal

Interactive mobile web prototype and low-fidelity wireframes for the **Zomato Weekday Menu-to-Meal** flow (9 screens), built with strict **TypeScript**.

## Screens Included

1. **Splash & Onboarding** — Brand hero, value propositions, and quick-start / returning-user entry points
2. **Quick Setup 1/4: Select Weekdays** — Clear active/inactive day toggles (`Mon`–`Fri`), presets, and live selection summary
3. **Quick Setup 2/4: Delivery Time** — Explicit PM delivery slot selection with reliability/popularity indicators
4. **Quick Setup 3/4: Dietary Preferences** — High-contrast 2×2 multi-select cards with smart `No Preference` exclusion
5. **Quick Setup 4/4: Budget Range** — Clear `₹` per-meal caps with contextual meal descriptions
6. **This Week's Lunches (Home)** — Scheduled next-lunch hero card, matched dish photography, aligned calorie/on-time/protein metrics, and `1-Tap Order`
7. **Checkout: Pay-per-order** — Stable card ordering and clean neutral Order Summary
8. **Checkout: LunchPass Subscription** — Signature warm gold-to-blush gradient, inline high-contrast `SAVE 15%` badge, and live savings calculation
9. **Order Tracking** — Non-overlapping kitchen prep illustration, ETA progress bar, continuous 4-stage timeline rail, and interactive stage stepper

## Tech & Files

- `src/types.ts`, `src/app.ts`, `src/wireframes.ts`, `src/flow.ts`, `src/design-system.ts`, `src/case-study.ts` — Strict TypeScript source (`tsconfig.json`)
- `dist/` — Compiled ES2020 modules loaded by all HTML pages
- `index.html`, `overview.css` — Project Overview landing page with two entry options (Interactive Prototype & Case Study)
- `prototype.html`, `styles.css` — Interactive mobile prototype (`390×844` viewport + screen switcher + Phone Only mode)
- `case-study.html`, `case-study.css` — Complete 13-slide UI/UX Case Study presentation (including embedded User Flow, Lo-Fi Wireframes, Design System, and Working Prototype previews)
- `design-system.html`, `design-system.css` — Interactive Design System & UI Component Library sharing `styles.css` tokens and components
- `flow.html`, `flow.css` — Interactive end-to-end User Flow chart with decision gates, loops, and prototype deep-links
- `wireframes.html`, `wireframes.css` — Monochrome low-fidelity wireframes board for all 9 screens
- `assets/` — Dish photography (`protein-power-bowl.jpg`, `mediterranean-bowl.jpg`) and persona portrait (`persona-sneha.jpg`)

## Development & Preview

```bash
npm install
npm run typecheck
npm run build
npm run preview
```

Then open `http://localhost:8123/` for the interactive prototype or `http://localhost:8123/wireframes.html` for the low-fidelity wireframes board.
