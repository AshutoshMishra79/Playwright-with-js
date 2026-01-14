// const { test, expect } = require("@playwright/test");

// test("Valid login", async function ({ page }) {
//   await page.goto(
//     "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login"
//   );

//   await page.locator("Username").fill("Admin");

//   await page.locator("input[name='password']").fill("admin123");

//   await page.locator("//button[@type='submit']").click();

//   await expect(page).toHaveURL(/dashboard/);

//   await page.getByAltText("profile picture").first().click();

//   await page.getByText("Logout").click();

//   await expect(page).toHaveURL(/login/);
// });



const { test, expect } = require("@playwright/test");

test("Valid login", async function ({ page }) {
  await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

  // Fill username and password
  await page.getByPlaceholder("Username").fill("Admin");
  await page.getByPlaceholder("Password").fill("admin123");

  // Click login button
  await page.getByRole('button', { name: 'Login' }).click();

  // Expect URL to contain 'dashboard'
  await expect(page).toHaveURL(/dashboard/);

  // Click on profile picture
  await page.getByAltText("profile picture").click();

  // Click logout
  await page.getByText("Logout").click();

  // Expect URL to go back to login
  await expect(page).toHaveURL(/login/);
});
