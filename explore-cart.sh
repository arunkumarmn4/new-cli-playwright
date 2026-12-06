#!/bin/bash

playwright-cli open https://www.saucedemo.com --headed > /dev/null 2>&1

# Login
playwright-cli fill e11 "standard_user"
playwright-cli fill e13 "secret_sauce"
playwright-cli click e15
sleep 2

# Add products
playwright-cli click e54
sleep 1
playwright-cli click e66
sleep 1

# Navigate to cart
playwright-cli open https://www.saucedemo.com/cart.html --headed > /dev/null 2>&1

# Take snapshot of cart
echo "--- Cart Page Structure ---"
playwright-cli find '[data-test]' | head -20
sleep 1

playwright-cli snapshot

