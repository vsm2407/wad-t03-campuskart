# client/ · the CampusKart React app (Weeks 8–13)

Open a second terminal in this folder, then:

```
npm install
npm run dev
```

Open http://localhost:5173. You should see the navbar and the home page.

After your first `npm install`, commit `package-lock.json`.

## What is in here

| File | What it is | When |
| --- | --- | --- |
| `src/App.jsx` | Shows one page at a time. Week 9: becomes your routes. | Week 8 |
| `src/components/Navbar.jsx` | Built together | Week 8 |
| `public/data/*.json`, `public/images/` | Sample data and product pictures | Weeks 8–9 |
| `src/api.js`, `src/components/ViewingAs.jsx` | Talks to your API; temporary "Viewing as" switch | Week 10 |
| `src/components/Pager.jsx` | Prev / Page 1 of 3 / Next | Week 10 |
| `src/context/AuthContext.jsx` | Remembers who is logged in | Week 11 |
| `src/pages/LoginPage.jsx`, `SignupPage.jsx` | Form layouts, no logic yet | Week 11 |
| `vercel.json` | Lets page addresses work after deploying | Week 13 |

## Your files (starters with TODOs)

| Owner | Week 8 | Week 9 | Week 10 | Week 11 |
| --- | --- | --- | --- | --- |
| F1 · Catalogue | `ProductCard`, `ProductsPage` | `ProductDetailsPage` | `AdminProductsPage` | `LoginPage` |
| F2 · Cart & Checkout | `CartItem`, `CheckoutForm`, `CartPage` | `context/CartContext` | `CartPage` | `SignupPage` |
| F3 · Orders | `StatusBadge`, `OrderCard`, `OrdersPage` | `AdminLayout`, `AdminOrdersPage` | `AdminOrdersPage` | `ProtectedRoute` |
| Together | `HomePage`, `Navbar` | `App.jsx` routes | `ViewingAs` in Navbar | `AuthProvider` in main.jsx |
