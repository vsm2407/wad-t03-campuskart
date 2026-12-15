# Week 2 · Pages that react

**This week:** search that filters as you type, a cart that survives a refresh, form checks, and order details that open and close.
**Topics:** JavaScript · DOM · events · localStorage · Bootstrap modal and collapse · transitions
**Pictures:** [what you build](screens/build.png) · [what you'll see](screens/see-it-1.png) (handbook pages 14–15)

> HTML is the shop. JavaScript is the shopkeeper who reacts when you do something. localStorage is a small notebook inside the browser: still there after a refresh.

**Rule this week:** plain JavaScript only: `var`, `function`, `for`, `if`. Modern syntax comes in Week 3.

---

## 1 · Together first

1. Your script files are ready with `TODO` steps: `web/js/catalogue.js` (F1), `cart.js` (F2), `orders.js` (F3).
   Add the data and your script to **every** page, at the comment "Week 2: add js/data.js…":

```html
<script src="vendor/bootstrap.bundle.min.js"></script>
<script src="js/data.js"></script>
<script src="js/catalogue.js"></script>   <!-- products.html: catalogue.js AND cart.js -->
<script src="js/cart.js"></script>
```

`cart.html` loads `data.js` + `cart.js`. `orders.html` loads `data.js` + `orders.js`.

2. `data.js` gives you `PRODUCTS` (24), `ORDERS` (10), `findProduct(id)` and `rupees(amount)`. Try in the console (F12): `findProduct("p04")`, `rupees(1499)`.
3. Agree one name: **F2 writes `addToCart(productId)`**, F1's buttons call it. So `cart.js` must load on `products.html` too.

---

## 2 · Your part

### F1 · Catalogue → `web/js/catalogue.js`

1. Delete your 8 typed cards. Draw **all 24** from `PRODUCTS` with a `for` loop.
2. Filter as the user types in the search box (`input` event) and when the category changes (`change` event). Show "3 products found".
3. Each **Add to cart** button calls `addToCart(product._id)`.

```js
function showProducts(list) {
  var grid = document.getElementById("productGrid");
  grid.innerHTML = "";
  for (var i = 0; i < list.length; i++) {
    var p = list[i];
    grid.innerHTML += '<div class="card p-2">' +
      '<img src="' + p.image + '" alt="' + p.name + '">' +
      '<h5>' + p.name + '</h5>' +
      '<p class="price">' + rupees(p.price) + '</p>' +
      '<button class="btn btn-primary" onclick="addToCart(\'' + p._id + '\')">Add to cart</button>' +
      '</div>';
  }
}
```

### F2 · Cart & Checkout → `web/js/cart.js`

1. `addToCart(productId)` saves items like `{ productId: "p01", qty: 2 }` in localStorage. The full code is on handbook page 15: copy it, then explain every line.
2. The cart page draws rows from localStorage: a **quantity dropdown (1 to 5)** and **Remove**. Every change redraws the bill. Delivery is ₹40 under ₹500, free from ₹500.
3. **Place order** checks: name not empty, mobile exactly 10 digits, address not empty. Wrong → red message under the box. All good → Bootstrap **"Order placed" modal**, then empty the cart.

```js
var mobile = document.getElementById("mobile").value.trim();
if (!/^[0-9]{10}$/.test(mobile)) {
  document.getElementById("mobileError").textContent = "Enter a 10-digit mobile number";
  return;
}
```

### F3 · Orders → `web/js/orders.js`

1. Draw Priya's orders (`userId === "u1"`) from `ORDERS` with a loop.
2. **View details** opens a Bootstrap **collapse** showing the items and the bill.
3. Filter buttons show only orders with that status. Add a small hover transition on the cards:

```css
.order-card { transition: transform 0.2s; }
.order-card:hover { transform: translateY(-3px); }
```

### Squad of 2

The lead does F1 and F3. Member 2 does F2.

---

## 3 · Supplied for you

`web/js/data.js` with `findProduct(id)` and `rupees(amount)`. Bootstrap's modal and collapse (already in `bootstrap.bundle.min.js`).

---

## 4 · Done when

Start with an empty cart: F12 → Application → Local storage → clear.

- [ ] Search "note" shows 3 products; Gadgets shows 6
- [ ] 2 notebooks + 1 pens = ₹180 + ₹40 = **₹220**
- [ ] Add Wired Earphones → **₹519**; add Sticky Notes → **₹559**, delivery free
- [ ] "Add to cart" 7 times on one product → one row, quantity 5
- [ ] The cart survives a refresh
- [ ] Mobile "12345" shows an error
- [ ] The Placed filter shows only CK-1007

## Check your work

**In the browser (everyone):** go through the "Done when" list above with Live Server and F12 → phone icon. That is your check this week.

**Optional, if Node.js is installed:** `node tools/check.js 2` in a terminal at the repo folder gives a ✓/✗ list for your files. You don't need Node until Week 4.

## 5 · Viva

1. Walk through what happens when "Add to cart" is clicked for a product that already has 5.
2. Why keep the cart in localStorage instead of a variable?

## 6 · Before you leave

- [ ] Commit and push · [ ] one line in `docs/milestones.md` · [ ] one screenshot, e.g. `w02-f2-modal.png`

Finished early? Show the cart count in the navbar on every page. Optional.

---

## The handbook pages for this week

![build](screens/build.png)

![see-it-1](screens/see-it-1.png)
