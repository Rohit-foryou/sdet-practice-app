import {test, expect} from '@playwright/test';
import {WidgetPage} from '../pages/WidgetPage';

test.describe('Widget', ()=>{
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
        await expect(widgetPage.dropdownInput).toHaveValue('in');
    })

})