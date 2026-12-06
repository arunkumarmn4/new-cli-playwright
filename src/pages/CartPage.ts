import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  async goto(): Promise<void> {
    await this.page.goto('https://www.saucedemo.com/cart.html');
  }

  async getCartItems(): Promise<number> {
    // Count cart rows - each row has a Remove button
    return this.page.locator('button:has-text("Remove")').count();
  }

  async getCartItemNames(): Promise<string[]> {
    // Find all product names by looking for the item rows
    // The product name is typically in a div with text before the description
    const cartItems = this.page.locator('div[data-test*="cart-item"]');
    const count = await cartItems.count();
    const names: string[] = [];
    
    for (let i = 0; i < count; i++) {
      // Look for text that contains a product name (not QTY, Description, or price)
      const item = cartItems.nth(i);
      const text = await item.textContent();
      
      if (text) {
        const lines = text.split('\n').map(l => l.trim()).filter(l => l && l.length > 0);
        // Find the product name - it should be one of the first non-trivial lines
        for (const line of lines) {
          // Skip QTY, Description, prices, and Remove button text
          if (line !== 'QTY' && line !== 'Description' && line !== 'Remove' && 
              !line.startsWith('$') && !line.match(/^\d+\.\d{2}$/)) {
            names.push(line);
            break;
          }
        }
      }
    }
    return names;
  }

  async getCartTotal(): Promise<string> {
    const total = await this.page.locator('text=/Total/i').textContent();
    return total || '';
  }

  async removeItem(productName: string): Promise<void> {
    // Find the cart item that contains the product name
    const cartItems = this.page.locator('div[data-test*="cart-item"]');
    const count = await cartItems.count();
    
    for (let i = 0; i < count; i++) {
      const item = cartItems.nth(i);
      const text = await item.textContent();
      
      if (text?.includes(productName)) {
        // Found the item, now click the Remove button
        await item.locator('button:has-text("Remove")').click();
        return;
      }
    }
    throw new Error(`Product "${productName}" not found in cart`);
  }

  async isCartEmpty(): Promise<boolean> {
    return (await this.getCartItems()) === 0;
  }

  async clickCheckout(): Promise<void> {
    await this.page.getByRole('button', { name: /checkout/i }).click();
  }

  async clickContinueShopping(): Promise<void> {
    await this.page.getByRole('button', { name: /continue shopping/i }).click();
  }
}
