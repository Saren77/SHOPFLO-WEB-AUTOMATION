# SauceDemo — Playwright TypeScript Automation

End-to-end test suite for [saucedemo.com](https://www.saucedemo.com/) covering 3 positive and 3 negative scenarios. Runs on every push via GitHub Actions.

## Framework Choice + Why

**Playwright + TypeScript** with a lightweight Page Object Model and a custom fixture for logged-in state.

| Why | Trade-off it solves |
| --- | --- |
| **Auto-waiting locators** — `expect(locator).toBeVisible()` retries until pass or timeout. | No flaky `sleep()` calls; no manual `WebDriverWait` boilerplate. |
| **Single binary, parallel by default** — `fullyParallel: true` spins isolated browser contexts per test. | Faster CI vs. Selenium grid/Hub setup. |
| **First-class TypeScript** — page objects, fixtures and test data are type-checked at compile time. | Catches selector typos and refactor breakage before runtime. |
| **Built-in traces, screenshots, videos** on failure (`retain-on-failure`) and HTML report. | Debug CI failures without re-running locally. |
| **`[data-test="..."]` selectors** — same locators SauceDemo's own docs recommend. | Tests survive cosmetic DOM changes. |

## Structure

```
tests/
├── data/users.ts            # users, products, errors, checkout info
├── pages/                   # POM: login, inventory, cart, checkout
├── fixtures/pages.fixture.ts # custom test fixture + `loggedInPage`
└── specs/
    ├── positive/  TC_AUTO_P_001..003
    └── negative/  TC_AUTO_N_001..003
```

## Run Locally

```bash
npm ci
npx playwright install --with-deps chromium
npm test                 # all
npm run test:positive    # P_001..003
npm run test:negative    # N_001..003
npm run test:headed      # watch it run
npm run report           # open last HTML report
```

## CI

`.github/workflows/playwright.yml` runs the full suite on every push and PR to `main`. The HTML report and JUnit XML are uploaded as artifacts (14-day retention).

## Extension Plan

### Parallelisation
- **Already on**: `fullyParallel: true`, 2 workers in CI, isolated browser contexts per test (no shared cookies).
- **Next**: **shard across CI runners** with `--shard=1/4 ... 4/4` in a GitHub Actions matrix → ~4× wall-clock reduction. Merge reports via `npx playwright merge-reports`.
- **Cross-browser**: add `firefox` and `webkit` projects in `playwright.config.ts` — already structured as a `projects` array.
- **Cross-user**: parameterise the login fixture (`standard_user`, `problem_user`, `performance_glitch_user`) to expand coverage without new specs.

### Reporting
- **Today**: list (console) + HTML + JUnit XML — JUnit feeds GitHub's test summary; HTML uploaded as artifact.
- **Next**:
  - **Allure** report for historical trends, flaky-test dashboard, and step-level screenshots.
  - **GitHub Actions test summary** — post pass/fail counts directly to the PR via `dorny/test-reporter`.
  - **Slack / Teams** webhook on `main` failures.
  - **Trace viewer links** in the PR comment for fast triage (`npx playwright show-trace`).
  - **Tag-based runs** — `@smoke`, `@regression`, `@critical` via `test.describe.configure({ tag })` for nightly vs. PR runs.
