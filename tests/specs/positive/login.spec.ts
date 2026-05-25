import { test, expect } from '../../fixtures/pages.fixture';
import { USERS } from '../../data/users';

test.describe('TC_AUTO_P_001 — Successful login', () => {
  test('standard_user lands on inventory with 6 products', async ({
    page,
    loginPage,
    inventoryPage,
  }) => {
    await loginPage.goto();
    await expect(page).toHaveTitle('Swag Labs');

    await expect(loginPage.usernameInput).toBeVisible();
    await loginPage.usernameInput.fill(USERS.standard.username);
    await expect(loginPage.usernameInput).toHaveValue(USERS.standard.username);

    await loginPage.passwordInput.fill(USERS.standard.password);
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');

    await loginPage.loginButton.click();

    await expect(page).toHaveURL(/.*\/inventory\.html/, { timeout: 5_000 });
    await expect(inventoryPage.inventoryContainer).toBeVisible();
    await expect(inventoryPage.inventoryItems).toHaveCount(6);
    await expect(inventoryPage.appLogo).toHaveText('Swag Labs');

    await inventoryPage.logout();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });
});
