import { test, expect } from '../../fixtures/pages.fixture';
import { ERRORS } from '../../data/users';

test.describe('TC_AUTO_N_003 — Direct URL access blocked', () => {
  test('hitting /inventory.html without a session redirects to login with error', async ({
    page,
    loginPage,
    inventoryPage,
  }) => {
    await page.context().clearCookies();
    await page.goto('/');
    await page.evaluate(() => window.localStorage.clear());

    await page.goto('/inventory.html');

    expect(page.url()).not.toContain('/inventory.html');
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toHaveText(ERRORS.unauthorizedInventory);

    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(inventoryPage.inventoryContainer).toHaveCount(0);
  });
});
