import {test, expect} from '@playwright/test';
const USERNAME = 'tomsmith';
const PASSWORD = 'SuperSecretPassword!';

test.beforeEach(async({request})=>{
    await request.post('/api/reset');
})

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

test('create a product with valid token', async({request})=>{
    const loginResponse = await request.post('/api/login', {
        data: {username : USERNAME, password: PASSWORD},
    })

    expect(loginResponse.status()).toBe(200);
    const {token} = await loginResponse.json();

    const createResponse = await request.post('/api/products', {
        headers:{Authorization: `Bearer ${token}`},
        data: {name: 'Webcam', price: 2000, category: 'electronics'},
    })
    expect(createResponse.status()).toBe(201);

    const created = await createResponse.json();
    expect(created.name).toBe('Webcam');
    expect(created.id).toBeGreaterThan(0);

})

test('Create a test with no token', async({request})=>{
    const loginResponse = await request.post('/api/login', {
        data: {username: USERNAME, password: PASSWORD},   
    })

    expect(loginResponse.status()).toBe(200);

    const createdResponse = await request.post('/api/products',{
        data: {name: 'Webcam', price: 2000, category: 'electronics'},
    })
    expect(createdResponse.status()).toBe(401);
})

test('Update using PUT', async({request})=>{

    const loginResponse = await request.post('/api/login', {
        data: {username: USERNAME, password: PASSWORD},
    })

    const {token} = await loginResponse.json();
    const response = await request.put('/api/products/1', {
        headers: {Authorization: `Bearer ${token}`},
        data: {name: 'Updated Mouse', price: 1000}
    });
    expect(response.status()).toBe(200);
})

test('Delete using DELETE', async({request})=>{
    const loginResponse = await request.post('/api/login',{
        data: {username: USERNAME, password: PASSWORD},
    })

    const {token} = await loginResponse.json();
    const response = await request.delete('/api/products/1',{
        headers: {Authorization: `Bearer ${token}`},
    });
    expect(response.status()).toBe(204);
})