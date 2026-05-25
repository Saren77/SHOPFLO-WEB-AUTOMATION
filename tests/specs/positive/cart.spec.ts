import { test, expect } from '../../fixtures/pages.fixture';
import { PRODUCTS } from '../../data/users';

const BACKPACK_SLUG = 'sauce-labs-backpack';

test.describe('TC_AUTO_P_002 — Add item to cart', () => {
  test('add backpack and verify cart contents', async ({
    page,
    loggedInPage: inventoryPage,
    cartPage,
  }) => {
    await expect(inventoryPage.cartBadge).toHaveCount(0);

    const addBtn = inventoryPage.addToCartButton(BACKPACK_SLUG);
    await expect(addBtn).toBeVisible();
    await expect(addBtn).toHaveText('Add to cart');

    await addBtn.click();

    const removeBtn = inventoryPage.removeButton(BACKPACK_SLUG);
    await expect(removeBtn).toHaveText('Remove');

    await expect(inventoryPage.cartBadge).toBeVisible();
    await expect(inventoryPage.cartBadge).toHaveText('1');

    await inventoryPage.openCart();

    await expect(cartPage.cartItems).toHaveCount(1);
    await expect(cartPage.itemNames.first()).toHaveText(PRODUCTS.backpack.name);
    await expect(cartPage.itemPrices.first()).toHaveText(PRODUCTS.backpack.price);
    await expect(cartPage.itemQuantities.first()).toHaveText('1');

    await inventoryPage.resetAppState();
    await inventoryPage.logout();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });
});
