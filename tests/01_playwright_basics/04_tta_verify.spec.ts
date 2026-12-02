import {test,expect} from '@playwright/test';

test('Verify testing academy url works',async({page})=>{
    await page.goto('https://sdet.live');
});