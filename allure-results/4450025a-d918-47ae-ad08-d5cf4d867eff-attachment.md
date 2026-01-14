# Test info

- Name: dropdown test
- Location: C:\Users\Ashutosh Mishra\Desktop\playwright with js\tests\dropdown.spec.js:3:1

# Error details

```
Error: locator.selectOption: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('#state')
    - locator resolved to <select id="state" name="state">…</select>
  - attempting select option action
    2 × waiting for element to be visible and enabled
      - did not find some options
    - retrying select option action
    - waiting 20ms
    2 × waiting for element to be visible and enabled
      - did not find some options
    - retrying select option action
      - waiting 100ms
    48 × waiting for element to be visible and enabled
       - did not find some options
     - retrying select option action
       - waiting 500ms

    at C:\Users\Ashutosh Mishra\Desktop\playwright with js\tests\dropdown.spec.js:10:32
```

# Page snapshot

```yaml
- navigation:
  - img "logo"
  - heading "Learn Automation Courses" [level=1]
  - img "menu"
  - text: Learn Automation Courses
  - img "delete"
  - link "Home":
    - /url: /
  - link "Practise":
    - /url: /practise
  - button "Log in"
- heading "Sign Up" [level=2]
- textbox "Name"
- textbox "Email"
- textbox "Password must be atleast 6 characters"
- heading "Interests" [level=4]
- checkbox "C#"
- text: C#
- checkbox "Selenium Grid"
- text: Selenium Grid
- checkbox "Development"
- text: Development
- checkbox "Testing"
- text: Testing
- checkbox "AWS"
- text: AWS
- checkbox "Playwright"
- text: Playwright
- checkbox "xasgdjagd"
- text: xasgdjagd
- checkbox "Appu Test Category"
- text: Appu Test Category
- checkbox "Technology"
- text: Technology
- checkbox "Course New Appu"
- text: Course New Appu
- checkbox "New test Category"
- text: New test Category
- checkbox "Category 123"
- text: Category 123
- heading "Gender" [level=4]
- radio [checked]
- text: Male
- radio
- text: Female
- heading "State:" [level=4]
- combobox:
  - option "Andhra Pradesh"
  - option "Arunachal Pradesh"
  - option "Assam"
  - option "Bihar"
  - option "Chhattisgarh"
  - option "Goa" [selected]
  - option "Gujarat"
  - option "Haryana"
  - option "Himachal Pradesh"
  - option "Jammu and Kashmir"
  - option "Jharkhand"
  - option "Karnataka"
  - option "Kerala"
  - option "Madhya Pradesh"
  - option "Maharashtra"
  - option "Manipur"
  - option "Meghalaya"
  - option "Mizoram"
  - option "Nagaland"
  - option "Odisha"
  - option "Punjab"
  - option "Rajasthan"
  - option "Sikkim"
  - option "Tamil Nadu"
  - option "Telangana"
  - option "Tripura"
  - option "Uttarakhand"
  - option "Uttar Pradesh"
  - option "West Bengal"
  - option "Andaman and Nicobar Islands"
  - option "Chandigarh"
  - option "Dadra and Nagar Haveli"
  - option "Daman and Diu"
  - option "Delhi"
  - option "Lakshadweep"
  - option "Puducherry"
- heading "Hobbies:" [level=4]
- listbox:
  - option "Playing"
  - option "Reading"
  - option "Swimming"
  - option "Singing"
  - option "Dancing"
- button "Sign up" [disabled]
- link "Already a user? Login":
  - /url: /login
- img "Login"
- heading "Learn Automation By Mukesh Otwani" [level=3]
- heading "©2023 All rights reserved" [level=2]
- link:
  - /url: https://youtube.com/MukeshOtwani
  - img
- link:
  - /url: https://twitter.com/MukeshOtwani
  - img
- link:
  - /url: https://www.linkedin.com/in/mukesh-otwani-93631b99/
  - img
- link:
  - /url: https://www.facebook.com/groups/256655817858291
  - img
```

# Test source

```ts
   1 | const { test, expect } = require("@playwright/test");
   2 |
   3 | test("dropdown test", async function ({ page }) {
   4 |   await page.goto("https://freelance-learn-automation.vercel.app/signup");
   5 |
   6 |   await page.locator("#state").selectOption({ label: "Goa" });
   7 |
   8 |   await page.waitForTimeout(3000);
   9 |
> 10 |   await page.locator("#state").selectOption({ value: "Himanchal Pradesh" });
     |                                ^ Error: locator.selectOption: Test timeout of 30000ms exceeded.
  11 |
  12 |   await page.waitForTimeout(4000);
  13 |
  14 |   await page.locator("state").selectOption({ index: 4 });
  15 |
  16 |   await page.waitForTimeout(5000);
  17 |
  18 |   /* const value =  await page.locator("#state").textContent()
  19 |
  20 |  console.log("All dropdown value"+  value)
  21 |
  22 |  //ye normal or simple way check krne ka ki ye value exists karti hai ki nahi 
  23 |
  24 |  await expect(value.includes("Kerala")).toBeTruthy()
  25 |
  26 | */
  27 |
  28 |   //ye 2nd  or simple way check krne ka ki ye value exists karti hai ki nahi  lopp ke use se
  29 |
  30 |   let state = await page.$("#state");
  31 |
  32 |   let allElement = await state.$$("option");
  33 |
  34 |   let ddStatus = false;
  35 |
  36 |   for (let i = 0; i < allElement.length; i++) {
  37 |     let element = allElement[i];
  38 |
  39 |     let value = await element.textContent();
  40 |
  41 |     console.log("value from dropdown using for loop" + value);
  42 |
  43 |     if (value.includes("Rajasthan")) {
  44 |       ddStatus = true;
  45 |       break;
  46 |     }
  47 |
  48 |   }
  49 |   await expect(ddStatus).toBeTruthy();
  50 |
  51 |
  52 |
  53 |   //how to select multiple option 
  54 |
  55 |   await page.locator("#hobbies").selectOption(['playing' , 'swimming'])
  56 |
  57 |     await page.waitForTimeout(5000);
  58 |
  59 | });
  60 |
  61 |
  62 |
```