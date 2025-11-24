import { BasePage } from "./BasePage";
import { Page } from "playwright";
import { LoginLocators } from "./Locators";

export class LoginPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // Login with username and password
  async login(username: string, password: string) {
    console.log("Logging in with username:", username,"and password:", password);
    await this.waitForSelector(LoginLocators.username);
    await this.type(LoginLocators.username, username);
    await this.type(LoginLocators.password, password);
    await this.click(LoginLocators.loginBtn);
    // wait a bit for navigation
    await this.page.waitForLoadState("networkidle");
  }

  // error message upon invalid login
  async getLoginError(){
    if (await this.page.isVisible(LoginLocators.errorMsg)) {
      return (await this.getText(LoginLocators.errorMsg)).trim();
    }
    return "";
  }
}
