# Playwright + TypeScript Test Automation Framework

![Playwright Tests](https://github.com/Rohit-foryou/sdet-practice-app/actions/workflows/playwright.yml/badge.svg)

An end-to-end test automation framework built with **Playwright** and **TypeScript**, covering UI, API, and hybrid testing against a full-stack application, with a **GitHub Actions CI pipeline** that runs the entire suite on every push across multiple browsers.

The repository includes both the **system under test** (a Node/Express app with a web UI and a REST API) and the **test framework** that exercises it — so the whole thing is self-contained and runs with two commands.

## Highlights

- **Page Object Model** with a shared `BasePage` and inheritance, keeping locators and page actions out of the tests
- **Custom fixtures** (Playwright's dependency injection) that provide a ready `LoginPage`, an already-authenticated page, and an auth token to any test that asks for one
- **API testing** with the `request` fixture: full CRUD, auth-token flows, status-code and JSON-body assertions, and negative (unauthorized) cases
- **Hybrid testing** — data created via the API is verified through the UI, using unique per-test data so it stays parallel-safe
- **Test isolation** via a reset hook and serial execution for state-mutating suites
- **Cross-browser** runs across Chromium and Firefox, configured as Playwright projects
- **CI/CD** — GitHub Actions runs the full suite on every push and pull request, with retries enabled in CI and the HTML report uploaded as an artifact

## Tech stack

Playwright · TypeScript · Node.js / Express · GitHub Actions

## Project structure

```
pages/         Page objects (BasePage, LoginPage, WidgetsPage)
fixtures/      Custom test fixtures (loginPage, authenticatedPage, authToken)
tests/         UI, API, and hybrid test specs
public/        The web UI under test (login, products, widgets)
server.js      Express server: serves the UI and the REST API
playwright.config.ts   Projects, retries, reporter, and auto-started web server
.github/workflows/     GitHub Actions CI pipeline
```

## Running it

Install dependencies and run the suite — Playwright starts the app automatically, so nothing else needs to be running:

```bash
npm install
npx playwright install
npx playwright test
```

View the HTML report after a run:

```bash
npx playwright show-report
```

Run only the critical-path smoke tests:

```bash
npx playwright test --grep @smoke
```

## The application under test

A small Express app whose UI and REST API share the same data, so state created through one is visible through the other.

**UI pages** — a login form, a products table, and a widgets page (checkboxes, radios, dropdown, file upload, hover menu, dialogs, new-tab handling).

**REST API**

| Method | Endpoint | Auth | Notes |
|--------|----------|------|-------|
| POST | `/api/login` | no | returns a token; 401 on bad credentials |
| GET | `/api/products` | no | list all |
| GET | `/api/products/:id` | no | 404 if missing |
| POST | `/api/products` | yes | 201 on create; 401 without token |
| PUT | `/api/products/:id` | yes | update |
| DELETE | `/api/products/:id` | yes | 204 on delete |
| POST | `/api/reset` | no | reseed data for test isolation |

## CI

Every push and pull request to `main` triggers the [GitHub Actions workflow](.github/workflows/playwright.yml): it checks out the code, installs dependencies and browsers, runs the full suite across Chromium and Firefox, and uploads the HTML report as an artifact. The badge at the top reflects the latest run.
