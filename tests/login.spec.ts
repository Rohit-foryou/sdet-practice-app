import {test} from '../fixtures/test-fixtures';

test('Log in woth valid cred @smoke', async ({loginPage})=>{
    await loginPage.login('tomsmith', 'SuperSecretPassword!');
    await loginPage.assertLoginSuccess();
})