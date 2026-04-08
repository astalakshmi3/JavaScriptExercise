![Lexicon Logo](https://lexicongruppen.se/media/wi5hphtd/lexicon-logo.svg)

# JavaScript Exercises

### 1. Exercise 1
**User Profile**: Create a program that defines three variables for a social media profile: a user's `username` (string), `age` (number), and `isOnline` (boolean). Then, output a welcome message using a **template literal** (e.g., "Welcome, Astrid! You are 28 years old and currently online.").
```javascript
// Copy your code here
```
### 2. Exercise 2
**Shopping Receipt**: Create two variables `price` and `quantity` with values `150` and `3`. Calculate and log the `subtotal`. Then, calculate the **tax** (25% of subtotal) and the **final total**.
```javascript
// Copy your code here
```

### 3. Exercise 3
**Data Type Check**: You receive data from an API. Predict and log the output of the following comparisons to understand how JavaScript handles types:
- `10 == "10"`
- `10 === "10"`
- `undefined == null`
- `undefined === null`
  Explain in a comment why we should prefer `===` for checking user IDs or passwords.
```javascript
// Copy your code here
```

### 4. Exercise 4
**Age Verification**: Write a script for a movie theater. Check if a variable `visitorAge` is between `12` and `18` (inclusive) to qualify for a "Teen Discount" using the `&&` operator. Log `true` or `false`.
```javascript
// Copy your code here
```

### 5. Exercise 5
**Smart Thermostat**: Create a variable `roomTemperature`.
- If it's above 25, log "Turning on the AC... ❄️"
- If it's between 18 and 25, log "Temperature is perfect. ✅"
- If it's below 18, log "Turning on the heater... 🔥"
```javascript
// Copy your code here
```

### 6. Exercise 6
**Login Toggle**: Use a **single line** ternary operator to set a variable `buttonText`. If the variable `isLoggedIn` is `true`, the button should say `"Logout"`, otherwise it should say `"Login"`.
```javascript
// Copy your code here
```

### 7. Exercise 7
**Traffic Light**: Create a variable `lightColor`. Use a `switch` statement to log instructions:
- `"red"` -> "Stop!"
- `"yellow"` -> "Slow down!"
- `"green"` -> "Go!"
- Default -> "Invalid color."
```javascript
// Copy your code here
```

### 8. Exercise 8
**Countdown Timer**: Write a `for` loop that simulates a rocket launch countdown from `10` down to `1`, and then logs "Lift off! 🚀".
```javascript
// Copy your code here
```

### 9. Exercise 9
**Number List**: Iterate through numbers `1` to `20`. For each number, log if it is `"Even"` (like a row in a table) or `"Odd"` using the remainder operator `%`.
```javascript
// Copy your code here
```

### 10. Exercise 10
**Discount Function**: Create a function called `applyDiscount` that takes `price` and `percentage`. It should return the discounted price. (e.g., `applyDiscount(100, 20)` should return `80`).
```javascript
// Copy your code here
```

### 11. Exercise 11
**Greeting Arrow**: Convert this traditional function into a modern **arrow function** for a website welcome message:
```javascript
function formatWelcome(name) {
    return "Hello, " + name + "! Welcome back.";
}
```
```javascript
// Copy your code here
```

### 12. Exercise 12
**Email Default**: Create a function `sendEmail` that takes a `recipient` and a `subject`. If `subject` is not provided, it should default to `"No Subject"`.
```javascript
// Copy your code here
```

### 13. Exercise 13
**Price Increase**: You have an array: `const oldPrices = [50, 100, 250]`. Use `.map()` to create a new array where every price is increased by 10% due to inflation.
```javascript
// Copy your code here
```

### 14. Exercise 14
**Inventory Check**: You have an array of stock levels: `const inventory = [0, 12, 5, 0, 8, 3]`. Use `.filter()` to create a new array containing only the items that are **in stock** (greater than 0).
```javascript
// Copy your code here
```

### 15. Exercise 15
**Cart Total**: You have an array of item prices in a cart: `const cart = [19.99, 5.50, 24.00]`. Use `.reduce()` to calculate the **Total Amount** the customer needs to pay.
```javascript
// Copy your code here
```

### 16. Exercise 16
**User Object**: Create an object representing a `userAccount` with properties: `username`, `email`, `followerCount`, and `isVerified` (boolean). Log the username and email using dot notation.
```javascript
// Copy your code here
```

### 17. Exercise 17
**Profile Update**: Take the `userAccount` from Exercise 16. Add a `bio`, update the `followerCount`, and delete the `email` property (for privacy). Log the final object.
```javascript
// Copy your code here
```

### 18. Exercise 18
**Local Storage Simulation**: Convert your `userAccount` object into a **JSON string** (like you would do to save it to LocalStorage). Then, parse it back into an object.
```javascript
// Copy your code here
```

### 19. Exercise 19
**Safe API Parsing**: Write a function `fetchConfig` that takes a JSON string. Use `try...catch` to parse it. If the string is broken (invalid JSON), log a friendly error message: "Configuration error: Please check your data."
```javascript
// Copy your code here
```

### 20. Exercise 20
**Auto-Date**: Create a `Date` object. Log the current **Year** and **Month**, then format the date into a readable string like `"03/03/2026"` using `.toLocaleDateString()`.
```javascript
// Copy your code here
```


![Lexicon Logo](https://lexicongruppen.se/media/wi5hphtd/lexicon-logo.svg)

# Exercise 2: Dynamic Content & Event Delegation


## 1. The HTML Structure (`index.html`)

Copy this code into your `index.html` file to set up the basic structure and styles.

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Exercise 2: Sharing Content</title>
    <style>
        /* Basic styling for the exercise */
        body {
            font-family: sans-serif;
            padding: 20px;
            background-color: #f4f4f9;
        }

        .container {
            max-width: 800px;
            margin: auto;
        }

        .card {
            background: white;
            padding: 20px;
            margin-bottom: 15px;
            border-radius: 8px;
            box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
        }

        .card.active {
            border: 2px solid #007bff;
            background-color: #e7f1ff;
        }

        .btn {
            padding: 8px 15px;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            margin-right: 5px;
        }

        .btn-load {
            background-color: #28a745;
            color: white;
            margin-bottom: 20px;
        }

        .btn-like {
            background-color: #6c757d;
            color: white;
        }

        .btn-like.liked {
            background-color: #dc3545;
        }

        .btn-share {
            background-color: #17a2b8;
            color: white;
        }

        #instructions {
            background: #fff3cd;
            padding: 15px;
            border: 1px solid #ffeeba;
            border-radius: 5px;
            margin-bottom: 20px;
        }
    </style>
</head>
<body>
<div class="container">
    <h1>Share Your Articles</h1>

    <button id="load-btn" class="btn btn-load">Load New Content 📥</button>

    <div id="content-area">
        <!-- Dynamic cards will be injected here -->
    </div>
</div>

<script src="exercise2/app.js"></script>
</body>
</html>
```

---

## 2. The JavaScript Starter (`app.js`)

Copy this code into your `app.js` file and follow the TODO comments to implement the logic.

```javascript
// 1. Data Store
const articles = [
    { id: 101, title: "JavaScript Tips", body: "Use 'const' by default for cleaner code." },
    { id: 102, title: "CSS Tricks", body: "Flexbox makes centering elements super easy." },
    { id: 103, title: "Web Security", body: "Always validate user input on the server side." }
];

// 2. Select UI Elements
const loadBtn = document.getElementById("load-btn");
const contentArea = document.getElementById("content-area");

// ====================================================
// TODO: YOUR CODE GOES BELOW
// ====================================================

// Step 1: Create a function to generate the HTML string for a card
// Hint: Return a string using backticks (``) that contains:
// - An <h3> for the title
// - A <p> for the body
// - Two buttons with classes 'btn-like' and 'btn-share'
function createCardHTML(article) {
    // Your code here
}

// Step 2: Add click event listener to #load-btn
// Hint: Loop through 'articles' array and append HTML to 'contentArea'
loadBtn.addEventListener("click", () => {
    // Your code here
});

// Step 3: Implement Event Delegation for the Like and Share buttons
// Hint: Add ONE listener to 'contentArea' and check e.target.classList
contentArea.addEventListener("click", (e) => {
    // 4. Handle Like Button
    if (e.target.classList.contains("btn-like")) {
        // Toggle class 'liked' and change text between "Like ❤️" and "Liked! ✅"
    }

    // 5. Handle Share Button
    if (e.target.classList.contains("btn-share")) {
        // Get the title from the card and show an alert
    }
});
```

---
