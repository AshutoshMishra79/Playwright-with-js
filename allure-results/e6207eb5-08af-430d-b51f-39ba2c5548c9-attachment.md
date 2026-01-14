# Test info

- Name: revision
- Location: C:\Users\Ashutosh Mishra\Desktop\playwright with js\tests\practice.spec.js:4:1

# Error details

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('Rachel Green')

    at C:\Users\Ashutosh Mishra\Desktop\playwright with js\tests\practice.spec.js:18:38
```

# Page snapshot

```yaml
- complementary:
  - navigation "Sidepanel":
    - link "client brand banner":
      - /url: https://www.orangehrm.com/
      - img "client brand banner"
    - textbox "Search"
    - button ""
    - separator
    - list:
      - listitem:
        - link "Admin":
          - /url: /web/index.php/admin/viewAdminModule
      - listitem:
        - link "PIM":
          - /url: /web/index.php/pim/viewPimModule
      - listitem:
        - link "Leave":
          - /url: /web/index.php/leave/viewLeaveModule
      - listitem:
        - link "Time":
          - /url: /web/index.php/time/viewTimeModule
      - listitem:
        - link "Recruitment":
          - /url: /web/index.php/recruitment/viewRecruitmentModule
      - listitem:
        - link "My Info":
          - /url: /web/index.php/pim/viewMyDetails
      - listitem:
        - link "Performance":
          - /url: /web/index.php/performance/viewPerformanceModule
      - listitem:
        - link "Dashboard":
          - /url: /web/index.php/dashboard/index
      - listitem:
        - link "Directory":
          - /url: /web/index.php/directory/viewDirectory
      - listitem:
        - link "Maintenance":
          - /url: /web/index.php/maintenance/viewMaintenanceModule
      - listitem:
        - link "Claim":
          - /url: /web/index.php/claim/viewClaimModule
          - img
          - text: Claim
      - listitem:
        - link "Buzz":
          - /url: /web/index.php/buzz/viewBuzz
- banner:
  - heading "Claim" [level=6]
  - link "Upgrade":
    - /url: https://orangehrm.com/open-source/upgrade-to-advanced
    - button "Upgrade"
  - list:
    - listitem:
      - img "profile picture"
      - paragraph: Balancha Admin
      - text: 
      - menu:
        - listitem:
          - menuitem "About"
        - listitem:
          - menuitem "Support"
        - listitem:
          - menuitem "Change Password"
        - listitem:
          - menuitem "Logout"
  - navigation "Topbar Menu":
    - list:
      - listitem: Configuration 
      - listitem:
        - link "Submit Claim":
          - /url: "#"
      - listitem:
        - link "My Claims":
          - /url: "#"
      - listitem:
        - link "Employee Claims":
          - /url: "#"
      - listitem:
        - link "Assign Claim":
          - /url: "#"
      - button ""
- heading "Employee Claims" [level=5]
- button ""
- separator
- text: Employee Name
- textbox "Type for hints..."
- text: Reference Id
- textbox "Type for hints..."
- text: Event Name -- Select --  Status -- Select --  From Date
- textbox "yyyy-dd-mm"
- text:  To Date
- textbox "yyyy-dd-mm"
- text:  Include Current Employees Only 
- separator
- button "Reset"
- button "Search"
- button " Assign Claim"
- separator
- text: (3) Records Found
- table:
  - rowgroup:
    - row "Reference Id  Employee Name  Event Name  Description Currency Submitted Date  Status  Amount Actions":
      - columnheader "Reference Id "
      - columnheader "Employee Name "
      - columnheader "Event Name "
      - columnheader "Description"
      - columnheader "Currency"
      - columnheader "Submitted Date "
      - columnheader "Status "
      - columnheader "Amount"
      - columnheader "Actions"
  - rowgroup:
    - row "202307180000003 Balancha Admin Travel Allowance Algerian Dinar 2023-18-07 Submitted 7,300.32 View Details":
      - cell "202307180000003"
      - cell "Balancha Admin"
      - cell "Travel Allowance"
      - cell
      - cell "Algerian Dinar"
      - cell "2023-18-07"
      - cell "Submitted"
      - cell "7,300.32"
      - cell "View Details":
        - button "View Details"
    - row "202307180000002 Balancha Admin Medical Reimbursement Canadian Dollar 2023-18-07 Submitted 1,250.12 View Details":
      - cell "202307180000002"
      - cell "Balancha Admin"
      - cell "Medical Reimbursement"
      - cell
      - cell "Canadian Dollar"
      - cell "2023-18-07"
      - cell "Submitted"
      - cell "1,250.12"
      - cell "View Details":
        - button "View Details"
    - row "202307180000001 Balancha Admin Accommodation Afghanistan Afghani Initiated 0.00 View Details":
      - cell "202307180000001"
      - cell "Balancha Admin"
      - cell "Accommodation"
      - cell
      - cell "Afghanistan Afghani"
      - cell
      - cell "Initiated"
      - cell "0.00"
      - cell "View Details":
        - button "View Details"
- paragraph: OrangeHRM OS 5.7
- paragraph:
  - text: © 2005 - 2025
  - link "OrangeHRM, Inc":
    - /url: http://www.orangehrm.com
  - text: . All rights reserved.
```

# Test source

```ts
   1 | const { test, expect } = require("@playwright/test");
   2 |
   3 |
   4 | test("revision", async function({ page }) {
   5 |   await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
   6 |
   7 |   await page.getByPlaceholder("Username").fill("Admin");
   8 |   await page.getByPlaceholder("Password").fill("admin123");
   9 |
  10 |   await page.getByRole("button", { name: "Login" }).click();
  11 |
  12 |   // Optional: Assert login success
  13 |  await expect(page).toHaveURL(/dashboard/)
  14 |
  15 |
  16 |  await page.getByText("Claim").click()
  17 |
> 18 |   await page.locator("Rachel Green").click()
     |                                      ^ Error: locator.click: Test timeout of 30000ms exceeded.
  19 |
  20 |  await page.locator("Logout").click()
  21 |
  22 |  await expect(page).toHaveURL(/login/)
  23 |
  24 |  await page.waitForTimeout(3000)
  25 | });
  26 |
  27 | // revision daily playwright and explore more
  28 | //npx playwright test ./tests/practice.spec.js --headed
  29 |
```