import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import PageObjectManager from '../pages/PageObjectManager';


let url: string = 'https://rahulshettyacademy.com/client/#/auth/login';

let poManager: PageObjectManager;

Given('User is in login page', { timeout: 10000 }, async function () {
  poManager = new PageObjectManager();
  await poManager.loginPage.goto(url);
});

When('User login using {string} and {string}', { timeout: 10000 }, async function (email, password) {
  await poManager.loginPage.login(email, password);
  await expect.soft(poManager.pageObjects.successOrErrorMessage).toBeVisible();
});

Then('User should be in dashboard page', { timeout: 10000 }, async function () {
  await poManager.loginPage.verifysignOutButtonVisible();
    await poManager.loginPage.signOut();
  await poManager.loginPage.verifyloginButtonVisible();
});

Then('User should see error message', { timeout: 10000 }, async function () {
    await expect.soft(poManager.pageObjects.successOrErrorMessage).toBeVisible();
    await expect.soft(poManager.pageObjects.loginBtn).toBeVisible();
});

Then('Verify login status using {string}', { timeout: 10000 }, async function (status) {
    await poManager.loginPage.verifyLoginStatus(status);
});
