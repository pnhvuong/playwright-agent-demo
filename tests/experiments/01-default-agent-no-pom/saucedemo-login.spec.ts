import { expect, test } from '@playwright/test';

test.describe('Successful login', () => {
  test('standard user logs in and sees the inventory', async ({ page }) => {
    // 1. Start from a fresh browser context and open SauceDemo.
    await page.goto('https://www.saucedemo.com/');

    await expect(page.getByText('Swag Labs', { exact: true })).toBeVisible();
    await expect(page.getByPlaceholder('Username')).toBeVisible();
    await expect(page.getByPlaceholder('Password')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();

    // 2. Enter the standard username.
    const usernameInput = page.getByPlaceholder('Username');
    await usernameInput.fill('standard_user');
    await expect(usernameInput).toHaveValue('standard_user');

    // 3. Enter the password and verify it remains masked.
    const passwordInput = page.getByPlaceholder('Password');
    await passwordInput.fill('secret_sauce');
    await expect(passwordInput).toHaveValue('secret_sauce');
    await expect(passwordInput).toHaveAttribute('type', 'password');

    // 4. Log in and verify successful navigation without an error message.
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await expect(page.getByText(/Epic sadface/i)).toHaveCount(0);

    // 5. Verify the inventory and its primary navigation controls.
    await expect(page.getByRole('heading', { name: 'Products' })).toBeVisible();
    await expect(page.getByText('Sauce Labs Backpack', { exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Open Menu' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Shopping Cart' })).toBeVisible();
  });
});
