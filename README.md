# SauceDemo BDD Test Automation

![Tests](https://github.com/raffi-m/pw-bdd-v2/actions/workflows/playwright.yml/badge.svg)

UI tests for [SauceDemo](https://www.saucedemo.com) using Playwright,
TypeScript and playwright-bdd, with page objects and Gherkin scenarios.

## Covered
- Login: successful and rejected logins, logout
- Cart: add and remove a product
- Checkout: successful order and missing-information errors

## Setup
```bash
npm install
npx playwright install chromium
```

## Run
```bash
npm test                        # all tests
npm run test:smoke              # smoke tests only
npx playwright show-report      # smoke tests only
```

## Structure
- `features/`: Gherkin scenarios
- `src/steps/`: step definitions
- `src/pages/`: page objects
- `src/support/`: fixtures