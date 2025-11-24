import { setWorldConstructor, World } from "@cucumber/cucumber";
import { Browser, chromium, firefox, webkit, Page } from "playwright";
import { LoginPage } from "../../src/pages/LoginPage";
import { ProductsPage } from "../../src/pages/ProductsPage";
import { CartPage } from "../../src/pages/CartPage";

export class CustomWorld extends World {
  browser!: Browser;
  page!: Page;
  loginPage!: LoginPage;
  productsPage!: ProductsPage;
  cartPage!: CartPage;
  baseURL: string = "https://www.saucedemo.com";

  // Open application - called from step definitions
  async openApplication() {
    const headed = this.parameters.headed === true;
    // Choose browser based on environment variable (default chromium)
    const browserName = process.env.BROWSER || "chromium";
    if (browserName === "firefox")
      this.browser = await firefox.launch({ headless: !headed });
    else if (browserName === "webkit")
      this.browser = await webkit.launch({ headless: true });
    else this.browser = await chromium.launch({ headless: !headed });

    const context = await this.browser.newContext({
      viewport: { width: 1280, height: 720 },
    });
    this.page = await context.newPage();
    await this.page.goto(this.baseURL);
    // Initializing page objects
    this.loginPage = new LoginPage(this.page);
    this.productsPage = new ProductsPage(this.page);
    this.cartPage = new CartPage(this.page);
  }

  // Close browser (used in hooks)
  async close() {
    if (this.browser) await this.browser.close();
  }
}

setWorldConstructor(CustomWorld);
export type { Page, Browser };
