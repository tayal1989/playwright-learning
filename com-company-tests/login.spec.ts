import {expect, test, type Browser, type Locator, type Page } from "@playwright/test";
import { chromium } from "playwright";


test('login test', async() => {
    const browser:Browser = await chromium.launch({headless:false});
    const page:Page = await browser.newPage();
    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/login");

    const emailId:Locator = page.locator("//input[@id='input-email']");
    const password:Locator = page.locator("//input[@id='input-password']");
    const loginButton:Locator = page.locator("//input[@value='Login']");

    await emailId.fill("tayal1989@gmail.com");
    await password.fill("Zupee@123");
    await loginButton.click();

    const title = await page.title();
    console.log("Title of the page is : ", title);

    await page.screenshot({path: 'homepage.png'});
    expect(title).toEqual("My Account");

    await page.waitForTimeout(5000);

    await browser.close();
})