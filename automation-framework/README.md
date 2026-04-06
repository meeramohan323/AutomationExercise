# E-Commerce Automation Framework

Playwright + TypeScript E2E automation framework for [AutomationExercise.com](https://automationexercise.com).

## Tech Stack

| Tool | Purpose |
|------|---------|
| Playwright | Browser automation & API testing |
| TypeScript | Type-safe test code |
| GitHub Actions | CI/CD pipeline |

## Project Structure

```
automation-framework/
├── .github/workflows/
│   └── playwright.yml         # CI/CD pipeline
├── fixtures/
│   ├── auth.setup.ts          # Global login setup
│   └── .auth/user.json        # Saved auth state (git-ignored)
├── pages/
│   ├── BasePage.ts            # Base page object
│   ├── LoginPage.ts           # Login page actions
│   ├── ProductsPage.ts        # Products page actions
│   ├── CartPage.ts            # Cart page actions
│   └── CheckoutPage.ts        # Checkout & payment actions
├── tests/
│   ├── e2e/
│   │   ├── auth.spec.ts       # Login/logout tests
│   │   ├── products.spec.ts   # Product browsing & search
│   │   ├── cart.spec.ts       # Cart management tests
│   │   └── checkout.spec.ts   # Order placement tests
│   └── api/
│       └── api.spec.ts        # REST API tests
├── .env                       # Environment variables (git-ignored)
├── .env.example               # Template for env variables
├── playwright.config.ts       # Playwright configuration
├── package.json
└── tsconfig.json
```

## Quick Start

### 1. Install dependencies
```bash
npm install
npx playwright install
```

### 2. Configure environment
```bash
cp .env.example .env
# Edit .env with your credentials
```

### 3. Run tests
```bash
# All tests
npm test

# Smoke tests only
npm run test:smoke

# Regression tests
npm run test:regression

# Specific feature
npm run test:auth
npm run test:cart
npm run test:products
npm run test:checkout
npm run test:api

# Run headed (see browser)
npm run test:headed

# Debug mode
npm run test:debug

# View HTML report
npm run report
```

## CI/CD Pipeline

The GitHub Actions pipeline (`.github/workflows/playwright.yml`) runs:

1. **Lint** — TypeScript linting
2. **Smoke Tests** — Chrome, on every push/PR
3. **Regression Tests** — Chrome, Firefox, Mobile Chrome (parallel matrix)
4. **API Tests** — REST API validation
5. **Publish Report** — Consolidated HTML report artifact

### Setup GitHub Secrets

Go to **Settings → Secrets and variables → Actions** and add:

| Secret | Value |
|--------|-------|
| `USER_EMAIL` | meerapainkulath92@gmail.com |
| `USER_PASSWORD` | Your login password |

Add this variable under **Variables**:

| Variable | Value |
|----------|-------|
| `BASE_URL` | https://automationexercise.com |

## Test Tags

| Tag | Description |
|-----|-------------|
| `@smoke` | Critical path, fast, runs on every push |
| `@regression` | Full regression, multi-browser |

## Reports

After running tests, reports are saved to:
- `reports/html/` — HTML report (run `npm run report` to open)
- `reports/junit/` — JUnit XML (for CI tools)
- `reports/json/` — JSON results
