import type { CartPage } from "../pages/cart-page.ts";
import type { InventoryPage } from "../pages/inventory-page.ts";

interface Pages {
  cartPage: CartPage;
  inventoryPage: InventoryPage;
}

// Starts on the inventory and ends on the checkout information page.
export const startCheckoutWithTwoProducts = async ({
  cartPage,
  inventoryPage,
}: Pages) => {
  await inventoryPage.addProductToCart(0);
  await inventoryPage.addProductToCart(1);
  await inventoryPage.openCart();
  await cartPage.checkOut();
};
