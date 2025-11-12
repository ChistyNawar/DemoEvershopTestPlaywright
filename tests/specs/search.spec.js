import Search from "../pages/search";
import {test, expect} from "@playwright/test";

const searchedText = "Nike air";
test.describe.serial("Evershop search functionalities", () => {
    let search, page, context;

    test.beforeAll(async ({browser}) => {
        context = await browser.newContext();
        page = await context.newPage();
        search = new Search(page);
        await page.goto("/");
    });

    test("Successfully search and verify with valid product name", async() => {
        await search.clickSearchIcon();
        await search.enterSearchedText(searchedText);
        await expect(search.getSearchedResult(searchedText)).toBeVisible();
    })
})