# Week 4 · My first API

**This week:** the CampusKart server: an Express API that sends products and accepts orders, tested in Postman and documented in Swagger.
**Topics:** Node.js · Express · GET POST PUT DELETE · status codes · Postman · Swagger
**Pictures:** [what you build](screens/build.png) · [what you'll see](screens/see-it-1.png) (handbook pages 18–19)

> An API is a restaurant's menu: the list of things you may ask for. Express is the waiter. GET asks for something, POST orders something new, PUT changes it, DELETE removes it.

---

## 1 · Together first

```
cd server
npm install
npm run dev
```

1. Browser: http://localhost:5000/api/health → `{"status":"ok"}`
2. Browser: http://localhost:5000/api/products → 24 products (the worked example)
3. Browser: http://localhost:5000/api/docs → the Swagger page
4. Postman: make a collection called `CampusKart <your name>` and save `GET /api/health` in it.

Data lives in arrays in `server/data/` this week. A restart resets them. That's fine: MongoDB fixes it in Week 7.

---

## 2 · Your part

### F1 · Catalogue → `server/routes/products.js`

1. `GET /api/products` is done for you. Add `?category=BOOKS` (the commented lines show how).
2. Write `GET /api/products/:id` (404 if missing), `POST`, `PUT` and `DELETE`.
3. Add your endpoints to `server/docs/openapi.js` and save them in Postman.

```js
router.get("/:id", (req, res) => {
  const product = products.find((p) => p._id === req.params.id);
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }
  res.json(product);
});
```

### F2 · Cart & Checkout → `server/routes/checkout.js`

1. `POST /` reads `userId`, `items` and `address` from `req.body`.
2. Look up each price from `products` (never trust the browser), then work out the bill: items total, delivery (₹40 under ₹500), total.
3. Save it as `PLACED` with the next number (`CK-1011`), reply **201**. Add it to Swagger and Postman.

Postman · POST http://localhost:5000/api/orders · Body → raw → JSON:

```json
{
  "userId": "u1",
  "items": [
    { "productId": "p01", "qty": 2 },
    { "productId": "p03", "qty": 1 }
  ],
  "address": {
    "name": "Priya",
    "phone": "9876500001",
    "line": "Girls Hostel, Block B, Room 214"
  }
}
```

Expected reply: `_id: "CK-1011"`, `itemsTotal: 180`, `deliveryFee: 40`, `total: 220`, `status: "PLACED"`.

### F3 · Orders → `server/routes/orders.js`

1. `GET /?userId=u1` returns Priya's orders, newest first.
2. `PUT /:id/status` moves an order one step: PLACED → SHIPPED → DELIVERED.
3. A DELIVERED order can't move: reply **409**. Add both to Swagger and Postman.

### Squad of 2

The lead does F1 and F3. Member 2 does F2.

---

## 3 · Supplied for you

`server.js`, the data arrays, one worked route (`GET /api/products`) with its Swagger entry to copy, and the Swagger page at `/api/docs`.

---

## 4 · Done when

Restart the server first (arrays reset). Test in this order.

- [ ] 24 products; `?category=BOOKS` gives 6; `/api/products/p99` gives 404
- [ ] The sample order returns **201** with total **220**
- [ ] Priya now has 4 orders, newest CK-1011
- [ ] CK-1009 moves to SHIPPED; CK-1001 (Delivered) gives **409**
- [ ] Swagger lists all 8 endpoints
- [ ] Each of you exports a Postman collection into `postman/`

## Check your work

Open a terminal in the repo folder (the one with README.md) and run:

```
node tools/check.js 4
```

Start from: a restarted server (cd server, npm run dev). Every ✓ is done. Every ✗ tells you what to fix. Run it again until all pass, then show your faculty.

## 5 · Viva

1. Which HTTP method does each of your endpoints use, and why?
2. Why does the server work out the bill instead of trusting the browser?

## 6 · Before you leave

- [ ] Commit and push, **including `server/package-lock.json`** (npm made it; commit it, never delete it) · [ ] one line in `docs/milestones.md` · [ ] screenshot of Postman, e.g. `w04-f2-201.png`

Finished early? Add `?search=note` to the products list. Optional.

---

## The handbook pages for this week

![build](screens/build.png)

![see-it-1](screens/see-it-1.png)
