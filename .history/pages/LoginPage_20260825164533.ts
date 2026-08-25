import {Page, Locator, expect, test} from "@playwright/test"
import {BasePage} from './BasePage';

export class LoginPage extends BasePage{
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly successMessage: Locator;
    readonly failureMessage: Locator;

    constructor(page: Page){
        super(page);
        this.usernameInput = page.getByLabel('Username');
        this.passwordInput = page.getByLabel('Password');
        this.loginButton = page.getByRole('button', {name: 'Log in'});
        this.successMessage = page.getByText('You logged into a secure area!');
        this.failureMessage = page.getByText('Your username or password is invalid!');
    }

    async goto(){
        await super.goto('/login.html');
    }

    async login(username: string, password: string){
        await test.step('Login', async()=>{
            await this.usernameInput.fill(username);
            await this.passwordInput.fill(password);
            await this.loginButton.click();
        })
    }
    
    async assertLoginSuccess(){
        await expect(this.successMessage).toBeVisible();
    }

    async assertLoginFailure(){
        await expect(this.failureMessage).toBeVisible();
    }
}