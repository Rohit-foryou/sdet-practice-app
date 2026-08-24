// import {test, expect} from '@playwright/test'

// test.describe('Login', ()=>{
//     test.beforeEach(async ({page})=>{
//         await page.goto('/');
//     })

//     test('has correct title', async ({page})=>{
//         await expect(page).toHaveTitle(/SDET Practice App/);
//     })

//     test('has login link and will be redirected to login page', async({page})=>{
//         await page.getByRole('navigation').getByRole('link', {name: 'Login'}).click();
//         await expect(page).toHaveTitle(/Login/);
//     })

//     test('fill form and submit it', async({page})=>{
//         await page.goto('/login.html');
//         await page.getByLabel('Username').fill('tomsmith');
//         await page.getByLabel('Password').fill('SuperSecretPassword!');
//         await page.getByRole('button', {name: 'Log in'}).click();
//         await expect(page.getByText('You logged into a secure area!')).toBeVisible();
//     })
// })


// //Using POM Structure
// import { test } from '@playwright/test';
// import { LoginPage } from '../pages/LoginPage';

// test.describe('Login', () => {

//   test('logs in with valid credentials', async ({ page }) => {
//     const loginPage = new LoginPage(page);
//     await loginPage.goto();
//     await loginPage.login('tomsmith', 'SuperSecretPassword!');
//     await loginPage.assertLoginSuccess();
//   });

//   test('shows error with invalid credentials', async ({ page }) => {
//     const loginPage = new LoginPage(page);
//     await loginPage.goto();
//     await loginPage.login('wrong', 'wrong');
//     await loginPage.assertLoginFailure();
//   });

// });


import {test} from '../fixtures/test-fixtures';

test('Log in woth valid cred @smoke', async ({loginPage})=>{
    await loginPage.login('tomsmith', 'SuperSecretPassword!');
    await loginPage.assertLoginSuccess();
})