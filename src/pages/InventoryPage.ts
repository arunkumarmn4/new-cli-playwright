import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class InventoryPage extends BasePage {
  async goto(): Promise<void> {
    await this.page.goto('https://www.saucedemo.com/inventory.html');
  }

  async isLoaded(): Promise<boolean> {
    try {
      await this.page.locator('[data-test="inventory-item"]').first().waitFor({ timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }

  async getProductCount(): Promise<number> {
    const products = this.page.locator('[data-test="inventory-item"]');
    return products.count();
  }

  async getProductNames(): Promise<string[]> {
    const products = this.page.locator('[data-test="inventory-item-name"]');
    const count = await products.count();
    const names: string[] = [];
    for (let i = 0; i < count; i++) {
      const name = await products.nth(i).textContent();
      if (name) names.push(name.trim());
    }
    return names;
  }

  async isProductsVisible(): Promise<boolean> {
    const count = await this.getProductCount();
    return count > 0;
  }

  async addProductToCart(productName: string): Promise<void> {
    const products = this.page.locator('[data-test="inventory-item"]');
    const count = await products.count();
    for (let i = 0; i < count; i++) {
      const name = await products.nth(i).locator('[data-test="inventory-item-name"]').textContent();
      if (name?.trim() === productName) {
        await products.nth(i).locator('button').click();
        return;
      }
    }
    throw new Error(`Product "${productName}" not found`);
  }

  async addProductToCartByIndex(index: number): Promise<void> {
    const products = this.page.locator('[data-test="inventory-item"]');
    await products.nth(index).locator('button').click();
  }

  async getCartCount(): Promise<number> {
    const badge = this.page.locator('[data-test="shopping-cart-badge"]');
    const count = await badge.textContent();
    return count ? parseInt(count) : 0;
  }

  async logout(): Promise<void> {
    await this.page.getByRole('button', { name: /menu/i }).click();
    await this.page.getByRole('link', { name: /logout/i }).click();
  }
}
