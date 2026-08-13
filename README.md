# FreshFlow

**Your kitchen, predicted.** — A premium food management web app built with **plain HTML, CSS, and vanilla JavaScript**. No React, no build step, no npm required.

![FreshFlow](https://images.unsplash.com/photo-1498837167922-ddd27525cd41?w=1200&h=400&fit=crop)

## Features

- **Landing page** — animated hero, scroll reveals, dashboard preview, testimonials, pricing
- **Dashboard** — freshness score, expiry alerts, cook tonight suggestion
- **Inventory** — grid/list views, filters, quick-add modal
- **Meal Planner** — drag-and-drop weekly calendar
- **Grocery List** — animated checkboxes, smart categories
- **Recipes** — masonry grid, step-by-step cooking mode
- **Analytics** — waste & spending charts
- **Settings** — light/dark theme, profile, notifications

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Markup | HTML5 |
| Styles | CSS3 (custom design system) |
| Logic | Vanilla JavaScript (ES modules) |
| State | localStorage |
| Fonts | Google Fonts (Fraunces + DM Sans) |
| Deploy | GitHub Pages (zero build) |

## Run Locally

**Option 1 — Just open the file**
```
Double-click index.html
```
> ES modules need a local server for full functionality. Use Option 2 for best results.

**Option 2 — Local server**
```bash
npx serve .
# or: python -m http.server 8080
```
Open http://localhost:3000 (or :8080)

## Pages

| URL | Description |
|-----|-------------|
| `/index.html` | Landing page |
| `/app.html` | App (SPA with hash routing) |
| `/app.html#dashboard` | Dashboard |
| `/app.html#inventory` | Inventory manager |
| `/app.html#meal-planner` | Meal planner |
| `/app.html#grocery` | Grocery list |
| `/app.html#recipes` | Recipe discovery |
| `/app.html#recipes/rec-1` | Recipe detail + cooking mode |
| `/app.html#analytics` | Analytics |
| `/app.html#settings` | Settings |

## Deploy to GitHub Pages

1. Push this repo to GitHub
2. Go to **Settings → Pages → Source: GitHub Actions**
3. Push to `main` — the workflow deploys automatically
4. Site live at: `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/`

No build step needed — static files deploy directly.

## Project Structure

```
├── index.html              # Landing page
├── app.html                # App shell (SPA)
├── css/
│   ├── variables.css       # Design tokens
│   ├── components.css      # Buttons, cards, badges, etc.
│   ├── landing.css         # Landing page styles
│   └── app.css             # App layout & screens
├── js/
│   ├── landing.js          # Landing page logic
│   ├── app.js              # Router & app init
│   ├── store.js            # State (localStorage)
│   ├── utils.js            # Helpers & UI utilities
│   ├── data/mock-data.js   # Sample data
│   └── pages/              # Screen renderers
│       ├── dashboard.js
│       ├── inventory.js
│       ├── meal-planner.js
│       ├── grocery.js
│       ├── recipes.js
│       ├── analytics.js
│       └── settings.js
└── public/
```

## Design System

Warm editorial palette: terracotta, cream, charcoal, olive, amber.

- **Display font:** Fraunces
- **Body font:** DM Sans
- **Spacing:** 8pt grid
- **Motion:** CSS animations + JS scroll reveals

## License

MIT
