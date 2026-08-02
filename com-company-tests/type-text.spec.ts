import {expect, test, type Browser, type Locator, type Page } from "@playwright/test";
import { chromium } from "playwright";


test('typing text in a URL', async() => {
    let textBoxAssignmentUrl = "https://dev3318.d2yeycqtrs1v4f.amplifyapp.com/assignments/textbox.html";

    const browser:Browser = await chromium.launch({headless:false});
    const page:Page = await browser.newPage();
    await page.goto(textBoxAssignmentUrl);

    const enterYourName:Locator = page.getByLabel('Enter your name:');
    const enterYourNameField:Locator = page.getByRole('textbox', { name: 'Enter your name:' });

    let expectedPageTitle:string = "Text Box Assignment";
    let name:string = "Vishal Agarwal";

    const title = await page.title();
    console.log("Title of the page is : ", title);

    await expect(title).toEqual(expectedPageTitle);
    await expect(enterYourName).toBeVisible();
    await enterYourNameField.fill(name);
    await page.waitForTimeout(5000);

    await page.screenshot({path: 'text-box-assignment.png'});

    await browser.close();
})