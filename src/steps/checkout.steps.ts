import { expect } from '@playwright/test';
import { DataTable } from 'playwright-bdd';
import { Then, When } from '../support/fixtures';

When('I start checkout', async ({ checkoutPage }) => {
  await checkoutPage.start();
});

When('I enter checkout information:', async ({ checkoutPage }, table: DataTable) => {
  const information = table.rowsHash();
  await checkoutPage.enterInformation(
    information['First name'],
    information['Last name'],
    information['Postal code'],
  );
});

When('I continue to the order overview', async ({ checkoutPage }) => {
  await checkoutPage.continueToOverview();
});

Then('the order overview lists {string}', async ({ checkoutPage }, product: string) => {
  await expect(checkoutPage.itemNames).toHaveText([product]);
});

When('I finish the order', async ({ checkoutPage }) => {
  await checkoutPage.finishOrder();
});

Then('I should see {string}', async ({ checkoutPage }, message: string) => {
  await expect(checkoutPage.confirmation).toHaveText(message);
});

Then('I should see the checkout error {string}', async ({ checkoutPage }, message: string) => {
  await expect(checkoutPage.error).toHaveText(message);
});
