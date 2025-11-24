import { BasePage } from "./BasePage";
import { Page } from "playwright";
import { ProductsLocators } from "./Locators";
import { expect } from "playwright/test";

export class ProductsPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  //verify the visibility of the title 'Products' in products page
  async verifyProductsTitle() {
    return this.isVisibl(ProductsLocators.productTitle);
  }

  // add product to cart by visible name
  async addProductToCartByName(name: string) {
    // find product item whose name matches and click its Add to cart button
    const productLocator = this.page.locator(ProductsLocators.product(name));
    if ((await productLocator.count()) > 0) {
      const addToCartLocator = this.page.locator(
        ProductsLocators.addToCart(name)
      );
      await addToCartLocator.click();
    }
    console.log("item:", name, " added to cart");
  }

  //click on cartIcon
  async gotoCart() {
    await this.click(ProductsLocators.cartIcon);
    await this.page.waitForLoadState("networkidle");
  }

  //sort the products list in asc/desc by specific option by name/price
  async sortBy(optionText: string) {
    const dropdown = this.page.locator(ProductsLocators.sortSelect);
    await dropdown.waitFor({ state: "visible" });
    await dropdown.selectOption({ label: optionText });
    await this.page.waitForTimeout(500);
  }

  /*Verify the sort by ascending is working
   *Get all the prices of items in an array, prices=[$9.99,$15.99,$29.99,...]
   *map(p => parseFloat(p.replace('$', '')))=> removes the $, converts string to number, creates an array of numbers [9.99,15.99,29.99,...]
   *1.[...prices]  → creates a new identical array, sorted [9.99,15.99,29.99...]
   *2.sort((a, b) => a - b) ->if a-b:
   * -is positive: b comes before a,
   * -is negative: a comes before b,
   * -is zero: same order
   * Compare the two arrays
   */
  async isSortedByPriceAscending() {
    // get list of prices from the page [$9.99,$15.99,$29.99,...] and converts to [9.99,15.99,29.99,...]
    const prices = (
      await this.page.locator(ProductsLocators.itemPrice).allTextContents()
    ).map((p) => parseFloat(p.replace("$", "")));
    // create a copy of array and sort it via code [9.99,15.99,29.99...]
    const sorted = [...prices].sort((a, b) => a - b);
    // return true if page price array matches the sorted array , false if they don't
    return JSON.stringify(prices) === JSON.stringify(sorted);
  }
}
