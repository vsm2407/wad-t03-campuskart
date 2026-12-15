# Week 9 · Pages, addresses and a shared cart

**This week:** each screen gets its own address, admin pages nest inside an admin layout, and one cart is shared across the whole app.
**Topics:** React Router · route parameters · nested routes · Context API
**Pictures:** [what you build](screens/build.png) · [what you'll see](screens/see-it-1.png) (handbook pages 28–29)

> Context is the store's announcement system: one place speaks and every room hears. That's how the navbar, the product cards and the cart page all see the same cart.

---

## 1 · Together first

```
cd client
npm install react-router-dom
```

Pull first, then write the routes in `App.jsx` together. The `page` state is no longer needed.

```jsx
import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";

function Layout() {
  return (
    <>
      <Navbar />
      <main className="container py-4"><Outlet /></main>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="products" element={<ProductsPage />} />
          <Route path="products/:productId" element={<ProductDetailsPage />} />
          <Route path="cart" element={<CartPage />} />
          <Route path="orders" element={<OrdersPage />} />
          <Route path="admin" element={<AdminLayout />}>
            <Route path="orders" element={<AdminOrdersPage />} />
            <Route path="products" element={<AdminProductsPage />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
```

At the top of `App.jsx`, import each page (they are all in `src/pages/`). In `Navbar.jsx`, change the buttons to `<Link to="/products">` etc. Remove `onNavigate`: the router does that job now.

---

## 2 · Your part

### F1 · Catalogue → `ProductDetailsPage.jsx`

1. Route `/products/:productId`: read the id with `useParams()`.
2. Show the product, or "Product not found".
3. Each `ProductCard` links to its details page.

### F2 · Cart & Checkout → `context/CartContext.jsx`

1. Create `CartContext` with `cart`, `addToCart`, `removeFromCart` and `clearCart`.
2. Wrap the app in `<CartProvider>` (in `main.jsx`); save the cart in localStorage.
3. The Navbar shows the count; `ProductCard` calls `addToCart`.

### F3 · Orders → `AdminLayout.jsx` · `AdminOrdersPage.jsx`

1. `/admin` uses `AdminLayout`: a sidebar and an `<Outlet />`.
2. Nested route `/admin/orders`: all orders from the sample data, with a status filter.
3. Leave `/admin/products` as a placeholder for F1 (Week 10).

### Squad of 2

The lead does F1 and F3. Member 2 does F2.

---

## 3 · Supplied for you

Nothing new.

---

## 4 · Done when

Sample JSON data, empty cart.

- [ ] `/products/p04` opens the calculator, even after a refresh
- [ ] `/products/p99` shows "Product not found"
- [ ] Adding 3 items shows 3 in the navbar on every page
- [ ] `/admin/orders` shows the sidebar and the orders table

## Check your work

Open a terminal in the repo folder (the one with README.md) and run:

```
node tools/check.js 9
```

Start from: npm install in client/. Every ✓ is done. Every ✗ tells you what to fix. Run it again until all pass, then show your faculty.

## 5 · Viva

1. What is a route parameter, and where do you read it?
2. Why is the cart in Context instead of passed down as props?

## 6 · Before you leave

- [ ] Commit and push · [ ] one line in `docs/milestones.md` · [ ] screenshot `w09-f3-admin.png`

Finished early? Highlight the current page in the navbar with `NavLink`. Optional.

---

## The handbook pages for this week

![build](screens/build.png)

![see-it-1](screens/see-it-1.png)
