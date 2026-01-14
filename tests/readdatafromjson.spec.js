const { test, expect } = require("@playwright/test");

const testdata = JSON.parse(JSON.stringify(require("../testdata.json")));
const creteuser = JSON.parse(JSON.stringify(require("../testlogin.json")));

test.skip("Valid login", async function ({ page }) {
  await page.goto("https://freelance-learn-automation.vercel.app/login");

  // Fill username and password
  await page.locator("#email1").fill(testdata.username);
  await page.locator("#password1").fill(testdata.password);

  //   await page.getByRole("button",  {name : "Login"}).click()
  await page.waitForTimeout(3000);
});

//create account with multiple user at a same time ..

test.describe("Data Driven Login Test", function () {
  for (const data of creteuser) {
    test.describe(`Login with multiple user ${data.id}`, function () {
      test("Login 1", async function ({ page }) {
        await page.goto("https://freelance-learn-automation.vercel.app/login");

        // Fill username and password
        await page.locator("#email1").fill(data.username);
        await page.locator("#password1").fill(data.password);
      });
    });
  }
});
