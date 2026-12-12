import { expect } from '@playwright/test';
import { Then, When } from '../support/fixtures';

When('I add {string} to the cart', async ({ inventoryPage }, product: string) => {
  await inventoryPage.addToCart(product);
});

When('I open the cart', async ({ cartPage }) => {
  await cartPage.open();
});

When('I remove {string} from the cart', async ({ cartPage }, product: string) => {
  await cartPage.remove(product);
});

Then('the cart badge shows {int}', async ({ cartPage }, count: number) => {
  await expect(cartPage.badge).toHaveText(String(count));
});

Then('the cart contains {string}', async ({ cartPage }, product: string) => {
  await expect(cartPage.itemNames).toHaveText([product]);
});

Then('the cart is empty', async ({ cartPage }) => {
  await expect(cartPage.itemNames).toHaveCount(0);
  await expect(cartPage.badge).toHaveCount(0);
});
