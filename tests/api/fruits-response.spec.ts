import { test, expect } from '@playwright/test';

test('fruit list matches API response', async ({ page }) => {
  // 1. Start listening BEFORE the action that triggers the call
  const responsePromise = page.waitForResponse('**/api/v1/fruits');

  await page.goto('https://demo.playwright.dev/api-mocking');

  // 2. Check the API itself
  const response = await responsePromise;
  expect(response.status()).toBe(200);
  const fruits = await response.json();
  expect(fruits.length).toBeGreaterThan(0);

  // 3. Check the UI shows what the API returned
  await expect(page.getByText(fruits[0].name)).toBeVisible();
});