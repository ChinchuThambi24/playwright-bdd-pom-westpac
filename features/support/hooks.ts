import { BeforeAll, AfterAll, After, Status } from "@cucumber/cucumber";
import fs from "fs";
import path from "path";
import { CustomWorld } from "./world";

BeforeAll(async function () {
  console.log("Cucumber tests starting...");
});

After(async function (this: CustomWorld, scenario) {
  /*Scenario obj holds the status of scenario ran.
   * Checks the status equals FAILED
   */
  if (scenario.result?.status === Status.FAILED) {
    //takes a screenshot of page when fails and returns PNG img.
    const screenshot = await this.page.screenshot();
    //creates/uses the folder named 'reports' inside the project root (process.cwd() = current working directory)
    const reportsPath = path.join(process.cwd(), "reports");
    // If the reports directory does NOT already exist, create it.
    if (!fs.existsSync(reportsPath)) {
      fs.mkdirSync(reportsPath);
    }
    //file path with timestamp. Ex:failed-1732098248713.png
    const filePath = path.join(reportsPath, `failed-${Date.now()}.png`);
    // Write the screenshot to reports folder as a PNG file.
    fs.writeFileSync(filePath, screenshot);
    // Log the saved file path for debugging and visibility.
    console.log(`Screenshot saved for failed scenario: ${filePath}`);
  }
  await this.close();
});

AfterAll(async function () {
  console.log("Cucumber tests completed.");
});
