# Test info

- Name: Handle Frames
- Location: C:\Users\Ashutosh Mishra\Desktop\playwright with js\tests\handleframes.spec.js:3:1

# Error details

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('//a[text()=\'java.applet\']')

    at C:\Users\Ashutosh Mishra\Desktop\playwright with js\tests\handleframes.spec.js:9:53
```

# Test source

```ts
   1 | const {test , expect} = require("@playwright/test")
   2 |
   3 | test("Handle Frames" , async ({page})=>{
   4 |
   5 |     await page.goto("https://docs.oracle.com/javase/8/docs/api/")
   6 |
   7 |     await page.frameLocator("//frame[@name='packageListFrame']")
   8 |
>  9 |     await page.locator("//a[text()='java.applet']").click()
     |                                                     ^ Error: locator.click: Test timeout of 30000ms exceeded.
  10 |
  11 |
  12 |     await page.pause()
  13 | })
```