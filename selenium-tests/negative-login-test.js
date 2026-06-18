const { Builder, By, until } = require("selenium-webdriver");

async function negativeLoginTest() {
    let driver = await new Builder().forBrowser("chrome").build();

    try {
        // Navigate to login page
        await driver.get("https://the-internet.herokuapp.com/login");

        // Enter invalid username
        await driver.findElement(By.id("username"))
            .sendKeys("invalidUser");

        // Enter invalid password
        await driver.findElement(By.id("password"))
            .sendKeys("invalidPassword");

        // Click Login button
        await driver.findElement(
            By.css("button[type='submit']")
        ).click();

        // Wait for error message
        const errorMessage = await driver.wait(
            until.elementLocated(By.css(".flash.error")),
            5000
        );

        const messageText = await errorMessage.getText();

        // Verify error message
        if (messageText.includes("Your username is invalid!")) {
            console.log("Negative login test passed");
        } else {
            console.log("Negative login test failed");
        }

    } catch (error) {
        console.error(error);
    } finally {
        await driver.quit();
    }
}

negativeLoginTest();