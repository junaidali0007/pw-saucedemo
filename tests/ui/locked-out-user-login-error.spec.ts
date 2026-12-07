// spec: spec/test.plan.md
// seed: none

import { test, expect } from '../../fixtures/pages';

test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Authentication', () => {
  test('Show an error when logging in as a locked-out user', async ({ page, loginPage }) => {
    await loginPage.goto();
    await loginPage.login('locked_out_user', 'secret_sauce');

    await expect(page).toHaveURL(/\/$/);
    await expect(loginPage.errorMessage).toHaveText('Epic sadface: Sorry, this user has been locked out.');
    await expect(page).not.toHaveURL(/inventory/);
  });
});
