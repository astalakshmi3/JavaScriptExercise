// 1. User Profile
let userName = "Astrid";
let age = 28;
let isOnline = true;
console.log(`Welcome, ${userName}! You are ${age} years old and currently ${isOnline ? "online" : "offline"}.`);

// 2. Shopping Receipt
let price = 150;
let quality = 3;
let subtotal = (price * quality);
let tax = subtotal * 0.25;
let finalTotal = subtotal + tax;
console.log("Subtotal :" + subtotal);
console.log("Tax :" + tax);
console.log("Final Total :" + finalTotal);

// 3. Date Type Check
console.log(10 == "10");
console.log(10 === "10");
console.log(undefined == null);
console.log(undefined === null);

// 4. Age Verification
let visitorAge = 15;
let isTeenDiscount = (visitorAge >= 12 && visitorAge <=18);
console.log(isTeenDiscount);

// 5. Smart Thermostat
let roomTemperature = 25;
if (roomTemperature > 25)
{
    console.log("Turning on the AC");
}
else if (roomTemperature >= 18 && roomTemperature <=25)
{
    console.log("Temperature is comfortable");
}
else {
    console.log("Turning on the heater");
}

// 6. Login Toggle
let isLogged = true;
let buttonText = (isLogged ? "Logout" : "Login");
console.log(buttonText);

// 7. Traffic Light
let lightColor = "red";
switch (lightColor) {
    case "red":
        console.log("Stop!");
        break;
    case "yellow":
        console.log("Slow down!");
        break;
    case "green":
        console.log("Go!");
        break;
    default:
        console.log("Invalid color.");
}

// 8. Countdown Timer
for (let i = 10; i >=1; i--)
{
    console.log(i);
}
console.log("Liftoff!");

// 9. Number List
for (let i = 1;i<=20;i++)
{
    if (i%2 === 0)
    {
        console.log(i, "Even");
    }
    else {
        console.log(i, "Odd");
    }
}

// 10. Discount Function
function applyDiscount (price, percentage)
{
    return (price - (price * (percentage/100)));
}
console.log(applyDiscount(100, 20));

// 11. Greeting Arrow
// Old Method
function formatWelcome(name) {
    return "Hello, " + name + "! Welcome back.";
} formatWelcome("Astrid");
// Modern Arrow Function
const formateWelcome = (name) => {
return `Hello, ${name}! Welcome back.`;
};
console.log(formateWelcome("Astrid"));

// 12. Email Default
function sendEmail (recipient, subject = "No Subject")
{
    console.log(`Sending email to ${recipient} with subject: ${subject}`);
}
    sendEmail("test@example.com");
    sendEmail("as@gmail.com", "Meeting Remainder");

// 13. Price Increase
const oldPrices = [50, 100, 250];
const newPrices = oldPrices.map(price => price * 1.10);
console.log(newPrices);

// 14. Inventory Check
const inventory = [0, 12, 5, 0, 8, 3];
const inStock = inventory.filter(item => item > 0);
console.log(inStock);

// 15. Cart Total
const cart =[19.99, 5.50, 24.00];
const totalAmount = cart.reduce((total, price) => total + price, 0);
console.log(totalAmount);

// 16. User Object
const userAccount = {
    username : "astrid123",
    email : "as@gmail.com",
    followerCount : 1200,
    isVerified : true
};
console.log(userAccount);
console.log(`Username: ${userAccount.username}, Email: ${userAccount.email}, Followers: ${userAccount.followerCount}, Verified: ${userAccount.isVerified}`);

// 17. Profile Update
userAccount.bio = "Frontend developer and coffee lover";
userAccount.followerCount = 1500;
delete userAccount.email;
console.log(undefined);
console.log(userAccount);

// 18. Local Storage Simulation
  const userJson = JSON.stringify(userAccount);
  console.log(userJson);
  const parsedUser = JSON.parse(userJson);
  console.log(parsedUser);

// 19. Safe API Parsing
function fetchConfig(jsonString)
{
    try {
        const config = JSON.parse(jsonString);
        console.log("Config loaded:", config);
    }
    catch (error) {
        console.log("Failed to parse config:", error.message);
    }
}

// 20. Auto-Date
const currentDate = new Date();
console.log("Year :" , currentDate.getFullYear());
console.log("Month :" , currentDate.getMonth() + 1);
console.log("Day :" , currentDate.getDate());