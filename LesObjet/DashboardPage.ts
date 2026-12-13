import { Page, Locator } from '@playwright/test';

export class DashboardPage {
  readonly page: Page;
  readonly pimMenu: Locator;
  readonly userDropdown: Locator;
  readonly logoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pimMenu = page.locator('a.oxd-main-menu-item span:has-text("PIM")');
    this.userDropdown = page.locator('span.oxd-userdropdown-tab');
    this.logoutButton = page.locator('a[href="/web/index.php/auth/logout"]');
  }

  async isAtDashboard() {
    return await this.pimMenu.isVisible();
  }

  async logout() {
    await this.userDropdown.click();
    await this.logoutButton.click();
  }
} 