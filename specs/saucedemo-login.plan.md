# SauceDemo Successful Login Test Plan

## Application Overview

Verify that a fresh visitor can sign in to SauceDemo using the documented standard_user account and reach the inventory page with the product catalog displayed. Exploration confirmed the login page fields and successful navigation to /inventory.html.

## Test Scenarios

### 1. Successful login

**Seed:** `tests\seed.spec.ts`

#### 1.1. Standard user logs in and sees the inventory

**File:** `tests\saucedemo-login.spec.ts`

**Steps:**
  1. Start from a fresh browser context with no existing SauceDemo session, then navigate to https://www.saucedemo.com/.
    - expect: The Swag Labs login page is displayed.
    - expect: Username and Password fields and the Login button are visible.
  2. Enter standard_user in the Username field.
    - expect: The Username field contains standard_user.
  3. Enter secret_sauce in the Password field.
    - expect: The Password field contains the entered password, masked in the UI.
  4. Click Login once.
    - expect: Login succeeds without an error message.
    - expect: The browser navigates to https://www.saucedemo.com/inventory.html.
  5. Verify the authenticated inventory page.
    - expect: The page heading is Products.
    - expect: The product catalog is displayed, including Sauce Labs Backpack.
    - expect: The Open Menu and cart controls are visible.
