import {test,expect} from '@playwright/test';

test('authenticated user can see the secure area message', async({authenticatedPage})=>{
    await expect(authenticatedPage.getByText('You logged into a secure area!')).toBeVisible();
});