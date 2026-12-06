#!/bin/bash

# Explore script to add products to cart on SauceDemo

echo "=== Scenario: Login and Add Products to Cart ==="
playwright-cli open https://www.saucedemo.com --headed > /dev/null 2>&1

# Fill username and password
playwright-cli fill e11 "standard_user"
playwright-cli fill e13 "secret_sauce"

# Click login button
playwright-cli click e15
sleep 2

# Take snapshot of inventory page
echo "--- Logged in, viewing inventory ---"
playwright-cli snapshot

# Find and click the first "Add to Cart" button
echo "--- Adding first product to cart ---"
playwright-cli find '[data-test="inventory-item-label"]' > /dev/null 2>&1
sleep 1

# Add first product (using button index)
playwright-cli find 'button' | head -3 | tail -1 | xargs playwright-cli click
sleep 1

# Take snapshot after first add
echo "--- After adding first product ---"
playwright-cli snapshot

# Add second product
echo "--- Adding second product to cart ---"
playwright-cli find 'button' | head -4 | tail -1 | xargs playwright-cli click
sleep 1

# Take final snapshot
echo "--- Final state with products in cart ---"
playwright-cli snapshot
