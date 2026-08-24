import {test, expect} from '../fixtures/test-fixtures';

const USERNAME = 'tomsmith';
const PASSWORD = 'SuperSecretPassword!';
const productName = `Hybrid Gadget ${Date.now()}`;


test('Product created via API appears in UI', async({request, page, authToken})=>{
    await request.post('/api/products',{
        headers: {Authorization: `Bearer ${authToken}`},
        data: {name:productName, price: 5000, category: 'electronics'},
    })

    await page.goto('/products.html');
    await expect(page.getByText(productName)).toBeVisible();

})



