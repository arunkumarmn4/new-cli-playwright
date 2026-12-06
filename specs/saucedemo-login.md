# Sauce Demo Login Flow - Test Plan

## Application Details
- **URL**: https://www.saucedemo.com
- **Page Title**: Swag Labs
- **Form Type**: Standard HTML login form
- **Valid Usernames**: standard_user, locked_out_user, problem_user, performance_glitch_user, error_user, visual_user
- **Password (all users)**: secret_sauce

---

## Form Element References
- **Username Input**: `e11` (textbox, data-test="username")
- **Password Input**: `e13` (textbox, data-test="password")
- **Login Button**: `e15` (button, data-test="login-button")
- **Error Alert Container**: appears when validation fails
- **Dismiss Button**: allows closing error messages

---

## Section 1: Validation Scenarios (Error Cases)

### 1.1 Empty Form Submission
**Preconditions**:
- User is on the login page (https://www.saucedemo.com)
- Both username and password fields are empty
- Form has not been submitted

**Steps**:
1. Locate the "Login" button (ref: e15)
2. Click the Login button without entering credentials

**Expected Assertions**:
- Page URL remains at https://www.saucedemo.com/
- Error alert appears in the form
- Error message displays: "Epic sadface: Username is required"
- Error alert is dismissible via the "Dismiss error" button
- Username field is in focus or highlighted as the first error
- Form remains visible and ready for input correction

---

### 1.2 Empty Password Field
**Preconditions**:
- User is on the login page (https://www.saucedemo.com)
- Username field is filled with a valid username
- Password field is empty
- Previous errors (if any) have been dismissed

**Steps**:
1. Click on the Username input field (ref: e11)
2. Type "standard_user"
3. Leave the Password field empty
4. Click the Login button (ref: e15)

**Expected Assertions**:
- Page URL remains at https://www.saucedemo.com/
- Error alert appears in the form
- Error message displays: "Epic sadface: Password is required"
- Password field is highlighted or focused as the error location
- Username value "standard_user" persists in the username field (pre-fill retained)
- Form remains interactive for correction

---

### 1.3 Empty Username Field
**Preconditions**:
- User is on the login page (https://www.saucedemo.com)
- Username field is empty
- Password field is filled with a valid password
- Previous errors (if any) have been dismissed

**Steps**:
1. Click on the Password input field (ref: e13)
2. Type "secret_sauce"
3. Leave the Username field empty
4. Click the Login button (ref: e15)

**Expected Assertions**:
- Page URL remains at https://www.saucedemo.com/
- Error alert appears in the form
- Error message displays: "Epic sadface: Username is required"
- Username field is identified as the source of error (focused/highlighted)
- Password value "secret_sauce" persists in the password field
- Form is ready for username input

---

## Section 2: Authentication Scenarios (Invalid Credentials)

### 2.1 Invalid Credentials (Non-existent User)
**Preconditions**:
- User is on the login page (https://www.saucedemo.com)
- Username "foo" does not exist in the system
- Password "bar" is not the correct system password
- Previous errors (if any) have been dismissed

**Steps**:
1. Click on the Username input field (ref: e11)
2. Type "foo"
3. Click on the Password input field (ref: e13)
4. Type "bar"
5. Click the Login button (ref: e15)

**Expected Assertions**:
- Page URL remains at https://www.saucedemo.com/
- Error alert appears in the form
- Error message displays: "Epic sadface: Username and password do not match any user in this service"
- Both input fields retain their entered values (foo and bar)
- Error does not reveal specific details (whether user exists or password is wrong)
- Form remains interactive for retry or correction

---

## Section 3: Special User Scenarios

### 3.1 Locked Out User Login Attempt
**Preconditions**:
- User is on the login page (https://www.saucedemo.com)
- Username is "locked_out_user" (a known account that is locked)
- Password is "secret_sauce" (the correct password for this account)
- Previous errors (if any) have been dismissed

**Steps**:
1. Click on the Username input field (ref: e11)
2. Type "locked_out_user"
3. Click on the Password input field (ref: e13)
4. Type "secret_sauce"
5. Click the Login button (ref: e15)

**Expected Assertions**:
- Page URL remains at https://www.saucedemo.com/
- Error alert appears in the form
- Error message displays: "Epic sadface: Sorry, this user has been locked out."
- Both input fields retain their entered values
- User is not logged in or redirected to inventory
- Error message is specific to account lockout status
- Form remains interactive for trying another account

---

## Section 4: Successful Login Scenario

### 4.1 Standard User Successful Login
**Preconditions**:
- User is on the login page (https://www.saucedemo.com)
- Username is "standard_user" (a valid, active account)
- Password is "secret_sauce" (the correct password)
- No previous login session is active
- Previous errors (if any) have been dismissed

**Steps**:
1. Click on the Username input field (ref: e11)
2. Type "standard_user"
3. Click on the Password input field (ref: e13)
4. Type "secret_sauce"
5. Click the Login button (ref: e15)
6. Wait for page load/redirect

**Expected Assertions**:
- Page URL changes from https://www.saucedemo.com/ to https://www.saucedemo.com/inventory.html (or similar inventory page)
- Page title changes from "Swag Labs" to show inventory/dashboard page
- Login form is no longer visible
- Product inventory items are displayed (minimum 1 product visible)
- User is successfully authenticated
- Session cookie/token is set (verify in browser storage if needed)
- Navigation menu shows logout option (verify user is logged in)
- No error alerts appear

---

## Testing Notes

### Form Behavior
- Error messages appear in an alert container within the form
- Multiple field validation occurs; username is checked first, then password
- Form does NOT perform client-side validation before submission (all validation is server-side)
- Input fields pre-populate on error, allowing easy correction
- Enter key behavior should be tested (typically Login button equivalent)

### Accessibility
- Error messages should be read by screen readers
- Form labels should be associated with input fields
- Alert role should be announced when errors appear

### Edge Cases to Monitor (Not in Plan, for Future)
- SQL injection attempts
- Very long username/password inputs
- Special characters in credentials
- Case sensitivity of usernames
- Concurrent login attempts
- Session timeout behavior
- Browser back button after login
- Password visibility toggle (if present)

