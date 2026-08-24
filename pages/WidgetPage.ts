import {Page, Locator} from '@playwright/test';
import {BasePage} from './BasePage';

export class WidgetPage extends BasePage{
    readonly newsletterInput: Locator;
    readonly acceptTermsInput: Locator;
    readonly proInput: Locator;
    readonly dropdownInput: Locator;
    
    constructor(page: Page){
        super(page);
        this.newsletterInput = page.getByLabel('Subscribe to newsletter');
        this.acceptTermsInput = page.getByLabel('Accept terms');
        this.proInput = page.getByRole('radio', {name: 'Pro'});
        this.dropdownInput = page.getByLabel('Country');
        
    }

    async goto(){
        await super.goto('/widgets.html');
    }
    async subscribe(){
        await this.newsletterInput.check();
    }

    async acceptTerms(){
        await this.acceptTermsInput.check();
    }

    async selectProPlan(){
        await this.proInput.check();
    }

    async chooseCountry(code: string){
        await this.dropdownInput.selectOption(code);
    }
}