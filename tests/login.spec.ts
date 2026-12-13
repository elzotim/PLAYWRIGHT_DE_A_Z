import { test, expect } from '@playwright/test';
import { LoginPage } from '../LesObjet/LoginPage';
import { DashboardPage } from '../LesObjet/DashboardPage';

const VALID_USERNAME = 'Admin';
const VALID_PASSWORD = 'admin123';
const INVALID_USERNAME = 'FakeUser';
const INVALID_PASSWORD = 'wrongpass';

test.describe('OrangeHRM Login Scenarios', () => {
  test('Valid Login', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);
    await loginPage.goto();
    await loginPage.login(VALID_USERNAME, VALID_PASSWORD);
    await expect(await dashboardPage.isAtDashboard()).toBeTruthy();
    await dashboardPage.logout();
    await expect(page).toHaveURL(/auth\/login/);
  });

  test('Invalid Login', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(INVALID_USERNAME, INVALID_PASSWORD);
    await expect(await loginPage.getErrorMessage()).toContain('Invalid credentials');
  });
}); 