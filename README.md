# The Daily Ledger — Classic React To-Do List

A classic, editorial-styled To-Do List web application built with **React.js**. It features a **Heritage Forest & Cream** header and accents on a clean white background, **Merriweather** and **Lora** typography, an animated **blue / red / green** glowing light border around the task input box, and automatic browser persistence with `localStorage`.

## Live Demo

- **GitHub Pages:** https://hussain0706.github.io/todo-application-/

## Preview

![The Daily Ledger Preview](docs/preview.png)

## Features

- **Add tasks** using the input box and **Add Task** button (or press `Enter`)
- **Complete / Pending toggle** (`✔`) with line-through muted styling for completed tasks
- **Inline editing** (`Edit` / `Save` / `Cancel`, with `Enter` to save and `Escape` to cancel)
- **Delete tasks** (`✖`) and one-click **Clear Completed**
- **Filter tabs** for **All**, **Pending**, and **Completed** with live counts
- **Summary counters & progress bar** showing Total, Pending, Completed, and completion percentage
- **Automatic persistence** with `localStorage` so tasks remain saved after refreshing
- **Empty state messages** tailored to each filter tab
- **Responsive layout** with smooth transitions and accessible labels

## Tech Stack

- **React.js** (18.x) — Functional Components, `useState`, `useEffect`, `map()`, `filter()`
- **CSS3** — CSS custom properties, rotating conic-gradient RGB glow, responsive grid/flex layout
- **Google Fonts** — `Merriweather` (headings) and `Lora` (body and task text)
- **localStorage API** — Client-side task persistence
- **GitHub Pages** (`gh-pages`) — Static hosting

## Color Palette

| Role | Color |
|---|---|
| Page & Card Background | Pure White (`#ffffff`) |
| Masthead & Primary Button | Deep Heritage Forest (`#1e3d2f`) |
| Accent Rule & Pending Count | Muted Antique Brass (`#a88446` / `#7f612d`) |
| Completed State | Botanical Sage (`#3b6b52`) |
| Active Tab & Delete Action | Classic Oxblood (`#8a3430`) |
| Input Box Glow | Animated Blue (`#2563eb`), Red (`#ef4444`), Green (`#22c55e`) |

## Project Structure

```text
todo-app/
├── docs/
│   └── preview.png         # Application preview screenshot
├── public/
│   └── index.html          # HTML shell & Google Fonts
├── src/
│   ├── App.js              # Main state, handlers, layout & localStorage sync
│   ├── Task.js             # Reusable task row component
│   ├── App.css             # Theme colors, typography & RGB input glow
│   ├── index.js            # React entry point
│   └── index.css           # Global reset
├── .gitignore
└── package.json
```

## Run Locally

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deploy Updates to GitHub Pages

```bash
npm run deploy
```

> **Note:** Because tasks are stored in `localStorage`, each visitor has their own task list saved locally in their browser.
