# Week 6 · A real database

**This week:** design the three collections, load the sample data with a seed script, and add an index to each.
**Topics:** MongoDB · Mongoose schemas · CRUD · seed scripts · indexes
**Pictures:** [what you build](screens/build.png) · [what you'll see](screens/see-it-1.png) (handbook pages 22–23)

> MongoDB is the store office. A collection is a register, a document is one filled-in page, a schema is the printed blank form, and an index is like the index at the back of a book.

---

## 1 · Together first

1. Start MongoDB on your laptop. Open **MongoDB Compass** → connect to `mongodb://127.0.0.1:27017`.
2. In `server/`, copy `.env.example` to `.env` (VS Code: right-click → Copy, Paste, rename).
3. Look at the supplied `db.js`, `seed/seed.js` (three gaps, one per owner) and `scripts/try-template.js`.

---

## 2 · Your part

Each of you fills in one model in `server/models/` (the file is there with `TODO` steps), fills one gap in `seed/seed.js`, and copies the try-template.

### F1 · Catalogue → `models/Product.js` · `scripts/try-products.js`

1. Product schema with rules: name required, category one of four, price ≥ 1, stock ≥ 0.
2. Index on `category`. Fill GAP 1 in `seed.js`.
3. Copy `try-template.js` to `try-products.js`: create, find, update, delete a test product.

```js
const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  _id:         { type: String },            // "p04"
  name:        { type: String, required: true },
  category:    { type: String, required: true,
                 enum: ["STATIONERY", "BOOKS", "GADGETS", "MERCH"] },
  price:       { type: Number, required: true, min: 1 },
  stock:       { type: Number, required: true, min: 0 },
  description: { type: String },
  image:       { type: String }
});

productSchema.index({ category: 1 });

module.exports = mongoose.model("Product", productSchema);
```

### F2 · Cart & Checkout → `models/User.js` · `scripts/try-users.js`

1. User schema: `_id` (text), name, email (**unique**), role (SHOPPER or ADMIN). No password yet: Week 11 adds it.
2. The unique index on email comes from the schema. Fill GAP 2 in `seed.js`.
3. Copy the try-template for users, then try adding a duplicate email: it must fail.

### F3 · Orders → `models/Order.js` · `scripts/try-orders.js`

1. Order schema: `_id` (text, "CK-1001"), userId, items, itemsTotal, deliveryFee, total, address, status (PLACED, SHIPPED, DELIVERED), createdAt.
2. Index on `userId`. Fill GAP 3 in `seed.js`.
3. Copy the try-template for orders: create, find, update the status, delete.

### Squad of 2

The lead does F1 and F3. Member 2 does F2.

---

## 3 · Supplied for you

`db.js`, the seed data files, the `seed.js` outline and the try-template.

```
npm run seed
```

Expected output:

```
Connected to MongoDB: campuskart
Products added: 24
Users added: 5
Orders added: 10
```

---

## 4 · Done when

Start from an empty `campuskart` database, then `npm run seed`.

- [ ] Compass shows 24 products, 5 users, 10 orders, even after running the seed twice
- [ ] Each try-script prints its four steps
- [ ] Stock −3 fails validation; a duplicate email fails
- [ ] Your index appears in Compass → Indexes

## Check your work

Open a terminal in the repo folder (the one with README.md) and run:

```
node tools/check.js 6
```

Start from: npm run seed in server/. Every ✓ is done. Every ✗ tells you what to fix. Run it again until all pass, then show your faculty.

## 5 · Viva

1. Which rules does your schema enforce, and when are they checked?
2. What does your index make faster?

## 6 · Before you leave

- [ ] Commit and push (`.env` must **not** appear in `git status`) · [ ] one line in `docs/milestones.md` · [ ] screenshot of Compass

Finished early? Use Compass "Explain" to see your index being used. Optional.

---

## The handbook pages for this week

![build](screens/build.png)

![see-it-1](screens/see-it-1.png)
