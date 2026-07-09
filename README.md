# Source Sleuth

Source Sleuth is a small educational web game that helps students practice media literacy by evaluating online claims, comparing evidence, spotting red flags, and choosing the most reliable source.

## Problem

Students are surrounded by online claims, but they often do not get structured practice deciding which claims are trustworthy and why.

## Value

Source Sleuth gives students a playful way to practice evidence-based thinking. Players learn to slow down, compare sources, notice weak evidence, and explain why a claim should or should not be trusted.

## How It Works

Each round gives the player:

- One online claim to investigate
- Four evidence cards from different source types
- A decision: supported, unsupported, or uncertain
- A choice for the strongest source
- Feedback explaining the reasoning

The game ends with a final score and a short summary of what the player practiced.

## Features

- Four playable media literacy cases
- Source cards with author, evidence, reliability, and red flags
- Interactive claim judgment buttons
- Strongest-source selection
- Immediate feedback after each case
- Final score summary
- Plain HTML, CSS, and JavaScript

## Run Locally

Because the app uses JavaScript modules, serve the folder with a local static
server instead of opening the file directly.

```bash
npm start
```

Then open `http://127.0.0.1:4173`.

No database, account, API, or hosting is required.

## Development

```bash
npm install
npm test
npm run test:e2e
npm run lint
npm run format
```

## Project Files

- `index.html` - page structure
- `data.js` - playable cases and source data
- `styles.css` - visual design and responsive layout
- `script.js` - interaction logic and rendering
- `tests/static.test.js` - dependency-free data and markup checks
- `tests/e2e/source-sleuth.spec.js` - Playwright game-flow smoke test

## Built For

This project was built to demonstrate a small, useful web application that solves a clear problem and delivers value with simple frontend technologies.
