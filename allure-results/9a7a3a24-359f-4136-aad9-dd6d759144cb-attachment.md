# Test info

- Name: verify Application Title
- Location: C:\Users\Ashutosh Mishra\Desktop\playwright with js\tests\google.spec.js:4:1

# Error details

```
Error: Timed out 5000ms waiting for expect(locator).toHaveTitle(expected)

Locator: locator(':root')
Expected string: "yahoo"
Received string: "Google"
Call log:
  - expect.toHaveTitle with timeout 5000ms
  - waiting for locator(':root')
    8 × locator resolved to <html itemscope="" lang="en-IN" itemtype="http://schema.org/WebPage">…</html>
      - unexpected value "Google"

    at C:\Users\Ashutosh Mishra\Desktop\playwright with js\tests\google.spec.js:12:22
```

# Page snapshot

```yaml
- navigation:
  - link "About":
    - /url: https://about.google/?fg=1&utm_source=google-IN&utm_medium=referral&utm_campaign=hp-header
  - link "Store":
    - /url: https://store.google.com/IN?utm_source=hp_header&utm_medium=google_ooo&utm_campaign=GS100042&hl=en-IN
  - link "Gmail":
    - /url: https://mail.google.com/mail/&ogbl
  - link "Search for Images":
    - /url: https://www.google.com/imghp?hl=en&ogbl
    - text: Images
  - button "Google apps":
    - img
  - link "Sign in":
    - /url: https://accounts.google.com/ServiceLogin?hl=en&passive=true&continue=https://www.google.com/%3Fgws_rd%3Dssl&ec=futura_exp_og_so_72776762_e
- img
- search:
  - img
  - combobox "Search"
  - button "Search by voice":
    - img
  - button "Search by image":
    - img
  - button "Google Search"
  - button "I'm Feeling Lucky"
- img
- text: Google Gemini,
- link "help me code an app based on the drawing you see"
- text: "Google offered in:"
- link "हिन्दी":
  - /url: https://www.google.com/setprefs?sig=0_vo1XZCMSpX9FomHFXvfoWJ0ahzA%3D&hl=hi&source=homepage&sa=X&ved=0ahUKEwi56a3h_-ONAxVASGcHHdy8CQ0Q2ZgBCBc
- link "বাংলা":
  - /url: https://www.google.com/setprefs?sig=0_vo1XZCMSpX9FomHFXvfoWJ0ahzA%3D&hl=bn&source=homepage&sa=X&ved=0ahUKEwi56a3h_-ONAxVASGcHHdy8CQ0Q2ZgBCBg
- link "తెలుగు":
  - /url: https://www.google.com/setprefs?sig=0_vo1XZCMSpX9FomHFXvfoWJ0ahzA%3D&hl=te&source=homepage&sa=X&ved=0ahUKEwi56a3h_-ONAxVASGcHHdy8CQ0Q2ZgBCBk
- link "मराठी":
  - /url: https://www.google.com/setprefs?sig=0_vo1XZCMSpX9FomHFXvfoWJ0ahzA%3D&hl=mr&source=homepage&sa=X&ved=0ahUKEwi56a3h_-ONAxVASGcHHdy8CQ0Q2ZgBCBo
- link "தமிழ்":
  - /url: https://www.google.com/setprefs?sig=0_vo1XZCMSpX9FomHFXvfoWJ0ahzA%3D&hl=ta&source=homepage&sa=X&ved=0ahUKEwi56a3h_-ONAxVASGcHHdy8CQ0Q2ZgBCBs
- link "ગુજરાતી":
  - /url: https://www.google.com/setprefs?sig=0_vo1XZCMSpX9FomHFXvfoWJ0ahzA%3D&hl=gu&source=homepage&sa=X&ved=0ahUKEwi56a3h_-ONAxVASGcHHdy8CQ0Q2ZgBCBw
- link "ಕನ್ನಡ":
  - /url: https://www.google.com/setprefs?sig=0_vo1XZCMSpX9FomHFXvfoWJ0ahzA%3D&hl=kn&source=homepage&sa=X&ved=0ahUKEwi56a3h_-ONAxVASGcHHdy8CQ0Q2ZgBCB0
- link "മലയാളം":
  - /url: https://www.google.com/setprefs?sig=0_vo1XZCMSpX9FomHFXvfoWJ0ahzA%3D&hl=ml&source=homepage&sa=X&ved=0ahUKEwi56a3h_-ONAxVASGcHHdy8CQ0Q2ZgBCB4
- link "ਪੰਜਾਬੀ":
  - /url: https://www.google.com/setprefs?sig=0_vo1XZCMSpX9FomHFXvfoWJ0ahzA%3D&hl=pa&source=homepage&sa=X&ved=0ahUKEwi56a3h_-ONAxVASGcHHdy8CQ0Q2ZgBCB8
- contentinfo:
  - text: India
  - link "Advertising":
    - /url: https://www.google.com/intl/en_in/ads/?subid=ww-ww-et-g-awa-a-g_hpafoot1_1!o2&utm_source=google.com&utm_medium=referral&utm_campaign=google_hpafooter&fg=1
  - link "Business":
    - /url: https://www.google.com/services/?subid=ww-ww-et-g-awa-a-g_hpbfoot1_1!o2&utm_source=google.com&utm_medium=referral&utm_campaign=google_hpbfooter&fg=1
  - link "How Search works":
    - /url: https://google.com/search/howsearchworks/?fg=1
  - link "Privacy":
    - /url: https://policies.google.com/privacy?hl=en-IN&fg=1
  - link "Terms":
    - /url: https://policies.google.com/terms?hl=en-IN&fg=1
  - button "Settings"
- dialog "Sign in to Google":
  - text: Sign in to Google Get the most from your Google account
  - button "Stay signed out"
  - button "Sign in"
```

# Test source

```ts
   1 | const { test, expect } = require("@playwright/test");
   2 |
   3 | // First test block
   4 | test("verify Application Title", async function ({ page }) {
   5 |   await page.goto("http://google.com");
   6 |   const url = await page.url();
   7 |   console.log("title is " + url);
   8 |
   9 |   const title = await page.title()
  10 |   console.log("titile is " + title)
  11 |
> 12 |   await expect(page).toHaveTitle("yahoo")
     |                      ^ Error: Timed out 5000ms waiting for expect(locator).toHaveTitle(expected)
  13 | });
  14 |
```