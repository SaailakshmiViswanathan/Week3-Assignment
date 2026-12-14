import {test, expect} from '@playwright/test'

test ('PVR Cinemas booking', async ({page}) => {

    await page.goto('https://www.pvrcinemas.com/')
    await page.locator('//div[@class="date-show"]/span[text()="Cinema"]').click()
    await page.getByRole('button', {name:"Select Cinema"}).click()
    await page.locator('//li[@class="p-dropdown-item"]/span[text()="INOX Luxe Phoenix Market City, Velachery  (formerly Jazz Cinemas)Chennai"]').click()
    await page.locator('//li[@class="p-dropdown-item"]/span[contains(text(),"Tomorrow")]').click()
    await page.locator("//li/span[text()='MR BHAARATH']").click();
    await page.locator("//li/span/span[contains(text(),'03:50 PM')]").click();
    await page.getByRole('button', {name:"Submit"}).click()
    await page.getByRole('button', {name:"Accept"}).click()
    await page.locator('//div[@class="seat-flow-custom-scroll"]/tr[6]/td[9]').click()
    await page.locator('//div[@class="seat-flow-custom-scroll"]/tr[6]/td[10]').click()
    await page.getByRole('button', {name:"Proceed"}).click()

    let total = await page.locator('//h6[text()="Grand Total"]').innerText()

    let amount = await page.locator('//h6[text()="Grand Total"]/following-sibling::h6/span').innerText()

    console.log(total +" "+ amount);
    



    ////div[@class='seat-flow-custom-scroll']/tr[7]/td[7]/span[text()='18']




})