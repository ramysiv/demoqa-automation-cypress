# DemoQA Automation — Cypress + TypeScript

[![CI](https://github.com/ramysiv/demoqa-automation-cypress/actions/workflows/ci.yml/badge.svg)](https://github.com/ramysiv/demoqa-automation-cypress/actions/workflows/ci.yml)
![Cypress](https://img.shields.io/badge/Cypress-15-17202C?logo=cypress)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Node](https://img.shields.io/badge/node-%E2%89%A520-339933?logo=node.js&logoColor=white)

End-to-end **UI** and **REST API** test suite for the public practice site [demoqa.com](https://demoqa.com),
built to show how I structure a maintainable Cypress project: typed code, a real Page Object Model,
typed custom commands, deterministic waits (no sleeps), ad blocking via `cy.intercept` and a CI pipeline that
runs on every push.

> Written by **Ramy Bezerra** — Senior QA Automation / SDET. See also
> [`qa-automation-portfolio`](https://github.com/ramysiv/qa-automation-portfolio) (Playwright, API, SQL, BDD, k6) and
> [`mobile-qa-automation`](https://github.com/ramysiv/mobile-qa-automation) (Maestro, Appium).

## What is covered

| Area | Spec folder | Specs | What is verified |
| --- | --- | --- | --- |
| Elements | `cypress/e2e/elements/` | 9 | Text Box, Check Box tree, Radio Button, Web Tables (create / edit / delete / search / validation / paging), Buttons (click, double, right), Links (7 status-code links via `cy.intercept`), Broken Links & Images (real render/status logic), Upload & Download (`cy.selectFile`, file on disk), Dynamic Properties (fake clock) |
| Forms | `cypress/e2e/forms/` | 1 | Practice Form: fixture-driven end to end submit, required/format validation, upload, React-Select, date picker |
| Alerts, Frame & Windows | `cypress/e2e/alerts-frame-windows/` | 5 | Alerts / confirm / prompt / 5 s timer alert (stubs registered **before** the click), `window.open` stubbing, iframes and nested iframes, modals |
| Widgets | `cypress/e2e/widgets/` | 9 | Accordian, Auto Complete, Date Picker, Menu (real hover), Progress Bar, Select Menu, Slider, Tabs, Tool Tips |
| Interactions | `cypress/e2e/interactions/` | 1 | Selectable list & grid |
| **API** | `cypress/e2e/api/` | 2 | Book Store REST API: catalogue schema, lookup by ISBN, error codes, user lifecycle (create → token → add/remove book → delete) |

The exact number of tests is printed at the end of every run; the CI badge above shows the latest status.

## Architecture

```
cypress/
├── e2e/                      # specs only: readable scenarios, no selectors
│   ├── elements/  forms/  alerts-frame-windows/  widgets/  interactions/
│   └── api/                  # cy.request specs against demoqa.com REST endpoints
├── pages/                    # Page Object Model
│   ├── BasePage.ts           # visit() + heading check, typeInto(), React-Select helper
│   ├── TextBoxPage.ts  WebTablesPage.ts  PracticeFormPage.ts  AlertsPage.ts  FramesPage.ts ...
│   └── widgets/              # AccordianPage, DatePickerPage, SliderPage, ...
├── support/
│   ├── e2e.ts                # global hooks: ad blocking, uncaught-exception policy
│   ├── commands.ts           # typed custom commands (see below)
│   ├── adHosts.ts            # third-party ad / tracking hosts that get blocked
│   └── api/                  # BookStoreClient (typed cy.request wrapper) + response types
└── fixtures/                 # users.json, practiceForm.json, sampleFile.txt, sampleImage.png
cypress.config.ts             # baseUrl, retries, viewport, timeouts
```

Design decisions

- **Specs describe behaviour, page objects own selectors.** Selectors use stable ids / roles / visible text — never
  the generated Emotion class names (`.css-1wa3eu0-…`).
- **Typed custom commands** (`cypress/support/commands.ts`, declared on `Cypress.Chainable`):
  `blockAds()`, `fillAndSubmitPracticeForm(data)`, `addWebTableUser(user)`, `getIframeBody(selector)`.
- **No fixed sleeps, no `.only`.** Waiting is done by retrying assertions, `cy.intercept` aliases or `cy.clock()`
  (Dynamic Properties); ESLint (`cypress/no-unnecessary-waiting`, `no-restricted-syntax`) enforces this.
- **Ads are blocked, not worked around.** `cy.blockAds()` runs in a global `beforeEach` and answers ad/tracking
  requests with `204`; a small style rule hides the sticky ad banner. `chromeWebSecurity` stays **on**.
- **Test data is isolated.** API specs create a uniquely named user per test and delete it in `afterEach`.
- **Retries** are configured centrally (`runMode: 2`, `openMode: 0`) to absorb network noise on a public site;
  a test that needs a retry is still visible in the report.

## Getting started

Requirements: Node.js **≥ 20**.

```bash
git clone https://github.com/ramysiv/demoqa-automation-cypress.git
cd demoqa-automation-cypress
npm ci
```

| Script | What it does |
| --- | --- |
| `npm test` / `npm run cy:run` | Run the whole suite headless |
| `npm run test:ui` | UI specs only |
| `npm run test:api` | API specs only |
| `npm run cy:open` | Interactive Cypress runner |
| `npm run cy:run:chrome` | Headless run in Chrome |
| `npm run typecheck` | `tsc --noEmit` (strict) |
| `npm run lint` | ESLint (typescript-eslint + eslint-plugin-cypress) |
| `npm run format` | Prettier |

Run a single spec: `npx cypress run --spec cypress/e2e/elements/web-tables.cy.ts`

## Continuous integration

`.github/workflows/ci.yml` runs on every push / pull request, on weekdays (cron) and on demand:

1. **Lint & typecheck** (`npm run lint`, `npm run typecheck`).
2. **Cypress** in three parallel jobs (API · Elements + Forms · Alerts/Widgets/Interactions) using
   `cypress-io/github-action` and Chrome. Screenshots/videos are uploaded as artifacts when a job fails.

## Notes about the target site

DemoQA is a public, shared, third-party site, so a few of its own behaviours are documented in the tests instead of
being hidden:

- The "valid" image and the `http://demoqa.com` link on *Broken Links - Images* are broken on the live site; the specs
  verify real behaviour (decoded image, HTTP status) and use the site logo as a control sample.
- In *Web Tables*, deleting a second record after another delete removes the wrong row, so delete coverage is limited
  to single deletes.
- The Practice Form modal's own *Close* button throws an internal React error; the spec closes it with `Esc`.
- `GET /BookStore/v1/Book` without an `ISBN` answers `500` (the spec only asserts an error status).
- The Book Store **UI login** is protected by reCAPTCHA, so it is deliberately not automated: the Book Store is covered
  through its REST API instead.
- Drag-and-drop pages (Sortable, Droppable, Resizable, Draggable) are not covered yet.

## License

[MIT](LICENSE)
