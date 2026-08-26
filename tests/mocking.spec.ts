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

test('handles API error gracefully @mock', async({page})=>{
    await page.route('**/api/products', async(route)=>{
        await route.fulfill({
            status: 500,
            contentType: 'application/json',
            body: JSON.stringify({error: 'Server error'}),
        });
    });

    await page.goto('/products.html');

    await expect(page.getByText('Wireless Mouse')).not.toBeVisible();
})