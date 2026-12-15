# Week 5 · An API that checks every request

**This week:** middleware so the API refuses bad data, knows who is asking, logs every request and always replies with a clear message.
**Topics:** validation · error handling · logging · authentication middleware
**Pictures:** [what you build](screens/build.png) · [what you'll see](screens/see-it-1.png) (handbook pages 20–21)

> Middleware is like airport checks: ID, then security, then boarding pass. Each one either stops you or says "next".

---

## 1 · Together first → `server/middleware/demoAuth.js`

Every middleware file is already in `server/middleware/` with `TODO` steps. Fill in yours.

`demoAuth` reads a user id from the `x-user-id` header and sets `req.user`, else **401**.
`requireAdmin` replies **403** to anyone who isn't the admin.

```js
const users = require("../data/users");

function demoAuth(req, res, next) {
  const user = users.find((u) => u._id === req.get("x-user-id"));
  if (!user) {
    return res.status(401).json({ message: "Please tell us who you are" });
  }
  req.user = user;
  next();
}

function requireAdmin(req, res, next) {
  if (req.user.role !== "ADMIN") {
    return res.status(403).json({ message: "Only the store admin can do this" });
  }
  next();
}

module.exports = { demoAuth, requireAdmin };
```

This only **pretends** someone is logged in (anyone can type an id). It is not real security. Week 11 replaces it with real login.

In Postman, add a header: `x-user-id` = `u1` (Priya) or `u5` (Store Admin).

---

## 2 · Your part

Every middleware does one of two things: **reply** (which stops the request) or call **`next()`**.

### F1 · Catalogue → `server/middleware/validateProduct.js`

1. Name 3+ characters; category one of STATIONERY, BOOKS, GADGETS, MERCH; price a whole number ≥ 1; stock ≥ 0. Else **400**.
2. Use it on POST and PUT products.
3. Only the admin may add, change or delete:

```js
router.post("/", demoAuth, requireAdmin, validateProduct, addProduct);
```

The full `validateProduct` shape is on handbook page 21.

### F2 · Cart & Checkout → `server/middleware/validateOrder.js` · `errorHandler.js`

1. At least one item; each product only once; each quantity 1 to 5; name, a 10-digit mobile and address present. Else **400** (e.g. "You can buy 1 to 5 of one product").
2. Take the order's user from `req.user._id`, **not** from the body.
3. `errorHandler(err, req, res, next)`: any unexpected error becomes `{ message }` with status **500**. Switch it on at the bottom of `server.js`.

### F3 · Orders → `server/middleware/logger.js` · `routes/orders.js`

1. `logger` prints one line per request: time, method, address, user. Switch it on at the top of `server.js`.

```
10:15:09  POST /api/orders  user=u1
```

2. Shoppers get only their own orders; the admin gets all, and can use `?status=PLACED`.
3. Only the admin may change an order's status (`requireAdmin`).

### Squad of 2

The lead does F1 and F3. Member 2 does F2. Write `demoAuth` together.

---

## 3 · Supplied for you

Nothing new. These are short functions you write yourselves.

---

## 4 · Done when

Restart the server. Send `x-user-id` u1 (Priya) or u5 (admin).

- [ ] No header → **401**; Priya adding a product → **403**
- [ ] Price 49.5 → **400**; quantity 6 → **400**; p01 listed twice → **400**
- [ ] Priya sees 3 orders; the admin sees 10, and 3 with `?status=PLACED`
- [ ] Every request prints one log line
- [ ] A crash returns JSON, not an HTML page

## Check your work

Open a terminal in the repo folder (the one with README.md) and run:

```
node tools/check.js 5
```

Start from: a restarted server. Every ✓ is done. Every ✗ tells you what to fix. Run it again until all pass, then show your faculty.

## 5 · Viva

1. What is the difference between 400, 401 and 403? Give a CampusKart example of each.
2. Why is demoAuth not real security, and why must the order's user come from `req.user`?

## 6 · Before you leave

- [ ] Commit and push · [ ] one line in `docs/milestones.md` · [ ] screenshot of a 401, 403 or 400 in Postman

Finished early? Log how many milliseconds each request took. Optional.

---

## The handbook pages for this week

![build](screens/build.png)

![see-it-1](screens/see-it-1.png)
