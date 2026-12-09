import { expect } from '@playwright/test';
import PageObjects from "./PageObjects";
import { world } from '../utils/pageFixture';


export default class LoginPage extends PageObjects {

    async goto(url: string) {
        await world.page.goto(url);
        await world.page.waitForLoadState('domcontentloaded');
    }

    async login(email: string, password: string) {
        await this.userEmail.fill(email);
        await this.userPassword.fill(password);
        await this.loginBtn.click();
    }

    async signOut() {
        await this.signOutButton.click();
    }

    async verifysignOutButtonVisible() {
        await expect.soft(this.signOutButton).toBeVisible();
    }

    async verifyloginButtonVisible() {
        await expect.soft(this.loginBtn).toBeVisible();
    }

    async verifyLoginStatus(status: string) {
        if (status === "valid") {
                await expect.soft(this.successOrErrorMessage).toBeVisible();
                await this.verifysignOutButtonVisible();
        } else if (status === "invalid") {
                await expect.soft(this.successOrErrorMessage).toBeVisible();
                await this.verifyloginButtonVisible();
        } else {
                console.log("Invalid status provided. Please use 'valid' or 'invalid'.");
        }
    }

}