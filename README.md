# Playwright E2E + API Test Suite (AI-assisted)

![Playwright Tests](https://github.com/<your-username>/pw-saucedemo/actions/workflows/playwright.yml/badge.svg)

End-to-end and API test automation built with Playwright and
Playwright Test Agents (planner, generator, healer), reviewed by a QA engineer.

## Coverage
- **UI (saucedemo):** login session reuse, sorting, cart, checkout, negative cases
- **API mocking:** success, empty data, 500 error (documents a missing error-state bug)
- **REST API (restful-booker):** auth, create/read booking, unauthorized delete (403)

## Approach
- Page Object Model + custom fixtures
- `storageState` session reuse via setup project
- AI agents for planning/generation; human review of plans and healer diffs
- Assertion policy: AI may fix locators, never expected values

## Run
```
npm ci
npx playwright install --with-deps
npx playwright test
npx playwright show-report
```