import {expect, test} from '@playwright/test'

test.describe('Widgets test', ()=>{
    test.beforeEach(async ({page})=>{
        await page.goto('/');
    })

    test('has widget and will be redirected to Widgets', async ({page})=>{
        await page.getByRole('navigation').getByRole('link', {name: 'Widgets'}).click();
    })

    test('Suscribed to newsletter', async({page})=>{
        await page.getByLabel('Subscribe to newsletter').check();
        await expect(page.getByLabel('Subscribe to newsletter')).toBeChecked();
    })

    test('Accept terms', async ({page})=>{
        await page.getByLabel('Accept terms').check();
        await expect(page.getByLabel('AgreeTerms')).toBeChecked();
    })
})