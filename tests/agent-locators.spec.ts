import { expect, test } from '@playwright/test';

test('inventory checks use the roles and text exposed by the page', async ({ page }) => {
  await page.setContent(`
    <main aria-label="Inventory">
      <div>Products</div>
      <button aria-label="Cart, empty">Cart</button>
    </main>
  `);

  const inventory = page.getByRole('main', { name: 'Inventory' });
  await expect(inventory.getByText('Products', { exact: true })).toBeVisible();
  await expect(inventory.getByRole('button', { name: 'Cart, empty', exact: true })).toBeVisible();
});
