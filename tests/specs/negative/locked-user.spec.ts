import { test, expect } from '../../fixtures/pages.fixture';
import { USERS, ERRORS } from '../../data/users';

test.describe('TC_AUTO_N_001 — Locked-out user', () => {
  test('login as locked_out_user shows lockout error and stays on login', async ({
    page,
    loginPage,
    inventoryPage,
  }) => {
    await loginPage.goto();
    await loginPage.login(USERS.lockedOut.username, USERS.lockedOut.password);

    await expect(loginPage.errorMessage).toBeVisible({ timeout: 3_000 });
    await expect(loginPage.errorMessage).toHaveText(ERRORS.lockedOut);

    expect(page.url()).not.toContain('inventory');
    await expect(inventoryPage.inventoryContainer).toHaveCount(0);
  });
});
