# Week 3 · Data loaded with fetch

**This week:** load products and orders from JSON files with `fetch`, show loading and error states, and tidy your code with ES6.
**Topics:** ES6+ · arrow functions · destructuring · spread · template literals · async/await · fetch
**Pictures:** [what you build](screens/build.png) · [what you'll see](screens/see-it-1.png) (handbook pages 16–17)
**Checkpoint 1 is at the end of this week.**

> fetch is like ordering food online: you order, you wait (loading), and it either arrives or you get "sorry, try again" (error).

---

## 1 · Together first

1. Stop using `data.js`: remove its `<script>` line from your pages.
2. Your data now comes from `web/data/products.json` and `web/data/orders.json`.
3. Always open pages with **Live Server**. `fetch` does not work when the address starts with `file://`.

---

## 2 · Your part

### F1 · Catalogue → `web/js/catalogue.js`

1. `loadProducts()` with `async` / `await`: show a spinner first, then the cards.
2. If it fails: "Sorry, products could not be loaded. Please try again." and a **Try again** button that calls `loadProducts()` again.
3. Rewrite your card code with an **arrow function**, a **template literal** and **destructuring**.

```js
const loadProducts = async () => {
  showLoading();
  try {
    const response = await fetch("data/products.json");
    if (!response.ok) {
      throw new Error("Not found");
    }
    const products = await response.json();
    showProducts(products);
  } catch (error) {
    showError("Sorry, products could not be loaded. Please try again.");
  }
};

const cardHtml = ({ _id, name, price, image }) => `
  <div class="card p-2">
    <img src="${image}" alt="${name}">
    <h5>${name}</h5>
    <p class="price">₹${price}</p>
    <button class="btn btn-primary" onclick="addToCart('${_id}')">Add to cart</button>
  </div>`;
```

### F2 · Cart & Checkout → `web/js/cart.js`

1. Fetch `products.json` to show each cart item's name and price.
2. Add new items with **spread**: `cart = [...cart, { productId, qty: 1 }]`.
3. Use arrow functions and destructuring in your cart code, e.g. `cart.map(({ productId, qty }) => …)`.

### F3 · Orders → `web/js/orders.js`

1. `loadOrders()` with fetch, a spinner and an error message.
2. Sort newest first with an arrow function:
   `orders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))`
3. Use destructuring and template literals to draw each card.

### Squad of 2

The lead does F1 and F3. Member 2 does F2.

---

## 3 · Supplied for you

`web/data/products.json` and `web/data/orders.json`.

---

## 4 · Done when

Open with Live Server, empty cart.

- [ ] Each data page shows a spinner, then its data
- [ ] Rename `products.json` → the error and **Try again** show (rename it back!)
- [ ] 2 Long Notebooks + 1 pack of Gel Pens still total **₹220**
- [ ] Each of you uses an arrow function, destructuring and a template literal; F2 also uses spread

## Check your work

**In the browser (everyone):** go through the "Done when" list above with Live Server and F12 → phone icon. That is your check this week.

**Optional, if Node.js is installed:** `node tools/check.js 3` in a terminal at the repo folder gives a ✓/✗ list for your files. You don't need Node until Week 4.

## 5 · Viva

1. What exactly does `await` wait for?
2. Why should users see a loading state?

## 6 · Before you leave

- [ ] Commit and push · [ ] one line in `docs/milestones.md` · [ ] screenshot `w03-f1-error.png`

Finished early? Show "ordered 3 days ago" on each order card. Optional.

---

## The handbook pages for this week

![build](screens/build.png)

![see-it-1](screens/see-it-1.png)
