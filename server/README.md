# server/ · the CampusKart API (Weeks 4–13)

Open a terminal in this folder, then:

```
npm install
npm run dev
```

Check it works: open http://localhost:5000/api/health in the browser. You should see `{"status":"ok"}`.

API docs: http://localhost:5000/api/docs

## What is in here

| File or folder | What it is | Who changes it |
| --- | --- | --- |
| `server.js` | Starts the API. Lines marked "Week N" are switched on in that week. | Together |
| `routes/auth.js` | Week 11 signup (F2) and login (F1) | F1, F2 |
| `routes/products.js` | /api/products | F1 · Catalogue |
| `routes/checkout.js` | POST /api/orders | F2 · Cart & Checkout |
| `routes/orders.js` | GET /api/orders, PUT status | F3 · Orders |
| `middleware/` | Week 5 checks, Week 11 login checks (starters with TODOs) | Each owner |
| `models/` | Week 6 Mongoose schemas (starters with TODOs) | Each owner |
| `docs/openapi.js` | The Swagger page. One example to copy. | Each owner adds theirs |
| `data/` | Sample data as arrays (Weeks 4–6) | Nobody. Delete in Week 7. |
| `db.js`, `seed/seed.js`, `scripts/try-template.js` | Database helpers (Week 6) | Fill the seed gaps |
| `utils/` | `nextProductId()` (Week 7), `withDemoPasswords()` (Week 11) | Nobody |
| `test/health.test.js` | The test CI runs (Week 13) | Nobody |

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the API on port 5000 and restarts when you save |
| `npm run seed` | Empties the database and loads the sample data again (Week 6 onwards) |
| `npm test` | Runs the tests |

After your first `npm install`, commit `package-lock.json`. Never delete it: the Week 13 Dockerfile needs it.
