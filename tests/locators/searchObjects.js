export default class SearchObject{
    constructor(page){
        this.page = page;
        this.searchIcon = page.locator("//a[@class='search-icon']");
        this.searchInput = page.locator("//input[@placeholder='Search']");
    }

    searchedResult(searchedText){
        return this.page.locator(`(//a/span[contains(text(),'${searchedText}')])[1]`);
    }
}