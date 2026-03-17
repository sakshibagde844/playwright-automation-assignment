const { test, expect } = require('@playwright/test');

test('Login Test', async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    await page.fill('input[name="username"]', 'Admin');
    await page.fill('input[name="password"]', 'admin123');

    await page.click('button[type="submit"]');

    await expect(page).toHaveURL(/dashboard/);

});