const {test , expect} = require("@playwright/test")

test("Verify Upload file" , async function ({page}) {
    
 
    await page.goto("https://the-internet.herokuapp.com/upload")

    // await page.locator("#file-upload").setInputFiles("C:/Users/Ashutosh Mishra/Desktop/javascript/car.png");
    await page.locator("#file-upload").setInputFiles("./upload/image1.png");


    await page.locator("#file-submit").click()

     await expect(page).toHaveURL(/upload/)

    await page.waitForTimeout(3000)
})