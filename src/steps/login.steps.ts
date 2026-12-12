import { expect } from '@playwright/test';
import { Given, Then, When } from '../support/fixtures';

Given('I am on the login page', async ({ loginPage }) => {
  await loginPage.open();
});

When('I log in as {string} with password {string}', async ({ loginPage }, user: string, password: string) => {
  await loginPage.login(user, password);
});

When('I visit the products page directly', async ({ inventoryPage }) => {
  await inventoryPage.open();
});

When('I close the error message', async ({ loginPage }) => {
  await loginPage.errorClose.click();
});

When('I log out', async ({ inventoryPage }) => {
  await inventoryPage.logout();
});

Then('I should see the products page', async ({ page, inventoryPage }) => {
  await expect(page).toHaveURL(/\/inventory\.html$/);
  await expect(inventoryPage.title).toHaveText('Products', { timeout: 10_000 });
  await expect(inventoryPage.items.first()).toBeVisible();
});

Then('I should see the error {string}', async ({ loginPage }, message: string) => {
  await expect(loginPage.error).toHaveText(message);
});

Then('I should not see an error message', async ({ loginPage }) => {
  await expect(loginPage.error).toBeHidden();
});

Then('I should be on the login page', async ({ loginPage }) => {
  await expect(loginPage.loginButton).toBeVisible();
});
