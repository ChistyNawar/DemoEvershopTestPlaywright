import AccountObject from "../locators/accountObjects";

export default class Account {
    constructor(page) {
        this.page = page;
        this.locator = new AccountObject(page);
    }

    async clickAccountIcon(){
        await this.page.waitForTimeout(2000);
        await this.locator.accountIcon.click();
    }

    async clickCreateAccount(){
        await this.locator.createAccountLink.click();
    }

    async enterFullName(fullname){
        await this.locator.fullName.click();
        await this.page.waitForTimeout(2000);
        await this.locator.fullName.type(fullname);
    }
    
    async enterEmail(email){
        //await this.locator.email.click();
        await this.page.waitForTimeout(2000);
        await this.locator.email.type(email);
    }

    async enterPassword(password){
        await this.locator.password.type(password);
    }

    async clickButtonSignUp() {
        await this.locator.buttonSignUp.click();
    }

    async clickButtonSignIn(){
        await this.locator.buttonSignIn.click();
    }

    async clickLogout(){
        //await this.locator.logout.waitFor({ state: 'visible' });
        await this.locator.logout.click();
    }

}