import { Given, When, Then, BeforeAll, AfterAll, After, Before } from '@cucumber/cucumber';
import { Browser, Page } from 'playwright';
import { CustomWorld } from '../support/world';
import assert from 'assert';

Given('I open the saucedemo application', async function (this: CustomWorld) {
  await this.openApplication();
});

When('I login with username {string} and password {string}', async function (this: CustomWorld, username: string, password: string) {
  await this.loginPage.login(username, password);
});

Then('I should see the products page', async function (this: CustomWorld) {
  const visible = await this.productsPage.verifyProductsTitle();
  assert.strictEqual(visible, true, 'Products page should be visible after login');
  console.log("Landed on Products page after login");
});

Then('I should see an authentication error', async function (this: CustomWorld) {
  const error = await this.loginPage.getLoginError();
  assert.strictEqual(error, "Epic sadface: Username and password do not match any user in this service", 'Expected login error message to be shown')
  console.log("Error message for invalid login is displayed as expected");
});

When('I add items with names {string} and {string} to cart', async function (this: CustomWorld, item1: string, item2: string) {
  await this.productsPage.addProductToCartByName(item1);
  await this.productsPage.addProductToCartByName(item2);
});

When('I go to the cart and proceed to checkout', async function (this: CustomWorld) {
  await this.productsPage.gotoCart();
  await this.cartPage.proceedToCheckout();
});

When('I fill checkout information with firstName {string} lastName {string} postalCode {string}', async function (this: CustomWorld, firstName: string, lastName: string, postalCode: string) {
  await this.cartPage.fillCheckoutInfo(firstName, lastName, postalCode);
});

Then('I should complete the order and see the confirmation', async function (this: CustomWorld) {
  await this.cartPage.finishCheckout();
  const success = await this.cartPage.isOrderComplete();
  assert.strictEqual(success, true, 'Order should be completed');
  if(success==true) console.log("Order is now complete");
});

When('I sort products by {string}', async function (this: CustomWorld, sortBy: string) {
  await this.productsPage.sortBy(sortBy);
});

Then('products should be sorted by ascending price', async function (this: CustomWorld) {
  const ok = await this.productsPage.isSortedByPriceAscending();
  console.log(ok);
  assert.ok(ok, 'Products should be sorted low->high by price');
  console.log(ok);
});