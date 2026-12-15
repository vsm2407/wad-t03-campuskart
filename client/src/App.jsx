// CampusKart · Week 8 starter.
// Until Week 9 there is no router: a simple "page" state decides which page shows.
// Week 9: replace this file with routes (the code is in weekly-tasks/week-09-routing-state/README.md).
import { useState } from "react";
import Navbar from "./components/Navbar.jsx";
import HomePage from "./pages/HomePage.jsx";
import ProductsPage from "./pages/ProductsPage.jsx"; // F1
import CartPage from "./pages/CartPage.jsx";         // F2
import OrdersPage from "./pages/OrdersPage.jsx";     // F3

export default function App() {
  const [page, setPage] = useState("home");

  return (
    <>
      <Navbar onNavigate={setPage} />
      <main className="container py-4">
        {page === "home" && <HomePage />}
        {page === "products" && <ProductsPage />}
        {page === "cart" && <CartPage />}
        {page === "orders" && <OrdersPage />}
      </main>
    </>
  );
}
