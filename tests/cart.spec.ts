import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';
import { InventoryPage } from '../src/pages/InventoryPage';
import { CartPage } from '../src/pages/CartPage';

test.describe('Cart Page Tests', () => {
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);

    // Login before each test
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory/);
  });

  test('should display empty cart', async ({ page }) => {
    await cartPage.goto();
    const itemCount = await cartPage.getCartItems();
    expect(itemCount).toBe(0);
  });

  test('should add products to cart and verify', async ({ page }) => {
    // Add first product (Backpack)
    await inventoryPage.addProductToCartByIndex(0);
    
    // Add second product (Bike Light)
    await inventoryPage.addProductToCartByIndex(1);

    // Navigate to cart
    await cartPage.goto();

    // Verify items in cart
    const itemCount = await cartPage.getCartItems();
    expect(itemCount).toBe(2);

    const itemNames = await cartPage.getCartItemNames();
    expect(itemNames).toContain('Sauce Labs Backpack');
    expect(itemNames).toContain('Sauce Labs Bike Light');
  });

  test('should remove item from cart', async ({ page }) => {
    // Add two products
    await inventoryPage.addProductToCartByIndex(0);
    await inventoryPage.addProductToCartByIndex(1);

    // Go to cart
    await cartPage.goto();

    // Verify 2 items
    let itemCount = await cartPage.getCartItems();
    expect(itemCount).toBe(2);

    // Remove first item
    await cartPage.removeItem('Sauce Labs Backpack');

    // Verify only 1 item remains
    itemCount = await cartPage.getCartItems();
    expect(itemCount).toBe(1);

    const remainingItems = await cartPage.getCartItemNames();
    expect(remainingItems).toContain('Sauce Labs Bike Light');
    expect(remainingItems).not.toContain('Sauce Labs Backpack');
  });

  test('should navigate back to shopping from cart', async ({ page }) => {
    // Add a product
    await inventoryPage.addProductToCartByIndex(0);

    // Go to cart
    await cartPage.goto();

    // Click continue shopping
    await cartPage.clickContinueShopping();

    // Should be back on inventory page
    await expect(page).toHaveURL(/inventory/);
  });

  test('should navigate to checkout', async ({ page }) => {
    // Add a product
    await inventoryPage.addProductToCartByIndex(0);

    // Go to cart
    await cartPage.goto();

    // Click checkout
    await cartPage.clickCheckout();

    // Should be on checkout page
    await expect(page).toHaveURL(/checkout-step-one/);
  });

  test('should display multiple products correctly', async ({ page }) => {
    // Add 3 products
    await inventoryPage.addProductToCartByIndex(0);
    await inventoryPage.addProductToCartByIndex(1);
    await inventoryPage.addProductToCartByIndex(2);

    // Go to cart
    await cartPage.goto();

    // Verify all 3 items
    const itemCount = await cartPage.getCartItems();
    expect(itemCount).toBe(3);

    const itemNames = await cartPage.getCartItemNames();
    expect(itemNames.length).toBe(3);
    expect(itemNames).toContain('Sauce Labs Backpack');
    expect(itemNames).toContain('Sauce Labs Bike Light');
    expect(itemNames).toContain('Sauce Labs Bolt T-Shirt');
  });
});
