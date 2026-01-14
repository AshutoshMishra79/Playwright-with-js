const { test, expect } = require('@playwright/test');


// First test block
test("my first test", async function ({ page }) {
  expect(12).toBe(12)
});

// Second test block
//it will test because we use skip 
test.skip("my second test", async function ({ page }) {
expect(100).toBe(101)
});

// Third test block
test("my third test", async function ({ page }) {
expect(2.0).toBe(2.0)
});

//only is used for run specific test 
// test.only("my fourth test",async function ({page}) {
//     expect("Ashutosh").toContain("Ashutosh")
// })
