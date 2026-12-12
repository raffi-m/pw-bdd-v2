import { createBdd, test as base } from 'playwright-bdd';
import { CartPage } from '../pages/CartPage';
import { InventoryPage } from '../pages/InventoryPage';
import { LoginPage } from '../pages/LoginPage';

type Pages = { loginPage: LoginPage; inventoryPage: InventoryPage; cartPage: CartPage };

export const test = base.extend<Pages>({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  inventoryPage: async ({ page }, use) => use(new InventoryPage(page)),
});

export const { Given, When, Then } = createBdd(test);
