#!/bin/bash

# Simple script to add products to cart

echo "=== Adding Products to Cart ==="

# Open site and login
playwright-cli open https://www.saucedemo.com --headed > /dev/null 2>&1

echo "--- Filling in login credentials ---"
playwright-cli fill e11 "standard_user"
playwright-cli fill e13 "secret_sauce"
playwright-cli click e15
sleep 2

echo "--- Products loaded, now adding to cart ---"

# Add first product (Backpack)
echo "Adding Sauce Labs Backpack to cart..."
playwright-cli click e54
sleep 1

# Add second product (Bike Light)
echo "Adding Sauce Labs Bike Light to cart..."
playwright-cli click e66
sleep 1

# Take final snapshot
echo "--- Final state with 2 products in cart ---"
playwright-cli snapshot
