const { test } = require('@playwright/test');

test('Create Employee', async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

    await page.fill('input[name="username"]', 'Admin')
    await page.fill('input[name="password"]', 'admin123')

    await page.click('button[type="submit"]')

    await page.click('text=PIM')

    await page.click('text=Add Employee')

    await page.fill('input[name="firstName"]', 'John')
    await page.fill('input[name="lastName"]', 'Tester')

    await page.click('button[type="submit"]')

    test('Search Employee', async ({ page }) => {

        await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

        await page.fill('input[name="username"]', 'Admin')
        await page.fill('input[name="password"]', 'admin123')

        await page.click('button[type="submit"]')

        await page.click('text=PIM')

        await page.fill('(//input[@placeholder="Type for hints..."])[1]', 'John')

        await page.click('button[type="submit"]')
        test('Search Employee', async ({ page }) => {

            await page.goto('https://opensource-demo.orangehrmlive.com');

            await page.fill('input[name="username"]', 'Admin');
            await page.fill('input[name="password"]', 'admin123');

            await page.click('button[type="submit"]');

            await page.click('text=PIM');

            await page.fill('(//input[@placeholder="Type for hints..."])[1]', 'John');

            await page.click('button[type="submit"]');

        });
    })
})