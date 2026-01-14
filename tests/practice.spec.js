const { test, expect } = require("@playwright/test");


test("revision", async function({ page }) {
  await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

  await page.getByPlaceholder("Username").fill("Admin");
  await page.getByPlaceholder("Password").fill("admin123");

  await page.getByRole("button", { name: "Login" }).click();

  // Optional: Assert login success
 await expect(page).toHaveURL(/dashboard/)

 await page.getByText('Rachel Green').click();
  // await page.locator('text=Logout').click();

 await page.locator("Logout").click()

 await expect(page).toHaveURL(/login/)

 await page.waitForTimeout(3000)
});

// revision daily playwright and explore more
//npx playwright test ./tests/practice.spec.js --headed
