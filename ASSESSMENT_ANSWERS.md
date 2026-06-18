# Enviro365 Junior Test Automation Engineer Assessment

Candidate Name: Lusani Judith Nempumbuluni
Role Applied For: Junior Test Automation Engineer
Reference: JTA2601

---

# SECTION 1 – API TESTING

## Question 1

### Part A – Test Cases for POST /users
**TC_API_001**
Description: Create user with valid details  
Input / Request: {"name":"John Doe","job":"QA Engineer"}  
Expected Response Code: 201 Created  
Expected Response Body Assertion: Response contains name, job, id and createdAt.

**TC_API_002**
Description: Create user with empty name  
Input / Request: {"name":"","job":"QA Engineer"}  
Expected Response Code: 400 Bad Request  
Expected Response Body Assertion: Error message indicating name is required.

**TC_API_003**
Description: Create user with empty job  
Input / Request: {"name":"John Doe","job":""}  
Expected Response Code: 400 Bad Request  
Expected Response Body Assertion: Error message indicating job is required.

**TC_API_004**
Description: Create user with missing fields  
Input / Request: {}  
Expected Response Code: 400 Bad Request  
Expected Response Body Assertion: Validation error returned and user is not created.

### Part B – Identify and Verify

#### (i) Assertions

1. Verify the response status code is 200 OK.
2. Verify data.id equals 2.
3. Verify data.email equals "janet.weaver@reqres.in".
4. Verify data.first_name equals "Janet".
5. Verify data.last_name equals "Weaver".
6. Verify the avatar URL is present and not empty.

#### (ii) GET /users/999

Expected Status Code: 404 Not Found

Explanation:
User ID 999 does not exist in the system. Therefore, the API should return a 404 Not Found response indicating that the requested resource cannot be found.

### Part C – Exploratory and Edge Cases

1. Empty name field  
Request contains an empty name.  
Expected: Validation error should be returned.

2. Empty job field  
Request contains an empty job value.  
Expected: Validation error should be returned.

3. Missing required fields  
Request body is empty.  
Expected: User creation should fail and an error message should be returned.

4. Very long name value  
Name contains more than 255 characters.  
Expected: System should reject the request or handle it safely.

5. Special characters in name  
Example: @#$%^&  
Expected: Validation error or proper handling of input.

6. Numeric values in name field  
Example: "12345"  
Expected: Validation error if only letters are allowed.

7. Invalid JSON format  
Request body contains broken JSON.  
Expected: 400 Bad Request response.



# SECTION 2 – SELENIUM WITH JAVASCRIPT

## Question 2

### Part A – Selenium Automation Script

The Selenium WebDriver script is provided in the file:

selenium-tests/login-test.js

The script:
- Launches a Chrome browser
- Navigates to the login page
- Enters valid credentials
- Clicks the Login button
- Verifies the success message
- Captures a screenshot after successful login
- Closes the browser


### Part B (i) – Negative Login Test

The negative login test is provided in the file:

selenium-tests/negative-login-test.js

The script:
- Launches a Chrome browser
- Navigates to the login page
- Enters an invalid username and password
- Clicks the Login button
- Verifies that the error message is displayed
- Checks that the error message contains "Your username is invalid!"
- Closes the browser

### Part B (ii) – Short Questions

#### Implicit Wait vs Explicit Wait

An implicit wait tells Selenium to wait for a specified amount of time when trying to locate elements before throwing an exception.

Example:
I would use an implicit wait when elements on a page may take a few seconds to load after opening the page.

An explicit wait waits for a specific condition to occur before continuing.

Example:
I would use an explicit wait after clicking the Login button and waiting for the success or error message to appear.

#### Preferred Locator Strategy

My preferred locator strategy is ID because IDs are usually unique, fast, reliable, and easy to maintain.

If an ID is not available, I would use a CSS Selector because it is flexible and performs well.

I would use XPath only when ID or CSS Selector cannot be used.


# SECTION 3 – TEST TECHNIQUES

## Question 3 – Equivalence Partitioning and Boundary Value Analysis

### (i) Equivalence Partitions

Equivalence Partitioning is used to divide input values into groups that should produce the same result.

#### Valid Partitions

**Partition 1: Order total below R100**
- Test Value: R50
- Expected Result: No discount and no free shipping.

**Partition 2: Order total between R100 and R499.99**
- Test Value: R250
- Expected Result: 5% discount and no free shipping.

**Partition 3: Order total between R500 and R999.99**
- Test Value: R750
- Expected Result: 10% discount and free shipping.

**Partition 4: Order total of R1000 and above**
- Test Value: R1200
- Expected Result: 15% discount and free shipping.

#### Invalid Partitions

**Partition 5: Negative order total**
- Test Value: -R10
- Expected Result: Order should be rejected.

**Partition 6: Non-numeric order total**
- Test Value: ABC
- Expected Result: System should display a validation error and reject the order.

---

### (ii) Boundary Value Analysis

Boundary Value Analysis focuses on values at the edges of each range because defects often occur at boundaries.

**Boundary 1: Around R100**
- R99.99 → No discount, no free shipping.
- R100.00 → 5% discount, no free shipping.
- R100.01 → 5% discount, no free shipping.

**Boundary 2: Around R500**
- R499.99 → 5% discount, no free shipping.
- R500.00 → 10% discount and free shipping.
- R500.01 → 10% discount and free shipping.

**Boundary 3: Around R1000**
- R999.99 → 10% discount and free shipping.
- R1000.00 → 15% discount and free shipping.
- R1000.01 → 15% discount and free shipping.

**Invalid Boundary**
- -R1 → Order should be rejected as invalid.



## Question 4 – Test Case Design

### TC-REG-001 – Successful Registration

Preconditions:
- User is on the registration page.

Test Steps:
1. Enter a valid full name.
2. Enter a valid email address.
3. Enter a valid South African mobile number.
4. Enter a valid password.
5. Enter a matching confirm password.
6. Enter a date of birth showing the user is older than 18.
7. Click Register.

Expected Result:
- Registration is successful.
- User account is created.
- No validation errors are displayed.

Pass/Fail:
- To be completed during execution.

---

### TC-REG-002 – Invalid Email Address

Preconditions:
- User is on the registration page.

Test Steps:
1. Complete all required fields.
2. Enter an invalid email format (e.g. usergmail.com).
3. Click Register.

Expected Result:
- Validation error displayed below Email Address field.
- Registration is not completed.

Pass/Fail:
- To be completed during execution.

---

### TC-REG-003 – Invalid Mobile Number

Preconditions:
- User is on the registration page.

Test Steps:
1. Complete all required fields.
2. Enter a mobile number that does not start with 0.
3. Click Register.

Expected Result:
- Validation error displayed below Mobile Number field.
- Registration is not completed.

Pass/Fail:
- To be completed during execution.

---

### TC-REG-004 – Password Does Not Meet Requirements

Preconditions:
- User is on the registration page.

Test Steps:
1. Complete all required fields.
2. Enter a password without an uppercase letter, number, or special character.
3. Click Register.

Expected Result:
- Validation error displayed below Password field.
- Registration is not completed.

Pass/Fail:
- To be completed during execution.

---

### TC-REG-005 – Password and Confirm Password Do Not Match

Preconditions:
- User is on the registration page.

Test Steps:
1. Enter a valid password.
2. Enter a different value in Confirm Password.
3. Click Register.

Expected Result:
- Validation error displayed below Confirm Password field.
- Registration is not completed.

Pass/Fail:
- To be completed during execution.

---

### TC-REG-006 – User Under 18 Years Old

Preconditions:
- User is on the registration page.

Test Steps:
1. Complete all required fields.
2. Enter a date of birth showing the user is 17 years old.
3. Click Register.

Expected Result:
- Validation error displayed below Date of Birth field.
- Registration is not completed.

Pass/Fail:
- To be completed during execution.


### Part B – Defect Report

Defect ID:
DEF-REG-001

Title / Summary:
Registration allows 17-year-old users to register.

Severity & Priority:
Severity: High  
Priority: High

Environment:
OS: Windows 10  
Browser: Chrome  
App Version: Registration Form v1.0

Steps to Reproduce:
1. Open the registration form.
2. Enter valid data in all required fields.
3. Enter a date of birth that makes the user exactly 17 years old.
4. Click Register.

Actual Result:
The system allows registration to proceed without showing any age validation error.

Expected Result:
The system should display an inline validation error below the Date of Birth field and prevent registration because users must be 18 years or older.

Attachments / Notes:
Screenshot or screen recording can be attached as evidence if available.


## Question 5 – Exploratory Testing Charter

### Mission / Goal

To explore and evaluate the Payment Details step (Step 4) of the checkout process to identify defects, usability issues, validation problems, security concerns, and payment processing errors.

### Areas to Test

- Credit card payment functionality
- Debit card payment functionality
- Required field validation
- Payment amount validation
- Error messages and user feedback
- Payment confirmation process
- Security of payment information
- User experience and navigation

### Test Approach

I will use exploratory testing by interacting with the payment screen from a user's perspective.

Techniques:
- Error guessing
- Boundary Value Analysis
- Equivalence Partitioning
- Negative testing
- Positive testing

Tools:
- Web browser
- Browser Developer Tools
- Test notes and screenshots

### Time Budget

45 minutes

### Exploration Notes / Test Ideas

1. Attempt payment using valid card details and verify successful payment processing.

2. Attempt payment using an expired card and verify an appropriate error message is displayed.

3. Leave mandatory fields blank and verify validation messages are displayed.

4. Enter invalid card numbers, CVV values, and expiry dates to verify input validation.

5. Attempt payment with insufficient funds and verify correct handling of the transaction.

6. Refresh the page during payment processing and verify no duplicate payment is created.

7. Verify payment amount displayed matches the amount shown in the shopping cart.

8. Verify sensitive information such as card numbers is masked and handled securely.

9. Test the payment page on different screen sizes to verify usability.

10. Attempt multiple rapid clicks on the Pay button and verify duplicate transactions are prevented.