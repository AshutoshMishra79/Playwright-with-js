# Test info

- Name: Valid login
- Location: C:\Users\Ashutosh Mishra\Desktop\playwright with js\tests\login.spec.js:27:1

# Error details

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByAltText('profile picture')

    at C:\Users\Ashutosh Mishra\Desktop\playwright with js\tests\login.spec.js:41:46
```

# Test source

```ts
   1 | // const { test, expect } = require("@playwright/test");
   2 |
   3 | // test("Valid login", async function ({ page }) {
   4 | //   await page.goto(
   5 | //     "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login"
   6 | //   );
   7 |
   8 | //   await page.locator("Username").fill("Admin");
   9 |
  10 | //   await page.locator("input[name='password']").fill("admin123");
  11 |
  12 | //   await page.locator("//button[@type='submit']").click();
  13 |
  14 | //   await expect(page).toHaveURL(/dashboard/);
  15 |
  16 | //   await page.getByAltText("profile picture").first().click();
  17 |
  18 | //   await page.getByText("Logout").click();
  19 |
  20 | //   await expect(page).toHaveURL(/login/);
  21 | // });
  22 |
  23 |
  24 |
  25 | const { test, expect } = require("@playwright/test");
  26 |
  27 | test("Valid login", async function ({ page }) {
  28 |   await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
  29 |
  30 |   // Fill username and password
  31 |   await page.getByPlaceholder("Username").fill("Admin");
  32 |   await page.getByPlaceholder("Password").fill("admin123");
  33 |
  34 |   // Click login button
  35 |   await page.getByRole('button', { name: 'Login' }).click();
  36 |
  37 |   // Expect URL to contain 'dashboard'
  38 |   await expect(page).toHaveURL(/dashboard/);
  39 |
  40 |   // Click on profile picture
> 41 |   await page.getByAltText("profile picture").click();
     |                                              ^ Error: locator.click: Test timeout of 30000ms exceeded.
  42 |
  43 |   // Click logout
  44 |   await page.getByText("Logout").click();
  45 |
  46 |   // Expect URL to go back to login
  47 |   await expect(page).toHaveURL(/login/);
  48 | });
  49 |
```