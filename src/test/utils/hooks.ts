import { BeforeAll, AfterAll, Before, After, BeforeStep, AfterStep, Status } from '@cucumber/cucumber';
import { chromium, type Browser, type BrowserContext, type Page } from '@playwright/test';
import { world } from './pageFixture';

let browser: Browser;
let context: BrowserContext;
// let page: Page;

BeforeAll(async function () {
    browser = await chromium.launch({ headless: false });
});

AfterAll(async function () {
    await browser.close();
});

Before(async function () {
    context = await browser.newContext();
    // page = await context.newPage();
    world.page = await context.newPage();
});

After(async function (scenario) {
    // Automatically attach screenshots to Allure Report on failure
    if (scenario.result?.status === Status.FAILED) {
        const image = await world.page.screenshot();
        this.attach(image, "image/png");
    }
    await world.page.close();
    await context.close();
});

// BeforeStep(async function () {
//     console.log("BeforeStep");
// });

// AfterStep(async function(){
//     console.log("AfterStep");
// });
