let likes = 20;
let comments = 30;
console.log(likes + comments);


function showDiscountTag(price) {
    if (price < 500) console.log("Special Price");
    else console.log("Regular Price");
}
showDiscountTag(300);


function isEligibleForDiscount(totalAmount) {
    if (totalAmount >= 500) return true;
    else return false;
}
isEligibleForDiscount(300);
isEligibleForDiscount(700);


const followers = 3400;
const badge = followers >= 1000 ? "Verified" : "Regular";
console.log(badge);


function getBadge(followers) {
    return followers >= 1000 ? "Verified" : "Regular";
}
console.log(getBadge(300));


const isPremium = true;
const hasActiveSubscription = false;
console.log(
    isPremium && hasActiveSubscription ? "Access Granted" : "Upgrade Needed",
);


const username = null;
if (username) console.log(`Welcome, ${username}!`);
else console.log("Guest Login");


function isTruthy(input) {
    if (input) return "Truthly";
    else return "Falsy";
}
console.log(isTruthy(0));


function canOrderFood(isLoggedIn, hasPaymentMethod) {
    return isLoggedIn && hasPaymentMethod;
}
console.log(canOrderFood(false, true));
