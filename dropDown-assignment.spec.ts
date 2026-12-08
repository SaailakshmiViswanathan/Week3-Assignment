import {test} from '@playwright/test'

test('Drop Down Values', async ({page}) => {

    //1. Launch the Telerik Contact Page.

    await page.goto('https://www.telerik.com/contact')

    //3. Select the first dropdown option, General Inquiries, using Value.

    await page.locator('#Dropdown-1').selectOption({value:"General Inquiries"})

    //4. Select the second dropdown option, DevCraft, using Label.
    
    await page.locator('#Dropdown-2').first().selectOption({label:"DevCraft"})

    //5. Select the third dropdown option, Afghanistan, using Index.

    await page.locator('#Country-1').first().selectOption({index:2})    

    await page.waitForTimeout(2000)

})

//Note : please assist how to scroll the page and see the selected country option