# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cart.spec.ts >> Cart Page Tests >> should remove item from cart
- Location: tests\cart.spec.ts:47:7

# Error details

```
Error: Product "Sauce Labs Backpack" not found in cart
```

# Page snapshot

```yaml
- generic [ref=f2e3]:
  - generic [ref=f2e4]:
    - banner [ref=f2e5]:
      - generic [ref=f2e6]:
        - generic:
          - generic:
            - generic [ref=f2e7]:
              - button "Open Menu" [ref=f2e8] [cursor=pointer]
              - img "Open Menu" [ref=f2e9]
            - generic [aria-hidden] [ref=f2e10]:
              - navigation [ref=f2e12]:
                - button [ref=f2e13] [cursor=pointer]: All Items
                - button [ref=f2e14] [cursor=pointer]: Dynamic Catalog
                - link [ref=f2e16] [cursor=pointer]:
                  - /url: https://saucelabs.com/
                  - text: About
                - button [ref=f2e17] [cursor=pointer]: Logout
                - button [ref=f2e18] [cursor=pointer]: Reset App State
              - button [ref=f2e20] [cursor=pointer]: Close Menu
        - generic [ref=f2e22]: Swag Labs
        - button "Cart, 2 items" [ref=f2e25]:
          - generic [ref=f2e26]: "2"
      - generic [ref=f2e27]: Your Cart
    - main [ref=f2e29]:
      - generic [ref=f2e30]:
        - generic [ref=f2e31]:
          - generic [ref=f2e32]: QTY
          - generic [ref=f2e33]: Description
          - generic [ref=f2e34]:
            - generic [ref=f2e35]: "1"
            - generic [ref=f2e36]:
              - button "View details for Sauce Labs Backpack" [ref=f2e37] [cursor=pointer]:
                - generic [ref=f2e38]: Sauce Labs Backpack
              - generic [ref=f2e39]: carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.
              - generic [ref=f2e40]:
                - generic [ref=f2e41]: $29.99
                - button "Remove" [ref=f2e42] [cursor=pointer]
          - generic [ref=f2e43]:
            - generic [ref=f2e44]: "1"
            - generic [ref=f2e45]:
              - button "View details for Sauce Labs Bike Light" [ref=f2e46] [cursor=pointer]:
                - generic [ref=f2e47]: Sauce Labs Bike Light
              - generic [ref=f2e48]: A red light isn't the desired state in testing but it sure helps when riding your bike at night. Water-resistant with 3 lighting modes, 1 AAA battery included.
              - generic [ref=f2e49]:
                - generic [ref=f2e50]: $9.99
                - button "Remove" [ref=f2e51] [cursor=pointer]
        - generic [ref=f2e52]:
          - button "Continue Shopping" [ref=f2e53] [cursor=pointer]
          - button "Checkout" [ref=f2e54] [cursor=pointer]
  - contentinfo [ref=f2e55]:
    - list [ref=f2e56]:
      - listitem [ref=f2e57]:
        - link "X" [ref=f2e58] [cursor=pointer]:
          - /url: https://x.com/saucelabs
      - listitem [ref=f2e59]:
        - link "Facebook" [ref=f2e60] [cursor=pointer]:
          - /url: https://www.facebook.com/saucelabs
      - listitem [ref=f2e61]:
        - link "LinkedIn" [ref=f2e62] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/sauce-labs/
    - generic [ref=f2e63]: © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy
```

# Test source

```ts
  1  | import { Page } from '@playwright/test';
  2  | import { BasePage } from './BasePage';
  3  | 
  4  | export class CartPage extends BasePage {
  5  |   async goto(): Promise<void> {
  6  |     await this.page.goto('https://www.saucedemo.com/cart.html');
  7  |   }
  8  | 
  9  |   async getCartItems(): Promise<number> {
  10 |     // Count cart rows - each row has a Remove button
  11 |     return this.page.locator('button:has-text("Remove")').count();
  12 |   }
  13 | 
  14 |   async getCartItemNames(): Promise<string[]> {
  15 |     // Find all product names by looking for the item rows
  16 |     // The product name is typically in a div with text before the description
  17 |     const cartItems = this.page.locator('div[data-test*="cart-item"]');
  18 |     const count = await cartItems.count();
  19 |     const names: string[] = [];
  20 |     
  21 |     for (let i = 0; i < count; i++) {
  22 |       // Look for text that contains a product name (not QTY, Description, or price)
  23 |       const item = cartItems.nth(i);
  24 |       const text = await item.textContent();
  25 |       
  26 |       if (text) {
  27 |         const lines = text.split('\n').map(l => l.trim()).filter(l => l && l.length > 0);
  28 |         // Find the product name - it should be one of the first non-trivial lines
  29 |         for (const line of lines) {
  30 |           // Skip QTY, Description, prices, and Remove button text
  31 |           if (line !== 'QTY' && line !== 'Description' && line !== 'Remove' && 
  32 |               !line.startsWith('$') && !line.match(/^\d+\.\d{2}$/)) {
  33 |             names.push(line);
  34 |             break;
  35 |           }
  36 |         }
  37 |       }
  38 |     }
  39 |     return names;
  40 |   }
  41 | 
  42 |   async getCartTotal(): Promise<string> {
  43 |     const total = await this.page.locator('text=/Total/i').textContent();
  44 |     return total || '';
  45 |   }
  46 | 
  47 |   async removeItem(productName: string): Promise<void> {
  48 |     // Find the cart item that contains the product name
  49 |     const cartItems = this.page.locator('div[data-test*="cart-item"]');
  50 |     const count = await cartItems.count();
  51 |     
  52 |     for (let i = 0; i < count; i++) {
  53 |       const item = cartItems.nth(i);
  54 |       const text = await item.textContent();
  55 |       
  56 |       if (text?.includes(productName)) {
  57 |         // Found the item, now click the Remove button
  58 |         await item.locator('button:has-text("Remove")').click();
  59 |         return;
  60 |       }
  61 |     }
> 62 |     throw new Error(`Product "${productName}" not found in cart`);
     |           ^ Error: Product "Sauce Labs Backpack" not found in cart
  63 |   }
  64 | 
  65 |   async isCartEmpty(): Promise<boolean> {
  66 |     return (await this.getCartItems()) === 0;
  67 |   }
  68 | 
  69 |   async clickCheckout(): Promise<void> {
  70 |     await this.page.getByRole('button', { name: /checkout/i }).click();
  71 |   }
  72 | 
  73 |   async clickContinueShopping(): Promise<void> {
  74 |     await this.page.getByRole('button', { name: /continue shopping/i }).click();
  75 |   }
  76 | }
  77 | 
```