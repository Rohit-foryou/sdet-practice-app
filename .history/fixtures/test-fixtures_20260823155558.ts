import {test as base} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';
import {Page} from '@playwright/test';

type MyFixtures={
    loginPage: LoginPage;
    authenticatedPage: Page;
}

export const test = base.extend<MyFixtures>({
    loginPage: async({page}, use)=>{
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await use(loginPage);
    };

    authenticatedPage: async({page, loginPage}, use)=>{
        await loginPage.login('tomsmith', 'SuperSecretPassword!');
        await loginPage.assertLoginSuccess();
        await use(page);
    }
})

export const expect = test.expect;