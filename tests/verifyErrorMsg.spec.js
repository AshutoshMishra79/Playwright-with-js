const {test, expect} = require("@playwright/test")


test("Verify Error Message",async function ({page}) {
    
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    await page.getByPlaceholder("Username").fill("Admin")

    await page.getByPlaceholder("Password").fill("Admin1234")

    await page.getByRole('button', { name: 'Login' }).click();


    const errorMessage =   await page.getByText("Invalid credentials").textContent()

  console.log(errorMessage)
})