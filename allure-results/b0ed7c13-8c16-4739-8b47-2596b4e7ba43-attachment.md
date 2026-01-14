# Test info

- Name: revision
- Location: C:\Users\Ashutosh Mishra\Desktop\playwright with js\tests\practice.spec.js:3:1

# Error details

```
Error: page.goto: Test ended.
Call log:
  - navigating to "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login", waiting until "load"

    at C:\Users\Ashutosh Mishra\Desktop\playwright with js\tests\practice.spec.js:4:8
```

# Test source

```ts
   1 | const { test, expect } = require("@playwright/test");
   2 |
   3 | test("revision", async ({ page }) => {
>  4 |   page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
     |        ^ Error: page.goto: Test ended.
   5 |
   6 |   page.getByPlaceholder("username").fill("Admin");
   7 |
   8 |   page.getByPlaceholder("password").fill("admin123");
   9 |
  10 |   page.getByRole("button", { name: " Login " }).click();
  11 |   
  12 | });
  13 |
  14 | // revision daily playwright and explore more
  15 | //npx playwright test ./tests/practice.spec.js --headed
  16 |
```