import { test as setup, expect } from '../fixtures/pages';

const authFile = 'playwright/.auth/user.json';

setup('authenticate', async ({ page, loginPage }) => {
  await loginPage.goto();
  await loginPage.login(
    process.env.SAUCE_USER ?? 'standard_user',
    process.env.SAUCE_PASS ?? 'secret_sauce'
  );
  await expect(page).toHaveURL(/inventory/);
  await page.context().storageState({ path: authFile });
});