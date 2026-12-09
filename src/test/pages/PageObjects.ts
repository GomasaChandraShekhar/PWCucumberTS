import { world } from "../utils/pageFixture";

export default class PageObjects {

    readonly userEmail = world.page.locator('input#userEmail');
    readonly userPassword = world.page.locator('input#userPassword');
    readonly loginBtn = world.page.locator('input#login');
    readonly signOutButton = world.page.locator('.fa-sign-out');
    readonly successOrErrorMessage = world.page.locator('div#toast-container');
    readonly prodCards = world.page.locator('div.card-body');
    readonly addToCartBtn = world.page.getByText(' Add To Cart');


}

