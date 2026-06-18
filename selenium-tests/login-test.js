const { Builder, By, until } = require("selenium-webdriver");
const fs = require("fs");

async function loginTest() {
    let driver = await new Builder().forBrowser("chrome").build();

    try {
        // Open login page
        await driver.get("https://the-internet.herokuapp.com/login");

        // Enter username
        await driver.findElement(By.id("username"))
            .sendKeys("tomsmith");

        // Enter password
        await driver.findElement(By.id("password"))
            .sendKeys("SuperSecretPassword!");

        // Click login button
        await driver.findElement(
            By.css("button[type='submit']")
        ).click();

        // Wait for success message
        const successMessage = await driver.wait(
            until.elementLocated(By.css(".flash.success")),
            5000
        );

        const messageText = await successMessage.getText();

        // Verify login
        if (messageText.includes("You logged into a secure area!")) {
            console.log("Login successful");
        }

        // Capture screenshot
        const screenshot = await driver.takeScreenshot();

        fs.writeFileSync(
            "../screenshots/login-success.png",
            screenshot,
            "base64"
        );

    } catch (error) {
        console.error(error);
    } finally {
        await driver.quit();
    }
}

loginTest();



