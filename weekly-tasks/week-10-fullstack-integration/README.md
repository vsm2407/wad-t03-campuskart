# Week 10 · React meets your API

**This week:** connect React to your API: real products, real orders and real status changes, with loading states, pages and filters.
**Topics:** API calls · CRUD from React · loading and errors · pagination · filtering
**Pictures:** [what you build](screens/build.png) · [what you'll see](screens/see-it-1.png) (handbook pages 30–31)
**Checkpoint 3 is at the end of this week.**

> Until now the shop window showed a photo of the shelves. Now it shows the real shelves: sell a calculator and everyone sees "Only 1 left".

---

## 1 · Together first

1. In `server/`: `npm install cors`, then uncomment the two `cors` lines in `server.js`.
2. Make sure `server/.env` has `CLIENT_ORIGIN=http://localhost:5173`.
3. Two terminals: `server/` → `npm run dev` (port 5000), `client/` → `npm run dev` (port 5173).
4. Put `<ViewingAs />` in the Navbar. It switches between Priya and the Store Admin until Week 11.
5. From now on, load data with the supplied `api()` instead of `/data/*.json`:

```js
import { api } from "../api.js";

const products = await api("/api/products?category=GADGETS&page=1");
const order = await api("/api/orders", { method: "POST", body: { items, address } });
```

If the server says no (400, 409…), `api()` throws an error whose `message` is the server's message. Show it.

---

## 2 · Your part

### F1 · Catalogue → `ProductsPage.jsx` · `AdminProductsPage.jsx`

1. Products from the API with the category filter, **8 per page**: add `?page=` to your API and connect the supplied `<Pager />`.
2. Admin: an **Add product** form (POST).
3. Admin: a **Delete** button (DELETE, after a `confirm`).

Without `?page`, keep replying with the plain list (Weeks 4–7 still work). With `?page=2`, reply:

```json
{ "products": [ …8 products… ], "page": 2, "totalPages": 3 }
```

```js
const page = Number(req.query.page);
const total = await Product.countDocuments(filter);
const products = await Product.find(filter).skip((page - 1) * 8).limit(8);
res.json({ products: products, page: page, totalPages: Math.ceil(total / 8) });
```

### F2 · Cart & Checkout → `CartPage.jsx`

1. **Place order** sends `POST /api/orders`.
2. On 400 or 409, show the server's message and **keep** the cart.
3. On 201, clear the cart and show "Order CK-1011 placed · ₹220".

### F3 · Orders → `OrdersPage.jsx` · `AdminOrdersPage.jsx`

1. My orders from `GET /api/orders`.
2. Admin: the status filter calls the API with `?status=`.
3. Admin: **Mark Shipped** / **Mark Delivered** call PUT, then reload the list.

### Squad of 2

The lead does F1 and F3. Member 2 does F2.

---

## 3 · Supplied for you

`client/src/api.js`, `ViewingAs.jsx` (the temporary user switch) and `Pager.jsx`.

---

## 4 · Done when

`npm run seed`, empty cart, viewing as Priya unless it says Admin.

- [ ] Products shows "Page 1 of 3"; Gadgets shows 6
- [ ] Priya's order of 2 notebooks + 1 pens becomes **CK-1011 for ₹220**
- [ ] 3 calculators shows "Only 2 left of Scientific Calculator"
- [ ] Admin: Placed shows 4 orders; CK-1011 → Shipped → Delivered
- [ ] Server off → an error with **Try again**, not a blank page

## Check your work

Open a terminal in the repo folder (the one with README.md) and run:

```
node tools/check.js 10
```

Start from: npm run seed, then the server running. Every ✓ is done. Every ✗ tells you what to fix. Run it again until all pass, then show your faculty.

## 5 · Viva

1. What happens between clicking "Place order" and seeing the confirmation?
2. Who decides that a page has 8 products: React or the server?

## 6 · Before you leave

- [ ] Commit and push · [ ] one line in `docs/milestones.md` · [ ] screenshot `w10-f2-placed.png`

Finished early? An Edit form for products (PUT). Optional.

---

## The handbook pages for this week

![build](screens/build.png)

![see-it-1](screens/see-it-1.png)
