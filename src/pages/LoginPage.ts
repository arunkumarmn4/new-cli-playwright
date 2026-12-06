import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  async goto(): Promise<void> {
    await this.page.goto('https://www.saucedemo.com');
  }

  async fillUsername(username: string): Promise<void> {
    await this.page.getByTestId('username').fill(username);
  }

  async fillPassword(password: string): Promise<void> {
    await this.page.getByTestId('password').fill(password);
  }

  async clickLogin(): Promise<void> {
    await this.page.getByTestId('login-button').click();
  }

  async login(username: string, password: string): Promise<void> {
    await this.fillUsername(username);
    await this.fillPassword(password);
    await this.clickLogin();
  }

  async getErrorMessage(): Promise<string> {
    return this.page.locator('[data-test="error"]').textContent() || '';
  }

  async isErrorDisplayed(): Promise<boolean> {
    return this.page.locator('[data-test="error"]').isVisible();
  }
}
