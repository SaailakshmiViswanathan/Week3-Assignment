import {test} from "@playwright/test"

test('learn select dropdown',async ({page}) => {

    await page.goto("https://leaftaps.com/opentaps/control/main")

    await page.locator('//input[@id="username"]').fill('democsr2')

    await page.locator('//input[@id="password"]').fill('crmsfa')

    await page.getByRole('button', {name:"Login"}).click()

    await page.locator('//div[contains(@class,"crmsfa")]').click()

    await page.locator('//a[@href="/crmsfa/control/leadsMain"]').click()

    await page.getByText('Leads', {exact:true}).click()

    await page.getByRole('link', {name:"Create Lead"}).click()

    await page.locator('#createLeadForm_industryEnumId').selectOption({index:2})

    let dd = page.locator('#createLeadForm_industryEnumId > option')

    let count =await dd.count()

    await page.waitForTimeout(2000)

    console.log(count);

    for(let i=0;i<count;i++){

    let ddOptions= await dd.nth(i).textContent()
    console.log(ddOptions);
    }
    
    })