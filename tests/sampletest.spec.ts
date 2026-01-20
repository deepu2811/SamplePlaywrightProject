import {expect, test} from '@playwright/test';

test('sample Test', async({page}) => {
        await page.goto('https://testautomationpractice.blogspot.com/');
        const title = await page.title();
        console.log("Title of the page is: " + title);
        expect(title).toBe('Automation Testing Practice');
        await page.locator('#name').fill('Testone');
        await page.getByRole('textbox',{name:'Enter EMail'}).fill('testone@gmail.com');
        await page.locator('#phone').fill('99623422233');        
        await page.locator('#textarea').fill('This is testone from testautomation practice blogspot');
        await page.locator('#male').check();
        await page.locator('#sunday').click();
        await page.locator('#country').selectOption('australia');
        await page.locator('#colors').selectOption(['green','white','green']);
        await page.waitForTimeout(3000);
});