// F2 · Cart & Checkout · web/js/cart.js
// Week 2: plain JavaScript (var, function, for, if).
// Week 3: fetch products.json, spread, arrow functions, destructuring.
// Steps: weekly-tasks/week-02-javascript/README.md
// This file is loaded on products.html too, because F1's buttons call addToCart.

var DELIVERY_FEE = 40;          // under ₹500
var FREE_DELIVERY_FROM = 500;

// Week 2 · step 1: the agreed name. Saves { productId, qty } items in localStorage under "cart".
// The full code is on handbook page 15.
function addToCart(productId) {
    // TODO
}

// Week 2 · step 2: draw the cart rows (quantity dropdown 1 to 5, Remove) and the bill.
function showCart() {
    // TODO (only on cart.html: check that the cart table exists first)
}

// Week 2 · step 3: check name, 10-digit mobile and address; then show the
// "Order placed" Bootstrap modal and empty the cart.
function placeOrder(event) {
    event.preventDefault();
    // TODO
}

// Run when the page opens.
// TODO: showCart();
