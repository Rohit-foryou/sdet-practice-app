import {Page, Locator, expect} from "@playwright/test"

export class LoginPage{
    readonly page: Page;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly successMessage: Locator;
    readonly failureMessage: Locator;

    constructor(page: Page){
        this.page = page;
        this.usernameInput = page.getByLabel('Username');
        this.passwordInput = page.getByLabel('Password');
        this.loginButton = page.getByRole('button', {name: 'Log in'});
        this.successMessage = page.getByText('You logged into a secure area!');
        this.failureMessage = page.getByText('Your username or password is invalid!');
    }

    async goto(){
        await this.page.goto('/login.html');
    }

    async login(username: string, password: string){
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
    
    async assertLoginSuccess(){
        await expect(this.successMessage).toBeVisible();
    }

    async assertLoginFailure(){
        await expect(this.failureMessage).toBeVisible();
    }
}