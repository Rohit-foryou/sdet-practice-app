import {test, expect} from '@playwright/test';

const USERNAME = 'tomsmith';
const PASSWORD = 'SuperSecretPassword!';

test.beforeEach(async({request})=>{
    await request.post('/api/request');
})

test('Product created via API appears in UI', async({request, page})=>{
    const loginResponse = await request.post('/api/login', {
        data: {username: USERNAME, password: PASSWORD},
    })
    const {token} = await loginResponse.json();

    await request.post('/api/products',{
        headers: {Authorization: `Bearer ${token}`},
        data: {name:'Hybrid Gadget', price: 5000, category: 'electronics'},
    })

    await page.goto('/products.html');
    await expect(page.getByText('Hybrid Gadget')).toBeVisible();

})
