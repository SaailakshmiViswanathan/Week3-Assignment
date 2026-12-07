import {test, expect} from "@playwright/test"

test ("create a Lead - TestLeaf", async ({page}) => {

    //1. Navigate to the URL: http://leaftaps.com/opentaps/control/main

    await page.goto("https://leaftaps.com/opentaps/control/main")

    //2. Enter the username as Demosalesmanager

    await page.locator('//input[@id="username"]').fill('Demosalesmanager')

    //3. Enter the password as crmsfa

    await page.locator('//input[@id="password"]').fill('crmsfa')

    //4. Click the Login button

    await page.getByRole('button', {name:"Login"}).click()

    //5. Click CRM/SFA

    await page.locator('//div[contains(@class,"crmsfa")]').click()

    //6. Click Leads

    await page.locator('//a[@href="/crmsfa/control/leadsMain"]').click()

    await page.locator('//div[@id="ext-gen533"]').click()

    //7. Click Create Lead

    await page.getByRole('link', {name:"Create Lead"}).click()

    //8. Fill the Company Name

    await page.locator('(//input[@name="companyName"])[2]').fill('Testleaf')

    //9. Fill the First Name

    await page.locator('//input[@id="createLeadForm_firstNameLocal"]').fill('Saai')

    //10. Fill the Last Name

    await page.locator('//input[@id="createLeadForm_lastNameLocal"]').fill('V')

    //11. Fill the Salutation

    await page.locator('//input[@id="createLeadForm_personalTitle"]').fill('Mrs')

    //12. Fill the Title

    await page.locator('//input[@name="generalProfTitle"]').fill('QA')

    //13. Fill the Annual Revenue

    await page.locator('//input[@id="createLeadForm_annualRevenue"]').fill('123456')

    //14. Fill the Department

    await page.locator('//span[text()="Department"]/following::input[@id="createLeadForm_departmentName"]').fill('ECE')

    //15. Fill the Phone Number

    await page.locator('//input[@id="createLeadForm_primaryPhoneNumber"]').fill('1234567890')

    //16. Click Create Lead button -- need assistance as the button is not getting clicked, tried various xpath also.

    await page.locator('//input[@id="ext-gen725"]').scrollIntoViewIfNeeded({ timeout:60000 });

    await page.locator('//input[@id="ext-gen725"]').click()

})