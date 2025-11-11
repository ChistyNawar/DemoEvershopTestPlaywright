export default class AccountObject{
    constructor(page){
        this.page = page;
        this.accountIcon = page.locator("//a[contains(@href, 'account')]");
        //this.accountIconAfterLogin = page.locator("//a[@href='https://demo.evershop.io/account']");
        this.createAccountLink = page.locator("//a[contains(@href, 'register')]");
        this.fullName = page.getByPlaceholder('Full Name');
        this.email = page.getByPlaceholder('Email');
        this.password = page.getByPlaceholder('Password');
        this.buttonSignUp = page.locator("//button[contains(.,'SIGN UP')]");
        this.buttonSignIn = page.locator("//button[contains(.,'SIGN IN')]");
        this.logout = page.locator("//a[@class='text-interactive' and contains(text(), 'Logout')]");
    }
}