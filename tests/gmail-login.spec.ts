import { test, expect } from '@playwright/test';

test.describe('Gmail Login Tests', () => {
  const EMAIL = 'rrahul.gupta1089@gmail.com';
  const PASSWORD = 'Mckinsey+1144';

  test('should login to Gmail successfully', async ({ page }) => {
    // Navigate to Gmail login page
    await page.goto('https://accounts.google.com/');

    // Enter email address
    const emailInput = page.locator('input[type="email"]');
    await emailInput.fill(EMAIL);
    await page.getByRole('button', { name: /next/i }).click();

    // Wait for password field to appear
    await page.waitForSelector('input[type="password"]', { timeout: 5000 });

    // Enter password
    const passwordInput = page.locator('input[type="password"]');
    await passwordInput.fill(PASSWORD);
    await page.getByRole('button', { name: /next/i }).click();

    // Wait for Gmail inbox to load
    await page.waitForURL(/.*mail\.google\.com.*/, { timeout: 10000 });

    // Verify login was successful by checking for Gmail elements
    const gmailLogo = page.locator('[aria-label="Gmail"]');
    await expect(gmailLogo).toBeVisible();

    console.log('✓ Successfully logged in to Gmail');
  });

  test('should access Gmail inbox', async ({ page }) => {
    // Navigate to Gmail login page
    await page.goto('https://accounts.google.com/');

    // Enter email address
    const emailInput = page.locator('input[type="email"]');
    await emailInput.fill(EMAIL);
    await page.getByRole('button', { name: /next/i }).click();

    // Wait for password field to appear
    await page.waitForSelector('input[type="password"]', { timeout: 5000 });

    // Enter password
    const passwordInput = page.locator('input[type="password"]');
    await passwordInput.fill(PASSWORD);
    await page.getByRole('button', { name: /next/i }).click();

    // Wait for Gmail inbox to load
    await page.waitForURL(/.*mail\.google\.com.*/, { timeout: 10000 });

    // Verify inbox is accessible
    const inboxLink = page.locator('[data-tooltip="Inbox"]').first();
    await expect(inboxLink).toBeVisible();

    console.log('✓ Successfully accessed Gmail inbox');
  });
});
