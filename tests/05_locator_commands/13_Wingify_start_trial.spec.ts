import {test,expect} from '@playwright/test';

test('verify start trial error', async({page}) => {
    await page.goto("https://app.wingify.com/#/login");
    page.getByText('Start a free trial').click();
     page.waitForTimeout(3000);
    let emailInput = page.getByPlaceholder("name@yourcompany.com");
    page.waitForTimeout(3000);
    await emailInput.fill('abcd');
   let errorMessage = await page.getByText('The email address you entered is incorrect.').textContent();
   expect(errorMessage).toContain('The email address you entered is incorrect.');
})