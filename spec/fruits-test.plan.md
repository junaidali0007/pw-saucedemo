# Fruit List API Test Plan

## Application Overview

Test the fruit list at https://demo.playwright.dev/api-mocking/ in a fresh browser page. The page loads its list with GET https://demo.playwright.dev/api-mocking/api/v1/fruits. Scenarios cover the live successful response and deterministic route-mocked success, empty-data, and server-error responses. For each scenario, verify the HTTP status as well as the rendered result; route mocks must be installed before navigation.

## Test Scenarios

### 1. Fruit list rendering and API responses

**Seed:** `tests/api/fruits-response.spec.ts`

#### 1.1. Render the fruit list from a successful API response

**File:** `tests/api/fruits-response.spec.ts`

**Steps:**
  1. Start with a fresh page and no route mocks or previously loaded fruit data; navigate to https://demo.playwright.dev/api-mocking/.
    - expect: The fruit list page loads.
  2. Observe the page's GET https://demo.playwright.dev/api-mocking/api/v1/fruits request and inspect its response.
    - expect: The request returns HTTP 200.
    - expect: The response contains a non-empty JSON array of fruit objects with names.
  3. Compare the rendered fruit list with the response array.
    - expect: Every response fruit name is rendered as a list item exactly once.
    - expect: The number of rendered items equals the number of response objects.
    - expect: No unrelated fruit names appear.

#### 1.2. Render only the fruit data returned by a successful route mock

**File:** `tests/api/fruits-mock.spec.ts`

**Steps:**
  1. Start from a fresh page. Before navigation, intercept GET https://demo.playwright.dev/api-mocking/api/v1/fruits and fulfill it with JSON [{"name":"Mango-QA","id":1}] and status 200.
    - expect: The mock is registered before the request can occur.
  2. Navigate to https://demo.playwright.dev/api-mocking/ and inspect the intercepted response and list.
    - expect: The fruit API call returns the mocked HTTP 200 response.
    - expect: Mango-QA appears exactly once.
    - expect: No fruit from the unmocked server response appears.

#### 1.3. Render an empty list for an empty successful API response

**File:** `tests/api/fruits-mock.spec.ts`

**Steps:**
  1. Start from a fresh page. Before navigation, intercept GET https://demo.playwright.dev/api-mocking/api/v1/fruits and fulfill it with JSON [] and status 200.
    - expect: The mock is registered before the request can occur.
  2. Navigate to https://demo.playwright.dev/api-mocking/ and inspect the intercepted response and list.
    - expect: The fruit API call returns HTTP 200 with an empty JSON array.
    - expect: No fruit list items are rendered.
    - expect: The page remains usable and does not display a server-error state for the valid empty response.

#### 1.4. Show a user-facing error when the fruit API returns a server error

**File:** `tests/api/fruits-mock.spec.ts`

**Steps:**
  1. Start from a fresh page. Before navigation, intercept GET https://demo.playwright.dev/api-mocking/api/v1/fruits and fulfill it with status 500 and body "Internal Server Error".
    - expect: The mock is registered before the request can occur.
  2. Navigate to https://demo.playwright.dev/api-mocking/ and inspect the intercepted response and page state.
    - expect: The fruit API call returns HTTP 500.
    - expect: The page displays clear user-facing error feedback and does not present fruit data as successfully loaded.
    - expect: The page does not remain in a loading state.
