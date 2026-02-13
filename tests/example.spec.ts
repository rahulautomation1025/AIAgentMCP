import { test, expect } from '@playwright/test';

test.describe('Example Tests', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to a test URL before each test
    await page.goto('https://example.com');
  });

  test('should have title', async ({ page }) => {
    // Expect a title "to contain" a substring.
    await expect(page).toHaveTitle(/Example/);
  });

  test('should find heading', async ({ page }) => {
    // Find an element and check if it's visible
    const heading = page.locator('h1');
    await expect(heading).toBeVisible();
  });

  test('should interact with page', async ({ page }) => {
    // Get the text content example
    const pageContent = await page.textContent('body');
    expect(pageContent).toBeTruthy();
  });
});
