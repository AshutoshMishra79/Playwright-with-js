const { test, expect } = require("@playwright/test");

// First test block
test("verify Application Title", async function ({ page }) {
  await page.goto("http://google.com");
  const url = await page.url();
  console.log("title is " + url);

  const title = await page.title()
  console.log("titile is " + title)

  await expect(page).toHaveTitle("yahoo")
});
