import {test as setup, expect} from '@playwright/test';

const authFile = 'playwright/.auth/user.json';

setup('authenticate', async({page})=>{
    await page.goto('/login.html');
    await page.getByLabel('Username').fill('tomsmith');
    await page.getByLabel('Password').fill('SuperSecretPassword!');
    await page.getByRole('button', {name: 'Log in'}).click();
    await expect(page.getByText('You logged into a secure area!')).toBeVisible();  // ← wait for real success

    await page.context().storageState({path: authFile});
})