import { test } from '../../fixtures/pages';

test('seed', async ({ inventoryPage }) => {
  await inventoryPage.goto();
});
