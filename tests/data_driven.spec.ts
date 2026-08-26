import { test } from '../fixtures/test-fixtures';   // ✅ your extended test with loginPage
import loginCases from './data/login_cases.json';

for(const data of loginCases){
    test(`login: ${data.username} should ${data.shouldSucceed ? 'succeed': 'fail'}`, async({loginPage})=>{
        await loginPage.login(data.username, data.password);

        if(data.shouldSucceed){
            await loginPage.assertLoginSuccess();
        }
        else{
            await loginPage.assertLoginFailure();
        }
    })
}