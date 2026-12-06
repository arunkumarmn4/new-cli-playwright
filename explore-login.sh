#!/bin/bash

# Scenario 1: Empty form submission
echo "=== Scenario 1: Empty Form Submission ==="
playwright-cli open https://www.saucedemo.com --headed > /dev/null 2>&1
playwright-cli click e15
playwright-cli snapshot > /tmp/scenario1.txt
sleep 1

# Dismiss error
playwright-cli click e27
sleep 1

# Scenario 2: Empty password (username only)
echo "=== Scenario 2: Empty Password ==="
playwright-cli fill e11 "standard_user"
playwright-cli snapshot > /tmp/scenario2.txt
playwright-cli click e15
sleep 1

# Dismiss error
playwright-cli click e27
sleep 1

# Scenario 3: Empty username (password only)
echo "=== Scenario 3: Empty Username ==="
playwright-cli fill e11 ""
playwright-cli fill e13 "secret_sauce"
playwright-cli snapshot > /tmp/scenario3.txt
playwright-cli click e15
sleep 1

# Dismiss error
playwright-cli click e27
sleep 1

# Scenario 4: Invalid credentials
echo "=== Scenario 4: Invalid Credentials ==="
playwright-cli fill e11 "foo"
playwright-cli fill e13 "bar"
playwright-cli snapshot > /tmp/scenario4.txt
playwright-cli click e15
sleep 1

# Dismiss error
playwright-cli click e27
sleep 1

# Scenario 5: Locked out user
echo "=== Scenario 5: Locked Out User ==="
playwright-cli fill e11 "locked_out_user"
playwright-cli fill e13 "secret_sauce"
playwright-cli snapshot > /tmp/scenario5.txt
playwright-cli click e15
sleep 1

# Dismiss error
playwright-cli click e27
sleep 1

# Scenario 6: Standard user success
echo "=== Scenario 6: Standard User Success ==="
playwright-cli fill e11 "standard_user"
playwright-cli fill e13 "secret_sauce"
playwright-cli snapshot > /tmp/scenario6.txt
playwright-cli click e15
sleep 2
playwright-cli snapshot > /tmp/scenario6-after.txt

# Close browser
playwright-cli close
