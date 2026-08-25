# SDET Practice App

[![Playwright Tests](https://github.com/Rohit-foryou/sdet-practice-app/actions/workflows/playwright.yml/badge.svg)](https://github.com/Rohit-foryou/sdet-practice-app/actions/workflows/playwright.yml)

A small web app **and** REST API built for practicing test automation — UI actions, API testing, and CI/CD. The same in-memory data powers both the UI and the API, so you can create data through the API and verify it in the UI.

## Run it

```bash
npm install          # install dependencies
npm start            # start the app at http://localhost:3000
```

Open http://localhost:3000 in a browser and click around.

## Run the sample tests

The Playwright config auto-starts the app, so you don't need it running separately:

```bash
npm install
npx playwright install     # one-time: download browsers
npx playwright test        # runs UI + API tests
npx playwright show-report # view the HTML report
```

## Pages (UI practice)

| Page | What to practice |
|------|------------------|
| `/login.html` | `fill`, `click`, success/error assertions |
| `/products.html` | tables, rows, add/delete, `selectOption`, data-driven checks |
| `/widgets.html` | checkboxes, radios, dropdown, file upload, hover, dialogs, new tab, auto-waiting |

Valid login: `tomsmith` / `SuperSecretPassword!`

## REST API reference

Base URL: `http://localhost:3000`

| Method | Endpoint | Auth | Success | Notes |
|--------|----------|------|---------|-------|
| POST | `/api/login` | no | 200 | returns `{ token }`; 401 if wrong |
| GET | `/api/products` | no | 200 | list all |
| GET | `/api/products/:id` | no | 200 | 404 if missing |
| POST | `/api/products` | yes | 201 | needs `name`, `price`; 400 if invalid, 401 if no token |
| PUT | `/api/products/:id` | yes | 200 | 404 if missing |
| DELETE | `/api/products/:id` | yes | 204 | 404 if missing |
| POST | `/api/reset` | no | 200 | reseed data — call in test setup |

Auth header: `Authorization: Bearer sdet-practice-token-123`

## Maps to your roadmap

- **P2 (Actions)** — login and widgets pages
- **P2 (tabs, dialogs, uploads)** — widgets page
- **P4 (API testing)** — the `/api` endpoints and `tests/api.spec.ts`
- **P5 (CI/CD)** — `.github/workflows/playwright.yml` runs everything on every push
