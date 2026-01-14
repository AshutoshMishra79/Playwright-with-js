const { test, expect } = require("@playwright/test");

test("keyboard Event in playwright", async ({ page }) => {
  await page.goto("https://www.google.com/");

  await page.locator("#APjFqb").focus();

  //-----------------Example 1

  await page.keyboard.type("Larry Fink!");

  // this is for single key

  // await page.keyboard.press("Enter")

  //-----------------Example 2

  /*

  // Select all text (Ctrl+A)

  // await page.keyboard.press("Control+A");

  // Copy selected text (Ctrl+C)
  await page.keyboard.press("Control+C");

  // Delete the selected text
  await page.keyboard.press("Backspace");

  // Paste text back (Ctrl+V)
  await page.keyboard.press("Control+V");

  // Optional: Submit the search
  await page.keyboard.press("Enter")

*/

  //-----------------Example 3

// Move cursor one character left
  await page.keyboard.press("ArrowLeft");

  // Hold Shift to start selecting text
  await page.keyboard.down("Shift");

  // Press ArrowLeft 5 times while Shift is held to select 5 characters
  for (let i = 0; i < 5; i++) {
    await page.keyboard.press("ArrowLeft");
  }

  // Release Shift key after selection
  await page.keyboard.up("Shift");

  // Delete the selected text using Backspace
  await page.keyboard.press("Backspace");


  await page.waitForTimeout(5000); // wait to see result
});
