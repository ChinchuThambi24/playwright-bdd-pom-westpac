import { BasePage } from "./BasePage";
import { Page } from "playwright";
import { CartLocators } from "./Locators";

export class CartPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  //click on Checkout button in Carts page
  async proceedToCheckout() {
    await this.click(CartLocators.checkoutBtn);
    await this.page.waitForLoadState("networkidle");
    if (CartLocators.firstName) console.log("Proceeding to checkout");
  }

  //fill in checkout page with firstname, last name and post code
  async fillCheckoutInfo(
    firstName: string,
    lastName: string,
    postalCode: string
  ) {
    await this.type(CartLocators.firstName, firstName);
    await this.type(CartLocators.lastName, lastName);
    await this.type(CartLocators.postalCode, postalCode);
    await this.click(CartLocators.continueBtn);
    await this.page.waitForLoadState("networkidle");
    console.log("Cartpage is filled in with First Name:", firstName, "Last Name:", lastName, " and Postal Code:", postalCode);
  }

  //click Finish button in carts page
  async finishCheckout() {
    await this.click(CartLocators.finishBtn);
    await this.page.waitForLoadState("networkidle");
  }

  //verify success message is displayed in the page
  async isOrderComplete() {
    return this.page.isVisible(CartLocators.completeHeader);
  }
}
