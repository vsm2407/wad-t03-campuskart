// F2 · Cart & Checkout · Week 8 · the cart page.
// Week 8:  keep the cart in useState (start with 2 Long Notebooks + 1 Gel Pens) and work out the bill.
// Week 9:  take the cart from CartContext instead.
// Week 10: "Place order" sends POST /api/orders with api.js.
import { useState } from "react";
import CartItem from "../components/CartItem.jsx";
import CheckoutForm from "../components/CheckoutForm.jsx";

const DELIVERY_FEE = 40;
const FREE_DELIVERY_FROM = 500;

export default function CartPage() {
  const [cart, setCart] = useState([
    { productId: "p01", name: "Long Notebook (200 pages)", price: 65, qty: 2 },
    { productId: "p03", name: "Blue Gel Pens (pack of 5)", price: 50, qty: 1 }
  ]);

  // TODO: itemsTotal = sum of price × qty
  const itemsTotal = 0;
  // TODO: deliveryFee: 40 under ₹500, else 0
  const deliveryFee = 0;
  const total = itemsTotal + deliveryFee;

  function changeQty(productId, qty) {
    // TODO: setCart(cart.map(...))
  }

  function remove(productId) {
    // TODO: setCart(cart.filter(...))
  }

  return (
    <div className="row g-4">
      <div className="col-lg-8">
        <h1>Your cart</h1>
        <table className="table">
          <tbody>
            {cart.map((item) => (
              <CartItem key={item.productId} item={item} onQtyChange={changeQty} onRemove={remove} />
            ))}
          </tbody>
        </table>
        <CheckoutForm onPlaceOrder={(address) => console.log("Week 10: send the order", address)} />
      </div>
      <div className="col-lg-4">
        <div className="card p-3">
          <h2 className="h5">Bill</h2>
          <p>Items ₹{itemsTotal}</p>
          <p>Delivery ₹{deliveryFee} <small className="text-muted">(free from ₹{FREE_DELIVERY_FROM})</small></p>
          <p className="fw-bold">Total ₹{total}</p>
        </div>
      </div>
    </div>
  );
}
