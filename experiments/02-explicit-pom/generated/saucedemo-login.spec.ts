import { expect, test } from '@playwright/test';
import { InventoryPage } from './inventory.page';
import { LoginPage } from './login.page';

test('standard user can log in and view the inventory', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');

  const inventoryPage = new InventoryPage(page);
  await expect(page).toHaveURL(/inventory\.html$/);
  await expect(inventoryPage.heading).toBeVisible();
});
