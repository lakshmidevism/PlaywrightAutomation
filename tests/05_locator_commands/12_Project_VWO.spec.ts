import {test,expect, Locator} from '@playwright/test';

test('Verify the error message in wingify', async({page})=>{
    await page.goto('https://app.wingify.com/#/login');
    let userName:Locator = page.locator('#login-username');
    await userName.fill('abcd');
    let password:Locator = page.locator('#login-password')
    password.fill('abcd');
    page.locator('#js-login-btn').click();
    await page.waitForTimeout(3000);
    let errorMessage = await page.locator('#js-notification-box-msg').textContent();
    await page.waitForTimeout(3000);
    expect(errorMessage).toContain('Your email, password, IP address or location did not match');
})