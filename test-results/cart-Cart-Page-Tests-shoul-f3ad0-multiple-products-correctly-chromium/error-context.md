# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cart.spec.ts >> Cart Page Tests >> should display multiple products correctly
- Location: tests\cart.spec.ts:99:7

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 3
Received: 0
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
        - button "Cart, 3 items" [ref=f2e25]:
          - generic [ref=f2e26]: "3"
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
            - generic [ref=f2e53]: "1"
            - generic [ref=f2e54]:
              - button "View details for Sauce Labs Bolt T-Shirt" [ref=f2e55] [cursor=pointer]:
                - generic [ref=f2e56]: Sauce Labs Bolt T-Shirt
              - generic [ref=f2e57]: Get your testing superhero on with the Sauce Labs bolt T-shirt. From American Apparel, 100% ringspun combed cotton, heather gray with red bolt.
              - generic [ref=f2e58]:
                - generic [ref=f2e59]: $15.99
                - button "Remove" [ref=f2e60] [cursor=pointer]
        - generic [ref=f2e61]:
          - button "Continue Shopping" [ref=f2e62] [cursor=pointer]
          - button "Checkout" [ref=f2e63] [cursor=pointer]
  - contentinfo [ref=f2e64]:
    - list [ref=f2e65]:
      - listitem [ref=f2e66]:
        - link "X" [ref=f2e67] [cursor=pointer]:
          - /url: https://x.com/saucelabs
      - listitem [ref=f2e68]:
        - link "Facebook" [ref=f2e69] [cursor=pointer]:
          - /url: https://www.facebook.com/saucelabs
      - listitem [ref=f2e70]:
        - link "LinkedIn" [ref=f2e71] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/sauce-labs/
    - generic [ref=f2e72]: © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy
```

# Test source

```ts
  13  |     inventoryPage = new InventoryPage(page);
  14  |     cartPage = new CartPage(page);
  15  | 
  16  |     // Login before each test
  17  |     await loginPage.goto();
  18  |     await loginPage.login('standard_user', 'secret_sauce');
  19  |     await expect(page).toHaveURL(/inventory/);
  20  |   });
  21  | 
  22  |   test('should display empty cart', async ({ page }) => {
  23  |     await cartPage.goto();
  24  |     const itemCount = await cartPage.getCartItems();
  25  |     expect(itemCount).toBe(0);
  26  |   });
  27  | 
  28  |   test('should add products to cart and verify', async ({ page }) => {
  29  |     // Add first product (Backpack)
  30  |     await inventoryPage.addProductToCartByIndex(0);
  31  |     
  32  |     // Add second product (Bike Light)
  33  |     await inventoryPage.addProductToCartByIndex(1);
  34  | 
  35  |     // Navigate to cart
  36  |     await cartPage.goto();
  37  | 
  38  |     // Verify items in cart
  39  |     const itemCount = await cartPage.getCartItems();
  40  |     expect(itemCount).toBe(2);
  41  | 
  42  |     const itemNames = await cartPage.getCartItemNames();
  43  |     expect(itemNames).toContain('Sauce Labs Backpack');
  44  |     expect(itemNames).toContain('Sauce Labs Bike Light');
  45  |   });
  46  | 
  47  |   test('should remove item from cart', async ({ page }) => {
  48  |     // Add two products
  49  |     await inventoryPage.addProductToCartByIndex(0);
  50  |     await inventoryPage.addProductToCartByIndex(1);
  51  | 
  52  |     // Go to cart
  53  |     await cartPage.goto();
  54  | 
  55  |     // Verify 2 items
  56  |     let itemCount = await cartPage.getCartItems();
  57  |     expect(itemCount).toBe(2);
  58  | 
  59  |     // Remove first item
  60  |     await cartPage.removeItem('Sauce Labs Backpack');
  61  | 
  62  |     // Verify only 1 item remains
  63  |     itemCount = await cartPage.getCartItems();
  64  |     expect(itemCount).toBe(1);
  65  | 
  66  |     const remainingItems = await cartPage.getCartItemNames();
  67  |     expect(remainingItems).toContain('Sauce Labs Bike Light');
  68  |     expect(remainingItems).not.toContain('Sauce Labs Backpack');
  69  |   });
  70  | 
  71  |   test('should navigate back to shopping from cart', async ({ page }) => {
  72  |     // Add a product
  73  |     await inventoryPage.addProductToCartByIndex(0);
  74  | 
  75  |     // Go to cart
  76  |     await cartPage.goto();
  77  | 
  78  |     // Click continue shopping
  79  |     await cartPage.clickContinueShopping();
  80  | 
  81  |     // Should be back on inventory page
  82  |     await expect(page).toHaveURL(/inventory/);
  83  |   });
  84  | 
  85  |   test('should navigate to checkout', async ({ page }) => {
  86  |     // Add a product
  87  |     await inventoryPage.addProductToCartByIndex(0);
  88  | 
  89  |     // Go to cart
  90  |     await cartPage.goto();
  91  | 
  92  |     // Click checkout
  93  |     await cartPage.clickCheckout();
  94  | 
  95  |     // Should be on checkout page
  96  |     await expect(page).toHaveURL(/checkout-step-one/);
  97  |   });
  98  | 
  99  |   test('should display multiple products correctly', async ({ page }) => {
  100 |     // Add 3 products
  101 |     await inventoryPage.addProductToCartByIndex(0);
  102 |     await inventoryPage.addProductToCartByIndex(1);
  103 |     await inventoryPage.addProductToCartByIndex(2);
  104 | 
  105 |     // Go to cart
  106 |     await cartPage.goto();
  107 | 
  108 |     // Verify all 3 items
  109 |     const itemCount = await cartPage.getCartItems();
  110 |     expect(itemCount).toBe(3);
  111 | 
  112 |     const itemNames = await cartPage.getCartItemNames();
> 113 |     expect(itemNames.length).toBe(3);
      |                              ^ Error: expect(received).toBe(expected) // Object.is equality
  114 |     expect(itemNames).toContain('Sauce Labs Backpack');
  115 |     expect(itemNames).toContain('Sauce Labs Bike Light');
  116 |     expect(itemNames).toContain('Sauce Labs Bolt T-Shirt');
  117 |   });
  118 | });
  119 | 
```