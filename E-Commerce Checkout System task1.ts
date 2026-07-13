// E-Commerce Checkout System

let customerName = "MohamedEsawy";
let productCategory = "Electronics";
let productPrice = 5000;
let quantity = 2;
let couponCode = "SAVE10";
let paymentMethod = "Visa";

// Calculate subtotal
let subtotal = productPrice * quantity;

// Category Discount
let categoryDiscount = 0;

if (productCategory === "Electronics") {
    categoryDiscount = subtotal * 0.10;
} else if (productCategory === "Clothes") {
    categoryDiscount = subtotal * 0.15;
}

// Coupon Discount
let couponDiscount = 0;

if (couponCode === "SAVE10") {
    couponDiscount = 10;
}

// Payment Discount
let paymentDiscount = 0;

if (paymentMethod === "Visa") {
    paymentDiscount = 50;
}

// Total after discounts
let total = subtotal - categoryDiscount - couponDiscount - paymentDiscount;

// Bonus
if (total < 0) {
    total = 0;
}

// VAT 14%
let vat = total * 0.14;

// Final Price
let finalPrice = total + vat;

// Invoice
console.log("===== INVOICE =====");
console.log("Customer: " + customerName);
console.log("Category: " + productCategory);
console.log("Quantity: " + quantity);
console.log("Subtotal: " + subtotal);
console.log("Category Discount: " + categoryDiscount);
console.log("Coupon Discount: " + couponDiscount);
console.log("Payment Discount: " + paymentDiscount);
console.log("VAT: " + vat);
console.log("Final Price: " + finalPrice);