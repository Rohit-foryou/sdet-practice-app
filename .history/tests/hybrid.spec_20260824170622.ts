import {test, expect} from '@playwright/test';

const USERNAME = 'tomsmith';
const PASSWORD = 'SuperSecretPassword!';
const productName = `Hybrid Gadget ${Date.now()}`;

test.beforeEach(async({request})=>{
    await request.post('/api/reset');
})

test('Product created via API appears in UI', async({request, page})=>{
    const loginResponse = await request.post('/api/login', {
        data: {username: USERNAME, password: PASSWORD},
    })
    const {token} = await loginResponse.json();

    await request.post('/api/products',{
        headers: {Authorization: `Bearer ${token}`},
        data: {name:productName, price: 5000, category: 'electronics'},
    })

    await page.goto('/products.html');
    await expect(page.getByText(productName)).toBeVisible();

})

test.afterEach(async({request})=>{
    await request.post('/api/reset');
})
