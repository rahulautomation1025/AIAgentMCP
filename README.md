# Playwright Project

A browser automation testing project using Playwright with TypeScript.

## Installation

```bash
npm install
```

## Running Tests

Run all tests:
```bash
npm test
```

Run tests in headed mode (see browser):
```bash
npm run test:headed
```

Run tests in UI mode (interactive):
```bash
npm run test:ui
```

Debug tests:
```bash
npm run test:debug
```

View test report:
```bash
npm run test:report
```

## Project Structure

```
├── tests/                  # Test files (*.spec.ts)
├── playwright.config.ts    # Playwright configuration
├── tsconfig.json          # TypeScript configuration
├── package.json           # Dependencies and scripts
└── README.md             # This file
```

## Configuration

The `playwright.config.ts` file contains:
- Test directory configuration
- Supported browsers (Chromium, Firefox, WebKit, Mobile Chrome)
- Reporter settings
- Screenshot and trace options
- Base URL configuration

## Learn More

- [Playwright Documentation](https://playwright.dev/)
- [API Reference](https://playwright.dev/docs/api/class-playwright)
