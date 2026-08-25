import {test, expect} from '@playwright/test'

test('login page looks correct @visual', async({page})=>{
    await page.goto('/login.html');
    await expect(page).toHaveScreenshot('login-page.png');
})