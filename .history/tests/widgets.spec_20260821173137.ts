import {expect, test} from '@playwright/test'

test.describe('Widgets test', ()=>{
    test.beforeEach(async ({page})=>{
        await page.goto('/widgets.html');
    })

    

    test('Suscribed to newsletter', async({page})=>{
        await page.getByLabel('Subscribe to newsletter').check();
        await expect(page.getByLabel('Subscribe to newsletter')).toBeChecked();
    })

    test('Accept terms', async ({page})=>{
        await page.getByLabel('Accept terms').check();
        await expect(page.getByLabel('Accept Terms')).toBeChecked();
    })
})