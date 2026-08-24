import {test, expect} from '@playwright/test';

test('gets the product list', async ({request})=>{
    const response = await request.get('/api/products');
    expect(response.status()).toBe(200);
})

test('product list returns the seeded products', async({request})=>{
    const response = await request.get('/api/products');
    expect(response.status()).toBe(200);

    const products = await response.json();
    expect(products.length).toBe(4);

    const names = products.map((p:any)=> p.name);
    expect(names).toContain('Wireless Mouse');
})