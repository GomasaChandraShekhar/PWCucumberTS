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
  await expect.soft(poManager.pageObjects.successMessage).toBeVisible();
  await expect.soft(poManager.pageObjects.signOutButton).toBeVisible();
});

Then('User should be in dashboard page', { timeout: 10000 }, async function () {
  await poManager.loginPage.signOut();
  await expect.soft(poManager.pageObjects.userEmail).toBeVisible();
});


Then('User should see error message', async function () {
  
  
});




