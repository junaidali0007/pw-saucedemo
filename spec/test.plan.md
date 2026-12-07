# SauceDemo Product, Cart, and Checkout Test Plan

## Application Overview

Comprehensive Playwright test plan for sorting the authenticated inventory, managing cart contents, and completing or validating checkout. Seeded by tests/seed.spec.ts, which begins at /inventory.html as an authenticated standard user.

## Test Scenarios

### 1. Product sorting

**Seed:** `tests/seed.spec.ts`

#### 1.1. Sort products alphabetically from A to Z

**File:** `tests/sorting.spec.ts`

**Steps:**
  1. Start from the inventory page with no cart items and the default Name (A to Z) sort selected.
    - expect: The sort combobox is visible with Name (A to Z) selected.
    - expect: The product names are ordered from Sauce Labs Backpack through Test.allTheThings() T-Shirt (Red).
  2. Keep or reselect Name (A to Z).
    - expect: The product order remains alphabetically ascending.
    - expect: No cart contents or product controls change.

#### 1.2. Sort products alphabetically from Z to A

**File:** `tests/sorting.spec.ts`

**Steps:**
  1. Select Name (Z to A) from the Sort products combobox.
    - expect: The selection changes to Name (Z to A).
    - expect: Test.allTheThings() T-Shirt (Red) is first and Sauce Labs Backpack is last.
    - expect: The product set and prices remain unchanged.

#### 1.3. Sort products by price from low to high

**File:** `tests/sorting.spec.ts`

**Steps:**
  1. Select Price (low to high) from the Sort products combobox.
    - expect: The selection changes to Price (low to high).
    - expect: Products are ordered beginning with Sauce Labs Onesie at $7.99 and ending with Sauce Labs Fleece Jacket at $49.99.
    - expect: All six products remain present exactly once.

#### 1.4. Sort products by price from high to low

**File:** `tests/sorting.spec.ts`

**Steps:**
  1. Select Price (high to low) from the Sort products combobox.
    - expect: The selection changes to Price (high to low).
    - expect: Sauce Labs Fleece Jacket at $49.99 is first and Sauce Labs Onesie at $7.99 is last.
    - expect: The six product names and prices remain unchanged.

#### 1.5. Switch sorting modes repeatedly

**File:** `tests/sorting.spec.ts`

**Steps:**
  1. Cycle through all four sort options in sequence: A-Z, Z-A, low-high, high-low.
    - expect: Each selected option is reflected by the visible combobox value.
    - expect: The product order matches every selected option.
    - expect: The cart badge and cart contents are unaffected.

### 2. Cart management

**Seed:** `tests/seed.spec.ts`

#### 2.1. Add one product and verify inventory and cart badge

**File:** `tests/cart.spec.ts`

**Steps:**
  1. From the inventory page, click Add to cart for Sauce Labs Backpack.
    - expect: The button changes to Remove.
    - expect: The cart control changes from empty to 1 items and shows badge 1.
  2. Open the cart.
    - expect: Your Cart is displayed.
    - expect: One row contains Sauce Labs Backpack, quantity 1, and $29.99.
    - expect: Checkout and Continue Shopping are available.

#### 2.2. Add multiple products and verify cart quantity

**File:** `tests/cart.spec.ts`

**Steps:**
  1. Add Sauce Labs Backpack and Sauce Labs Bike Light from inventory.
    - expect: Both selected products show Remove instead of Add to cart.
    - expect: The cart badge shows 2.
  2. Open the cart.
    - expect: Exactly two product rows are shown.
    - expect: The rows show quantity 1 for each selected product.
    - expect: Each product name and price match inventory: $29.99 and $9.99.

#### 2.3. Remove a product from inventory

**File:** `tests/cart.spec.ts`

**Steps:**
  1. Add Sauce Labs Bolt T-Shirt, then click Remove on that same product card.
    - expect: The button changes back to Add to cart.
    - expect: The cart badge is removed or shows zero items.
    - expect: The product is not counted in cart contents.
  2. Open the cart.
    - expect: The cart is empty and Checkout and Continue Shopping remain available.

#### 2.4. Remove a product from the cart

**File:** `tests/cart.spec.ts`

**Steps:**
  1. Add Sauce Labs Fleece Jacket and open the cart.
    - expect: Sauce Labs Fleece Jacket appears with quantity 1 and $49.99.
  2. Click Remove for Sauce Labs Fleece Jacket.
    - expect: The product row disappears.
    - expect: The cart badge becomes empty.
    - expect: The cart has no product rows.
    - expect: Continue Shopping and Checkout remain visible.

#### 2.5. Continue shopping after removing an item

**File:** `tests/cart.spec.ts`

**Steps:**
  1. Add a product, open the cart, remove it, and click Continue Shopping.
    - expect: The inventory page is displayed.
    - expect: The cart is empty.
    - expect: The removed product shows Add to cart.
    - expect: Previously unselected products are unchanged.

#### 2.6. Preserve cart contents while sorting

**File:** `tests/cart.spec.ts`

**Steps:**
  1. Add Sauce Labs Backpack, change the sort to Price (high to low), and open the cart.
    - expect: The cart badge remains 1.
    - expect: The cart contains exactly Sauce Labs Backpack.
    - expect: Sorting the inventory does not duplicate or remove cart items.

#### 2.7. Update the cart badge count when removing one of multiple items

**File:** `tests/cart.spec.ts`

**Steps:**
  1. Add Sauce Labs Backpack and Sauce Labs Bike Light.
    - expect: The cart badge shows 2.
  2. Remove Sauce Labs Backpack from the inventory.
    - expect: The cart badge updates from 2 to 1.
    - expect: Sauce Labs Bike Light still shows Remove.
  3. Open the cart.
    - expect: Only Sauce Labs Bike Light is listed.
    - expect: The cart badge remains 1.

### 3. Checkout

**Seed:** `tests/seed.spec.ts`

#### 3.1. Prevent checkout with missing first name

**File:** `tests/checkout.spec.ts`

**Steps:**
  1. Add Sauce Labs Backpack, open the cart, and click Checkout.
    - expect: The Checkout: Your Information page is displayed.
    - expect: First Name, Last Name, and Zip/Postal Code fields are visible.
  2. Leave First Name blank, enter User in Last Name and 12345 in Zip/Postal Code, then click Continue.
    - expect: The page remains at checkout-step-one.
    - expect: An alert states Error: First Name is required.
    - expect: The error is shown even though Last Name and Zip/Postal Code are filled.
    - expect: No overview or completion page is opened.

#### 3.2. Prevent checkout with missing last name

**File:** `tests/checkout.spec.ts`

**Steps:**
  1. Return to the checkout information page and enter First Name and Zip/Postal Code, but leave Last Name blank.
    - expect: The fields accept the entered values.
  2. Click Continue.
    - expect: The page remains at Checkout: Your Information.
    - expect: An error for the missing Last Name is shown.
    - expect: Checkout does not advance.

#### 3.3. Prevent checkout with missing postal code

**File:** `tests/checkout.spec.ts`

**Steps:**
  1. Enter First Name and Last Name, but leave Zip/Postal Code blank.
    - expect: The fields accept the entered values.
  2. Click Continue.
    - expect: The page remains at Checkout: Your Information.
    - expect: An error for the missing Postal Code is shown.
    - expect: Checkout does not advance.

#### 3.4. Complete checkout for one item

**File:** `tests/checkout.spec.ts`

**Steps:**
  1. Add Sauce Labs Backpack to the cart and open the cart.
    - expect: The cart contains one Sauce Labs Backpack row.
  2. Click Checkout, enter Test in First Name, User in Last Name, and 12345 in Zip/Postal Code, then click Continue.
    - expect: Checkout: Overview is displayed.
    - expect: The overview contains Sauce Labs Backpack, quantity 1, and $29.99.
    - expect: Payment Information shows SauceCard #31337.
    - expect: Shipping Information shows Free Pony Express Delivery!.
    - expect: Item total is $29.99, Tax is $2.40, and Total is $32.39.
  3. Click Finish.
    - expect: Checkout: Complete! is displayed.
    - expect: Thank you for your order! is visible.
    - expect: The message about dispatch is visible.
    - expect: The cart badge is empty.
    - expect: Back Home and Generate PDF order are available.
  4. Click Back Home.
    - expect: The inventory page is displayed.
    - expect: The cart is empty and all products show Add to cart.

#### 3.5. Complete checkout for multiple items

**File:** `tests/checkout.spec.ts`

**Steps:**
  1. Add Sauce Labs Backpack and Sauce Labs Bike Light, open the cart, and click Checkout.
    - expect: Both items are present in the cart and the checkout flow starts.
  2. Enter Test, User, and 12345 and continue to the overview.
    - expect: Both item names and quantity 1 are shown.
    - expect: Item total is $39.98 ($29.99 + $9.99).
    - expect: Tax is $3.20.
    - expect: Total is $43.18.
  3. Click Finish.
    - expect: The confirmation heading and dispatch message are displayed.
    - expect: The cart is empty.
    - expect: Back Home returns to inventory with no selected cart items.

#### 3.6. Cancel checkout from information step

**File:** `tests/checkout.spec.ts`

**Steps:**
  1. Add a product, open the cart, and click Checkout.
    - expect: Checkout: Your Information is displayed.
  2. Click Cancel.
    - expect: The cart page is displayed.
    - expect: The selected product remains in the cart and cart badge remains unchanged.

#### 3.7. Cancel checkout from overview step

**File:** `tests/checkout.spec.ts`

**Steps:**
  1. Add a product, proceed through Checkout with valid information, and reach the overview.
    - expect: Checkout: Overview and the order totals are displayed.
  2. Click Cancel.
    - expect: The inventory page is displayed.
    - expect: The selected product remains in the cart.
    - expect: The cart badge retains the correct quantity.

#### 3.8. Verify checkout with an empty cart

**File:** `tests/checkout.spec.ts`

**Steps:**
  1. Start with an empty cart and open it.
    - expect: Your Cart is displayed with no product rows.
    - expect: Continue Shopping and Checkout are visible.
  2. Attempt to use the checkout flow.
    - expect: This scenario must not create an order or add information when no items exist.
    - expect: A product must be added before completion is possible.

### 4. Authentication

**Seed:** None. This scenario must not use `tests/seed.spec.ts` or the saved authenticated session.

#### 4.1. Show an error when logging in as a locked-out user

**File:** `tests/auth.spec.ts`

**Preconditions:**
  - Start a fresh browser context or otherwise ensure no saved storage state/authentication is loaded.
  - Navigate to the login page directly; do not use the authenticated seed.

**Steps:**
  1. Enter `locked_out_user` as the username and `secret_sauce` as the password.
  2. Click Login.
    - expect: Login is rejected and the user remains on the login page.
    - expect: An error states `Epic sadface: Sorry, this user has been locked out.`
    - expect: The inventory page is not opened and no authenticated session is created.
