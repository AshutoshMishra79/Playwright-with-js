const { test, expect } = require("@playwright/test");

test.skip("handle Alert in playwright", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/javascript_alerts");

  //Accept with multiple condition

  page.on("dialog", async (d) => {
    expect(d.type()).toContain("alert");

    expect(d.message()).toContain("I am a JS Alert");

    await d.accept();
  });

  await page.getByText("Click for JS Alert").click();

  //   await page.locator("#result").click();

  //   await page.waitForTimeout(5000);
});



//test 2
test.skip("confirm box  in playwright", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/javascript_alerts");

  //Accept with multiple condition

  page.on("dialog", async (d) => {
    expect(d.type()).toContain("confirm");

    expect(d.message()).toContain("I am a JS Confirm");

    await d.accept();
    // for reject 
    // await d.dismiss();
  });

  await page.getByText("Click for JS Confirm").click();

  await page.waitForTimeout(5000);
});



//test 3
test("prompt  in playwright", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/javascript_alerts");

  //Accept with multiple condition

  page.on("dialog", async (d) => {
    expect(d.type()).toContain("prompt");

    expect(d.message()).toContain("I am a JS prompt");



    await d.accept("Javascript");
    // for reject 
    // await d.dismiss();
  });

  await page.getByText("Click for JS Prompt").click();

  await page.waitForTimeout(5000);
});