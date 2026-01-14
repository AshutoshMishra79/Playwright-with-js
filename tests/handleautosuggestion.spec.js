const {test , expect} = require("@playwright/test")

test("handle auto suggestion in playwright" , async({page})=>{


    await page.goto("https://www.google.com/")

    await page.locator("#APjFqb").fill("dangerour river")

    


})