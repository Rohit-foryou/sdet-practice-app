import {test, expect} from '@playwright/test';
test('shows empty state when no products', async({page})=>{
    await page.route('**/api/products', async(route)=>{
        await route.fulfill({
            status: 200,
            contentType: 'applicatiopn/json',
            body: JSON.stringify([]),
        })
    })

    await page.goto('/products.html');
    await expect(page.getByRole('row')).toHaveCount(1);
})