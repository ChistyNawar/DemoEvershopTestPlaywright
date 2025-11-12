import SearchObject from "../locators/searchObjects";
export default class Search{
    constructor(page){
        this.page = page;
        this.locator = new SearchObject(page);
    }

    async clickSearchIcon(){
        await this.locator.searchIcon.click();
    }

    async enterSearchedText(searchedText) {
        await this.locator.searchInput.fill(searchedText);
        await this.locator.searchInput.press("Enter");
    }

    getSearchedResult(searchedText){
        return this.page.locator(`a:has-text("${searchedText}")`).first();
    }
}