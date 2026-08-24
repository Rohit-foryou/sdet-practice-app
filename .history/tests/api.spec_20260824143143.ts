import {test, expect} from '@playwright/test';

test('gets the product list', async ({request})=>{
    const response = await request.get('/api/products');
    expect(response.status()).toBe(200);
})