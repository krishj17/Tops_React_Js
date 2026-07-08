import { formatPrice } from "./utils.js";
import getDiscountedPrice from "./utils.js";

console.log(formatPrice(300))
console.log("Original = 200 | Discounted =", getDiscountedPrice(200, 10))