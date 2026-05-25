import { test, expect } from '../../fixtures/pages.fixture';
import { USERS, PRODUCTS, CHECKOUT_INFO } from '../../data/users';

const ONESIE_SLUG = 'sauce-labs-onesie';
const TAX_RATE = 0.08;

test.describe('TC_AUTO_P_003 — End-to-end purchase', () => {
  test('purchase Onesie and verify totals & confirmation', async ({
    page,
    loginPage,
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    await loginPage.goto();
    await loginPage.login(USERS.standard.username, USERS.standard.password);
    await expect(page).toHaveURL(/.*\/inventory\.html/);

    await inventoryPage.addProduct(ONESIE_SLUG);
    await expect(inventoryPage.cartBadge).toHaveText('1');

    await inventoryPage.openCart();
    await cartPage.startCheckout();
    await expect(page).toHaveURL(/.*\/checkout-step-one\.html/);

    await checkoutPage.fillInformation(
      CHECKOUT_INFO.firstName,
      CHECKOUT_INFO.lastName,
      CHECKOUT_INFO.postalCode,
    );

    const subtotal = await checkoutPage.getSubtotal();
    const tax = await checkoutPage.getTax();
    const total = await checkoutPage.getTotal();

    expect(subtotal).toBeCloseTo(parseFloat(PRODUCTS.onesie.price.replace('$', '')), 2);
    expect(Math.abs(subtotal * TAX_RATE - tax)).toBeLessThan(0.01);
    expect(total).toBeCloseTo(subtotal + tax, 2);

    await checkoutPage.finishOrder();
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');

    await checkoutPage.backHomeButton.click();
    await expect(page).toHaveURL(/.*\/inventory\.html/);
    await expect(inventoryPage.cartBadge).toHaveCount(0);

    await inventoryPage.logout();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });
});
