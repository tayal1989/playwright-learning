import {chromium, expect, test, type Browser, type Locator, type Page} from "@playwright/test";

test('Register account', async() => {
    const browser:Browser = await chromium.launch({headless:false});
    const page:Page = await browser.newPage();
    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/");

    const registerLink:Locator = page.locator("//a[@class='list-group-item' and text()='Register']");
    await registerLink.click();
    const registerPageTitle:string = await page.title();
    expect(registerPageTitle).toEqual("Register Account");

    const firstName:Locator = page.locator("//input[@id='input-firstname']");
    const lastName:Locator = page.locator("//input[@id='input-lastname']");
    const email:Locator = page.locator("//input[@id='input-email']");
    const telephone:Locator = page.locator("//input[@id='input-telephone']");
    const password:Locator = page.locator("//input[@id='input-password']");
    const confirmPassword:Locator = page.locator("//input[@id='input-confirm']");
    const subscribe:Locator = page.locator("//label[normalize-space()='Yes']");
    const privacyPolicy:Locator = page.locator("//input[@name='agree']");
    const continueButton:Locator = page.locator("//input[@value='Continue']");
    const accountCreatedMessage:Locator = page.locator("//h1[normalize-space()='Your Account Has Been Created!']");

    await firstName.fill("Ram");
    await lastName.fill("Agarwal");
    await email.fill("ram.agarwal.03@gmail.com");
    await telephone.fill("7712345678");
    await password.fill("Ram@1357");
    await confirmPassword.fill("Ram@1357");
    await subscribe.click();
    await privacyPolicy.click();
    await page.screenshot({path: 'Filled-Registered-Form.png'});
    
    await continueButton.click();
    const verifyAccountCreatedMessage = await accountCreatedMessage.innerText();
    console.log("Form Registration Message : ", verifyAccountCreatedMessage);
    await page.screenshot({path: 'Registration-Successful.png'});
    expect(verifyAccountCreatedMessage).toEqual("Your Account Has Been Created!");

    await browser.close();
})