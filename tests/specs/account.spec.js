import Account from "../pages/account";
import {expect, test} from "@playwright/test";
import { generateRandomEmail } from "../../Utilities/helper";

let email = "";

test.describe.configure({mode: "serial"})
test.describe("Evershop site Account test suite", () => {
    let account, page, context;

    // test.beforeEach(async ({page}) => {
    //     account = new Account(page);
    //     await page.goto("https://demo.evershop.io/")
    // })

    test.beforeAll(async({browser})=>{
        context = await browser.newContext();
        page = await context.newPage();
        account = new Account(page);
        await page.goto("/");
    })

    test("Succesfully completed registration with valid information", async() => {
        await account.clickAccountIcon();
        await account.clickCreateAccount();
        await page.waitForTimeout(2000);
        await account.enterFullName("Test Name");
        await page.waitForTimeout(2000);
        email = generateRandomEmail();
        await account.enterEmail(email);
        await page.waitForTimeout(2000);
        await account.enterPassword("password1234");
        await account.clickButtonSignUp();

    })

    test("Successfully logged out of Evershop", async() => {
        await page.waitForTimeout(2000);
        await account.clickAccountIcon();
        //await page.pause();
        await account.clickLogout();
    })

    test("Succesfully logged in with valid information", async() => {
        await account.clickAccountIcon();

        await page.waitForTimeout(2000);
        await account.enterEmail(email);
        await account.enterPassword("password1234");
        await account.clickButtonSignIn();
        await page.waitForTimeout(5000);
        await account.clickAccountIcon();
        await account.clickLogout();

    })

    
})