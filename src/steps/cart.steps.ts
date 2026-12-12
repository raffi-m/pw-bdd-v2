import { expect } from '@playwright/test';
import { Then, When } from '../support/fixtures';

When('I add {string} to the cart', async ({ inventoryPage }, product: string) => {
  await inventoryPage.addToCart(product);
});

When('I open the cart', async ({ cartPage }) => {
  await cartPage.open();
});

Then('the cart badge shows {int}', async ({ cartPage }, count: number) => {
  await expect(cartPage.badge).toHaveText(String(count));
});

Then('the cart contains {string}', async ({ cartPage }, product: string) => {
  await expect(cartPage.itemNames).toHaveText([product]);
});
