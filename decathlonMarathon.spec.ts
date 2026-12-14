import {test, expect} from '@playwright/test'

test ('Decathlon', async ({page}) => {
    await page.goto('https://www.decathlon.in/')
    await expect(page.getByLabel('Decathlon Home')).toBeVisible()
    await page.waitForTimeout(3000)
    await page.locator('//input[@type="search"]').fill('Shoes')
    await page.locator('(//span[text()="Shoes"])[1]').click()
    await expect(page.getByText('Shoes', {exact:true})).toBeVisible()
    await page.locator('//span[text()="Sport"]').click()
    await page.locator('//span[text()="Running"]').click()
    await page.locator('//span[text()="Gender"]').click()
    await page.locator('(//span[text()="Women"])[2]').click()
    await page.locator('//span[text()="Size"]').click()
    await page.locator('(//span[text()="5"])[1]').click()
    await page.locator('//span[text()="Most relevant"]').click()
    await page.getByRole('option', {name:"Highest discount "}).click()
    await page.getByAltText("Women Running Grip Foam Cushion Shoes, Kiprun Jogflow 190.1 - White").click()
    await page.locator('(//span[text()="5"])[1]').click()
    await page.locator('//span[text()="Add to cart"]').click()
    await page.getByRole('button', {name:"Go to cart"}).click()
    await expect(page.getByText('Women Running Grip Foam Cushion Shoes, Kiprun Jogflow 190.1 - White', {exact: true})).toBeVisible()


})
