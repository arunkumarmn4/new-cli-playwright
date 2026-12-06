import { test, expect } from '../../src/fixtures/base';
import { LoginPage } from '../../src/pages/LoginPage';
import { InventoryPage } from '../../src/pages/InventoryPage';
import users from '../data/users.json';

test.describe('@smoke @critical Standard User Login', () => {
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    await loginPage.goto();
  });

  test('4.1: Standard user should successfully login and see inventory', async ({ page }) => {
    // Scenario 4.1: Standard User Successful Login
    // Preconditions: User is on login page with valid standard_user credentials

    // Step 1-5: Fill credentials and submit login form
    await loginPage.login(users.standard.username, users.standard.password);

    // Step 6: Wait for page load/redirect
    await page.waitForURL('**/inventory.html');
    
    // Wait for inventory items to load
    await inventoryPage.isLoaded();
    
    // Expected Assertions:
    // - Page URL changes from https://www.saucedemo.com/ to https://www.saucedemo.com/inventory.html
    expect(page.url()).toContain('/inventory.html');

    // - Page title remains "Swag Labs"
    await expect(page).toHaveTitle('Swag Labs');

    // - Product inventory items are displayed (minimum 1 product visible)
    const productCount = await inventoryPage.getProductCount();
    expect(productCount).toBeGreaterThan(0);

    // - User is successfully authenticated (verify products are visible)
    const isProductsVisible = await inventoryPage.isProductsVisible();
    expect(isProductsVisible).toBe(true);

    // - Products section visible (inventory page indicator)
    const productsHeading = page.getByTestId('title');
    await expect(productsHeading).toBeVisible();

    // - No error alerts appear
    const errorAlert = page.locator('[data-test="error"]');
    expect(await errorAlert.isVisible()).toBe(false);
  });
});
