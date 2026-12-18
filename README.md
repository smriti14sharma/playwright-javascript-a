# Playwright JavaScript - Module A: Toolshop Automation

## Project Overview

This repository contains an end-to-end test automation framework developed using **Playwright with JavaScript** for the [Practice Software Testing](https://practicesoftwaretesting.com/) application.

The purpose of this module is to develop practical automation skills by testing real-world e-commerce workflows, including authentication, product search, filtering, sorting, cart management, checkout, payment validation, and API interactions.

**Repository:** [playwright-javascript-a](https://github.com/smriti14sharma/playwright-javascript-a)

**Application Under Test:** https://practicesoftwaretesting.com/

**API Base URL:** https://api.practicesoftwaretesting.com/

## Technology Stack

- JavaScript (ES Modules)
- Playwright Test
- Node.js
- npm
- REST API testing
- Git and GitHub
- dotenv for environment variable management
- Chromium browser

## Project Objectives

- Build a maintainable Playwright automation framework using JavaScript.
- Automate important e-commerce user journeys.
- Perform UI and API testing.
- Implement reusable test fixtures and authentication handling.
- Validate positive, negative, and edge-case scenarios.
- Use API responses to support UI test workflows.
- Mock API responses using Playwright routing.
- Generate and review HTML test reports.

## Test Coverage - Module A (A1-A10)

| Scenario | Description |
|---|---|
| A1 | Register a user through the API. |
| A2 | Authenticate through the API and verify login/session behavior through the UI. |
| A3 | Search products and apply category filters. |
| A4 | Validate product sorting functionality. |
| A5 | Validate cart operations, product quantities, and totals. |
| A6 | Automate the checkout workflow. |
| A7 | Validate payment functionality, including invalid and missing payment details and successful payment methods. |
| A8 | Perform parameterized login testing with multiple test data combinations. |
| A9 | Validate the Products API, including response status, structure, and data. |
| A10 | Mock the Products API using `page.route()` to return an empty product list and verify the empty state. |

## Framework Structure

The repository separates test specifications, reusable application components, test data, and configuration.

Key areas include:

- `tests/` - Playwright test specifications.
- `src/` - Reusable framework code, page objects, and fixtures.
- `test-data/` - Test data used by automation scenarios.
- `playwright.config.js` - Playwright configuration.
- `.env` - Local environment configuration.
- `.gitignore` - Excludes dependencies, environment files, and generated test artifacts.

## Prerequisites

Install the following before running the project:

- Node.js (LTS version recommended)
- npm
- Git
- Visual Studio Code or another code editor

## Installation and Setup

**1. Clone the repository**

```bash
git clone https://github.com/smriti14sharma/playwright-javascript-a.git
```

**2. Navigate to the project**

```bash
cd playwright-javascript-a
```

**3. Install dependencies**

```bash
npm install
```

**4. Configure environment variables**

Create a local `.env` file in the project root.

Add the environment variables required by the project configuration and authentication setup. Use the appropriate application and API URLs.

Do not commit `.env` or expose credentials, tokens, or other secrets.

**5. Install the required Playwright browser**

```bash
npx playwright install chromium
```

## Running Tests

**Run the complete test suite**

```bash
npx playwright test
```

**Run tests using the Chromium project**

```bash
npx playwright test --project=chromium
```

**Run a specific test file**

```bash
npx playwright test tests/example.spec.js
```

Replace the example filename with the required test file.

## Test Reports

The project uses Playwright's HTML reporter.

After test execution, open the report using:

```bash
npx playwright show-report
```

The report provides test execution results, including passed tests, failed tests, execution details, and available failure diagnostics.

## Key Automation Practices

- Reusable fixtures for common setup and authentication workflows.
- API-driven test setup where appropriate.
- Data-driven testing for multiple input combinations.
- Page Object Model and reusable components.
- Playwright role-based, label-based, and other reliable locator strategies.
- API response validation.
- Network interception and API mocking.
- Independent test scenarios.
- Environment variable management.
- HTML reporting for execution analysis.

## Security and Test Data Management

- Environment-specific values and credentials are kept outside the source code.
- `.env` files are excluded from Git.
- Test data is maintained separately from test specifications.
- Tests should create and manage their own test data wherever possible.

## AI Assistance Disclosure

AI tools, including ChatGPT, were used as learning and development assistants for test planning, JavaScript explanations, debugging guidance, and framework improvement suggestions.

The implementation was reviewed and executed by the author to understand the test logic and automation concepts.

## Learning Outcomes

Through this module, the following skills were practised:

- Playwright automation using JavaScript.
- UI and REST API testing.
- Authentication and session handling.
- Test fixtures and reusable components.
- Data-driven testing.
- API mocking and response validation.
- E-commerce workflow automation.
- Test execution, debugging, and reporting.
- Git and GitHub version control.

---

**Module A:** Practice Software Testing - Toolshop Automation  
**Automation Framework:** Playwright Test with JavaScript  
**Repository:** `playwright-javascript-a`
