import {test, expect} from '@playwright/test'

test.describe('Login', ()=>{
    test.beforeEach(async ({page})=>{
        await page.goto('/');
    })

    test('has correct title', async ({page})=>{
        await expect(page).toHaveTitle(/SDET Practice App/);
    })

    test('has login link and will be redirected to login page', async({page})=>{
        await page.getByRole('navigation').getByRole('link', {name: 'Login'}).click();
        await expect(page).toHaveTitle(/Login/);
    })

    
})