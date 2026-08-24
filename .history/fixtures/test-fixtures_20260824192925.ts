import {test as base} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';
import {Page} from '@playwright/test';

type MyFixtures={
    loginPage: LoginPage;
    authenticatedPage: Page;
    authToken: string;
}

export const test = base.extend<MyFixtures>({
    loginPage: async({page}, use)=>{
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await use(loginPage);
    },

    authenticatedPage: async({page, loginPage}, use)=>{
        await loginPage.login('tomsmith', 'SuperSecretPassword!');
        await loginPage.assertLoginSuccess();
        await use(page);
    },

    authToken: async({request}, use)=>{
        const res = await request.post('/api/login', {
            data: {username: 'tomsmith', password: 'SuperSecretPassword!'},
        });
        const {token} = await res.json();
        await use(token);
    }
})

export const expect = test.expect;