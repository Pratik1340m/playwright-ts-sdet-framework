# Playwright TypeScript SDET Framework (UI + REST API)

[![Playwright Tests](https://github.com/Pratik1340m/playwright-ts-sdet-framework/actions/workflows/playwright.yml/badge.svg)](https://github.com/Pratik1340m/playwright-ts-sdet-framework/actions/workflows/playwright.yml)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?logo=typescript&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-UI%20%26%20API-2EAD33?logo=playwright&logoColor=white)

A production-style **UI & REST API test automation framework** built with **Playwright** and **TypeScript**, demonstrating Page Object Model (POM), custom dependency-injected fixtures, cross-browser execution, JWT API testing, JUnit/HTML reporting, and GitHub Actions CI.

---

## Key Architecture Highlights

- **Page Object Model + Custom Fixtures (`src/fixtures/testFixtures.ts`):** Eliminates boilerplate `BaseTest` inheritance by injecting page objects (`loginPage`, `authenticatedInventoryPage`, `cartPage`, `checkoutPage`) and typed API clients (`productsApi`, `authApi`) cleanly into every spec.
- **Unified UI + REST API Projects (`playwright.config.ts`):** UI tests execute in parallel across **Chromium** and **Firefox**, while API tests run in a dedicated headless **`api`** project with zero browser launch overhead.
- **Tag-Based Test Execution:** Suites are tagged with `@smoke`, `@regression`, `@e2e`, `@ui`, and `@api` for selective PR checks vs. full regression runs.
- **Flake-Resistant Engineering:** Uses resilient `data-test` / role locators, Playwright auto-waiting, CI retries (`retries: 2`), `trace: 'on-first-retry'`, and automatic failure screenshots & videos.
- **CI/CD Pipeline (`.github/workflows/playwright.yml`):** Runs `tsc --noEmit` type-checking, executes cross-browser UI & API suites on every push/PR (plus manual tag-filtered runs and weekly schedules), and archives Playwright HTML + JUnit XML reports.

---

## Project Structure

```text
playwright-ts-sdet-framework/
├── .github/workflows/
│   └── playwright.yml          # GitHub Actions CI + report artifacts
├── src/
│   ├── api/
│   │   ├── AuthApi.ts          # JWT login & protected /auth/me client
│   │   └── ProductsApi.ts      # REST CRUD & search client
│   ├── data/
│   │   └── testData.ts         # Typed credentials, customer & product fixtures
│   ├── fixtures/
│   │   └── testFixtures.ts     # Custom Playwright fixtures (DI + pre-auth state)
│   └── pages/
│       ├── LoginPage.ts
│       ├── InventoryPage.ts
│       ├── CartPage.ts
│       └── CheckoutPage.ts
├── tests/
│   ├── ui/
│   │   ├── login.spec.ts       # Positive, locked-out, invalid & validation tests
│   │   ├── inventory.spec.ts   # Sorting (price/name) & cart state tests
│   │   └── checkout.spec.ts    # Full E2E purchase with subtotal math assertion
│   └── api/
│       ├── products.api.spec.ts # GET, search, POST, PUT, DELETE & 404 contract tests
│       └── auth.api.spec.ts     # End-to-end JWT auth, 400 & 401 security checks
├── playwright.config.ts
├── tsconfig.json
├── .env.example
└── package.json
```

---

## Test Coverage Summary

| Suite | Target App | Projects | Coverage |
|---|---|---|---|
| **UI E2E** | [SauceDemo](https://www.saucedemo.com) | `chromium`, `firefox` | Authentication, product sorting, cart management, multi-item checkout subtotal verification, negative validations |
| **REST API** | [DummyJSON](https://dummyjson.com) | `api` | Pagination & schema contract validation, search, CRUD (`POST`/`PUT`/`DELETE`), dynamic JWT login + Bearer `/auth/me`, negative `400`/`401`/`404` checks |

---

## Getting Started Locally

### Prerequisites
- Node.js 18+ (LTS recommended)

### Setup
```bash
git clone https://github.com/Pratik1340m/playwright-ts-sdet-framework.git
cd playwright-ts-sdet-framework
npm ci
npx playwright install chromium firefox
```

### Run Tests
```bash
npm test                 # Run all UI (Chromium + Firefox) & API tests
npm run test:smoke       # Run @smoke suite only
npm run test:ui          # Run UI tests across Chromium & Firefox
npm run test:api         # Run REST API tests only
npm run test:headed      # Run Chromium UI tests in headed mode
npm run typecheck        # Run strict TypeScript compiler checks
npm run report           # Open interactive Playwright HTML report
```

---

## Author

**Pratik More** — Senior QA Engineer / SDET
- LinkedIn: [linkedin.com/in/pratik3226m](https://www.linkedin.com/in/pratik3226m)
- GitHub: [github.com/Pratik1340m](https://github.com/Pratik1340m)
