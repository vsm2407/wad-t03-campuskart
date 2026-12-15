# Week 7 · API meets database

**This week:** switch your routes from arrays to MongoDB, so every product and order is still there after a restart.
**Topics:** Express + MongoDB · persistence · async routes · error handling
**Pictures:** [what you build](screens/build.png) · [what you'll see](screens/see-it-1.png) (handbook pages 24–25)
**Checkpoint 2 is at the end of this week.**

> Until now the waiter wrote orders on a napkin that was thrown away every night. Now he writes them in the register.

---

## 1 · Together first

1. In `server.js`, uncomment `await require("./db").connectDB();`.
2. Change `demoAuth` to find the user in the database:

```js
const User = require("../models/User");

async function demoAuth(req, res, next) {
  const user = await User.findById(req.get("x-user-id"));
  if (!user) {
    return res.status(401).json({ message: "Please tell us who you are" });
  }
  req.user = user;
  next();
}
```

3. When **all three** of you have switched, delete `server/data/products.js`, `users.js` and `orders.js`. **Keep the `.json` files**: `npm run seed` reads them.

`npm run seed` resets the data whenever you need.

---

## 2 · Your part

Routes become `async`. Wrap the body in `try { … } catch (error) { next(error); }`.

| Before (array) | After (MongoDB) |
| --- | --- |
| `products.find((p) => p._id === id)` | `await Product.findById(id)` |
| `products.filter(...)` | `await Product.find({ category })` |
| `products.push(newProduct)` | `await Product.create(newProduct)` |

### F1 · Catalogue → `server/routes/products.js`

1. Use `find`, `findById`, `create`, `findByIdAndUpdate` (with `{ new: true, runValidators: true }`) and `findByIdAndDelete`.
2. Add `?search=note`: names containing the text, ignoring capitals: `{ name: { $regex: search, $options: "i" } }`.
3. New products get the next free id (`p25`, `p26`…) from the supplied `nextProductId(Product)` in `utils/ids.js`.

### F2 · Cart & Checkout → `server/routes/checkout.js`

1. For every item, find the product: missing → **400**; not enough stock → **409** "Only 2 left of Scientific Calculator".
2. Only when **every** item passes, reduce each product's stock and save it.
3. Save the order with `Order.create` and reply **201**.

The full checkout loop is on handbook page 25.

### F3 · Orders → `server/routes/orders.js`

1. List orders with `Order.find(filter).sort({ createdAt: -1 })` (newest first).
2. Change the status with `findByIdAndUpdate`.
3. Pass database errors to the error handler with `next(error)`.

### Squad of 2

The lead does F1 and F3. Member 2 does F2.

---

## 3 · Supplied for you

`nextProductId()` in `utils/ids.js`, and `npm run seed` to reset the data.

---

## 4 · Done when

`npm run seed`, then test in this order.

- [ ] A product you added survives a server restart
- [ ] 3 × p04 → **409** and stock stays 2; 1 × p04 → **201** and stock becomes 1; p99 → **400**
- [ ] CK-1009 → SHIPPED, and still SHIPPED after a restart
- [ ] `?search=note` gives 3

## Check your work

Open a terminal in the repo folder (the one with README.md) and run:

```
node tools/check.js 7
```

Start from: npm run seed, then npm run dev. Every ✓ is done. Every ✗ tells you what to fix. Run it again until all pass, then show your faculty.

## 5 · Viva

1. Why check every item before reducing any stock?
2. What could go wrong if two people order the last calculator at the same moment?

## 6 · Before you leave

- [ ] Commit and push · [ ] one line in `docs/milestones.md` · [ ] screenshot of the 409 in Postman

Finished early? Read how MongoDB transactions would make checkout safer. Optional.

---

## The handbook pages for this week

![build](screens/build.png)

![see-it-1](screens/see-it-1.png)
