const {test} = require("@playwright/test")

test("face book login ", async ({page})=>{

    await page.goto("https://www.facebook.com/")

})