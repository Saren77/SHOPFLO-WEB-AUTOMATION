import { test, expect } from '../../fixtures/pages.fixture';
import { USERS, ERRORS } from '../../data/users';

test.describe('TC_AUTO_N_002 — Empty username', () => {
  test('submitting with blank username shows required-field error', async ({
    page,
    loginPage,
  }) => {
    await loginPage.goto();

    await expect(loginPage.usernameInput).toHaveValue('');
    await loginPage.passwordInput.fill(USERS.standard.password);
    await loginPage.loginButton.click();

    await expect(loginPage.errorMessage).toBeVisible({ timeout: 3000 });
    await expect(loginPage.errorMessage).toHaveText(ERRORS.usernameRequired);

    expect(page.url()).toBe('https://www.saucedemo.com/');

    // SauceDemo renders an error icon (SVG) inside the username's form_group
    // when validation fails, instead of toggling a class on the wrapper.
    const usernameErrorIcon = loginPage.usernameInput.locator('..').locator('svg.svg-inline--fa');
    await expect(usernameErrorIcon).toBeVisible();

    await loginPage.dismissError();
    await expect(loginPage.errorMessage).toHaveCount(0);
  });
});
