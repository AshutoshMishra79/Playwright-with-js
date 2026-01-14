const { test, expect } = require("@playwright/test");

test("dropdown test", async function ({ page }) {
  await page.goto("https://freelance-learn-automation.vercel.app/signup");

  await page.locator("#state").selectOption({ label: "Goa" });

  await page.waitForTimeout(3000);

  await page.locator("#state").selectOption({ value: "Himanchal Pradesh" });

  await page.waitForTimeout(4000);

  await page.locator("state").selectOption({ index: 4 });

  await page.waitForTimeout(5000);

  /* const value =  await page.locator("#state").textContent()

 console.log("All dropdown value"+  value)

 //ye normal or simple way check krne ka ki ye value exists karti hai ki nahi 
 

 await expect(value.includes("Kerala")).toBeTruthy()

*/

  //ye 2nd  or simple way check krne ka ki ye value exists karti hai ki nahi  lopp ke use se

  let state = await page.$("#state");

  let allElement = await state.$$("option");

  let ddStatus = false;

  for (let i = 0; i < allElement.length; i++) {
    let element = allElement[i];

    let value = await element.textContent();

    console.log("value from dropdown using for loop" + value);

    if (value.includes("Rajasthan")) {
      ddStatus = true;
      break;
    }

  }
  await expect(ddStatus).toBeTruthy();



  //how to select multiple option 

  await page.locator("#hobbies").selectOption(['playing' , 'swimming'])

    await page.waitForTimeout(5000);

});


