#!/bin/bash

playwright-cli open https://www.saucedemo.com --headed > /dev/null 2>&1

# Login
playwright-cli fill e11 "standard_user"
playwright-cli fill e13 "secret_sauce"
playwright-cli click e15
sleep 2

# Add products
echo "--- Adding products to cart ---"
playwright-cli click e54
sleep 1
playwright-cli click e66
sleep 1

# Click cart button to view cart
echo "--- Navigating to cart ---"
playwright-cli click e127
sleep 2

# Take snapshot with item details
echo "--- Cart Page Structure ---"
playwright-cli snapshot

