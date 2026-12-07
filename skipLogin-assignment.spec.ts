import {test, expect} from "@playwright/test"


// Save the authentication state to playwright/.auth/user.json.
test.use(
    {
        storageState:("playwright/.auth/user.json")
    }
)

test ("skip Login", async ({page}) => {

    // Create a test that skips the login page.

    await page.goto("https://leaftaps.com/opentaps/control/login")

    // Navigate to CRM/SFA and validate the URL or title.

    await expect(page.locator('//div[contains(@class,"crmsfa")]')).toBeVisible()

    console.log(page.url());
    

        })
//Comments : I have added storage state in playwright.config.ts to use the saved storage state. 
//  Please correct me if I am wrong or skipped anything