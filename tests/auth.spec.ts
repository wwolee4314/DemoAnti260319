import { test, expect } from '@playwright/test';

test.describe('Authentication Flows', () => {

  test('Valid login redirects to dashboard', async ({ page }) => {
    // Navigate to local dev server login page
    await page.goto('/login');
    
    // Check header exists
    await expect(page.getByText('Welcome Back')).toBeVisible();
    
    // Fill the Shadcn input fields
    await page.getByLabel('Email').fill('test@example.com');
    await page.getByLabel('Password').fill('password123');
    
    // Submit form
    await page.getByRole('button', { name: "Sign In" }).click();

    // Verify loading state changes to routing
    await expect(page).toHaveURL(/\/dashboard/, { timeout: 4000 });
    
    // Verify dashboard displays success
    await expect(page.locator('h1')).toContainText('Dashboard');
  });

  test('Valid signup redirects to dashboard', async ({ page }) => {
    // Navigate to local dev server signup page
    await page.goto('/signup');
    
    // Check header exists
    await expect(page.getByText('Create an Account')).toBeVisible();
    
    // Fill the Shadcn input fields
    await page.getByLabel('Email').fill('newuser@example.com');
    await page.getByLabel(/^Password$/).fill('strongpassword!');
    await page.getByLabel('Confirm Password').fill('strongpassword!');
    
    // Submit form
    await page.getByRole('button', { name: "Sign Up" }).click();

    // Verify routing 
    await expect(page).toHaveURL(/\/dashboard/, { timeout: 4000 });
    
    // Verify dashboard displays success
    await expect(page.locator('h1')).toContainText('Dashboard');
  });

});
