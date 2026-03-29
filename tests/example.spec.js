import { test, expect } from '@playwright/test';

test('homepage has correct title', async ({ page }) => {
  await page.goto('https://example.com');

  await expect(page).toHaveTitle(/Example/);
});

test('check heading text', async ({ page }) => {
  await page.goto('https://example.com');

  const heading = page.locator('h1');

  await expect(heading).toHaveText('Example Domain');
});

test('click more information link', async ({ page }) => {
  await page.goto('https://example.com');

  await page.click('a');

  await expect(page).toHaveURL(/iana/);
});


test('page loads correctly', async ({ page }) => {
  await page.goto('https://example.com');

  await expect(page.locator('body')).toBeVisible();
});