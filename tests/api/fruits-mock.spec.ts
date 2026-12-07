import { test, expect } from '@playwright/test';

const URL = 'https://demo.playwright.dev/api-mocking';

test('shows mocked data', async ({ page }) => {
  await page.route('*/**/api/v1/fruits', route =>
    route.fulfill({ json: [{ name: 'Mango-QA', id: 1 }] })
  );
  await page.goto(URL);
  await expect(page.getByText('Mango-QA')).toBeVisible();
});

test('handles empty list', async ({ page }) => {
  await page.route('*/**/api/v1/fruits', route => route.fulfill({ json: [] }));
  await page.goto(URL);
  await expect(page.getByText('Mango-QA')).not.toBeVisible();
});

test('server error 500 shows an error message', async ({ page }) => {
  test.fail(true, 'BUG: page stays on "Loading..." when the API returns 500');

  await page.route('*/**/api/v1/fruits', route =>
    route.fulfill({ status: 500, body: 'Internal Server Error' })
  );
  await page.goto('https://demo.playwright.dev/api-mocking');

  await expect(page.getByText('Loading...')).not.toBeVisible({ timeout: 5000 });
});