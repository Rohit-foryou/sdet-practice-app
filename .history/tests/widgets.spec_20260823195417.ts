// import {expect, test} from '@playwright/test'

// test.describe('Widgets test', ()=>{
//     test.beforeEach(async ({page})=>{
//         await page.goto('/widgets.html');
//     })

    

//     test('Suscribed to newsletter', async({page})=>{
//         await page.getByLabel('Subscribe to newsletter').check();
//         await expect(page.getByLabel('Subscribe to newsletter')).toBeChecked();
//     })

//     test('Accept terms', async ({page})=>{
//         await page.getByLabel('Accept terms').check();
//         await expect(page.getByLabel('Accept terms')).toBeChecked();
//     })

//     test('Pro', async({page})=>{
//         await page.getByRole('radio', {name: 'Pro'}).check();
//         await expect(page.getByRole('radio',{name: 'Pro'})).toBeChecked();
//     })

//     test('Dropdown', async({page})=>{
//         await page.getByLabel('Country').selectOption('in');
//         await expect(page.getByLabel('Country')).toHaveValue('in');
//     })

//     test('Hover', async({page})=>{
//         await page.getByRole('button', {name: 'Hover me'}).hover();
//         await expect(page.getByText("Hidden menu item")).toBeVisible();
//     })

//     test('upload', async({page})=>{
//         await page.getByLabel('Upload a File').setInputFiles('package.json');
//         await expect(page.getByText('Selected: package.json')).toBeVisible();
//     })

//     test('confirm the dialog box', async({page})=>{
//         page.on('dialog', async(dialog)=>{
//             await dialog.accept();
//         })

//         await page.getByRole('button', {name: 'Show confirm dialog'}).click();
//         await expect(page.getByText('You Clicked OK')).toBeVisible();
//     })

//     test('dismiss the dialog box', async({page})=>{
//         page.on('dialog', async(dialog)=>{
//             await dialog.dismiss();
//         })

//         await page.getByRole('button', {name: 'Show confirm dialog'}).click();
//         await expect(page.getByText('You clicked Cancel'));
//     })

//     test('opens home in new tab', async({page, context})=>{
//         const pagePromise = context.waitForEvent('page');

//         await page.getByRole('link', {name: 'Open home in a new tab'}).click();

//         const newPage = await pagePromise;

//         await expect(newPage).toHaveTitle(/SDET Practice App/);
//         await expect(newPage).toHaveURL(/index/);
//     })
// })

import {test, expect} from '@playwright/test';
import {WidgetPage} from '../pages/WidgetPage';

test.describe('login', ()=>{
    test('Newsletter checked', async ({page})=>{
        const widgetPage = new WidgetPage(page);
        await widgetPage.goto();
        await widgetPage.subscribe();
        await expect(widgetPage.newsletterInput).toBeChecked();
    })

    test('Accept terms checked', async({page})=>{
        const widgetPage = new WidgetPage(page);
        await widgetPage.goto();
        await widgetPage.acceptTerms();
        await expect(widgetPage.acceptTermsInput).toBeChecked();
    })

    test('Select Pro Plan', async({page})=>{
        const widgetPage = new WidgetPage(page);
        await widgetPage.goto();
        await widgetPage.selectProPlan();
        await expect(widgetPage.proInput).toBeChecked();
    })

    test('Select dropdown option', async({page})=>{
        const widgetPage = new WidgetPage(page);
        await widgetPage.goto();
        await widgetPage.chooseCountry('in');
        await expect(widgetPage.dropdownInput).toHaveValue('Iin');
    })

})