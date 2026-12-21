
import { test, expect } from '@playwright/test';

test('Verify SauceDemo application title', async ({ page }) => {

    await page.goto('/');

    await expect(page).toHaveTitle('Swag Labs');

});

test('Verify username field', async ({ page }) => {

    await page.goto('/');

    await expect(
        page.locator('[data-test="username"]')
    ).toBeVisible();

});

test('Verify password field', async ({ page }) => {

    await page.goto('/');

    await expect(
        page.locator('[data-test="password"]')
    ).toBeVisible();

});


//Verify retries, screenshots and videos
test('Verify failure screenshot and video', async ({ page }) => {

    await page.goto('/');

    // Intentionally failing assertion
    await expect(
        page.locator('#invalid-element')
    ).toBeVisible();

});
